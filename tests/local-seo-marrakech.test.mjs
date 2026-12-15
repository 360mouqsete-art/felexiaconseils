import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {organizationSameAs, socialProfiles} from '../src/social-profiles.mjs';
import {commercialGuideSlugs, commercialPageSlug} from '../src/creation-societe-marrakech.mjs';
import {isRedirectedPath} from '../src/sitemap-redirects.mjs';

const page = path => load(readFileSync(path));
const redirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects;

test('the homepage title and heading name Marrakech in each language', () => {
  const expected = {
    fr: {title: /Création de société à Marrakech/, h1: /entreprise à Marrakech/},
    en: {title: /Company formation in Marrakech/, h1: /company in Marrakech/},
    ar: {title: /تأسيس شركة بمراكش/, h1: /شركتكم بمراكش/}
  };
  for (const [lang, pattern] of Object.entries(expected)) {
    const $ = page(`dist/${lang}/index.html`);
    assert.match($('title').text(), pattern.title, lang);
    assert.match($('main h1').text(), pattern.h1, lang);
    assert.equal($(`main a[href="/${lang}/${commercialPageSlug}/"]`).length > 0, true, lang);
    assert.equal($(`header a[href="/${lang}/${commercialPageSlug}/"]`).length > 0, true, lang);
  }
});

test('official profiles are in the footer, on contact and about, and in sameAs', () => {
  for (const lang of ['fr', 'en', 'ar']) {
    for (const slug of ['', 'contact/', 'about/', `${commercialPageSlug}/`]) {
      const $ = page(`dist/${lang}/${slug}index.html`);
      const data = JSON.parse($('script[type="application/ld+json"]').text());
      const business = data['@graph'].find(node => [].concat(node['@type']).includes('Organization'));
      assert.deepEqual(business.sameAs, organizationSameAs, `${lang} ${slug}`);
      for (const profile of socialProfiles) {
        const footer = $(`footer a[data-social="${profile.id}"]`);
        assert.equal(footer.attr('href'), profile.href, profile.id);
        assert.equal(footer.attr('rel'), 'noopener');
        assert.equal(footer.attr('aria-label'), profile.label[lang]);
      }
    }
    const contact = page(`dist/${lang}/contact/index.html`);
    const about = page(`dist/${lang}/about/index.html`);
    assert.equal(contact('main .felexia-social-row a').length, socialProfiles.length);
    assert.equal(about('main .felexia-social-row a').length, socialProfiles.length);
  }
});

test('the legal notice publishes the firm identifiers and drops the placeholder', () => {
  for (const lang of ['fr', 'en', 'ar']) {
    const text = page(`dist/${lang}/mentions-legales/index.html`)('main').text();
    assert.match(text, /130313/);
    assert.match(text, /003149336000068/);
    assert.match(text, /53238466/);
    assert.match(text, /64404685/);
    assert.match(text, /My Abdelaziz Hadigui/);
    assert.match(text, /FELEXIA CONSEILS/);
    assert.equal(text.includes('À compléter'), false);
    assert.equal(text.includes('To be completed by the firm'), false);
    assert.equal(text.includes('يُستكمل من طرف المكتب'), false);
    assert.equal(text.includes('2022'), false);
  }
});

test('the Marrakech formation page is the commercial URL and the old guides redirect to it', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const lang of ['fr', 'en', 'ar']) {
    const path = `/${lang}/${commercialPageSlug}/`;
    const $ = page(`dist${path}index.html`);
    assert.match(sitemap, new RegExp(path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal($('main h1').length, 1);
    assert.equal($('link[rel="canonical"]').attr('href').endsWith(path), true);
    assert.match($.html(), /FAQPage/);
    assert.equal($(`a[href="/${lang}/tarif/creation/"]`).length > 0, true);
    assert.match($('main').text(), /Marrakech|مراكش/);
    assert.match($('main').text(), /2013/);
    assert.equal($('main').text().includes('2022'), false);
    assert.equal($(`a[href="${socialProfiles[0].href}"]`).attr('rel'), 'noopener');
    const faq = JSON.parse($('script[type="application/ld+json"]').text())['@graph'].find(node => node['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, $('main details').length);
    faq.mainEntity.forEach((item, index) => {
      assert.equal(item.name, $('main details').eq(index).find('summary').text().replace(/\s+/g, ' ').trim());
    });
  }
  assert.match(page('dist/fr/creation-societe-marrakech/index.html')('main').text(), /Téléphone\/WhatsApp : 06 61 40 03 52/);
  for (const slug of commercialGuideSlugs) {
    for (const lang of ['fr', 'en', 'ar']) {
      const source = `/${lang}/guides/${slug}/`;
      assert.equal(isRedirectedPath(source), true, source);
      const rule = redirects.find(item => item.source === source);
      assert.equal(rule.statusCode, 301);
      assert.equal(rule.destination, `/${lang}/${commercialPageSlug}/`);
      assert.equal(sitemap.includes(source), false);
      assert.throws(() => readFileSync(`dist${source}index.html`));
    }
  }
});
