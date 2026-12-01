// MSG(key, values) — every fixed word comes from ui-screens/feedback/messages.json through the generated messages.js (checklist 3.1).
// Missing keys are recorded. In review and capture they show as [missing: key], so a review catches them; in the demo and the
// installed app the doctor sees the agreed generic fallback instead (D-120), itself a key in messages.json.
import { store } from "./store.js";
const missing = new Set();
export function MSG(key, values = {}) {
  const reg = (globalThis.window && window.TMFeedback) || null;
  if (!reg || typeof reg.msg !== "function") throw new Error("MSG: messages.js is not loaded");
  try {
    return reg.msg(key, values);
  } catch (e) {
    missing.add(key);
    const m = store.get().mode;
    if ((m === "demo" || store.get().installed) && key !== "common.fallback") return MSG("common.fallback");
    return `[missing: ${key}]`;
  }
}
export function missingKeys() { return [...missing]; }
