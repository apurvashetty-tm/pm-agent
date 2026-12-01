// Two-button bar (DS10, RULES §9.1 / D-54): button labels never wrap or shrink. When either label doesn't fit on one line
// (a larger text size, a wider font), both buttons stack, each full width, in the same order, 8 apart (.tm-btn-pair--stack).
// Measured on the phone: un-stack, measure, decide, all in one frame (no flicker). Re-checked when a pair appears or resizes.
const STACK = "tm-btn-pair--stack";
const watched = new WeakSet();
const pending = new Set();
let frame = 0;

function fit(pair) {
  const btns = [...pair.children].filter((b) => b.classList.contains("tm-btn") && b.offsetParent !== null);
  if (btns.length < 2) { pair.classList.remove(STACK); return; }
  const was = pair.classList.contains(STACK);
  pair.classList.remove(STACK);
  const gap = parseFloat(getComputedStyle(pair).columnGap) || 0;
  const half = (pair.clientWidth - gap) / 2;
  const stack = btns.some((b) => b.scrollWidth > b.clientWidth + 0.5 || b.getBoundingClientRect().width > half + 0.5);
  pair.classList.toggle(STACK, stack);
  if (stack !== was) pair.dispatchEvent(new CustomEvent("tm-pair-fit", { detail: { stacked: stack } }));
}
function schedule(pair) {
  pending.add(pair);
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; const list = [...pending]; pending.clear(); for (const p of list) if (p.isConnected) fit(p); });
}
const ro = new ResizeObserver((entries) => { for (const e of entries) { const p = e.target.closest(".tm-btn-pair"); if (p) schedule(p); } });
function watch(root) {
  for (const p of root.querySelectorAll(".tm-btn-pair")) {
    if (watched.has(p)) continue;
    watched.add(p); ro.observe(p);
    for (const b of p.children) ro.observe(b);
    schedule(p);
  }
}
new MutationObserver(() => watch(document)).observe(document.documentElement, { childList: true, subtree: true });
watch(document);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { for (const p of document.querySelectorAll(".tm-btn-pair")) schedule(p); });
