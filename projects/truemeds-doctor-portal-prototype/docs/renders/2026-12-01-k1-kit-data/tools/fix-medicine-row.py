"""k1 web fix DS23: the medicine row's accessible name is its visible text; 'Opens Prescribe.' is the hint."""
def sub(p, a, b):
    s = open(p, encoding='utf-8').read()
    assert s.count(a) == 1, (p, a[:60])
    open(p, 'w', encoding='utf-8').write(s.replace(a, b))

sub('app/screens/parts.js',
    '''role: readonly ? null : "button", tabindex: readonly ? "-1" : "0", "aria-label": readonly ? null : MSG("case.editMedicine", { name: m.name }), "data-med-id": String(m.id) },''',
    '''role: readonly ? null : "button", tabindex: readonly ? "-1" : "0",
    // DS23 (WCAG 2.5.3): the name is the row's visible text; what the row does is the hint (case.editMedicineHint, MED_HINT_ID).
    "aria-label": readonly ? null : [`${m.name} ${m.strength}`, MSG("case.qty", { n: m.qty }), MSG(tagKey)].join(", "), "aria-describedby": readonly ? null : MED_HINT_ID, "data-med-id": String(m.id) },''')
sub('app/screens/parts.js',
    'export function medicineRow(m, { readonly = false, onOpen } = {}) {',
    '''// The rows' shared screen-reader hint ("Opens Prescribe."): one hidden element, placed once in the list (medicineHint()).
export const MED_HINT_ID = "medicine-row-hint";
export const medicineHint = () => h("span", { id: MED_HINT_ID, hidden: "", text: MSG("case.editMedicineHint") });
export function medicineRow(m, { readonly = false, onOpen } = {}) {''')
sub('app/screens/case.js',
    '''c.medicines.map((m) => medicineRow(m, { readonly, onOpen: (mid) => { if (!busyHa()) openOverlay("prescribe", mid); } }))));''',
    '''c.medicines.map((m) => medicineRow(m, { readonly, onOpen: (mid) => { if (!busyHa()) openOverlay("prescribe", mid); } })), readonly ? null : medicineHint()));''')
print("ok")
