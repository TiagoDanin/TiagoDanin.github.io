// Generates the short links to the apps into public/r/.
//
//   /r/0002001/            app 0002 (4 digits) + network 001 (3 digits)
//   /r/wrapped-love/001/   the same page, by the app's readable id
//
// One small HTML file per address. GitHub Pages cannot answer with a redirect
// that depends on the device, so the page picks the store itself, with no React
// or navbar to load first. Codes and ids are pasted into social bios: never
// change or reuse one.

import fs from 'fs';
import path from 'path';

import { queryCollection } from 'nextjs-studio/server';

import { HTML_LANG, localePath, type Locale } from '../src/lib/i18n/locales.js';

const siteUrl = 'https://tiagodanin.com';
const outDir = path.join(process.cwd(), 'public/r');

/** `pt` in an App Store campaign link: the account's provider id, the same for every app. */
const APPLE_PROVIDER_ID = '130089374';

interface ShortLink {
  code: string;
  name: string;
  slug: string;
  /** Readable id in /r/<linkId>/<network>/; the slug when absent. */
  linkId?: string;
  /** Absent until the app is live on Google Play. */
  androidPackage?: string;
  /** Absent until the app is live on the App Store. */
  appleId?: string;
  /** Used instead of /app/<slug>/ by an app that has no page on the site. */
  fallbackPath?: string;
}

interface Source {
  code: string;
  source: string;
}

function assertCodes(label: string, codes: string[], digits: number): void {
  const format = new RegExp(`^\\d{${digits}}$`);
  const invalid = codes.filter((code, index) => !format.test(code) || codes.indexOf(code) !== index);
  if (codes.length === 0 || invalid.length > 0) {
    throw new Error(`${label}: codes must be unique strings of ${digits} digits. Wrong: ${invalid.join(', ') || 'no entries'}`);
  }
}

/** An id starts with a letter, so it never lands on a numeric code's folder. */
function assertLinkIds(ids: string[]): void {
  const invalid = ids.filter((id, index) => !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id) || ids.indexOf(id) !== index);
  if (invalid.length > 0) {
    throw new Error(`shortlinks: ids must be unique lowercase slugs. Wrong: ${invalid.join(', ')}`);
  }
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
}

function destinations(app: ShortLink, source: string) {
  const utm = new URLSearchParams({
    utm_source: source,
    utm_medium: 'social',
    utm_campaign: 'social',
    utm_content: 'link_in_bio',
    utm_term: app.slug,
  }).toString();
  const sitePage = (locale: Locale) =>
    `${siteUrl}${localePath(locale, app.fallbackPath ?? `/app/${app.slug}/`)}?${utm}`;

  return {
    // Play only hands the app what is inside `referrer`, encoded as one value.
    android: app.androidPackage
      ? `https://play.google.com/store/apps/details?id=${app.androidPackage}&referrer=${encodeURIComponent(utm)}`
      : null,
    // Apple ignores utm_* and attributes by `pt` + `ct`.
    ios: app.appleId
      ? `https://apps.apple.com/app/id${app.appleId}?pt=${APPLE_PROVIDER_ID}&ct=${source}&mt=8&${utm}`
      : null,
    en: sitePage('en'),
    br: sitePage('br'),
  };
}

function page(app: ShortLink, source: string): string {
  const to = destinations(app, source);
  const name = escapeHtml(app.name);
  const fallback = escapeHtml(to.en);

  // iPadOS introduces itself as a Mac; the touch points are what tells them apart.
  return `<!doctype html>
<html lang="${HTML_LANG.en}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${name}</title>
<script>
(function () {
  var to = ${JSON.stringify(to).replace(/</g, '\\u003c')};
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var store = ios ? to.ios : /Android/.test(ua) ? to.android : null;
  location.replace(store || (/^pt/i.test(navigator.language) ? to.br : to.en));
})();
</script>
<noscript><meta http-equiv="refresh" content="0;url=${fallback}"></noscript>
</head>
<body><p><a href="${fallback}">${name}</a></p></body>
</html>
`;
}

const apps = [...queryCollection('shortlinks').locale('en')] as unknown as ShortLink[];
const sources = [...queryCollection('shortlinksources').locale('en')] as unknown as Source[];
const appPages = new Set([...queryCollection('googleplay').locale('en')].map((app) => app.slug));

assertCodes('shortlinks', apps.map((app) => app.code), 4);
assertCodes('shortlinksources', sources.map((source) => source.code), 3);
assertLinkIds(apps.map((app) => app.linkId ?? app.slug));
for (const app of apps) {
  if (!app.fallbackPath && !appPages.has(app.slug)) {
    throw new Error(`shortlinks ${app.code}: there is no /app/${app.slug}/ page, so it needs a fallbackPath`);
  }
}

fs.rmSync(outDir, { recursive: true, force: true });
for (const app of apps) {
  for (const { code, source } of sources) {
    for (const address of [`${app.code}${code}`, `${app.linkId ?? app.slug}/${code}`]) {
      const dir = path.join(outDir, address);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), page(app, source), 'utf8');
    }
  }
}

console.log(`[short links] ${apps.length} apps x ${sources.length} networks -> public/r/`);
