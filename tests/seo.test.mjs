import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {load} from 'cheerio';
import {company} from '../src/content.mjs';
import {googleAggregateRating} from '../src/google-reviews.mjs';
const docs=new Map();
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const path=dir+'/'+e.name;if(e.isDirectory())walk(path);else if(e.name==='index.html'&&/^dist\/(fr|en|ar)\//.test(path))docs.set(path.replace(/^dist/,'').replace(/index\.html$/,''),load(readFileSync(path)));}}
walk('dist');
test('SEO has one coherent metadata set and real reciprocal language equivalents',()=>{
  for(const [path,$]of docs){
    for(const selector of ['title','meta[name=description]','link[rel=canonical]','meta[property="og:url"]','meta[property="og:title"]','meta[name="twitter:card"]','script[type="application/ld+json"]'])assert.equal($(selector).length,1,path+' '+selector);
    const canonical=$('link[rel=canonical]').attr('href');assert.equal(new URL(canonical).origin,company.origin);assert.equal($('meta[property="og:url"]').attr('content'),canonical);
    assert.equal($('meta[property="og:title"]').attr('content'),$('title').text());
    for(const lang of ['fr','en','ar']){const link=$(`head link[hreflang=${lang}]`);const equivalent=new URL(canonical).pathname.replace(/^\/(fr|en|ar)\//,`/${lang}/`);assert.equal(link.length,docs.has(equivalent)?1:0,path+' '+lang);if(!link.length)continue;const target=docs.get(new URL(link.attr('href')).pathname);assert.ok(target,path+' '+lang);assert.equal(target('html').attr('lang'),lang);assert.equal(target('link[rel=canonical]').attr('href'),link.attr('href'));}
    assert.equal($('main h1').length,1,path);
  }
});
test('sitemap excludes noindex and canonical duplicates and uses stable modification dates',()=>{
  const $=load(readFileSync('dist/sitemap.xml'),{xmlMode:true});const urls=$('url');const seen=new Set();
  urls.each((_,e)=>{const loc=$(e).find('loc').text();assert.equal(new URL(loc).origin,company.origin);assert.ok(!seen.has(loc));seen.add(loc);const page=docs.get(new URL(loc).pathname);assert.ok(page);assert.equal(page('link[rel=canonical]').attr('href'),loc);assert.ok(!/noindex/.test(page('meta[name=robots]').attr('content')||''));const modified=$(e).find('lastmod').text();assert.match(modified,/^\d{4}-\d{2}-\d{2}$/);const dates=[page('meta[property="article:modified_time"]').attr('content'),page('meta[property="article:published_time"]').attr('content'),page('main time').first().attr('datetime')].map(value=>value?.slice(0,10)).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value||'')).sort();assert.equal(modified,dates.at(-1)||'2026-09-22');});
  for(const [path,page]of docs){const canonical=page('link[rel=canonical]').attr('href');if(!/noindex/.test(page('meta[name=robots]').attr('content')||'')&&canonical===company.origin+path)assert.ok(seen.has(canonical),path);}
  assert.match(readFileSync('dist/robots.txt','utf8'),new RegExp('Sitemap: '+company.origin+'/sitemap.xml'));
});
test('structured data describes visible breadcrumbs and articles without invented ratings or offers',()=>{
  for(const [path,$]of docs){const data=JSON.parse($('script[type="application/ld+json"]').text());assert.equal(data['@context'],'https://schema.org');const graph=data['@graph'];assert.equal(new Set(graph.map(n=>n['@id'])).size,graph.length);assert.equal(graph.filter(n=>n['@type']==='WebPage').length,1);const serialized=JSON.stringify(data);const offerPaths=new Set(['/fr/tarifs/','/en/tarifs/','/ar/tarifs/','/fr/domiciliation/','/en/domiciliation/','/ar/domiciliation/','/fr/tarif/creation/','/en/tarif/creation/','/ar/tarif/creation/','/fr/tarif/domiciliation/','/en/tarif/domiciliation/','/ar/tarif/domiciliation/']);if(offerPaths.has(path))assert.ok(graph.some(node=>node['@type']==='Offer'&&node.priceCurrency==='MAD'),path);else assert.ok(!/priceCurrency/.test(serialized),path);if(['/fr/','/en/','/ar/'].includes(path)){const organization=graph.find(n=>[].concat(n['@type']).includes('LegalService'));assert.equal(organization.aggregateRating.ratingValue,'5.0');assert.equal(organization.aggregateRating.reviewCount,googleAggregateRating.reviewCount);}else assert.ok(!/aggregateRating|reviewCount/.test(serialized));const crumbs=graph.find(n=>n['@type']==='BreadcrumbList');if(crumbs){const visible=$('main .seo-breadcrumb li');assert.equal(visible.length,crumbs.itemListElement.length,path);crumbs.itemListElement.forEach((item,i)=>assert.equal(visible.eq(i).text(),item.name));}const article=graph.find(n=>n['@type']==='Article');if(article)assert.equal(article.headline,$('main h1').text());}
});
test('priority intent pages keep their routes, differentiated content and conversion links',()=>{
  const creation=docs.get('/fr/creation-entreprise/');assert.equal(creation('title').text(),'Créer une entreprise au Maroc | Felexia Conseils');
  for(const lang of ['fr','en','ar'])for(const slug of ['creation-entreprise','creation-entreprise-en-ligne','creer-une-sarl-maroc','mre-etranger']){const $=docs.get(`/${lang}/guides/${slug}/`);assert.ok($(`main a[href="/${lang}/creation-entreprise/"]`).length);assert.ok($('.prose-lg p').length>=7);assert.ok($(`time[datetime="${slug==='creer-une-sarl-maroc'?'2026-12-22':slug==='creation-entreprise'?'2026-12-25':'2026-09-22'}"]`).length);const original=$('.prose-lg').clone();original.find('.guide-source-supplement').remove();assert.ok(!/100\s*%|10 jours|en quelques jours/.test(original.text()),'Original Felexia copy keeps its verified commercial claims; imported statutory percentages are audited separately');}
  assert.equal(docs.get('/fr/tarif/creation/')('main article').length,3,'Preserve the three commercial packs');
  for(const slug of ['creation-entreprise','tarif/creation','contact'])assert.equal(docs.get(`/fr/${slug}/`)('meta[name=robots]').length,0);
});
