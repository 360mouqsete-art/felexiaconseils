import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {adsIndependenceNotice, adsIndependenceSlugs} from '../src/private-status.mjs';

const languages = ['fr', 'en', 'ar'];
const noticeText = lang => {
  const copy = adsIndependenceNotice[lang];
  return `${copy.before}${copy.link}${copy.after}`;
};

test('official-procedure pages show the independence notice and link to published prices', () => {
  for (const lang of languages) {
    for (const slug of adsIndependenceSlugs) {
      const path = `dist/${lang}/${slug}/index.html`;
      const $ = load(readFileSync(path, 'utf8'));
      const notice = $('main .felexia-ads-notice');
      assert.equal(notice.length, 1, path);
      assert.equal(notice.text().replace(/\s+/g, ' ').trim(), noticeText(lang), path);
      assert.equal(notice.find(`a[href="/${lang}/tarifs/"]`).text(), adsIndependenceNotice[lang].link, path);
      assert.ok($(`main a[href="/${lang}/tarifs/"]`).length, path);
      const heading = $('main h1').first();
      assert.ok(heading.length, path);
      assert.ok(notice.closest('main').length, path);
      const crumb = $('main .seo-breadcrumb').first();
      if (crumb.length) assert.equal(crumb.next().is('.felexia-ads-notice'), true, path);
    }
  }
});

test('every language page carries the independence notice in the footer', () => {
  for (const lang of languages) {
    for (const slug of ['', 'contact/', 'creation-entreprise/', 'tarifs/']) {
      const path = `dist/${lang}/${slug}index.html`;
      const $ = load(readFileSync(path, 'utf8'));
      const notice = $('footer .felexia-ads-notice-footer');
      assert.equal(notice.length, 1, path);
      assert.equal(notice.text().replace(/\s+/g, ' ').trim(), noticeText(lang), path);
      assert.equal(notice.find(`a[href="/${lang}/tarifs/"]`).length, 1, path);
    }
  }
});

test('the French notice keeps the required Google Ads wording', () => {
  const html = readFileSync('dist/fr/creation-entreprise/index.html', 'utf8');
  assert.match(html, /FELEXIA Conseils est un cabinet de conseil juridique, social et fiscal privé, indépendant/);
  assert.match(html, /Nous ne sommes affiliés à aucune administration ni organisme public \(CRI, OMPIC, DGI, Tribunal de commerce, CNSS\)/);
  assert.match(html, /href="\/fr\/tarifs\/">page Tarifs<\/a>/);
  assert.equal(/comptab/i.test(html), false);
  assert.equal(html.includes('2022'), false);
});

test('/tarif/creation remains a real priced page in each language', () => {
  for (const lang of languages) {
    const $ = load(readFileSync(`dist/${lang}/tarif/creation/index.html`, 'utf8'));
    assert.equal($('main h1').length, 1);
    assert.ok($('main .felexia-prices, main #tarifs, main .felexia-price-scroll').length);
    assert.ok($('main').text().includes('DH') || $('main').text().includes('درهم'));
  }
});
