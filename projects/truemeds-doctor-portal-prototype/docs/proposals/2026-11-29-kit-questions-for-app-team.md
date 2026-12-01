# Doctor app kit: what we need from you before the next kit

Thanks for the kit change rules. We'll follow all eight for the next kit. It will be the first one with a `kit.json`, a `changes.json` and every block state. To get it right first time, we need a few things from you.

## Please send

1. **Your layer list.** You keep 66 design-system blocks and 72 app or not-built blocks by hand (Rule 6). Please send it as it is, so every block spec gets the same `layer` value you already use. If it's quicker, a two-column sheet is fine: block name and layer.
2. **Your questions DS2 to DS16, with their text.** Rule 7 asks us to quote your id when we answer. We don't have the list on our side. Please also tell us which ones are still open for you.
3. **Which animations you need tokens for.** Rule 6 names sheet open and close, toast, toggle and wheel snap. Is there anything else you've built or are about to build, for example the "Requesting…" loader or the button busy spinner?

## Please confirm

4. **The kit you have is "2026-11-10".** We'll use it as `previous`. The next kit will be `2026-12-xx.1`, with `"breaking": true`, because some blocks and copy keys were renamed or removed after 10 November.
5. **Renamed and merged blocks.** Since 10 November, 18 block files changed:
   - **4 are plain renames:** `panel` → `entry-panel`, `lk` → `link`, `adjust-row` → `lbl-row`, `helper` → `hint`. For these we'll ship the old name for one more kit, marked deprecated, as Rule 4 prefers.
   - **14 were merged into new blocks.** The sign-in, OTP, offer, unlock and Home headers became one shared `entry-band`, and two Home rows became `srow`. An old name can't stand for a merged block, so for these we'll list old → new in `changes.json` and mark the kit breaking.

   Does that work for your import? Or do you want a stub file under each old name that points to its new block?
6. **Wording comes from the backend.** We decided that every piece of wording, including button labels and titles, is sent by the backend. Only these stay in the app:
   - offline messages;
   - phone-number and OTP format errors;
   - one generic fallback, "Something went wrong. Try again.".

   `messages.ts` stays plain data, keeping `message()` as you asked. It becomes the reference wording the backend sends, under the same keys. Build screens against the keys, not the text. Each key will be marked "backend" or "app-side" in the kit. Is that useful to you, or do you need another format?
7. **The viewer version.** We'll show the kit version in the viewer and post in the group in your format (Rule 8). Is the GitLab repository with a tag per version something you want us to set up now, or later?

## What's coming in the next kit (summary)

- **Home:**
  - Add time is always tappable;
  - shift hours apply only when the backend sends them;
  - no "Availability ended" screen;
  - new notices: "You’ve been unassigned from your last case." and "Your last case was released because there was no activity."
- **Case:**
  - a Super Doctor can unassign only before Call patient or while the call is stuck;
  - an inactive case is released after 10 minutes;
  - several prescriptions open in one viewer, with Previous / Next;
  - the phone's back button while a case loads offers Release.
- **The 11 Nov spacing pass on the entry screens and Home.**
- **Every interactive block** with default, pressed, focus and disabled (plus busy, error or selected where they apply), each with a picture.

Each item will be in `CHANGES.md` and `changes.json`.
