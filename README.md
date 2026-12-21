# ICT International LLC — Astro Website

Modern, modular static enterprise website built with **Astro 5** for **I C T INTERNATIONAL L.L.C** (Business Bay, Dubai, UAE · Established 2017).

- **Live Preview (GitHub Pages):** https://shariful-islam-rayhan.github.io/ICT-Astro/
- **Production Target:** Cloudflare Workers (`wrangler.jsonc` + `worker/index.js`)

## Key Highlights
- **56 Static SEO Pages + `/sitemap.xml` + `/llms.txt` + `robots.txt`**
- **5 Global Distribution Brands:** Caltor.ai, Zilk.ai, ORing, Bivocom & NPCOM (with official brand links and SKU catalogs)
- **12 Enterprise IT Solution Pillars:** Cyber Security, Networking, Data Centers, Cloud & IoT, Industrial IoT, Structured Cabling, Wireless, IP Telephony & UC, Video Surveillance, Boardroom AV, Power Backup & UPS, Managed IT Support
- **30 Dedicated Partner Pages:** Flagship Microsoft Hub (`/partners/microsoft/`) + 29 unique Vendor Dossier pages (`/partners/<slug>/`)
- **Authorized Testing Center:** Pearson VUE, PSI Exams, Meazure Learning & ICAI (`Book For Exam ↗` + Google Maps directions)
- **ICT AI Agent Workspace (`/ai-agent/`):** Full-site knowledge base, live `oringnet.com` lookup API (active in dev & Cloudflare Worker), and instant `sales@ict-international.ae` quotation routing
- **Smooth Motion:** Lenis inertia scrolling, staggered scroll-reveal animations, masked Hero typography entrance, metric count-up, and continuous logo hover loop

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321 (includes live /api/web-lookup/ endpoint)
npm run build    # outputs clean static build to ./dist
```

## Project Structure

```text
├── public/                 # Self-hosted fonts, WebP brand/partner/client/testing logos, llms.txt, robots.txt
├── scripts/                # GitHub Pages base-path post-build helper (prefix-gh-pages.mjs)
├── src/
│   ├── components/         # Layout (Header, Footer, FloatingControls, RfqDrawer), Brand, SEO, Sections
│   ├── data/               # Company, Distribution, Solutions, Partners (30), Testing Center (4)
│   ├── layouts/            # BaseLayout (SEO JSON-LD, Lenis, global scroll reveal)
│   ├── lib/                # Server-side live ORing web lookup helper (webLookup.mjs)
│   ├── pages/              # All 56 routes + sitemap.xml.ts
│   └── styles/             # Design tokens, self-hosted fonts, global stylesheet
├── worker/                 # Cloudflare Worker adapter (serves /api/web-lookup/ + static assets)
└── .github/workflows/      # Automatic GitHub Pages deployment workflow
```
