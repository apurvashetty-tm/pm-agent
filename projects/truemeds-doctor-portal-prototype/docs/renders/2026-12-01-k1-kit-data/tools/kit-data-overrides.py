"""k1: the drafted answers say 'we fix it on our side'; the web fixes are done in this run, so say so (and apply the fix to 'why' too)."""
def sub(p, a, b):
    s = open(p, encoding='utf-8').read()
    assert s.count(a) == 1, (p, a[:60])
    open(p, 'w', encoding='utf-8').write(s.replace(a, b))

P = 'scripts/build-handoff.kit-data.mjs'
sub(P, '''const OVERRIDE = {
  DS21:''', '''const WEB_DONE = " (done on the web, 2026-12-01)";
const OVERRIDE = {
  DS3: (a) => a.replace(/^See \\*\\*Animations\\*\\* below\\.$/, "The animation table, one line each:").replace(/^Animations section$/, "The animation table (approved 2026-12-01)"),
  DS14: (a) => a.replace("we fix it on our side.)", "fixed on the web, 2026-12-01.)"),
  DS30: (a) => a.replace("We fix it on our side.)", "Fixed on the web, 2026-12-01.)").replace("The web clamps silently today.", "The web clamped silently before 2026-12-01."),
  DS21:''')
sub(P, '''.replace(/^4 s: /, "Duration: "),''', '''.replace(/^4 s: /, "Duration: ").replace("(One old 8 is left in `app/screens/case.css:56`, overridden by `task-gaps.css:29`. We remove it on our side.)", "(The web's leftover 8 offset was removed" + WEB_DONE.replace(" (", ", ").replace(")", ".)")),''')
sub(P, '''  DS23: (a) => a.replace(''', '''  DS23: (a) => a.replace(/Bug: `app\\/screens\\/parts\\.js:80` \\(`case\\.editMedicine`\\)\\./, "Bug: `app/screens/parts.js:80` (`case.editMedicine`), fixed on the web, 2026-12-01.").replace(''')
sub(P, '''  DS31: (a) => a.replace(''', '''  DS31: (a) => a.replace("The web doesn't move focus back on close yet. We add it to the web too.", "Focus return is done on the web too (2026-12-01).").replace(''')
sub(P, '''const a = [{ src: tidy(fix(src)), text: tidy(fix(ans)) }, { src: DS, text: `Why: ${tidy(why)}` }];''',
       '''const a = [{ src: tidy(fix(src)), text: tidy(fix(ans)) }, { src: DS, text: `Why: ${tidy(fix(why))}` }];''')
print("ok")
