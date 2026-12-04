# Group post (draft, not sent)

In the app team's format (their kit change rules, rule 8). **Send only after Apurva says "release"**, after the viewer is deployed with the same version and the kit is on GitLab (tag `kit-2026-12-04`).

---

```
Kit 2026-12-04 (previous 2026-12-02) · breaking: no
- Viewer: the Screens tabs now follow the case journey, as in the prototype's Jump to a state: Case, Prescribe, Call · Cat4, Call · Pilot, Case finished (Request next case · Back to Home), Case sheets, Transfer (later). The Calling tab is gone; files and state ids are unchanged.
- Removed: the state home_profile-case-open ("Profile during a case"). It can't happen: Profile opens only from Home, and Home always reopens an open case first. Profile always ends with Log out.
- Copy key profile.logoutBlocked deprecated (still in messages.ts). The 9 keys deprecated on 2 Dec stay one more kit.
- No other text, design value, icon or block changed.
- CHANGES.md: new 2026-12-04 section on top, 2 Dec unchanged below. QA-CHECKLIST.md: one new check (Profile), then the 2 Dec checks.
GitLab: compare kit-2026-12-02 → kit-2026-12-04 · Viewer → Start here → Download the whole kit (.zip)
```
