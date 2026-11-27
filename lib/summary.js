import { textSummary } from 'https://jslib.k6.io/k6-summary/0.1.0/index.js';

/** Writes a console summary plus a JSON file per test type into results/. */
export function makeSummary(name) {
  return (data) => ({
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
    [`results/${name}-summary.json`]: JSON.stringify(data, null, 2),
  });
}
