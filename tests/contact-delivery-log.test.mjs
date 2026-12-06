import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from '../server.mjs';
import {logContactDeliveryFailure} from '../src/contact-delivery-log.mjs';
import {persistContactToSupabase} from '../src/supabase-contact.mjs';

const supabaseEnv = {
  SUPABASE_URL: 'https://yxdmkqdnesemaqzagatm.supabase.co',
  SUPABASE_SECRET_KEY: 'sb_secret_test_fixture_not_a_real_key',
};
const storedPayload = () => ({
  requestId: 'test-request-12345',
  kind: 'contact',
  locale: 'fr',
  language: 'fr',
  consent: true,
  name: 'Test technique',
  email: 'fixture@example.test',
  phone: '+212600000000',
  message: 'Test local, aucune demande réelle.',
  service: 'creation-entreprise',
});

function capture() {
  const lines = [];
  return {lines, logger: line => lines.push(String(line))};
}
function entry(lines) {
  assert.equal(lines.length, 1);
  return JSON.parse(lines[0]);
}
function absent(raw, secrets) {
  for (const secret of secrets) assert.equal(raw.includes(secret), false, secret);
}
function flagsAreBoolean(config) {
  for (const value of Object.values(config)) assert.equal(typeof value, 'boolean');
}

async function fixture(options, fn) {
  const server = createServer(options);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try { await fn(`http://127.0.0.1:${server.address().port}`); }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
}
const post = (base, data) => fetch(`${base}/api/contact`, {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify(data),
});
const submission = () => ({
  name: 'Sara Bennani',
  email: 'visitor@private-domain.test',
  phone: '+212611111111',
  message: 'Message confidentiel du visiteur',
  kind: 'contact',
  locale: 'fr',
  language: 'fr',
  consent: 'yes',
  service: 'creation-entreprise',
  requestId: crypto.randomUUID(),
});

test('sanitized log keeps provider name and message, drops secrets, and stops at 500 characters', () => {
  const logs = capture();
  const apiKey = 're_supersecretkey123456';
  const prefix = 'visitor@private-domain.test Sara Bennani ';
  const providerError = `${prefix}${'A'.repeat(490 - prefix.length)}${apiKey}`;
  logContactDeliveryFailure({
    env: {
      RESEND_API_KEY: apiKey,
      CONTACT_FROM_EMAIL: 'Cabinet <forms@felexiaconseils.com>',
      CONTACT_TO_EMAIL: 'office@other-domain.test',
    },
    logger: logs.logger,
    requestId: 'not an id',
    route: 'resend',
    providerStatus: 422,
    providerError,
    redact: ['Sara Bennani', 'Sara', 'Bennani', 'visitor@private-domain.test'],
    code: 'delivery_failed',
  });
  const raw = logs.lines[0];
  const logged = entry(logs.lines);
  assert.equal(logged.event, 'contact_delivery_failure');
  assert.equal(logged.code, 'delivery_failed');
  assert.equal(logged.route, 'resend');
  assert.equal(logged.providerStatus, 422);
  assert.equal(logged.requestId, null);
  assert.equal(logged.fromDomain, 'felexiaconseils.com');
  assert.ok(logged.providerError.length <= 500);
  assert.equal(logged.config.RESEND_API_KEY, true);
  assert.equal(logged.config.CONTACT_FROM_EMAIL, true);
  assert.equal(logged.config.CONTACT_TO_EMAIL, true);
  assert.equal(logged.config.SUPABASE_URL, false);
  flagsAreBoolean(logged.config);
  absent(raw, [apiKey, 're_super', 'forms@', 'office@', 'other-domain', 'visitor@', 'private-domain', 'Sara', 'Bennani', 'not an id', 'Cabinet']);
});

test('a long provider message is truncated to 500 characters', () => {
  const logs = capture();
  logContactDeliveryFailure({
    env: {},
    logger: logs.logger,
    requestId: 'test-request-12345',
    route: 'webhook',
    providerStatus: 500,
    providerError: `${'M'.repeat(600)}TAILMARKER`,
    code: 'delivery_failed',
  });
  const logged = entry(logs.lines);
  assert.equal(logged.providerError.length, 500);
  assert.equal(logged.providerError, 'M'.repeat(500));
  absent(logs.lines[0], ['TAILMARKER']);

  const straddling = capture();
  const apiKey = 're_supersecretkey123456';
  logContactDeliveryFailure({
    env: {RESEND_API_KEY: apiKey},
    logger: straddling.logger,
    requestId: 'test-request-12345',
    route: 'resend',
    providerStatus: 422,
    providerError: `${'A'.repeat(490)}${apiKey}`,
    code: 'delivery_failed',
  });
  const raw = straddling.lines[0];
  assert.ok(JSON.parse(raw).providerError.length <= 500);
  absent(raw, [apiKey, 're_super', '123456']);
});

