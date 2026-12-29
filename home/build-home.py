#!/usr/bin/env python3
"""Build mia-home.rex as a pure reference home package (no bundled scripts).

Catpaw-style (q1azq1a/catpaw dmghg/makk/yingshi home packs, checked
2026-12-29): the package is only rex-manifest.json (version 2) +
rex-home.json (isIndependent false) + rex-layout.json. Every layout item
references a subscribed collection module by widgetId/widgetBundleId =
module metadata id (com.mia.*), widgetURL = module raw URL, and
functionId = the entry's declared id in the collection module
(e.g. kawakita-saika-b1, search-b1). NOT md5(entry title): md5 is only
the id Rex derives for entries that declare no id (bundled sample pack);
our collection entries all declare ids, so md5 bindings match nothing
and every section fails to load (device-confirmed 2026-12-29).
Manifest version 1 + isIndependent true is the bundled-scripts form.

Source layout (home/rex-layout.json) keeps the bundled-form keys
(widgetId = rex-* file stem, functionId = md5(entry title)); this script
translates both to the reference form using collection.rex and the
module files, and asserts every item resolves to a real entry.

Prerequisite: Mia refreshes the collection subscription first, deletes
the old home, then imports this package. The western sites' 日韩国产 entry
(load_east_asian_home, search + title filter) lives in the collection
modules themselves, so no home-only script copies are needed.
"""
import base64, hashlib, json, os, re, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # github-rex/
HOME = os.path.join(ROOT, "home")
OUT = os.path.expanduser("~/workspace/your_files/mia-home.rex")


def entry_ids(module_file):
    """Map md5(entry title) -> declared entry id, plus the search entry."""
    src = open(os.path.join(ROOT, module_file), encoding="utf-8").read()
    start = src.find("modules:")
    end = src.find("\n  search:", start)
    section = src[start:end if end > 0 else len(src)]
    by_md5 = {}
    for m in re.finditer(
            r'\{\s*id:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*functionName:\s*"([^"]+)"',
            section):
        entry_id, title = m.group(1), m.group(2)
        by_md5[hashlib.md5(title.encode()).hexdigest()] = entry_id
    sm = re.search(r'search:\s*\{\s*id:\s*"([^"]+)",\s*title:\s*"([^"]+)"', src)
    assert sm, module_file
    by_md5[hashlib.md5(sm.group(2).encode()).hexdigest()] = sm.group(1)
    return by_md5


layout = json.load(open(os.path.join(HOME, "rex-layout.json")))
collection = json.load(open(os.path.join(ROOT, "collection.rex")))
by_stem = {}
for w in collection["widgets"]:
    stem = os.path.basename(w["url"])[:-3]
    by_stem[stem] = w
bound = 0
for sec in layout:
    for it in sec["items"]:
        stem = it.get("widgetId")
        if stem:
            assert stem in by_stem, stem
            w = by_stem[stem]
            ids = entry_ids(os.path.basename(w["url"]))
            assert it["functionId"] in ids, (stem, sec["title"], it["title"])
            it["functionId"] = ids[it["functionId"]]
            it["widgetId"] = w["id"]
            it["widgetBundleId"] = w["id"]
            it["widgetURL"] = w["url"]
            bound += 1
assert bound == 49, bound

manifest = json.load(open(os.path.join(HOME, "rex-manifest.json")))
assert manifest["version"] == 2, manifest
home = json.load(open(os.path.join(HOME, "rex-home.json")))
assert home["isIndependent"] is False, home.get("isIndependent")

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(HOME, "rex-manifest.json"), "rex-manifest.json")
    z.write(os.path.join(HOME, "rex-home.json"), "rex-home.json")
    z.writestr("rex-layout.json", json.dumps(layout, ensure_ascii=False))

b64 = base64.b64encode(open(OUT, "rb").read()).decode()
open(os.path.join(HOME, "mia-home.rex.b64"), "w").write(
    "\n".join(b64[i:i+76] for i in range(0, len(b64), 76)) + "\n")
print(OUT, os.path.getsize(OUT), hashlib.sha256(open(OUT, 'rb').read()).hexdigest(),
      bound, "bound items, 0 scripts, manifest v2, isIndependent false")
