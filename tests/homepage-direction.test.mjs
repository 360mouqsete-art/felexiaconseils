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
      assert.match(card.text(), /Avis Google/);
      const translation = card.find('.d-review-tr').text().replace(/^traduction\s*/, '');
      const expected = lang === 'fr' ? review.fr : lang === 'en' ? review.en : review.ar;
      assert.equal(translation, expected || '');
      if (expected) assert.match(card.find('.d-review-tr span').text(), /^traduction$/);
    });
  }
  assert.match($('a.d-google').text(), /5,0 sur Google · 16 avis/);
});

test('Felexia software sits after the services and is not named FelexiaERP', () => {
  for (const lang of ['fr', 'en', 'ar']) {
    const page = load(readFileSync(new URL(`../dist/${lang}/index.html`, import.meta.url)));
    const software = page('main .d-software a');
    assert.equal(software.attr('href'), 'https://felexia.pro');
    assert.match(software.text(), /Essentiel/);
    assert.match(software.text(), /Pro/);
    assert.ok(page('.d-bento').index() < page('.d-software').parent().index() || page('.d-software').closest('.d-bento').length === 1);
    assert.ok(page('.d-bento').index() < page('.d-steps').index());
    assert.equal(page('main').text().includes('FelexiaERP'), false);
    assert.equal(page('header a.nav-felexia').attr('href'), 'https://felexia.pro');
    assert.equal(page('.d-more a[href*="felexia.pro"]').length, 0);
  }
});
