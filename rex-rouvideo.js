// Rex module: RouVideo 肉视频 (https://rou.video) - public pages only
// Verified 2026-12-25: SSR pages; list /v?order=createdAt|viewCount|
// likeCount&page=N, tags /t/<tag>?page=N, search /search?q=<kw>&page=N,
// detail /v/<id> with TanStack SSR loader data (video object + ev payload).
// Playback: ev decodes (base64 + char shift, same as site player) to
// videoUrl=/api/hls/<id>, which 302s to a PNG-wrapped HLS playlist whose
// segments are PNG-wrapped TS (roUd chunk). Verified by unwrapping locally;
// AVPlayer cannot unwrap PNG-HLS (black screen, no seek), so playback
// needs the Loon plugin "肉视频 PNG-HLS 解包" (rouvideo-unwrap.plugin in
// LYDevils/LOON) which intercepts rou.video/api/hls* and unwraps playlist
// + segments. The official videoUrl is returned unchanged.
var WidgetMetadata = {
  id: "com.mia.rouvideo",
  title: "RouVideo 肉视频",
  version: "1.0.9",
  requiredVersion: "0.0.7",
  contentType: "video",
  detailCacheDuration: 60,
  description: "肉视频公开页面列表、搜索与播放（播放需 Loon「肉视频 PNG-HLS 解包」插件）",
  author: "Mia",
  site: "https://rou.video",
  modules: [
    { id: "kawakita-saika-b3", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "newest-b3", title: "最新", functionName: "load_newest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-viewed-b3", title: "最多观看", functionName: "load_most_viewed", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-liked-b3", title: "最多喜欢", functionName: "load_most_liked", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "guochan-b3", title: "国产AV", functionName: "load_guochan", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "zipai-b3", title: "自拍流出", functionName: "load_zipai", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tanhua-b3", title: "探花", functionName: "load_tanhua", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japan-b3", title: "日本", functionName: "load_japan", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "madou-b3", title: "麻豆传媒", functionName: "load_madou", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "onlyfans-b3", title: "OnlyFans", functionName: "load_onlyfans", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "subtitle-b3", title: "中文字幕", functionName: "load_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "shunu-b3", title: "熟女", functionName: "load_shunu", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "juru-b3", title: "巨乳", functionName: "load_juru", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "zhongchu-b3", title: "中出", functionName: "load_zhongchu", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "renqi-b3", title: "人妻", functionName: "load_renqi", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "siwa-b3", title: "丝袜", functionName: "load_siwa", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tangxin-b3", title: "糖心Vlog", functionName: "load_tangxin", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mitao-b3", title: "蜜桃影像", functionName: "load_mitao", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tianmei-b3", title: "天美传媒", functionName: "load_tianmei", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "studio91-b3", title: "91制片厂", functionName: "load_91", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "xingkong-b3", title: "星空无限", functionName: "load_xingkong", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "jingdong-b3", title: "精东影业", functionName: "load_jingdong", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "xingba-b3", title: "杏吧传媒", functionName: "load_xingba", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ai-drama-b3", title: "AI短剧", functionName: "load_ai_drama", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "modern-b3", title: "现代", functionName: "load_modern", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "city-b3", title: "都市", functionName: "load_city", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b3", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://rou.video";
var SITE_TITLE = "RouVideo 肉视频";
var CACHE_NS = "rouvideo:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?rou\.video\//i;

function pageUrl(path, page) {
  const p = encodeURI(path);
  return BASE + p + (page > 1 ? (p.indexOf("?") >= 0 ? "&page=" : "?page=") + page : "");
}
function searchUrl(kw, page) {
  return BASE + "/search?q=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
}
function detailId(link) {
  const m = String(link).match(/\/v\/([a-z0-9]+)/i);
  return m ? m[1] : link;
}
// Card duration text is like "9分33秒" / "1小時2分3秒"; normalize to m:ss.
function durText(t) {
  t = String(t || "").trim();
  const m = t.match(/(?:(\d+)\s*(?:小時|小时|h))?\s*(?:(\d+)\s*(?:分|m))?\s*(?:(\d+)\s*(?:秒|s))?/);
  if (m && (m[1] || m[2] || m[3])) {
    const h = Number(m[1]) || 0, mm = Number(m[2]) || 0, ss = Number(m[3]) || 0;
    return (h ? h + ":" + String(mm).padStart(2, "0") : String(mm)) + ":" + String(ss).padStart(2, "0");
  }
  return t || undefined;
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("a[href*='/v/']").each(function () {
    const a = $(this);
    const m = String(a.attr("href") || "").match(/^\/v\/([a-z0-9]+)\/?$/i);
    if (!m || seen[m[1]]) return;
    const img = a.find("img").first();
    const title = (a.find("h3").first().text() || img.attr("alt") || "").replace(/\s+/g, " ").trim();
    if (!title) return;
    seen[m[1]] = 1;
    const cover = absUrl(img.attr("src") || img.attr("data-src") || "");
    let dur = "";
    a.find("span").each(function () {
      const t = $(this).text().trim();
      if (!dur && /^(\d+\s*(?:小時|小时))?\s*(\d+\s*分)?\s*\d+\s*秒$/.test(t)) dur = t;
    });
    items.push({
      id: m[1], type: "url", link: BASE + "/v/" + m[1],
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText(dur), mediaType: "movie"
    });
  });
  return items;
}

var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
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

async function fetchHtml(url, timeoutMs) {
  // Default 10s (detail); list pages pass deadline budgets
  // (see fetchListPages).
  const r = await withTimeout(Widget.http.get(url, { headers: HEADERS }),
    timeoutMs || 10000);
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
    try { firstItems = parseList(await fetchHtml(urlForPage(1), 12000)); }
    catch (e) {
      throw new Error((label || "列表") + "第一页加载失败：" +
        String(e && e.message || e));
    }
    if (!firstItems.length) throw new Error((label || "列表") +
      "第一页没有解析到影片：" + urlForPage(1));
    stride = firstItems.length >= 50 ? 1 :
      Math.min(3, Math.ceil(50 / firstItems.length));
    lastListStride = stride;
    startItems = firstItems;
  } else {
    try {
      const probe = parseList(await fetchHtml(urlForPage(1), 3000));
      if (!probe.length) return [];
      stride = probe.length >= 50 ? 1 :
        Math.min(3, Math.ceil(50 / probe.length));
      lastListStride = stride;
    } catch (e) { stride = lastListStride || 2; }
  }
  const start = (page - 1) * stride + 1;
  if (!startItems) {
    try {
      startItems = parseList(await fetchHtml(urlForPage(start), Math.max(1000, remainMs())));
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
  return fetchListPages(
    function (pg) { return resolveFilterUrl(params, pg); },
    page, "该分类/作者页面");
}

function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/作者标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "");
  let path = "";
  let m;
  if ((m = v.match(/^\/(?:search)\/?\?(?:[^#]*&)?(?:q|query|search|keyword)=([^&#]+)/i)))
    return searchUrl(safeDecode(m[1].replace(/\+/g, " ")), page);
  if (/^(?:无码|無碼|有码|有碼|中文字幕|uncensored|censored)$/i.test(v)) {
    // 中文字幕 is a real tag here; version words fall back to search.
    path = /中文字幕/.test(v) ? "/t/中文字幕" : "";
    if (!path) return searchUrl(v, page);
  }
  else if (/^\/t\/[^/?#]+\/?(\?.*)?$/i.test(v)) path = v;
  else if (/^\/v\?(.*)$/i.test(v)) path = v;
  else if ((m = v.match(/^(?:tags?|genre|category|people|person|actor|studio|publisher)[:\/](.+)$/i)))
    path = "/t/" + safeDecode(m[1]);
  else if (v.charAt(0) !== "/" && v.indexOf("/") > 0) path = "/" + v;
  else if (v.charAt(0) !== "/") path = "/t/" + v;
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  path = encodeURI(safeDecode(path));
  if (page > 1) path += (path.indexOf("?") >= 0 ? "&page=" : "?page=") + page;
  return BASE + path;
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(
    function (pg) { return pageUrl(params.path, pg); }, page, "该分类");
}

async function load_newest(params) { return loadCatalog(Object.assign({}, params, { path: "/v?order=createdAt" })); }
async function load_most_viewed(params) { return loadCatalog(Object.assign({}, params, { path: "/v?order=viewCount" })); }
async function load_most_liked(params) { return loadCatalog(Object.assign({}, params, { path: "/v?order=likeCount" })); }
async function load_guochan(params) { return loadCatalog(Object.assign({}, params, { path: "/t/國產AV" })); }
async function load_zipai(params) { return loadCatalog(Object.assign({}, params, { path: "/t/自拍流出" })); }
async function load_tanhua(params) { return loadCatalog(Object.assign({}, params, { path: "/t/探花" })); }
async function load_japan(params) { return loadCatalog(Object.assign({}, params, { path: "/t/日本" })); }
async function load_madou(params) { return loadCatalog(Object.assign({}, params, { path: "/t/麻豆傳媒" })); }
async function load_onlyfans(params) { return loadCatalog(Object.assign({}, params, { path: "/t/OnlyFans" })); }
async function load_subtitle(params) { return loadCatalog(Object.assign({}, params, { path: "/t/中文字幕" })); }
async function load_shunu(params) { return loadCatalog(Object.assign({}, params, { path: "/t/熟女" })); }
async function load_juru(params) { return loadCatalog(Object.assign({}, params, { path: "/t/巨乳" })); }
async function load_zhongchu(params) { return loadCatalog(Object.assign({}, params, { path: "/t/中出" })); }
async function load_renqi(params) { return loadCatalog(Object.assign({}, params, { path: "/t/人妻" })); }
async function load_siwa(params) { return loadCatalog(Object.assign({}, params, { path: "/t/絲襪" })); }
async function load_tangxin(params) { return loadCatalog(Object.assign({}, params, { path: "/t/糖心Vlog" })); }
async function load_mitao(params) { return loadCatalog(Object.assign({}, params, { path: "/t/蜜桃影像傳媒" })); }
async function load_tianmei(params) { return loadCatalog(Object.assign({}, params, { path: "/t/天美傳媒" })); }
async function load_91(params) { return loadCatalog(Object.assign({}, params, { path: "/t/91製片廠" })); }
async function load_xingkong(params) { return loadCatalog(Object.assign({}, params, { path: "/t/星空無限傳媒" })); }
async function load_jingdong(params) { return loadCatalog(Object.assign({}, params, { path: "/t/精東影業" })); }
async function load_xingba(params) { return loadCatalog(Object.assign({}, params, { path: "/t/杏吧傳媒" })); }
async function load_ai_drama(params) { return loadCatalog(Object.assign({}, params, { path: "/t/AI短劇" })); }
async function load_modern(params) { return loadCatalog(Object.assign({}, params, { path: "/t/現代" })); }
async function load_city(params) { return loadCatalog(Object.assign({}, params, { path: "/t/都市" })); }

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
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = searchKeyword(params);
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(
    function (pg) { return searchUrl(kw, pg); }, page, "搜索");
}

// --- playback source: ev payload in SSR stream -> /api/hls/<id> ---
function b64Decode(s) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let out = "", buf = 0, bits = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charAt(i);
    if (c === "=") break;
    const v = chars.indexOf(c);
    if (v < 0) continue;
    buf = (buf << 6) | v; bits += 6;
    if (bits >= 8) { bits -= 8; out += String.fromCharCode((buf >> bits) & 0xff); }
  }
  return out;
}
async function resolveStreams(html, link) {
  const id = detailId(link);
  let videoUrl = "";
  const m = String(html).match(/ev:\$R\[\d+\]=\{d:"([^"]+)",k:(\d+)\}/);
  if (m) {
    try {
      const raw = b64Decode(m[1]), k = Number(m[2]);
      let dec = "";
      for (let i = 0; i < raw.length; i++) dec += String.fromCharCode(raw.charCodeAt(i) - k);
      const o = JSON.parse(dec);
      if (o && o.videoUrl) videoUrl = absUrl(o.videoUrl);
    } catch (e) {}
  }
  if (!videoUrl && /^[a-z0-9]+$/i.test(id)) videoUrl = BASE + "/api/hls/" + id;
  if (!videoUrl) return [];
  // Best-effort quality: the /api/hls redirect target carries -<height>/;
  // only visible if the HTTP layer exposes final URL / Location.
  let q = 0;
  try {
    // Quality label only: cap the playlist probe at 2s and fall back
    // to the existing /api/hls source (q=0) instead of serially
    // gating detail/loadResource on it. URL unchanged, so the Loon
    // PNG-HLS unwrap plugin still intercepts playback.
    const r = await withTimeout(Widget.http.get(videoUrl, { headers: Object.assign({}, HEADERS, { Referer: link }) }), 2000);
    const cand = [r && r.url, r && r.request && r.request.url,
      r && r.headers && (r.headers.location || r.headers.Location)].filter(Boolean).join(" ");
    const qm = cand.match(/-(2160|1440|1080|720|576|480|404|360)\//);
    if (qm) q = Number(qm[1]);
  } catch (e) {}
  return [{ url: videoUrl, q: q, f: "hls", d: true }];
}

function pickDefault(streams) {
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
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set(CACHE_NS + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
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
  if (extra.vid) lines.push("番号：" + extra.vid);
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
    const title = cleanTitle($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || "");
    const desc = "";
    const extra = detailExtra($d, html, detailId(link), "");
    return briefFromDetail(title, desc, extra, frontGenreItems([title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "), extra.genreItems));
  } catch (e) { return SITE_TITLE; }
}

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.

function cleanTitle(t) {
  return cleanText(t).replace(/\s*-\s*肉視頻.*$/, "").replace(/\s*-\s*肉视频.*$/, "");
}

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.
async function loadResource(params) {
  const link = String((params && params.link) || "");
  const entry = cachedEntry(link);
  const isOwn = HOST_RE.test(link);
  if (!isOwn && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? entry.briefName : "");
  // Cached streams play immediately; a missing brief alone never
  // refetches the detail page (hint fallback below applies).
  if (isOwn && !streams) {
    // Own detail link: fetch once for streams and/or brief (cache entries
    // from before this change have no briefName, so a hit may lack it).
    try {
      const html = await fetchHtml(link);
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
    return { name: briefName || SITE_TITLE, url: s.url, playerType: "app",
      description: s.q ? s.q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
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

// --- SSR loader data (TanStack stream): video:{...} object ---
function ssrVideo(html) {
  const s = String(html || "");
  const i = s.indexOf("video:$R[");
  if (i < 0) return null;
  const seg = s.slice(i, i + 6000);
  function str(key) {
    const m = seg.match(new RegExp(key + ':"((?:\\\\.|[^"\\\\])*)"'));
    if (!m) return "";
    try { return JSON.parse('"' + m[1] + '"'); } catch (e) { return m[1]; }
  }
  function num(key) {
    const m = seg.match(new RegExp(key + ":([0-9]+(?:\\.[0-9]+)?)"));
    return m ? Number(m[1]) : 0;
  }
  function arr(key) {
    const m = seg.match(new RegExp(key + ':\\$R\\[\\d+\\]=(\\[[^\\]]*\\])'));
    if (!m) return [];
    try { return JSON.parse(m[1]); } catch (e) { return []; }
  }
  const pubM = seg.match(/publisher:(null|"(?:\\.|[^"\\])*"|\{[^}]*\})/);
  let publisher = "";
  if (pubM && pubM[1] !== "null") {
    if (pubM[1].charAt(0) === '"') { try { publisher = JSON.parse(pubM[1]); } catch (e) {} }
    else {
      const nm = pubM[1].match(/name:"((?:\\.|[^"\\])*)"/);
      if (nm) { try { publisher = JSON.parse('"' + nm[1] + '"'); } catch (e) { publisher = nm[1]; } }
    }
  }
  return {
    name: str("name"), nameZh: str("nameZh"), description: str("description"),
    vid: str("vid"), tags: arr("tags"), tagsZh: arr("tagsZh"),
    publisher: publisher, createdAt: str("createdAt"),
    viewCount: num("viewCount"), likeCount: num("likeCount"),
    duration: num("duration"), coverImageUrl: str("coverImageUrl")
  };
}
var STUDIO_TAGS = ["麻豆傳媒","糖心Vlog","蜜桃影像傳媒","天美傳媒","星空無限傳媒","精東影業",
  "杏吧傳媒","91製片廠","香蕉視頻傳媒","皇家華人","起點傳媒","大象傳媒","果凍傳媒","愛豆傳媒","兔子先生"];
// Extra detail fields from SSR video object: tags -> genreItems (/t/<tag>),
// studio tags / publisher -> peoples (厂商), vid 番号, createdAt, views,
// likes, duration; related cards via parseList. Backdrop is the cover.
// Front genre tags (无码/有码/中文字幕) prepended; 中文字幕 id is its tag.
function frontGenreItems(text, existing) {
  const t = String(text || "");
  const uncensored = /无码|無碼|uncensored/i.test(t);
  const censored = !uncensored && /有码|有碼|censored/i.test(t);
  const subtitle = /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  const front = [];
  if (uncensored) front.push({ id: "/search?q=uncensored", title: "无码" });
  else if (censored) front.push({ id: "/search?q=censored", title: "有码" });
  if (subtitle) front.push({ id: "/t/中文字幕", title: "中文字幕" });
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
    const v = ssrVideo(html);
    if (v) {
      extra.vid = v.vid || undefined;
      extra.ssrTitle = v.nameZh || v.name || "";
      extra.ssrDesc = v.description || "";
      extra.releaseDate = isoDate(v.createdAt);
      extra.duration = v.duration ? Math.round(v.duration) : undefined;
      if (v.viewCount) extra.views = String(v.viewCount);
      extra.lines = [];
      if (v.likeCount) extra.lines.push("点赞：" + v.likeCount);
      const tags = (v.tags && v.tags.length ? v.tags : v.tagsZh) || [];
      const seenG = {};
      tags.forEach(function (t) {
        t = cleanText(t);
        if (!t || seenG[t]) return;
        seenG[t] = 1;
        extra.genreItems.push({ id: "/t/" + t, title: t });
      });
      extra.genreItems = extra.genreItems.slice(0, 24);
      if (v.publisher)
        extra.peoples.push({ id: "/t/" + v.publisher, title: v.publisher, role: "厂商" });
      tags.forEach(function (t) {
        if (STUDIO_TAGS.indexOf(t) >= 0 &&
            !extra.peoples.some(function (p) { return p.title === t; }))
          extra.peoples.push({ id: "/t/" + t, title: t, role: "厂商" });
      });
      if (v.coverImageUrl) extra.backdropPaths = [absUrl(v.coverImageUrl)];
    }
    if (!extra.genreItems.length) {
      const seenG2 = {};
      $("a[href*='/t/']").each(function () {
        const a = $(this), href = a.attr("href") || "";
        const m = href.match(/^\/t\/([^/?#]+)/);
        const name = cleanText(a.text()).replace(/^#\s*/, "");
        if (!m || !name || seenG2[href] || name.length > 30) return;
        seenG2[href] = 1;
        extra.genreItems.push({ id: "/t/" + safeDecode(m[1]), title: name });
      });
      extra.genreItems = extra.genreItems.slice(0, 24);
    }
    extra.relatedItems = parseList(html)
      .filter(function (it) { return it.id !== id; })
      .slice(0, 24);
  } catch (e) {}
  return extra;
}

async function loadDetail(link) {
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const id = detailId(link);
  const extra0 = detailExtra($, html, id, "");
  const title = extra0.ssrTitle || cleanTitle($("meta[property='og:title']").attr("content") || $("h1").first().text() || id);
  const cover = absUrl($("meta[property='og:image']").attr("content") || "");
  const desc = extra0.ssrDesc || "";
  const streams = await resolveStreams(html, link);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录、地区限制或站点结构已变化）");
  const main = pickDefault(streams);
  const extra = extra0; // already parsed above; cover backdrop filled next
  if (!extra.backdropPaths.length && cover) extra.backdropPaths = [cover];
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
      extra.vid ? "番号：" + extra.vid : "",
      author ? "作者：" + author : "",
      extra.releaseDate ? "发布日期：" + extra.releaseDate : "",
      extra.views ? "观看：" + extra.views : ""
    ], desc),
    mediaType: "movie", playerType: "app",
    peoples: extra.peoples.length ? extra.peoples : undefined,
    genreItems: genreItems.length ? genreItems : undefined,
    genreTitle: genreItems.length ? genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: extra.relatedItems.length ? extra.relatedItems : undefined,
    releaseDate: extra.releaseDate,
    rating: extra.rating,
    duration: extra.duration,
    durationText: fmtDuration(extra.duration),
    videoUrl: main.url,
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (s) { if (!s.q || seen[s.q]) return false; seen[s.q] = 1; return true; })
        .sort(function (x, y) { return y.q - x.q; });
      return (tiers.length ? tiers : [main]).map(function (s, i) {
        return {
          id: id + "-1" + (s.q ? "-" + s.q : ""), type: "url", link: link,
          title: s.q ? "正片 " + s.q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: s.url, playerType: "app",
          description: briefName,
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
