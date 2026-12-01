"""k1 web fix DS30, take 2: the visible zoom label is the polite live region; only a zoom BUTTON tap announces
(aria-live is set to off before a pinch / double-tap / reset / swipe update, back to polite for a zoom button)."""
def sub(p, a, b):
    s = open(p, encoding='utf-8').read()
    assert s.count(a) == 1, (p, a[:60])
    open(p, 'w', encoding='utf-8').write(s.replace(a, b))

P = 'app/screens/rx-viewer.js'
sub(P, '''  const label = h("span", { id: "rx-zoom-label", text: MSG("rx.zoom", { n: 100 }) });
  // DS30: after a zoom button tap the new "{n}%" is announced politely; pinch and double-tap are not announced.
  const said = h("span", { id: "rx-zoom-said", class: "visually-hidden", "aria-live": "polite" });
''', '''  // DS30: after a zoom button tap the new "{n}%" is announced politely; pinch, double-tap and reset are not announced
  // (the label's live setting is switched off before those updates).
  const label = h("span", { id: "rx-zoom-label", "aria-live": "polite", text: MSG("rx.zoom", { n: 100 }) });
''')
sub(P, '''  const apply = () => {
    wrap.getAnimations()''', '''  const apply = (announce = false) => {
    label.setAttribute("aria-live", announce ? "polite" : "off");
    wrap.getAnimations()''')
sub(P, '''  const zoom = (d) => { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom + d)); apply(); };
  const zoomBy = (d) => { zoom(d); said.textContent = label.textContent; };''',
       '''  const zoom = (d, announce = false) => { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom + d)); apply(announce); };
  const zoomBy = (d) => zoom(d, true);''')
sub(P, '''      zoomOut, label, zoomIn, said,''', '''      zoomOut, label, zoomIn,''')
print("ok")
