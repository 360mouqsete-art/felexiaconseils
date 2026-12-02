import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const sentence = "Cabinet privé, non affilié à l'administration.";

test('the French formation pages show the exact private-firm line under the title', () => {
  for (const path of ['dist/fr/creation-entreprise/index.html', 'dist/fr/guides/creer-une-sarl-maroc/index.html']) {
    const $ = load(readFileSync(path));
    const line = $('main .felexia-status-line');
    const heading = $('main h1').first();
    assert.equal(line.length, 1, path);
    assert.equal(line.text(), sentence, path);
    assert.equal(heading.next().is('.felexia-status-line'), true, path);
  }
  const english = load(readFileSync('dist/en/creation-entreprise/index.html'));
  assert.equal(english('.felexia-status-line').length, 0);
});
