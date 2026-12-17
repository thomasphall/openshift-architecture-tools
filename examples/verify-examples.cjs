// Recomputes the worked examples in examples/ and checks the documented results.
// Run from the repository root: node examples/verify-examples.cjs
const assert = require('node:assert/strict');
const plans = require('../assets/js/planners.js');
const { calculateCapacity } = require('../assets/js/vm-capacity.js');
const p = (k, ...a) => plans[k].run(...a);
const cap = (o) => calculateCapacity(o);

// Scenario A
assert.equal(p('sizing', 750, 1500, 2, 56, 448, 25, 1)['Minimum workers'], '10');
assert.equal(p('sizing', 750, 1500, 4, 56, 448, 25, 1)['Minimum workers'], '6');
const a = cap({ nodes: 10, growth: 10, maintenance: 1, failures: 1, cpuBudget: 56, memoryBudget: 448, cpuLoad: 375, memoryLoad: 1500, cpuExtra: 0, memoryExtra: 0 });
assert.equal(a.state, 'fits'); assert.equal(a.minimumNodes, 10); assert.ok(Math.abs(a.cpuRemaining - 35.5) < 1e-9);
assert.equal(p('wave', 40, 6, 20, 60, 15, 240, 30)['VMs within window'], '40 of 40');
assert.equal(p('wave', 40, 8, 20, 60, 15, 240, 30)['Full wave with reserve'], '133.45 min');
assert.equal(p('wave', 40, 6, 20, 60, 15, 120, 15)['VMs within window'], '30 of 40');
assert.equal(p('bandwidth', 4, 16, 20, 10, 80, 25)['Required link'], '1.99 Gbps');
assert.equal(p('upgrade', 10, 2, 20, 60, 20, 30, 240)['Time remaining'], '30 min');

// Scenario B
assert.equal(p('sizing', 3200, 9600, 2, 56, 896, 20, 2)['Minimum workers'], '37');
assert.equal(p('sizing', 3200, 9600, 3, 56, 896, 20, 2)['Minimum workers'], '25');
for (const [nodes, remaining] of [[26, 47], [28, 159]]) {
  const b = cap({ nodes, growth: 15, maintenance: 1, failures: 1, cpuBudget: 56, memoryBudget: 896, cpuLoad: 1100, memoryLoad: 9600, cpuExtra: 32, memoryExtra: 256 });
  assert.equal(b.state, 'fits'); assert.equal(b.minimumNodes, 26); assert.equal(b.cpuRemaining, remaining);
}
assert.equal(p('wave', 100, 12, 40, 80, 20, 360, 45)['Full wave with reserve'], '301.8 min');
assert.equal(p('wave', 150, 15, 40, 80, 20, 360, 45)['Full wave with reserve'], '330.34 min');
assert.equal(p('bandwidth', 8, 32, 50, 15, 80, 25)['Required link'], '7.25 Gbps');
assert.equal(p('bandwidth', 8, 32, 50, 15, 80, 100)['At current speed'], '0.48 min');
assert.equal(p('upgrade', 26, 3, 25, 75, 30, 45, 480)['Time remaining'], '105 min');
assert.equal(p('upgrade', 26, 4, 25, 75, 30, 45, 480)['Time remaining'], '155 min');

// Scenario C
assert.equal(p('gpu', 8, 38, 80, 1, 1, 8, 1)['Hosts including spares'], '2');
assert.equal(p('gpu', 16, 70, 80, 2, 1, 8, 1)['Hosts including spares'], '5');
assert.equal(p('gpu', 4, 150, 80, 2, 1, 8, 1)['Active GPUs needed'], '8');
assert.equal(p('gpu', 8, 38, 80, 1, 2, 8, 1)['Active GPUs needed'], '4');
assert.equal(p('inference', 20000, 1500, 350, 2, 8, 30)['Period cost'], '$3,480.00');
assert.equal(p('inference', 20000, 1500, 350, 0.5, 1.5, 30)['Period cost'], '$765.00');
assert.equal(p('upgrade', 6, 1, 30, 60, 20, 30, 240)['Window shortfall'], '50 min');

console.log('Worked example scenarios A, B and C match the calculator outputs.');
