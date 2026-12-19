// Post-build step:
//  1. Render the React app to static HTML and inject it into dist/index.html
//     (fast first paint, and crawlers / link previews see real content).
//  2. Fill in the absolute site URL used by canonical, Open Graph and JSON-LD.
//  3. Write sitemap.xml and robots.txt for that URL.
//
// Site URL priority: SITE_URL env var → Vercel production domain → fallback.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://dev-golakiya.vercel.app'
).replace(/\/+$/, '');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const appHtml = render();

const templatePath = path.join(dist, 'index.html');
let html = await readFile(templatePath, 'utf8');
if (!html.includes('<!--app-html-->')) throw new Error('index.html is missing the <!--app-html--> placeholder');
html = html.replace('<!--app-html-->', appHtml).replaceAll('__SITE_URL__', siteUrl);
await writeFile(templatePath, html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered dist/index.html (${(html.length / 1024).toFixed(1)} kB) for ${siteUrl}`);
