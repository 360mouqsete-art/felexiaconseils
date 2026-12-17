// Compare published French guide prose with the mapped reference article.
// Not part of the production build. The written report keeps paths, not hosts.
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {load} from 'cheerio';
import {originalGuidesFor} from '../src/original-guides.mjs';
import {auditGuidesFor} from '../src/audit-guides.mjs';
import {isUnpublishedAccountingGuide} from '../src/unpublished-accounting-guides.mjs';
import {duplicateGuideRedirects, withdrawnGuideSlugs} from '../src/withdrawn-guides.mjs';

const cacheDir = '/tmp/guide-reference-cache';
mkdirSync(cacheDir, {recursive:true});
const userAgent = 'FelexiaSimilarityAudit/1.0 (textual comparison of Felexia guides; +https://www.felexiaconseils.com/)';

const stop = new Set('a au aux avec ce ces dans de des du elle en et est il je la le les leur leurs mais ne nos notre nous on ou par pas plus pour qu que qui sa se ses son sur un une vos votre vous d l n s c y au the of and to for in is'.split(' '));

function decodeText(value) {
  return String(value || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function proseFromHtml(html) {
  const $ = load(`<div id="root">${html}</div>`);
  const root = $('#root');
  root.find('script,style,noscript,svg,form,aside,nav,.guide-source-credit').remove();
  return decodeText(root.text());
}

function proseFromPage(html) {
  const $ = load(html);
  const prose = $('main .prose-lg, main .article, #article-content, article').first();
  const scope = prose.length ? prose : $('main');
  scope.find('script,style,noscript,svg,form,aside,nav,.guide-author,.guide-source-credit,.guide-related').remove();
  return decodeText(scope.text());
}

function normalize(value) {
  return decodeText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokens(value) {
  return normalize(value).split(' ').filter(word => word.length > 1 && !stop.has(word));
}

function shingles(value, size) {
  const words = normalize(value).split(' ').filter(word => word.length > 1);
  const set = new Set();
  if (!words.length) return set;
  if (words.length < size) {
    set.add(words.join(' '));
    return set;
  }
  for (let i = 0; i <= words.length - size; i++) set.add(words.slice(i, i + size).join(' '));
  return set;
}

function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const item of small) if (large.has(item)) inter++;
  const union = a.size + b.size - inter;
  return {inter, jaccard: union ? inter / union : 0, containmentGuide: a.size ? inter / a.size : 0, containmentSource: b.size ? inter / b.size : 0};
}

function slugTokens(slug) {
  return new Set(String(slug || '').split('-').filter(word => word.length > 2 && !stop.has(word) && !/^\d+$/.test(word)));
}

function tokenJaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const item of a) if (b.has(item)) inter++;
  return inter / (a.size + b.size - inter);
}

async function fetchText(url, attempt = 1) {
  const key = createHash('sha1').update(url).digest('hex');
  const file = `${cacheDir}/${key}.html`;
  const meta = `${cacheDir}/${key}.json`;
  if (existsSync(file) && existsSync(meta)) {
    return {url, ...JSON.parse(readFileSync(meta, 'utf8')), html: readFileSync(file, 'utf8'), cached: true};
  }
  try {
    const response = await fetch(url, {redirect:'follow', headers:{'user-agent':userAgent, 'accept':'text/html'}, signal: AbortSignal.timeout(25000)});
    const html = await response.text();
    const record = {status: response.status, finalUrl: response.url, bytes: html.length};
    if (response.ok && html.length > 500) {
      writeFileSync(file, html);
      writeFileSync(meta, JSON.stringify(record));
    }
    return {url, ...record, html, cached: false};
  } catch (error) {
    if (attempt < 3) {
      await new Promise(resolve => setTimeout(resolve, 400 * attempt));
      return fetchText(url, attempt + 1);
    }
    return {url, status: 0, error: error.message, html: '', cached: false};
  }
}

async function mapPool(items, limit, worker) {
  const out = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor++;
      out[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({length: Math.min(limit, items.length)}, run));
  return out;
}

function referenceProse(slug) {
  const path = new URL(`../reference/mylegal/pages/guides__${slug}.html`, import.meta.url);
  if (!existsSync(path)) return '';
  return proseFromPage(readFileSync(path, 'utf8'));
}