test('missing delivery configuration does not log and still reports not_configured', async () => {
  const logs = capture();
  await fixture({env: {}, logger: logs.logger}, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {ok: false, code: 'not_configured'});
  });
  assert.deepEqual(logs.lines, []);
});

test('Resend failure logs the provider reason without the key, addresses, or visitor data', async () => {
  const logs = capture();
  const apiKey = 're_supersecretkey123456';
  const from = 'Cabinet <forms@felexiaconseils.com>';
  const to = 'office@other-domain.test';
  let sent;
  let authorization;
  await fixture({
    env: {RESEND_API_KEY: apiKey, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to},
    logger: logs.logger,
    fetcher: async (url, options) => {
      assert.equal(url, 'https://api.resend.com/emails');
      authorization = options.headers.Authorization;
      sent = JSON.parse(options.body);
      return new Response(JSON.stringify({
        name: 'validation_error',
        statusCode: 422,
        message: 'Rejected visitor@private-domain.test Sara Bennani +212611111111 Message confidentiel du visiteur forms@felexiaconseils.com office@other-domain.test',
      }), {status: 422});
    },
  }, async base => {
    const data = submission();
    const response = await post(base, data);
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
    const logged = entry(logs.lines);
    assert.equal(logged.route, 'resend');
    assert.equal(logged.code, 'delivery_failed');
    assert.equal(logged.providerStatus, 422);
    assert.equal(logged.requestId, data.requestId);
    assert.equal(logged.fromDomain, 'felexiaconseils.com');
    assert.match(logged.providerError, /^validation_error: Rejected/);
    assert.ok(logged.providerError.length <= 500);
    assert.equal(logged.config.RESEND_API_KEY, true);
    assert.equal(logged.config.CONTACT_WEBHOOK_URL, false);
    assert.equal(logged.config.SUPABASE_SECRET_KEY, false);
    flagsAreBoolean(logged.config);
    absent(logs.lines[0], [apiKey, 'forms@', 'office@', 'other-domain', 'visitor@', 'private-domain', 'Sara', 'Bennani', '611111111', 'confidentiel', 'Bearer', from, to]);
    assert.equal(sent.from, from);
    assert.equal(sent.to[0], to);
    assert.equal(sent.reply_to, data.email);
    assert.equal(authorization, `Bearer ${apiKey}`);
  });
});

test('webhook failure and network errors log the route and status, not the endpoint or the visitor', async () => {
  const httpFailure = capture();
  await fixture({
    env: {CONTACT_WEBHOOK_URL: 'https://crm.example.test/inquiry', CONTACT_WEBHOOK_TOKEN: 'supersecrettoken'},
    logger: httpFailure.logger,
    fetcher: async () => new Response(JSON.stringify({code: 'crm_down', message: 'queue unavailable'}), {status: 500}),
  }, async base => {
    const data = submission();
    const response = await post(base, data);
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
    const logged = entry(httpFailure.lines);
    assert.equal(logged.route, 'webhook');
    assert.equal(logged.providerStatus, 500);
    assert.equal(logged.providerError, 'crm_down: queue unavailable');
    assert.equal(logged.requestId, data.requestId);
    assert.equal(logged.fromDomain, null);
    assert.equal(logged.config.CONTACT_WEBHOOK_URL, true);
    assert.equal(logged.config.CONTACT_WEBHOOK_TOKEN, true);
    absent(httpFailure.lines[0], ['supersecrettoken', 'crm.example', 'inquiry', 'Sara', 'visitor@', 'confidentiel']);
  });

  const network = capture();
  await fixture({
    env: {CONTACT_WEBHOOK_URL: 'https://user:supersecrettoken@crm.example.test/hook?token=supersecrettoken', CONTACT_WEBHOOK_TOKEN: 'supersecrettoken'},
    logger: network.logger,
    fetcher: async () => {
      throw new Error('connect failed for Sara Bennani visitor@private-domain.test +212611111111 https://user:supersecrettoken@crm.example.test/hook?token=supersecrettoken');
    },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
    const logged = entry(network.lines);
    assert.equal(logged.route, 'webhook');
    assert.equal(logged.providerStatus, null);
    assert.match(logged.providerError, /^Error: connect failed/);
    absent(network.lines[0], ['supersecrettoken', 'crm.example', 'user:', 'https://', 'Sara', 'visitor@', 'private-domain', '611111111']);
  });
});

