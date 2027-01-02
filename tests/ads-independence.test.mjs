import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {adsIndependenceNotice, adsIndependenceSlugs} from '../src/private-status.mjs';

const languages = ['fr', 'en', 'ar'];
const oldWording = /Nous ne sommes affiliés|not affiliated with any administration|لسنا تابعين لأي إدارة|cabinet de conseil juridique, social et fiscal privé|independent private legal|non affilié|not affiliated|غير تابع/i;

test('official-procedure pages show the independence notice at the bottom of the content', () => {
  for (const lang of languages) {
    for (const slug of adsIndependenceSlugs) {
      const path = `dist/${lang}/${slug}/index.html`;
      const html = readFileSync(path, 'utf8');
      const $ = load(html);
      const notice = $('main .felexia-ads-notice, main .felexia-landing-disclaimer').last();
      assert.equal(notice.length, 1, path);
      assert.equal(notice.find('p').first().text().replace(/\s+/g, ' ').trim(), adsIndependenceNotice[lang], path);
      assert.equal($('main').children().last().is(notice), true, path);
      assert.equal($('footer .felexia-ads-notice-footer').length, 0, path);
      assert.equal(notice.attr('hidden'), undefined, path);
      assert.equal(notice.find('img').length, 0, path);
      assert.equal(oldWording.test(notice.text()), false, path);
      if (!slug.startsWith('guides/')) {
        assert.equal(/non affilié|not affiliated|غير تابع|pas un site officiel|not an official website|Nous ne sommes affiliés/.test(html), false, path);
      }
      assert.ok($(`main a[href="/${lang}/tarifs/"]`).length || slug === 'tarifs', path);
    }
  }
});

test('other language pages keep the independence notice in the footer', () => {
  for (const lang of languages) {
    for (const slug of ['', 'contact/']) {
      const path = `dist/${lang}/${slug}index.html`;
      const html = readFileSync(path, 'utf8');
      const $ = load(html);
      const notice = $('footer .felexia-ads-notice-footer');
      assert.equal(notice.length, 1, path);
      assert.equal(notice.text().replace(/\s+/g, ' ').trim(), adsIndependenceNotice[lang], path);
      assert.equal(oldWording.test(html), false, path);
    }
  }
});

test('the French notice uses the positive independence wording', () => {
  const html = readFileSync('dist/fr/creation-entreprise/index.html', 'utf8');
  assert.match(html, /Felexia Conseils est un cabinet de conseil indépendant\. Nous prenons en charge vos démarches auprès des administrations \(CRI, OMPIC, DGI, tribunal de commerce\) pour vous faire gagner du temps\./);
  assert.equal(html.includes('Nous ne sommes affiliés à aucune administration'), false);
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
