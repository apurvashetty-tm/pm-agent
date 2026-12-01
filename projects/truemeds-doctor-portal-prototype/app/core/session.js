// The doctor's working session (app-logic §3–4, plan B12 "remembering"): availability window, the case request in flight,
// prescriptions today and the open case (medicines reviewed, notes typed, stage). One object, kept in the mode's storage, so a
// reload / reopen comes back to the same place. Capture writes nothing (storage), demo and review keep separate storage.
// Times are app-clock time stamps (plan B8): every countdown is worked out from them, never counted.
import { clock } from "./clock.js";
import { value } from "./settings.js";
import { storageFor } from "./storage.js";
import { store } from "./store.js";
import { caseFor } from "../data/cases.js";

const KEY = "work";
const blank = () => ({
  avail: null,        // { endsAt } while availability is set (it may have run out: see availability())
  ended: null,        // "idle" | "manual" — why availability ended (Home notice), cleared when it is set again
  stopping: false,    // End availability tapped while a request is pending (app-logic §3: honoured, then ends)
  request: null,      // { at } — one case request in flight (honoured even if the window ends, app-logic §3)
  rxToday: 0,         // prescriptions confirmed today (count only, app-logic §3)
  openCase: null,     // the case on the doctor's screen (data + medicines + notes + stage)
  unassigned: false,  // a Super Doctor took the open case away (D-117): Home notice until the doctor's next action
  inactive: false,    // the backend released the open case after 10 min without activity (D-118): Home notice, same clearing
});
let mem = null;
const mode = () => store.get().mode || "review";
const db = () => storageFor(mode());
export function work() { if (!mem) mem = { ...blank(), ...(db().get(KEY) || {}) }; return mem; }
export function saveWork(patch = {}) { Object.assign(work(), patch); db().set(KEY, mem); return mem; }
export function resetWork(patch = {}) { mem = { ...blank(), ...patch }; db().set(KEY, mem); return mem; }
const v = (k) => value(k, mode());

// ---- availability ----
// "none" (set it) · "active" · "near" (Availability ends soon, + Add time) · "expired-pending" (ran out with a request open: Home keeps the Requesting… loader, D-114) ·
// "stopping" (ended by the doctor with a request open). Ends on its own when the clock passes endsAt (app-logic §3).
export function availability() {
  const w = work();
  if (!w.avail) return { state: "none", left: 0 };
  const left = Math.max(0, w.avail.endsAt - clock.now());
  if (w.stopping) return w.request ? { state: "stopping", left: 0 } : endNow("manual");
  if (left <= 0) return w.request ? { state: "expired-pending", left: 0 } : endNow("idle");
  return { state: left <= v("nearExpiryWarning") ? "near" : "active", left };
}
function endNow(why) { saveWork({ avail: null, ended: why, stopping: false }); return { state: "none", left: 0 }; }
// A new OTP sign-in starts a fresh Home (Apurva 2026-11-26, D-112): availability, its "ended" notice and any case request left
// from an earlier session (closed app or expired sign-in, never logged out) are cleared; the backend ends that availability.
// Prescriptions today stay (a real count); an open case is untouched (reopening goes back into it, OQ-025).
export function freshSignIn() { saveWork({ avail: null, ended: null, stopping: false, request: null, unassigned: false, inactive: false }); }
// Shift hours (D-115): only when the backend sends them; none sent → no shift limit (24×7). "HH-HH" in 24 h; an end before the
// start crosses midnight. Returns null (no shift) or { inShift, endsAt, startsAt } in app-clock ms (endsAt only while in shift).
// Any "<h>am|pm-<h>am|pm" the backend sends is read (Codex review 2026-11-29); the review panel offers two of them.
function parseShift(shift) {
  const m = /^(\d{1,2})(am|pm)-(\d{1,2})(am|pm)$/.exec(shift || ""); if (!m) return null;
  const hr = (h, ap) => (Number(h) % 12) + (ap === "pm" ? 12 : 0);
  return [hr(m[1], m[2]), hr(m[3], m[4])];
}
export function shiftNow(shift, now = clock.now()) {
  const s = parseShift(shift); if (!s) return null;
  const [a, b] = s, d = new Date(now), day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), H = 3600000;
  for (const off of [-1, 0, 1]) {   // the shift that started yesterday, today or tomorrow
    const st = day + off * 24 * H + a * H, en = st + ((b - a + 24) % 24 || 24) * H;
    if (now >= st && now < en) return { inShift: true, endsAt: en, startsAt: st };
  }
  let next = day + a * H; if (next <= now) next += 24 * H;
  return { inShift: false, startsAt: next };
}
export function setAvailability(ms) { saveWork({ avail: { endsAt: clock.now() + ms }, ended: null, stopping: false, unassigned: false, inactive: false }); }
export function addTime(ms) { const w = work(); if (w.avail) saveWork({ avail: { endsAt: w.avail.endsAt + ms } }); }
// End availability (sheet confirmed): with a request open it waits for that request (stop-pending), else it ends now.
export function endAvailability() { const w = work(); if (w.request) saveWork({ stopping: true, unassigned: false, inactive: false }); else saveWork({ avail: null, ended: "manual", stopping: false, unassigned: false, inactive: false }); }

