// Kit data for the next release (run k1, 2026-12-01; source: docs/proposals/2026-12-01-kit-release-final.md, which wins).
//  - layer on every block (decision 8; scripts/kit-changes/layers.json, the app team's list + the 11 new blocks)
//  - every state of every design-system block, written out ("no change" where it looks like default) (decision 6)
//  - motion per block (DS3 / the animation table)
//  - DS1–DS34 + the animation rows + backend questions 1 and 2 (be-01, be-02 / D-123) for DECIDED.md; nothing open (decisions 2, 5, 11)
//  - the message-source map (backend / app) and the 9 deprecated copy keys (decisions 10, 11)
//  - the 4 renames and 14 merges, checked against the kit (decision 9; scripts/kit-changes/blocks.json, held for k2's changes.json)
// Everything here is configuration or quoted from the approved answers file; the build fails if a source line stops matching.
import fs from "node:fs";
import path from "node:path";

export const KIT_DATA_FILES = (ROOT) => ["scripts/build-handoff.kit-data.mjs", "scripts/kit-changes/layers.json", "scripts/kit-changes/blocks.json", "scripts/kit-changes/messages-deprecated.json"].map((f) => path.join(ROOT, f));
const J = (ROOT, f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
const DS_LAYERS = ["atom", "molecule", "template"];

// ---------------------------------------------------------------------------------------------------------------------
// Layers
// ---------------------------------------------------------------------------------------------------------------------
export function layerOf(ROOT, die) {
  const L = J(ROOT, "scripts/kit-changes/layers.json");
  const map = new Map();
  for (const [layer, names] of Object.entries(L.appTeam)) for (const n of names) map.set(n, layer);
  for (const [n, o] of Object.entries(L.overrides)) map.set(n, o.layer);
  for (const [n, o] of Object.entries(L.newBlocks)) map.set(n, o.layer);
  return (block) => {
    const l = map.get(block) || (block.startsWith(L.notBuiltPrefix) ? "not-built" : null);
    if (!l || !L.values.includes(l)) die(`layer: no layer for block ${block} (scripts/kit-changes/layers.json)`);
    return l;
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// States (decision 6): the interactive design-system blocks, written from the approved DS answers. Every other
// design-system block: its default is what the screens draw (its parts' tokens), and pressed / focus / disabled are
// "no change" (not tappable; tappable parts inside it are Button / Chip / OptionRow blocks with their own states).
// ---------------------------------------------------------------------------------------------------------------------
const NC = "no change";
const S = (look, tokens, source) => ({ look, tokens: tokens.map((t) => "tokens." + t), source });
const RING = ["focusRing.width", "focusRing.offset", "color.border.focus"];
export const INTERACTIVE = {
  button: {
    default: S("Primary: brand fill, white label. Secondary: white, 1 px grey border inside, brand label, subtle shadow. Quiet: grey text, no fill. Destructive: white, red border and label. Call end: red fill, white label. On-dark: no fill, light icon.", ["color.surface.brand.default", "color.content.inverse", "color.surface.primary", "color.border.default", "color.content.brand", "shadow.buttonSecondary", "color.content.secondary", "color.feedback.error.content", "color.border.error.strong", "color.surface.error.strong"], "components.css .tm-btn--* (RULES 9.1)"),
    pressed: S("Primary: fill darkens to the pressed blue. Secondary: border becomes the selected border. Quiet: grey fill, text primary. Destructive: light red fill. On-dark: strong brand fill. Call end: darker by the pressed dim. New values (quiet, destructive, on-dark) approved 2026-12-01.", ["color.surface.interactive.pressed", "color.border.selected", "color.surface.secondary", "color.content.primary", "color.feedback.error.surface", "color.surface.brand.strong", "pressed.dim"], "DS2"),
    focus: S("Hardware keyboard: a 2 px outline in the focus colour with a 2 px gap.", RING, "DS2, RULES 9.8"),
    disabled: S("Grey fill, grey label and icon, no border, no shadow (destructive too, DS8). Quiet: no fill. On-dark: no fill, light icon at 50 % (DS8, new value).", ["color.surface.interactive.disabled", "color.content.disabled", "color.content.inverse", "opacity.disabled"], "DS8, components.css .tm-btn:disabled"),
    busy: S("Primary only (DS7): brand fill stays, a 16 spinner 8 before the label, the label ends with \"…\". A quiet action in progress shows text only (\"Ending…\").", ["color.surface.brand.default", "color.content.inverse", "spinner.size", "spinner.ring", "space.sm", "duration.spinner"], "DS7, DS11, RULES 9.1 (L2)"),
  },
  chip: {
    default: S("White, 1 px grey border, 14 semibold label, 48 tall (every chip is lg, DS12).", ["color.surface.primary", "color.border.default", "color.content.primary"], "components.css .tm-chip, DS12"),
    pressed: S("Not selected: grey fill. A selected chip keeps its look. New value approved 2026-12-01.", ["color.surface.secondary"], "DS2"),
    focus: S("A 2 px outline in the focus colour with a 2 px gap.", RING, "DS2"),
    disabled: S("Grey label and grey border (while the time is being set or added, e.g. Home \"Adding…\").",["color.content.disabled", "color.border.disabled"], "components.css .tm-chip:disabled"),
    selected: S("Brand tint fill, selected border, brand label. Announced as a toggle button that is pressed (DS25).", ["color.surface.brand.subtle", "color.border.selected", "color.content.brand"], "RULES 9.2, DS25"),
  },
  toggle: {
    default: S("Track 36 × 20, fully rounded: off grey, on brand. White knob 16 with the tertiary shadow, 2 in from the edge. Announced as a switch (DS14).", ["toggle.width", "toggle.height", "color.border.default", "color.surface.brand.default", "color.surface.primary", "shadow.tertiary", "toggle.knob", "space.2xs"], "DS13, DS14"),
    pressed: NC,
    focus: S("The platform's own focus indicator for a switch: the design system sets no extra look.", [], "RULES 9.8 (focus ring rule covers buttons, links and rows)"),
    disabled: S("The whole toggle at 50 % (e.g. Profile \"Faster sign-in\" while it saves). New value approved 2026-12-01.", ["opacity.disabled"], "DS5"),
  },
  field: {
    default: S("White fill, 1 px grey border, primary text; label above, helper below. Sign-in's +91 prefix: 14/20 semibold before a 1 px divider, 8 gap.", ["color.surface.primary", "color.border.default", "color.content.primary", "borderWidth.default", "space.sm"], "DS17, components.css .tm-field"),
    pressed: NC,
    focus: S("The field's own border turns the focus colour; no outline on top.", ["color.border.focus"], "DS2, RULES 9.8"),
    disabled: S("Grey fill, disabled border, disabled text.", ["color.surface.secondary", "color.border.disabled", "color.content.disabled"], "DS17"),
    error: S("Strong error border; the error message sits under the field.", ["color.border.error.strong", "color.feedback.error.content"], "components.css .tm-field (L4, L7)"),
    readOnly: S("Grey fill, subtle border, secondary text, not editable.", ["color.surface.secondary", "color.border.subtle", "color.content.secondary"], "DS17"),
  },
  "otp-slots": {
    default: S("4 boxes of 56, 8 apart (248 wide, fits at 360). Digit 24 regular, centred. The code is 4 digits; boxes never shrink.", ["font.size.title.md", "font.weight.regular", "color.border.default", "borderWidth.default", "space.sm"], "DS16, DS18 (otp-01, D-32)"),
    pressed: NC,
    focus: S("The current box's 1 px border turns the focus colour.", ["color.border.focus", "borderWidth.default"], "DS16"),
    disabled: S("Grey fill, disabled border, disabled digit.", ["color.surface.secondary", "color.border.disabled", "color.content.disabled"], "DS16"),
    error: S("Strong error border on the boxes. After a wrong or expired code, the first digit typed replaces the whole code and Backspace clears it.", ["color.border.error.strong"], "DS16, DS19 (otp-05)"),
  },
  row: {
    default: S("Thumb 48, 12 gap, title 14/20 semibold; second line: a fact on the left (14/20 semibold, secondary) and the status tag on the right (reserved width). Chevron 16 tertiary only when the row opens something. 1 px subtle divider between rows. Accessible name = the visible text; the hint says what it does (medicine row: \"Opens Prescribe.\").", ["thumb.size", "space.md", "color.content.secondary", "color.content.tertiary", "color.border.subtle"], "DS23, RULES 9.3"),
    pressed: S("Grey fill.", ["color.surface.secondary"], "DS2 (case.css .medicine-item:active)"),
    focus: S("A 2 px outline in the focus colour with a 2 px gap.", RING, "DS2"),
    disabled: S("A disabled medicine: icon at 50 %, name struck through in secondary text; still opens Prescribe.", ["opacity.disabled", "color.content.secondary"], "DS23"),
    readOnly: S("No chevron, not tappable, secondary text.", ["color.content.secondary"], "DS23, RULES 9.3"),
  },
  option: {
    default: S("Title 16/24 semibold and a one-line description 14/20 secondary, full width, 48 minimum, 8 apart. Tapping applies the reason at once and the sheet closes.", ["color.content.primary", "color.content.secondary", "space.sm"], "components.css .tm-option, D-59"),
    pressed: S("Grey fill. New value approved 2026-12-01.", ["color.surface.secondary"], "DS26"),
    focus: S("A 2 px outline in the focus colour with a 2 px gap.", RING, "DS26, DS2"),
    disabled: NC,
    selected: NC,
  },
  link: {
    default: S("Brand colour, semibold, a 48-tall hit area centred on the text that adds no line height. Inside a sentence: regular weight, no enlarged hit area.", ["color.content.brand"], "RULES 9.1 (.tm-link), DS33"),
    pressed: NC,
    focus: S("A 2 px outline in the focus colour with a 2 px gap.", RING, "DS2, RULES 9.1"),
    disabled: S("Disabled text colour.", ["color.content.disabled"], "DS5, components.css .tm-link:disabled"),
  },
  sheet: {
    default: S("Page dimmed behind; rounded top corners, no drag handle; title 20/28 semibold left, ✕ right (48 target, glyph on the 16 margin); pinned actions. Closes with ✕, a tap outside or the phone's Back.", ["color.surface.primary", "radius.lg", "space.lg"], "RULES 9.4, DS31"),
    pressed: S("The ✕ is a quiet icon button: grey fill when pressed.", ["color.surface.secondary"], "DS2"),
    focus: S("The ✕ shows the 2 px focus outline. When the sheet closes, focus goes back to the control that opened it, or to the screen title if that control is gone (new value approved 2026-12-01).", RING, "DS31"),
    disabled: S("While an action is in progress the ✕ is greyed and nothing closes the sheet.", ["color.content.disabled"], "DS31 (D-81 F9)"),
  },
  srow: {   // k2: the Home summary row as a link ("Prescriptions written today" → Profile) is tappable (DS24; app/screens/home.css .srow--link)
    default: S("Summary row: label above, value below (DS24). As a link (Home \"Prescriptions written today\"): a chevron on the right and the whole row opens Profile. As plain data: no chevron, not tappable.", ["color.content.primary", "color.content.tertiary", "space.lg"], "DS24, home.css .srow--link"),
    pressed: NC,
    focus: S("The link row shows the 2 px focus outline with a 2 px gap.", RING, "DS2, home.css .srow--link:focus-visible"),
    disabled: NC,
  },
  wheel: {
    default: S("Two columns (hours, minutes) with a selection band; 1 px vertical divider in the centre of the band, 4 in from its top and bottom. Maximum 10 hours in total (minutes 0 at 10 h), or less if shift hours are sent.", ["color.border.default", "space.xs"], "DS32"),
    pressed: NC,
    focus: S("Each column is one adjustable control named by its column heading; swipe up / down steps one row and the new value is announced (new value approved 2026-12-01). The web uses a listbox per column.", [], "DS32"),
    disabled: NC,
  },
};
// Motion (DS3 + the animation table; toast stays 10 s, decision 3). All motion stops under reduce motion (o24).
export const MOTION = {
  sheet: { open: { duration: "tokens.duration.medium", easing: "tokens.easing.sheet" }, close: { duration: "tokens.duration.medium", easing: "tokens.easing.sheet" }, overlay: { duration: "tokens.duration.medium", easing: "tokens.easing.sheet" } },
  overlay: { fade: { duration: "tokens.duration.medium", easing: "tokens.easing.sheet" } },
  toast: { enter: { duration: "tokens.duration.medium", easing: "tokens.easing.standard", how: "fade, no slide" }, leave: { duration: "tokens.duration.medium", easing: "tokens.easing.standard", how: "fade, no slide" }, stay: { duration: "tokens.duration.toast", easing: "none", how: "10 seconds" } },
  toggle: { knob: { duration: "tokens.duration.fast", easing: "tokens.easing.standard", how: "slides" }, track: { duration: "tokens.duration.fast", easing: "tokens.easing.standard", how: "colour fades" } },
  wheel: { snap: { duration: "platform", easing: "platform", how: "the phone's own momentum and snap to one row" } },
  "case-skeleton": { pulse: { duration: "none", easing: "none", how: "static, no pulse" } },
  "case-skel": { pulse: { duration: "none", easing: "none", how: "static, no pulse" } },
  button: { colour: { duration: "tokens.duration.fast", easing: "tokens.easing.standard", how: "pressed / disabled colour change" }, spinner: { duration: "tokens.duration.spinner", easing: "linear", how: "one turn" } },
  spinner: { turn: { duration: "tokens.duration.spinner", easing: "linear", how: "one turn" } },
  "status-line": { spinner: { duration: "tokens.duration.spinner", easing: "linear", how: "one turn (\"Requesting…\")" } },
};
// extra states written from the answers (k2, Codex review 1): toggle on (= its measured "selected"), a closed case's card (DS5)
const EXTRA_SPEC = {
  toggle: { selected: S("On: brand track, the knob on the right. Announced as a switch that is on (DS14).", ["color.surface.brand.default", "color.surface.primary"], "DS13, DS14") },
  card: { readOnly: S("A closed case's card uses the read-only look: secondary text.", ["color.content.secondary"], "DS5, components.css .tm-row--readonly") },
};
const MOTION_NOTE ="All motion stops when the phone's reduce-motion setting is on (DECIDED o24).";

export function annotateBlocks(blocks, { ROOT, die, tokenNames }) {
  const layer = layerOf(ROOT, die);
  for (const b of blocks) {
    b.layer = layer(b.block);
    if (DS_LAYERS.includes(b.layer)) {
      const spec = INTERACTIVE[b.block];
      if (spec) { b.interactive = true; b.stateSpec = spec; }
      else {
        const toks = [...new Set(Object.values(b.parts).flatMap((p) => (p.states.default || Object.values(p.states)[0] || { styles: [] }).styles.flatMap((s) => s.tokens.map((t) => t.native)).filter(Boolean)))].sort();
        b.interactive = false;
        b.stateSpec = { default: { look: "As the screens draw it: see the parts below.", tokens: toks, source: "measured from the built screens" }, pressed: NC, focus: NC, disabled: NC,
          note: "Not tappable itself. Any button, chip or option inside it is its own block, with its own states." };
      }
    }
    if (DS_LAYERS.includes(b.layer)) {
      // k2 (Codex review 1): every extra state the screens draw (selected, error, read-only, busy) is written down too
      b.stateSpec = { ...b.stateSpec };
      if (EXTRA_SPEC[b.block]) for (const [k, v] of Object.entries(EXTRA_SPEC[b.block])) if (!b.stateSpec[k]) b.stateSpec[k] = v;
      const measured = [...new Set(Object.values(b.parts).flatMap((p) => Object.keys(p.states)))];
      for (const [key, re] of [["selected", /\bselected\b/], ["error", /\berror\b/], ["readOnly", /\bread-?only\b/], ["busy", /\bbusy\b/], ["disabled", /\bdisabled\b/]]) {
        const names = measured.filter((n) => re.test(n));
        if (!names.length || (b.stateSpec[key] && !(key === "disabled" && !b.interactive && b.stateSpec[key] === NC))) continue;
        const toks = [...new Set(Object.values(b.parts).flatMap((p) => names.flatMap((n) => (p.states[n]?.styles || []).flatMap((s) => s.tokens.map((t) => t.native)))).filter(Boolean))].sort();
        b.stateSpec[key] = { look: `As the screens draw it: see the parts' "${names.join("\", \"")}" state below.`, tokens: toks, source: "measured from the built screens" };
      }
    }
    if (MOTION[b.block]) { b.motion = MOTION[b.block]; b.motionNote = MOTION_NOTE; }
  }
  for (const k of [...Object.keys(INTERACTIVE), ...Object.keys(MOTION)]) if (!blocks.some((b) => b.block === k)) die(`kit data: block ${k} is not in the kit`);
  // every token named in a state or a motion exists
  for (const b of blocks) for (const st of Object.values(b.stateSpec || {})) if (st && st.tokens) for (const t of st.tokens) if (!tokenNames.has(t)) die(`kit data: ${b.block}: unknown token ${t}`);
  for (const m of Object.values(MOTION)) for (const e of Object.values(m)) for (const v of [e.duration, e.easing]) if (/^tokens\./.test(v) && !tokenNames.has(v)) die(`kit data: unknown motion token ${v}`);
  // renames and merges (decision 9): old names gone, targets and parts exist
  const BC = J(ROOT, "scripts/kit-changes/blocks.json");
  if (BC.renamed.length !== 4 || BC.merged.length !== 14) die("kit data: blocks.json must list 4 renames and 14 merges");
  for (const c of [...BC.renamed, ...BC.merged]) {
    if (blocks.some((b) => b.block === c.from)) die(`kit data: old block ${c.from} still in the kit`);
    const to = blocks.find((b) => b.block === c.to); if (!to) die(`kit data: ${c.from} → ${c.to}: no such block`);
    for (const [op, tp] of Object.entries(c.parts)) { const [tb, part] = tp.split("."); if (tb !== c.to || !to.parts[part]) die(`kit data: ${c.from}.${op} → ${tp}: no such part`); }
  }
  return blocks;
}

// ---------------------------------------------------------------------------------------------------------------------
// Messages: the 9 deprecated keys stay in this kit's messages.ts (decision 10); the backend / app map (decision 11, D-120)
// ---------------------------------------------------------------------------------------------------------------------
const APP_KEYS = new Set(["signin.empty", "signin.short", "signin.long", "signin.prefix", "otp.empty", "otp.short", "common.fallback"]);
export function kitMessages(ROOT, messagesTs, current, die) {
  const D = J(ROOT, "scripts/kit-changes/messages-deprecated.json"), v1 = J(ROOT, "scripts/kit-changes/v1.json").messages;
  const keys = Object.keys(D.keys);
  if (keys.length !== 9) die("kit data: messages-deprecated.json must list the 9 removed keys");
  for (const k of keys) { if (k in current) die(`kit data: deprecated key ${k} is back in messages.json`); if (typeof v1[k] !== "string") die(`kit data: ${k} has no 10 Nov wording`); }
  const at = messagesTs.indexOf("\n} as const;");
  if (at < 0) die("kit data: messages.ts shape changed");
  const extra = keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(v1[k])}`).join(",\n");
  const ts = messagesTs.slice(0, at) + ",\n" + extra + messagesTs.slice(at);
  const all = [...Object.keys(current), ...keys];
  const source = Object.fromEntries(all.map((k) => [k, /offline/i.test(k) || APP_KEYS.has(k) ? "app" : "backend"]));
  for (const k of APP_KEYS) if (!(k in current)) die(`kit data: app-side key ${k} not in messages.json`);
  const deprecated = Object.fromEntries(keys.map((k) => [k, { replacedBy: D.keys[k].replacedBy, note: D.keys[k].note, removeIn: D.removeIn }]));
  const about = "Who sends each text (D-120). \"backend\": the backend sends it (messages.ts is the reference wording, under the same key). \"app\": the app keeps it (offline messages, phone-number and OTP format errors, and the generic fallback common.fallback shown when a message is missing or a call fails). deprecated: keys kept for this kit only, with what replaces them; removed in the next kit.";
  const json = JSON.stringify({ about, source, deprecated }, null, 1) + "\n";
  const sts = `// Generated with the kit. Plain data: who sends each text (D-120), and the copy keys kept for this kit only.\n// "backend" = sent by the backend (messages.ts is the reference wording); "app" = kept in the app (offline, number / OTP format errors, the generic fallback).\nexport const messageSource = ${JSON.stringify(source, null, 2)} as const;\nexport const deprecatedMessages = ${JSON.stringify(deprecated, null, 2)} as const;\n`;
  return { ts, json, sts, source, deprecated };
}

// ---------------------------------------------------------------------------------------------------------------------
// DECIDED / OPEN: DS1–DS34 quoted from the approved answers, with the final page's changes (decisions 2, 3, 5, 11)
// ---------------------------------------------------------------------------------------------------------------------
const TIDY = [
  [/\*\*\[RECOMMENDED — new value\]\*\*/g, "**New value (approved 2026-12-01)**"],
  [/F6 \(Apurva, 2026-12-01\)/g, "Product decision, 2026-12-01"],
  [/, F2\b/g, ""], [/\(F1\)/g, ""],
  [/\bApurva and Claude\b/g, "Truemeds"],
  // "order" is kept for the customer's order only (kit wording rule, H23)
  [/\bin the same order\b/g, "in the same sequence"], [/the words and the order don't/g, "the words and their sequence don't"],
];
const tidy = (s) => TIDY.reduce((t, [a, b]) => t.replace(a, b), s).replace(/\s+([.,;])/g, "$1").trim();
// decision 3 / row 2: what changes from the drafted answers
const WEB_DONE = " (done on the web, 2026-12-01)";
const OVERRIDE = {
  // k2 (Codex review 7): the answer was drafted before this release's two open items
  DS1: (a) => a.replace("The only open item is **o27**:", "Before this release the only open item was **o27**:").replace("look the same either way.", "look the same either way. Nothing else is open for the design system."),
  DS3: (a) => a.replace(/^See \*\*Animations\*\* below\.$/, "The animation table, one line each:").replace(/^Animations section$/, "The animation table (approved 2026-12-01)"),
  DS14: (a) => a.replace("we fix it on our side.)", "fixed on the web, 2026-12-01.)"),
  DS30: (a) => a.replace("We fix it on our side.)", "Fixed on the web, 2026-12-01.)").replace("The web clamps silently today.", "The web clamped silently before 2026-12-01."),
  DS21: (a) => a.replace(/`duration\.toast` = 4000 ms/g, "`duration.toast` = 10000 ms (10 seconds)").replace(/A token for the 4 s/g, "A token for how long a toast stays").replace(/`toastDuration: 4000`/g, "`toastDuration: 10000`").replace(/^4 s: /, "Duration: ").replace("(One old 8 is left in `app/screens/case.css:56`, overridden by `task-gaps.css:29`. We remove it on our side.)", "(The web's leftover 8 offset was removed" + WEB_DONE.replace(" (", ", ").replace(")", ".)")),
  DS23: (a) => a.replace(/Bug: `app\/screens\/parts\.js:80` \(`case\.editMedicine`\)\./, "Bug: `app/screens/parts.js:80` (`case.editMedicine`), fixed on the web, 2026-12-01.").replace(/\*\*Hint wording: see Needs Apurva\.\*\*/, "**Hint:** \"Opens Prescribe.\" (new key `case.editMedicineHint`, sent by the backend like every other message, D-120)."),
  DS31: (a) => a.replace("The web doesn't move focus back on close yet. We add it to the web too.", "Focus return is done on the web too (2026-12-01).").replace(/Swipe-down: \*\*see Needs Apurva\.\*\*/, "A sheet closes with ✕, a tap outside or the phone's Back."),
};
function parseRow(line) { return line.split("|").slice(1, -1).map((c) => c.trim()); }
export function dsDocs({ ROOT, quote, die }) {
  const file = path.join(ROOT, "docs/proposals/2026-12-01-ds-answers-draft.md");
  const whole = fs.readFileSync(file, "utf8"), from = whole.indexOf("## Answers DS1–DS34");
  if (from < 0) die("kit data: the answers file has no '## Answers DS1–DS34' section");
  const text = whole.slice(from);
  const items = [];
  const rows = text.split("\n").filter((l) => /^\| \*\*DS\d+\*\* \|/.test(l) && parseRow(l).length === 5);
  if (rows.length !== 34) die(`kit data: expected 34 DS answer rows, found ${rows.length}`);
  const anim = text.split("\n").filter((l) => /^\| [A-Z]/.test(l) && /duration|Static|platform/i.test(l) && parseRow(l).length === 4 && !/^\| Animation /.test(l));
  if (anim.length !== 9) die(`kit data: expected 9 animation rows, found ${anim.length}`);
  for (const l of [...rows, ...anim]) quote("dsAnswers", l);
  for (const l of rows) {
    const [idc, q, ans, src, why] = parseRow(l);
    const n = Number(idc.replace(/\D/g, "")), DS = `DS${n}`, id = `ds-${String(n).padStart(2, "0")}`;
    const fix = OVERRIDE[DS] || ((x) => x);
    const a = [{ src: tidy(fix(src)), text: tidy(fix(ans)) }, { src: DS, text: `Why: ${tidy(fix(why))}` }];
    if (n === 3) for (const r of anim) {
      let [what, dur, eas, s] = parseRow(r);
      if (/How long a toast stays/.test(what)) { dur = "**`duration.toast` = 10000** (new token, 10 seconds)"; s = "**New value (approved 2026-12-01)**. Decision 3 of the kit release: 10 s, not 4."; }
      a.push({ src: tidy(s), text: tidy(`${what}: ${dur} · ${eas}`) });
    }
    if (n === 3) a.push({ src: "o24", text: "All motion stops when the phone's reduce-motion setting is on, including every row above." });
    const refs = [...new Set((src + " " + ans).match(/D-\d+/g) || [])];
    items.push({ id, journey: "Design system (DS1–DS34)", topic: DS, q: `${DS} · ${tidy(fix(q))}`, a, refs });
  }
  // backend question 1 (decision 11, D-120)
  items.push({ id: "be-01", journey: "Backend wording", topic: "Missing text", q: "If the backend sends no text, does the app show the generic fallback or the reference wording?",
    a: [{ src: "D-120", text: "The generic fallback, \"Something went wrong. Try again.\" (`common.fallback`), when a message is missing or a call fails. The kit's wording ships inside the app only for a first open with no connection; after that the app uses the last wording it downloaded. Offline messages and the phone-number and OTP format errors are always app-side." },
      { src: "foundation/message-source.ts", text: "Each key is marked \"backend\" or \"app\" as plain data (`messageSource`)." }], refs: ["D-120"] });
  // backend question 2: the text format, decided 2026-12-02 (D-123); the earlier open items o28 / o29 are closed
  items.push({ id: "be-02", journey: "Backend wording", topic: "Text format", q: "Does the backend send finished text, or templates with {placeholders} that the app fills in?",
    a: [{ src: "D-123", text: "**Templates.** The backend sends each message as a template under its key in `messages.ts`, for example \"Prescription {n} of {total}\"; the app fills in the `{placeholders}`. The app downloads all wording when it opens and keeps the last copy, so the same template serves every case." },
      { src: "D-123", text: "Counts: where the wording for 1 differs, it has its own key ending in `One` (for example `otp.triesLeftOne`, \"Wrong code. 1 try left.\"); the app picks that key when the number is 1. Keys and placeholders are the ones in this kit." }], refs: ["D-120", "D-123"] });
  const open = [];
  return { items, open };
}
export const EXTRA_JOURNEYS = ["Design system (DS1–DS34)", "Backend wording"];
