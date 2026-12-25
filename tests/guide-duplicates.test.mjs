import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {nearDuplicateSlugs} from '../src/near-duplicate-guides.mjs';
import {rewrittenGuides} from '../src/guides-rewritten.mjs';

const page = slug => load(readFileSync(`dist/fr/guides/${slug}/index.html`));
const sitemap = () => readFileSync('dist/sitemap.xml', 'utf8');

test('rewritten and still-noindex counts match the duplicate report', () => {
  assert.equal(Object.keys(rewrittenGuides).length, 167);
  assert.equal(nearDuplicateSlugs.size, 62);
  assert.equal(nearDuplicateSlugs.has('simpl-is-ir-tva'), false);
  assert.equal(nearDuplicateSlugs.has('operations-en-monnaies-etrangeres'), false);
  assert.equal(nearDuplicateSlugs.has('brevet-dinvention-propriete-intellectuelle'), false);
  assert.equal(nearDuplicateSlugs.has('sasu-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('ompic-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('convention-fiscale-maroc-france'), false);
  assert.equal(nearDuplicateSlugs.has('consultant-fiscal-junior-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('is-deficits-reportables'), false);
  assert.equal(nearDuplicateSlugs.has('taxe-sur-la-valeur-ajoutee-tva-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('commissariat-a-la-transformation'), false);
  assert.equal(nearDuplicateSlugs.has('heures-supplementaires-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('conventions-fiscales-maroc-afrique'), false);
  assert.equal(nearDuplicateSlugs.has('taxe-habitation-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('fiscalite-de-lindemnite-de-licenciement-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('taxe-professionnelle-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('periode-dessai'), false);
  assert.equal(nearDuplicateSlugs.has('holding-maroc-fiscalite-complete'), false);
  assert.equal(nearDuplicateSlugs.has('societes-transparentes-immobilieres'), false);
  assert.equal(nearDuplicateSlugs.has('expertise-judiciaire-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('creer-une-societe-a-marrakech'), false);
  assert.equal(nearDuplicateSlugs.has('convention-fiscale-maroc-espagne-double-imposition'), false);
  assert.equal(nearDuplicateSlugs.has('taxe-de-services-communaux-tsc'), false);
  assert.equal(nearDuplicateSlugs.has('loi-de-finances-2025-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('programme-intilaka'), false);
  assert.equal(nearDuplicateSlugs.has('creer-une-societe-a-tanger'), false);
  assert.equal(nearDuplicateSlugs.has('amortissements-fiscaux-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('difficultes-dentreprises'), false);
  assert.equal(nearDuplicateSlugs.has('examen-de-situation-densemble-du-contribuable'), false);
  assert.equal(nearDuplicateSlugs.has('fiscalite-dividendes-international'), false);
  assert.equal(nearDuplicateSlugs.has('droit-preferentiel-de-souscription-dps-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('formalites-juridiques-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('identifiant-fiscal-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('fiscalite-interets-international'), false);
  assert.equal(nearDuplicateSlugs.has('retenue-source-tva-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('auto-entrepreneur'), false);
  assert.equal(nearDuplicateSlugs.has('debours-et-frais-en-fiscalite-marocaine'), false);
  assert.equal(nearDuplicateSlugs.has('casablanca-finance-city-cfc'), false);
  assert.equal(nearDuplicateSlugs.has('reserve-legale'), false);
  assert.equal(nearDuplicateSlugs.has('loi-de-finances-2026-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('cessation-temporaire-dactivite-cadre-legal'), false);
  assert.equal(nearDuplicateSlugs.has('creation-entreprise-rabat'), false);
  assert.equal(nearDuplicateSlugs.has('exonerations-tva-sans-droit-deduction-article-91'), false);
  assert.equal(nearDuplicateSlugs.has('effets-commerce-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('declaration-9421'), false);
  assert.equal(nearDuplicateSlugs.has('licenciement-pour-faute-grave'), false);
  assert.equal(nearDuplicateSlugs.has('creer-une-sarl-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('ir-salarial-bareme-2026-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('comparatif-logiciels-paie-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('base-imposable-tva-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('offshoring-de-services-au-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('conges-annuels-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('calendrier-fiscal-maroc-2026'), false);
  assert.equal(nearDuplicateSlugs.has('conge-maternite-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('convention-fiscale-maroc-eau'), false);
  assert.equal(nearDuplicateSlugs.has('gie-au-maroc-groupements-dinterets-economiques'), false);
  assert.equal(nearDuplicateSlugs.has('creation-entreprise'), false);
  assert.equal(nearDuplicateSlugs.has('pacte-associes-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('declaration-cnss-maroc'), false);
  assert.equal(nearDuplicateSlugs.has('cndp-loi-09-08-protection-donnees-personnelles-maroc'), false);
});

test('near-duplicate guides stay reachable, with noindex follow, and drop out of the sitemap', () => {
  const slug = 'assemblee-generale-sarl-maroc';
  assert.equal(nearDuplicateSlugs.has(slug), true);
  const $ = page(slug);
  assert.equal($('meta[name="robots"]').attr('content'), 'noindex,follow');
  assert.equal($('main h1').text().trim().length > 0, true);
  assert.equal(sitemap().includes(`/fr/guides/${slug}/`), false);
});

test('rewritten guides are indexable again and no longer track the source wording', () => {
  const sitemapXml = sitemap();
  for (const slug of Object.keys(rewrittenGuides)) {
    assert.equal(nearDuplicateSlugs.has(slug), false, slug);
    const $ = page(slug);
    assert.equal($('meta[name="robots"]').length, 0, slug);
    assert.equal(sitemapXml.includes(`/fr/guides/${slug}/`), true, slug);
    const prose = $('main .prose-lg').text();
    assert.match(prose, /Téléphone\/WhatsApp : 06 61 40 03 52/);
    assert.match(prose, /expérience depuis 2013/);
    assert.equal(/2022|2009/.test(prose), false, slug);
    assert.equal(/https?:\/\//i.test(prose), false, slug);
    assert.equal(/05\s*25\s*41\s*05\s*83/.test(prose), false, slug);
    assert.equal($('main h1').text().trim(), rewrittenGuides[slug].title, slug);
  }
});
