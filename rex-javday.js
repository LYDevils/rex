// Rex module: JAVDay (javday.app) - public pages only
// 2026-12-28: javday.tv now redirects to javday.app, which is reachable
// (no Cloudflare challenge in crawler check). Verified live structure:
// home sections /category/new-release/, /category/censored/,
// /category/chinese-av/, /category/aiav/; detail /videos/<CODE>/,
// actress /search/actor/<name>/ (Hebei Saika has a real list),
// pagination .../page/<n>/. Player is Artplayer HLS in the detail page;
// stream extraction is generic m3u8/mp4 + iframe, playback needs device check.
// 1.0.12 black covers: list cards have NO <img>; the cover is a
// background-image on .videoBox-cover (img.javday.app *.webp), so the old
// img-only parser returned empty posterPath. Cover host also 403s without
// a browser UA (any UA + Referer returns 200, verified 2026-12-28), so
// list/detail/episode items carry Referer+UA customHeaders + headers.
var WidgetMetadata = {
  id: "com.mia.javday",
  title: "JAVDay",
  version: "1.0.19",
  requiredVersion: "0.0.7",
  contentType: "video",
  detailCacheDuration: 60,
  description: "JAVDay 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://javday.app",
  modules: [
    { id: "kawakita-saika-v2-b3", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-v2-b3", title: "无码", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-release-v2-b3", title: "新作上市", functionName: "load_new_release", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored-v2-b3", title: "日本中字", functionName: "load_censored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-av-v2-b3", title: "国产AV", functionName: "load_chinese_av", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "aiav-v2-b3", title: "AI短剧", functionName: "load_aiav", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b3", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://javday.app";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};


// Non-essential requests must not gate playback (2026-12-29 speed):
// race a promise against a deadline; on timeout (or error, when a
// fallback is given) resolve the fallback instead of holding detail /
// loadResource. The underlying request is not cancelled, it just
// stops blocking. No fallback argument = timeout rejects.
function withTimeout(promise, ms, fallback) {
  const hasFallback = arguments.length >= 3;
  const guarded = Promise.resolve(promise).catch(function (e) {
    if (hasFallback) return fallback;
    throw e;
  });
  return Promise.race([guarded, new Promise(function (resolve, reject) {
    rexSetTimeout(function () {
      if (hasFallback) resolve(fallback);
      else reject(new Error("request timeout"));
    }, ms);
  })]);
}

// List budgets live in fetchListPages (12s entry deadline);
// detail keeps the 10s fetchHtml default.
async function fetchHtml(url, referer, timeoutMs) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await withTimeout(Widget.http.get(url, { headers: headers }),
    timeoutMs || 10000);
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/just a moment|challenge-platform/i.test(html.slice(0, 8000))) {
    throw new Error("被 Cloudflare 拦截，暂时无法访问 javday.app");
  }
  return html;
}

function absUrl(href) {
  const h = String(href || "").replace(/&amp;/g, "&").trim();
  if (!h || h === "#") return "";
  if (/^https?:\/\//i.test(h)) return h;
  if (h.indexOf("//") === 0) return "https:" + h;
  return BASE + (h[0] === "/" ? "" : "/") + h;
}


function coverHeaders() {
  return { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] };
}
// Multi-candidate cover pick (Thumbzilla lesson): img lazy attrs/srcset,
// video poster, data-bg, and CSS background-image (JAVDay cards use
// .videoBox-cover style="background-image:url(...webp)" with no <img>).
function pickCover($, a, container) {
  const raw = [];
  const add = function (u) { if (u) raw.push(u); };
  const scopes = [a, container];
  scopes.forEach(function (scope) {
    if (!scope || !scope.length) return;
    scope.find("img").each(function () {
      const img = $(this);
      add(img.attr("data-src")); add(img.attr("data-original"));
      add(img.attr("data-lazy-src")); add(img.attr("data-poster"));
      add(img.attr("data-image")); add(img.attr("src"));
      add(String(img.attr("srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
      add(String(img.attr("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
    });
    scope.find("video").each(function () { add($(this).attr("poster")); });
    scope.find("[data-bg], [data-background], [data-cover]").each(function () {
      const el = $(this);
      add(el.attr("data-bg")); add(el.attr("data-background")); add(el.attr("data-cover"));
    });
    const styled = scope.find("[style*='background']").add(scope.filter("[style*='background']"));
    styled.each(function () {
      const m = String($(this).attr("style") || "").match(/background(?:-image)?\s*:\s*url\(['"]?([^'")]+)['"]?\)/i);
      if (m) add(m[1]);
    });
  });
  const cands = [];
  raw.forEach(function (u) {
    const v = absUrl(u);
    if (!v || /placeholder|blank|spacer|loading|1x1|logo|favicon/i.test(v)) return;
    if (cands.indexOf(v) < 0) cands.push(v);
  });
  const still = cands.filter(function (u) { return /\.(jpe?g|png|webp)(\?|#|$)/i.test(u); });
  return (still.length ? still : cands)[0] || "";
}
// Covers are NEVER probed over the network, in lists or detail
// (2026-12-29: probing all ~72 list covers made one list load 75
// requests -- 3 pages + 72 probes -- and gated/slowed it on Mia's JP
// route; the earlier detail-only removal left mergedList still
// probing every list cover). The original cover is kept as parsed,
// with Referer+UA customHeaders/headers for image loading. Only a
// previously confirmed explicit-404 verdict cached by <=1.0.16 (1h
// TTL, key includes the exact cover URL) swaps in the placeholder
// synchronously via fixBrokenCoversCachedOnly; unknown covers are
// never re-probed, so a transient failure cannot blank good covers.
var BROKEN_COVER_FALLBACK = "https://javday.app/favicon.ico";
function cover404Cached(url) {
  try {
    const raw = Widget.storage.get("javday:cover404:v1:" + url);
    if (!raw) return false;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    return !!(o && o.dead && Date.now() - o.t < 3600000);
  } catch (e) { return false; }
}

// Cached-verdict-only cover fixing for list and detail (see above):
// no network probe, only a previously confirmed 404 swaps in the
// placeholder; unknown covers keep the original.
function fixBrokenCoversCachedOnly(items) {
  (items || []).forEach(function (it) {
    if (it && it.posterPath && /img\.javday\.app/i.test(it.posterPath) &&
        cover404Cached(it.posterPath.split("#")[0])) {
      it.posterPath = BROKEN_COVER_FALLBACK;
      it.coverUrl = BROKEN_COVER_FALLBACK;
      it.backdropPath = BROKEN_COVER_FALLBACK;
      it.backdropPaths = [BROKEN_COVER_FALLBACK];
    }
  });
  return items;
}

// Mia 2026-12-28: uncensored first in every list (versions all kept,
// labeled; stable within each rank so site order is otherwise kept).
function sortUncensoredFirst(items) {
  const rankOf = function (it) {
    const t = String(it.genreTitle || "") + " " + String(it.title || "") + " " + String(it.id || "");
    if (/无码中字|無碼.*中字|無碼·中字/.test(t)) return 1;
    if (/无码|無碼|無修正|uncensored|decensored/i.test(t)) return 0;
    if (/中文字幕|chinese-subtitle/i.test(t)) return 2;
    if (/英文字幕|english-subtitle/i.test(t)) return 3;
    return 4;
  };
  return (items || []).map(function (it, i) { return [rankOf(it), i, it]; })
    .sort(function (a, b) { return (a[0] - b[0]) || (a[1] - b[1]); })
    .map(function (x) { return x[2]; });
}
function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("a[href]").each(function () {
    const a = $(this);
    const link = absUrl(a.attr("href"));
    if (!/^https?:\/\/(www\.)?javday\.(app|tv)\//i.test(link)) return;
    if (!/\/(video|videos|watch|detail)\/[^\/]+\/?(\?.*)?$/i.test(link)) return;
    const slug = (link.match(/\/(?:video|videos|watch|detail)\/([^\/\?]+)/i) || [])[1];
    if (!slug || seen[slug]) return;
    const img = a.find("img").first();
    const container = a.closest("article, li, .card, .video-item, div");
    let title = (a.attr("title") || img.attr("alt") ||
      container.find("h2, h3, .title, .video-title").first().text() ||
      a.text() || "").replace(/\s+/g, " ").trim();
    title = title.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, " ").replace(/\s+/g, " ").trim();
    if (!title || title.length < 2) return;
    seen[slug] = 1;
    const cover = pickCover($, a, container);
    const durMatch = container.text().match(/\b\d{1,2}:\d{2}(:\d{2})?\b/);
    items.push({
      id: slug, type: "url", link: link,
      title: title.slice(0, 160), posterPath: cover, coverUrl: cover,
      backdropPath: cover, backdropPaths: cover ? [cover] : [],
      customHeaders: coverHeaders(), headers: coverHeaders(),
      durationText: durMatch ? durMatch[0] : undefined, mediaType: "movie"
    });
  });
  return sortUncensoredFirst(items);
}

// WordPress-style pagination: /page/2/, /category/<slug>/page/2/

// Rex genre/peoples click: detail page uses genreItems/peoples id to open a
// list; the list entry receives genreId/peopleId params, NOT loadDetail(link).
// Ids are site paths; legacy forms (bare slug, "tags:<slug>", full URL) are
// also accepted. No fallback to the entry's own list: unresolvable/empty
// throws instead of showing wrong or empty content.
function hasFilterParams(params) {
  if (!params) return false;
  return !!(params.genreId || params.genre_id || params.genre ||
    params.peopleId || params.people_id || params.people ||
    params.personId || params.actorId);
}
function filterValue(params) {
  const pick = function (v) {
    if (v && typeof v === "object") return v.id || v.title || "";
    return v || "";
  };
  const g = pick(params.genreId || params.genre_id || params.genre);
  if (g) return { kind: "genre", value: String(g).trim() };
  const p = pick(params.peopleId || params.people_id || params.people ||
    params.personId || params.actorId);
  if (p) return { kind: "people", value: String(p).trim() };
  return null;
}
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
// ~50 items per Rex page (2026-12-29): the site page size is not fixed
// in code, so site page 1 is probed to size a fixed stride
// (ceil(50/perPage), capped at 5 site pages; a single page already
// >=50 keeps stride 1 and is never truncated). Rex page N merges site
// pages (N-1)*stride+1 .. N*stride, deduped by id/link, so paging
// never overlaps.
var lastListStride = 0;
async function fetchListPages(urlForPage, page, label) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  // Entry deadline 12s total (2026-12-29 night): ea67's 25s probe/
  // first page + serial 10s extras (35-65s with candidates) likely
  // exceeded Rex's unpublished function limit. Page 1: first page
  // alone first (full remaining budget), extras parallel wait only the
  // remaining budget (cap 6s) and degrade to fewer items; a fast
  // node still merges ~50. Page >1: stride probe capped at 3s,
  // failure reuses the cached stride (fallback 2) instead of
  // erroring; batch first page gets the remaining budget.
  const deadline = Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  let firstItems = null, stride = 0, startItems = null;
  if (page <= 1) {
    try { firstItems = parseList(await fetchHtml(urlForPage(1), undefined, 12000)); }
    catch (e) {
      throw new Error((label || "列表") + "第一页加载失败：" +
        String(e && e.message || e));
    }
    if (!firstItems.length) throw new Error((label || "列表") +
      "第一页没有解析到影片：" + urlForPage(1));
    stride = firstItems.length >= 50 ? 1 :
      Math.min(5, Math.ceil(50 / firstItems.length));
    lastListStride = stride;
    startItems = firstItems;
  } else {
    try {
      const probe = parseList(await fetchHtml(urlForPage(1), undefined, 3000));
      if (!probe.length) return [];
      stride = probe.length >= 50 ? 1 :
        Math.min(5, Math.ceil(50 / probe.length));
      lastListStride = stride;
    } catch (e) { stride = lastListStride || 2; }
  }
  const start = (page - 1) * stride + 1;
  if (!startItems) {
    try {
      startItems = parseList(await fetchHtml(urlForPage(start), undefined, Math.max(1000, remainMs())));
    } catch (e) {
      throw new Error((label || "列表") + "第" + start + "页加载失败：" +
        String(e && e.message || e));
    }
    if (!startItems.length) return [];
  }
  const extraPages = [];
  for (let i = 1; i < stride; i++) extraPages.push(start + i);
  const extraMs = Math.min(6000, remainMs());
  const extraResults = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return [];
    const items = await withTimeout((async function () {
      return parseList(await fetchHtml(urlForPage(pg), undefined, extraMs));
    })(), extraMs, []);
    return items || [];
  }));
  const seen = {}, items = [];
  [startItems].concat(extraResults).forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = it.id || it.link;
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  if (!items.length && page <= 1) throw new Error((label || "列表") +
    "第一页没有解析到影片：" + urlForPage(1));
  return items;
}

// Merged batch is re-sorted whole (uncensored first). Covers are not
// probed (see fixBrokenCoversCachedOnly): original cover + Referer
// headers are kept, so a list load is pages only, no cover requests.
async function mergedList(urlForPage, page, label) {
  return sortUncensoredFirst(
    fixBrokenCoversCachedOnly(await fetchListPages(urlForPage, page, label)));
}
async function loadFilterList(params) {
  const page = Number(params.page) || 1;
  return mergedList(
    function (pg) { return resolveFilterUrl(params, pg); },
    page, "该分类/作者页面");
}

function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  // Front-tag ids: /category/uncensored/, /category/censored/; 中文字幕 has
  // no category page, so it uses the search form "search:中文字幕"
  // ("/search/中文字幕/" and the site's own "/?s=中文字幕" also accepted),
  // translated to WordPress search /?s=<kw> (/page/<n>/?s=<kw>).
  const sm = f.value.match(/^search[:\/](.+)$/i) ||
    f.value.match(/^\/?search\/([^/?#]+)\/?$/i) ||
    f.value.match(/[?&]s=([^&#]+)/);
  if (sm) {
    return BASE + "/search/actor/" + encodeURIComponent(safeDecode(sm[1].replace(/\/$/, ""))) +
      "/" + (page > 1 ? "page/" + page + "/" : "");
  }
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(search\/actor|category|tag)\/[^/]+\/?$/i.test(v)) {
    return BASE + encodeURI(safeDecode(v.replace(/\/?$/, "/"))) + (page > 1 ? "page/" + page + "/" : "");
  }
  let path = "";
  let m = v.match(/^\/?(actress(?:es)?|model|star|actor|tag|category|directors?)\/([^/]+)\/?$/i);
  if (m) path = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
  else if ((m = v.match(/^(tag|category)[:\/](.+)$/i))) path = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
  else if ((m = v.match(/^(?:genre)[:\/](.+)$/i))) path = "/tag/" + m[1] + "/";
  else if ((m = v.match(/^directors?[:\/](.+)$/i))) path = "/director/" + m[1] + "/";
  else if ((m = v.match(/^(?:people|person|actress)[:\/](.+)$/i))) path = "/actress/" + m[1] + "/";
  else if (v.charAt(0) !== "/") path = (f.kind === "people" ? "/actress/" : "/tag/") + v + "/";
  if (!path) throw new Error("无法识别的分类/女优标识：" + f.value);
  return BASE + encodeURI(safeDecode(path)) + (page > 1 ? "page/" + page + "/" : "");
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/";
  const page = Number(params.page) || 1;
  return mergedList(function (pg) {
    return BASE + path + (pg > 1 ? "page/" + pg + "/" : "");
  }, page, "该分类");
}

async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return mergedList(function (pg) {
    return BASE + "/search/actor/" + encodeURIComponent("河北彩花") + "/" +
      (pg > 1 ? "page/" + pg + "/" : "");
  }, page, "河北彩花列表");
}
async function load_uncensored(params) { return loadCatalog(Object.assign({}, params, { path: "/category/uncensored/" })); }
async function load_new_release(params) { return loadCatalog(Object.assign({}, params, { path: "/category/new-release/" })); }
async function load_censored(params) { return loadCatalog(Object.assign({}, params, { path: "/category/censored/" })); }
async function load_chinese_av(params) { return loadCatalog(Object.assign({}, params, { path: "/category/chinese-av/" })); }
async function load_aiav(params) { return loadCatalog(Object.assign({}, params, { path: "/category/aiav/" })); }

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const codeM = kw.match(/^([A-Za-z]{2,10})-?(\d{2,6})$/);
  if (codeM && page === 1) {
    const code = (codeM[1] + "-" + codeM[2]).toUpperCase();
    const slug = (codeM[1] + codeM[2]).toUpperCase();
    return [{ id: slug, type: "url", link: BASE + "/videos/" + slug + "/",
      title: code, mediaType: "movie" }];
  }
  const forms = [
    function (pg) {
      return BASE + "/search/actor/" + encodeURIComponent(kw) + "/" +
        (pg > 1 ? "page/" + pg + "/" : "");
    },
    function (pg) {
      return BASE + "/search/" + encodeURIComponent(kw) + "/" +
        (pg > 1 ? "page/" + pg + "/" : "");
    }
  ];
  for (let i = 0; i < forms.length; i++) {
    try {
      const items = await mergedList(forms[i], page, "搜索");
      if (items.length) return items;
    } catch (e) {
      if (i === forms.length - 1) {
        if (page === 1) throw new Error("没有搜到：" + kw);
        throw e;
      }
    }
  }
  if (page === 1) throw new Error("没有搜到：" + kw);
  return [];
}

function extractStreams(html) {
  const urls = [];
  const push = function (u) {
    const v = absUrl(String(u || "").replace(/\\\//g, "/"));
    if (!v || /_preview\.mp4|kwai|doubleclick/i.test(v)) return;
    if (urls.indexOf(v) < 0) urls.push(v);
  };
  let m;
  const named = /(?:hlsUrl|videoUrl|sourceUrl|file|hls)\s*[:=]\s*['"]([^'"]+\.(?:m3u8|mp4)[^'"]*)['"]/gi;
  while ((m = named.exec(html)) !== null) push(m[1]);
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g;
  while ((m = re.exec(html)) !== null) push(m[0]);
  urls.sort(function (x, y) {
    return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
      qualityNum(y) - qualityNum(x);
  });
  return urls;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/[\/_-](2160|1440|1080|720|480|360|240)(?:[\/_.-]|$)/);
  return m ? Number(m[1]) : 0;
}

// Cache key v2: entries now carry briefName (full synopsis for the
// resource name, like MissAV/JavRate); v1 entries had no brief, so own /
// cached / CDN answers showed a bare "JAVDay".
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("javday:streams:v2:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set("javday:streams:v2:" + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("javday:streams:v2:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
  } catch (e) {}
  return null;
}
function cachedStreams(link) { const o = cachedEntry(link); return o ? o.streams : null; }

// Full synopsis for resource name (description must stay the quality
// group key). Shared by own/cached/CDN branches (MissAV/JavRate
// alignment). Rex also parses quality tokens out of the resource NAME:
// a "4K"/"1080P" tag or title word would make every tier classify as
// that quality, swallowing the other groups in the player filter.
// Strip quality tokens from the brief so description is the only key.
// Conservative (site unverified / Cloudflare): reuse only fields
// detailExtra already parses, no cross-site 番号 answering, and no
// asserted version label -- tags line carries whatever the page says.
function sanitizeBrief(s) {
  return String(s || "")
    .replace(/\b(8K|4K|UHD|2160P|1440P|1080P|720P|480P|360P|240P)\b/gi, "")
    .replace(/：[、,，]\s*/g, "：")
    .replace(/[、,，]\s*(?=[、,，\n]|$)/g, "")
    .replace(/([、,，])\s*\1+/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/^[^\n：]{1,10}：[ \t]*$/gm, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
function briefFromHtml(html, slug, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const title = cleanText(pre ? pre.title :
      ($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d("meta[property='og:description']").attr("content") || ""))
      .replace(/https?:\/\/\S+/g, ""));
    // 番号 only when a real code appears in title or a code-shaped slug;
    // never a raw slug/link.
    const slugSeg = String(slug || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop().toLowerCase();
    const codeM = title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/) ||
      slugSeg.match(/^([a-z]{2,10})-(\d{2,6})$/);
    const code = codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "";
    const extra = pre ? pre.extra : detailExtra(html, $d, slugSeg, "");
    const lines = [];
    if (code) lines.push("番号：" + code);
    if (title) lines.push("标题：" + title);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    const directors = extra.peoples.filter(function (p) { return p.role === "导演"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (directors.length) lines.push("导演：" + directors.map(function (p) { return p.title; }).join("、"));
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) lines.push("时长：" + secToDurText(extra.duration));
    if (extra.rating) lines.push("评分：" + extra.rating);
    const tags = extra.genreItems.map(function (g) { return g.title; }).filter(Boolean);
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    const views = extra.lines.filter(function (l) { return /^观看：/.test(l); })[0];
    if (views) lines.push(views);
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("JAVDay" + (code ? " · " + code : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "JAVDay"; }
}

async function resolveStreams(link) {
  const html = await fetchHtml(link);
  let streams = extractStreams(html);
  if (!streams.length) {
    // Many WordPress tube themes embed the player in an iframe.
    const $ = Widget.html.load(html);
    const embed = absUrl($("iframe[src]").first().attr("src") || "");
    if (embed && embed !== link) {
      try { streams = extractStreams(await withTimeout(fetchHtml(embed, link), 6000)); } catch (e) {}
    }
  }
  return { html: html, streams: streams };
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = /^https?:\/\/(www\.)?javday\.(app|tv)\//i.test(link);
  const entry = cachedEntry(link);
  // Own detail / own cached CDN only; no cross-site 番号 answering
  // (unverified site, conservative -- unlike Jable).
  if (!isDetail && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Cached streams play immediately; a missing brief alone never
  // refetches the detail page (name falls back to the site name).
  if (isDetail && !streams) {
    try {
      const resolved = await resolveStreams(link);
      if (!streams) streams = resolved.streams;
      if (!briefName) briefName = briefFromHtml(resolved.html,
        (link.match(/\/(?:video|videos|watch|detail)\/([^\/\?]+)/i) || [])[1] || "");
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  if (!streams) streams = [];
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "JAVDay", url: u, playerType: "app",
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

// --- detail enrichment helpers (extra parsing is best-effort: failures degrade
// to the plain detail instead of breaking playback) ---
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function durTextToSec(t) {
  const m = String(t || "").match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
  return m ? (Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3])) : 0;
}
function secToDurText(sec) {
  sec = Math.round(Number(sec) || 0);
  if (!sec) return "";
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  const p = function (n) { return (n < 10 ? "0" : "") + n; };
  return h ? h + ":" + p(m) + ":" + p(s) : m + ":" + p(s);
}
function isoDurToSec(s) {
  const m = String(s || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?/);
  return m ? Math.round(Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0)) : 0;
}
function ldVideo($) {
  let out = null;
  $("script[type='application/ld+json']").each(function () {
    if (out) return;
    try {
      const o = JSON.parse($(this).text());
      const arr = Array.isArray(o) ? o : [o];
      for (let i = 0; i < arr.length; i++) {
        const x = arr[i];
        if (x && (x.uploadDate || x.datePublished || x.duration ||
            x.interactionStatistic || x.interactionCount)) { out = x; break; }
      }
    } catch (e) {}
  });
  return out;
}
function fmtCount(n) {
  n = Number(n);
  return isFinite(n) && n > 0 ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "";
}

// Detail parsing: meta/JSON-LD first, scoped tag/category/actress links
// second; everything degrades silently if the markup differs.
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [], backdropPaths: [], lines: [] };
  try {
    const ld = ldVideo($) || {};
    const seenPeople = {};
    $("a[href*='/search/actor/'], a[href*='/actress'], a[href*='/actresses/'], a[href*='/model/'], a[href*='/star/'], a[href*='/actor/']")
      .each(function () {
        const a = $(this);
        if (a.closest("nav, header, footer").length) return;
        const m = (a.attr("href") || "").match(/\/(search\/actor|actress(?:es)?|model|star|actor)\/([^/?#]+)/i);
        const name = cleanText(a.text());
        if (!m || !name || name.length > 40 || seenPeople[m[2]]) return;
        seenPeople[m[2]] = 1;
        const img = a.find("img").first();
        const avatar = absUrl(img.attr("data-src") || img.attr("src") || "");
        const p = { id: "/" + m[1].toLowerCase() + "/" + m[2] + "/", title: name, role: "女优" };
        if (avatar) p.avatar = avatar;
        extra.peoples.push(p);
      });
    extra.peoples = extra.peoples.slice(0, 12);
    // Director after actresses, role 导演. UNVERIFIED (Cloudflare-gated):
    // only unambiguous fields -- /director(s)/ links, og:video:director,
    // JSON-LD director; absent field adds nothing. Id is the site
    // director path, else search form "search:<name>"; resolveFilterUrl
    // accepts both for the peopleId click list.
    const addDirector = function (name, href) {
      name = cleanText(name);
      if (!name || name.length > 40) return;
      const h = String(href || "");
      const dm = (!/^https?:\/\//i.test(h) || /javday\.(app|tv)/i.test(h)) &&
        h.match(/\/(directors?)\/([^/?#]+)/i);
      const did = dm ? "/" + dm[1].toLowerCase() + "/" + dm[2] + "/"
                     : "search:" + name;
      if (seenPeople[did] || extra.peoples.some(function (x) { return x.title === name; })) return;
      seenPeople[did] = 1;
      extra.peoples.push({ id: did, title: name, role: "导演" });
    };
    $("a[href*='/director']").each(function () {
      const a = $(this); const href = a.attr("href") || "";
      if (a.closest("nav, header, footer").length) return;
      if (!/\/(directors?)\/[^/?#]+/i.test(href)) return;
      addDirector(a.attr("title") || a.text(), href);
    });
    if (!extra.peoples.some(function (x) { return x.role === "导演"; })) {
      addDirector($("meta[property='og:video:director']").attr("content") || "", "");
      const dirs = ld && ld.director ? [].concat(ld.director) : [];
      dirs.forEach(function (d) {
        addDirector(typeof d === "string" ? d : d && d.name, d && d.url);
      });
    }
    const seenGenre = {};
    const addGenre = function (a) {
      const href = a.attr("href") || "";
      const m = href.match(/\/(tag|category)\/([^/?#]+)/i);
      const name = cleanText(a.text());
      if (!m || !name || name.length > 40) return;
      const gid = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
      if (seenGenre[gid]) return;
      seenGenre[gid] = 1;
      extra.genreItems.push({ id: gid, title: name });
    };
    $("a[rel='tag'], a[href*='/tag/']").each(function () {
      if (!$(this).closest("nav, header, footer").length) addGenre($(this));
    });
    // Categories only inside the article body, so nav categories stay out.
    $("article a[href*='/category/'], main a[href*='/category/']").each(function () {
      if (!$(this).closest("nav, header, footer").length) addGenre($(this));
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const published = $("meta[property='article:published_time']").attr("content") ||
      ld.uploadDate || ld.datePublished ||
      $("time[datetime]").first().attr("datetime") || "";
    if (published) extra.releaseDate = String(published).slice(0, 10);
    extra.duration = Number($("meta[property='og:video:duration']").attr("content")) ||
      isoDurToSec(ld.duration);
    if (ld.aggregateRating && Number(ld.aggregateRating.ratingValue)) {
      extra.rating = Number(ld.aggregateRating.ratingValue);
    }
    const viewsM = cleanText($("article, main").first().text())
      .match(/([\d,]{2,})\s*(?:views?|次观看|次觀看|观看|觀看)/i);
    const seenImg = {};
    if (cover) { extra.backdropPaths.push(cover); seenImg[cover] = 1; }
    $("article img, main img").each(function () {
      if (extra.backdropPaths.length >= 12) return;
      const img = $(this);
      const src = pickCover($, img, img.parent());
      if (!src || seenImg[src] || /logo|avatar|icon|banner|ads?\b/i.test(src)) return;
      if (img.closest("a[href*='/video'], a[href*='/watch']").length) return;
      seenImg[src] = 1;
      extra.backdropPaths.push(src);
    });
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    const directors = extra.peoples.filter(function (p) { return p.role === "导演"; });
    if (actresses.length) {
      extra.lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    }
    if (directors.length) {
      extra.lines.push("导演：" + directors.map(function (p) { return p.title; }).join("、"));
    }
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    if (viewsM) extra.lines.push("观看：" + viewsM[1]);
    extra.relatedItems = parseList(html).filter(function (x) { return x.id !== slug; }).slice(0, 24);
  } catch (e) {}
  return extra;
}

// Front genre tags: detect 无码/有码/中文字幕 from title/description/tags
// text only (never whole-page text: nav carries those category names on
// every page). 无码 (incl. 無碼/無碼破解/无码破解/uncensored) wins over
// 有码 (incl. 有碼/censored): mutually exclusive, and "uncensored" contains
// "censored" so it must be judged first. Order: 无码/有码, then 中文字幕
// (incl. 中文/字幕/zh-hant/zh-hans/chinese subtitle/subtitle chinese).
// Existing same-name/synonym tags are dropped so the front tag is not duped.
function isFrontTagTitle(name) {
  const t = String(name || "").trim();
  return /^(無碼|无码)(破解|流出|解放)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) || /^(un)?censored$/i.test(t) ||
    /^(chinese\s+subtitle|subtitle\s+chinese)$/i.test(t);
}
function prependFrontGenres(genreItems, text, ids) {
  const t = String(text || "");
  const front = [];
  if (/無碼|无码|uncensored/i.test(t)) front.push({ id: ids.uncensored, title: "无码" });
  else if (/有碼|有码|censored/i.test(t)) front.push({ id: ids.censored, title: "有码" });
  if (/中文字幕|中文|字幕|zh[-_]hant|zh[-_]hans|subtitle\s+chinese|chinese\s+subtitle/i.test(t)) {
    front.push({ id: ids.subtitle, title: "中文字幕" });
  }
  if (!front.length) return genreItems;
  const frontIds = {};
  front.forEach(function (g) { frontIds[g.id] = 1; });
  const rest = (genreItems || []).filter(function (g) {
    return g && !frontIds[g.id] && !isFrontTagTitle(g.title);
  });
  return front.concat(rest);
}

async function loadDetail(link) {
  // Category/tag/actress/search ids (incl. front-tag ids) land here if Rex
  // passes the genre id as link instead of genreId params: list detail.
  const rawLink = String(link || "");
  const pathOnly = rawLink.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(category|tag|actress(?:es)?|model|star|actor|directors?)\/[^/]+\/?$/i.test(pathOnly) ||
      /^search[:\/]/i.test(rawLink) ||
      (/^\/(page\/\d+\/)?$/.test(pathOnly) && /[?&]s=/.test(rawLink))) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(rawLink.replace(/^search[:\/]/i, "")
      .replace(/^.*[?&]s=/, "").split(/[&#]/)[0]
      .replace(/\/$/, "").split("/").pop() || "");
    const name = { uncensored: "无码", censored: "有码" }[seg] || seg;
    return { id: /^search[:\/]/i.test(rawLink) ? rawLink : pathOnly, type: "url",
      link: /^https?:\/\//i.test(rawLink) ? rawLink : BASE + pathOnly,
      title: name, mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const resolved = await resolveStreams(link);
  const $ = Widget.html.load(resolved.html);
  const slug = (link.match(/\/(?:video|videos|watch|detail)\/([^\/\?]+)/i) || [])[1] || link;
  const title = ($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug).trim();
  let cover = absUrl($("meta[property='og:image']").attr("content") ||
    $("meta[name='twitter:image']").attr("content") ||
    $("video").first().attr("poster") || "") ||
    pickCover($, $("main, article").first(), $("body"));
  if (cover && /img\.javday\.app/i.test(cover) &&
      cover404Cached(cover.split("#")[0])) {
    cover = BROKEN_COVER_FALLBACK;
  }
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = resolved.streams;
  if (!streams.length) throw new Error("未找到播放源（可能被 Cloudflare 拦截或播放器结构已变化）");
  const extra = detailExtra(resolved.html, $, slug, cover);
  // Cache with the full brief so loadResource own/cached/CDN answers
  // carry the synopsis in the resource name, not a bare "JAVDay".
  const briefName = briefFromHtml(resolved.html, slug,
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  // Front tags 无码/有码/中文字幕 from title/description/tags text. Ids:
  // 无码/有码 category paths; 中文字幕 has no category page, so search
  // form "search:中文字幕". Resolver accepts all three.
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    title, desc, description,
    $("meta[name='keywords']").attr("content") || "",
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "search:无码",
    censored: "/category/censored/",
    subtitle: "/category/censored/"
  }).slice(0, 24);
  const detail = {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPath: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie", playerType: "app",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (u) { var q = qualityNum(u); if (!q || seen[q]) return false; seen[q] = 1; return true; })
        .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      return (tiers.length ? tiers : [streams[0]]).map(function (u, i) {
        var q = qualityNum(u);
        return {
          id: slug + "-1" + (q ? "-" + q : ""), type: "url", link: link,
          title: q ? "正片 " + q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: u, playerType: "app",
          description: briefName,
          posterPath: cover, coverUrl: cover, backdropPath: cover,
          backdropPaths: cover ? [cover] : [],
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
          headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
  if (extra.peoples.length) detail.peoples = extra.peoples;
  if (extra.genreItems.length) {
    detail.genreItems = extra.genreItems;
    detail.genreTitle = extra.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (extra.relatedItems.length) detail.relatedItems = fixBrokenCoversCachedOnly(extra.relatedItems);
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  if (extra.rating) detail.rating = extra.rating;
  if (extra.duration) { detail.duration = extra.duration; detail.durationText = secToDurText(extra.duration); }
  return detail;
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
