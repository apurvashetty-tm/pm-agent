// Focus after a sheet closes (DS31, WCAG 2.4.3; RULES §9.4): back to the control that opened it; if that control is gone,
// to the screen title. Screens redraw their DOM, so the opener is remembered by id (or its role and text) and found again.
// Only acts when nothing else took focus (focus on <body> or on a removed element), and never scrolls.
const TAPPABLE = "button, [role='button'], a[href], input, [tabindex]:not([tabindex='-1'])";
const TITLE = ".tm-header-task__title, .tm-header-viewer__title, .case-header h1, h1";
let opener = null, open = false;

function remember(e) {
  if (open) return;
  const t = e.target && e.target.closest ? e.target.closest(TAPPABLE) : null;
  if (!t || t.closest(".tm-sheet")) return;
  opener = { id: t.id || null, tag: t.tagName, text: (t.getAttribute("aria-label") || t.textContent || "").trim() };
}
function findOpener() {
  if (!opener) return null;
  if (opener.id) { const el = document.getElementById(opener.id); if (el) return el; }
  return [...document.querySelectorAll(opener.tag)].find((el) => !el.closest(".tm-sheet") && (el.getAttribute("aria-label") || el.textContent || "").trim() === opener.text) || null;
}
function restore() {
  const a = document.activeElement;
  if (a && a !== document.body && a.isConnected) return;   // the app already moved focus on purpose
  const el = findOpener();
  const target = el && !el.disabled && el.offsetParent !== null ? el : document.querySelector(TITLE);
  if (!target) return;
  if (target.matches(TITLE) && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

document.addEventListener("pointerdown", remember, true);
document.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") remember(e); }, true);
new MutationObserver(() => {
  const now = !!document.querySelector(".tm-sheet");
  if (now === open) return;
  open = now;
  if (!now) { restore(); opener = null; }
}).observe(document.documentElement, { childList: true, subtree: true });
