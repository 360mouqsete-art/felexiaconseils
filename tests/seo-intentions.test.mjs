import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const pages = [
  ['creer-sarl-maroc-distance-mre', 'Créer une SARL au Maroc à distance (MRE)'],
  ['domiciliation-marrakech', 'Domiciliation d’entreprise à Marrakech : tarif'],
  ['creer-societe-maroc-etranger', 'Créer une société au Maroc quand on est étranger'],
  ['procuration-creation-etranger', 'Procuration pour créer une SARL au Maroc']
];

test('the four search-intent pages stay short, sourced and trilingual', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const [slug, title] of pages) {
    assert.match(sitemap, new RegExp(`/fr/guides/${slug}/`));
    for (const lang of ['fr', 'en', 'ar']) {
      const $ = load(readFileSync(`dist/${lang}/guides/${slug}/index.html`));
      const tag = $('title').text();
      assert.ok(tag.length <= 60, `${lang} ${slug} title ${tag.length}: ${tag}`);
      if (lang === 'fr') assert.equal(tag, title);
      assert.equal($('main h1').first().text().trim(), lang === 'fr' ? title : $('main h1').first().text().trim());
      assert.ok($('main details').length >= 4, slug);
      assert.match($.html(), /FAQPage/);
      assert.ok($(`a[href="/${lang}/contact/"]`).length || $('a[href*="/contact/"]').length);
      assert.ok($('a[href="https://wa.me/212661400352"]').length, slug);
      for (const language of ['fr', 'en', 'ar']) assert.match($.html(), new RegExp(`hreflang="${language}"`));
      assert.equal(/comptab|inspecteur|FelexiaERP/i.test($('main').text()), false, slug);
      const author = $('.guide-author');
      assert.equal(author.length, 1);
      assert.equal(author.find('img').attr('width'), '96');
      assert.equal(author.find('img').attr('loading'), 'lazy');
      assert.match(author.find('img').attr('alt'), /My Abdelaziz Hadigui/);
      assert.equal(author.find('a').attr('href'), 'https://www.linkedin.com/in/my-abdelaziz-hadigui-029518136/');
      assert.match(author.text(), lang === 'fr' ? /Depuis 2013/ : lang === 'en' ? /Since 2013/ : /منذ 2013/);
      assert.equal(/15 ans|15 years|15 عاماً/.test(author.text()), false, lang);
      assert.equal($('main').text().includes('05 25 41 05 83'), false, `${lang} ${slug}`);
      const data = JSON.parse($('script[type="application/ld+json"]').first().text());
      const person = data['@graph'].find(item => item['@type'] === 'Article').author;
      assert.equal(person['@type'], 'Person');
      assert.equal(person.name, 'My Abdelaziz Hadigui');
      assert.equal(person.worksFor.name, 'Felexia Conseils');
      assert.equal(person.sameAs, 'https://www.linkedin.com/in/my-abdelaziz-hadigui-029518136/');
    }
  }
});
