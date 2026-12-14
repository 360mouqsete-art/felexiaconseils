import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from '../server.mjs';

const secret = 'sb_secret_fixture_only_not_real';
const resendKey = 're_fixtureOnlyNotReal123';
const baseEnv = {SUPABASE_URL:'https://fixture.supabase.co', SUPABASE_SECRET_KEY:secret, RESEND_API_KEY:resendKey, ALERT_EMAIL_FROM:'Felexia <alertes@felexiaconseils.com>', ALERT_EMAIL_TO:'cabinet@felexiaconseils.com'};
const valid = () => ({name:'Samira Lahlou', email:'samira.visiteur@example.test', phone:'+212600000001', message:'Je souhaite créer une SARL à Marrakech.', kind:'contact', locale:'fr', language:'fr', consent:'yes', service:'creation-entreprise', requestId:crypto.randomUUID()});

function services({supabase = 'ok', resend = 200} = {}) {
  const state = {rows:new Map(), emails:[], supabaseCalls:0, logs:[]};
  state.logger = line => state.logs.push(String(line));
  state.fetcher = async (url, options) => {
    url = new URL(url);
    if (url.hostname === 'api.resend.com') {
      state.emails.push({headers:options.headers, body:JSON.parse(options.body)});
      return resend === 200 ? Response.json({id:'email-fixture'}) : new Response('{"message":"provider error for samira.visiteur@example.test"}', {status:resend});
    }
    state.supabaseCalls++;
    if (supabase === 'blocked') return new Response('{"message":"Service for this project is restricted due to exceed_egress_quota"}', {status:402});
    if (supabase === 'down') throw new Error('connect ECONNREFUSED');
    const project = ({request_id, reference, payload_hash}) => ({request_id, reference, payload_hash});
    if (options.method === 'POST') {
      const row = JSON.parse(options.body);
      if (state.rows.has(row.request_id)) return Response.json([]);
      state.rows.set(row.request_id, row);
      return Response.json([project(row)], {status:201});
    }
    const row = state.rows.get(url.searchParams.get('request_id').slice(3));
    return Response.json(row ? [project(row)] : []);
  };
  return state;
}
async function server(env, state, fn) {
  const instance = createServer({env:{...baseEnv, ...env}, fetcher:state.fetcher, logger:state.logger});
  instance.listen(0, '127.0.0.1'); await once(instance, 'listening');
  try { await fn('http://127.0.0.1:' + instance.address().port); }
  finally { instance.closeAllConnections(); await new Promise(resolve => instance.close(resolve)); }
}
const post = (base, data) => fetch(base + '/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
function assertNoPersonalDataOrSecrets(logs, data) {
  const text = logs.join('\n');
  for (const value of [data.name, data.email, data.phone, data.message, secret, resendKey, 'Samira', 'Lahlou']) assert.ok(!text.includes(value), 'log leaked ' + value);
}

test('Supabase blocked (402): the request is e-mailed to the firm and the visitor gets a success', async () => {
  const state = services({supabase:'blocked'});
  const data = valid();
  await server({}, state, async base => {
    const response = await post(base, data);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.match(body.reference, /^FLX-[A-F0-9]{8}$/);
    assert.equal(state.emails.length, 1);
    const email = state.emails[0].body;
    assert.deepEqual(email.to, ['cabinet@felexiaconseils.com']);
    assert.equal(email.from, 'Felexia <alertes@felexiaconseils.com>');
    assert.equal(email.reply_to, data.email);
    assert.match(email.subject, /^\[NON ENREGISTRÉE\] Felexia Conseils — contact — FLX-/);
    assert.match(email.text, /N’EST PAS enregistrée/);
    assert.match(email.text, /Je souhaite créer une SARL à Marrakech\./);
    assert.equal(state.emails[0].headers['Idempotency-Key'], 'fallback-' + data.requestId);
    const retry = await post(base, data);
    assert.deepEqual(await retry.json(), body);
    assert.equal(state.emails.length, 1, 'an identical retry is not e-mailed twice');
  });
  assert.ok(state.logs.some(line => JSON.parse(line).providerStatus === 402), 'the Supabase failure is still logged');
  assertNoPersonalDataOrSecrets(state.logs, data);
});

test('Supabase unreachable and Resend failing: never reports success, logs stay clean', async () => {
  const state = services({supabase:'down', resend:500});
  const data = valid();
  await server({}, state, async base => {
    const response = await post(base, data);
    assert.equal(response.status, 502);
    assert.equal((await response.json()).ok, false);
  });
  assert.equal(state.emails.length, 1);
  assert.ok(state.logs.some(line => JSON.parse(line).route === 'resend'));
  assertNoPersonalDataOrSecrets(state.logs, data);
});

test('Supabase blocked without e-mail configuration still reports the failure', async () => {
  const state = services({supabase:'blocked'});
  await server({RESEND_API_KEY:'', ALERT_EMAIL_TO:''}, state, async base => {
    const response = await post(base, valid());
    assert.equal(response.status, 502);
  });
  assert.equal(state.emails.length, 0);
});

test('a request stored in Supabase is also e-mailed to the firm exactly once', async () => {
  const state = services();
  const data = {...valid(), kind:'project', profile:'mre', activity:'Conseil', country:'France', city:'Marrakech', structure:'sarl-au'};
  await server({}, state, async base => {
    const response = await post(base, data);
    assert.equal(response.status, 200);
    assert.equal(state.rows.size, 1);
    assert.equal(state.emails.length, 1);
    const email = state.emails[0].body;
    assert.match(email.subject, /^Felexia Conseils — devis — FLX-/);
    assert.doesNotMatch(email.text, /N’EST PAS enregistrée/);
    assert.match(email.text, /Ville : Marrakech/);
    assert.equal(state.emails[0].headers['Idempotency-Key'], 'alert-' + data.requestId);
  });
  // A retry handled by another instance finds the existing row: no second alert.
  await server({}, state, async base => {
    assert.equal((await post(base, data)).status, 200);
  });
  assert.equal(state.emails.length, 1);
});

test('an alert failure never turns a stored request into an error', async () => {
  const state = services({resend:503});
  const data = valid();
  await server({}, state, async base => {
    const response = await post(base, data);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
  });
  assert.equal(state.rows.size, 1);
  assertNoPersonalDataOrSecrets(state.logs, data);
});

test('HTML in the visitor message is escaped in the e-mail', async () => {
  const state = services({supabase:'blocked'});
  await server({}, state, async base => {
    assert.equal((await post(base, {...valid(), message:'<script>alert(1)<\/script> bonjour le cabinet'})).status, 200);
  });
  assert.ok(!state.emails[0].body.html.includes('<script>'));
  assert.match(state.emails[0].body.html, /&lt;script&gt;/);
});
