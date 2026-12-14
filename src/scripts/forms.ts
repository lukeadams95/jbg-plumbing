import { backupLead } from './leadBackup';
import { adsLeadConversion } from './track';
// Form submission: every form posts multipart/form-data to the Cloudflare
// Pages Function at /api/submit (functions/api/submit.js), which emails the
// lead through Resend. PUBLIC_FORM_ENDPOINT can override the endpoint.
export const FORM_ENDPOINT: string = import.meta.env.PUBLIC_FORM_ENDPOINT || '/api/submit';

// Ad attribution: remember the ad click ID (gclid) and UTM source/medium/campaign from the landing URL in a
// first-party cookie (90 days), so a lead that submits on a later page still carries them. Only values that are
// present are sent; they go into the Housecall Pro note (functions/_lib/hcp.js). Falls back to the Google Ads
// _gcl_aw cookie for the gclid.
const ATTR_COOKIE = 'jbg_attr';
const ATTR_KEYS = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign'] as const;
const ATTR_DAYS = 90;
const ATTR_VALUE_RE = /^[A-Za-z0-9._~+\-]{1,200}$/;
function readCookie(name: string): string {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? m[1] : '';
}
function loadAttribution(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    new URLSearchParams(decodeURIComponent(readCookie(ATTR_COOKIE))).forEach((v, k) => {
      if ((ATTR_KEYS as readonly string[]).includes(k) && ATTR_VALUE_RE.test(v)) out[k] = v;
    });
  } catch { /* ignore */ }
  return out;
}
function captureAttribution(): Record<string, string> {
  const cur = loadAttribution();
  try {
    const q = new URLSearchParams(location.search);
    let changed = false;
    for (const k of ATTR_KEYS) {
      const v = (q.get(k) || '').trim();
      if (v && ATTR_VALUE_RE.test(v) && cur[k] !== v) { cur[k] = v; changed = true; }
    }
    if (!cur.gclid) {
      const g = decodeURIComponent(readCookie('_gcl_aw')).split('.').slice(2).join('.');
      if (g && ATTR_VALUE_RE.test(g)) { cur.gclid = g; changed = true; }
    }
    if (changed) {
      const days = cur.gclid ? ATTR_DAYS : 30;
      document.cookie = ATTR_COOKIE + '=' + encodeURIComponent(new URLSearchParams(cur).toString()) +
        '; max-age=' + days * 86400 + '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    }
  } catch { /* never block the page */ }
  return cur;
}
captureAttribution();

// Honeypot + fill-time spam checks (see functions/api/submit.js).
const STARTED = Date.now();
document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
  const trap = document.createElement('div');
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden';
  trap.innerHTML = '<label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
  form.appendChild(trap);
});

