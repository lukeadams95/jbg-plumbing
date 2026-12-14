/**
 * Push a website form lead into Housecall Pro (HCP Public API).
 *
 * Called from functions/api/submit.js via waitUntil, so it never delays or
 * blocks the Resend email or the visitor's success response. Every failure
 * is logged and swallowed.
 *
 * Env:
 *   HCP_API_KEY      (secret) Full-access key from HCP > My Apps > API Key Management.
 *                    Missing = HCP push is skipped entirely.
 *   HCP_LEAD_SOURCE  Optional. Must exactly match a lead source in HCP
 *                    (default "Website - bcsplumber.com"). If HCP rejects it,
 *                    the lead is retried without a lead source.
 *   HCP_ON_PREVIEW   Optional "1" to allow pushes from pages.dev previews
 *                    (testing only; live host always pushes).
 *
 * Flow: find an existing customer by email, then phone (GET /customers?q=);
 * otherwise create one with notifications off (POST /customers); then create
 * a lead for that customer (POST /leads) with the message, page, form and
 * preferred contact method in the notes. API key auth header is
 * "Authorization: Token <key>".
 */

const HCP_BASE = 'https://api.housecallpro.com';
const DEFAULT_SOURCE = 'Website - bcsplumber.com';
const TIMEOUT_MS = 8000;

const clean = (v, max = 4000) => String(v || '').trim().slice(0, max);

function digits10(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) return d.slice(1);
  return d.length === 10 ? d : '';
}

function splitName(data) {
  let first = clean(data.first, 100);
  let last = clean(data.last, 100);
  if (!first && !last) {
    const parts = clean(data.name, 200).split(/\s+/).filter(Boolean);
    first = parts.shift() || '';
    last = parts.join(' ');
  }
  return { first, last };
}

async function hcp(env, method, path, body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(HCP_BASE + path, {
      method,
      headers: {
        Authorization: 'Token ' + env.HCP_API_KEY,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    });
    const text = await res.text().catch(() => '');
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { /* non-JSON */ }
    return { ok: res.ok, status: res.status, json, text: text.slice(0, 500) };
  } finally {
    clearTimeout(timer);
  }
}

async function findCustomer(env, email, phone) {
  for (const q of [email, phone]) {
    if (!q) continue;
    const r = await hcp(env, 'GET', '/customers?page_size=5&q=' + encodeURIComponent(q));
    const list = (r.ok && r.json && Array.isArray(r.json.customers)) ? r.json.customers : [];
    const hit = list.find((c) =>
      (email && String(c.email || '').toLowerCase() === email.toLowerCase()) ||
      (phone && [c.mobile_number, c.home_number, c.work_number].some((n) => digits10(n) === phone)));
    if (hit && hit.id) return hit.id;
  }
  return null;
}

// Ad click ID and UTM from the landing URL (sent by the page, only when present). Strict charset so nothing odd reaches the note.
const ATTR_RE = /^[A-Za-z0-9._~+-]{1,200}$/;
const attrVal = (v) => { const s = clean(v, 200); return ATTR_RE.test(s) ? s : ''; };

function buildNotes(data, kind, formName, isLive) {
  const gclid = attrVal(data.gclid);
  const utm = [['source', data.utm_source], ['medium', data.utm_medium], ['campaign', data.utm_campaign]]
    .map(([k, v]) => [k, attrVal(v)]).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join(', ');
  const lines = [
    (isLive ? '' : '[TEST] ') + 'Website lead (' + formName + ') from bcsplumber.com',
    data.page && 'Page: ' + clean(data.page, 300),
    data.contact_method && 'Preferred contact: ' + clean(data.contact_method, 100),
    data.service && 'Service: ' + clean(data.service, 200),
    data.work_type && 'Work type: ' + clean(data.work_type, 200),
    (data.street || data.zip) && 'Address: ' + [clean(data.street, 300), clean(data.zip, 20)].filter(Boolean).join(', '),
    data.message && 'Message: ' + clean(data.message),
    data.details && 'Details: ' + clean(data.details),
    gclid && 'Ad click ID (gclid): ' + gclid,
    utm && 'UTM: ' + utm,
  ];
  return lines.filter(Boolean).join('\n').slice(0, 5000);
}

export async function pushLeadToHcp({ env, data, kind, formName, isLive }) {
  if (!env.HCP_API_KEY) return { skipped: 'no_key' };
  if (!isLive && env.HCP_ON_PREVIEW !== '1') return { skipped: 'preview' };
  try {
    const email = clean(data.email, 200);
    const phone = digits10(data.phone);
    const { first, last } = splitName(data);
    const source = clean(env.HCP_LEAD_SOURCE, 200) || DEFAULT_SOURCE;
    const notes = buildNotes(data, kind, formName, isLive);

    let customerId = await findCustomer(env, email, phone);
    if (!customerId) {
      const customer = { notifications_enabled: false };
      if (first) customer.first_name = (isLive ? '' : 'TEST ') + first;
      else if (!isLive) customer.first_name = 'TEST';
      if (last) customer.last_name = last;
      if (email) customer.email = email;
      if (phone) customer.mobile_number = phone;
      let r = await hcp(env, 'POST', '/customers', { ...customer, lead_source: source });
      if (!r.ok && r.status >= 400 && r.status < 500) r = await hcp(env, 'POST', '/customers', customer);
      if (!r.ok || !r.json || !r.json.id) {
        console.error('HCP customer create failed', r.status, r.text);
        return { ok: false, step: 'customer', status: r.status };
      }
      customerId = r.json.id;
    }

    // notes/note: HCP docs and client libraries disagree on the key; send both.
    const lead = { customer_id: customerId, notes, note: notes };
    let r = await hcp(env, 'POST', '/leads', { ...lead, lead_source: source });
    if (!r.ok && r.status >= 400 && r.status < 500) {
      console.error('HCP lead create retry without lead_source', r.status, r.text);
      r = await hcp(env, 'POST', '/leads', lead);
    }
    if (!r.ok) {
      console.error('HCP lead create failed', r.status, r.text);
      return { ok: false, step: 'lead', status: r.status, customerId };
    }
    console.log('HCP lead created', r.json && r.json.id, 'customer', customerId);
    return { ok: true, leadId: r.json && r.json.id, customerId };
  } catch (err) {
    console.error('HCP push error', String(err && err.message || err));
    return { ok: false, step: 'exception' };
  }
}
