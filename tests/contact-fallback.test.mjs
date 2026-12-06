import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from '../server.mjs';

const supabase = {
  SUPABASE_URL: 'https://yxdmkqdnesemaqzagatm.supabase.co',
  SUPABASE_SECRET_KEY: 'sb_secret_test_fixture_not_a_real_key',
};
const resend = {
  RESEND_API_KEY: 're_supersecretkey123456',
  CONTACT_FROM_EMAIL: 'Cabinet <forms@felexiaconseils.com>',
  CONTACT_TO_EMAIL: 'office@other-domain.test',
};

function capture() {
  const lines = [];
  return {lines, logger: line => lines.push(String(line))};
}
function logged(lines) {
  assert.equal(lines.length, 1);
  return JSON.parse(lines[0]);
}
function absent(raw, secrets) {
  for (const secret of secrets) assert.equal(raw.includes(secret), false, secret);
}
function submission() {
  return {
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
  };
}
function href(url) {
  return typeof url === 'string' ? url : String(url);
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

test('a Supabase 402 falls back to Resend and the visitor receives the same reference', async () => {
  const logs = capture();
  const calls = [];
  let sent;
  await fixture({
    env: {...supabase, ...resend},
    logger: logs.logger,
    fetcher: async (url, options) => {
      const target = href(url);
      calls.push(target);
      if (target.startsWith(supabase.SUPABASE_URL)) {
        return new Response(JSON.stringify({
          code: 'exceed_egress_quota',
          message: 'Service for this project is restricted',
        }), {status: 402});
      }
      assert.equal(target, 'https://api.resend.com/emails');
      sent = JSON.parse(options.body);
      return new Response('{}', {status: 200});
    },
  }, async base => {
    const data = submission();
    const response = await post(base, data);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.match(body.reference, /^FLX-[A-F0-9]{8}$/);
    assert.equal(sent.subject, `Felexia — contact — ${body.reference}`);
    assert.match(sent.text, new RegExp(`reference: ${body.reference}`));
    assert.equal(sent.from, resend.CONTACT_FROM_EMAIL);
    assert.equal(sent.to[0], resend.CONTACT_TO_EMAIL);
    assert.equal(sent.reply_to, data.email);
    assert.match(sent.text, /Sara Bennani/);
    assert.match(sent.text, /Message confidentiel du visiteur/);
    const entry = logged(logs.lines);
    assert.equal(entry.route, 'supabase');
    assert.equal(entry.code, 'delivery_failed');
    assert.equal(entry.providerStatus, 402);
    assert.equal(entry.providerError, 'exceed_egress_quota: Service for this project is restricted');
    assert.equal(entry.fallback, 'resend');
    assert.equal(entry.fallbackResult, 'ok');
    assert.equal(entry.requestId, data.requestId);
    assert.equal(entry.fromDomain, 'felexiaconseils.com');
    assert.equal(entry.config.RESEND_API_KEY, true);
    assert.equal(entry.config.CONTACT_FROM_EMAIL, true);
    assert.equal(entry.config.CONTACT_TO_EMAIL, true);
    absent(logs.lines[0], [resend.RESEND_API_KEY, supabase.SUPABASE_SECRET_KEY, 'forms@', 'office@', 'other-domain', 'visitor@', 'private-domain', 'Sara', 'Bennani', 'confidentiel', '611111111', 'yxdmkqdnesemaqzagatm']);
    const retry = await post(base, data);
    assert.equal(retry.status, 200);
    assert.deepEqual(await retry.json(), body);
  });
  assert.equal(calls.filter(url => url === 'https://api.resend.com/emails').length, 1);
});

test('Resend is not used until the from and to addresses are both configured', async () => {
  const logs = capture();
  const calls = [];
  await fixture({
    env: {...supabase, RESEND_API_KEY: resend.RESEND_API_KEY},
    logger: logs.logger,
    fetcher: async (url) => {
      calls.push(href(url));
      return new Response(JSON.stringify({code: 'exceed_egress_quota', message: 'Service for this project is restricted'}), {status: 402});
    },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
  });
  assert.equal(calls.some(url => url.includes('api.resend.com')), false);
  const entry = logged(logs.lines);
  assert.equal(entry.providerStatus, 402);
  assert.equal(entry.fallback, undefined);
  assert.equal(entry.config.RESEND_API_KEY, true);
  assert.equal(entry.config.CONTACT_FROM_EMAIL, false);
  assert.equal(entry.config.CONTACT_TO_EMAIL, false);
  absent(logs.lines[0], [resend.RESEND_API_KEY, supabase.SUPABASE_SECRET_KEY]);
});

test('a Supabase 401 and a network timeout can fall back to Resend', async () => {
  for (const failure of ['denied', 'timeout']) {
    const logs = capture();
    await fixture({
      env: {...supabase, ...resend},
      logger: logs.logger,
      fetcher: async (url) => {
        const target = href(url);
        if (target.startsWith(supabase.SUPABASE_URL)) {
          if (failure === 'denied') return new Response(JSON.stringify({code: 'PGRST301', message: 'permission denied'}), {status: 401});
          throw Object.assign(new Error('The operation was aborted due to timeout'), {name: 'TimeoutError'});
        }
        return new Response('{}', {status: 200});
      },
    }, async base => {
      const response = await post(base, submission());
      assert.equal(response.status, 200);
      assert.equal((await response.json()).ok, true);
      const entry = logged(logs.lines);
      assert.equal(entry.fallback, 'resend');
      assert.equal(entry.fallbackResult, 'ok');
      if (failure === 'denied') {
        assert.equal(entry.code, 'configuration');
        assert.equal(entry.providerStatus, 401);
      } else {
        assert.equal(entry.code, 'delivery_failed');
        assert.equal(entry.providerStatus, null);
        assert.match(entry.providerError, /^TimeoutError:/);
      }
    });
  }
});

test('a failed Resend fallback keeps the Supabase response and records the result', async () => {
  const logs = capture();
  await fixture({
    env: {...supabase, ...resend},
    logger: logs.logger,
    fetcher: async (url) => {
      if (href(url).startsWith(supabase.SUPABASE_URL)) return new Response('', {status: 500});
      return new Response(JSON.stringify({
        name: 'validation_error',
        message: 'Rejected visitor@private-domain.test Sara Bennani re_supersecretkey123456',
      }), {status: 422});
    },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), {ok: false, code: 'delivery_failed'});
    const entry = logged(logs.lines);
    assert.equal(entry.route, 'supabase');
    assert.equal(entry.providerStatus, 500);
    assert.equal(entry.fallback, 'resend');
    assert.match(entry.fallbackResult, /^422: validation_error: Rejected/);
    absent(logs.lines[0], [resend.RESEND_API_KEY, 'visitor@', 'private-domain', 'Sara', 'Bennani', 're_super']);
  });
});

