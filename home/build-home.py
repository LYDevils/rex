#!/usr/bin/env python3
"""Build mia-home.rex as a pure reference home package (no bundled scripts).

Catpaw-style (q1azq1a/catpaw dmghg/makk/yingshi home packs, checked
2026-12-29): the package is only rex-manifest.json (version 1) +
rex-home.json (isIndependent false) + rex-layout.json. Every layout item
references a subscribed collection module by widgetId/widgetBundleId =
module metadata id (com.mia.*), widgetURL = module raw URL, and
functionId = the entry's functionName in the collection module
(e.g. load_kawakita_saika, search). NOT md5(entry title) and NOT the
entry's declared id: both were device-tested 2026-12-29 and every
section failed to load with no target-site requests in the Loon log.
Evidence: catpaw dmghg entries declare id ch21/ch20/... with
functionName loadList, and its home layout functionId is "loadList";
yingshi entries declare no id and its home functionId is likewise the
functionName (loadTodayHotTV etc.). md5(entry title) only appears in
makka/sample packs whose entries declare no id.
Manifest version 2 is Rex 3.6.0+ (catpaw packs); Mia's Rex rejects it at
import with 格式标识无效 (device-tested 2026-12-29, cbdb8a1; the v1 pack
a10cc5f imported fine). The v1 reference form is version 1 +
isIndependent false + functionId = functionName (capy-rex fwd.js and
TaoHua-cc rex-charts v1 template both build exactly that).

Source layout (home/rex-layout.json) keeps the bundled-form keys
(widgetId = rex-* file stem, functionId = md5(entry title)); this script
translates both to the reference form using collection.rex and the
module files, and asserts every item resolves to a real entry.

Prerequisite: Mia refreshes the collection subscription first, deletes
the old home, then imports this package. The western sites' 日韩国产 entry
(load_east_asian_home, search + title filter) lives in the collection
modules themselves, so no home-only script copies are needed.
"""
import base64, hashlib, json, os, re, uuid, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # github-rex/
HOME = os.path.join(ROOT, "home")
OUT = os.path.expanduser("~/workspace/your_files/mia-home.rex")


def entry_ids(module_file):
    """Map md5(entry title) -> entry functionName, plus the search entry."""
    src = open(os.path.join(ROOT, module_file), encoding="utf-8").read()
    start = src.find("modules:")
    end = src.find("\n  search:", start)
    section = src[start:end if end > 0 else len(src)]
    by_md5 = {}
    for m in re.finditer(
            r'\{\s*id:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*functionName:\s*"([^"]+)"',
            section):
        entry_id, title, function_name = m.group(1), m.group(2), m.group(3)
        by_md5[hashlib.md5(title.encode()).hexdigest()] = function_name
    sm = re.search(
        r'search:\s*\{\s*id:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*functionName:\s*"([^"]+)"',
        src)
    assert sm, module_file
    by_md5[hashlib.md5(sm.group(2).encode()).hexdigest()] = sm.group(3)
    return by_md5


layout = json.load(open(os.path.join(HOME, "rex-layout.json")))
collection = json.load(open(os.path.join(ROOT, "collection.rex")))
by_stem = {}
for w in collection["widgets"]:
    stem = os.path.basename(w["url"])[:-3]
    by_stem[stem] = w
bound = 0
for sec in layout:
    sec["id"] = str(uuid.uuid5(uuid.NAMESPACE_URL,
                               "mia-home-v3-section:" + sec["title"])).upper()
    for it in sec["items"]:
        it["id"] = str(uuid.uuid5(
            uuid.NAMESPACE_URL,
            "mia-home-v3-item:" + sec["title"] + ":" + it.get("widgetId", "")
            + ":" + it.get("functionId", "") + ":" + it.get("title", "")
            + ":" + json.dumps(it.get("params", []), ensure_ascii=False))).upper()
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
assert manifest["version"] == 1, manifest
home = json.load(open(os.path.join(HOME, "rex-home.json")))
assert home["isIndependent"] is False, home.get("isIndependent")

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(HOME, "rex-manifest.json"), "rex-manifest.json")
    z.writestr("rex-layout.json", json.dumps(layout, ensure_ascii=False))
    z.write(os.path.join(HOME, "rex-home.json"), "rex-home.json")

b64 = base64.b64encode(open(OUT, "rb").read()).decode()
open(os.path.join(HOME, "mia-home.rex.b64"), "w").write(
    "\n".join(b64[i:i+76] for i in range(0, len(b64), 76)) + "\n")
print(OUT, os.path.getsize(OUT), hashlib.sha256(open(OUT, 'rb').read()).hexdigest(),
      bound, "bound items, 0 scripts, manifest v1, isIndependent false")
