import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const languages = ['fr', 'en', 'ar'];
const unavailable = {fr: 'Non proposé', en: 'Not offered', ar: 'غير مقترح'};
const physique = {fr: 'Personne physique', en: 'Sole trader', ar: 'شخص ذاتي'};

function priceRows($) {
  return $('main .felexia-prices table tbody tr').toArray().map(row => {
    const cells = load(row)('th,td').toArray().map(cell => load(cell).text().replace(/\s+/g, ' ').trim());
    return cells;
  });
}

test('personne physique shows only the 2 000 DH HT price without domiciliation', () => {
  const paths = [];
  for (const lang of languages) {
    paths.push(`dist/${lang}/tarifs/index.html`, `dist/${lang}/tarif/creation/index.html`, `dist/${lang}/domiciliation/index.html`);
    paths.push(`dist/${lang}/guides/creer-une-sarl-maroc/index.html`);
  }
  for (const path of paths) {
    const $ = load(readFileSync(path, 'utf8'));
    const lang = path.split('/')[1];
    const rows = priceRows($);
    const row = rows.find(cells => cells[0].includes(physique[lang]));
    assert.ok(row, path);
    assert.match(row[1], /2 000 DH HT/);
    assert.equal(row[2], unavailable[lang], path);
    assert.equal(row[3], unavailable[lang], path);
    assert.equal(/1 490|1 990|2 490/.test(row.join(' ')), false, path);
    const sarl = rows.find(cells => /SARL AU/.test(cells[0]));
    assert.match(sarl[1], /3 490 DH HT/);
    assert.match(sarl[2], /3 990 DH HT/);
    assert.match(sarl[3], /4 490 DH HT/);
    const note = $('main .felexia-price-note').text();
    assert.match(note, /HT|excluding tax|دون احتساب الضريبة/);
    assert.match(note, /TVA 20 %|20% VAT|20٪/);
    assert.equal(note.includes('10 décembre 2026') && lang !== 'fr', false, path);
    assert.match(note, /Frais officiels inclus|Official fees are included|المصاريف الرسمية مشمولة/);
    assert.equal(/\bTTC\b|tax included|مع الرسوم/.test($('main').text()), false, path);
  }
});

test('structured data keeps the sole-trader offer at 2 000 DH excluding VAT', () => {
  for (const lang of languages) {
    for (const slug of ['tarifs', 'tarif/creation', 'domiciliation', 'tarif/domiciliation']) {
      const $ = load(readFileSync(`dist/${lang}/${slug}/index.html`, 'utf8'));
      const graph = JSON.parse($('script[type="application/ld+json"]').text())['@graph'];
      const offers = graph.filter(node => node['@type'] === 'Offer');
      const physiqueOffers = offers.filter(node => /physique-/.test(node['@id']));
      assert.equal(physiqueOffers.length, 1, `/${lang}/${slug}/`);
      assert.equal(physiqueOffers[0].price, '2000');
      assert.equal(physiqueOffers[0].priceSpecification.valueAddedTaxIncluded, false);
      assert.equal(offers.every(node => node.priceSpecification.valueAddedTaxIncluded === false), true, `/${lang}/${slug}/`);
      assert.equal(offers.some(node => node.price === '1490' || node.price === '1990' || node.price === '2490'), false, `/${lang}/${slug}/`);
      assert.equal(offers.some(node => node['@id'].endsWith('#sarlau-1') && node.price === '3990'), true);
      assert.equal(offers.some(node => node['@id'].endsWith('#dom-6') && node.price === '990'), true);
    }
  }
});
