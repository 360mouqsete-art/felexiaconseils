import {load} from 'cheerio';
import {adsIndependenceHtml, adsIndependenceSlugs} from './private-status.mjs';

function pageSlug(file) {
  return file.slice(3).replace(/(?:\/)?index\.html$/, '');
}

function insertAtBottom($, html) {
  const main = $('main').first();
  if (!main.length) return;
  main.append($(html));
}

export function applyAdsIndependenceNotices(pages) {
  for (const [file, html] of Object.entries(pages)) {
    if (!/^(fr|en|ar)\//.test(file) || !html.includes('<footer')) continue;
    const lang = file.slice(0, 2);
    const slug = pageSlug(file);
    const $ = load(html);
    const onLanding = adsIndependenceSlugs.has(slug);
    if (onLanding && !$('main .felexia-ads-notice').length && !$('main .felexia-landing-disclaimer').length) {
      insertAtBottom($, adsIndependenceHtml(lang));
    }
    if (onLanding && slug !== 'tarifs' && !$('main a[href="/' + lang + '/tarifs/"]').length) {
      const label = lang === 'en' ? 'See the published prices' : lang === 'ar' ? 'اطلعوا على الأسعار المنشورة' : 'Voir les tarifs publiés';
      const host = $('main .felexia-ads-notice, main .felexia-landing-disclaimer').last();
      if (host.length) host.append(`<p><a href="/${lang}/tarifs/">${label}</a></p>`);
    }
    if (!onLanding && !$('.felexia-ads-notice-footer').length) {
      const footerNotice = adsIndependenceHtml(lang, {footer: true});
      const footer = $('footer').first();
      const existing = footer.find('#cabinet-prive');
      if (existing.length) existing.before(footerNotice);
      else footer.append(footerNotice);
    }
    pages[file] = $.html();
  }
  return pages;
}
