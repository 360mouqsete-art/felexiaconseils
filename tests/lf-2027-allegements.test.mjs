import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {company} from '../src/content.mjs';

const slug = 'loi-de-finances-2027-allegements-regularisations';
const languages = ['fr', 'en', 'ar'];
const page = language => load(readFileSync(`dist/${language}/guides/${slug}/index.html`));
const editorial = $ => $('[data-imported-editorial]').text();

test('the 15 December 2026 finance-law guide is public in three languages', () => {
  const sitemap = load(readFileSync('dist/sitemap.xml'), {xmlMode:true});
  const locations = new Map();
  sitemap('url').each((_, element) => {
    locations.set(new URL(sitemap(element).find('loc').text()).pathname, sitemap(element).find('lastmod').text());
  });
  for (const language of languages) {
    const path = `/${language}/guides/${slug}/`;
    const $ = page(language);
    const canonical = company.origin + path;
    assert.equal(locations.get(path), '2026-12-15', path);
    assert.equal($('html').attr('lang'), language);
    assert.equal($('html').attr('dir'), language === 'ar' ? 'rtl' : 'ltr');
    assert.equal($('link[rel=canonical]').attr('href'), canonical);
    for (const target of languages) {
      assert.equal($(`head link[hreflang="${target}"]`).attr('href'), `${company.origin}/${target}/guides/${slug}/`);
    }
    assert.equal($('head link[hreflang="x-default"]').attr('href'), `${company.origin}/fr/guides/${slug}/`);
    assert.ok($('title').text().length <= 60, $('title').text());
    const graph = JSON.parse($('script[type="application/ld+json"]').text())['@graph'];
    const article = graph.find(node => node['@type'] === 'Article');
    assert.equal(article.datePublished, '2026-12-15');
    assert.equal(article.author['@type'], 'Person');
    assert.equal(article.author.name, 'My Abdelaziz Hadigui');
    assert.equal(article.image, `${company.origin}/images/guides/${slug}.webp`);
    assert.ok(graph.some(node => node['@type'] === 'FAQPage'));
    const image = $('main img.guide-cover-image').first();
    assert.equal(image.attr('src'), `/images/guides/${slug}.webp`);
    assert.match(image.attr('srcset'), new RegExp(`/images/guides/${slug}-640.webp 640w, /images/guides/${slug}.webp 1080w`));
    assert.equal(image.attr('width'), '1080');
    assert.equal(image.attr('height'), '1080');
    assert.ok(image.attr('alt').length > 20);
    assert.equal(image.parent().hasClass('guide-cover-frame-square'), true);
    const catalogue = load(readFileSync(`dist/${language}/guides/index.html`));
    const card = catalogue(`[data-guide-card][href="${path}"]`);
    assert.equal(card.length, 1, path);
    assert.equal(card.find('img').attr('alt'), image.attr('alt'));
  }
  const poster = readFileSync(`public/images/guides/${slug}.webp`);
  const small = readFileSync(`public/images/guides/${slug}-640.webp`);
  assert.equal(poster.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(poster.subarray(8, 12).toString('ascii'), 'WEBP');
  assert.equal(small.subarray(8, 12).toString('ascii'), 'WEBP');
});

test('the French article keeps the checked limits and does not overstate the vote', () => {
  const $ = page('fr');
  const text = editorial($);
  assert.match(text, /votée, publication au BO attendue/);
  assert.match(text, /revenu net imposable/);
  assert.match(text, /60 000/);
  assert.match(text, /700 DH/);
  assert.match(text, /4 200/);
  assert.match(text, /retenue à la source/);
  assert.match(text, /160 bis/);
  assert.match(text, /200 000/);
  assert.match(text, /plus de dix ans/);
  assert.match(text, /pour la première fois/);
  assert.match(text, /activité professionnelle/);
  assert.match(text, /5 %/);
  assert.match(text, /1,5 %/);
  assert.match(text, /10 000 DH/);
  assert.match(text, /50 000 DH/);
  assert.match(text, /62-17/);
  assert.match(text, /estimations/);
  assert.match(text, /Lekjaa/);
  assert.match(text, /45 %/);
  assert.match(text, /35 000 DH/);
  assert.match(text, /expérience depuis 2013/);
  assert.match(text, /Téléphone\/WhatsApp : 06 61 40 03 52/);
  assert.match(text, /Ce qu’il faut retenir/);
  assert.equal(/en vigueur|officielle|\b2022\b|05 25 41 05 83|petite taille|petites exploitations/.test(text), false);
  assert.equal(/\bamnistie\b/i.test(text), false);
  const html = $('[data-imported-editorial]').html();
  for (const href of [
    'https://www.chambredesrepresentants.ma/fr/AdoptionL2PLF2027',
    'https://medias24.com/2026/12/08/toutes-les-mesures-fiscales-de-la-loi-de-finances-2027-dans-le-detail-1800286/',
    'https://auditus.ma/publications/bareme-ir-2027-maroc/',
    'https://lematin.ma/economie/plf-2027-lexoneration-de-lir-sous-10000-dh-annoncee-par-lekjaa/371946',
    'https://www.upsilon-consulting.com/documents/loi-de-finances-2027-mesures-fiscales-upsilon-consulting.pdf',
    'https://fr.le360.ma/economie/cheques-impayes-une-nouvelle-amnistie-assortie-dune-contribution-liberatoire-de-15_VZK62OZRHVGBVEMORUSFEP2BY4/'
  ]) assert.ok(html.includes(href), href);
  assert.equal($('a[href="https://wa.me/212661400352"]').length > 0, true);
});

test('related tax guides link to the new article without moving their own dates', () => {
  const sitemap = load(readFileSync('dist/sitemap.xml'), {xmlMode:true});
  const dates = new Map();
  sitemap('url').each((_, element) => {
    dates.set(new URL(sitemap(element).find('loc').text()).pathname, sitemap(element).find('lastmod').text());
  });
  const french = ['loi-de-finances-2027-maroc-reformes-majeures', 'loi-de-finances-2026-au-maroc', 'cheque-maroc', 'revenus-fonciers-ir-maroc', 'ir-salarial-bareme-2026-maroc', 'taxe-professionnelle-au-maroc', 'delai-prescription-fiscale-maroc-2026'];
  for (const related of french) {
    const $ = load(readFileSync(`dist/fr/guides/${related}/index.html`));
    assert.equal($('a[href="/fr/guides/loi-de-finances-2027-allegements-regularisations/"]').length > 0, true, related);
  }
  assert.equal(dates.get('/fr/guides/loi-de-finances-2027-maroc-reformes-majeures/'), '2026-12-09');
  assert.equal(dates.get('/fr/guides/loi-de-finances-2026-au-maroc/'), '2026-12-03');
  assert.equal(dates.get('/fr/guides/cheque-maroc/'), '2026-12-03');
  for (const language of ['en', 'ar']) {
    const $ = load(readFileSync(`dist/${language}/guides/loi-de-finances-2027-maroc-reformes-majeures/index.html`));
    assert.equal($(`a[href="/${language}/guides/${slug}/"]`).length > 0, true, language);
  }
});
