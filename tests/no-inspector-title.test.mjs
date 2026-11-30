import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {load} from 'cheerio';

const forbidden = /inspecteur|inspector|مفتش/i;

const leads = {
  fr: 'Un cabinet de conseil juridique, social et fiscal à Marrakech : création de société, domiciliation et modifications, même depuis l\'étranger. Votre devis avant tout engagement.',
  en: 'A legal, social and tax advisory firm in Marrakech: company formation, registered office and later changes, even from abroad. Your quote comes before any commitment.',
  ar: 'مكتب استشارة قانونية واجتماعية وضريبية بمراكش: تأسيس الشركات، والتوطين، والتعديلات، حتى من الخارج. عرض السعر يسبق كل التزام.'
};

async function walk(directory) {
  const entries = await readdir(directory, {withFileTypes:true});
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? walk(new URL(`${entry.name}/`, directory))
    : [new URL(entry.name, directory)]))).flat();
}

test('the static site does not name a tax inspector and the homepage lead stays the advisory sentence', async () => {
  const root = new URL('../dist-site/', import.meta.url);
  const files = await walk(root);
  const hits = [];
  for (const file of files) {
    const relative = decodeURIComponent(file.pathname.slice(root.pathname.length));
    if (forbidden.test(relative)) hits.push(relative);
    if (!/\.(html|css|js|json|xml|txt|svg)$/i.test(relative)) continue;
    const text = await readFile(file, 'utf8');
    if (!forbidden.test(text)) continue;
    const line = text.split(/\n/).findIndex(item => forbidden.test(item)) + 1;
    hits.push(`${relative}:${line}`);
    if (hits.length > 25) break;
  }
  assert.deepEqual(hits, []);
  for (const [lang, lead] of Object.entries(leads)) {
    const $ = load(await readFile(new URL(`../dist-site/${lang}/index.html`, import.meta.url), 'utf8'));
    assert.equal($('main p.d-lead').text(), lead, lang);
  }
});
