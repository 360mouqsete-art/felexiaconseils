import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {load} from 'cheerio';

function htmlFiles(dir, files = []) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) htmlFiles(path, files);
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

test('mobile calls, WhatsApp and the office line keep their own numbers', () => {
  const files = htmlFiles('dist');
  assert.ok(files.length > 10);
  const combined = files.map(file => readFileSync(file, 'utf8')).join('\n');
  assert.equal(/05\s*20\s*82\s*58\s*25|0520825825|520825825|661080862/.test(combined), false);
  assert.match(combined, /05 25 41 05 83/);
  for (const lang of ['fr', 'en', 'ar']) {
    const $ = load(readFileSync(`dist/${lang}/index.html`));
    const headerPhone = $('.topbar a[href="tel:+212661400352"], header a[href="tel:+212661400352"]').first();
    assert.match(headerPhone.text(), /06 61 40 03 52/, lang);
    const footerPhone = $(`footer a[href="tel:+212661400352"]`).first();
    assert.match(footerPhone.text(), /06 61 40 03 52/, lang);
    assert.match(footerPhone.text(), /Téléphone\/WhatsApp|Phone\/WhatsApp|الهاتف\/واتساب/, lang);
    const footer = $('footer').text();
    assert.equal(footer.split('06 61 40 03 52').length - 1, 1, lang);
    assert.equal(footer.split('05 25 41 05 83').length - 1, 1, lang);
    const phones = [];
    $('script[type="application/ld+json"]').each((_, element) => {
      const data = JSON.parse($(element).text());
      const nodes = data['@graph'] || [data];
      for (const node of nodes) {
        if (node.telephone) phones.push(node.telephone);
        for (const point of node.contactPoint || []) if (point.contactType !== 'office' && point.telephone) phones.push(point.telephone);
      }
    });
    assert.ok(phones.includes('+212 661 400 352'), lang);
    assert.equal(phones.includes('+212525410583'), false, lang);
  }
  for (const file of files) {
    const $ = load(readFileSync(file));
    if (/\/guides\/[^/]+\/index\.html$/.test(file)) {
      assert.equal($('main').text().includes('05 25 41 05 83'), false, file);
      const author = $('.guide-author');
      if (author.length) {
        assert.match(author.text(), /2013/, file);
        assert.equal(/plus de 15 ans|more than 15 years|أكثر من 15/.test(author.text()), false, file);
      }
    }
    $('a[href*="wa.me"]').each((_, element) => {
      const href = $(element).attr('href');
      assert.match(href, /^https:\/\/wa\.me\/212661400352(?:[/?].*)?$/, file + ' ' + href);
    });
    $('a[href^="tel:"]').each((_, element) => {
      const href = $(element).attr('href');
      const context = `${$(element).text()} ${$(element).parent().text()}`;
      if (href === 'tel:+212525410583') assert.match(context, /Bureau|Office|المكتب/, file);
      else assert.equal(href, 'tel:+212661400352', `${file} ${context}`);
    });
  }
});
