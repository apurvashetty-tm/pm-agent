import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = file => readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const foundation = 'handoff/foundation';
const design = '../../design-system';
const designLayers = ['atom', 'molecule', 'template'];
const layers = [...designLayers, 'app', 'not-built'];
const v1 = () => json('scripts/kit-changes/v1.json');
const components = () => new Map(readdirSync(path.join(root, 'handoff/components'))
  .filter(file => file.endsWith('.json'))
  .map(file => [path.basename(file, '.json'), json(`handoff/components/${file}`)]));
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

function appTeamLayers() {
  const input = read('docs/inputs/app-team/2026-11-30-ds-kit-doubts.md');
  const section = input.match(/^### 1\. Layer list\s*$([\s\S]*?)^### 2\./m)?.[1];
  assert.ok(section, 'App-team layer list section');
  const headings = [...section.matchAll(/^\*\*(atom|molecule|template|app|not-built) \((\d+)\):\*\*/gm)];
  assert.deepEqual(headings.map(heading => heading[1]), layers);
  const expected = new Map();
  for (const [index, heading] of headings.entries()) {
    const [, layer, count] = heading;
    let body = section.slice(heading.index + heading[0].length, headings[index + 1]?.index);
    let names;
    if (layer === 'not-built') {
      // The source uses a wildcard for the original paper parts and lists other names literally.
      body = body.split('\n\n').find(paragraph => paragraph.includes('Mock prescription paper'));
      const paper = body.match(/\b(rx-paper) and its (\d+) `(rx-paper-)\*` parts/);
      assert.ok(paper, 'App-team Rx-paper list and wildcard');
      const [, parent, partCount, prefix] = paper;
      const parts = Object.keys(v1().snapshot.blocks).filter(name => name.startsWith(prefix));
      assert.equal(parts.length, Number(partCount), 'Historical mock paper parts');
      names = body.replace(paper[0], [parent, ...parts].join(', ')).trim().split(/\n(?=- )/)
        .map(line => line.split(':')[1].trim()).join(', ').split(/,\s*/);
    } else {
      names = body.trim().replace(/^- [^:\n]+:\s*/gm, '').split(/,\s*|\n(?=\S)/);
    }
    assert.equal(names.length, Number(count), layer);
    for (const name of names) {
      assert.match(name, /^[a-z][a-z0-9-]*$/, layer);
      assert.ok(!expected.has(name), `Duplicate layer for ${name}`);
      expected.set(name, layer);
    }
  }
  assert.equal(expected.get('rx'), 'app');
  expected.set('rx', 'molecule');
  return expected;
}

test('A: layers match the app-team list and kit contract', () => {
  const expected = appTeamLayers();
  assert.equal(expected.size, 138);
  const designCount = [...expected.values()].filter(layer => designLayers.includes(layer)).length;
  assert.equal(designCount, 67);
  assert.equal(expected.size - designCount, 71);
  const kit = components();
  assert.equal(kit.size, 140);
  for (const [name, block] of kit) {
    assert.ok(layers.includes(block.layer), `Invalid layer on ${name}: ${block.layer}`);
    if (expected.has(name)) assert.equal(block.layer, expected.get(name), name);
    if (name.startsWith('rx-paper')) assert.equal(block.layer, 'not-built', name);
  }
  for (const name of ['entry-band', 'srow', 'link', 'hint', 'lbl', 'lbl-row', 'entry-panel',
    'bar-caption', 'group', 'pt-txt', 'until']) {
    assert.ok(layers.includes(kit.get(name)?.layer), `Missing layer on ${name}`);
  }
  assert.equal(kit.get('srow').layer, 'molecule');
});

function checkState(state, label) {
  if (state === 'no change') return;
  assert.ok(isRecord(state) && nonempty(state.look), `${label}: missing look or "no change"`);
  assert.ok(Array.isArray(state.tokens) && state.tokens.every(token => /^tokens\.[\w.-]+$/.test(token)),
    `${label}: expected token names`);
  assert.ok(nonempty(state.source), `${label}: missing source`);
}

test('B: design-system blocks describe all core and applicable interactive states', () => {
  const kit = components();
  const designBlocks = [...kit].filter(([, block]) => designLayers.includes(block.layer));
  assert.ok(designBlocks.length, 'Design-system blocks must be classified first');
  for (const [name, block] of designBlocks) {
    assert.ok(isRecord(block.stateSpec), `${name}: missing stateSpec`);
    for (const state of ['default', 'pressed', 'focus', 'disabled']) {
      checkState(block.stateSpec[state], `${name}.${state}`);
    }
  }
  const interactive = {
    button: 'busy', chip: 'selected', toggle: null, field: 'error', 'otp-slots': 'error',
    row: null, option: 'selected', link: null, sheet: null, wheel: null,
  };
  for (const [name, extraState] of Object.entries(interactive)) {
    const block = kit.get(name);
    assert.equal(block?.interactive, true, name);
    if (extraState) checkState(block.stateSpec?.[extraState], `${name}.${extraState}`);
  }
});

test('B: approved pressed, focus and disabled treatments are recorded', () => {
  const kit = components();
  const state = (name, key) => kit.get(name)?.stateSpec?.[key];
  assert.match(JSON.stringify(state('button', 'pressed') ?? ''), /tokens\.color\.surface\.interactive\.pressed\b/);
  assert.ok(state('button', 'focus')?.tokens?.includes('tokens.color.border.focus'));
  assert.match(JSON.stringify(state('toggle', 'disabled') ?? ''), /tokens\.opacity\.disabled\b/);
  assert.equal(state('option', 'disabled'), 'no change');
});

test('B: sheet, toast, toggle and static skeleton use approved motion values', () => {
  const kit = components();
  function motion(name) {
    const value = kit.get(name)?.motion;
    assert.ok(isRecord(value) && Object.keys(value).length > 0, `${name}: missing motion`);
    return value;
  }
  for (const [name, duration, easing] of [
    ['sheet', 'tokens.duration.medium', 'tokens.easing.sheet'],
    ['toggle', 'tokens.duration.fast', undefined],
    ['case-skeleton', 'none', 'none'],
  ]) {
    for (const [event, spec] of Object.entries(motion(name))) {
      assert.equal(spec.duration, duration, `${name}.${event}`);
      if (easing) assert.equal(spec.easing, easing, `${name}.${event}`);
    }
  }
  const toast = motion('toast');
  for (const event of ['enter', 'leave']) {
    assert.equal(toast[event]?.duration, 'tokens.duration.medium', event);
    assert.equal(toast[event]?.easing, 'tokens.easing.standard', event);
  }
  assert.equal(toast.stay?.duration, 'tokens.duration.toast');
});

function entries(file) {
  const sections = new Map();
  for (const [, id, body] of read(file).matchAll(/^### ([\w-]+)\b([^\n]*\n[\s\S]*?)(?=^#{1,3}\s|(?![\s\S]))/gm)) {
    assert.ok(!sections.has(id), `Duplicate entry: ${id}`);
    sections.set(id, body);
  }
  return sections;
}

test('C: all DS decisions cite sources and approved new values', () => {
  const decided = entries('handoff/DECIDED.md');
  const ds = n => decided.get(`ds-${String(n).padStart(2, '0')}`);
  for (let n = 1; n <= 34; n++) {
    assert.ok(ds(n), `Missing DS${n}`);
    assert.match(ds(n), new RegExp(`\\bDS${n}\\b`));
    assert.match(ds(n), /^\s*(?:-\s*)?\**Source\**:\**[ \t]+\S/im, `DS${n}: Source line`);
  }
  const newValues = [
    [[21, 3], [/duration\.toast/, /\b10000\b/]],
    [[3], [/fade/i, /duration\.medium/, /easing\.standard/]],
    [[2, 26], [/press/i, /color\.surface\.secondary/]],
    [[5], [/opacity\.disabled/, /50\s*%/]],
    [[8], [/on-dark/i, /opacity\.disabled/]],
    [[10], [/stack/i, /full width/i]],
    [[28], [/status bar/i, /edge.to.edge/i]],
    [[30], [/50\s*%/, /400\s*%/, /politely|polite/i]],
    [[31], [/focus/i, /control that opened/i]],
    [[32], [/adjustable/i, /column/i]],
  ];
  for (const [ids, patterns] of newValues) {
    for (const id of ids) {
      assert.match(ds(id), /\bNew value\b/i, `DS${id}`);
      for (const pattern of patterns) assert.match(ds(id), pattern, `DS${id}`);
    }
  }
  assert.doesNotMatch(ds(21), /\b4000\b/);
  assert.match(ds(23), /Opens Prescribe\./);
  assert.match(ds(23), /\bcase\.editMedicineHint\b/);
  // D-123 day (2026-12-02): swipe-down is no longer an open item; DS31 states how a sheet closes.
  assert.match(ds(31), /closes with ✕, a tap outside or the phone's Back/i);
  assert.match(decided.get('be-01') ?? '', /generic fallback/i);
  assert.match(decided.get('be-01') ?? '', /\bD-120\b/);
});

// Was "named owners in OPEN"; decided on 2026-12-02 (D-123): the text format is in DECIDED as be-02, and nothing is open.
test('C: backend text format is decided as templates (be-02, D-123); OPEN has no backend or design-system item', () => {
  const decided = entries('handoff/DECIDED.md'), open = entries('handoff/OPEN.md');
  assert.match(decided.get('be-02') ?? '', /templates?/i);
  assert.match(decided.get('be-02') ?? '', /\{placeholders\}/);
  assert.match(decided.get('be-02') ?? '', /\bD-123\b/);
  assert.ok(!open.has('o28') && !open.has('o29'), 'o28 / o29 closed');
});

test('D: exact renames and merges retire old names and point at real kit parts', () => {
  const { renamed, merged } = json('scripts/kit-changes/blocks.json');
  assert.deepEqual(Object.fromEntries(renamed.map(({ from, to }) => [from, to])),
    { panel: 'entry-panel', lk: 'link', 'adjust-row': 'lbl-row', helper: 'hint' });
  assert.equal(renamed.length, 4);
  assert.ok(renamed.every(entry => entry.deprecated === true));
  assert.deepEqual(merged.map(entry => entry.from).sort(), [
    'adjust', 'band', 'grp', 'head', 'header', 'header-actions', 'intro', 'login-logo',
    'logo', 'rx', 'sub', 'timer-label', 'timer-row', 'top',
  ].sort());
  const kit = components();
  for (const { from, to, parts } of [...renamed, ...merged]) {
    assert.ok(!kit.has(from), `Old file still present: ${from}`);
    assert.ok(kit.has(to), `Missing target: ${from} → ${to}`);
    assert.ok(isRecord(parts) && Object.keys(parts).length, `${from}: missing part map`);
    for (const [oldPart, target] of Object.entries(parts)) {
      const dot = target.indexOf('.');
      assert.equal(target.slice(0, dot), to, `${from}.${oldPart}: ${target}`);
      assert.ok(dot > 0 && Object.hasOwn(kit.get(to).parts, target.slice(dot + 1)),
        `${from}.${oldPart}: missing target part ${target}`);
    }
  }
});

function exportedJson(file, name) {
  // Generated TS emits JSON objects with an "as const" suffix. Parse data without executing code.
  const declaration = read(file).match(new RegExp(`^export const ${name} = (\\{[\\s\\S]*?^\\}) as const;`, 'm'));
  assert.ok(declaration, `${file}: missing generated ${name} object`);
  return JSON.parse(declaration[1]);
}

const kitMessages = () => exportedJson(`${foundation}/messages.ts`, 'messages');
const removed = ['home.adjust', 'home.expiredPending', 'home.minimum', 'home.titleEnded',
  'offer.faceIdLine', 'offer.fingerprintLine', 'offer.screenLockLine', 'unlock.notYou', 'unlock.switchAccount'];

test('D: removed keys preserve v1 wording and carry deprecation metadata', () => {
  const messages = kitMessages();
  const prior = v1().messages;
  const { deprecated } = json(`${foundation}/message-source.json`);
  for (const key of removed) {
    assert.ok(nonempty(prior[key]), `Missing v1 wording: ${key}`);
    assert.equal(messages[key], prior[key], key);
    assert.ok(Array.isArray(deprecated[key]?.replacedBy), `${key}: replacedBy must be an array`);
    assert.ok(nonempty(deprecated[key]?.note), `${key}: missing deprecation note`);
  }
});

test('E: message ownership covers exactly the kit keys and TS exports the same plain data', () => {
  const { source, deprecated } = json(`${foundation}/message-source.json`);
  const appKeys = new Set(['signin.empty', 'signin.short', 'signin.long', 'signin.prefix',
    'otp.empty', 'otp.short', 'common.fallback']);
  const messages = kitMessages();
  for (const key of appKeys) assert.ok(Object.hasOwn(messages, key), `Missing app message: ${key}`);
  const expected = Object.fromEntries(Object.keys(messages)
    .map(key => [key, /offline/i.test(key) || appKeys.has(key) ? 'app' : 'backend']));
  assert.deepEqual(source, expected);

  const file = `${foundation}/message-source.ts`;
  // Consume only comments and the two exported object literals, rejecting any executable code.
  let remaining = read(file).replace(/^\s*\/\/[^\n]*/gm, '').trim();
  for (const [name, value] of Object.entries({ messageSource: source, deprecatedMessages: deprecated })) {
    const declaration = new RegExp(`^export const ${name}\\s*=\\s*(\\{[\\s\\S]*?\\})\\s*(?:as const\\s*)?;`);
    const match = remaining.match(declaration);
    assert.ok(match, `Expected plain-data export ${name}`);
    assert.deepEqual(JSON.parse(match[1]), value, name);
    remaining = remaining.slice(match[0].length).trim();
  }
  assert.equal(remaining, '', 'Only the two data exports are allowed');
});

test('F: toast stays 10000 ms across native, handoff, web and settings', async () => {
  assert.equal(json(`${design}/native/tokens.json`).duration?.toast, 10000);
  for (const file of [`${design}/native/tokens.ts`, `${foundation}/tokens.ts`]) {
    assert.equal(exportedJson(file, 'tokens').duration?.toast, 10000, file);
  }
  assert.match(read(`${design}/truemeds.css`), /--tm-duration-toast:\s*10000ms\s*;/);
  const { UI_TIMING } = await import('../../../app/core/settings.js');
  assert.equal(UI_TIMING.toastDuration, 10000);
  const toastRow = read(`${design}/RULES.md`).match(/^\|\s*\*\*Toast\*\*\s*\|[^\n]+/m)?.[0] ?? '';
  assert.match(toastRow, /\b10 seconds\b/);
  assert.doesNotMatch(toastRow, /about 4 seconds/i);
});
