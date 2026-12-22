/** Shared production HTTP policy for Nitro routeRules and local verification. */

export const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "content-security-policy":
    "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://mc.yandex.ru https://mc.yandex.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://mc.yandex.ru https://mc.yandex.com; font-src 'self'; connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com https://mc.yandex.ru https://mc.yandex.com; media-src 'self'; worker-src 'self'; manifest-src 'self'",
} as const;

export const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
export const STATIC_CACHE =
  "public, max-age=86400, stale-while-revalidate=604800";

export const LEGACY_REDIRECTS = {
  "/demo/lumi": "/portfolio",
  "/demo/lumi/": "/portfolio",
  "/zayavka": "/#zayavka",
  "/zayavka/": "/#zayavka",
  "/policy": "/privacy",
  "/policy/": "/privacy",
  "/offer": "/terms",
  "/offer/": "/terms",
} as const;
