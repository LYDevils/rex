#!/usr/bin/env python3
"""Build mia-home.rex as a pure reference home package (no bundled scripts).

Catpaw-style: the package is only rex-manifest.json + rex-home.json +
rex-layout.json. Every layout item references a subscribed collection module
by widgetId/widgetBundleId = module metadata id (com.mia.*), widgetURL =
module raw URL, functionId = md5(entry title). Module updates follow the
collection subscription; the home package does not need repacking.

Prerequisite: Mia refreshes the collection subscription first, deletes the
old home, then imports this package. The western sites' 日韩国产 entry
(load_east_asian_home, search + title filter) now lives in the collection
modules themselves, so no home-only script copies are needed.
"""
import base64, hashlib, json, os, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # github-rex/
HOME = os.path.join(ROOT, "home")
OUT = os.path.expanduser("~/workspace/your_files/mia-home.rex")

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
            it["widgetId"] = by_stem[stem]["id"]
            it["widgetBundleId"] = by_stem[stem]["id"]
            it["widgetURL"] = by_stem[stem]["url"]
            bound += 1

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(HOME, "rex-manifest.json"), "rex-manifest.json")
    z.writestr("rex-layout.json", json.dumps(layout, ensure_ascii=False))
    z.write(os.path.join(HOME, "rex-home.json"), "rex-home.json")

b64 = base64.b64encode(open(OUT, "rb").read()).decode()
open(os.path.join(HOME, "mia-home.rex.b64"), "w").write(
    "\n".join(b64[i:i+76] for i in range(0, len(b64), 76)) + "\n")
print(OUT, os.path.getsize(OUT), hashlib.sha256(open(OUT, 'rb').read()).hexdigest(),
      bound, "bound items, 0 scripts")
