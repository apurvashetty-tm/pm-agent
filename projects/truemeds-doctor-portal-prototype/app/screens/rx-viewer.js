// View Rx (app-logic §9): the customer's prescription full screen inside the frame — zoom 50–400 %, rotate, reset, pinch and
// drag; load failure: notice + Try again; ✕ always closes. Markup lifted from ui-screens/case/case.html (#rx-overlay, viewer
// header D-51). The paper is a mock document (mock data in app/data/cases.js; its look is the exempt mock Rx paper block).
// Zoom / rotate / pan are applied with a zero-length Web Animation, so no inline style is written (step 1 quality rule).
// Several prescriptions (D-119): one viewer for all of them, PDFs and images alike, in the order the customer uploaded them.
// The title says "Prescription 1 of 2"; Previous / Next in a bar under the document (and a swipe at 100 %) move between them; moving resets zoom,
// rotation and position. One prescription: no arrows, title "Prescription".
import { MSG } from "../core/msg.js";
import { h } from "../core/dom.js";
import { icon, btn, notice } from "./parts.js";
import { value } from "../core/settings.js";

export function rxViewer(c, { mode, failed = false, onClose, onRetry, later, start = 0 }) {
  const st = { zoom: 1, rot: 0, x: 0, y: 0 };
  const docs = c.rxDocs && c.rxDocs.length ? c.rxDocs : [c.rx];
  let at = Math.min(Math.max(0, start), docs.length - 1);
  const titleText = () => docs.length > 1 ? MSG("rx.titleOf", { n: at + 1, total: docs.length }) : MSG("rx.title");
  // DS30: after a zoom button tap the new "{n}%" is announced politely; pinch, double-tap and reset are not announced
  // (the label's live setting is switched off before those updates).
  const label = h("span", { id: "rx-zoom-label", "aria-live": "polite", text: MSG("rx.zoom", { n: 100 }) });
  const MIN_ZOOM = 0.5, MAX_ZOOM = 4;
  const wrap = h("div", { id: "rx-doc-wrapper" }, paper(c, docs[at]));
  const apply = (announce = false) => {
    label.setAttribute("aria-live", announce ? "polite" : "off");
    wrap.getAnimations().forEach((a) => a.cancel());
    wrap.animate([{ transform: `translate(${st.x}px, ${st.y}px) rotate(${st.rot}deg) scale(${st.zoom})` }], { duration: 0, fill: "forwards" });
    label.textContent = MSG("rx.zoom", { n: Math.round(st.zoom * 100) });
    // DS30: at a limit that zoom button is disabled (on-dark disabled look, DS8)
    if (zoomOut) { zoomOut.disabled = st.zoom <= MIN_ZOOM; zoomIn.disabled = st.zoom >= MAX_ZOOM; }
  };
  const zoom = (d, announce = false) => { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom + d)); apply(announce); };
  const zoomBy = (d) => zoom(d, true);
  const tool = (ic, key, fn) => h("button", { class: "tm-btn tm-btn--on-dark tm-btn--icon rx-ctrl-btn", type: "button", "aria-label": MSG(key), title: MSG(key), onclick: fn }, icon(ic, "tm-icon--16"));
  const zoomOut = failed ? null : tool("minus", "rx.zoomOut", () => zoomBy(-0.25)), zoomIn = failed ? null : tool("plus", "rx.zoomIn", () => zoomBy(0.25));
  const header = h("div", { id: "rx-overlay-header", class: "tm-header-viewer" },
    h("button", { id: "rx-overlay-close", class: "tm-btn tm-btn--on-dark tm-btn--icon", type: "button", "aria-label": MSG("common.close"), onclick: onClose }, icon("x")),
    h("div", { id: "rx-overlay-title", class: "tm-header-viewer__title", text: titleText() }),
    failed ? null : h("div", { id: "rx-controls", class: "tm-header-viewer__tools" },
      zoomOut, label, zoomIn,
      tool("rotate-clockwise", "rx.rotate", () => { st.rot = (st.rot + 90) % 360; apply(); }),
      tool("arrows-minimize", "rx.reset", () => { Object.assign(st, { zoom: 1, rot: 0, x: 0, y: 0 }); apply(); })));
  if (failed) {
    return h("div", { id: "rx-overlay", class: "open", role: "dialog", "aria-modal": "true", "aria-labelledby": "rx-overlay-title" }, header,
      h("div", { id: "rx-overlay-body" }, h("div", { class: "rx-stack" }, notice("error", MSG("rx.loadFailed")))),
      h("div", { class: "tm-actionbar rx-bar" }, btn(MSG("common.tryAgain"), "tm-btn--primary tm-btn--lg tm-btn--block", () => later(onRetry))));
  }
  // Previous / next sit in a bar under the document (never over it), left and right, 48 tall.
  const arrow = (dir) => h("button", { class: `tm-btn tm-btn--secondary tm-btn--lg rx-nav rx-nav--${dir}`, type: "button",
    "aria-label": MSG(dir === "prev" ? "rx.previous" : "rx.next"), onclick: () => go(dir === "prev" ? -1 : 1) },
    dir === "prev" ? icon("chevron-left", "tm-icon--16") : null, MSG(dir === "prev" ? "rx.previousShort" : "rx.nextShort"), dir === "next" ? icon("chevron-right", "tm-icon--16") : null);
  const prev = docs.length > 1 ? arrow("prev") : null, next = docs.length > 1 ? arrow("next") : null;
  const navBar = docs.length > 1 ? h("div", { class: "tm-actionbar rx-bar rx-nav-bar" }, h("div", { class: "tm-btn-pair" }, prev, next)) : null;
  const sync = () => { if (prev) { prev.disabled = at === 0; next.disabled = at === docs.length - 1; } header.querySelector("#rx-overlay-title").textContent = titleText(); };
  function go(d) {
    const to = at + d; if (to < 0 || to >= docs.length) return;
    at = to; wrap.replaceChildren(paper(c, docs[at])); Object.assign(st, { zoom: 1, rot: 0, x: 0, y: 0 }); apply(); sync();
  }
  const bodyEl = h("div", { id: "rx-overlay-body" }, h("div", { id: "rx-hint", text: MSG("rx.hint") }), wrap);
  sync();
  // Gestures: drag to pan, pinch to zoom, double-tap to zoom (pointer events; no library). At 100 % a sideways swipe moves between
  // prescriptions (several only).
  const pts = new Map(); let pinch = null, lastTap = 0, swipe = null, down = null;
  bodyEl.addEventListener("pointerdown", (e) => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); bodyEl.setPointerCapture(e.pointerId);
    swipe = pts.size === 1 && st.zoom === 1 && docs.length > 1 ? { x: e.clientX, y: e.clientY } : null;
    down = pts.size === 1 ? { x: e.clientX, y: e.clientY } : null;
    // A double-tap needs a real tap first (a lift within 10 px), so two quick swipes never zoom.
    const now = Date.now(); if (pts.size === 1 && now - lastTap < value("doubleTapWindow", mode)) { zoom(st.zoom >= 2 ? 1 - st.zoom : 1); lastTap = 0; } });
  bodyEl.addEventListener("pointermove", (e) => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size === 2) {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...pts.values()]; const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom * dist / pinch)); apply(); }
      pinch = dist; return;
    }
    st.x += e.clientX - p.x; st.y += e.clientY - p.y; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); apply();
  });
  const up = (e) => {
    if (swipe && pts.size === 1 && e.type === "pointerup") {
      const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }
    if (e.type === "pointerup" && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 10) lastTap = Date.now();
    swipe = null; down = null; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
  };
  bodyEl.addEventListener("pointerup", up); bodyEl.addEventListener("pointercancel", up);
  return h("div", { id: "rx-overlay", class: "open", role: "dialog", "aria-modal": "true", "aria-labelledby": "rx-overlay-title" }, header, bodyEl, navBar);
}

