import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createServer} from '../server.mjs';
import {company} from '../src/content.mjs';
import {publishedContactEmail} from '../src/contact-alert.mjs';

const secret = {SUPABASE_URL:'https://example.supabase.co', SUPABASE_SECRET_KEY:'sb_secret_test_fixture_not_a_real_key'};
const valid = () => ({name:'Test Felexia', email:'qa@example.test', phone:'+212600000000', message:'Test local de validation uniquement.', kind:'contact', locale:'fr', language:'fr', consent:'yes', service:'creation-entreprise', requestId:crypto.randomUUID()});
const quote = () => ({...valid(), kind:'project', profile:'mre', activity:'Conseil', country:'France', city:'Marrakech', structure:'sarl-au', message:'Devis <script>alert(1)</script> & suite'});

function store() {
  const state = {records: new Map(), emails: [], emailStatus: 200, emailError: null};
  return {
    get records() { return state.records; },
    set records(value) { state.records = value; },
    get emails() { return state.emails; },
    failEmail(status) { state.emailStatus = status; },
    breakEmail() { state.emailError = new Error('smtp down'); },
    async fetcher(url, options = {}) {
      const href = String(url);
      if (href.startsWith('https://api.resend.com/')) {
        if (state.emailError) throw state.emailError;
        const body = JSON.parse(options.body);
        state.emails.push({body, headers: options.headers});
        return new Response('{}', {status: state.emailStatus});
      }
      const parsed = new URL(href);
      assert.equal(parsed.origin, secret.SUPABASE_URL);
      assert.equal(options.headers.apikey, secret.SUPABASE_SECRET_KEY);
      const projected = ({request_id, reference, payload_hash}) => ({request_id, reference, payload_hash});
      if (options.method === 'POST') {
        const row = JSON.parse(options.body);
        if (state.records.has(row.request_id)) return Response.json([]);
        state.records.set(row.request_id, row);
        return Response.json([projected(row)], {status:201});
      }
      const id = parsed.searchParams.get('request_id').slice(3);
      const row = state.records.get(id);
      return Response.json(row ? [projected(row)] : []);
    }
  };
}

async function fixture(env, sink, fn) {
  const server = createServer({env, fetcher: sink.fetcher});
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try { await fn(base); }
  finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
}

const post = (base, data, headers = {}) => fetch(`${base}/api/contact`, {method:'POST', headers:{'Content-Type':'application/json', ...headers}, body:JSON.stringify(data)});

test('the default alert recipient is the published cabinet address', () => {
  assert.equal(publishedContactEmail, company.email);
  assert.equal(publishedContactEmail, 'hadigui.aziz@gmail.com');
});

test('a new contact is stored and alerts the cabinet without changing the success body', async () => {
  const sink = store();
  const env = {...secret, RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'Felexia Conseils <forms@example.test>'};
  await fixture(env, sink, async base => {
    const data = {...valid(), name:'Sara & Co', message:'Bonjour <b>cabinet</b>'};
    const response = await post(base, data, {Referer:`${base}/fr/contact/?service=creation-entreprise`});
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.deepEqual(body, {ok:true, reference:body.reference});
    assert.match(body.reference, /^FLX-[A-F0-9]{8}$/);
    assert.equal(sink.records.size, 1);
    const stored = [...sink.records.values()][0].payload;
    assert.equal(stored.message, data.message);
    assert.equal(stored.page, undefined);
    assert.equal(sink.emails.length, 1);
    const email = sink.emails[0];
    assert.deepEqual(email.body.to, [company.email]);
    assert.equal(email.body.reply_to, data.email);
    assert.equal(email.body.from, 'Felexia Conseils <forms@example.test>');
    assert.equal(email.body.subject.includes(data.name), false);
    assert.equal(email.body.subject.includes(data.message), false);
    assert.match(email.body.subject, /^Felexia Conseils — contact — FLX-/);
    assert.equal(email.headers['Idempotency-Key'], `alert-${data.requestId}`);
    for (const part of [email.body.text, email.body.html]) {
      assert.match(part, /Sara &amp; Co/);
      assert.match(part, /Bonjour &lt;b&gt;cabinet&lt;\/b&gt;/);
      assert.equal(part.includes('<b>'), false);
      assert.match(part, /creation-entreprise/);
      assert.match(part, /qa@example\.test/);
      assert.match(part, /\+212600000000/);
      assert.match(part, /\/fr\/contact\/\?service=creation-entreprise/);
    }
    assert.match(email.body.text, /Langue : fr/);
    assert.match(email.body.html, /<th>Langue<\/th><td>fr<\/td>/);
    const retry = await post(base, data, {Referer:`${base}/fr/contact/`});
    assert.deepEqual(await retry.json(), body);
    assert.equal(sink.emails.length, 1);
    assert.equal(sink.records.size, 1);
  });
});

