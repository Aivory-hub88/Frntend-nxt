// Runs after `next build`. The single root layout renders <html lang="en"> for
// every route, so the prerendered HTML of the translated pages is corrected here.
// HtmlLangSync still covers client-side navigation.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const LOCALES = ['id', 'ar', 'ja', 'ko', 'zh', 'de', 'nl', 'es', 'pt', 'fr'];

export function setHtmlLang(html, locale) {
  const attrs = locale === 'ar' ? 'lang="ar" dir="rtl"' : `lang="${locale}"`;
  if (html.includes(`<html ${attrs}`)) return html;
  if (!html.includes('<html lang="en"')) throw new Error('no <html lang="en"> to replace');
  return html.replace('<html lang="en"', `<html ${attrs}`);
}

function htmlFiles(dir) {
  return readdirSync(dir, { recursive: true })
    .filter((file) => file.endsWith('.html'))
    .map((file) => path.join(dir, file));
}

function run(root) {
  // `output: 'standalone'` copies the prerendered pages, and that copy is served.
  for (const appDir of ['.next/server/app', '.next/standalone/.next/server/app']) {
    for (const locale of LOCALES) {
      const dir = path.join(root, appDir, locale);
      const files = existsSync(dir) ? htmlFiles(dir) : [];
      // Fail the build instead of shipping the wrong language silently.
      if (files.length === 0) throw new Error(`no prerendered pages in ${dir}`);
      for (const file of files) {
        writeFileSync(file, setHtmlLang(readFileSync(file, 'utf8'), locale));
      }
    }
  }
  console.log(`set-html-lang: ${LOCALES.join(', ')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.cwd());
}