test('an insecure webhook is still refused and the URL is not logged', async () => {
  const logs = capture();
  let calls = 0;
  await fixture({
    env: {CONTACT_WEBHOOK_URL: 'http://user:supersecrettoken@crm.example.test/hook', CONTACT_WEBHOOK_TOKEN: 'supersecrettoken'},
    logger: logs.logger,
    fetcher: async () => { calls += 1; return new Response('{}', {status: 200}); },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
  });
  assert.equal(calls, 0);
  const logged = entry(logs.lines);
  assert.equal(logged.route, 'webhook');
  assert.equal(logged.providerStatus, null);
  assert.equal(logged.providerError, 'insecure_webhook');
  absent(logs.lines[0], ['supersecrettoken', 'crm.example', 'http://', 'user:']);
});

test('the local test webhook exception still delivers', async () => {
  const logs = capture();
  await fixture({
    env: {NODE_ENV: 'test', CONTACT_WEBHOOK_URL: 'http://127.0.0.1/inquiry'},
    logger: logs.logger,
    fetcher: async () => new Response('{}', {status: 200}),
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
  });
  assert.deepEqual(logs.lines, []);
});

test('a generated request id is logged when the visitor did not send one', async () => {
  const logs = capture();
  await fixture({
    env: {CONTACT_WEBHOOK_URL: 'https://crm.example.test/inquiry'},
    logger: logs.logger,
    fetcher: async () => new Response('', {status: 502}),
  }, async base => {
    const data = submission();
    delete data.requestId;
    const response = await post(base, data);
    assert.equal(response.status, 502);
    const logged = entry(logs.lines);
    assert.match(logged.requestId, /^[0-9a-f-]{36}$/);
    assert.equal(logged.providerStatus, 502);
    assert.equal(logged.providerError, null);
  });
});

test('Supabase logs provider status and code without the row, the key, or the project URL', async () => {
  const denied = capture();
  const deniedResult = await persistContactToSupabase(storedPayload(), {
    env: supabaseEnv,
    logger: denied.logger,
    fetcher: async () => new Response(JSON.stringify({
      code: 'PGRST301',
      message: 'hidden provider data',
      details: 'fixture@example.test Test technique',
    }), {status: 401}),
  });
  assert.deepEqual(deniedResult, {status: 503, body: {ok: false, code: 'configuration'}});
  const deniedLog = entry(denied.lines);
  assert.equal(deniedLog.route, 'supabase');
  assert.equal(deniedLog.code, 'configuration');
  assert.equal(deniedLog.providerStatus, 401);
  assert.equal(deniedLog.providerError, 'PGRST301: hidden provider data');
  assert.equal(deniedLog.requestId, 'test-request-12345');
  assert.equal(deniedLog.config.SUPABASE_URL, true);
  assert.equal(deniedLog.config.SUPABASE_SECRET_KEY, true);
  assert.equal(deniedLog.fromDomain, null);
  absent(denied.lines[0], ['sb_secret', 'yxdmkqdnesemaqzagatm', 'supabase.co', 'fixture@', 'example.test', 'Test technique', 'details']);

  const rejected = capture();
  const rejectedResult = await persistContactToSupabase(storedPayload(), {
    env: supabaseEnv,
    logger: rejected.logger,
    fetcher: async () => new Response(JSON.stringify({
      code: '42501',
      message: 'permission denied for table felexia_contact_requests',
      details: storedPayload().email,
      hint: storedPayload().message,
    }), {status: 500}),
  });
  assert.deepEqual(rejectedResult, {status: 502, body: {ok: false, code: 'delivery_failed'}});
  assert.equal(entry(rejected.lines).providerError, '42501: permission denied for table felexia_contact_requests');
  absent(rejected.lines[0], ['fixture@', 'aucune demande', 'sb_secret']);

  const shaped = capture();
  const shapedResult = await persistContactToSupabase(storedPayload(), {
    env: supabaseEnv,
    logger: shaped.logger,
    fetcher: async () => new Response(JSON.stringify({email: 'fixture@example.test', ok: true}), {status: 200}),
  });
  assert.deepEqual(shapedResult, {status: 502, body: {ok: false, code: 'delivery_failed'}});
  assert.equal(entry(shaped.lines).providerError, 'response_not_array');
  assert.equal(entry(shaped.lines).providerStatus, 200);
  absent(shaped.lines[0], ['fixture@', 'example.test']);

  const unconfirmed = capture();
  const unconfirmedResult = await persistContactToSupabase(storedPayload(), {
    env: supabaseEnv,
    logger: unconfirmed.logger,
    fetcher: async () => new Response(JSON.stringify([{request_id: 'other', reference: 'FLX-12345678', payload_hash: 'bad'}]), {status: 201}),
  });
  assert.equal(unconfirmedResult.status, 502);
  assert.equal(entry(unconfirmed.lines).providerError, 'unconfirmed_response');
  absent(unconfirmed.lines[0], ['other', 'FLX-12345678', 'bad']);

  const broken = capture();
  const brokenResult = await persistContactToSupabase(storedPayload(), {
    env: supabaseEnv,
    logger: broken.logger,
    fetcher: async () => { throw new Error('connect ECONNREFUSED sb_secret_shouldnotappear fixture@example.test'); },
  });
  assert.equal(brokenResult.status, 502);
  assert.match(entry(broken.lines).providerError, /^Error: connect ECONNREFUSED/);
  absent(broken.lines[0], ['sb_secret', 'shouldnotappear', 'fixture@', 'example.test']);
});

