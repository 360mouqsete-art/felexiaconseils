import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {googleMapsUrl, googleReviews} from '../src/google-reviews.mjs';

const $ = load(readFileSync(new URL('../dist/fr/index.html', import.meta.url)));

test('the French homepage keeps one heading, the cabinet schema and real links', () => {
  assert.equal($('main h1').length, 1);
  assert.match($('title').text(), /Création de société au Maroc/);
  assert.match($('link[rel="stylesheet"]').last().attr('href'), /^\/home-direction\.css/);
  const data = JSON.parse($('script[type="application/ld+json"]').text());
  const organization = data['@graph'].find(node => [].concat(node['@type']).includes('LegalService'));
  assert.equal(organization.address.addressLocality, 'Marrakech');
  assert.deepEqual(organization.aggregateRating, {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '16',
    bestRating: '5',
    worstRating: '1'
  });
  assert.equal(JSON.stringify(data).includes('priceCurrency'), false);
  assert.equal($('main').text().includes('MAD'), false);
  for (const href of ['/fr/create/','/fr/creation-entreprise/','/fr/domiciliation/','/fr/modify-company/','/fr/contact/','/fr/guides/creer-une-sarl-maroc/']) {
    assert.ok($(`main a[href="${href}"]`).length, href);
  }
});

test('the homepages quote the six Google reviews and link the 5.0 badge', () => {
  assert.equal(googleReviews.length, 6);
  assert.equal(googleReviews.some(review => /hafsa/i.test(review.name + review.text)), false);
  for (const lang of ['fr', 'en', 'ar']) {
    const page = load(readFileSync(new URL(`../dist/${lang}/index.html`, import.meta.url)));
    const badge = page('a.d-google');
    assert.equal(badge.attr('href'), googleMapsUrl);
    assert.equal(badge.attr('target'), '_blank');
    assert.equal(badge.attr('rel'), 'noopener');
    assert.match(badge.text(), /16/);
    assert.ok(page('.d-reviews').index() < page('.d-close').index());
    assert.equal(page('.d-review').length, 6);
    assert.equal(page('main').text().includes('Hafsa'), false);
    assert.equal(/comptab|accounting|محاسب/i.test(page('main').text()), false);
    page('.d-review').each((index, element) => {
      const review = googleReviews[index];
      const card = page(element);
      const quote = card.find('blockquote');
      assert.equal(quote.find('p').text(), review.text);
      if (lang === 'ar' && review.lang !== 'ar') {
        assert.equal(quote.attr('dir'), 'ltr');
        assert.equal(quote.attr('lang'), review.lang);
      }
      assert.equal(card.find('.d-review-who strong').text(), review.name);
      assert.equal(card.find('.d-stars').text(), '★★★★★');
      const source = lang === 'en' ? 'Google review' : lang === 'ar' ? 'تقييم Google' : 'Avis Google';
      assert.match(card.text(), new RegExp(source));
      const translation = card.find('.d-review-tr').text().replace(/^traduction\s*/, '');
      const expected = lang === 'fr' ? review.fr : lang === 'en' ? review.en : review.ar;
      assert.equal(translation, expected || '');
      if (expected) assert.match(card.find('.d-review-tr span').text(), /^traduction$/);
    });
  }
  assert.match($('a.d-google').text(), /5,0 sur Google · 16 avis/);
});

test('the homepage hero leads with the title, the Google chip and one pair of actions', () => {
  const lead = "Un cabinet de conseil juridique, social et fiscal à Marrakech : création de société, domiciliation et modifications, même depuis l'étranger. Votre devis avant tout engagement.";
  const hero = $('.d-hero .d-copy').children().map((_, element) => element.name === 'h1' ? 'h1' : $(element).attr('class') || element.name).get();
  assert.deepEqual(hero, ['d-kicker', 'h1', 'd-rate', 'd-actions', 'd-lead']);
  assert.equal($('.d-hero .d-lead').text(), lead);
  assert.equal($('.d-hero .d-scope').length, 0);
  assert.equal($('.d-hero a[href="https://wa.me/212661400352"]').length, 1);
  assert.equal($('.d-hero a[href="/fr/contact/"]').length, 1);
  assert.equal($('.d-hero a[href="/fr/create/"]').length, 0);
  assert.match($('.d-note').text(), /sans nous substituer à l'administration/);
  assert.equal($('.d-tile').length, 4);
  assert.equal($('.d-close a[href="/fr/create/"]').length, 1);
  assert.equal($('.d-close a[href="/fr/contact/"]').length, 0);
  assert.match(readFileSync(new URL('../public/home-direction.js', import.meta.url), 'utf8'), /fx-mobile-actions/);
  assert.match(readFileSync(new URL('../public/home-direction.css', import.meta.url), 'utf8'), /\.fx-mobile-actions\.is-stuck/);
  assert.match(readFileSync(new URL('../public/seo.css', import.meta.url), 'utf8'), /a\.whatsapp,a\[class\*="25D366"\]\{display:none\}/);
});
