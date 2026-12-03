import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const mark = {
  fr: 'PLF 2027, en cours d’adoption',
  en: '2027 Finance Bill, still being adopted',
  ar: 'مشروع قانون المالية 2027، قيد الاعتماد'
};

test('the 3 December 2026 note is on the guides that already treat the subjects', () => {
  const pages = [
    ['dist/fr/guides/facturation-electronique-maroc/index.html', 'fr', 'einvoice'],
    ['dist/en/guides/facturation-electronique-maroc/index.html', 'en', 'einvoice'],
    ['dist/ar/guides/facturation-electronique-maroc/index.html', 'ar', 'einvoice'],
    ['dist/fr/guides/cheque-maroc/index.html', 'fr', 'cheque'],
    ['dist/fr/guides/acomptes-provisionnels-dis-au-maroc/index.html', 'fr', 'advance'],
    ['dist/fr/guides/loi-de-finances-2026-au-maroc/index.html', 'fr', 'cash'],
    ['dist/fr/guides/attestation-regularite-fiscale-dgi-2026/index.html', 'fr', 'certificate']
  ];
  for (const [path, lang, topic] of pages) {
    const $ = load(readFileSync(path));
    const box = $(`aside[data-plf-2027="${topic}"]`);
    assert.equal(box.length, 1, path);
    assert.match(box.text(), new RegExp(mark[lang]));
    assert.equal($('meta[property="article:modified_time"]').attr('content'), '2026-12-03', path);
    assert.equal(/comptab|expert-compt|accounting|accountant|bookkeep|محاسب|inspecteur|inspector|مفتش/i.test(box.text()), false, path);
  }
});

test('the new electronic-invoicing guide stays optional and unsanctioned', () => {
  for (const lang of ['fr', 'en', 'ar']) {
    const $ = load(readFileSync(`dist/${lang}/guides/facture-electronique-2027/index.html`));
    const text = $('main').text();
    assert.match(text, new RegExp(mark[lang]));
    assert.match(text, /145/);
    assert.equal(/comptab|expert-compt|accounting|accountant|bookkeep|محاسب|inspecteur|inspector|مفتش/i.test(text), false, lang);
  }
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  assert.match(sitemap, /\/fr\/guides\/facture-electronique-2027\/<\/loc><lastmod>2026-12-03</);
});
