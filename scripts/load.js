// Load: normal expected traffic. Ramp to 10 users, hold, ramp down.
import { userJourney } from '../lib/flows.js';
import { THRESHOLDS } from '../lib/config.js';
import { makeSummary } from '../lib/summary.js';

export const options = {
  stages: [
    { duration: '30s', target: 10 }, // ramp up
    { duration: '1m', target: 10 },  // steady state
    { duration: '15s', target: 0 },  // ramp down
  ],
  thresholds: THRESHOLDS,
};

export default userJourney;
export const handleSummary = makeSummary('load');
