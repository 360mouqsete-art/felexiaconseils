import {execFileSync} from 'node:child_process';
import {editorialDate} from './seo-content.mjs';

// Institutional pages have no article date. Their sitemap lastmod is the day
// the source that writes them was last committed, not a shared editorial stamp.
const sources = {
  home: 'src/homepage-direction.mjs',
  editorial: 'src/editorial.mjs',
  reference: 'src/reference-content.mjs',
  pages: 'src/pages.mjs',
  chrome: 'src/templates.mjs'
};

export function sourceCommitDate(file) {
  try {
    const value = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], {encoding: 'utf8'}).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
  } catch {
    return '';
  }
}

export function institutionalLastmod(route) {
  const local = String(route || '').replace(/^\/(fr|en|ar)/, '') || '/';
  let key = 'chrome';
  if (local === '/') key = 'home';
  else if (/^\/(mentions-legales|politique-confidentialite|cgu|cookies|legal|privacy|terms)(\/|$)/.test(local)) key = 'editorial';
  else if (/^\/(tarif|faq)(\/|$)/.test(local)) key = 'reference';
  else if (/^\/contact(\/|$)/.test(local)) key = 'pages';
  return sourceCommitDate(sources[key]) || editorialDate;
}
