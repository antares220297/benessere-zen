/**
 * PostHog checkout — Custom Web Pixel per Shopify Admin → Impostazioni → Eventi clienti.
 * Incollare questo file al go-live. Permesso richiesto: Analisi.
 * Non tocca GA4 né Meta Pixel. Nessun identify e nessuna PII (email, telefono, nome, indirizzo).
 *
 * Eventi: checkout_started, checkout_completed.
 * distinct_id: cookie PostHog del tema, se il consenso analytics ha scritto
 * ph_phc_kPbymUi9T7ubxGTDFHK9ANSoyB529mJ9hAxvrs2fYXdM_posthog.
 */
(function () {
  var POSTHOG_KEY = 'phc_kPbymUi9T7ubxGTDFHK9ANSoyB529mJ9hAxvrs2fYXdM';
  var POSTHOG_HOST = 'https://eu.i.posthog.com';
  var POSTHOG_COOKIE = 'ph_phc_kPbymUi9T7ubxGTDFHK9ANSoyB529mJ9hAxvrs2fYXdM_posthog';

  function itemsCount(checkout) {
    var lines = (checkout && checkout.lineItems) || [];
    var count = 0;
    for (var i = 0; i < lines.length; i++) count += Number(lines[i].quantity) || 0;
    return count || lines.length;
  }

  function moneyAmount(checkout) {
    if (!checkout) return 0;
    if (checkout.totalPrice && checkout.totalPrice.amount != null) return Number(checkout.totalPrice.amount) || 0;
    if (checkout.totalPrice != null) return Number(checkout.totalPrice) || 0;
    return 0;
  }

  function currencyCode(checkout) {
    if (checkout && checkout.currencyCode) return checkout.currencyCode;
    if (checkout && checkout.totalPrice && checkout.totalPrice.currencyCode) return checkout.totalPrice.currencyCode;
    return 'EUR';
  }

  function parseDistinctId(raw) {
    if (!raw) return '';
    var value = String(raw);
    try {
      value = decodeURIComponent(value);
    } catch (err) {}
    try {
      var parsed = JSON.parse(value);
      if (parsed && parsed.distinct_id) return String(parsed.distinct_id);
    } catch (err) {}
    return '';
  }

  function readDistinctId() {
    if (!browser || !browser.cookie || typeof browser.cookie.get !== 'function') {
      return Promise.resolve('');
    }
    return browser.cookie.get(POSTHOG_COOKIE).then(parseDistinctId).catch(function () {
      return '';
    });
  }

  function capture(eventName, properties, fallbackId) {
    return readDistinctId().then(function (distinctId) {
      var payload = {
        api_key: POSTHOG_KEY,
        event: eventName,
        distinct_id: distinctId || fallbackId || crypto.randomUUID(),
        properties: properties
      };
      return fetch(POSTHOG_HOST + '/i/v0/e/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      });
    }).catch(function () {});
  }

  analytics.subscribe('checkout_started', function (event) {
    var checkout = event && event.data && event.data.checkout;
    capture('checkout_started', {
      value: moneyAmount(checkout),
      currency: currencyCode(checkout),
      items_count: itemsCount(checkout),
      $process_person_profile: false,
      $lib: 'shopify-web-pixel'
    }, event && event.clientId);
  });

  analytics.subscribe('checkout_completed', function (event) {
    var checkout = event && event.data && event.data.checkout;
    capture('checkout_completed', {
      order_value: moneyAmount(checkout),
      currency: currencyCode(checkout),
      items_count: itemsCount(checkout),
      $process_person_profile: false,
      $lib: 'shopify-web-pixel'
    }, event && event.clientId);
  });
})();