test('Supabase success, conflict, and invalid payload do not log', async () => {
  const logs = capture();
  const records = new Map();
  const fetcher = async (url, options) => {
    const parsed = new URL(url);
    if (options.method === 'POST') {
      const row = JSON.parse(options.body);
      if (records.has(row.request_id)) return new Response('[]', {status: 201, headers: {'Content-Type': 'application/json'}});
      records.set(row.request_id, row);
      return new Response(JSON.stringify([{request_id: row.request_id, reference: row.reference, payload_hash: row.payload_hash}]), {status: 201});
    }
    const id = parsed.searchParams.get('request_id').slice(3);
    const row = records.get(id);
    return new Response(JSON.stringify(row ? [{request_id: row.request_id, reference: row.reference, payload_hash: row.payload_hash}] : []), {status: 200});
  };
  const first = await persistContactToSupabase(storedPayload(), {env: supabaseEnv, logger: logs.logger, fetcher});
  assert.equal(first.status, 200);
  const conflict = await persistContactToSupabase({...storedPayload(), message: 'Un autre message qui ne doit pas remplacer le premier.'}, {env: supabaseEnv, logger: logs.logger, fetcher});
  assert.deepEqual(conflict, {status: 409, body: {ok: false, code: 'idempotency_conflict'}});
  const invalid = await persistContactToSupabase(null, {env: supabaseEnv, logger: logs.logger, fetcher: async () => { throw new Error('must not run'); }});
  assert.equal(invalid.status, 400);
  assert.deepEqual(logs.lines, []);
});

test('incomplete Supabase configuration logs which variables exist and does not call the provider', async () => {
  const logs = capture();
  let calls = 0;
  const result = await persistContactToSupabase(storedPayload(), {
    env: {SUPABASE_SECRET_KEY: supabaseEnv.SUPABASE_SECRET_KEY},
    logger: logs.logger,
    fetcher: async () => { calls += 1; throw new Error('must not run'); },
  });
  assert.equal(calls, 0);
  assert.deepEqual(result, {status: 503, body: {ok: false, code: 'configuration'}});
  const logged = entry(logs.lines);
  assert.equal(logged.route, 'supabase');
  assert.equal(logged.code, 'configuration');
  assert.equal(logged.providerStatus, null);
  assert.equal(logged.config.SUPABASE_URL, false);
  assert.equal(logged.config.SUPABASE_SECRET_KEY, true);
  assert.equal(logged.config.SUPABASE_SERVICE_ROLE_KEY, false);
  absent(logs.lines[0], ['sb_secret', 'fixture@', 'Test technique']);
});
