import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {duplicateGuideRedirects} from '../src/duplicate-guides.mjs';

const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const guides = JSON.parse(readFileSync(new URL('../src/guides-imported.json', import.meta.url), 'utf8'));

test('each duplicate guide redirects to one canonical URL in every language', () => {
  for (const item of duplicateGuideRedirects) {
    const rule = config.redirects.find(entry => entry.source === `/:locale(fr|en|ar)/guides/${item.slug}/`);
    assert.equal(rule?.destination, `/:locale/guides/${item.destination}/`);
    assert.equal(rule?.statusCode, 301);
    assert.equal(guides.some(guide => guide.slug === item.destination) || item.destination === 'filiale-ou-succursale-maroc', true, item.destination);
  }
});

test('the company-tax scale page names the proportional scale in the title and the H1 source', () => {
  const guide = guides.find(item => item.slug === 'calcul-impot-societes-bareme-progressif');
  assert.equal(guide.title, "Calcul de l'IS au Maroc : barème proportionnel");
  assert.equal(guide.metaTitle, guide.title);
  assert.equal(/progressif/i.test(guide.title), false);
});
