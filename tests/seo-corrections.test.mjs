import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {company} from '../src/content.mjs';
import {landingDisclaimer, privateNotice, privateNoticeShort} from '../src/private-status.mjs';

const page = path => load(readFileSync(path));
const languages = ['fr', 'en', 'ar'];

test('contact mobile matches the Google Business number and the office line stays labelled', () => {
  for (const lang of languages) {
    const $ = page(`dist/${lang}/contact/index.html`);
    const mobile = $('main a[href^="tel:"]').filter((_, el) => /Téléphone\/WhatsApp|Phone\/WhatsApp|الهاتف\/واتساب/.test($(el).text())).first();
    assert.equal(mobile.attr('href'), 'tel:+212661400352', lang);
    assert.match(mobile.text(), /06 61 40 03 52/);
    assert.equal($('main a[href*="wa.me"]').filter((_, el) => $(el).find('h3').text().trim() === 'WhatsApp').length, 0, lang);
    const office = $('main a[href="tel:+212525410583"]').filter((_, el) => /Bureau|Office|المكتب/.test($(el).text()));
    assert.ok(office.length, lang);
    assert.match(office.first().text(), /05 25 41 05 83/);
    assert.ok(mobile.index() < office.first().index(), lang);
  }
});

test('LocalBusiness schema uses the mobile number and the Marrakech postal code', () => {
  const data = JSON.parse(page('dist/fr/index.html')('script[type="application/ld+json"]').text());
  const business = data['@graph'].find(node => [].concat(node['@type']).includes('LocalBusiness'));
  assert.equal(business.telephone, '+212 661 400 352');
  assert.equal(business.address.postalCode, '40000');
  assert.equal(business.contactPoint.find(point => point.contactType === 'office').telephone, company.officeInternational);
  const phone = business.contactPoint.find(point => point.contactType === 'telephone/whatsapp');
  assert.equal(phone.telephone, '+212 661 400 352');
  assert.equal(phone.url, 'https://wa.me/212661400352');
  assert.equal(business.contactPoint.some(point => point.contactType === 'whatsapp' || point.contactType === 'mobile'), false);
});

test('every sitemap URL has a real lastmod and the daily guides are included', () => {
  const $ = load(readFileSync('dist/sitemap.xml'), {xmlMode:true});
  const locations = new Map();
  $('url').each((_, element) => {
    const loc = $(element).find('loc').text();
    const lastmod = $(element).find('lastmod').text();
    assert.match(lastmod, /^\d{4}-\d{2}-\d{2}$/, loc);
    locations.set(new URL(loc).pathname, lastmod);
  });
  for (const lang of languages) {
    for (const [slug, date] of [['attestation-regularite-fiscale-dgi-2026', '2026-12-03'], ['radiation-registre-de-commerce-maroc-2026', '2026-11-28'], ['declaration-accident-du-travail-maroc-2026', '2026-11-29'], ['bureau-de-liaison-maroc-2026', '2026-11-30'], ['droits-de-timbre-maroc-2026', '2026-12-02'], ['reclamation-recours-imposition-maroc-2026', '2026-12-03'], ['facture-electronique-2027', '2026-12-03'], ['certificat-travail-solde-tout-compte-maroc-2026', '2026-12-04'], ['licenciement-motif-economique-maroc-2026', '2026-12-05'], ['delai-prescription-fiscale-maroc-2026', '2026-12-06'], ['declaration-honoraires-remunerations-tiers-article-151-maroc-2026', '2026-12-09'], ['loi-de-finances-2027-maroc-reformes-majeures', '2026-12-09'], ['taxe-terrains-urbains-non-batis-maroc-2026', '2026-12-10']]) {
      const path = `/${lang}/guides/${slug}/`;
      assert.equal(locations.get(path), date, path);
      assert.equal(readFileSync(`dist${path}index.html`, 'utf8').includes(slug), true);
    }
  }
  assert.equal([...locations.keys()].some(path => path.includes('brief-besoins-avant-choix-erp')), false);
});

test('Open Graph no longer uses the generic stock photo and the homepage has one clear heading', () => {
  for (const lang of languages) {
    const $ = page(`dist/${lang}/index.html`);
    assert.equal($('main h1').length, 1);
    assert.equal($('main h1 .d-brand').length, 0);
    assert.equal($('main .d-brand').length, 1);
    const image = $('meta[property="og:image"]').attr('content');
    assert.match(image, /\/assets\/og-felexia-conseils\.png$/);
    assert.equal(/Why-you-should-get-help|mylegal\/images\/static/.test(image), false);
  }
});

test('Mini ERP and the withdrawn ERP guide are absent, with redirects to the guides hub', () => {
  const site = ['dist/fr/tarif/creation/index.html', 'dist/en/tarif/creation/index.html', 'dist/ar/tarif/creation/index.html']
    .map(path => readFileSync(path, 'utf8')).join('\n');
  assert.equal(/Mini ERP|نظام ERP مصغر/i.test(site), false);
  const redirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects;
  for (const source of [
    '/fr/guides/brief-besoins-avant-choix-erp/',
    '/en/guides/brief-besoins-avant-choix-erp/',
    '/ar/guides/brief-besoins-avant-choix-erp/',
    '/en/guides/erp-needs-brief-before-selection/',
    '/ar/guides/موجز-الاحتياجات-قبل-اختيار-نظام-تدبير/'
  ]) {
    const rule = redirects.find(item => item.source === source);
    assert.equal(rule.statusCode, 301);
    assert.equal(rule.destination, source.slice(0, 4) + 'guides/');
  }
});

test('creation and SARL landing pages state the private status and link to the public portals', () => {
  for (const lang of languages) {
    for (const slug of ['creation-entreprise/', 'guides/creer-une-sarl-maroc/']) {
      const $ = page(`dist/${lang}/${slug}index.html`);
      const box = $('.felexia-landing-disclaimer');
      assert.equal(box.length, 1, `/${lang}/${slug}`);
      assert.equal(box.find('p').first().text(), landingDisclaimer[lang].text);
      assert.equal(box.find('a[href="https://www.cri-invest.ma/"]').length, 1);
      assert.equal(box.find('a[href="https://www.ompic.ma/"]').length, 1);
      assert.equal($('.felexia-private-notice span').text(), privateNoticeShort[lang]);
      assert.equal($('#cabinet-prive').text(), privateNotice[lang]);
      const main = $('main').text();
      assert.equal(/obtention du Registre du Commerce|Nous finalisons les démarches administratives|Délai moyen\s*:\s*10 jours|Votre société est créée/i.test(main), false, `/${lang}/${slug}`);
    }
  }
});
