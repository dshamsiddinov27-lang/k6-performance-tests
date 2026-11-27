// Smoke: 1 user for 30 s. Proves the script and the system work before any load.
import { userJourney } from '../lib/flows.js';
import { THRESHOLDS } from '../lib/config.js';
import { makeSummary } from '../lib/summary.js';

export const options = {
  vus: 1,
  duration: '30s',
  thresholds: THRESHOLDS,
};

export default userJourney;
export const handleSummary = makeSummary('smoke');
