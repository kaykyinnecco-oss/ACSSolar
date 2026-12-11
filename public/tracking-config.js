/**
 * Providers remain unconfigured and emit no requests. A future adapter must load
 * only after a consent manager approves the chosen purpose.
 */
export const tracking = Object.freeze({
  enabled: false,
  providers: Object.freeze({ metaPixel: null, ga4: null, tagManager: null, googleAds: null }),
  consentGranted: () => false,
  adapters: Object.freeze([]),
});

const events = new Set([
  'page_view', 'whatsapp_click', 'phone_click', 'form_start', 'form_validated',
  'form_forwarded', 'simulator_interaction',
]);

export function record(event) {
  if (!tracking.enabled || !events.has(event) || !tracking.consentGranted()) return;
  for (const adapter of tracking.adapters) adapter(event);
}
