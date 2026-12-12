/* =========================================================
   GROVE — Store settings
   Change these values to match your own store.
   ========================================================= */

export const STORE_CONFIG = {
  // Currency formatting used across product cards, filters, cart and checkout.
  locale: "en-US",
  currency: "USD",

  // Example tax and delivery settings. Replace with your business rules.
  taxRate: 0.075,
  freeShippingThreshold: 100,
  flatShippingRate: 8,

  // Demonstration discount codes. Edit or remove before launch.
  promoCodes: {
    GROVE10: { type: "percent", value: 10 },
    WELCOME15: { type: "percent", value: 15 },
    FREESHIP: { type: "shipping", value: 0 },
  },
};

export function formatCurrency(amount) {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: "currency",
    currency: STORE_CONFIG.currency,
  }).format(amount);
}
