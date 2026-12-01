// k2 peek: screenshot one state's top region and print an element's styles (debugging the close-ups).
//   node tools/peek.mjs <state> <selector> <out.png>
import { serve, launch, openState } from "./lib.mjs";
const [id, sel, out] = process.argv.slice(2);
const s = await serve(); const b = await launch();
const { pg } = await openState(b, s.base, id);
console.log(JSON.stringify(await pg.evaluate((sel) => [...document.querySelectorAll(sel)].map((e) => {
  const cs = getComputedStyle(e), a = getComputedStyle(e, "::after"), r = e.getBoundingClientRect();
  return { text: (e.innerText || "").slice(0, 40), cls: e.className, bg: cs.backgroundColor, after: a.content + " " + a.backgroundColor, active: document.activeElement === e || e.contains(document.activeElement), act: document.activeElement?.outerHTML.slice(0, 120), r: [r.x, r.y, r.width, r.height].map(Math.round), vis: cs.visibility, z: cs.zIndex };
}), sel), null, 1));
await pg.screenshot({ path: out });
await b.close(); s.close();
