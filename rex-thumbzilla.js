// Rex module: Thumbzilla (https://www.thumbzilla.com) - public pages only
// Aylo front-end, same markup family as Tube8/YouPorn (verified 2026-12-25):
// cards .video-box -> /watch/<id>/, categories /category/<slug>/?page=N,
// sorts /browse/time/ (newest), /most_viewed/, /browse/duration/ (longest),
// search /search/?query=<kw>&page=N, detail mediaDefinitions remote JSON.
var WidgetMetadata = {
  id: "com.mia.thumbzilla",
  title: "Thumbzilla",
  version: "1.0.25",
  detailCacheDuration: 180,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "Thumbzilla 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.thumbzilla.com",
  modules: [
    { id: "kawakita-saika-v2-b4", title: "河北彩花", functionName: "load_kawakita_saika_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian-v2-b4", title: "亚洲", functionName: "load_asian_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese-v2-b4", title: "日本", functionName: "load_japanese_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "newest-v2-b4", title: "最新", functionName: "load_newest_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-viewed-v2-b4", title: "最多观看", functionName: "load_most_viewed_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "longest-v2-b4", title: "最长", functionName: "load_longest_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gay-v2-b4", title: "Gay", functionName: "load_gay_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-v2-b4", title: "素人", functionName: "load_amateur_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf-v2-b4", title: "熟女", functionName: "load_milf_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mature-v2-b4", title: "成熟", functionName: "load_mature_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits-v2-b4", title: "巨乳", functionName: "load_big_tits_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-ass-v2-b4", title: "巨臀", functionName: "load_big_ass_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-v2-b4", title: "主视角", functionName: "load_pov_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian-v2-b4", title: "女同", functionName: "load_lesbian_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai-v2-b4", title: "里番", functionName: "load_hentai_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay-v2-b4", title: "角色扮演", functionName: "load_cosplay_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie-v2-b4", title: "中出", functionName: "load_creampie_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hd-v2-b4", title: "高清", functionName: "load_hd_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "anal-v2-b4", title: "肛交", functionName: "load_anal_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ebony-v2-b4", title: "黑人", functionName: "load_ebony_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bbw-v2-b4", title: "丰满", functionName: "load_bbw_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "threesome-v2-b4", title: "3P", functionName: "load_threesome_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "step-fantasy-v2-b4", title: "继亲剧情", functionName: "load_step_fantasy_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "college-v2-b4", title: "大学", functionName: "load_college_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hardcore-v2-b4", title: "重口", functionName: "load_hardcore_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "webcam-v2-b4", title: "直播录制", functionName: "load_webcam_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "female-orgasm-v2-b4", title: "女性高潮", functionName: "load_female_orgasm_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "popular-with-women-v2-b4", title: "女性热门", functionName: "load_popular_with_women_v2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "east-asian-b4", title: "日韩国产", functionName: "load_east_asian_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-v2-b2-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.thumbzilla.com";
var SITE_TITLE = "Thumbzilla";
var CACHE_NS = "thumbzilla:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?thumbzilla\.com\//i;

function pageUrl(path, page) {
  return BASE + path + (page > 1 ? "?page=" + page : "");
}
function searchUrl(kw, page) {
  return BASE + "/search/?query=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
}
function detailId(link) {
  const m = String(link).match(/\/watch\/(\d+)/i);
  return m ? m[1] : link;
}

// Pick the best cover candidate from a card <img>: some cards carry a
// lazy-load placeholder or an animated .webp/.gif preview in data-src
// while a still .jpg sits in src/srcset (one Gay-row cover stayed black
// on device while neighbours loaded). Prefer still images, skip
// placeholders.
function pickCover(img) {
  const raw = [img.attr("data-src"), img.attr("src"), img.attr("data-poster"),
    img.attr("data-image"),
    String(img.attr("srcset") || "").split(",")[0].trim().split(/\s+/)[0],
    String(img.attr("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0]];
  const cands = [];
  for (const u of raw) {
    const a = absUrl(u);
    if (!a || /placeholder|blank|spacer|loading|1x1/i.test(a)) continue;
    if (cands.indexOf(a) < 0) cands.push(a);
  }
  const still = cands.filter(u => /\.(jpe?g|png)(\?|#|$)/i.test(u));
  return (still.length ? still : cands)[0] || "";
}

// Rex image cache can negatively cache a failed cover by exact URL, and
// the signed pix-cdn77 URL is stable within its ~1h validity, so one
// failed load stays black across list refreshes. A minute-bucket
// fragment changes the cache key without reaching the server, so the
// signature is untouched.
function bustCover(cover) {
  if (!cover || cover.indexOf("pix-cdn77") < 0) return cover;
  return cover.split("#")[0] + "#r=" + Math.floor(Date.now() / 60000);
}

// Some pix-cdn77 frame thumbs are broken upstream: the signed URL itself
// returns 404 "Source is unreachable" even with Referer (verified
// 2026-12-27 on watch/212592771, Gay row first item; its og:image,
// player poster and ld+json thumbnail are the same broken source, and
// the site's own thumbnail_not_available.jpg fallback also 404s).
// Rex then shows a white/grey blank. Verify pix covers with a 1-byte
// Range request and swap broken ones for a placeholder. An explicit-
// 404 verdict is cached in Widget.storage for 1h (key includes the
// exact signed cover URL, fragment stripped), so list refreshes do
// not re-probe known-broken covers; after the TTL (or a fresh
// signature) it re-probes, so the real cover returns by itself once
// upstream fixes the source. ONLY an explicit 404 counts as broken,
// and only that verdict is cached: a non-404 result (403/timeout/
// Source-unreachable body without a 404) is never cached as broken
// (nor as alive -- a signed URL can expire), it just keeps the cover
// for this fetch and re-probes next time:
// 1.0.9 treated any >=400 (incl. 403) as broken, and on the user's
// route the check request itself gets 403 while Rex image loading
// (same Referer+UA) succeeds, so every good pix cover was swapped
// for the placeholder on device (2026-12-27). 403/timeout/any other
// failure keeps the original cover.
var BROKEN_COVER_FALLBACK =
  "https://ea.ypncdn.com/f3c782293bab1eaa354944d5a0bd4d6c1de0c894/thumbzilla/cdn_assets/images/shared/logo.png";
function cover404Cached(url) {
  try {
    const raw = Widget.storage.get("thumbzilla:cover404:v1:" + url);
    if (!raw) return false;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    return !!(o && o.dead && Date.now() - o.t < 3600000);
  } catch (e) { return false; }
}
function cacheCover404(url) {
  try { Widget.storage.set("thumbzilla:cover404:v1:" + url,
    JSON.stringify({ t: Date.now(), dead: 1 })); } catch (e) {}
}
// 起播速度: the cover probe must never block list/detail. Each probe
// races a 1.8s deadline -- on timeout the original cover is kept
// (only an explicit 404, returned in time, swaps the placeholder and
// is cached; the timeout error deliberately carries no 404 /
// Source-unreachable wording so coverAlive's catch keeps the cover).
function withTimeout(promise, ms, label) {
  return Promise.race([promise, new Promise(function (_, reject) {
    rexSetTimeout(function () {
      reject(new Error((label || "请求") + "超时"));
    }, ms);
  })]);
}
var COVER_PROBE_TIMEOUT_MS = 1800;
async function coverAlive(cover) {
  const url = cover.split("#")[0];
  if (cover404Cached(url)) return false;
  try {
    const r = await withTimeout(Widget.http.get(url, {
      headers: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"],
        Range: "bytes=0-0" }
    }), COVER_PROBE_TIMEOUT_MS, "封面探活");
    const status = Number(r && (r.status || r.statusCode ||
      (r.response && r.response.status))) || 0;
    if (status === 404) { cacheCover404(url); return false; }
    const data = r && typeof r.data === "string" ? r.data : "";
    if (status === 0 && /Source is unreachable/i.test(data)) return false;
    return true;
  } catch (e) {
    // Explicit 404 only (and only that is cached); 403/timeout/network
    // errors keep the cover. Source-unreachable without a 404 still
    // swaps in the placeholder this time but is not cached as broken.
    const msg = String(e && e.message || e);
    if (/\b404\b/.test(msg)) { cacheCover404(url); return false; }
    return !/Source is unreachable/i.test(msg);
  }
}
async function fixBrokenCovers(items) {
  // Cap network probes (CPU/IO guard 2026-12-30): the 1.8s race cap
  // never fires without setTimeout, so probing every related cover
  // ran to completion on the detail path. First 8 only; the rest
  // keep original covers (explicit-404 cache still applies in lists).
  const targets = (items || []).filter(function (it) {
    return it && it.posterPath && it.posterPath.indexOf("pix-cdn77") >= 0;
  }).slice(0, 8);
  if (!targets.length) return items;
  const probeAll = (async function () {
    for (let i = 0; i < targets.length; i += 8) {
      await Promise.all(targets.slice(i, i + 8).map(async function (it) {
        if (await coverAlive(it.posterPath)) return;
        it.posterPath = BROKEN_COVER_FALLBACK;
        it.coverUrl = BROKEN_COVER_FALLBACK;
        it.backdropPath = BROKEN_COVER_FALLBACK;
        it.backdropPaths = [BROKEN_COVER_FALLBACK];
      }));
    }
  })();
  // Overall deadline on top of the per-probe one: with ~50 covers the
  // 8-wide batches could otherwise stack several 1.8s rounds before
  // the list/detail returns. Past the deadline the list returns with
  // original covers; probes finishing late still cache explicit-404
  // verdicts, so the next refresh swaps known-broken covers at once.
  await Promise.race([probeAll, new Promise(function (resolve) {
    rexSetTimeout(resolve, COVER_PROBE_TIMEOUT_MS);
  })]);
  return items;
}

// Lists no longer probe covers over the network (2026-12-29: ~50
// probe requests per list competed with the list fetch itself and
// helped time the entry out on device). Only a previously cached
// explicit-404 verdict is applied, synchronously; the network probe
// (fixBrokenCovers) now runs on detail related items only.
function fixBrokenCoversCachedOnly(items) {
  (items || []).forEach(function (it) {
    if (it && it.posterPath && it.posterPath.indexOf("pix-cdn77") >= 0 &&
        cover404Cached(it.posterPath.split("#")[0])) {
      it.posterPath = BROKEN_COVER_FALLBACK;
      it.coverUrl = BROKEN_COVER_FALLBACK;
      it.backdropPath = BROKEN_COVER_FALLBACK;
      it.backdropPaths = [BROKEN_COVER_FALLBACK];
    }
  });
  return items;
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  function push(href, title, cover, dur) {
    const m = String(href || "").match(/\/watch\/(\d+)/i);
    if (!m || seen[m[1]] || !title) return;
    seen[m[1]] = 1;
    cover = bustCover(absUrl(cover));
    items.push({
      id: m[1], type: "url", link: BASE + "/watch/" + m[1] + "/",
      title: title, posterPath: cover, coverUrl: cover,
      backdropPath: cover, backdropPaths: cover ? [cover] : [],
      durationText: dur || undefined, mediaType: "movie",
      // New covers sit on pix-cdn77.ypncdn.com (signed, hotlink-protected
      // like Tube8's pix-cdn77): no Referer -> 403 black cover. Rex sends
      // item customHeaders with poster/image loading. The signature also
      // expires ~1h after the list fetch (validto), so entries cap
      // cacheDuration at 10s (all sites); a day-cached list showed individual
      // black covers once signatures lapsed. Old fi1-ph covers need
      // neither Referer nor signature and never black out.
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] },
      headers: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] }
    });
  }
  $("article.video-box, .video-box").each(function () {
    const card = $(this);
    const a = card.find("a.video-title-text, a.tm_video_title").first();
    const img = card.find("img").first();
    const title = (a.text() || card.attr("aria-label") || img.attr("alt") || "").trim();
    push(a.attr("href") || card.find("a[href*='/watch/']").first().attr("href"), title,
      pickCover(img),
      card.find(".video-duration, .tm_video_duration").first().text().trim());
  });
  if (!items.length) {
    $("a[href*='/watch/']").each(function () {
      const a = $(this);
      const img = a.find("img").first();
      push(a.attr("href"), (a.attr("title") || img.attr("alt") || a.text() || "").trim(),
        pickCover(img), "");
    });
  }
  return items;
}

var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
};

async function fetchHtml(url, timeoutMs) {
  const job = Widget.http.get(url, { headers: HEADERS });
  const r = timeoutMs ? await withTimeout(job, timeoutMs, "列表请求") : await job;
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function absUrl(u) {
  u = String(u || "").replace(/&amp;/g, "&").trim();
  if (!u || u.indexOf("data:") === 0) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  return BASE + (u.charAt(0) === "/" ? u : "/" + u);
}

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
// ~50 items per Rex page: site page 1 probed to size stride
// (ceil(50/perPage), cap 3; >=50 keeps stride 1, never truncated).
var lastListStride = 0;
async function fetchListPages(urlForPage, page, label, deadline, firstCapMs) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  // Entry deadline 12s total (2026-12-29 night): ea67's 25s probe/
  // first page + serial 10s extras (35-65s with candidates) likely
  // exceeded Rex's unpublished function limit. Page 1: first page
  // alone first (full remaining budget), extras parallel wait only the
  // remaining budget (cap 6s) and degrade to fewer items; a fast
  // node still merges ~50. Page >1: stride probe capped at 3s,
  // failure reuses the cached stride (fallback 2) instead of
  // erroring; batch first page gets the remaining budget.
  deadline = deadline || Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  let firstItems = null, stride = 0, startItems = null;
  if (page <= 1) {
    try { firstItems = parseList(await fetchHtml(urlForPage(1), Math.min(firstCapMs || 12000, Math.max(1000, remainMs())))); }
    catch (e) {
      throw new Error((label || "列表") + "第一页加载失败：" +
        String(e && e.message || e));
    }
    if (!firstItems.length) throw new Error((label || "列表") +
      "第一页没有解析到影片：" + urlForPage(1));
    stride = 1;
    lastListStride = stride;
    startItems = firstItems;
  } else { stride = 1; } // no page-1 probe: single page (2026-12-30 speed)
  const start = (page - 1) * stride + 1;
  if (!startItems) {
    try {
      startItems = parseList(await fetchHtml(urlForPage(start), Math.min(firstCapMs || 12000, Math.max(1000, remainMs()))));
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
      return parseList(await fetchHtml(urlForPage(pg), extraMs));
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

async function loadFilterList(params) {
  const page = Number(params.page) || 1;
  return fixBrokenCoversCachedOnly(await fetchListPages(
    function (pg) { return resolveFilterUrl(params, pg); },
    page, "该分类/作者页面"));
}

function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/作者标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "");
  let path = "";
  let m;
  if ((m = v.match(/^\/(?:search_result\.php|searches\.html|search)\/?\?(?:[^#]*&)?(?:search_id|q|query|search|keyword)=([^&#]+)/i))) path = "/search/?query=" + m[1];
  else if (/^(?:无码|無碼|有码|有碼|中文字幕|uncensored|censored|chinese subtitle)$/i.test(v)) path = "/search/?query=" + encodeURIComponent(v);
  else if (/^\/[a-z0-9_-]+\/[^/?#]+\/?(\?.*)?$/i.test(v) &&
      !/^\/(porn-video|watch|video)\//i.test(v)) path = v;
  else if (/^\/(search\/?)(\?.*)?$/i.test(v)) path = v;
  else if ((m = v.match(/^(?:tags?|porntags?)[:\/](.+)$/i))) path = "/porntags/" + m[1] + "/";
  else if ((m = v.match(/^(?:genre|category)[:\/](.+)$/i))) path = "/category/" + m[1] + "/";
  else if ((m = v.match(/^(?:people|person|actor|pornstar)[:\/](.+)$/i))) path = "/pornstar/" + m[1] + "/";
  else if ((m = v.match(/^channel[:\/](.+)$/i))) path = "/channel/" + m[1] + "/";
  else if (v.charAt(0) !== "/" && v.indexOf("/") > 0) path = "/" + v + (v.charAt(v.length - 1) === "/" ? "" : "/");
  else if (v.charAt(0) !== "/") {
    path = f.kind === "people" ? "/pornstar/" + v + "/" : "/category/" + v + "/";
  }
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  path = encodeURI(safeDecode(path));
  if (page > 1) path += (path.indexOf("?") >= 0 ? "&page=" : "?page=") + page;
  return BASE + path;
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fixBrokenCoversCachedOnly(await fetchListPages(
    function (pg) { return pageUrl(params.path, pg); }, page, "该分类",
    params._deadline, params._firstCapMs));
}

async function load_newest(params) { return loadCatalog(Object.assign({}, params, { path: "/browse/time/" })); }
async function load_most_viewed(params) { return loadCatalog(Object.assign({}, params, { path: "/most_viewed/" })); }
async function load_longest(params) { return loadCatalog(Object.assign({}, params, { path: "/browse/duration/" })); }
async function load_gay(params) { return loadCatalog(Object.assign({}, params, { path: "/gay/" })); }
async function load_asian(params) { return loadCatalog(Object.assign({}, params, { path: "/category/asian/" })); }
async function load_japanese(params) { return loadCatalog(Object.assign({}, params, { path: "/category/japanese/" })); }

// 首页专用日韩国产: site "asian/japanese" category pages are polluted with
// western performers, so search JAV/Korean/Chinese terms instead and rank
// titles carrying a JAV code or kana/hangul/han first; obvious non-East-Asian
// markers are dropped.
function isEastAsianTitle(t) {
  t = String(t || "");
  if (/thai|vietnam|filipina|indian|arab|latina|ebony|blonde|african|brazilian/i.test(t)) return false;
  if (/[\u3040-\u30ff\uac00-\ud7a3\u4e00-\u9fff]/.test(t)) return true;
  if (/\b[A-Z]{2,6}[- ]\d{3,4}\b/.test(t)) return true;
  if (/\b(jav|kbj|korean bj|japanese uncensored|uncensored japanese|chinese subtitle|madou)\b/i.test(t)) return true;
  return false;
}
async function loadEastAsian(params, keywords) {
  const page = Number(params && params.page) || 1;
  // Keywords SEQUENTIALLY within the 12s entry deadline (first
  // keyword cap 6s, rest cap 3s), stopping once
  // enough strong hits are in: parallel keyword searches saturated
  // the source and the whole entry timed out on device.
  const seen = {}, strong = [], rest = [];
  const deadline = Date.now() + 12000;
  for (let ki = 0; ki < keywords.length; ki++) {
    if (strong.length >= 20) break; // stop earlier for speed (2026-12-30)
    const remain = deadline - Date.now();
    if (remain < 500) break;
    let list = [];
    try { list = await searchRawPage(keywords[ki], page,
      Math.min(ki === 0 ? 6000 : 3000, remain)); }
    catch (e) { list = []; }
    (list || []).forEach(function (it) {
      const key = it.link || it.id;
      if (!key || seen[key]) return;
      seen[key] = 1;
      if (isEastAsianTitle(it.title)) strong.push(it);
      else if (!/thai|vietnam|filipina|indian|arab|latina|ebony|blonde|african|brazilian/i.test(it.title || "")) rest.push(it);
    });
  }
  const out = strong.length >= 6 ? strong : strong.concat(rest);
  if (!out.length && page <= 1) throw new Error("日韩/国产搜索没有解析到影片，请稍后重试");
  return out;
}
async function load_east_asian_home(params) { if (hasFilterParams(params)) return loadFilterList(params); return loadEastAsian(params, ["japanese uncensored", "jav uncensored", "korean bj", "国产"]); }
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "/category/amateur/" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "/category/milf/" })); }
async function load_mature(params) { return loadCatalog(Object.assign({}, params, { path: "/category/mature/" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bigtits/" })); }
async function load_big_ass(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bigass/" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/category/pov/" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/category/lesbian/" })); }
async function load_hentai(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hentai/" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "/category/cosplay/" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "/category/creampie/" })); }
async function load_hd(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hd/" })); }
async function load_anal(params) { return loadCatalog(Object.assign({}, params, { path: "/category/anal/" })); }
async function load_ebony(params) { return loadCatalog(Object.assign({}, params, { path: "/category/ebony/" })); }
async function load_bbw(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bbw/" })); }
async function load_threesome(params) { return loadCatalog(Object.assign({}, params, { path: "/category/threesome/" })); }
async function load_step_fantasy(params) { return loadCatalog(Object.assign({}, params, { path: "/category/stepfantasy/" })); }
async function load_college(params) { return loadCatalog(Object.assign({}, params, { path: "/category/college/" })); }
async function load_hardcore(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hardcore/" })); }
async function load_webcam(params) { return loadCatalog(Object.assign({}, params, { path: "/category/webcam/" })); }
async function load_female_orgasm(params) { return loadCatalog(Object.assign({}, params, { path: "/category/femaleorgasm/" })); }
async function load_popular_with_women(params) { return loadCatalog(Object.assign({}, params, { path: "/category/popular-with-women/" })); }

// Rex passes the search term as params.keyword, but other clients may use
// query/q/search/etc.; accept all of them (and a bare string) so search
// never silently returns empty for a valid term.
function searchKeyword(params) {
  if (!params) return "";
  if (typeof params === "string") return params.trim();
  const fields = ["keyword", "keywords", "query", "q", "search", "key", "term", "text", "name", "title"];
  for (let i = 0; i < fields.length; i++) {
    let v = params[fields[i]];
    if (v && typeof v === "object") v = v.keyword || v.query || v.title || v.name || v.id || "";
    if (v !== undefined && v !== null && String(v).trim()) return String(v).trim();
  }
  return "";
}


// 河北彩花入口: fixed search keyword; genre/people taps still take
// precedence because search() checks filter params first.
async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  // Max 2 keyword searches (2026-12-29: the old 4-keyword serial
  // chain plus pornstar page plus cover probes was ~23 requests and
  // timed out on device), then straight to the Japanese category
  // fallback so the entry loads instead of erroring.
  const keywords = ["Saika Kawakita", "Kawakita Saika"];
  const deadline = Date.now() + 12000;
  for (let i = 0; i < keywords.length; i++) {
    if (deadline - Date.now() < 1200) break;
    try {
      const kw = keywords[i];
      const items = await fetchListPages(
        function (pg) { return searchUrl(kw, pg); }, page, "河北彩花搜索",
        deadline, i === 0 ? 6000 : 3000);
      if (items.length) return fixBrokenCoversCachedOnly(items);
    } catch (e) {}
  }
  return loadCatalog(Object.assign({}, params,
    { path: "/category/japanese/", _deadline: deadline, _firstCapMs: 3000 }));
}

// One site page only; loadEastAsian aggregates 4 keywords itself.
async function searchRawPage(kw, page, timeoutMs) {
  return fixBrokenCoversCachedOnly(parseList(
    await fetchHtml(searchUrl(kw, page), timeoutMs || 6000)));
}
async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = searchKeyword(params);
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fixBrokenCoversCachedOnly(await fetchListPages(
    function (pg) { return searchUrl(kw, pg); }, page, "搜索"));
}

// --- playback sources: mediaDefinitions in detail page (Aylo player config) ---
// Direct entries carry per-quality HLS urls; "remote" entries point to a
// JSON endpoint (/media/hls, /media/mp4, /video/get_media) listing qualities.
function mediaDefinitions(html) {
  const re = /"?mediaDefinitions"?\s*[:=]\s*\[/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const start = html.indexOf("[", m.index);
    let depth = 0, quote = "", esc = false, end = -1;
    for (let i = start; i < html.length; i++) {
      const ch = html.charAt(i);
      if (quote) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === quote) quote = "";
        continue;
      }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === "[") depth++;
      else if (ch === "]" && --depth === 0) { end = i; break; }
    }
    if (end < 0) continue;
    try {
      const arr = JSON.parse(html.slice(start, end + 1));
      if (Array.isArray(arr) && arr.some(function (x) { return x && x.videoUrl; })) return arr;
    } catch (e) {}
  }
  return [];
}

function qualityOf(item, url) {
  let q = item && item.quality;
  if (Array.isArray(q)) q = q[0];
  q = Number(q) || Number(item && item.height) || 0;
  if (!q) {
    const m = String(url || "").match(/(2160|1440|1080|720|480|360|240)[pP]/);
    if (m) q = Number(m[1]);
  }
  return q;
}

async function resolveStreams(html, link) {
  const entries = [];
  function add(url, item) {
    url = absUrl(String(url || "").replace(/\\\//g, "/"));
    if (!url || !/\.(m3u8|mp4)(\?|$)/i.test(url)) return;
    const format = /\.m3u8(\?|$)/i.test(url) ? "hls" : "mp4";
    entries.push({ url: url, q: qualityOf(item, url), f: format, d: !!(item && item.defaultQuality) });
  }
  const defs = mediaDefinitions(html);
  // Remote definitions (HLS + MP4 JSON endpoints) were fetched
  // serially with no timeout, so one slow endpoint delayed 起播 by
  // its full latency on top of the other. Fetch them in parallel,
  // each capped at 8s and degrading to nothing on timeout/failure;
  // results are added back in definition order so tier/dedupe
  // behaviour is unchanged.
  const remoteJobs = defs.map(async function (item) {
    if (!item || !item.videoUrl || !item.remote) return null;
    try {
      const r = await withTimeout(Widget.http.get(absUrl(item.videoUrl), {
        headers: Object.assign({}, HEADERS, { "Accept": "application/json,text/plain,*/*", "Referer": link })
      }), 8000, "播放源请求");
      let payload = r && r.data !== undefined ? r.data : r;
      if (typeof payload === "string") { try { payload = JSON.parse(payload); } catch (e) { payload = []; } }
      return Array.isArray(payload) ? payload : [];
    } catch (e) { return []; }
  });
  const remoteResults = await Promise.all(remoteJobs);
  defs.forEach(function (item, i) {
    if (!item || !item.videoUrl) return;
    if (item.remote) {
      (remoteResults[i] || []).forEach(function (sub) {
        if (sub && sub.videoUrl) add(sub.videoUrl, sub);
      });
    } else {
      add(item.videoUrl, item);
    }
  });
  if (!entries.length) {
    const re = /https?:\/\/[^\s'"<>\\]+\.m3u8[^\s'"<>\\]*/g;
    let m;
    var __unesc = html.replace(/\\\//g, "/");
    while ((m = re.exec(__unesc)) !== null) {
      if (/preview|mediabook|thumb/i.test(m[0])) continue;
      add(m[0], null);
    }
  }
  // Dual source per tier (Mia 2026-12-29, Madou-style switchable
  // sources): HLS and MP4 are different CDN hosts/formats, keep both,
  // HLS first (default), MP4 as the switchable fallback.
  const byQF = {};
  entries.forEach(function (e) {
    const k = e.q + "|" + e.f;
    if (!byQF[k] || e.d) byQF[k] = e;
  });
  return Object.keys(byQF).map(function (k) { return byQF[k]; })
    .sort(function (a, b) { return b.q - a.q || (a.f === b.f ? 0 : a.f === "hls" ? -1 : 1); });
}

function pickDefault(streams) {
  for (let i = 0; i < streams.length; i++) if (streams[i].d && streams[i].f !== "mp4") return streams[i];
  for (let i = 0; i < streams.length; i++) if (streams[i].d) return streams[i];
  for (let i = 0; i < streams.length; i++) if (streams[i].q === 720) return streams[i];
  return streams[0];
}

function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set(CACHE_NS + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set(CACHE_NS + u, payload); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    // 60s, aligned with detailCacheDuration (Rex already holds the
    // same stream URLs in the 60s-cached detail/episodes); the 10s
    // loadResource module cache re-asks but is answered from here
    // instantly instead of refetching detail + remote definitions.
    if (o && o.streams && o.streams.length && Date.now() - o.t < 60000) return o;
  } catch (e) {}
  return null;
}
function cachedStreams(link) { const o = cachedEntry(link); return o ? o.streams : null; }

// Full synopsis for the resource name (description stays the quality
// group key), aligned with MissAV/JavRate: own/cached answers carry it
// too, not just a bare site name. No 番号 system here, so no cross-site
// answering -- foreign links still return [].
// Rex also parses quality tokens out of the resource NAME: a "4K"/"1080P"
// in the title/tags would make every tier classify as that quality,
// swallowing the other groups in the player filter. Strip quality tokens
// from the brief so description stays the only group key.
function sanitizeBrief(s) {
  return String(s || "")
    .replace(/\b(8K|4K|2K|UHD|QHD|FHD|HD|(?:2160|1440|1080|720|576|480|360|240|144)P\d{0,2})\b/gi, "")
    .replace(/[\[(【]\s*[\])】]/g, "")
    .replace(/：[ \t]+/g, "：")
    .replace(/：[、,，]\s*/g, "：")
    .replace(/[、,，]\s*(?=[、,，\n]|$)/g, "")
    .replace(/([、,，])\s*\1+/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/：\s*\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+\n/g, "\n").trim();
}
function briefFromDetail(title, desc, extra, genreItems) {
  extra = extra || {};
  const lines = [];
  title = cleanText(title);
  desc = cleanText(String(desc || "").replace(/https?:\/\/\S+/g, ""));
  if (title) lines.push("标题：" + title);
  const peoples = extra.peoples || [];
  const authors = peoples.filter(function (x) { return x.role !== "演员"; })
    .map(function (x) { return x.title; }).filter(Boolean);
  const actors = peoples.filter(function (x) { return x.role === "演员"; })
    .map(function (x) { return x.title; }).filter(Boolean);
  if (authors.length) lines.push("作者：" + authors.join("、"));
  if (actors.length) lines.push("演员：" + actors.join("、"));
  if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
  const dur = fmtDuration(extra.duration);
  if (dur) lines.push("时长：" + dur);
  const meta = extra.lines || [];
  meta.forEach(function (l) { if (/^(观看|点赞|好评率)：/.test(l)) lines.push(l); });
  if (extra.views && !meta.some(function (l) { return l.indexOf("观看：") === 0; }))
    lines.push("观看：" + extra.views);
  if (extra.rating && !meta.some(function (l) { return l.indexOf("好评率：") === 0; }))
    lines.push("评分：" + extra.rating);
  const tags = (genreItems || extra.genreItems || [])
    .map(function (g) { return g.title; }).filter(Boolean);
  if (tags.length) lines.push("标签：" + tags.join("、"));
  if (desc && desc !== title) lines.push("简介：" + desc);
  return sanitizeBrief(SITE_TITLE + (lines.length ? "\n" + lines.join("\n") : ""));
}
function briefFromHtml(html, link) {
  try {
    const $d = Widget.html.load(html);
    const title = $d("meta[property='og:title']").attr("content") || $d("h1").first().text() || "";
    const desc = $d("meta[property='og:description']").attr("content") || "";
    const extra = detailExtra($d, html, detailId(link), "");
    return briefFromDetail(title, desc, extra, frontGenreItems([title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "), extra.genreItems));
  } catch (e) { return SITE_TITLE; }
}

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.
async function loadResource(params) {
  const link = String((params && params.link) || "");
  const entry = cachedEntry(link);
  const isOwn = HOST_RE.test(link);
  if (!isOwn && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? entry.briefName : "");
  if (isOwn && !streams) {
    // Own detail link with no cached streams: fetch once. Cached
    // streams without a briefName are answered as-is (hint fallback
    // below) instead of refetching the detail page for the synopsis.
    try {
      const html = await withTimeout(fetchHtml(link), 15000, "Thumbzilla 播放源请求");
      if (!streams) streams = await resolveStreams(html, link);
      if (!briefName) briefName = briefFromHtml(html, link);
      if (streams && streams.length) { cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName); }
    } catch (e) {}
  }
  if (!streams) streams = [];
  if (!briefName) {
    // Cached CDN answer with no stored brief and no detail link to
    // refetch (no 番号 to search by): fall back to Rex's title hint.
    const hint = cleanText((params && (params.seriesName || params.episodeName)) || "");
    if (hint && !/^https?:\/\//i.test(hint) && sanitizeBrief(hint))
      briefName = sanitizeBrief(SITE_TITLE + "\n标题：" + hint);
  }
  return streams.map(function (s) {
    return { name: (briefName || SITE_TITLE) + (s.f ? " · " + s.f.toUpperCase() : ""), url: s.url,
      description: s.q ? s.q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" };
  });
}

// --- detail enrichment helpers (best-effort; failures degrade to empty) ---
function cleanText(v) { return String(v || "").replace(/\s+/g, " ").trim(); }
function fmtDuration(sec) {
  sec = Number(sec) || 0;
  if (!sec) return undefined;
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = sec % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return (h ? h + ":" : "") + mm + ":" + String(ss).padStart(2, "0");
}
function isoDate(v) {
  if (!v) return undefined;
  const m = String(v).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + "-" + m[2] + "-" + m[3];
  const months = { january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
    july: "07", august: "08", september: "09", october: "10", november: "11", december: "12" };
  const m2 = String(v).match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (m2 && months[m2[1].toLowerCase()])
    return m2[3] + "-" + months[m2[1].toLowerCase()] + "-" + String(m2[2]).padStart(2, "0");
  return undefined;
}
function ldVideo($) {
  let out = null;
  $("script[type='application/ld+json']").each(function () {
    try {
      const d = JSON.parse($(this).text());
      (d && d["@graph"] ? d["@graph"] : [d]).forEach(function (g) {
        if (g && g["@type"] === "VideoObject") out = g;
      });
    } catch (e) {}
  });
  return out;
}
function ptSeconds(v) {
  const m = String(v || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?/);
  return m ? (Number(m[1]) || 0) * 3600 + (Number(m[2]) || 0) * 60 + Math.round(Number(m[3]) || 0) : 0;
}
function descWithMeta(lines, desc) {
  const head = lines.filter(Boolean).join("\n");
  if (!head) return desc || "";
  return desc ? head + "\n\n" + desc : head;
}

function roleOf(href) {
  if (/\/channel\//.test(href)) return "频道";
  if (/\/pornstar\//.test(href)) return "演员";
  return "上传者";
}

// Extra detail fields: uploader (.submitByLink + avatar), pornstars
// (#metaDataPornstarInfo), category/tag pills (.videoTags), published date,
// view count / like-% (data-testid), related cards via parseList. The player
// poster is a single signed still, so backdropPaths stays [cover].
// Front genre tags (无码/有码/中文字幕) prepended to genreItems; ids are
// site search paths opened through loadFilterList/resolveFilterUrl.
function frontGenreItems(text, existing) {
  const t = String(text || "");
  const uncensored = /无码|無碼|uncensored/i.test(t);
  const censored = !uncensored && /有码|有碼|censored/i.test(t);
  const subtitle = /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  const front = [];
  if (uncensored) front.push({ id: "/search/?query=" + encodeURIComponent("uncensored"), title: "无码" });
  else if (censored) front.push({ id: "/search/?query=" + encodeURIComponent("censored"), title: "有码" });
  if (subtitle) front.push({ id: "/search/?query=" + encodeURIComponent("chinese subtitle"), title: "中文字幕" });
  if (!front.length) return existing || [];
  const rest = (existing || []).filter(function (g) {
    const name = String((g && g.title) || "");
    if ((uncensored || censored) && /无码|無碼|有码|有碼|uncensored|censored/i.test(name)) return false;
    if (subtitle && /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(name)) return false;
    return true;
  });
  return front.concat(rest).slice(0, 24);
}

function detailExtra($, html, id, cover) {
  const extra = { peoples: [], genreItems: [], backdropPaths: cover ? [cover] : [], relatedItems: [] };
  try {
    const seenP = {};
    function addPerson(href, name, avatar) {
      href = href || ""; name = cleanText(name).replace(/,\s*$/, "");
      const key = href || name;
      if (!name || seenP[key]) return;
      seenP[key] = 1;
      const hp = href.replace(/^https?:\/\/[^/]+/i, "");
      extra.peoples.push({ id: hp || "/search/?query=" + encodeURIComponent(name),
        title: name, avatar: avatar || undefined, role: roleOf(href) });
    }
    const up = $(".submitByLink a").first();
    let avatar = $(".user-avatar-wrapper img.userAvatar").first().attr("src") || "";
    if (avatar && avatar.charAt(0) === "/") avatar = BASE + avatar;
    if (up.length) addPerson(up.attr("href"), up.text(), avatar);
    $("#metaDataPornstarInfo a.metaDataPornstarLink").each(function () {
      addPerson($(this).attr("href"), $(this).text(), "");
    });
    const seenG = {};
    $(".videoTags a.categories-tags, .videoTags a[href*='/porntags/']").each(function () {
      const a = $(this), href = a.attr("href") || "", name = cleanText(a.text());
      const key = href || name.toLowerCase();
      if (!name || seenG[key]) return;
      seenG[key] = 1;
      const hp = href.replace(/^https?:\/\/[^/]+/i, "");
      extra.genreItems.push({ id: hp || "/search/?query=" + encodeURIComponent(name), title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const ld = ldVideo($);
    if (ld) {
      extra.releaseDate = isoDate(ld.uploadDate);
      extra.duration = ptSeconds(ld.duration) || undefined;
    }
    if (!extra.releaseDate)
      extra.releaseDate = isoDate(cleanText($("[data-testid='watch-published-on']").first().text()));
    if (!extra.duration)
      extra.duration = Number($("meta[property='video:duration']").attr("content")) || undefined;
    extra.views = cleanText($("[data-testid='video-view-count']").first().text()) || undefined;
    const pct = parseFloat(cleanText($("[data-testid='video-rating-percent']").first().text()));
    if (pct > 0) extra.rating = Math.round(pct) / 10;
    extra.relatedItems = parseList(html)
      .filter(function (it) { return it.id !== id; })
      .slice(0, 24);
  } catch (e) {}
  return extra;
}

async function loadDetail(link) {
  const html = await withTimeout(fetchHtml(link), 20000, "Thumbzilla 详情请求");
  const $ = Widget.html.load(html);
  const id = detailId(link);
  const title = ($("meta[property='og:title']").attr("content") || $("h1").first().text() || id).trim();
  let cover = absUrl($("meta[property='og:image']").attr("content") || "");
  // Cover probe (1.8s cap, explicit-404 only) runs in parallel with
  // stream resolution instead of serially before it.
  const coverProbe = cover.indexOf("pix-cdn77") >= 0
    ? coverAlive(cover) : Promise.resolve(true);
  const desc = ($("meta[property='og:description']").attr("content") || "").trim();
  const streams = await resolveStreams(html, link);
  if (!(await coverProbe)) cover = BROKEN_COVER_FALLBACK;
  if (!streams.length) throw new Error("未找到播放源（可能需要登录、地区限制或站点结构已变化）");
  const main = pickDefault(streams);
  const extra = detailExtra($, html, id, cover);
  await fixBrokenCovers(extra.relatedItems);
  const author = extra.peoples.length ? extra.peoples[0].title : "";
  const genreItems = frontGenreItems(
    [title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "),
    extra.genreItems);
  const briefName = briefFromDetail(title, desc, extra, genreItems);
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  // One season per quality tier (season = tier index, episode 1); loadResource kept.
  return {
    id: id, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: descWithMeta([
      author ? "作者：" + author : "",
      extra.releaseDate ? "发布日期：" + extra.releaseDate : "",
      extra.views ? "观看：" + extra.views : ""
    ], desc),
    mediaType: "movie",
    peoples: extra.peoples.length ? extra.peoples : undefined,
    genreItems: genreItems.length ? genreItems : undefined,
    genreTitle: genreItems.length ? genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: extra.relatedItems.length ? extra.relatedItems : undefined,
    releaseDate: extra.releaseDate,
    rating: extra.rating,
    duration: extra.duration,
    durationText: fmtDuration(extra.duration),
    videoUrl: main.url, playerType: "app",
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    // Same-tier HLS/MP4 sources as episodes (season per tier,
    // episode per source): Rex excludes the source module from
    // playback-resource aggregation, own source shows as one 其他
    // card there, so episodes are the switchable surface.
    episodeItems: (function () {
      var sorted = streams.filter(function (s) { return s.q; }).slice()
        .sort(function (x, y) { return y.q - x.q; });
      var list = sorted.length ? sorted : [main];
      var tierIdx = {}, epCount = {};
      return list.map(function (s) {
        var q = s.q || 0;
        if (!(q in tierIdx)) tierIdx[q] = Object.keys(tierIdx).length;
        epCount[q] = (epCount[q] || 0) + 1;
        var multi = list.filter(function (x) { return (x.q || 0) === q; }).length > 1;
        var tag = s.f ? s.f.toUpperCase() : "";
        return {
          id: id + "-1" + (q ? "-" + q : "") + (multi ? "-" + epCount[q] : ""),
          type: "url", link: link,
          title: (q ? "正片 " + q + "P" : "正片") + (multi && tag ? " · " + tag : ""),
          season: tierIdx[q] + 1, episode: epCount[q], videoUrl: s.url, playerType: "app",
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
}

// Entry ids/functionNames carry a -v2/_v2 suffix (1.0.7) purely to
// bust Rex list caches keyed by entry: lists fetched under older
// versions (day-long default cache, expired signed covers, percent
// titles) otherwise survive module updates until the module is
// deleted. Logic is unchanged; aliases point at the same loaders.
var load_kawakita_saika_v2 = load_kawakita_saika;
var load_newest_v2 = load_newest;
var load_most_viewed_v2 = load_most_viewed;
var load_longest_v2 = load_longest;
var load_gay_v2 = load_gay;
var load_asian_v2 = load_asian;
var load_japanese_v2 = load_japanese;
var load_amateur_v2 = load_amateur;
var load_milf_v2 = load_milf;
var load_mature_v2 = load_mature;
var load_big_tits_v2 = load_big_tits;
var load_big_ass_v2 = load_big_ass;
var load_pov_v2 = load_pov;
var load_lesbian_v2 = load_lesbian;
var load_hentai_v2 = load_hentai;
var load_cosplay_v2 = load_cosplay;
var load_creampie_v2 = load_creampie;
var load_hd_v2 = load_hd;
var load_anal_v2 = load_anal;
var load_ebony_v2 = load_ebony;
var load_bbw_v2 = load_bbw;
var load_threesome_v2 = load_threesome;
var load_step_fantasy_v2 = load_step_fantasy;
var load_college_v2 = load_college;
var load_hardcore_v2 = load_hardcore;
var load_webcam_v2 = load_webcam;
var load_female_orgasm_v2 = load_female_orgasm;
var load_popular_with_women_v2 = load_popular_with_women;

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
