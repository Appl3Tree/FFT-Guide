import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const errors = [];
function check(cond, msg) {
  if (!cond) errors.push(msg);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fft-audit-missables-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughMeta.ts';
        export * from './src/data/progressIds.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    outfile,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });

  const d = await import(pathToFileURL(outfile).href);
  const steps = [...d.WALKTHROUGH_STEPS_META].sort((a, b) => a.order - b.order);

  const pickupOrder = new Map();
  for (const step of steps) {
    for (const p of step.pickups) {
      if (!pickupOrder.has(p.id)) pickupOrder.set(p.id, step.order);
    }
  }

  const gates = steps.filter((s) => s.gate).map((s) => ({ stepOrder: s.order, gate: s.gate }));
  check(gates.length >= 6, `Expected >=6 PreCutoffGates, got ${gates.length}`);

  const guarded = new Set();
  for (const { stepOrder, gate } of gates) {
    check(gate.requiredCheckIds.length > 0, `Gate '${gate.id}' has empty requiredCheckIds`);
    for (const reqId of gate.requiredCheckIds) {
      check(d.PROGRESS_ID_SET.has(reqId), `Gate '${gate.id}' references unknown ID '${reqId}'`);
      guarded.add(reqId);
      if (pickupOrder.has(reqId)) {
        check(
          pickupOrder.get(reqId) <= stepOrder,
          `Pre-trigger paradox: Gate '${gate.id}' (Stop ${stepOrder}) requires '${reqId}' from Stop ${pickupOrder.get(reqId)}`,
        );
      }
      const allChecked = Object.fromEntries(d.ALL_PROGRESS_IDS.map((id) => [id, true]));
      allChecked[reqId] = false;
      const evalRes = d.evaluateGate(gate, '100%', allChecked);
      check(!evalRes.isSafe && evalRes.remainingIds.includes(reqId), `Gate Release Invariant broken on '${gate.id}' for '${reqId}'`);
    }
  }

  for (const step of steps) {
    for (const p of step.pickups) {
      if (p.recovery === 'permanent-missable') {
        check(guarded.has(p.id), `Permanent-missable pickup '${p.id}' (${step.id}) is not guarded by any PreCutoffGate!`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[audit:missables] FAIL (${errors.length} issues):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`[audit:missables] PASS — ${gates.length} PreCutoffGates verified (0 pre-trigger paradoxes, True 100% Gate Release Invariant enforced, all permanent-missable pickups guarded).`);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
