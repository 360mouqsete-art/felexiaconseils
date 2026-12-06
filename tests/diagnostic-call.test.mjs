import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const label = {
  fr: 'Réserver un appel diagnostic gratuit (15 min)',
  en: 'Book a free 15-min diagnostic call',
  ar: 'احجز مكالمة تشخيص مجانية (15 دقيقة)'
};
const href = 'https://cal.com/felexiaconseils/diagnostic-15min';

test('the free diagnostic call is on the homepage, contact page and guides', () => {
  for (const lang of ['fr', 'en', 'ar']) {
    for (const path of [`dist/${lang}/index.html`, `dist/${lang}/contact/index.html`, `dist/${lang}/guides/creer-sarl-maroc-distance-mre/index.html`]) {
      const $ = load(readFileSync(path));
      const link = $(`a.diagnostic-call[href="${href}"]`);
      assert.ok(link.length, path);
      assert.equal(link.first().attr('target'), '_blank');
      assert.equal(link.first().attr('rel'), 'noopener');
      assert.equal(link.first().text(), label[lang]);
      assert.ok($(`a[href="https://wa.me/212661400352"], a[href^="https://wa.me/212661400352"]`).length, path);
      assert.match($.html(), /06 61 40 03 52/);
      assert.equal(/comptab|inspecteur/i.test($.text()), false, path);
    }
  }
  assert.match(readFileSync('dist/index.html', 'utf8'), /google-site-verification/);
});