const imported = JSON.parse(readFileSync(new URL('../src/guides-imported.json', import.meta.url), 'utf8'));
const ministry = JSON.parse(readFileSync(new URL('../src/guides-ministry.json', import.meta.url), 'utf8'));
const retired = new Set([...withdrawnGuideSlugs, ...Object.keys(duplicateGuideRedirects)]);

const guides = new Map();
for (const item of imported) {
  const status = isUnpublishedAccountingGuide(item.slug) ? 'unpublished' : retired.has(item.slug) ? 'redirected' : 'published';
  guides.set(item.slug, {
    slug: item.slug,
    title: item.title,
    sourceUrl: item.sourceUrl,
    origin: 'imported',
    status,
    mergedExisting: Boolean(item.mergedExisting),
    text: [item.mergedExisting ? referenceProse(item.slug) : '', proseFromHtml(item.html), ...(item.faq || []).map(entry => `${entry.question} ${entry.answer}`)].filter(Boolean).join('\n')
  });
}
for (const item of [...originalGuidesFor('fr'), ...auditGuidesFor('fr')]) {
  if (guides.has(item.slug)) continue;
  guides.set(item.slug, {slug: item.slug, title: item.title, sourceUrl: '', origin: 'original', status: 'published', mergedExisting: false, text: proseFromHtml(`${item.html} ${(item.faq || []).map(entry => `${entry.question} ${entry.answer}`).join(' ')}`)});
}
for (const item of ministry.articles || []) {
  const fr = item.translations?.fr;
  if (!fr || guides.has(item.slug)) continue;
  guides.set(item.slug, {slug: item.slug, title: fr.title, sourceUrl: '', origin: 'ministry', status: 'published', mergedExisting: false, text: proseFromHtml(fr.html)});
}
for (const file of ['nom-commercial-enseigne-et-marque','registre-de-commerce-maroc','sarl-sarl-au','creer-une-sarl-maroc','facturation-electronique-maroc','fiduciaire-maroc','filiale-ou-succursale-maroc','ice-identifiant-commun-entreprise-maroc','mre-etranger','certificat-negatif-maroc','creation-entreprise-en-ligne','creation-entreprise-rabat','creation-entreprise','creation-societe-casablanca','auto-entrepreneur-vs-sarlau','cabinet-comptable-casablanca']) {
  if (guides.has(file)) continue;
  const text = referenceProse(file);
  if (!text) continue;
  guides.set(file, {slug: file, title: file, sourceUrl: '', origin: 'reference', status: isUnpublishedAccountingGuide(file) ? 'unpublished' : 'published', mergedExisting: false, text});
}

console.log(`Guides collected: ${guides.size}`);
const referenceOrigin = new URL(imported.find(item => item.sourceUrl).sourceUrl).origin;
const sitemapRes = await fetchText(`${referenceOrigin}/sitemap-index.xml`);
const sitemapXml = sitemapRes.html || '';
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
console.log(`Sitemap index entries: ${sitemapLocs.length}`);
const childXml = await mapPool(sitemapLocs.filter(url => /sitemap/i.test(url)).slice(0, 30), 4, async url => (await fetchText(url)).html || '');
const remoteUrls = [];
for (const xml of [sitemapXml, ...childXml]) {
  for (const match of xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)) {
    if (match[1].startsWith(`${referenceOrigin}/`)) remoteUrls.push(match[1]);
  }
}
const bySlug = new Map();
for (const url of remoteUrls) {
  try {
    const slug = new URL(url).pathname.split('/').filter(Boolean).at(-1);
    if (slug && !bySlug.has(slug)) bySlug.set(slug, url);
  } catch {}
}
console.log(`Remote article URLs: ${bySlug.size}`);

const list = [...guides.values()];
for (const guide of list) {
  if (guide.sourceUrl) continue;
  if (bySlug.has(guide.slug)) {
    guide.sourceUrl = bySlug.get(guide.slug);
    guide.match = 'exact-slug';
    continue;
  }
  const own = slugTokens(guide.slug);
  let best = {score: 0, slug: '', url: ''};
  for (const [slug, url] of bySlug) {
    const score = tokenJaccard(own, slugTokens(slug));
    if (score > best.score) best = {score, slug, url};
  }
  if (best.score >= 0.6) {
    guide.sourceUrl = best.url;
    guide.match = `slug-tokens:${best.score.toFixed(2)}:${best.slug}`;
  } else {
    guide.match = 'none';
  }
}
for (const guide of list) if (guide.sourceUrl && !guide.match) guide.match = 'source-url';

