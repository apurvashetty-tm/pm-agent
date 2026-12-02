#!/usr/bin/env node
// Close-up pictures of the tappable blocks (kit release, decision 7, run k2 2026-12-01).
//   node scripts/build-closeups.mjs        → scripts/kit-changes/closeups/<block>_<state>.png + closeups.json
// Generated from the built prototype (app/), never drawn: each shot opens a real state (?s=<id>, the kit build's capture
// mode, fixed clock, 390 × 844 at 2×), finds the block, and crops it with 8 px around it. Pressed and focus are forced
// with Chrome DevTools (CSS.forcePseudoState: :active, :focus, :focus-visible, :focus-within), so the app's own CSS
// rules draw them. Where no approved state shows a state (e.g. a disabled link), the shot sets the attribute or class
// the app uses for it ("set" in closeups.json) — still the app's CSS, no image editing.
// build-handoff.mjs copies these into handoff/components/pictures/ and links them from each block spec.
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import url from "node:url";
import { createRequire } from "node:module";
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "scripts/kit-changes/closeups");
const require = createRequire(path.join(ROOT, "tests/package.json"));
const { chromium } = require("playwright");
const PAD = 8, SCALE = 2;

// block, state (file name: <block>_<state>.png), variant, source state, selector (+ optional text), what to force or set
const A = ["active"], F = ["focus", "focus-visible"];
const SHOTS = [
  // button: primary / secondary / quiet / destructive / on-dark (call end: no state of the built app shows it; see calling-flow/)
  { block: "button", state: "primary-default", variant: "primary", from: "sign-in_default", sel: ".login-submit" },
  { block: "button", state: "primary-pressed", variant: "primary", from: "sign-in_default", sel: ".login-submit", force: A },
  { block: "button", state: "primary-focus", variant: "primary", from: "sign-in_default", sel: ".login-submit", force: F },
  { block: "button", state: "primary-disabled", variant: "primary", from: "otp_code-expired", sel: "#b" },
  { block: "button", state: "primary-busy", variant: "primary", from: "sign-in_sending", sel: ".login-submit" },
  { block: "button", state: "secondary-default", variant: "secondary", from: "home_active", sel: "#add" },
  { block: "button", state: "secondary-pressed", variant: "secondary", from: "home_active", sel: "#add", force: A },
  { block: "button", state: "secondary-focus", variant: "secondary", from: "home_active", sel: "#add", force: F },
  { block: "button", state: "secondary-disabled", variant: "secondary", from: "home_offline", sel: "#add" },
  { block: "button", state: "quiet-default", variant: "quiet", from: "offer_face-id", sel: "#not-now" },
  { block: "button", state: "quiet-pressed", variant: "quiet", from: "offer_face-id", sel: "#not-now", force: A },
  { block: "button", state: "quiet-focus", variant: "quiet", from: "offer_face-id", sel: "#not-now", force: F },
  { block: "button", state: "quiet-disabled", variant: "quiet", from: "offer_enabling", sel: "#not-now" },
  { block: "button", state: "quiet-busy", variant: "quiet", from: "home_stop-pending", sel: ".tm-btn--quiet.tm-btn--lg", text: "Ending" },
  { block: "button", state: "destructive-default", variant: "destructive", from: "home_end-confirmation", sel: ".tm-btn--destructive" },
  { block: "button", state: "destructive-pressed", variant: "destructive", from: "home_end-confirmation", sel: ".tm-btn--destructive", force: A },
  { block: "button", state: "destructive-focus", variant: "destructive", from: "home_end-confirmation", sel: ".tm-btn--destructive", force: F },
  { block: "button", state: "destructive-disabled", variant: "destructive", from: "home_end-confirmation", sel: ".tm-btn--destructive", set: { attr: "disabled" } },
  { block: "button", state: "on-dark-default", variant: "on-dark", from: "a-rx-viewer", sel: ".rx-ctrl-btn", text: "Zoom out", label: true },
  { block: "button", state: "on-dark-pressed", variant: "on-dark", from: "a-rx-viewer", sel: ".rx-ctrl-btn", text: "Zoom out", label: true, force: A },
  { block: "button", state: "on-dark-focus", variant: "on-dark", from: "a-rx-viewer", sel: ".rx-ctrl-btn", text: "Zoom out", label: true, force: F },
  { block: "button", state: "on-dark-disabled", variant: "on-dark", from: "a-rx-viewer", sel: ".rx-ctrl-btn", text: "Zoom out", label: true, tapUntilDisabled: true, why: "Zoom out tapped down to the 50 % limit (DS30): the app disables it there" },
  // chip (every chip is lg, DS12)
  { block: "chip", state: "default", from: "home_setup-wheel", sel: ".tm-chip:not([aria-pressed=true])" },
  { block: "chip", state: "pressed", from: "home_setup-wheel", sel: ".tm-chip:not([aria-pressed=true])", force: A },
  { block: "chip", state: "focus", from: "home_setup-wheel", sel: ".tm-chip:not([aria-pressed=true])", force: F },
  { block: "chip", state: "selected", from: "home_setup-wheel", sel: ".tm-chip[aria-pressed=true]" },
  { block: "chip", state: "disabled", from: "home_adding", sel: ".tm-chip:disabled:not([aria-pressed=true])" },
  // toggle (pressed: no change; focus: the platform's own indicator, no design-system look)
  { block: "toggle", state: "off", from: "d-alt-days", sel: "#ps-sos" },
  { block: "toggle", state: "on", from: "home_profile", sel: ".tm-toggle" },
  { block: "toggle", state: "on-disabled", from: "home_profile", sel: ".tm-toggle", set: { attr: "disabled" }, why: "Profile “Faster sign-in” while it saves" },
  { block: "toggle", state: "off-disabled", from: "d-alt-days", sel: "#ps-sos", set: { attr: "disabled" } },
  // field (pressed: no change)
  { block: "field", state: "default", from: "sign-in_default", sel: ".tm-field" },
  { block: "field", state: "focus", from: "sign-in_default", sel: ".tm-field", focusWithin: ".tm-field__control" },
  { block: "field", state: "error", from: "sign-in_too-short", sel: ".tm-field" },
  { block: "field", state: "disabled", from: "sign-in_default", sel: ".tm-field", set: { cls: "tm-field--disabled", inputDisabled: true } },
  { block: "field", state: "read-only", from: "a-confirm-busy", sel: ".tm-field--readonly" },
  // OTP boxes (pressed: no change)
  { block: "otp-slots", state: "default", from: "otp_default", sel: ".tm-otp-slots", blur: true, why: "the screen opens with the code focused; blurred to show the resting look" },
  { block: "otp-slots", state: "focus", from: "otp_default", sel: ".tm-otp-slots", focusWithin: ".tm-otp-slots" },
  { block: "otp-slots", state: "filled", from: "otp_couldnt-verify", sel: ".tm-otp-slots" },
  { block: "otp-slots", state: "error", from: "otp_wrong-code", sel: ".tm-otp-slots" },
  { block: "otp-slots", state: "disabled", from: "otp_locked", sel: ".tm-otp-slots" },
  // list row (medicine row) and the Home link row
  { block: "row", state: "default", from: "a-top", sel: ".medicine-item" },
  { block: "row", state: "pressed", from: "a-top", sel: ".medicine-item", force: A },
  { block: "row", state: "focus", from: "a-top", sel: ".medicine-item", force: F },
  { block: "row", state: "disabled", from: "s-medicine-disabled", sel: ".medicine-item.disabled", text: "Amlodipine" },
  { block: "row", state: "read-only", from: "a-confirm-busy", sel: ".medicine-item" },
  { block: "srow", state: "default", from: "home_active", sel: "#home-rx" },
  { block: "srow", state: "focus", from: "home_active", sel: "#home-rx", force: F },
  // option row (disabled and selected: no change)
  { block: "option", state: "default", from: "s7d-unavailable-sheet", sel: ".tm-option" },
  { block: "option", state: "pressed", from: "s7d-unavailable-sheet", sel: ".tm-option", force: A },
  { block: "option", state: "focus", from: "s7d-unavailable-sheet", sel: ".tm-option", force: F },
  // link (pressed: no change)
  { block: "link", state: "default", from: "otp_default", sel: ".tm-link", text: "Change" },
  { block: "link", state: "focus", from: "otp_default", sel: ".tm-link", text: "Change", force: F },
  { block: "link", state: "disabled", from: "otp_code-expired", sel: ".tm-link", text: "Resend code", set: { attr: "aria-disabled" }, why: "no approved state disables a link" },
  { block: "link", state: "inline-default", from: "sign-in_couldnt-send", sel: ".tm-link", text: "Sign up" },
  // sheet ✕
  { block: "sheet", state: "close-default", from: "home_end-confirmation", sel: ".tm-sheet__close" },
  { block: "sheet", state: "close-pressed", from: "home_end-confirmation", sel: ".tm-sheet__close", force: A },
  { block: "sheet", state: "close-focus", from: "home_end-confirmation", sel: ".tm-sheet__close", force: F },
  { block: "sheet", state: "close-disabled", from: "home_adding", sel: ".tm-sheet__close" },
];
export { SHOTS };

