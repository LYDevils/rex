#!/usr/bin/env python3
"""Build mia-home.rex from collection modules + home/ layout.

Home-package scripts must match the reference package shape, otherwise Rex
home sections all fail to load (verified against Mia's sample package):
- bare `WidgetMetadata = {...}` (no `var`)
- metadata id == script filename stem == layout widgetId/widgetBundleId
- module entries carry no `id` (except loadResource)
- search is also a modules[] entry titled 搜索 (layout keyword items bind
  functionId = md5(entry title); top-level `search` alone is not bound)
- western-site modules keep category entries （亚洲/日本/...); only the home
  copies get an extra 日韩国产 entry (search + title filter), which the
  欧美站 · 日韩国产 layout section binds by md5（日韩国产）
"""
import base64, hashlib, json, os, re, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # github-rex/
HOME = os.path.join(ROOT, "home")
OUT = os.path.expanduser("~/workspace/your_files/mia-home.rex")

HOME_EAST_ASIAN = {"rex-pornhub", "rex-redtube", "rex-youporn", "rex-xhamster",
                   "rex-xvideos", "rex-thumbzilla", "rex-eporner", "rex-ixxx"}

layout = json.load(open(os.path.join(HOME, "rex-layout.json")))
stems = sorted({it["widgetId"] for sec in layout for it in sec["items"] if it.get("widgetId")})

os.makedirs(os.path.join(HOME, "rex-scripts"), exist_ok=True)
for stem in stems:
    src = open(os.path.join(ROOT, stem + ".js"), encoding="utf-8").read()
    src = src.replace("var WidgetMetadata = {", "WidgetMetadata = {", 1)
    src = re.sub(r'(\n\s*)id: "com\.mia\.[^"]+",', r'\1id: "%s",' % stem, src, count=1)
    # drop entry ids except loadResource
    src = re.sub(r'\{ id: "(?!loadResource")[^"]+", title:', '{ title:', src)
    src = re.sub(r'search: \{ id: "[^"]+", title:', 'search: { title:', src)
    # add search as a modules entry before loadResource entry
    if '{ title: "搜索", functionName: "search"' not in src:
        entry = ('{ title: "搜索", functionName: "search", type: "video", cacheDuration: 10, '
                 'params: [{ name: "keyword", title: "关键词", type: "input", value: "" }, '
                 '{ name: "page", title: "页码", type: "page" }] },\n    ')
        src, n = re.subn(r'(\{ id: "loadResource")', entry + r'\1', src, count=1)
        assert n == 1, stem
    # search params: keyword first (reference global search shape)
    src = src.replace(
        'params: [{ name: "page", title: "页码", type: "page" }] }\n};',
        'params: [{ name: "keyword", title: "关键词", type: "input", value: "" }, '
        '{ name: "page", title: "页码", type: "page" }] }\n};', 1)
    # align remaining metadata shape with reference package
    src = re.sub(r'\n\s*(detailCacheDuration: \d+,|contentType: "video",)', '', src)
    src = re.sub(r', cacheDuration: \d+,', ',', src)
    # home-only 日韩国产 entry for western sites (modules keep category entries)
    if stem in HOME_EAST_ASIAN and '{ title: "日韩国产"' not in src:
        assert 'async function load_east_asian_home(' in src, stem
        entry = ('    { title: "日韩国产", functionName: "load_east_asian_home", type: "video", '
                 'params: [{ name: "page", title: "页码", type: "page" }] },\n')
        src, n = re.subn(r'(\{ title: "河北彩花"[^\n]*\n)', r'\1' + entry, src, count=1)
        assert n == 1, stem
    open(os.path.join(HOME, "rex-scripts", stem + ".js"), "w", encoding="utf-8").write(src)

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(HOME, "rex-manifest.json"), "rex-manifest.json")
    z.write(os.path.join(HOME, "rex-layout.json"), "rex-layout.json")
    z.write(os.path.join(HOME, "rex-home.json"), "rex-home.json")
    for stem in stems:
        z.write(os.path.join(HOME, "rex-scripts", stem + ".js"), f"rex-scripts/{stem}.js")

b64 = base64.b64encode(open(OUT, "rb").read()).decode()
open(os.path.join(HOME, "mia-home.rex.b64"), "w").write(
    "\n".join(b64[i:i+76] for i in range(0, len(b64), 76)) + "\n")
print(OUT, os.path.getsize(OUT), hashlib.sha256(open(OUT,'rb').read()).hexdigest(), len(stems), "scripts")