// Cloudflare Turnstile (invisible): appearance "interaction-only", so a normal visitor never sees it.
// The widget is created lazily on the first touch of a form, so the page load stays untouched.
// The token is verified server-side in functions/api/submit.js (fails closed).
const TURNSTILE_SITEKEY = '0x4AAAAAAF6DS43BAjsS0w0q';
const TURNSTILE_ACTION = 'quote';
const TURNSTILE_WAIT_MS = 30000;
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
};
type TsState = { id: string; token: string; failed: boolean; box: HTMLElement | null; waiters: Array<(ok: boolean) => void> };
const tsStates = new WeakMap<HTMLFormElement, TsState>();
const tsApi = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;
let tsScript: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (tsApi()) return Promise.resolve();
  if (!tsScript) {
    tsScript = new Promise<void>((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { tsScript = null; reject(new Error('turnstile script failed')); };
      document.head.appendChild(s);
    });
  }
  return tsScript;
}
function settle(st: TsState, ok: boolean) {
  const list = st.waiters.splice(0);
  list.forEach((fn) => fn(ok));
}
async function ensureTurnstile(form: HTMLFormElement): Promise<TsState> {
  const known = tsStates.get(form);
  if (known) return known;
  const st: TsState = { id: '', token: '', failed: false, box: null, waiters: [] };
  tsStates.set(form, st);
  try {
    await loadTurnstile();
    const box = document.createElement('div');
    box.setAttribute('data-turnstile', '');
    box.style.cssText = 'grid-column:1/-1;width:100%';
    form.appendChild(box);
    st.box = box;
    const api = tsApi();
    if (!api) throw new Error('turnstile missing');
    st.id = api.render(box, {
      sitekey: TURNSTILE_SITEKEY,
      action: TURNSTILE_ACTION,
      appearance: 'interaction-only',
      'refresh-expired': 'auto',
      callback: (t: string) => { st.token = t; st.failed = false; settle(st, true); },
      'expired-callback': () => { st.token = ''; },
      'error-callback': () => { st.failed = true; settle(st, false); },
      'timeout-callback': () => { st.token = ''; },
    });
  } catch {
    st.failed = true;
    settle(st, false);
  }
  return st;
}
// Start the background check as soon as a visitor touches a form (focus, tap or key press).
const warm = (e: Event) => {
  const form = (e.target as Element | null)?.closest?.('form[data-form]') as HTMLFormElement | null;
  if (form) void ensureTurnstile(form);
};
document.addEventListener('focusin', warm);
document.addEventListener('pointerdown', warm);
document.addEventListener('keydown', warm);

async function turnstileToken(form: HTMLFormElement): Promise<string> {
  const st = await ensureTurnstile(form);
  if (!st.token) {
    if (st.failed && tsApi() && st.id) { st.failed = false; tsApi()!.reset(st.id); }
    const ok = await new Promise<boolean>((resolve) => {
      const timer = setTimeout(() => resolve(false), TURNSTILE_WAIT_MS);
      // If the check needs a tap, bring the widget into view so the visitor can see it.
      const nudge = setTimeout(() => { try { st.box?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch { /* ignore */ } }, 3000);
      st.waiters.push((v) => { clearTimeout(timer); clearTimeout(nudge); resolve(v); });
      if (st.failed) resolve(false);
    });
    if (!ok || !st.token) throw new Error('turnstile token unavailable');
  }
  const t = st.token;
  st.token = ''; // single use
  return t;
}
function resetTurnstile(form: HTMLFormElement | null) {
  const st = form ? tsStates.get(form) : undefined;
  if (st && st.id && tsApi()) { st.token = ''; try { tsApi()!.reset(st.id); } catch { /* ignore */ } }
}

export async function submitForm(kind: string, data: FormData, formEl?: HTMLFormElement | null): Promise<void> {
  const form = formEl || document.querySelector<HTMLFormElement>('form[data-form="' + kind + '"]');
  data.set('form', kind); // "quote" | "contact" | "cta"
  data.set('page', location.pathname);
  data.set('_t', String(STARTED));
  data.delete('files'); // attachments are not emailed
  for (const [k, v] of Object.entries(captureAttribution())) data.set(k, v); // gclid and UTM, only when present
  // Independent lead backup copy (fire-and-forget), before the /api/submit path. Honeypot-filled (bot) posts skipped.
  try {
    const bk: Record<string, string> = {};
    data.forEach((v, k) => { if (typeof v === 'string' && k !== 'cf-turnstile-response') bk[k] = v; });
    if (!bk.website) backupLead(kind, bk);
  } catch {
    // never block the normal submit
  }
  if (!form) throw new Error('form not found');
  try {
    data.set('cf-turnstile-response', await turnstileToken(form));
  } catch (err) {
    resetTurnstile(form);
    throw err;
  }
  let res: Response;
  try {
    res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
  } catch (err) {
    resetTurnstile(form);
    throw err;
  }
  resetTurnstile(form); // the token is single use
  if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('event', 'generate_lead', { method: 'contact_form', form_id: kind, page_path: location.pathname, transport_type: 'beacon' });
  }
  adsLeadConversion();
}
