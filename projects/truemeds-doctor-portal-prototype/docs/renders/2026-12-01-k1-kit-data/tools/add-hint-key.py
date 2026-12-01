"""k1: add the DS23 hint key (case.editMedicineHint) to the copy registry, right after case.editMedicine."""
import json, collections

def upd(p, key, after, val):
    d = json.load(open(p, encoding='utf-8'), object_pairs_hook=collections.OrderedDict)
    if key in d:
        return
    out = collections.OrderedDict()
    for k, v in d.items():
        out[k] = v
        if k == after:
            out[key] = val
    assert key in out
    open(p, 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=2) + "\n")

upd('ui-screens/feedback/messages.json', 'case.editMedicineHint', 'case.editMedicine', 'Opens Prescribe.')
upd('ui-screens/feedback/metadata.json', 'case.editMedicineHint', 'case.editMedicine', {
    "pattern": "none", "trigger": "Case page: a tappable medicine row (screen-reader hint)", "slot": "medicine row accessibility hint",
    "next": "—", "clear": "—", "retain": "—",
    "copy": "approved 2026-12-01, kit DS23 option A (the row's name is its visible text, WCAG 2.5.3)"})
print("ok")
