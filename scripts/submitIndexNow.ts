// Tells Bing (and through it ChatGPT search) about every URL in the two site
// sitemaps, via IndexNow. Runs in CI after the Pages deploy, so the crawler
// fetches the new content and not the previous version.
//
// shortcut: submits every URL on each deploy, not only the changed ones; fine
// under IndexNow's 10,000-URL limit, revisit when the sitemaps outgrow it.

import fs from 'fs';
import path from 'path';

const HOST = 'tiagodanin.com';
const KEY = '29f4a1e4aa584b80540ee4d5d96d415d';
const SITEMAPS = ['sitemap-site.xml', 'sitemap-site-br.xml'];

const urls = SITEMAPS.flatMap((file) => {
  const xml = fs.readFileSync(path.join(process.cwd(), 'public', file), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}).filter((url) => url.startsWith(`https://${HOST}/`));

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
});

console.log(`IndexNow: ${urls.length} URLs, HTTP ${response.status}`);
if (!response.ok) process.exit(1);
