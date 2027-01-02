import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {mreLandingSlug} from '../src/mre-landing.mjs';
import {adsIndependenceNotice} from '../src/private-status.mjs';
import {createMeasurement} from '../public/measurement-core.js';

const page = path => load(readFileSync(path));

test('the MRE ads landing page is published in French, English and Arabic', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const lang of ['fr', 'en', 'ar']) {
    const path = `/${lang}/${mreLandingSlug}/`;
    const $ = page(`dist${path}index.html`);
    assert.match(sitemap, new RegExp(path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal($('main h1').length, 1);
    assert.equal($('link[rel="canonical"]').attr('href').endsWith(path), true);
    assert.match($('title').text(), /Felexia Conseils/);
    assert.ok(($('meta[name="description"]').attr('content') || '').length >= 40);
    assert.match($('main').text(), /2013/);
    assert.equal($('main').text().includes('2022'), false);
    assert.equal(/comptab|accounting|محاسب/i.test($('main').text()), false);
    assert.equal($('main').text().includes('05 25 41 05 83'), false);
    assert.match($('main').text(), /Téléphone\/WhatsApp : 06 61 40 03 52|Phone\/WhatsApp: 06 61 40 03 52|الهاتف\/واتساب : 06 61 40 03 52/);
    assert.equal($('main a[href="https://wa.me/212661400352"]').length > 0, true);
    const form = $('main form[action="/api/contact"]');
    assert.equal(form.length, 1);
    assert.equal(form.attr('data-thanks'), undefined);
    for (const name of ['name', 'country', 'activity', 'phone', 'email', 'message', 'consent']) {
      assert.equal(form.find(`[name="${name}"]`).length, 1, `${lang} ${name}`);
    }
    assert.equal(form.find('[name="email"]').attr('required'), undefined);
    assert.equal(form.find('[name="service"]').attr('value'), 'mre');
    assert.equal($('main details').length, 4);
    const notice = $('main .felexia-landing-disclaimer');
    assert.equal(notice.length, 1, path);
    assert.equal(notice.find('p').first().text().replace(/\s+/g, ' ').trim(), adsIndependenceNotice[lang]);
    assert.equal(notice.find(`a[href="/${lang}/tarifs/"]`).length, 1, path);
    assert.equal($('main').children().last().is('.felexia-landing-disclaimer'), true, path);
    assert.equal($('footer .felexia-ads-notice-footer').length, 0, path);
    const faq = JSON.parse($('script[type="application/ld+json"]').text())['@graph'].find(node => node['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 4);
    const head = $.html();
    assert.match(head, /AW-18492364232/);
    assert.match(head, /google-consent\.js/);
  }
  const french = page('dist/fr/creation-societe-maroc-mre/index.html');
  assert.match(french('main h1').text(), /sans vous déplacer/);
  assert.match(french('main').text(), /SARL/);
  assert.match(french('main').text(), /procuration/);
  assert.match(french('main').text(), /Résidence Al Ihssane/);
});

test('a confirmed landing-page request fires the Google Ads conversion once', () => {
  const events = [];
  const measurement = createMeasurement((...entry) => events.push(entry), 'https://www.felexiaconseils.com/fr/creation-societe-maroc-mre/', 'fr');
  measurement.consent(true);
  measurement.received({kind: 'contact', requestId: 'mre-landing-1'});
  measurement.received({kind: 'contact', requestId: 'mre-landing-1'});
  const conversions = events.filter(entry => entry[0] === 'conversion');
  assert.equal(conversions.length, 1);
  assert.equal(conversions[0][1].send_to, 'AW-18492364232/sQ1vCJnUpbsdEMir7PFE');
  measurement.click('https://wa.me/212661400352');
  assert.equal(events.filter(entry => entry[0] === 'click_whatsapp').length, 1);
});
