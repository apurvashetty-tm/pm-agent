// k2 probe: which tappable block variants are visible in which prototype state (to choose the close-up sources).
//   node docs/renders/2026-12-01-k2-kit-release/tools/probe.mjs > docs/renders/2026-12-01-k2-kit-release/logs/probe.json
import { serve, launch, openState, stateIds } from "./lib.mjs";
const SEL = {
  "btn-primary": ".tm-btn--primary", "btn-secondary": ".tm-btn--secondary", "btn-quiet": ".tm-btn--quiet:not(.tm-btn--icon)", "btn-quiet-icon": ".tm-btn--quiet.tm-btn--icon",
  "btn-destructive": ".tm-btn--destructive", "btn-on-dark": ".tm-btn--on-dark", "btn-call-end": ".tm-btn--call-end", "btn-disabled": ".tm-btn:disabled, .tm-btn[aria-disabled=true]",
  "btn-busy": ".tm-btn--busy, .tm-btn[aria-busy=true]", chip: ".tm-chip", "chip-selected": ".tm-chip[aria-pressed=true], .tm-chip--selected", "chip-disabled": ".tm-chip:disabled",
  toggle: ".tm-toggle", "toggle-on": ".tm-toggle[aria-checked=true], .tm-toggle:checked", field: ".tm-field", "field-error": ".tm-field--error", "field-readonly": ".tm-field--readonly",
  "field-disabled": ".tm-field--disabled", otp: ".tm-otp-slots", row: ".tm-row", "row-tappable": ".tm-row--tappable", "row-readonly": ".tm-row--readonly, .tm-readonly .tm-row", medicine: ".medicine-item",
  option: ".tm-option", link: ".tm-link", "sheet-close": ".tm-sheet__close", srow: ".srow--link",
};
const s = await serve(); const b = await launch(); const out = {};
for (const id of stateIds()) {
  const { pg, errs } = await openState(b, s.base, id);
  out[id] = await pg.evaluate((SEL) => {
    const seen = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && r.top < innerHeight && r.bottom > 0; };
    const o = {}; for (const [k, q] of Object.entries(SEL)) { const n = [...document.querySelectorAll(q)].filter(seen); if (n.length) o[k] = n.map((e) => (e.id ? "#" + e.id : "") + "." + [...e.classList].join(".") + " «" + (e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 30) + "»"); }
    return o;
  }, SEL);
  if (errs.length) out[id].errors = errs;
  await pg.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close(); s.close();