const toFetch = [...new Set(list.map(guide => guide.sourceUrl).filter(Boolean))];
console.log(`Fetching ${toFetch.length} articles`);
let done = 0;
await mapPool(toFetch, 5, async url => {
  const result = await fetchText(url);
  done++;
  if (done % 25 === 0 || done === toFetch.length) console.log(`fetched ${done}/${toFetch.length}`);
  return result;
});

const scores = [];
for (const guide of list) {
  const base = {
    slug: guide.slug,
    title: guide.title,
    url: guide.sourceUrl || '',
    origin: guide.origin,
    status: guide.status,
    mergedExisting: guide.mergedExisting,
    match: guide.match,
    guideWords: tokens(guide.text).length
  };
  if (!guide.sourceUrl) {
    scores.push({...base, score: null, reason: 'no-matching-url'});
    continue;
  }
  const fetched = await fetchText(guide.sourceUrl);
  if (!fetched.html || fetched.status !== 200) {
    scores.push({...base, score: null, httpStatus: fetched.status || 0, reason: fetched.error || `http-${fetched.status}`});
    continue;
  }
  const sourceText = proseFromPage(fetched.html);
  const a = shingles(guide.text, 5);
  const b = shingles(sourceText, 5);
  const five = jaccard(a, b);
  const eight = jaccard(shingles(guide.text, 8), shingles(sourceText, 8));
  const word = jaccard(new Set(tokens(guide.text)), new Set(tokens(sourceText)));
  scores.push({
    ...base,
    httpStatus: fetched.status,
    finalUrl: fetched.finalUrl,
    sourceWords: tokens(sourceText).length,
    score: Number(five.jaccard.toFixed(4)),
    jaccard5: Number(five.jaccard.toFixed(4)),
    containmentGuide5: Number(five.containmentGuide.toFixed(4)),
    containmentSource5: Number(five.containmentSource.toFixed(4)),
    jaccard8: Number(eight.jaccard.toFixed(4)),
    containmentGuide8: Number(eight.containmentGuide.toFixed(4)),
    wordJaccard: Number(word.jaccard.toFixed(4)),
    sharedShingles5: five.inter,
    guideShingles5: a.size,
    sourceShingles5: b.size
  });
}

const pathOnly = value => { try { return new URL(value).pathname; } catch { return ''; } };
for (const item of scores) {
  if (item.url) item.url = pathOnly(item.url);
  if (item.finalUrl) item.finalUrl = pathOnly(item.finalUrl);
}
scores.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
const outPath = new URL('../docs/guides-duplicate-scores.json', import.meta.url);
writeFileSync(outPath, JSON.stringify({measuredAt: new Date().toISOString(), method: '5-word shingle Jaccard on accent-folded lowercase prose, author boxes and navigation removed', scores}, null, 2));

const ranked = scores.filter(item => item.score != null);
const buckets = [0, 0.02, 0.05, 0.1, 0.15, 0.2, 0.3, 0.5, 0.8, 1.01];
console.log('--- histogram jaccard5 ---');
for (let i = 0; i < buckets.length - 1; i++) {
  const n = ranked.filter(item => item.score >= buckets[i] && item.score < buckets[i + 1]).length;
  console.log(`${buckets[i].toFixed(2)}–${buckets[i + 1].toFixed(2)} ${n}`);
}
console.log('measured', ranked.length, 'unmatched', scores.length - ranked.length);
console.log('top 15');
for (const item of ranked.slice(0, 15)) console.log(item.score.toFixed(3), 'cG', item.containmentGuide5.toFixed(3), 'j8', item.jaccard8.toFixed(3), item.status, item.slug);
console.log('bottom 8 of matched');
for (const item of ranked.slice(-8)) console.log(item.score.toFixed(3), item.origin, item.slug);
console.log('wrote', outPath.pathname);
