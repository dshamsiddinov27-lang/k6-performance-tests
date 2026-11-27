export const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

// QuickPizza accepts any 16-char token for anonymous users (documented demo behaviour).
export const HEADERS = {
  'Content-Type': 'application/json',
  Authorization: 'token abcdef0123456789',
};

/** Shared pass/fail criteria. A run fails CI if any threshold is crossed. */
export const THRESHOLDS = {
  http_req_failed: ['rate<0.01'],                 // < 1% errors
  http_req_duration: ['p(95)<1000', 'p(99)<2000'], // ms
  checks: ['rate>0.99'],
  'http_req_duration{name:recommend_pizza}': ['p(95)<1500'],
};
