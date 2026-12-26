import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSupabaseStore,createState} from '../src/intelligence/store.mjs';
import {createPublicStateCache,publicTopicsLoader,PUBLIC_CACHE_TTL_MS,PUBLIC_CACHE_RETRY_MS} from '../src/intelligence/public-cache.mjs';
import {createPublicGuidesHandler,createSitemapHandler,CDN_FRESH,CDN_SHORT} from '../src/intelligence/http.mjs';
import {fixtureTopic} from './intelligence-fixtures.mjs';

const env = {SUPABASE_URL:'https://fixture.supabase.co', SUPABASE_SECRET_KEY:'sb_secret_fixture_only_not_real', SITE_URL:'https://www.felexiaconseils.com'};
const FULL = 'revision,state', REVISION = 'revision', PUBLIC = 'revision,topics:state->topics';

function publishedTopic(id) {
  return {...fixtureTopic(id), status:'published', publishedAt:'2026-10-12T09:00:00.000Z', modifiedAt:'2026-10-12T09:00:00.000Z', publicationDay:'2026-10-12'};
}
function database({topics = []} = {}) {
  const db = {topics, revision:7, status:200, calls:[]};
  db.fetcher = async (url, options) => {
    url = new URL(url);
    assert.equal(url.pathname, '/rest/v1/felexia_intelligence_state');
    assert.equal(options.method, 'GET');
    const select = url.searchParams.get('select');
    db.calls.push(select);
    if (db.status !== 200) return new Response('{"message":"Service restricted: exceed_egress_quota"}', {status:db.status});
    if (select === REVISION) return Response.json([{revision:db.revision}]);
    if (select === PUBLIC) return Response.json([{revision:db.revision, topics:db.topics}]);
    if (select === FULL) return Response.json([{revision:db.revision, state:{...createState(), topics:db.topics}}]);
    throw new Error('unexpected select ' + select);
  };
  return db;
}
function setup({topics} = {}) {
  const db = database({topics});
  const store = createSupabaseStore({env, fetcher:db.fetcher});
  const clock = {now:1_000_000};
  const cache = createPublicStateCache({load:publicTopicsLoader(store), now:() => clock.now});
  return {db, store, clock, cache};
}
function call(handler, path) {
  return new Promise((resolve, reject) => {
    const headers = {};
    const res = {
      statusCode:200,
      setHeader(name, value) { headers[name.toLowerCase()] = value; },
      getHeader(name) { return headers[name.toLowerCase()]; },
      end(body) { resolve({status:this.statusCode, headers, body:body == null ? '' : String(body)}); },
    };
    Promise.resolve(handler({method:'GET', url:path, headers:{}}, res)).catch(reject);
  });
}

test('public reads download only topics, once, then only a tiny revision check', async () => {
  const {db, clock, cache} = setup({topics:[publishedTopic('cache-a'), {...fixtureTopic('draft-b'), status:'draft'}]});
  const results = await Promise.all(Array.from({length:50}, () => cache.get()));
  assert.deepEqual(db.calls, [PUBLIC], 'fifty simultaneous requests share one download');
  assert.ok(results.every(result => result.topics.length === 1 && result.topics[0].id === 'cache-a' && !result.stale), 'drafts are never kept');
  for (let i = 0; i < 100; i++) await cache.get();
  assert.equal(db.calls.length, 1, 'no Supabase call while the copy is fresh');
  clock.now += PUBLIC_CACHE_TTL_MS + 1;
  await cache.get();
  assert.deepEqual(db.calls, [PUBLIC, REVISION], 'unchanged revision: no download of the topics');
  db.revision++; db.topics = [...db.topics, publishedTopic('cache-c')];
  clock.now += PUBLIC_CACHE_TTL_MS + 1;
  const updated = await cache.get();
  assert.deepEqual(db.calls, [PUBLIC, REVISION, REVISION, PUBLIC]);
  assert.deepEqual(updated.topics.map(topic => topic.id), ['cache-a', 'cache-c']);
  assert.ok(!db.calls.includes(FULL), 'the full editorial state is never downloaded by public pages');
});

test('an outage serves the last good copy and backs off instead of hammering Supabase', async () => {
  const {db, clock, cache} = setup({topics:[publishedTopic('cache-outage')]});
  await cache.get();
  db.status = 402;
  clock.now += PUBLIC_CACHE_TTL_MS + 1;
  const stale = await cache.get();
  assert.equal(stale.stale, true);
  assert.equal(stale.topics[0].id, 'cache-outage');
  const before = db.calls.length;
  for (let i = 0; i < 20; i++) assert.equal((await cache.get()).stale, true);
  assert.equal(db.calls.length, before, 'no retry during the back-off window');
  clock.now += PUBLIC_CACHE_RETRY_MS + 1;
  db.status = 200;
  assert.equal((await cache.get()).stale, false);
});

