"""k1 web fix DS30: zoom button disabled at its limit (50 % / 400 %); a zoom BUTTON tap announces the new % politely (pinch doesn't)."""
def sub(p, a, b):
    s = open(p, encoding='utf-8').read()
    assert s.count(a) == 1, (p, a[:60])
    open(p, 'w', encoding='utf-8').write(s.replace(a, b))

P = 'app/screens/rx-viewer.js'
sub(P, '''  const label = h("span", { id: "rx-zoom-label", text: MSG("rx.zoom", { n: 100 }) });''',
       '''  const label = h("span", { id: "rx-zoom-label", text: MSG("rx.zoom", { n: 100 }) });
  // DS30: after a zoom button tap the new "{n}%" is announced politely; pinch and double-tap are not announced.
  const said = h("span", { id: "rx-zoom-said", class: "visually-hidden", "aria-live": "polite" });
  const MIN_ZOOM = 0.5, MAX_ZOOM = 4;''')
sub(P, '''    label.textContent = MSG("rx.zoom", { n: Math.round(st.zoom * 100) });
  };''',
       '''    label.textContent = MSG("rx.zoom", { n: Math.round(st.zoom * 100) });
    // DS30: at a limit that zoom button is disabled (on-dark disabled look, DS8)
    if (zoomOut) { zoomOut.disabled = st.zoom <= MIN_ZOOM; zoomIn.disabled = st.zoom >= MAX_ZOOM; }
  };''')
sub(P, '''  const zoom = (d) => { st.zoom = Math.min(4, Math.max(0.5, st.zoom + d)); apply(); };''',
       '''  const zoom = (d) => { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom + d)); apply(); };
  const zoomBy = (d) => { zoom(d); said.textContent = label.textContent; };''')
sub(P, '''      tool("minus", "rx.zoomOut", () => zoom(-0.25)), label, tool("plus", "rx.zoomIn", () => zoom(0.25)),''',
       '''      zoomOut, label, zoomIn, said,''')
sub(P, '''  const header = h("div", { id: "rx-overlay-header", class: "tm-header-viewer" },''',
       '''  const zoomOut = failed ? null : tool("minus", "rx.zoomOut", () => zoomBy(-0.25)), zoomIn = failed ? null : tool("plus", "rx.zoomIn", () => zoomBy(0.25));
  const header = h("div", { id: "rx-overlay-header", class: "tm-header-viewer" },''')
sub(P, '''      if (pinch) { st.zoom = Math.min(4, Math.max(0.5, st.zoom * dist / pinch)); apply(); }''',
       '''      if (pinch) { st.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, st.zoom * dist / pinch)); apply(); }''')
print("ok")
