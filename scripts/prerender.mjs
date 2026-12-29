// Writes one real HTML file per language and page, plus sitemap.xml and 404.html.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ssrDir = path.resolve(".ssr");
const { render, ROUTES, LANG_CODES, SITE, buildPath, hasPage } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const alternates = (route) =>
  [...LANG_CODES.filter((lang) => hasPage(lang, route.page)).map((lang) => [lang, lang]), ["x-default", "en"]].map(([code, lang]) => [code, SITE + buildPath({ ...route, lang })]);

const missing = new Map();
const sitemap = [];
let written = 0;
const today = new Date().toISOString().slice(0, 10);

for (const lang of LANG_CODES) {
  for (const route of ROUTES) {
    if (!hasPage(lang, route.page)) continue;
    const page = await render({ ...route, lang });
    // Source strings are English or Korean, so those may stand as they are in their own language.
    for (const key of page.missing) {
      const isKorean = /[가-힣]{2}/.test(key);
      if (lang === (isKorean ? "ko" : "en")) continue;
      missing.set(key, [...new Set([...(missing.get(key) ?? []), lang])]);
    }

    const noindex = route.page === "privacy" || route.page === "terms";
    const card = existsSync(`dist/og/${route.festivalId ?? route.page}.jpg`) ? `${SITE}/og/${route.festivalId ?? route.page}.jpg` : `${SITE}/og-image.jpg`;
    const head = [
      `<title>${esc(page.seo.title)}</title>`,
      `<meta name="description" content="${esc(page.seo.description)}" />`,
      `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
      `<link rel="canonical" href="${page.seo.url}" />`,
      ...alternates(route).map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}" />`),
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="Corea Labs" />`,
      `<meta property="og:url" content="${page.seo.url}" />`,
      `<meta property="og:title" content="${esc(page.seo.title)}" />`,
      `<meta property="og:description" content="${esc(page.seo.description)}" />`,
      `<meta property="og:image" content="${card}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    ].join("\n    ");

    const html = template
      .replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head)
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`);
    const dir = path.join("dist", buildPath({ ...route, lang }));
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, "index.html"), html);
    written++;
    if (!noindex) {
      sitemap.push(`  <url>\n    <loc>${page.seo.url}</loc>\n    <lastmod>${today}</lastmod>\n${alternates(route).map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`).join("\n")}\n  </url>`);
    }
  }
}

writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.join("\n")}\n</urlset>\n`);
writeFileSync("dist/404.html", `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Corea Labs</title><body style="font:18px/1.6 system-ui;max-width:32rem;margin:20vh auto;padding:0 1.5rem"><h1>We could not find that page</h1><p>The link may be old or mistyped.</p><p><a href="/">Go to the home page</a> or <a href="/festivals/">see all festivals</a>.</p></body></html>\n`);
rmSync(ssrDir, { recursive: true });

console.log(`Wrote ${written} pages.`);
if (missing.size) {
  writeFileSync("missing-translations.json", JSON.stringify(Object.fromEntries(missing), null, 1));
  console.error(`${missing.size} strings have no translation. See missing-translations.json`);
  process.exit(1);
}
