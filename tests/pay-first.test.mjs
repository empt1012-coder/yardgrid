/* Pay-first Plus checkout (Dec 31, 2026). In-memory stand-ins for Blobs, Identity, and Stripe. */
import assert from 'node:assert';
import crypto from 'node:crypto';
import { registerHooks } from 'node:module';

const STUBS = {
  '@netlify/blobs': [
    "const stores = globalThis.__stores || (globalThis.__stores = {});",
    "export function getStore(opts) {",
    "  const name = typeof opts === 'string' ? opts : opts.name;",
    "  const m = stores[name] || (stores[name] = new Map());",
    "  return {",
    "    async get(k, o) { const v = m.get(k); return v == null ? null : (o && o.type === 'json' ? JSON.parse(v) : v); },",
    "    async setJSON(k, obj) { m.set(k, JSON.stringify(obj)); },",
    "    async set(k, d) { m.set(k, String(d)); },",
    "    async delete(k) { m.delete(k); },",
    "    async getMetadata() { return null; },",
    "    list() { return Promise.resolve({ blobs: [...m.keys()].map(key => ({ key })) }); }",
    "  };",
    "}"
  ].join('\n'),
  '@netlify/identity': "export const admin = { async deleteUser() {} };"
};
registerHooks({
  resolve(specifier, context, next) {
    if (STUBS[specifier]) return { url: 'data:text/javascript,' + encodeURIComponent(STUBS[specifier]), shortCircuit: true };
    return next(specifier, context);
  }
});

const USERS = {
  tokBuyer: { id: 'buyer1', email: 'Buyer@Example.test', confirmed_at: '2026-12-31T00:00:00Z' },
  tokOther: { id: 'other1', email: 'other@example.test', confirmed_at: '2026-12-31T00:00:00Z' },
  tokUnconfirmed: { id: 'unconf1', email: 'buyer@example.test', confirmed_at: null },
  tokMember: { id: 'member1', email: 'member@example.test', confirmed_at: '2026-12-31T00:00:00Z' }
};
const stripeCalls = [];
const SESSIONS = {
  cs_test_guestpaid1: { id: 'cs_test_guestpaid1', mode: 'subscription', status: 'complete', payment_status: 'paid', metadata: { site: 'bloom-and-bed', guest: '1' }, customer_details: { email: 'buyer@example.test' } },
  cs_test_notdone01: { id: 'cs_test_notdone01', mode: 'subscription', status: 'open', metadata: { site: 'bloom-and-bed', guest: '1' }, customer_details: { email: 'buyer@example.test' } },
  cs_test_ccsession: { id: 'cs_test_ccsession', mode: 'payment', status: 'complete', metadata: {}, customer_details: { email: 'cc@example.test' } }
};
const SUBS = {
  sub_guest1: { id: 'sub_guest1', status: 'active', customer: 'cus_guest1', metadata: { site: 'bloom-and-bed', guest: '1' } }
};
globalThis.fetch = async function (url, opts) {
  url = String(url);
  const method = (opts && opts.method) || 'GET';
  if (url.endsWith('/.netlify/identity/user')) {
    const tok = String((opts && opts.headers && opts.headers.Authorization) || '').slice(7);
    return USERS[tok] ? new Response(JSON.stringify(USERS[tok]), { status: 200 }) : new Response('{}', { status: 401 });
  }
  if (url.startsWith('https://api.stripe.com/v1/checkout/sessions/')) {
    const id = decodeURIComponent(url.split('/').pop());
    return SESSIONS[id] ? new Response(JSON.stringify(SESSIONS[id]), { status: 200 }) : new Response('{}', { status: 404 });
  }
  if (url.startsWith('https://api.stripe.com/v1/checkout/sessions')) {
    stripeCalls.push({ url, body: String(opts.body) });
    return new Response(JSON.stringify({ id: 'cs_test_new', url: 'https://checkout.stripe.test/pay' }), { status: 200 });
  }
  if (url.startsWith('https://api.stripe.com/v1/subscriptions/')) {
    const id = decodeURIComponent(url.split('/').pop());
    stripeCalls.push({ url, method });
    if (!SUBS[id]) return new Response('{}', { status: 404 });
    if (method === 'DELETE') SUBS[id].status = 'canceled';
    return new Response(JSON.stringify(SUBS[id]), { status: 200 });
  }
  throw new Error('unexpected fetch ' + url);
};
process.env.STRIPE_SECRET_KEY = 'rk_test_example';
process.env.STRIPE_PRICE_MONTHLY = 'price_m';
process.env.STRIPE_PRICE_YEARLY = 'price_y';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test_example';

const { default: handler } = await import('../netlify/functions/api.mjs');
const lib = await import('../netlify/functions/lib.mjs');
const realErr = console.error;

const SITE = 'https://bloomandbedgarden.com';
function call(method, path, opts) {
  opts = opts || {};
  const headers = Object.assign({}, opts.headers || {});
  if (opts.token) headers.authorization = 'Bearer ' + opts.token;
  let body = opts.body;
  if (body && typeof body === 'object') { body = JSON.stringify(body); headers['content-type'] = 'application/json'; }
  return handler(new Request(SITE + path, { method, headers, body }));
}
async function j(res) { return { status: res.status, body: await res.json() }; }
function signed(event) {
  const payload = JSON.stringify(event);
  const t = String(Math.floor(Date.now() / 1000));
  const v1 = crypto.createHmac('sha256', process.env.STRIPE_WEBHOOK_SECRET).update(t + '.' + payload).digest('hex');
  return call('POST', '/api/stripe-webhook', { body: payload, headers: { 'stripe-signature': 't=' + t + ',v1=' + v1 } });
}
const params = () => new URLSearchParams(stripeCalls[stripeCalls.length - 1].body);

