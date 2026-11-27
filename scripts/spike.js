// Spike: sudden burst of users, then back to idle. Checks recovery. Run manually.
import { userJourney } from '../lib/flows.js';
import { makeSummary } from '../lib/summary.js';

export const options = {
  stages: [
    { duration: '10s', target: 2 },
    { duration: '10s', target: 20 }, // spike
    { duration: '30s', target: 20 },
    { duration: '10s', target: 2 },  // recovery
    { duration: '20s', target: 2 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
  },
};

export default userJourney;
export const handleSummary = makeSummary('spike');
