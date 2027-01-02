import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from '../server.mjs';

const valid = () => ({
  name: 'Test Felexia',
  email: 'qa@example.test',
  phone: '+33600000000',
  message: 'Test local de repli e-mail uniquement.',
  kind: 'contact',
  locale: 'fr',
  language: 'fr',
  consent: 'yes',
  service: 'mre',
  country: 'France',
  activity: 'Conseil',
  requestId: crypto.randomUUID()
});

async function fixture(options, fn) {
  const server = createServer(options);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try { await fn('http://127.0.0.1:' + server.address().port); }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
}

const post = (base, data) => fetch(base + '/api/contact', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify(data)
});

test('a Supabase quota failure falls back to the configured Resend mailbox', async () => {
  const calls = [];
  await fixture({
    env: {
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SECRET_KEY: 'sb_secret_test_only',
      RESEND_API_KEY: 're_test_only',
      ALERT_EMAIL_FROM: 'Felexia Conseils <alertes@felexiaconseils.com>',
      ALERT_EMAIL_TO: 'contact@felexiaconseils.com'
    },
    fetcher: async (url, options) => {
      calls.push({url: String(url), options});
      if (String(url).includes('supabase.co')) {
        return new Response(JSON.stringify({message: 'exceed_egress_quota'}), {status: 402});
      }
      assert.equal(String(url), 'https://api.resend.com/emails');
      return new Response('{}', {status: 200});
    }
  }, async base => {
    const data = valid();
    const response = await post(base, data);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.match(body.reference, /^FLX-/);
    const mail = calls.find(call => call.url === 'https://api.resend.com/emails');
    assert.ok(mail);
    const sent = JSON.parse(mail.options.body);
    assert.equal(sent.to[0], 'contact@felexiaconseils.com');
    assert.equal(sent.from, 'Felexia Conseils <alertes@felexiaconseils.com>');
    assert.match(sent.text, /France/);
    assert.match(sent.text, /n’a pas pu être enregistrée/);
    const retry = await post(base, data);
    assert.equal(retry.status, 200);
    assert.equal(calls.filter(call => call.url === 'https://api.resend.com/emails').length, 1);
  });
});

test('a stored Supabase lead is not emailed again by the fallback', async () => {
  let mail = 0;
  await fixture({
    env: {
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SECRET_KEY: 'sb_secret_test_only',
      RESEND_API_KEY: 're_test_only',
      ALERT_EMAIL_FROM: 'Felexia Conseils <alertes@felexiaconseils.com>',
      ALERT_EMAIL_TO: 'contact@felexiaconseils.com'
    },
    fetcher: async (url, options) => {
      if (String(url).includes('api.resend.com')) { mail++; return new Response('{}', {status: 200}); }
      const row = JSON.parse(options.body);
      return Response.json([{request_id: row.request_id, reference: row.reference, payload_hash: row.payload_hash}]);
    }
  }, async base => {
    assert.equal((await post(base, valid())).status, 200);
    assert.equal(mail, 0);
  });
});
