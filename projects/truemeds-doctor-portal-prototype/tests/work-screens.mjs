// D-20, D-25, D-30, D-110, D-111: overlays keep focus inside, focus returns to the medicine's row, the On prescription band flashes,
// the Rx viewer's ✕ keeps its 48 target, the SOS label keeps its target, Duration numbers are 1–12 for every unit.
import { chromium } from "playwright";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import url from "node:url";
const APP = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../app");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".png": "image/png" };
const srv = http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(new URL(q.url, "http://x").pathname).replace(/\/$/, "/index.html"));
  if (!p.startsWith(APP) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { "Content-Type": T[path.extname(p)] || "application/octet-stream" }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
const base = `http://127.0.0.1:${srv.address().port}/`;
let pass = 0, n = 0; const ok = (name, v, d = "") => { n++; if (v) pass++; console.log(`${v ? "PASS" : "FAIL"} ${name} ${d}`); };
const open = async (q, w = 360, h = 640) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(base + q); await p.waitForTimeout(700); return p; };
{
  const p = await open("?s=t01-ready", 1280, 900);
  await p.locator('[data-med-id="2"]').click(); await p.waitForTimeout(200);
  ok("case behind Prescribe is inert", await p.evaluate(() => document.querySelector("#case-scroll").inert && document.querySelector("#case-head").inert && document.querySelector("#case-actionbar").inert));
  await p.locator("#ps-card-schedule").getByRole("button", { name: "Weekly" }).click();
  ok("On prescription band flashes on a change", await p.evaluate(() => document.querySelector("#ps-rx").classList.contains("is-changed")));
  await p.locator(".ps-dur-toggle").click();
  const nums = () => p.evaluate(() => [...document.querySelectorAll("#ps-dur-panel .ps-grid button")].map((x) => x.textContent).join(" "));
  for (const u of ["Days", "Weeks", "Months"]) { await p.locator("#ps-dur-panel").getByRole("button", { name: u, exact: true }).click(); ok(`Duration numbers ${u}`, (await nums()) === "1 2 3 4 5 6 7 8 9 10 11 12", await nums()); }
  await p.locator("#ps-disable-btn").click();
  ok("Prescribe behind its sheet is inert", await p.evaluate(() => document.querySelector("#ps-body").inert && !document.querySelector(".tm-sheet").closest("[inert]")));
  await p.locator(".tm-sheet__close").click();
  ok("closing the sheet frees Prescribe", await p.evaluate(() => !document.querySelector("#ps-body").inert));
  await p.locator("#ps-prescribe").click(); await p.waitForTimeout(200);
  ok("focus returns to the medicine's row", await p.evaluate(() => document.activeElement.dataset.medId === "2"), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)));
  ok("case is usable again", await p.evaluate(() => !document.querySelector("#case-scroll").inert));
  await p.close();
}
for (const [w, h] of [[360, 640], [390, 844]]) {
  const p = await open(`?capture=1&s=a-rx-viewer&w=${w}`, w, h);
  ok(`Rx viewer ✕ keeps its 48 target (rounded corners excluded) @${w}`, await p.evaluate(() => { const c = document.querySelector("#rx-overlay-close"), r = c.getBoundingClientRect(); return r.height >= 47.5 && [[.5, .05], [.5, .5], [.5, .95], [.05, .5], [.95, .5]].every(([x, y]) => c.contains(document.elementFromPoint(r.left + r.width * x, r.top + r.height * y))); }));
  ok(`Rx viewer tools are tappable @${w}`, await p.evaluate(() => [...document.querySelectorAll(".rx-ctrl-btn")].every((c) => { const r = c.getBoundingClientRect(); return c.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); })));
  await p.close();
  const q = await open(`?capture=1&s=a-long-content&w=${w}`, w, h);
  ok(`Help keeps its 48 target beside a two-line name @${w}`, await q.evaluate(() => { const c = document.querySelector("#ch-help"), r = c.getBoundingClientRect(); return [.05, .5, .95].every((y) => c.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height * y))); }));
  await q.close();
}
{
  const p = await open("?capture=1&s=e-availability-ended&w=360");
  ok("closed case says availability has ended", (await p.locator("#case-actionbar").innerText()).includes("Your availability has ended."));
  await p.close();
  const q = await open("?capture=1&s=d-error-other&w=360");
  ok("Other dose error is linked to its field", await q.evaluate(() => { const i = document.querySelector("#ps-other"); return i.getAttribute("aria-invalid") === "true" && !!document.getElementById(i.getAttribute("aria-describedby")); }));
  await q.close();
}
{ // D-112: a new OTP sign-in opens a fresh Home, never an old session's "availability ended"
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  await p.goto(base + "?s=home_idle-expired"); await p.waitForTimeout(700);
  const stale = await p.evaluate(() => document.body.textContent.includes("Your availability ended"));
  await p.goto(base); await p.waitForTimeout(700);
  await p.fill("#tm-login-mobile", "9876543210"); await p.click(".login-submit"); await p.waitForTimeout(2500);
  await p.focus("#c"); for (const d of "1234") await p.keyboard.press(d); await p.click("#b"); await p.waitForTimeout(2500);
  const nn = p.getByRole("button", { name: "Not now" }); if (await nn.count()) { await nn.first().click(); await p.waitForTimeout(800); }
  const home = await p.evaluate(() => { const t = document.querySelector("#screen").innerText; return { t, setup: t.includes("Start taking cases") }; });
  ok("new OTP sign-in opens a fresh Home (no old 'availability ended')", stale && home.setup && !home.t.includes("availability ended") && !home.t.includes("ended your availability"), JSON.stringify({ stale, setup: home.setup }));
  await ctx.close();
}
{ // D-115: Add time always works; nothing more fits → it says why. Shift hours only when sent (none → 24×7).
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  await p.goto(base + "?s=home_active"); await p.waitForTimeout(800);
  const bar = () => p.evaluate(() => (document.querySelector("#screen .footer")?.innerText || "").replace(/\s+/g, " "));
  const add = async (chip) => { await p.locator("#add").click(); await p.waitForTimeout(250);
    await p.locator(".tm-sheet").getByRole("button", { name: chip, exact: true }).click();
    await p.locator(".tm-sheet [data-confirm]").click(); await p.waitForTimeout(2500); };
  for (const c of ["3 hours", "3 hours", "3 hours", "15 min", "15 min"]) await add(c);   // 30 min + 9 h 30 = 10 h
  const enabled = await p.locator("#add").isEnabled();
  await p.locator("#add").click(); await p.waitForTimeout(300);
  const msg = await bar(); const sheetOpen = await p.locator(".tm-sheet").count();
  ok("Add time stays tappable at the 10-hour limit and says why", enabled && !sheetOpen && msg.includes("You can be available for up to 10 hours at a time."), msg.slice(0, 120));
  // shift hours: unit check (overnight crosses midnight) + a live tap outside the shift
  const unit = await p.evaluate(async () => { const { shiftNow } = await import("./core/session.js");
    const at = (h, m = 0) => new Date(2026, 10, 26, h, m).getTime(), H = 3600000;
    const a = shiftNow("10pm-6am", at(23)), b = shiftNow("10pm-6am", at(3)), c = shiftNow("10pm-6am", at(12)), d = shiftNow("none", at(12)), e = shiftNow("10am-10pm", at(21, 30));
    return a.inShift && a.endsAt === at(6) + 24 * H && b.inShift && b.endsAt === at(6) && !c.inShift && c.startsAt === at(22) && d === null && e.inShift && e.endsAt === at(22); });
  ok("shift hours: overnight shift crosses midnight; none sent = no limit", unit);
  await ctx.close();
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 } }); const q = await c2.newPage();
  await q.goto(base + "?s=home_setup-wheel"); await q.waitForTimeout(800);
  const hr = new Date().getHours(); const outside = hr >= 10 && hr < 22 ? "10pm-6am" : "10am-10pm";
  await q.evaluate((x) => { const s = { ...window.__tm.store.get().story, shift: x }; window.__tm.store.set({ story: s }); }, outside);
  await q.getByRole("button", { name: "Set availability" }).click(); await q.waitForTimeout(400);
  const m2 = await q.evaluate(() => (document.querySelector("#screen .footer")?.innerText || "").replace(/\s+/g, " "));
  ok("outside the shift, Set availability says when cases start and starts nothing", /Cases are assigned from \d{1,2}:00 (AM|PM)\./.test(m2) && !(await q.locator("#home-time").count()), m2.slice(0, 120));
  await c2.close();
}
{ // D-116: phone back while the case loads opens "Leave this case?" (Release case); no Back button on screen
  const p = await open("?s=a-loading", 390, 844);
  const noBtn = !(await p.locator("#case-head [aria-label='Back'], #case-head .tm-btn--icon[aria-label*='Back']").count());
  await p.evaluate(() => { history.pushState({ t: 1 }, "", location.href); history.back(); }); await p.waitForTimeout(500);
  const t = await p.evaluate(() => document.querySelector(".tm-sheet")?.innerText || "");
  ok("phone back while loading opens the Release case sheet", noBtn && /Release case/.test(t), t.slice(0, 80).replace(/\n/g, " | "));
  await p.close();
}
{ // D-117: a Super Doctor unassigns — before Call patient → Home with the notice, availability running; never during a live call
  const p = await open("?s=t01-ready", 390, 844);
  await p.evaluate(() => { const s = { ...window.__tm.store.get().story, unassign: "before-call" }; window.__tm.store.set({ story: s }); window.__tm.clock.fastForward(6000); });
  await p.waitForTimeout(800);
  const home = await p.evaluate(() => ({ url: location.search, note: document.querySelector(".entry-panel .tm-notice")?.innerText || "", timer: !!document.querySelector("#home-time") }));
  ok("unassigned before Call patient: Home with the notice, availability still running", home.note.includes("You’ve been unassigned from your last case.") && home.timer, JSON.stringify(home).slice(0, 140));
  await p.getByRole("button", { name: "Request a case" }).click(); await p.waitForTimeout(300);
  const gone = !(await p.evaluate(() => (document.querySelector(".entry-panel .tm-notice")?.innerText || "").includes("unassigned")));
  ok("the unassigned notice goes when the doctor taps Request a case", gone);
  await p.close();
  const q = await open("?s=t02-calling", 390, 844);
  await q.evaluate(() => { const s = { ...window.__tm.store.get().story, unassign: "before-call" }; window.__tm.store.set({ story: s }); window.__tm.clock.fastForward(6000); });
  await q.waitForTimeout(800);
  const still = await q.evaluate(() => !!document.querySelector("#case-head") && !document.querySelector("#home-time"));
  ok("no unassign once Call patient was tapped (calling stays on the case)", still);
  await q.close();
  const r = await open("?s=s7b-still-on-call", 390, 844);
  await r.evaluate(() => { const s = { ...window.__tm.store.get().story, unassign: "when-stuck" }; window.__tm.store.set({ story: s }); });
  await r.waitForTimeout(800);
  const stuck = await r.evaluate(() => (document.querySelector(".entry-panel .tm-notice")?.innerText || "").includes("unassigned"));
  ok("stuck call (Still on the call?) can be unassigned → Home with the notice", stuck);
  await r.close();
}
{ // D-119: several prescriptions in one viewer — PDF, handwritten photo, strip photo; Previous / Next under the document, ends disabled
  const p = await open("?s=a-rx-viewer-several", 390, 844);
  const read = () => p.evaluate(() => ({ t: document.querySelector("#rx-overlay-title").textContent,
    look: document.querySelector(".rx-paper-hand") ? "hand" : document.querySelector(".rx-paper-strip") ? "strip" : "pdf",
    prev: document.querySelector(".rx-nav--prev").disabled, next: document.querySelector(".rx-nav--next").disabled }));
  const a = await read(); await p.getByRole("button", { name: "Next prescription" }).click(); const b2 = await read();
  await p.getByRole("button", { name: "Previous prescription" }).click(); await p.getByRole("button", { name: "Previous prescription" }).click(); const c3 = await read();
  ok("several prescriptions: 2 of 3 (handwritten photo) → Next 3 of 3 (strip) → Previous ×2 → 1 of 3 (PDF); ends disabled",
    a.t === "Prescription 2 of 3" && a.look === "hand" && !a.prev && !a.next && b2.t === "Prescription 3 of 3" && b2.look === "strip" && b2.next && c3.t === "Prescription 1 of 3" && c3.look === "pdf" && c3.prev, JSON.stringify([a, b2, c3]).slice(0, 200));
  const formOk = await p.evaluate(async () => { const { caseFor } = await import("./data/cases.js"); return ["cat4", "pilot_ha_free", "pilot_no_ha_free"].every((s) => { const c = caseFor(s, "two-prescriptions"); const st = c.rxDocs[2]; const m = c.medicines.find((x) => x.id === st.meds[0]); return c.rxDocs.length === 3 && ["tablet", "capsule"].includes(m.form); }); });
  ok("several prescriptions in every scenario; the strip is always a tablet or capsule", formOk);
  await p.close();
  const q = await open("?s=a-rx-viewer", 390, 844);
  const single = await q.evaluate(() => ({ t: document.querySelector("#rx-overlay-title").textContent, nav: !!document.querySelector(".rx-nav-bar") }));
  ok("one prescription: title \"Prescription\", no Previous / Next", single.t === "Prescription" && !single.nav, JSON.stringify(single));
  await q.close();
}
{ // D-118: 10 minutes without activity on the doctor's turn → released → Home with the notice; a touch resets; a live call holds the clock
  const note = (p) => p.evaluate(() => document.querySelector(".entry-panel .tm-notice")?.innerText || "");
  const p = await open("?s=t01-ready", 390, 844);
  await p.evaluate(() => window.__tm.clock.fastForward(9 * 60000)); await p.waitForTimeout(400);
  await p.mouse.click(200, 400); await p.waitForTimeout(300);
  await p.evaluate(() => window.__tm.clock.fastForward(9 * 60000)); await p.waitForTimeout(500);
  const kept = !(await p.locator("#home-time").count());
  await p.evaluate(() => window.__tm.clock.fastForward(2 * 60000)); await p.waitForTimeout(600);
  const n = await note(p);
  ok("inactivity: a touch resets the 10 minutes; 10 min idle → Home, notice, availability running", kept && n.includes("Your last case was released because there was no activity.") && (await p.locator("#home-time").count()) > 0, n.slice(0, 100));
  await p.close();
  const q = await open("?s=t02-calling", 390, 844);
  await q.evaluate(() => window.__tm.clock.fastForward(11 * 60000)); await q.waitForTimeout(600);
  ok("inactivity: the clock is held during a call (no release)", !(await q.locator("#home-time").count()));
  await q.close();
}
await b.close(); srv.close(); console.log(`${pass}/${n} passed`); process.exit(pass === n ? 0 : 1);
