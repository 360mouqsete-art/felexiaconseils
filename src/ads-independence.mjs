import {load} from 'cheerio';
import {adsIndependenceHtml, adsIndependenceSlugs} from './private-status.mjs';

function pageSlug(file) {
  return file.slice(3).replace(/(?:\/)?index\.html$/, '');
}

function insertNearTop($, html) {
  const notice = $(html);
  const main = $('main').first();
  if (!main.length) return;
  const crumb = main.find('.seo-breadcrumb').first();
  if (crumb.length) {
    crumb.after(notice);
    return;
  }
  const heading = main.find('h1').first();
  if (heading.length) heading.before(notice);
  else main.prepend(notice);
}

export function applyAdsIndependenceNotices(pages) {
  for (const [file, html] of Object.entries(pages)) {
    if (!/^(fr|en|ar)\//.test(file) || !html.includes('<footer')) continue;
    const lang = file.slice(0, 2);
    const slug = pageSlug(file);
    const $ = load(html);
    if (!$('.felexia-ads-notice-footer').length) {
      const footerNotice = adsIndependenceHtml(lang, {footer: true});
      const footer = $('footer').first();
      const existing = footer.find('#cabinet-prive');
      if (existing.length) existing.before(footerNotice);
      else footer.append(footerNotice);
    }
    if (adsIndependenceSlugs.has(slug) && !$('main .felexia-ads-notice').length) {
      insertNearTop($, adsIndependenceHtml(lang));
      if (!$('main a[href="/' + lang + '/tarifs/"]').length) {
        $('main .felexia-ads-notice').append(`<p><a href="/${lang}/tarifs/">${lang === 'en' ? 'See the published prices' : lang === 'ar' ? 'اطلعوا على الأسعار المنشورة' : 'Voir les tarifs publiés'}</a></p>`);
      }
    }
    pages[file] = $.html();
  }
  return pages;
}