// The mock prescription paper (synthetic letterhead, the case's medicines and their customer Rx lines).
function paper(c, r = c.rx) {
  const meds = r.meds ? c.medicines.filter((m) => r.meds.includes(m.id)) : c.medicines;
  if (r.look === "handwritten") return handwritten(c, r, meds);
  if (r.look === "strip") return strip(r, meds[0]);
  const L = r.labels;
  return h("div", { class: "rx-paper" },
    h("div", { class: "rx-paper-letterhead" }, h("div", { class: "rx-paper-clinic", text: r.clinic }), h("div", { class: "rx-paper-doctor", text: r.doctor }),
      h("div", { class: "rx-paper-quals", text: r.quals }), h("div", { class: "rx-paper-address" }, r.address[0], h("br"), r.address[1])),
    h("div", { class: "rx-paper-body" },
      h("div", { class: "rx-paper-patient-row" },
        h("div", { class: "rx-paper-patient" }, h("div", { class: "rx-paper-label", text: L.patient }), h("div", { class: "rx-paper-value", text: c.patient }),
          h("div", { class: "rx-paper-label rx-paper-label--gap", text: L.date }), h("div", { class: "rx-paper-value", text: rxDate() })),
        h("div", {}, h("div", { class: "rx-paper-patient rx-paper-right" }, h("div", { class: "rx-paper-label", text: L.ageGender }), h("div", { class: "rx-paper-value", text: `${c.age} / ${c.gender}` })),
          h("div", { class: "rx-paper-symbol", text: "℞" }))),
      h("div", { class: "rx-paper-medicines" }, meds.map((m, i) => h("div", { class: "rx-paper-med" },
        h("div", { class: "rx-paper-med-number", text: L.medicine.replace("{n}", i + 1) }), h("div", { class: "rx-paper-med-name", text: `${m.name} ${m.strength}` }),
        h("div", { class: "rx-paper-med-details", text: m.rxLine }), h("div", { class: "rx-paper-med-note", text: r.note })))),
      h("div", { class: "rx-paper-footer" },
        h("div", { class: "rx-paper-advice" }, h("div", { class: "rx-paper-advice-label", text: L.advice }), h("div", { class: "rx-paper-advice-text" }, r.advice[0], h("br"), r.advice[1]),
          h("div", { class: "rx-paper-stamp" }, h("div", { class: "rx-paper-stamp-text", text: r.stamp }))),
        h("div", { class: "rx-paper-signature" }, h("div", { class: "rx-paper-sig-line" }), h("div", { class: "rx-paper-sig-name", text: r.doctor }), h("div", { class: "rx-paper-sig-reg", text: r.reg })))));
}
// A phone photo of a handwritten prescription: a slightly tilted sheet on a table (mock, drawn; no real patient data).
function handwritten(c, r, meds) {
  return h("div", { class: "rx-paper rx-paper-photo rx-paper-photo--table" },
    h("div", { class: "rx-paper-hand" },
      h("div", { class: "rx-paper-hand-head" }, h("div", { class: "rx-paper-hand-doctor", text: r.doctor }), h("div", { class: "rx-paper-hand-quals", text: `${r.quals} · ${r.clinic}` })),
      h("div", { class: "rx-paper-hand-patient", text: `${c.patient}, ${c.age}/${c.gender[0]} · ${rxDate()}` }),
      h("div", { class: "rx-paper-hand-rx", text: "℞" }),
      h("ol", { class: "rx-paper-hand-list" }, meds.map((m) => h("li", { class: "rx-paper-hand-med", text: `${m.name} ${m.strength} — ${m.rxLine}` }))),
      h("div", { class: "rx-paper-hand-sign", text: r.signature })));
}
// A phone photo of a medicine strip (blister pack) with its printed name, as customers often upload instead of a prescription.
function strip(r, m) {
  return h("div", { class: "rx-paper rx-paper-photo rx-paper-photo--dark" },
    h("div", { class: "rx-paper-strip" },
      h("div", { class: "rx-paper-strip-name", text: m ? `${m.name} ${m.strength}` : "" }),
      h("div", { class: "rx-paper-strip-form", text: r.form }),
      h("div", { class: "rx-paper-strip-pockets" }, Array.from({ length: 10 }, () => h("span", { class: "rx-paper-strip-pocket" }))),
      h("div", { class: "rx-paper-strip-batch", text: r.batch })));
}
// The paper's date: today, as the mock clinic would write it (dd Mon yyyy).
function rxDate() { return new Date(globalThis.__tmNow ? globalThis.__tmNow() : Date.now()).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }); }
