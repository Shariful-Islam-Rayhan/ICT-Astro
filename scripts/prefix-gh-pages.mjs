import fs from 'node:fs';
import path from 'node:path';

const rawBase = (process.env.SITE_BASE || '').trim();
if (!rawBase || rawBase === '/') {
  console.log('[prefix-gh-pages] No SITE_BASE set; skipping rewrite.');
  process.exit(0);
}

const BASE = '/' + rawBase.replace(/^\/+|\/+$/g, '');
const BASE_ESC = BASE.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const DIST = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(DIST)) {
  console.error('[prefix-gh-pages] dist/ directory not found.');
  process.exit(1);
}

// Ensure GitHub Pages serves _astro/ and dotfiles cleanly
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

const PREFIXES = [
  'assets/',
  'fonts/',
  '_astro/',
  'about/',
  'distribution/',
  'solutions/',
  'partners/',
  'services/',
  'testing-center/',
  'ai-agent/',
  'contact/',
  'uae/',
  'clients/',
  'llms\\.txt',
  'robots\\.txt',
  'sitemap\\.xml',
];

const alt = PREFIXES.join('|');
// Rewrite root-relative attribute/CSS/JSON paths like "/assets/...", '/partners/...', url(/fonts/...), avoiding double-prefixing
const attrRe = new RegExp(`(["'(\x60])\\/(?!${BASE_ESC}\\/)(${alt})`, 'g');
// Rewrite exact home links href="/" or href='/'
const homeHrefRe = new RegExp(`(href=["'])\\/(["'#])`, 'g');
// Rewrite JS root-relative string literals containing /partners/ etc. when followed by dynamic template expr `${...}`
const exts = new Set(['.html', '.css', '.js', '.xml']);

let touched = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      const orig = fs.readFileSync(full, 'utf8');
      let next = orig.replace(attrRe, `$1${BASE}/$2`);
      next = next.replace(homeHrefRe, `$1${BASE}/$2`);
      // Also rewrite absolute canonical/sitemap URLs only when SITE_URL is explicitly github.io
      if (process.env.SITE_URL && process.env.SITE_URL.includes('github.io')) {
        const origin = process.env.SITE_URL.replace(/\/+$/, '');
        next = next.replaceAll(`https://ict-international.ae/`, `${origin}${BASE}/`);
        next = next.replaceAll(`"https://ict-international.ae"`, `"${origin}${BASE}"`);
      }
      if (next !== orig) {
        fs.writeFileSync(full, next, 'utf8');
        touched += 1;
      }
    }
  }
}

walk(DIST);
console.log(`[prefix-gh-pages] Applied base "${BASE}" to ${touched} file(s) and wrote dist/.nojekyll.`);