test('an outage without any cached copy fails fast and is retried only after the back-off', async () => {
  const {db, clock, cache} = setup();
  db.status = 402;
  await assert.rejects(cache.get(), {code:'STORE_UNAVAILABLE'});
  await assert.rejects(cache.get(), {code:'STORE_UNAVAILABLE'});
  assert.equal(db.calls.length, 1);
  clock.now += PUBLIC_CACHE_RETRY_MS + 1;
  await assert.rejects(cache.get(), {code:'STORE_UNAVAILABLE'});
  assert.equal(db.calls.length, 2);
});

test('unknown guide is 404 (not 503) while Supabase is blocked; static guides and catalogue stay online', async () => {
  const {db, store, cache} = setup();
  db.status = 402;
  const handler = createPublicGuidesHandler({env, store, publicCache:cache});
  const unknown = await call(handler, '/fr/guides/guide-qui-n-existe-pas/');
  assert.equal(unknown.status, 404);
  assert.equal(unknown.headers['x-felexia-intelligence'], 'degraded');
  assert.equal(unknown.headers['vercel-cdn-cache-control'], CDN_SHORT);
  const historical = await call(handler, '/fr/guides/creation-entreprise-rabat/');
  assert.equal(historical.status, 200);
  assert.match(historical.body, /<h1/);
  assert.equal(historical.headers['x-felexia-intelligence'], 'degraded');
  const catalogue = await call(handler, '/fr/guides/');
  assert.equal(catalogue.status, 200);
  assert.ok(db.calls.length <= 1, 'the blocked database is not called for every request');
});

test('guide pages are CDN-cacheable and a crawler burst costs one Supabase read', async () => {
  const {db, store, cache} = setup({topics:[publishedTopic('burst')]});
  const handler = createPublicGuidesHandler({env, store, publicCache:cache});
  for (let i = 0; i < 30; i++) {
    const page = await call(handler, '/fr/guides/burst-fr/');
    assert.equal(page.status, 200);
    assert.equal(page.headers['x-felexia-intelligence'], 'active');
    assert.equal(page.headers['vercel-cdn-cache-control'], CDN_FRESH);
    assert.equal(page.headers['cache-control'], 'no-store', 'browsers still revalidate');
  }
  const catalogue = await call(handler, '/en/guides/');
  assert.equal(catalogue.status, 200);
  assert.equal(catalogue.headers['vercel-cdn-cache-control'], CDN_FRESH);
  const missing = await call(handler, '/fr/guides/burst-inconnu/');
  assert.equal(missing.status, 404);
  assert.equal(missing.headers['vercel-cdn-cache-control'], CDN_SHORT);
  assert.deepEqual(db.calls, [PUBLIC]);
});

test('a newly published guide appears once the memory cache expires', async () => {
  const {db, store, clock, cache} = setup();
  const handler = createPublicGuidesHandler({env, store, publicCache:cache});
  assert.equal((await call(handler, '/fr/guides/nouveau-fr/')).status, 404);
  db.topics = [publishedTopic('nouveau')]; db.revision++;
  clock.now += PUBLIC_CACHE_TTL_MS + 1;
  const page = await call(handler, '/fr/guides/nouveau-fr/');
  assert.equal(page.status, 200);
  assert.equal(page.headers['x-felexia-intelligence'], 'active');
});

test('a published guide stays online from the last good copy during an outage', async () => {
  const {db, store, clock, cache} = setup({topics:[publishedTopic('resilient')]});
  const handler = createPublicGuidesHandler({env, store, publicCache:cache});
  assert.equal((await call(handler, '/ar/guides/resilient-ar/')).status, 200);
  db.status = 402;
  clock.now += PUBLIC_CACHE_TTL_MS + 1;
  const page = await call(handler, '/ar/guides/resilient-ar/');
  assert.equal(page.status, 200);
  assert.equal(page.headers['x-felexia-intelligence'], 'stale');
  assert.equal(page.headers['vercel-cdn-cache-control'], CDN_SHORT);
});

test('sitemap uses the cached topics and stays available during an outage', async () => {
  const {db, store, cache} = setup({topics:[publishedTopic('sitemap-topic')]});
  const handler = createSitemapHandler({env, store, publicCache:cache});
  const first = await call(handler, '/sitemap.xml');
  assert.equal(first.status, 200);
  assert.match(first.body, /sitemap-topic-fr/);
  assert.equal(first.headers['vercel-cdn-cache-control'], CDN_FRESH);
  await call(handler, '/sitemap.xml');
  assert.deepEqual(db.calls, [PUBLIC]);
  const blocked = setup();
  blocked.db.status = 402;
  const degraded = await call(createSitemapHandler({env, store:blocked.store, publicCache:blocked.cache}), '/sitemap.xml');
  assert.equal(degraded.status, 200);
  assert.equal(degraded.headers['x-felexia-intelligence'], 'degraded');
});