// ---- case request (pull model, app-logic §3) ----
export function startRequest() { saveWork({ request: { at: clock.now() }, unassigned: false, inactive: false }); }
export function clearRequest() { saveWork({ request: null }); }

// ---- the open case ----
export function openCase(scenario, kind) {
  const c = caseFor(scenario, kind);
  c.kind = kind; c.notes = { symptoms: "", doctor: "" }; c.stage = "ready"; c.openedAt = clock.now();
  saveWork({ openCase: c, request: null });
  return c;
}
export function currentCase() { return work().openCase; }
export function updateCase(patch) { const c = work().openCase; if (!c) return null; Object.assign(c, patch); saveWork(); return c; }
export function updateMedicine(id, patch) { const c = work().openCase; const m = c && c.medicines.find((x) => x.id === id); if (!m) return null; Object.assign(m, patch); saveWork(); return m; }
// Release (Back → Release case, or the empty case's Release case): the case goes back to the queue (OQ-024, backend).
export function releaseCase() { saveWork({ openCase: null }); }
// A Super Doctor unassigned the open case (D-117). The backend allows it only before Call patient or while the call is stuck
// (Still on the call? / result not received). The case closes; availability keeps running; Home says why the doctor is back.
export function unassignCase() { saveWork({ openCase: null, unassigned: true, inactive: false }); }
// The backend released the open case after 10 minutes without activity (D-118): back to the pool; availability keeps running.
export function releaseInactive() { saveWork({ openCase: null, inactive: true, unassigned: false }); }
// A confirmed prescription counts once (app-logic §3; D-50 analytics are the call steps' job).
export function countConfirmed() { saveWork({ rxToday: work().rxToday + 1 }); }

// 7f left before the call record arrived (app-logic §5 7f, CW-D3, CW-D4): the backend still settles it. Proven → counts as a
// confirmed prescription (earnings, D-73); unproven → hold and retry, mismatch logged. Never touches the open case (B7).
// entry: { order, attempt, choices, attempts, submittedAt, label } — the simulator's choices as they were when the doctor left.
// Hold and retry (CW-B2, CW-D3; plan B9): a held case is retried by the backend every holdRetryGap, up to holdRetryAttempts
// times, then stays on plain hold. Plain hold and invalid numbers are not retried. Nothing goes to Ops; the doctor isn't told.
export function addHold(entry) { saveWork({ holds: [...(work().holds || []), { ...entry, done: 0 }] }); }
export function settleHolds(now, { gap, attempts, onRetry, onExhausted }) {
  const list = work().holds || [];
  if (!list.length) return;
  let changed = false;
  const left = list.filter((x) => {
    if (x.policy !== "by-cause") { changed = true; return false; }
    while (x.done < attempts && now >= x.at + (x.done + 1) * gap) { x.done += 1; changed = true; onRetry(x, x.done, attempts); }
    if (x.done >= attempts) { changed = true; onExhausted(x); return false; }
    return true;
  });
  if (changed) saveWork({ holds: left });
}
export function keepRecord(entry) { saveWork({ records: [...(work().records || []), entry] }); }
export function settleRecords(now, { outcome, onProven, onUnproven }) {
  const list = work().records || [];
  if (!list.length) return;
  const left = list.filter((r) => {
    const res = outcome(r, now);
    if (!res) return true;
    if (res === "proven") { countConfirmed(); onProven(r); } else onUnproven(r, res);
    return false;
  });
  if (left.length !== list.length) saveWork({ records: left });
}
