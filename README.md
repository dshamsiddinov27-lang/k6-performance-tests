# QuickPizza — Performance Testing with k6

[![k6 Performance Tests](https://github.com/dshamsiddinov27-lang/k6-performance-tests/actions/workflows/k6.yml/badge.svg)](https://github.com/dshamsiddinov27-lang/k6-performance-tests/actions/workflows/k6.yml)
![k6](https://img.shields.io/badge/k6-load%20testing-7D64FF?logo=k6&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

Load and performance tests for [QuickPizza](https://quickpizza.grafana.com), the demo app Grafana provides for k6 practice.
The scripts simulate a real user session (open site → read quotes → request a pizza recommendation) and
fail the run automatically when response-time or error-rate thresholds are crossed.

## Test types

| Script | Profile | Purpose | Runs in CI |
|---|---|---|---|
| `scripts/smoke.js` | 1 VU · 30 s | script works, system is up | every push / PR |
| `scripts/load.js` | ramp to 10 VUs · 1 m 45 s | behaviour under normal expected load | weekly + manual |
| `scripts/stress.js` | steps 5 → 10 → 15 → 20 VUs | where latency starts to degrade | manual only |
| `scripts/spike.js` | 2 → 20 VUs in 10 s, then back | recovery after a sudden burst | manual only |

Loads are deliberately small: the target is a shared public demo.

## Pass/fail criteria (thresholds)

| Metric | Threshold |
|---|---|
| Error rate `http_req_failed` | < 1% |
| Response time `http_req_duration` | p95 < 1000 ms, p99 < 2000 ms |
| Pizza recommendation endpoint | p95 < 1500 ms |
| Functional checks | > 99% pass |

## Results: load test (10 VUs, 2026-11-27)

| Metric | Value |
|---|---|
| Requests | 519 (4.8 req/s) |
| User journeys completed | 173 |
| Error rate | **0.00%** ✅ |
| Response time avg / median | 286 ms / 252 ms |
| Response time p90 / p95 | 345 ms / **381 ms** ✅ |
| `POST /api/pizza` p95 | **393 ms** ✅ |
| Max response time | 1.58 s |
| Checks passed | 1210 / 1211 (99.9%) ✅ |

**Verdict:** under 10 concurrent users the API stays well within limits (p95 is 2.6× below the 1 s budget, zero errors).
Two latency spikes (~0.9–1 s p95 in a 10 s window) appeared during the steady phase and recovered on their own.

### Functional finding from the load run

The check *"pizza respects the calorie limit"* failed **1 of 173** times. Reproduced separately: **1 of 80** recommendations
exceeded the requested `maxCaloriesPerSlice: 1000`. Example: *"A Hard Quattro Formaggi"*, Stuffed dough + 6 ingredients = **1050 kcal**.
So under load the recommender occasionally ignores the constraint (~1%). Performance runs with real checks catch functional bugs too.

![k6 dashboard](docs/load-dashboard.png)

## Project structure

```
.
├── scripts/            # one file per test type (options + thresholds)
├── lib/
│   ├── config.js       # base URL, headers, shared thresholds
│   ├── flows.js        # user journey with groups, checks, think time
│   └── summary.js      # console + JSON summary (handleSummary)
├── results/            # JSON summaries and HTML dashboards (git-ignored)
└── .github/workflows/  # CI: smoke on push, load weekly, reports as artifacts
```

## Run locally

```bash
brew install k6                      # or see https://grafana.com/docs/k6/latest/set-up/install-k6/

k6 run scripts/smoke.js
k6 run scripts/load.js

# with the HTML dashboard report
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=results/load-report.html k6 run scripts/load.js

# against another environment
k6 run -e BASE_URL=https://staging.example.com scripts/smoke.js
```

---

Author: **Dilshod Shamsiddinov**, QA Lead · [LinkedIn](https://www.linkedin.com/in/dilshod-shamsiddinov-aaa202280/)
