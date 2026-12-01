import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {load} from 'cheerio';

function walk(dir, found = []) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) walk(path, found);
    else if (entry.name === 'index.html') found.push(path);
  }
  return found;
}

test('public titles that were over 70 characters now fit about 60', () => {
  const tooLong = [];
  for (const file of walk('dist')) {
    if (!/^dist\/(fr|en|ar)\//.test(file)) continue;
    const $ = load(readFileSync(file));
    const title = $('title').text();
    const route = file.replace(/^dist/, '').replace(/index\.html$/, '');
    if (title.length > 60) tooLong.push(`${title.length} ${route} ${title}`);
  }
  assert.deepEqual(tooLong, []);
});

test('the 404 page says the address does not exist', () => {
  const expectations = {
    fr: ['Page introuvable.', 'Cette adresse ne correspond à aucune page.'],
    en: ['Page not found.', 'This address does not match a page.'],
    ar: ['الصفحة غير موجودة.', 'هذا العنوان لا يطابق أي صفحة.']
  };
  for (const [lang, [heading, text]] of Object.entries(expectations)) {
    const $ = load(readFileSync(`dist/${lang}/404/index.html`));
    assert.match($('main h1').text(), new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.match($('main').text(), new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal(/changé d’adresse|has moved|تم تغيير عنوان/.test($('main').text()), false);
  }
});

test('guide pagination is noindex, follow without editing the guide renderer', () => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  for (const source of ['/:locale(fr|en|ar)/guides/page/:page/', '/:locale(fr|en|ar)/guides/theme/:theme/page/:page/']) {
    const rule = config.headers.find(item => item.source === source);
    assert.equal(rule?.headers?.find(header => header.key === 'X-Robots-Tag')?.value, 'noindex, follow');
  }
});
