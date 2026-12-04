// The app team's "Before you send a kit" list (docs/inputs/app-team/2026-11-29-handoff-kit-change-rules.md), ticked
// automatically against handoff/ (run k2, 2026-12-01). Independent of the kit build: the previous kit is read straight
// from git (the commit that shipped kit.json's "previous": 65cabc7 for 2026-11-10, 255e9b2 for 2026-12-02), the new kit from
// handoff/ and its zip. FIRST = the 2026-12-02 release, which made the block renames and merges; later kits only keep them deprecated.
//   node --test tests/codex/kit-release/before-you-send.test.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const K = path.join(root, 'handoff');
const read = (f) => readFileSync(path.join(K, f), 'utf8');
const json = (f) => JSON.parse(read(f));
const kit = json('kit.json'), ch = json('changes.json');
const PREVS = { '2026-11-10': '65cabc7', '2026-12-02': '255e9b2' };
const PREV = PREVS[kit.previous];
const FIRST = kit.previous === '2026-11-10';
const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 28 }).toString();
const prevFiles = git('ls-tree', '-r', '--name-only', PREV, '--', 'handoff/').trim().split('\n').map((f) => f.replace(/^handoff\//, ''));
const prevRead = (f) => git('show', `${PREV}:./handoff/${f}`);
const list = (d, base = d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(path.join(d, e.name), base) : [path.relative(base, path.join(d, e.name)).split(path.sep).join('/')]);
const nowFiles = list(K);
const objectOf = (src, name) => { const at = src.indexOf(`export const ${name} = `); assert.ok(at >= 0, `export const ${name}`); const from = src.indexOf('{', at), to = src.indexOf('\n} as const;', from); return JSON.parse(src.slice(from, to + 2)); };
const flat = (o, p = '', out = {}) => { for (const [k, v] of Object.entries(o)) { if (k.startsWith('_')) continue; const n = p ? `${p}.${k}` : k; if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, n, out); else out[n] = JSON.stringify(v); } return out; };
const isBlockFile = (f) => /^components\/[^/]+\.json$/.test(f);
const isPicture = (f) => /^(?:components|screens)\/pictures\/.+\.png$|^viewer\/shots\//.test(f);
const blocks = () => new Map(nowFiles.filter(isBlockFile).map((f) => [path.basename(f, '.json'), json(f)]));
// unzip one entry of the whole-kit zip (deterministic zip written by the kit build: stored or deflate)
function zipRead(buf, name) {
  const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const n = buf.readUInt16LE(eocd + 10); let p = buf.readUInt32LE(eocd + 16);
  for (let i = 0; i < n; i++) {
    const len = buf.readUInt16LE(p + 28), extra = buf.readUInt16LE(p + 30), com = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42), size = buf.readUInt32LE(p + 20), method = buf.readUInt16LE(p + 10);
    if (buf.toString('utf8', p + 46, p + 46 + len) === name) { const lh = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28); const body = buf.subarray(lh, lh + size); return method === 8 ? zlib.inflateRawSync(body) : body; }
    p += 46 + len + extra + com;
  }
  return null;
}

