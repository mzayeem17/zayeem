import assert from 'node:assert/strict';
import { pricingScenario, checkCampaign } from '../src/lib/experiments.ts';

for (const [fill, revenue, change] of [[0,0,-100],[60,1440,-4],[62.5,1500,0],[75,1800,20],[100,2400,60]]) {
  assert.deepEqual(pricingScenario(fill), { revenue, change }, `fill ${fill}`);
}
assert.deepEqual(pricingScenario(-10), pricingScenario(0));
assert.deepEqual(pricingScenario(110), pricingScenario(100));
assert.deepEqual(pricingScenario(NaN), pricingScenario(0));
for (const date of ['2026-06-29','2026-07-01']) assert.equal(checkCampaign(date).matches, false);
assert.equal(checkCampaign('2026-06-30').matches, true);
console.log('Verified pricing break-even, boundaries, and campaign date comparisons.');
