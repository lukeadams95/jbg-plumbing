// Lead tracking helpers. GA4 loads in Layout.astro (live domain only); these are no-ops elsewhere.
type Gtag = (...args: unknown[]) => void;
const g = () => (window as unknown as { gtag?: Gtag }).gtag;
const ads = () => (window as unknown as { JBG_ADS?: { id: string; leadLabel: string } }).JBG_ADS;

/** Ads website-lead conversion. Only sent once the Ads tag has a lead label (src/data/ads.ts LEAD_LABEL). */
export function adsLeadConversion(): void {
  const gtag = g(); const a = ads();
  if (typeof gtag !== 'function' || !a || !a.leadLabel) return;
  gtag('event', 'conversion', { send_to: a.id + '/' + a.leadLabel });
}

/** A Housecall Pro booking finished inside the embedded iframe (HCP posts hcp:redirect to this page). */
export function trackHcpBookingComplete(done: () => void): void {
  const gtag = g();
  if (typeof gtag !== 'function') { done(); return; }
  let called = false;
  const go = () => { if (!called) { called = true; done(); } };
  gtag('event', 'form_lead', { method: 'housecallpro_booking', page_path: location.pathname, transport_type: 'beacon', event_callback: go });
  adsLeadConversion();
  setTimeout(go, 600);
}