const TYPES = { ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json" };
async function main() {
  const APP = path.join(ROOT, "app");
  const srv = http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(new URL(q.url, "http://x").pathname)); const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p;
    if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, "127.0.0.1");
  await new Promise((ok) => srv.on("listening", ok));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const index = [];
  for (const s of SHOTS) {
    const pg = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SCALE });
    const errs = []; pg.on("pageerror", (e) => errs.push(e.message));
    await pg.clock.setFixedTime(new Date("2026-10-28T15:00:00"));
    await pg.goto(`${base}?capture=1&s=${s.from}&w=390`);
    await pg.evaluate(() => document.fonts && document.fonts.ready);
    await pg.waitForTimeout(450);
    await pg.evaluate(() => { const top = setTimeout(() => {}, 0); for (let i = Math.max(0, top - 5000); i <= top + 50; i++) { clearTimeout(i); clearInterval(i); } });
    if (errs.length) throw new Error(`${s.from}: page errors ${errs}`);
    const found = await pg.evaluate((s) => {
      const vis = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
      const txt = (el) => ((s.label ? el.getAttribute("aria-label") : "") || el.innerText || el.getAttribute("aria-label") || "").trim();
      const el = [...document.querySelectorAll(s.sel)].filter(vis).find((e) => !s.text || txt(e).startsWith(s.text));
      if (!el) return null;
      el.setAttribute("data-k2-shot", "1");
      if (s.set?.attr === "disabled") el.disabled = true;
      if (s.set?.attr === "aria-disabled") el.setAttribute("aria-disabled", "true");
      if (s.set?.cls) el.classList.add(s.set.cls);
      if (s.set?.inputDisabled) el.querySelectorAll("input, textarea").forEach((i) => { i.disabled = true; });
      if (s.blur && document.activeElement) document.activeElement.blur();
      el.scrollIntoView({ block: "center", inline: "nearest" });
      if (s.focusWithin) { const t = el.matches(s.focusWithin) ? el : el.querySelector(s.focusWithin); t.setAttribute("data-k2-within", "1"); }
      return { text: txt(el).replace(/\s+/g, " ").slice(0, 60), cls: el.className };
    }, s);
    if (!found) throw new Error(`${s.block}_${s.state}: no "${s.sel}"${s.text ? ` «${s.text}»` : ""} in ${s.from}`);
    // tap the real control until the app disables it (e.g. Zoom out at the 50 % limit), then check it really is disabled
    let taps = 0;
    if (s.tapUntilDisabled) {
      const loc = pg.locator("[data-k2-shot]");
      while (taps < 20 && !(await loc.isDisabled())) { await loc.click(); taps++; await pg.waitForTimeout(80); }
      if (!(await loc.isDisabled())) throw new Error(`${s.block}_${s.state}: still enabled after ${taps} taps`);
      await pg.mouse.move(0, 0);   // no hover look on the shot
      await pg.evaluate(() => document.activeElement && document.activeElement.blur());
    }
    // force the pseudo-classes through DevTools so the app's own :active / :focus-visible / :focus-within rules apply
    if (s.force || s.focusWithin) {
      const cdp = await pg.context().newCDPSession(pg);
      await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
      const { root } = await cdp.send("DOM.getDocument", { depth: -1 });
      if (s.force) { const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: "[data-k2-shot]" }); await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: s.force }); }
      if (s.focusWithin) { const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: "[data-k2-within]" }); await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: ["focus-within"] }); }
    }
    await pg.waitForTimeout(350);   // let colour transitions (duration.fast) finish
    const r = await pg.evaluate(() => { const b = document.querySelector("[data-k2-shot]").getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; });
    const clip = { x: Math.max(0, r.x - PAD), y: Math.max(0, r.y - PAD) };
    clip.width = Math.min(390, r.x + r.w + PAD) - clip.x; clip.height = Math.min(844, r.y + r.h + PAD) - clip.y;
    const file = `${s.block}_${s.state}.png`;
    await pg.screenshot({ path: path.join(OUT, file), clip });
    index.push({ block: s.block, state: s.state, ...(s.variant ? { variant: s.variant } : {}), file, from: s.from, element: found.text,
      ...(s.force ? { forced: s.force.map((p) => `:${p}`) } : {}), ...(s.focusWithin ? { forced: [":focus-within"] } : {}),
      ...(s.set ? { set: s.set.attr ? (s.set.attr === "disabled" ? "disabled" : 'aria-disabled="true"') : `class ${s.set.cls}${s.set.inputDisabled ? " + input disabled" : ""}` } : {}),
      ...(s.blur ? { set: "focus removed (blur)" } : {}), ...(taps ? { set: `tapped ${taps}× until the app disabled it` } : {}), ...(s.why ? { why: s.why } : {}), size: { w: Math.round(clip.width * SCALE), h: Math.round(clip.height * SCALE) } });
    await pg.close();
    process.stdout.write(".");
  }
  fs.writeFileSync(path.join(OUT, "closeups.json"), JSON.stringify({ about: "Close-ups of the tappable blocks (decision 7), generated by scripts/build-closeups.mjs from the built prototype at 2×, 8 px around the block. forced = pseudo-classes forced with Chrome DevTools (the app's own CSS draws them); set = the attribute or class the app uses for that state, set on the real element where no approved state shows it.", scale: SCALE, pad: PAD, shots: index }, null, 1) + "\n");
  console.log(`\n${index.length} close-ups → ${path.relative(ROOT, OUT)}`);
  await browser.close(); srv.close();
}
if (process.argv[1] && path.resolve(process.argv[1]) === url.fileURLToPath(import.meta.url)) await main();
