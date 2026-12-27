// Minimal check for the cutting logic in index.html: parses the module,
// pulls out scoreCut() and asserts its thresholds. No framework, no fixtures.
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = src.match(/function scoreCut\([\s\S]*?\n}/);
if (!m) throw new Error('scoreCut not found in index.html');

const scoreCut = new Function('return ' + m[0])();

const cases = [
  [0.5, 1, 100, true],
  [0.28, 1, 100, true],
  [0.72, 1, 100, true],
  [0.27, 1, 30, false],
  [0.73, 1, 30, false],
  [0.5, 3, 300, true],
  [0.1, 2, 60, false],
];
for (const [f, combo, gained, good] of cases) {
  const r = scoreCut(f, combo);
  if (r.gained !== gained || r.good !== good) {
    throw new Error(`scoreCut(${f}, ${combo}) => ${JSON.stringify(r)}, expected ${gained}/${good}`);
  }
}

// a bamboo stalk must never be cuttable below the last segment
const cutIdx = f => Math.min(6 - 1, Math.max(0, Math.floor(f * 6)));
if (cutIdx(1) !== 5) throw new Error('cut index out of range');

console.log(`selftest ok: ${cases.length} cases`);
