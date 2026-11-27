// Stress: step the load up to find where latency degrades. Run manually, not in CI.
// Kept small on purpose: the target is a shared public demo.
import { userJourney } from '../lib/flows.js';
import { makeSummary } from '../lib/summary.js';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '30s', target: 10 },
    { duration: '30s', target: 15 },
    { duration: '30s', target: 20 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<3000'],
  },
};

export default userJourney;
export const handleSummary = makeSummary('stress');