test('a configured webhook remains ahead of Resend after a Supabase failure', async () => {
  const logs = capture();
  const calls = [];
  let payload;
  await fixture({
    env: {...supabase, ...resend, CONTACT_WEBHOOK_URL: 'https://crm.example.test/inquiry', CONTACT_WEBHOOK_TOKEN: 'supersecrettoken'},
    logger: logs.logger,
    fetcher: async (url, options) => {
      const target = href(url);
      calls.push(target);
      if (target.startsWith(supabase.SUPABASE_URL)) return new Response('', {status: 503});
      payload = JSON.parse(options.body);
      return new Response('{}', {status: 200});
    },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(payload.reference, body.reference);
    assert.equal(logged(logs.lines).fallback, 'webhook');
    assert.equal(logged(logs.lines).fallbackResult, 'ok');
    absent(logs.lines[0], ['supersecrettoken', 'crm.example', 'visitor@', 'Sara']);
  });
  assert.equal(calls.some(url => url.includes('api.resend.com')), false);
  assert.equal(calls.some(url => url.startsWith('https://crm.example.test/')), true);
});

test('stored Supabase success and an idempotency conflict do not send email', async () => {
  const logs = capture();
  const calls = [];
  const records = new Map();
  await fixture({
    env: {...supabase, ...resend},
    logger: logs.logger,
    fetcher: async (url, options) => {
      const target = href(url);
      calls.push(target);
      assert.equal(target.includes('api.resend.com'), false);
      const parsed = new URL(target);
      if (options.method === 'POST') {
        const row = JSON.parse(options.body);
        if (records.has(row.request_id)) return new Response('[]', {status: 201});
        records.set(row.request_id, row);
        return new Response(JSON.stringify([{request_id: row.request_id, reference: row.reference, payload_hash: row.payload_hash}]), {status: 201});
      }
      const id = parsed.searchParams.get('request_id').slice(3);
      const row = records.get(id);
      return new Response(JSON.stringify([{request_id: row.request_id, reference: row.reference, payload_hash: 'different-hash'}]), {status: 200});
    },
  }, async base => {
    const data = submission();
    const first = await post(base, data);
    assert.equal(first.status, 200);
    assert.equal((await first.json()).ok, true);
    const second = await post(base, {...data, message: 'Un autre message qui ne doit pas partir par email.'});
    assert.equal(second.status, 409);
    assert.deepEqual(await second.json(), {ok: false, code: 'idempotency_conflict'});
  });
  assert.deepEqual(logs.lines, []);
  assert.equal(calls.some(url => url.includes('api.resend.com')), false);
});

test('a local Supabase configuration error does not fall back to email', async () => {
  const logs = capture();
  let calls = 0;
  await fixture({
    env: {...supabase, SUPABASE_URL: 'http://unsafe.example', ...resend},
    logger: logs.logger,
    fetcher: async () => { calls += 1; throw new Error('must not run'); },
  }, async base => {
    const response = await post(base, submission());
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {ok: false, code: 'configuration'});
  });
  assert.equal(calls, 0);
  const entry = logged(logs.lines);
  assert.equal(entry.code, 'configuration');
  assert.equal(entry.providerStatus, null);
  assert.equal(entry.fallback, undefined);
});
