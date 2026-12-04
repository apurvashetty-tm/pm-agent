// QA-CHECKLIST.md covers every Must / Looks row of each CHANGES.md version that has a scripts/kit-changes/qa-<version>.json
// (2026-12-04 onwards: this kit and 2026-12-02, newest first), with real states and links to real viewer tabs.
//   node --test tests/codex/kit-release/qa-checklist.test.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const K = path.join(root, 'handoff');
const read = (f) => readFileSync(path.join(K, f), 'utf8');

test('QA: every Must / Looks row of the CHANGES.md versions with QA has a check, with existing states; No work rows listed', () => {
  const kit = JSON.parse(read('kit.json'));
  const versions = [...read('CHANGES.md').matchAll(/^## (\d{4}-\d{2}-\d{2})$/gm)].map((m) => m[1]).filter((v) => existsSync(path.join(root, `scripts/kit-changes/qa-${v}.json`)));
  assert.equal(versions[0], kit.version, 'newest section has QA');
  const section = read('CHANGES.md').split(/^## /m).filter((x) => versions.some((v) => x.startsWith(`${v}\n`))).join('\n');
  const rows = [...section.matchAll(/^\| ([A-Z]\d+) \| .+ \| (Must|Looks|No work) \|$/gm)].map((m) => ({ id: m[1], kind: m[2] }));
  const qa = read('QA-CHECKLIST.md');
  const checked = new Set([...qa.matchAll(/^\| ([A-Z]\d+)[a-z]? \|/gm)].map((m) => m[1]));
  const w = {}; new Function('window', readFileSync(path.join(root, 'app/state-map.js'), 'utf8'))(w);
  const states = new Set(w.TM_STATE_MAP.pictures.map((p) => p.id));
  for (const r of rows.filter((x) => x.kind !== 'No work')) assert.ok(checked.has(r.id), `QA check for ${r.id}`);
  for (const r of rows.filter((x) => x.kind === 'No work')) assert.ok(!checked.has(r.id), `${r.id} is No work`);
  const skipped = qa.match(/^\*\*Not tested here[^\n]*\*\* (.+)\.$/m);
  assert.ok(skipped, 'No work line');
  assert.deepEqual(skipped[1].split(', '), rows.filter((x) => x.kind === 'No work').map((x) => x.id));
  const kitData = {}; new Function('window', read('viewer/data.js'))(kitData);
  for (const m of qa.matchAll(/\]\(viewer\/index\.html#screens\/([\w-]+)\/([\w-]+)\)/g)) {
    assert.ok(states.has(m[2]), `state ${m[2]}`);
    assert.ok(kitData.KIT.screens.find((t) => t.tab === m[1])?.states.some((x) => x.id === m[2]), `viewer tab ${m[1]} holds ${m[2]}`);
  }
  for (const line of qa.split('\n').filter((l) => /^\| [A-Z]\d+[a-z]? \|/.test(l))) {
    const cells = line.split(' | ');
    assert.equal(cells.length, 7, `seven columns: ${line.slice(0, 40)}`);
    assert.ok(/☐ \|$/.test(line), `Pass box: ${line.slice(0, 40)}`);
    assert.match(line, /viewer\/index\.html#screens\//, `See it link: ${line.slice(0, 40)}`);
  }
  assert.match(read('CHANGES.md').split(/^## /m)[0], /QA-CHECKLIST\.md/, 'announced at the top of CHANGES.md');
  if (kit.previous === '2026-11-10') assert.ok(JSON.parse(read('changes.json')).paths.added.includes('QA-CHECKLIST.md'), 'listed in changes.json paths.added');
});
