#!/usr/bin/env node
// Validate a spec directory produced with this skill.
// usage: node scripts/validate.mjs <dir-with-orca.csv-and-matrix.csv>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ?? '.';
const read = (f) => {
  const p = path.join(dir, f);
  if (!fs.existsSync(p)) return null;
  const [head, ...rows] = fs.readFileSync(p, 'utf8').trim().split('\n');
  const cols = head.split(',').map((c) => c.trim());
  return rows.filter(Boolean).map((r) => {
    const cells = r.split(',');
    return Object.fromEntries(cols.map((c, i) => [c, (cells[i] ?? '').trim()]));
  });
};

const orca = read('orca.csv');
const matrix = read('object-action-matrix.csv');
const findings = [];
const add = (layer, rule, msg) => findings.push({ layer, rule, msg });

if (!orca) { console.error('missing orca.csv'); process.exit(2); }
const objects = orca.filter((r) => r.kind === 'object');
const attrs = orca.filter((r) => r.kind === 'attribute');
const rels = orca.filter((r) => r.kind === 'relationship');
const ctas = orca.filter((r) => r.kind === 'cta');

const ids = new Set(orca.map((r) => r.id).filter(Boolean));

for (const o of objects) {
  if (!o.purpose) add(1, 'A1', `object ${o.id || o.name} has no purpose`);
  else if (/[,;]| and /.test(o.purpose)) add(1, 'A1', `object ${o.id}: purpose looks compound ("${o.purpose}")`);
}
for (const r of rels) {
  if (!r.target) add(1, 'A3', `relationship ${r.id} has no target`);
  if (!r.cardinality) add(1, 'A3', `relationship ${r.id} has no cardinality`);
  if (r.cardinality === 'n:m' && !r.join) add(1, 'A3', `relationship ${r.id} is n:m; needs an explicit join object in the join column`);
}
for (const a of attrs) {
  if (!a.target || !ids.has(a.target)) add(1, 'A2', `attribute ${a.id} is not owned by a known object`);
}
for (const c of ctas) {
  if (!c.target || !ids.has(c.target)) add(1, 'A1', `CTA ${c.id} does not name a known object`);
  if (!c.transition) add(1, 'A5', `CTA ${c.id} has no state transition`);
  if (!c.precondition) add(1, 'A4', `CTA ${c.id} has no precondition`);
}

if (!matrix) add(0, 'A5', 'missing object-action-matrix.csv');
else {
  const verbCount = new Map();
  const targets = new Set();
  for (const row of matrix) {
    const obj = ids.has(row.object) ? row.object : null;
    if (!obj) add(1, 'A1', `matrix row targets unknown object "${row.object}"`);
    else targets.add(obj);
    if (!row.precondition) add(1, 'A4', `${row.verb} ${row.object} has no precondition`);
    if (!row.result_state) add(1, 'A5', `${row.verb} ${row.object} has no result state`);
    if (!row.signifier) add(3, 'F26', `${row.verb} ${row.object} has no signifier`);
    if (row.signifier && !['affordance', 'state', 'entry'].includes(row.signifier_kind))
      add(3, 'F26', `${row.verb} ${row.object}: signifier_kind must be affordance|state|entry`);
    if (!row.discovery_path) add(3, 'F26', `${row.verb} ${row.object} has no discovery path`);
    verbCount.set(row.object, (verbCount.get(row.object) ?? 0) + 1);
  }
  for (const o of objects) {
    const n = verbCount.get(o.id) ?? 0;
    if (n === 0) add(1, 'A5', `object ${o.id} has no verbs (furniture or missing lifecycle)`);
    if (n === 1 && !/single-verb/i.test(o.notes ?? ''))
      add(1, 'A5', `object ${o.id} has a single verb; consider a lifecycle or folding it`);
    if (n > 12) add(1, 'B10', `object ${o.id} has ${n} verbs; candidate for splitting`);
  }
  for (const o of objects) if (!targets.has(o.id)) add(1, 'A1', `object ${o.id} never appears as a matrix target`);
}

const byLayer = findings.reduce((m, f) => ((m[f.layer] = (m[f.layer] ?? 0) + 1), m), {});
console.log(`objects=${objects.length} attributes=${attrs.length} relationships=${rels.length} ctas=${ctas.length} findings=${findings.length}`);
for (const f of findings) console.log(`L${f.layer} ${f.rule}  ${f.msg}`);
if ((byLayer[1] ?? 0) >= 3) console.log('\nlayer-1 findings >= 3: fix grammar before touching layer 3');
process.exit(findings.length ? 1 : 0);
