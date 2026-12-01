# k2 fix pass: tighten tests/codex/kit-release/before-you-send.test.mjs (Codex findings 9–11). Run once from the project folder.
p = 'tests/codex/kit-release/before-you-send.test.mjs'
s = open(p).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep("import { test } from 'node:test';", "import { test } from 'node:test';\nimport crypto from 'node:crypto';\nimport { createRequire } from 'node:module';")
rep("assert.match(top, /No folder or file your import reads was renamed or moved/, 'CHANGES.md says so at the top');",
    "assert.match(top, /No folder and no foundation file was renamed or moved\\. \\*\\*Block files did change:\\*\\* 4 renamed and 14 merged/, 'CHANGES.md says what moved, at the top (rule 1)');\n"
    "  // pictures: a 10 Nov picture may go only with its removed state or retired block\n"
    "  for (const f of prevFiles.filter((x) => isPicture(x) && !nowFiles.includes(x))) {\n"
    "    const st = f.replace(/^screens\\/pictures\\//, '').replace(/_w\\d+\\.png$/, ''), bl = f.replace(/^components\\/pictures\\//, '').split('_')[0];\n"
    "    assert.ok(f.startsWith('viewer/shots/') || (f.startsWith('screens/') ? ch.screens.removed.includes(st) : retired.has(`components/${bl}.json`)), `picture gone without its state or block: ${f}`);\n"
    "  }")
rep("  assert.equal(ch.version, kit.version);", "  assert.equal(kit.version, JSON.parse(readFileSync(path.join(root, 'scripts/kit-changes/release.json'), 'utf8')).version, 'kit.json = the release record');\n  assert.equal(ch.version, kit.version);")
s += open('docs/renders/2026-12-01-k2-kit-release/tools/bys-extra.mjs.txt').read()
open(p, 'w').write(s)
print('patched')
