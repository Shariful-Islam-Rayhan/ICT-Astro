const ORING_ORIGIN = 'https://oringnet.com';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

function decodeEntities(str) {
  return String(str || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function extractSearchTerm(rawQuery) {
  const q = String(rawQuery || '').trim();
  // Prefer explicit industrial model codes like IES-1050, IGS-9812GP, IGPS-9084GP, RGS-P9000, IDS-312L
  const modelMatch = q.match(/\b([A-Za-z]{2,5}[-\s]?\d{3,5}[A-Za-z0-9\-+]*)\b/);
  if (modelMatch) {
    return modelMatch[1].replace(/\s+/g, '-').toUpperCase();
  }
  const cleaned = q
    .replace(/\b(oring|o-ring|industrial|switch|switches|router|gateway|product|details?|specs?|specifications?|price|quote|quotation|qutation|tell|me|about|search|what|is|are|for|the|a|an|in|dubai|uae)\b/gi, ' ')
    .replace(/[^\w\-+ ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || q;
}

async function fetchHtml(url, timeoutMs = 7000) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function parseFinderLinks(html) {
  const out = [];
  const seen = new Set();
  const re = /<a[^>]+class="[^"]*result__title-link[^"]*"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    let href = decodeEntities(m[1]);
    if (href.startsWith('/')) href = ORING_ORIGIN + href;
    if (!href.includes('/en/product')) continue;
    const title = stripTags(m[2]);
    if (!title || /^\d{2}\s+/.test(title) || seen.has(href)) continue;
    seen.add(href);
    out.push({ title, url: href });
  }
  return out;
}

function parsePhocaLinks(html) {
  const out = [];
  const seen = new Set();
  // Match product detail links inside ph-item-box cards
  const re = /href="(\/en\/products\/[^"#?]+)"[^>]*>[\s\S]{0,400}?alt="([^"]+)"/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const href = ORING_ORIGIN + decodeEntities(m[1]);
    const title = decodeEntities(m[2]).trim();
    if (!title || seen.has(href)) continue;
    seen.add(href);
    out.push({ title, url: href });
  }
  return out;
}

function scoreMatch(item, term) {
  const t = item.title.toLowerCase();
  const q = term.toLowerCase();
  if (t === q) return 100;
  if (t.startsWith(q)) return 85;
  if (t.includes(q)) return 70;
  const qClean = q.replace(/[^a-z0-9]/g, '');
  const tClean = t.replace(/[^a-z0-9]/g, '');
  if (qClean && tClean === qClean) return 95;
  if (qClean && tClean.includes(qClean)) return 65;
  return 10;
}

function parseOringProductPage(html, fallbackTitle, url) {
  const h1 = stripTags((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
  const metaDesc = decodeEntities((html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i) || [])[1] || '').trim();
  const ogTitle = decodeEntities((html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i) || [])[1] || '').trim();
  const title = h1 || ogTitle || fallbackTitle;

  const features = [];
  const featPos = html.search(/>\s*Features\s*</i);
  if (featPos !== -1) {
    const slice = html.slice(featPos, featPos + 4500);
    const ulMatch = slice.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);
    if (ulMatch) {
      const liRe = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let lm;
      while ((lm = liRe.exec(ulMatch[1])) !== null && features.length < 7) {
        const line = stripTags(lm[1]);
        if (line.length >= 4 && line.length <= 180) features.push(line);
      }
    }
    if (features.length === 0) {
      // Fallback: split lines after Features heading before next section heading
      const raw = slice.split(/<h[234][^>]*>|Specification|Ordering\s+Information|Physical\s+Characteristic/i)[0];
      const parts = raw
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .split('\n')
        .map((s) => decodeEntities(s).replace(/\s+/g, ' ').trim())
        .filter((s) => s.length >= 6 && s.length <= 160 && !/^features$/i.test(s));
      features.push(...parts.slice(0, 6));
    }
  }

  return {
    title,
    subtitle: metaDesc,
    features,
    url,
  };
}

export async function lookupProductWeb(rawQuery) {
  const query = String(rawQuery || '').trim();
  if (!query) {
    return { ok: false, source: 'oringnet.com', query: '', error: 'Missing query parameter.' };
  }
  const term = extractSearchTerm(query);
  try {
    let matches = [];
    // Primary: ORing Joomla Finder returns exact model links cleanly
    try {
      const finderHtml = await fetchHtml(`${ORING_ORIGIN}/en/component/finder/search?q=${encodeURIComponent(term)}`, 7000);
      matches = parseFinderLinks(finderHtml);
    } catch {
      matches = [];
    }

    // Fallback: PhocaCart product search
    if (matches.length === 0) {
      try {
        const phocaHtml = await fetchHtml(`${ORING_ORIGIN}/en/product-search?search=${encodeURIComponent(term)}`, 7000);
        matches = parsePhocaLinks(phocaHtml);
      } catch {
        matches = [];
      }
    }

    matches.sort((a, b) => scoreMatch(b, term) - scoreMatch(a, term));
    const topMatches = matches.slice(0, 5);

    if (topMatches.length === 0) {
      return {
        ok: true,
        source: 'oringnet.com',
        query,
        term,
        primary: null,
        matches: [],
        searchUrl: `${ORING_ORIGIN}/en/product-search?keyword=${encodeURIComponent(term)}`,
      };
    }

    let primary = null;
    try {
      const prodHtml = await fetchHtml(topMatches[0].url, 7000);
      primary = parseOringProductPage(prodHtml, topMatches[0].title, topMatches[0].url);
    } catch {
      primary = { title: topMatches[0].title, subtitle: 'Official ORing product entry found.', features: [], url: topMatches[0].url };
    }

    return {
      ok: true,
      source: 'oringnet.com',
      query,
      term,
      primary,
      matches: topMatches,
      searchUrl: `${ORING_ORIGIN}/en/product-search?keyword=${encodeURIComponent(term)}`,
    };
  } catch (err) {
    return {
      ok: false,
      source: 'oringnet.com',
      query,
      term,
      error: err instanceof Error ? err.message : 'Lookup failed',
      searchUrl: `${ORING_ORIGIN}/en/product-search?keyword=${encodeURIComponent(term)}`,
    };
  }
}