test('a quote alert escapes the message and a failed or missing mailer still stores the request', async () => {
  const saved = store();
  const env = {...secret, RESEND_API_KEY:'local-test-key', CONTACT_FROM_EMAIL:'forms@example.test', ALERT_EMAIL_TO:'cabinet@example.test', CONTACT_TO_EMAIL:'other@example.test'};
  await fixture(env, saved, async base => {
    const data = quote();
    const response = await post(base, data, {Referer:'https://evil.example/phish'});
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.deepEqual(body, {ok:true, reference:body.reference});
    const sent = saved.emails[0].body;
    assert.deepEqual(sent.to, ['cabinet@example.test']);
    assert.equal(sent.to.includes(data.email), false);
    assert.match(sent.subject, /^Felexia Conseils — devis — FLX-/);
    assert.match(sent.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; suite/);
    assert.equal(sent.html.includes('<script>'), false);
    assert.equal(sent.text.includes('evil.example'), false);
    assert.match(sent.text, /non indiquée/);
    assert.match(sent.text, /France/);
    assert.match(sent.text, /Marrakech/);
  });

  const broken = store();
  broken.failEmail(500);
  await fixture({...secret, RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'forms@example.test'}, broken, async base => {
    const response = await post(base, valid());
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
    assert.equal(broken.records.size, 1);
    assert.equal(broken.emails.length, 1);
  });

  const down = store();
  down.breakEmail();
  await fixture({...secret, RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'forms@example.test'}, down, async base => {
    const response = await post(base, valid());
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
    assert.equal(down.records.size, 1);
  });

  for (const env of [
    secret,
    {...secret, RESEND_API_KEY:'local-test-key'},
    {...secret, ALERT_EMAIL_FROM:'forms@example.test'},
    {...secret, RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'not-an-email', ALERT_EMAIL_TO:'cabinet@example.test'}
  ]) {
    const silent = store();
    await fixture(env, silent, async base => {
      const response = await post(base, valid());
      assert.equal(response.status, 200);
      assert.equal((await response.json()).ok, true);
      assert.equal(silent.emails.length, 0);
      assert.equal(silent.records.size, 1);
    });
  }
});

test('an appointment is stored without an alert, and a duplicate row does not send another one', async () => {
  const sink = store();
  const env = {...secret, RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'forms@example.test'};
  await fixture(env, sink, async base => {
    const appointment = {...valid(), kind:'appointment', date:'2030-06-15', time:'morning', mode:'phone', service:''};
    const response = await post(base, appointment);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
    assert.equal(sink.records.size, 1);
    assert.equal(sink.emails.length, 0);
  });

  const seeded = store();
  const data = valid();
  await fixture(env, seeded, async base => {
    assert.equal((await post(base, data)).status, 200);
    assert.equal(seeded.emails.length, 1);
  });
  const again = store();
  again.records = seeded.records;
  await fixture(env, again, async base => {
    const response = await post(base, data);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).reference, seeded.emails[0].body.subject.split(' — ').at(-1));
    assert.equal(again.emails.length, 0);
  });
});

test('webhook delivery still succeeds when the alert cannot be sent', async () => {
  let webhook = 0;
  let alerts = 0;
  const server = createServer({
    env:{CONTACT_WEBHOOK_URL:'https://crm.example.test/inquiry', RESEND_API_KEY:'local-test-key', ALERT_EMAIL_FROM:'forms@example.test'},
    fetcher:async (url, options) => {
      const href = String(url);
      if (href.startsWith('https://api.resend.com/')) {
        alerts++;
        return new Response('no', {status:503});
      }
      webhook++;
      assert.equal(JSON.parse(options.body).email, 'qa@example.test');
      return new Response('{}', {status:200});
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const response = await post(base, valid());
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
    assert.equal(webhook, 1);
    assert.equal(alerts, 1);
    const failed = await post(base, {...valid(), requestId:crypto.randomUUID()});
    assert.equal(failed.status, 200);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