let r = await j(await call('POST', '/api/checkout', { body: { plan: 'month' } }));
assert.strictEqual(r.status, 200, 'guest monthly checkout starts');
assert.strictEqual(r.body.url, 'https://checkout.stripe.test/pay');
let p = params();
assert.strictEqual(p.get('mode'), 'subscription');
assert.strictEqual(p.get('line_items[0][price]'), 'price_m');
assert.strictEqual(p.get('automatic_tax[enabled]'), 'true', 'automatic tax stays on');
assert.strictEqual(p.get('metadata[site]'), 'bloom-and-bed');
assert.strictEqual(p.get('metadata[guest]'), '1');
assert.strictEqual(p.get('subscription_data[metadata][guest]'), '1');
assert.strictEqual(p.get('metadata[userId]'), null, 'guest session has no userId');
assert.ok(p.get('success_url').startsWith(SITE + '/plus.html?paid=1&session_id={CHECKOUT_SESSION_ID}'));
assert.strictEqual(p.get('cancel_url'), SITE + '/plus.html');

r = await j(await call('POST', '/api/checkout', { body: { plan: 'year' } }));
assert.strictEqual(r.status, 200, 'guest yearly checkout starts');
assert.strictEqual(params().get('line_items[0][price]'), 'price_y');

r = await j(await call('POST', '/api/checkout', { body: { plan: 'price_evil' } }));
assert.strictEqual(r.status, 400, 'unknown plan refused');
assert.strictEqual((await call('GET', '/api/checkout')).status, 401, 'GET checkout is not open');
assert.strictEqual((await call('POST', '/api/checkout', { token: 'bad', body: { plan: 'month' } })).status, 401, 'a bad token is still 401');

r = await j(await call('POST', '/api/checkout', { token: 'tokMember', body: { plan: 'month' } }));
assert.strictEqual(r.status, 200);
p = params();
assert.strictEqual(p.get('client_reference_id'), 'member1');
assert.strictEqual(p.get('metadata[userId]'), 'member1');
assert.strictEqual(p.get('customer_email'), 'member@example.test');
assert.strictEqual(p.get('success_url'), SITE + '/plan.html?plus=1');
assert.strictEqual(p.get('metadata[guest]'), null);

await signed({ type: 'checkout.session.completed', data: { object: {
  mode: 'subscription', status: 'complete', payment_status: 'paid', metadata: { site: 'bloom-and-bed', guest: '1' },
  customer: 'cus_guest1', subscription: 'sub_guest1', customer_details: { email: 'Buyer@Example.test' }
} } });
await signed({ type: 'checkout.session.completed', data: { object: {
  mode: 'subscription', status: 'complete', metadata: {}, customer: 'cus_cc', subscription: 'sub_cc', customer_details: { email: 'other@example.test' }
} } });

r = await j(await call('GET', '/api/me', { token: 'tokOther' }));
assert.strictEqual(r.body.plus, false, 'a different email does not get Plus');
r = await j(await call('GET', '/api/me', { token: 'tokUnconfirmed' }));
assert.strictEqual(r.body.plus, false, 'an unconfirmed email does not claim Plus');

r = await j(await call('GET', '/api/me', { token: 'tokBuyer' }));
assert.strictEqual(r.body.plus, true, 'pay-first Plus is claimed by the confirmed email');

await signed({ type: 'customer.subscription.updated', data: { object: {
  id: 'sub_guest1', status: 'canceled', customer: 'cus_guest1', metadata: { site: 'bloom-and-bed', guest: '1' }
} } });
r = await j(await call('GET', '/api/me', { token: 'tokBuyer' }));
assert.strictEqual(r.body.plus, false, 'cancelling the guest subscription ends Plus on the claimed account');

r = await j(await call('GET', '/api/checkout-session?session_id=cs_test_guestpaid1'));
assert.strictEqual(r.status, 200);
assert.strictEqual(r.body.email, 'buyer@example.test');
assert.strictEqual((await call('GET', '/api/checkout-session?session_id=cs_test_notdone01')).status, 404, 'incomplete session not shown');
assert.strictEqual((await call('GET', '/api/checkout-session?session_id=cs_test_ccsession')).status, 404, 'other site session not shown');
assert.strictEqual((await call('GET', '/api/checkout-session?session_id=../x')).status, 404);

assert.strictEqual(lib.isGuestMeta({ site: 'bloom-and-bed', guest: '1' }), true);
assert.strictEqual(lib.isGuestMeta({ userId: 'x', site: 'bloom-and-bed', guest: '1' }), false);
assert.strictEqual(lib.normalizeEmail('  A@B.C '), 'a@b.c');

import fs from 'node:fs';
const js = fs.readFileSync(new URL('../js/account.js', import.meta.url), 'utf8');
assert.ok(!js.includes("if (!auth()) { askToSignIn(); return; }"), 'checkout no longer asks to sign in first');
const plus = fs.readFileSync(new URL('../plus.html', import.meta.url), 'utf8');
assert.ok(plus.includes('id="paidWelcome"'), 'success message on plus page');
assert.ok(!plus.includes('checkout continues after you confirm'), 'old sign-in-first note removed');

console.log('pay-first checkout tests passed');
