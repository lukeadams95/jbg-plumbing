// Lead tracking helpers. GA4 loads in Layout.astro (live domain only); these are no-ops elsewhere.
type Gtag = (...args: unknown[]) => void;
const g = () => (window as unknown as { gtag?: Gtag }).gtag;
const ads = () => (window as unknown as { JBG_ADS?: { id: string; leadLabel: string; start?: () => void } }).JBG_ADS;

/** Site-form Ads lead conversion. Called from forms.ts only after /api/submit succeeds. Beacon so navigation to /thank-you/ cannot cancel the hit. */
export function adsLeadConversion(): void {
  const gtag = g(); const a = ads();
  if (typeof gtag !== 'function' || !a || !a.leadLabel) return;
  if (a.start) a.start(); // make sure the Ads tag is configured before the conversion event
  gtag('event', 'conversion', { send_to: a.id + '/' + a.leadLabel, transport_type: 'beacon' });
}

/** Shared with BookingConfirmed.astro: booking_complete fired in the last 15 minutes in this tab. */
export const BOOKING_FLAG = 'jbg_bc';

/**
 * A Housecall Pro booking finished inside the embedded iframe (HCP posts hcp:redirect to this page right before the
 * confirmation redirect). booking_complete is the ONLY booking signal (no form_lead, no lead conversion): fire it here, in
 * this page, before the redirect, so the session keeps its original source. The redirect runs after GA confirms the beacon
 * (event_callback) or after 600 ms, whichever is first, so it can't cancel the hit.
 */
export function trackHcpBookingComplete(done: () => void): void {
  const gtag = g();
  if (typeof gtag !== 'function') { done(); return; }
  let called = false;
  const go = () => { if (!called) { called = true; done(); } };
  try { sessionStorage.setItem(BOOKING_FLAG, String(Date.now())); } catch { /* private mode */ }
  gtag('event', 'booking_complete', { method: 'housecallpro', page_path: location.pathname, transport_type: 'beacon', event_callback: go });
  setTimeout(go, 600);
}