test('BYS-1 Rule 1: folder and file names unchanged (every path the import reads, and every 2026-11-10 file except retired blocks)', () => {
  for (const p of ['AGENTS.md', 'DECIDED.md', 'OPEN.md', 'CHANGES.md', 'foundation/tokens.ts', 'foundation/messages.ts', 'foundation/icons.ts', 'foundation/token-map.json', 'foundation/fonts/OFL.txt', 'foundation/fonts/FONTS.md', 'foundation/brand/logo.json', 'foundation/logo/truemeds-for-doctors.svg', '.claude/skills/truemeds-native-ui/SKILL.md', 'viewer/index.html'])
    assert.ok(existsSync(path.join(K, p)), `kept: ${p}`);
  for (const d of ['components', 'components/pictures', 'foundation/fonts', 'foundation/brand', 'foundation/logo', 'screens', 'viewer']) assert.ok(statSync(path.join(K, d)).isDirectory(), `folder kept: ${d}`);
  const retired = new Set([...ch.blocks.removed, ...ch.blocks.renamed.map((r) => r.from)].map((b) => `components/${b}.json`));
  const gone = prevFiles.filter((f) => !nowFiles.includes(f) && !isPicture(f));
  assert.deepEqual(gone.filter((f) => !retired.has(f)), [], 'only retired block files may go (listed in changes.json)');
  for (const f of retired) assert.ok(prevFiles.includes(f), `retired block existed in ${kit.previous}: ${f}`);
  assert.deepEqual(ch.paths.removed, [], 'changes.json paths.removed');
  const added = nowFiles.filter((f) => !prevFiles.includes(f) && !isPicture(f) && !isBlockFile(f) && !f.startsWith('viewer/downloads/'));
  for (const f of added) assert.ok(ch.paths.added.includes(f), `new path announced in changes.json: ${f}`);
  const top = FIRST ? read('CHANGES.md').split(/^## /m)[0] : read('CHANGES.md');
  assert.match(top, /No folder and no foundation file was renamed or moved\. \*\*Block files did change:\*\* 4 renamed and 14 merged/, 'CHANGES.md says what moved, at the top (rule 1)');
  // pictures: a 10 Nov picture may go only with its removed state or retired block
  for (const f of prevFiles.filter((x) => isPicture(x) && !nowFiles.includes(x))) {
    const st = f.replace(/^screens\/pictures\//, '').replace(/_w\d+\.png$/, ''), bl = f.replace(/^components\/pictures\//, '').split('_')[0];
    assert.ok(f.startsWith('viewer/shots/') || (f.startsWith('screens/') ? ch.screens.removed.includes(st) : retired.has(`components/${bl}.json`)), `picture gone without its state or block: ${f}`);
  }
});

test('BYS-2 Rule 2: kit.json has a new version, previous = a kit that was sent, breaking set', () => {
  assert.deepEqual(Object.keys(kit).sort(), ['breaking', 'previous', 'version']);
  assert.match(kit.version, /^\d{4}-\d{2}-\d{2}(?:\.\d+)?$/);
  assert.ok(PREV, `previous ${kit.previous} is a sent kit with a known commit`);
  assert.ok(kit.version > kit.previous, 'newer than previous');
  if (FIRST) assert.equal(prevFiles.includes('kit.json'), false, 'the 2026-11-10 kit had no kit.json');
  else assert.equal(JSON.parse(prevRead('kit.json')).version, kit.previous, 'previous kit.json names that version');
  const sent = new Set([...git('show', `${PREV}:./handoff/CHANGES.md`).matchAll(/^## (\S+)/gm)].map((m) => m[1]));
  assert.ok(!sent.has(kit.version), `version never sent before (${[...sent]})`);
  assert.equal(kit.version, JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/release.json'), 'utf8')).version, 'kit.json = the release record');
  assert.equal(ch.version, kit.version); assert.equal(ch.previous, kit.previous); assert.equal(ch.breaking, kit.breaking);
});

test('BYS-3 Rule 3: CHANGES.md one section per version, newest first; changes.json has every group', () => {
  const md = read('CHANGES.md');
  const heads = [...md.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  assert.ok(heads.length >= 2, 'at least this version and 2026-11-10');
  for (const h of heads) assert.match(h, /^\d{4}-\d{2}-\d{2}(?:\.\d+)?$/, `section heading is a version: ${h}`);
  assert.equal(new Set(heads).size, heads.length, 'one section per version');
  assert.deepEqual([...heads].sort().reverse(), heads, 'newest first');
  assert.equal(heads[0], kit.version); assert.ok(heads.includes('2026-11-10'), '10 Nov history restored');
  const hist = md.slice(md.indexOf('\n## 2026-11-10'));
  assert.ok((hist.match(/^### Generation \d+/gm) || []).length === 19, 'all 19 sections of the 10 Nov CHANGES.md restored');
  const top = FIRST ? md.split(/^## /m)[0] : md;   // later kits keep the 2 Dec announcement inside its own section
  assert.match(top, /`changes\/`/, 'changes/ folder announced at the top');
  assert.match(top, /[Cc]lose-up pictures only where a state looks different/, 'picture rule announced at the top');
  for (const g of ['tokens', 'messages', 'icons', 'blocks', 'screens', 'decided']) assert.ok(ch[g] && typeof ch[g] === 'object', `changes.json ${g}`);
  for (const k of ['added', 'removed', 'renamed', 'changed']) { assert.ok(Array.isArray(ch.tokens[k])); assert.ok(Array.isArray(ch.messages[k])); }
  for (const k of ['added', 'removed', 'changed']) { assert.ok(Array.isArray(ch.icons[k])); assert.ok(Array.isArray(ch.blocks[k])); }
  for (const k of ['added', 'changed']) { assert.ok(Array.isArray(ch.screens[k])); assert.ok(Array.isArray(ch.decided[k])); }
  for (const c of ch.blocks.changed) assert.ok(c.block && c.part && c.state, 'blocks.changed rows name block / part / state');
});

test('BYS-3b changes.json matches the two kits (recomputed here from git and handoff/)', () => {
  const tp = flat(objectOf(prevRead('foundation/tokens.ts'), 'tokens')), tn = flat(objectOf(read('foundation/tokens.ts'), 'tokens'));
  assert.deepEqual(ch.tokens.added, Object.keys(tn).filter((k) => !(k in tp)).sort());
  assert.deepEqual(ch.tokens.removed, Object.keys(tp).filter((k) => !(k in tn)).sort());
  assert.deepEqual(ch.tokens.changed.map((c) => c.name), Object.keys(tn).filter((k) => k in tp && tp[k] !== tn[k]).sort());
  const mp = objectOf(prevRead('foundation/messages.ts'), 'messages'), mn = objectOf(read('foundation/messages.ts'), 'messages');
  assert.deepEqual(ch.messages.added, Object.keys(mn).filter((k) => !(k in mp)).sort());
  assert.deepEqual(ch.messages.removed, Object.keys(mp).filter((k) => !(k in mn)).sort());
  assert.deepEqual(ch.messages.changed.map((c) => c.key), Object.keys(mn).filter((k) => k in mp && mp[k] !== mn[k]).sort());
  for (const c of ch.messages.changed) { assert.equal(c.from, mp[c.key]); assert.equal(c.to, mn[c.key]); }
  const ip = objectOf(prevRead('foundation/icons.ts'), 'icons'), inow = objectOf(read('foundation/icons.ts'), 'icons');
  assert.deepEqual(ch.icons.added, Object.keys(inow).filter((k) => !(k in ip)).sort());
  assert.deepEqual(ch.icons.changed, Object.keys(inow).filter((k) => k in ip && ip[k] !== inow[k]).sort());
  const states = (files, rd) => new Set(files.filter((f) => /^screens\/[^/]+\.json$/.test(f)).flatMap((f) => JSON.parse(rd(f)).states.map((s) => s.id)));
  const sp = states(prevFiles, prevRead), sn = states(nowFiles, read);
  assert.deepEqual([...ch.screens.added].sort(), [...sn].filter((s) => !sp.has(s)).sort());
  assert.deepEqual([...ch.screens.removed].sort(), [...sp].filter((s) => !sn.has(s)).sort());
  const bp = new Set(prevFiles.filter(isBlockFile).map((f) => path.basename(f, '.json'))), bn = new Set(blocks().keys());
  const renamedTo = new Set(ch.blocks.renamed.map((r) => r.to));
  assert.deepEqual(ch.blocks.added, [...bn].filter((b) => !bp.has(b) && !renamedTo.has(b)).sort());
  const ids = (t) => new Set([...t.matchAll(/<a id="([^"]+)"><\/a>/g)].map((m) => m[1]));
  const dp = ids(prevRead('DECIDED.md')), dn = ids(read('DECIDED.md'));
  assert.deepEqual([...ch.decided.added].sort(), [...dn].filter((d) => !dp.has(d)).sort());
});

test('BYS-4 Rule 4: renames old → new, deprecated, breaking true; merges with part maps; nothing removed silently', () => {
  const B = blocks();
  if (FIRST) { assert.equal(kit.breaking, true); assert.equal(ch.blocks.renamed.length, 4); assert.equal(ch.blocks.merged.length, 14); }
  else { assert.equal(kit.breaking, false, 'nothing renamed or removed since the previous kit'); assert.deepEqual(ch.blocks.renamed, []); assert.deepEqual(ch.blocks.merged, []); assert.deepEqual(ch.blocks.removed, []); }
  for (const r of ch.blocks.renamed) {
    assert.equal(r.deprecated, true, `${r.from} deprecated`); assert.ok(r.removeIn, `${r.from} removeIn`);
    assert.ok(B.has(r.to), `rename target ${r.to} exists`); assert.ok(!B.has(r.from), `no file under the old name ${r.from}`);
    for (const [, to] of Object.entries(r.parts)) { const [b, p] = to.split('.'); assert.ok(B.get(b)?.parts?.[p], `${r.from} part → ${to}`); }
  }
  for (const m of ch.blocks.merged) {
    assert.ok(!B.has(m.from), `merged ${m.from} has no file`); assert.ok(ch.blocks.removed.includes(m.from), `merged ${m.from} reported removed`);
    assert.ok(Object.keys(m.parts).length, `${m.from} part map`);
    for (const to of Object.values(m.parts)) { const [b, p] = to.split('.'); assert.equal(b, m.to); assert.ok(B.get(b)?.parts?.[p], `${m.from} → ${to}`); }
  }
  assert.deepEqual(ch.tokens.removed, []); assert.deepEqual(ch.icons.removed, []); assert.deepEqual(ch.messages.removed, [], 'no copy key removed (deprecated keys stay in messages.ts)');
  assert.deepEqual(ch.tokens.renamed, []); assert.deepEqual(ch.messages.renamed, []);
});

test('BYS-4b No stub files: no block file under an old name, no empty block spec', () => {
  const old = [...ch.blocks.renamed.map((r) => r.from), ...ch.blocks.merged.map((m) => m.from)];
  for (const o of old) assert.ok(!existsSync(path.join(K, `components/${o}.json`)), `stub: components/${o}.json`);
  for (const [name, b] of blocks()) { assert.equal(b.block, name); assert.ok(Object.keys(b.parts || {}).length > 0, `${name} has parts`); assert.ok((b.usedIn || []).length > 0, `${name} is used somewhere`); }
});

test('BYS-4c Deprecations: the deprecated copy keys kept with what replaces them; 4 block names; all listed in changes.json', () => {
  const mn = objectOf(read('foundation/messages.ts'), 'messages');
  const src = json('foundation/message-source.json');
  const MD = JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/messages-deprecated.json'), 'utf8'));
  assert.equal(ch.messages.deprecated.length, Object.keys(MD.keys).length);
  for (const d of ch.messages.deprecated) {
    assert.ok(d.key in mn, `${d.key} still in messages.ts`); assert.ok(Array.isArray(d.replacedBy)); assert.ok(d.replacedBy.length || /No longer shown/.test(d.note), `${d.key}: replacement or "no longer shown"`);
    for (const r of d.replacedBy) assert.ok(r in mn, `${d.key} → ${r} exists`);
    assert.ok(src.deprecated[d.key], `${d.key} deprecated in message-source.json`);
  }
  assert.deepEqual(ch.deprecated.messages.map((d) => d.name).sort(), ch.messages.deprecated.map((d) => d.key).sort());
  const BJ = JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/blocks.json'), 'utf8'));
  assert.deepEqual(ch.deprecated.blocks.map((d) => d.name).sort(), BJ.renamed.map((r) => r.from).sort());
});

test('BYS-5 Rule 5: tokens.ts, messages.ts, icons.ts (and message-source.ts) are plain data', () => {
  for (const f of ['foundation/tokens.ts', 'foundation/messages.ts', 'foundation/icons.ts', 'foundation/message-source.ts']) {
    const whole = read(f);
    // the existing message() helper (allowed by rule 5) is checked as code below; the rest must be data
    const s = f.endsWith('messages.ts') ? whole.slice(0, whole.indexOf('export function message(')) : whole;
    if (f.endsWith('messages.ts')) assert.doesNotMatch(whole.slice(whole.indexOf('export function message(')), /\bimport\b|\brequire\(|\bfetch\(|\bprocess\.|\bfs\./, 'message() reads nothing');
    assert.doesNotMatch(s,/^\s*import\b|\brequire\(|\bfetch\(|\bXMLHttpRequest\b|\bprocess\.|\bfs\.|\beval\(|=>/m, `${f}: no imports, I/O or arrow functions`);
    const fns = [...whole.matchAll(/\bfunction\s+(\w+)/g)].map((m) => m[1]);
    assert.deepEqual(fns, f.endsWith('messages.ts') ? ['message'] : [], `${f}: functions`);
  }
  const icons = objectOf(read('foundation/icons.ts'), 'icons');
  for (const [k, v] of Object.entries(icons)) { assert.match(v, /^<svg[\s>]/, `${k} is an SVG string`); assert.doesNotMatch(v, /<script|href=|<image|<foreignObject|on\w+=/i, `${k}: no scripts, links or images`); }
  for (const f of ['foundation/tokens.ts', 'foundation/messages.ts', 'foundation/icons.ts']) assert.equal(readFileSync(path.join(K, 'viewer/downloads', path.basename(f)), 'utf8'), read(f), `download = ${f}`);
});

test('BYS-6 Rule 6 (as decided, decision 7): states and layers on every block; close-ups where a state looks different', () => {
  const LAYERS = ['atom', 'molecule', 'template', 'app', 'not-built'], DS = ['atom', 'molecule', 'template'];
  const B = blocks();
  for (const [name, b] of B) {
    assert.ok(LAYERS.includes(b.layer), `${name} layer`);
    if (DS.includes(b.layer)) for (const s of ['default', 'pressed', 'focus', 'disabled']) assert.ok(b.stateSpec?.[s], `${name} ${s} written (or "no change")`);
    for (const p of b.pictures || []) assert.ok(existsSync(path.join(K, p.file)), `${name} picture ${p.file}`);
  }
  for (const name of ['button', 'chip', 'toggle', 'field', 'otp-slots', 'row', 'option', 'link', 'sheet']) {
    const b = B.get(name); assert.equal(b.interactive, true, `${name} tappable`);
    const close = b.pictures.filter((p) => p.closeUp);
    assert.ok(close.length >= 3, `${name}: close-ups (${close.length})`);
    for (const p of close) { const buf = readFileSync(path.join(K, p.file)); assert.equal(buf.toString('hex', 0, 8), '89504e470d0a1a0a', `${p.file} is a PNG`); assert.match(p.from, /^prototype \?s=/, `${p.file} generated from the prototype`); }
  }
  const pm = read('components/pictures/pictures.md');
  assert.doesNotMatch(pm, /\*\*missing\*\*/);
  for (const [name] of B) assert.ok(pm.includes(`| \`${name}\` |`), `pictures.md lists ${name}`);
  const total = [...B.values()].reduce((n, b) => n + (b.pictures || []).filter((p) => p.closeUp).length, 0);
  assert.ok(total >= 55 && total <= 85, `about 60–80 close-ups (${total})`);
  for (const f of nowFiles.filter((x) => /^components\/pictures\/.+\.png$/.test(x))) assert.ok([...B.values()].some((b) => (b.pictures || []).some((p) => p.file === f)), `${f} is linked from a block spec`);
  for (const [name, b] of B) if (b.motion) for (const [k, m] of Object.entries(b.motion)) assert.ok(m.duration && m.easing, `${name} motion ${k} has duration + easing`);
});

test('BYS-7 Rule 7: answers in DECIDED.md with our question id; open items in OPEN.md with an owner', () => {
  const d = read('DECIDED.md'), o = read('OPEN.md');
  for (let n = 1; n <= 34; n++) {
    const id = `ds-${String(n).padStart(2, '0')}`;
    const sec = d.split(`<a id="${id}"></a>`)[1]?.split('<a id="')[0];
    assert.ok(sec, `${id} in DECIDED.md`); assert.match(sec, new RegExp(`\\bDS${n}\\b`), `${id} quotes DS${n}`); assert.match(sec, /Source|\*\*[^*]+\*\*/, `${id} has a source`);
  }
  assert.match(d, /<a id="be-01"><\/a>/);
  assert.match(d, /<a id="be-02"><\/a>/);   // the text format, decided 2026-12-02 (D-123)
  // every item still in OPEN.md names who answers
  for (const sec of o.split('<a id="').slice(1)) assert.match(sec, /Who answers/, `open item ${sec.slice(0, 8)} owner`);
  for (const id of ch.decided.added) assert.ok(d.includes(`<a id="${id}"></a>`), `changes.json decided.added ${id} is in DECIDED.md`);
});

test('BYS-8 Rule 8: the viewer and the zip show the same version', () => {
  const data = read('viewer/data.js');
  assert.match(data, new RegExp(`window\\.KIT_VERSION = "${kit.version.replace('.', '\\.')}";`));
  assert.match(read('viewer/index.html') + data, /kit-version|KIT_VERSION/);
  const z = readFileSync(path.join(K, 'viewer/downloads/truemeds-doctor-app-kit.zip'));
  assert.deepEqual(JSON.parse(zipRead(z, 'kit.json').toString()), kit, 'zip kit.json = kit.json');
  assert.equal(zipRead(z, 'viewer/data.js').toString(), data, 'zip viewer = viewer');
  assert.equal(zipRead(z, 'changes.json').toString(), read('changes.json'));
  const posts = readdirSync(path.join(root, 'docs/renders')).map((d) => path.join(root, 'docs/renders', d, 'GROUP-POST.md')).filter(existsSync);
  const post = posts.find((f) => readFileSync(f, 'utf8').includes(`Kit ${kit.version} `));
  assert.ok(post, 'group post drafted for this version');
  assert.match(readFileSync(post, 'utf8'), new RegExp(`Kit ${kit.version.replace('.', '\\.')} \\(previous ${kit.previous}\\) · breaking: ${kit.breaking ? 'yes' : 'no'}`));
});

// ---- stricter checks (Codex review 2026-12-02, findings 9–11) ----
const blobSha = (buf) => crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${buf.length}\0`), buf])).digest('hex');
const prevBlobs = Object.fromEntries(git('ls-tree', '-r', PREV, '--', 'handoff/').trim().split('\n').map((l) => { const [meta, f] = l.split('\t'); return [f.replace(/^handoff\//, ''), meta.split(' ')[2]]; }));

test('BYS-9 CHANGES.md history: every section of the 10 Nov CHANGES.md is restored with its body', () => {
  const md = read('CHANGES.md'), hist = md.slice(md.indexOf('\n## 2026-11-10'));
  const old = git('show', `${PREVS['2026-11-10']}:./handoff/CHANGES.md`).split(/^## /m).slice(1);   // the 10 Nov kit as sent
  assert.equal(old.length, 19);
  for (const [i, sec] of old.entries()) {
    const nl = sec.indexOf('\n'), body = sec.slice(nl).replace(/^### /gm, '#### ').trim();
    assert.ok(body.length > 20, `section ${i + 1} has a body`);
    assert.ok(hist.includes(`### Generation ${old.length - i} · ${sec.slice(0, nl).trim()}`), `section ${i + 1} heading`);
    assert.ok(hist.includes(body), `10 Nov section ${i + 1} restored verbatim`);
  }
});

test('BYS-9b CHANGES.md keeps the previous kit\'s CHANGES.md as sent, under its own version heading', () => {
  if (FIRST) return;
  const md = read('CHANGES.md'), sent = prevRead('CHANGES.md');
  const from = sent.indexOf(`\n## ${kit.previous}\n`);
  assert.ok(from >= 0, `previous CHANGES.md has ## ${kit.previous}`);
  const mine = md.slice(md.indexOf(`\n## ${kit.previous}\n`));
  for (const line of sent.slice(from).split('\n').filter((l) => l.trim() && !/^Previous: /.test(l))) assert.ok(mine.includes(line), `kept: ${line.slice(0, 80)}`);
});

test('BYS-10 changes.json: token values, block part-states, screen pictures and decided ids recomputed from git', () => {
  const tp = flat(objectOf(prevRead('foundation/tokens.ts'), 'tokens')), tn = flat(objectOf(read('foundation/tokens.ts'), 'tokens'));
  for (const c of ch.tokens.changed) { assert.deepEqual(c.from, JSON.parse(tp[c.name])); assert.deepEqual(c.to, JSON.parse(tn[c.name])); }
  const sig = (x) => JSON.stringify({ styles: x.styles || [], size: x.size ?? null });
  const want = [];
  for (const [name, b] of blocks()) {
    if (!prevFiles.includes(`components/${name}.json`)) continue;
    const a = JSON.parse(prevRead(`components/${name}.json`)).parts || {};
    for (const part of [...new Set([...Object.keys(a), ...Object.keys(b.parts)])]) {
      const sa = a[part]?.states || {}, sb = b.parts[part]?.states || {};
      for (const st of new Set([...Object.keys(sa), ...Object.keys(sb)])) {
        const change = !(st in sa) ? 'added' : !(st in sb) ? 'removed' : sig(sa[st]) !== sig(sb[st]) ? 'values' : null;
        if (change) want.push(`${name}|${part}|${st}|${change}`);
      }
    }
  }
  assert.deepEqual(ch.blocks.changed.map((c) => `${c.block}|${c.part}|${c.state}|${c.change}`).sort(), want.sort(), 'blocks.changed = every part-state whose values or size changed');
  const pics = new Set();
  for (const f of nowFiles.filter((x) => /^screens\/pictures\/.+\.png$/.test(x))) if (prevBlobs[f] && prevBlobs[f] !== blobSha(readFileSync(path.join(K, f)))) pics.add(f.replace(/^screens\/pictures\//, '').replace(/_w\d+\.png$/, ''));
  assert.deepEqual([...ch.screens.picturesChanged].sort(), [...pics].sort(), 'screens.picturesChanged = states whose picture bytes changed');
  const sections = (t) => Object.fromEntries(t.split(/<a id="/).slice(1).map((p) => [p.slice(0, p.indexOf('"')), p.slice(p.indexOf('</a>') + 4).trim()]));
  const dp = sections(prevRead('DECIDED.md')), dn = sections(read('DECIDED.md'));
  assert.deepEqual([...ch.decided.changed].sort(), Object.keys(dn).filter((k) => k in dp && dp[k] !== dn[k]).sort(), 'decided.changed');
});

test('BYS-11 renames, merges and deprecations: exact sets, every old part mapped, no duplicates', () => {
  const B = JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/blocks.json'), 'utf8'));
  const MD = JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/messages-deprecated.json'), 'utf8'));
  const own = FIRST ? B : { renamed: [], merged: [] };   // renames and merges belong to the 2026-12-02 kit
  assert.deepEqual(ch.blocks.renamed.map((r) => `${r.from}>${r.to}`).sort(), own.renamed.map((r) => `${r.from}>${r.to}`).sort());
  assert.deepEqual(ch.blocks.merged.map((m) => `${m.from}>${m.to}`).sort(), own.merged.map((m) => `${m.from}>${m.to}`).sort());
  for (const m of [...ch.blocks.renamed, ...ch.blocks.merged]) {
    assert.ok(Object.keys(m.parts).length > 0, `${m.from}: part map not empty`);
    const oldParts = Object.keys(JSON.parse(prevRead(`components/${m.from}.json`)).parts || {});
    for (const p of oldParts) assert.ok(p in m.parts, `${m.from}.${p} is mapped`);
  }
  const keys = ch.messages.deprecated.map((d) => d.key);
  assert.equal(new Set(keys).size, keys.length, 'no duplicate deprecation');
  assert.deepEqual([...keys].sort(), Object.keys(MD.keys).sort(), 'exactly the keys of messages-deprecated.json');
});

test('BYS-12 foundation files: nothing but exported data (and the message() helper); message-source .ts = .json', () => {
  const strip = (src) => src.replace(/^\s*\/\/[^\n]*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/export const \w+ = \{[\s\S]*?\n\} as const;/g, '')
    .replace(/export type \w+ = [^;]+;/g, '').replace(/export default \w+;/g, '')
    .replace(/export function message\([\s\S]*?\n\}\n?/, '').trim();
  for (const f of ['foundation/tokens.ts', 'foundation/messages.ts', 'foundation/icons.ts', 'foundation/message-source.ts']) assert.equal(strip(read(f)), '', `${f}: only data`);
  const fn = read('foundation/messages.ts').match(/export function message\([\s\S]*?\n\}/)[0];
  assert.doesNotMatch(fn, /\bimport\b|\brequire\(|\bfetch\(|\bprocess\b|\bfs\.|\bconsole\b|\beval\b|\bnew Function\b/, 'message() is pure');
  const js = json('foundation/message-source.json'), ts = read('foundation/message-source.ts');
  assert.deepEqual(objectOf(ts, 'messageSource'), js.source, 'messageSource .ts = .json');
  assert.deepEqual(objectOf(ts, 'deprecatedMessages'), js.deprecated, 'deprecatedMessages .ts = .json');
  assert.deepEqual(Object.keys(js.source).sort(), Object.keys(objectOf(read('foundation/messages.ts'), 'messages')).sort(), 'one source per message key');
});

test('BYS-13 states, layers and pictures: layer map, every measured state written, pictures.md covers every state, close-ups from real states', () => {
  const L = JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/layers.json'), 'utf8'));
  const map = new Map(); for (const [l, names] of Object.entries(L.appTeam)) for (const n of names) map.set(n, l);
  for (const [n, o] of Object.entries(L.overrides)) map.set(n, o.layer);
  for (const [n, o] of Object.entries(L.newBlocks)) map.set(n, o.layer);
  const pm = read('components/pictures/pictures.md');
  const sm = readFileSync(path.join(root, 'app/state-map.js'), 'utf8'), ids = new Set(JSON.parse(sm.slice(sm.indexOf('{'), sm.lastIndexOf('}') + 1)).pictures.map((p) => p.id));
  for (const [name, b] of blocks()) {
    assert.equal(b.layer, map.get(name) || (name.startsWith(L.notBuiltPrefix) ? 'not-built' : undefined), `${name} layer from the list`);
    if (!['atom', 'molecule', 'template'].includes(b.layer)) continue;
    const measured = Object.values(b.parts).flatMap((p) => Object.keys(p.states));
    for (const [key, re] of [['selected', /\bselected\b/], ['error', /\berror\b/], ['readOnly', /\bread-?only\b/], ['busy', /\bbusy\b/]]) if (measured.some((n) => re.test(n))) assert.ok(b.stateSpec[key], `${name}: measured ${key} state is written down`);
    for (const st of Object.keys(b.stateSpec).filter((k) => k !== 'note')) assert.ok(pm.includes(`| \`${name}\` | ${st} |`), `pictures.md row ${name} ${st}`);
    for (const p of (b.pictures || []).filter((x) => x.closeUp)) assert.ok(ids.has(p.from.replace('prototype ?s=', '')), `${p.file} taken from a real state`);
  }
  const od = blocks().get('button').pictures.find((p) => p.state === 'on-dark-disabled');
  assert.match(od.set || '', /tapped \d+× until the app disabled it/, 'zoom limit reached by tapping, not by setting disabled');
});

test('BYS-14 DECIDED / OPEN facts; the viewer renders the version at the top; the group post states the release facts', async () => {
  const d = read('DECIDED.md'), o = read('OPEN.md');
  for (let n = 1; n <= 34; n++) { const id = `ds-${String(n).padStart(2, '0')}`; const sec = d.split(`<a id="${id}"></a>`)[1].split('<a id="')[0]; assert.match(sec, /\*\*Source:\*\* \S/, `${id} has a Source line`); }
  const be = d.split('<a id="be-01"></a>')[1].split('<a id="')[0];
  assert.match(be, /common\.fallback/); assert.match(be, /\*\*Source:\*\* D-120/);
  const sec = (id) => o.split(`<a id="${id}"></a>`)[1].split('<a id="')[0];
  const be2 = d.split('<a id="be-02"></a>')[1].split('<a id="')[0]; assert.match(be2, /\*\*Source:\*\* D-123/);
  void sec;
  const { chromium } = createRequire(path.join(root, 'tests/package.json'))('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  try {
    const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await pg.goto('file://' + path.join(K, 'viewer/index.html') + '#screens');
    await pg.waitForSelector('#kit-version');
    const t = await pg.evaluate(() => { const e = document.getElementById('kit-version'), r = e.getBoundingClientRect(); return { text: e.innerText, top: r.top, inNav: !!e.closest('nav.v-top') }; });
    assert.equal(t.text, `Kit ${kit.version} · previous ${kit.previous} · breaking: ${kit.breaking ? 'yes' : 'no'}`);
    assert.ok(t.inNav && t.top < 60, 'shown in the top bar on every page');
  } finally { await b.close(); }
  const post = readFileSync(path.join(root, 'docs/renders/2026-12-01-k2-kit-release/GROUP-POST.md'), 'utf8');
  for (const re of [/duration\.toast = 10000/, /ds-01 … ds-34/, /be-01/, /be-02/, /D-123/, /panel → entry-panel, lk → link, adjust-row → lbl-row, helper → hint/, /9 copy keys deprecated/, /changes\//, /kit\.json and changes\.json/, /pictures\.md/, /Viewer → Start here → Download the whole kit \(\.zip\)/])
    assert.match(post, re);
  const n = [...blocks().values()].reduce((a, x) => a + (x.pictures || []).filter((p) => p.closeUp).length, 0);
  assert.match(post, new RegExp(`\\(${n}, generated from the prototype\\)`), 'close-up count in the post');
});
