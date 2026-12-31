// Rex module: Jable (jable.space, jable.tv mirror) - public pages only
// Verified 2026-12-27: jable.space home + /videos/snos-535/ load without
// Cloudflare interstitial, same /videos/<slug>/ structure as jable.tv.
var WidgetMetadata = {
  id: "com.mia.jable",
  title: "Jable",
  version: "1.0.26",
  detailCacheDuration: 300,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "Jable 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://jable.space",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-b4", title: "无码解放", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "latest-updates-b4", title: "最近更新", functionName: "load_latest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hot-b4", title: "热门", functionName: "load_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-subtitle-b4", title: "中文字幕", functionName: "load_chinese_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "roleplay-b4", title: "角色剧情", functionName: "load_roleplay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uniform-b4", title: "制服诱惑", functionName: "load_uniform", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pantyhose-b4", title: "丝袜美腿", functionName: "load_pantyhose", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bdsm-b4", title: "主奴调教", functionName: "load_bdsm", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "sex-only-b4", title: "直接开啪", functionName: "load_sex_only", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "insult-b4", title: "凌辱快感", functionName: "load_insult", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "private-cam-b4", title: "盗摄偷拍", functionName: "load_private_cam", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-b4", title: "男友视角", functionName: "load_pov", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "groupsex-b4", title: "多P群交", functionName: "load_groupsex", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian-b4", title: "女同欢愉", functionName: "load_lesbian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://jable.space";
var MIRRORS = ["jable.space", "jable.tv"];
// Sticky mirror: once a mirror answers, later pages go straight to
// it instead of re-trying a blocked/slow main host on every page.
var lastGoodMirror = "";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

var CF_MSG = "站点触发 Cloudflare 验证：请先在 Rex 内置浏览器打开 jable.space 过一次验证";

// Timeout degrade: non-essential detail requests (related / version
// search / playlist probe) must not hold playback hostage; on timeout
// or failure the caller gets the fallback (existing streams / []).
// The underlying request is not cancelled, it just stops blocking.
function raceTimeout(promise, ms) {
  return Promise.race([promise, new Promise(function (_, reject) {
    rexSetTimeout(function () { reject(new Error("请求超时")); }, ms);
  })]);
}
function withTimeout(promise, ms, fallback) {
  return raceTimeout(Promise.resolve(promise), ms)
    .catch(function () { return fallback; });
}
// A hung request must not block a fallback mirror / next candidate
// forever. fetchHtml's timeoutMs is the TOTAL budget across mirror
// tries (default 8s): list first page 25s, extra pages 10s, detail
// 15s. Mirrors are tried sequentially, main first, fallback only on
// failure / CF page -- never in parallel.
function httpGetTimeout(url, headers, ms) {
  return raceTimeout(Widget.http.get(url, { headers: headers }), ms || 8000);
}

async function fetchHtml(url, referer, timeoutMs) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  // Mirror fallback (123AV pattern): jable.space first, jable.tv second;
  // CF interstitial / 403 / empty page on one mirror tries the next.
  const hostM = String(url).match(/^https?:\/\/(jable\.space|jable\.tv)(\/.*)?$/i);
  const hosts = (lastGoodMirror && MIRRORS.indexOf(lastGoodMirror) >= 0)
    ? [lastGoodMirror].concat(MIRRORS.filter(function (h) { return h !== lastGoodMirror; }))
    : MIRRORS;
  const tries = hostM
    ? hosts.map(function (h) { return "https://" + h + (hostM[2] || "/"); })
    : [url];
  let lastErr = null;
  const deadline = Date.now() + (timeoutMs || 8000);
  for (let ti = 0; ti < tries.length; ti++) {
    const u = tries[ti];
    const remain = deadline - Date.now();
    if (remain <= 0) break;
    // Mirror budget split: primary keeps most of the budget
    // (slow-but-working main must not be cut), each fallback
    // mirror is reserved 2s; slices sum within the deadline.
    const slice = ti < tries.length - 1
      ? Math.min(remain, Math.max(2000, remain - 2000 * (tries.length - 1 - ti)))
      : remain;
    try {
      const r = await httpGetTimeout(u, headers, slice);
      const html = typeof r.data === "string" ? r.data : String(r.data || "");
      if (html.length > 500 &&
          !/<title>\s*(Just a moment|Attention Required)/i.test(html.slice(0, 8000))) {
        // jable.space prefixes every CSS class with "jable_space-"
        // (video-img-box -> jable_space-video-img-box), so the jable.tv
        // selectors match nothing and lists come back empty. Strip the
        // prefix to normalize both mirrors to the same markup.
        if (hostM) lastGoodMirror = (u.match(/^https?:\/\/([^/]+)/) || [])[1] || lastGoodMirror;
        return html.replace(/jable_space-/g, "");
      }
      lastErr = new Error(CF_MSG);
    } catch (e) {
      lastErr = /403|429/.test(String(e && e.message)) ? new Error(CF_MSG) : e;
      if (/404/.test(String(e && e.message))) throw e;
    }
  }
  throw lastErr || new Error(CF_MSG);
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
  $("div.video-img-box").each(function () {
    const card = $(this);
    const a = card.find("h6.title a[href*='/videos/']").first();
    const href = a.attr("href") || card.find("a[href*='/videos/']").first().attr("href") || "";
    const m = href.match(/\/videos\/([^\/]+)\/?/);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    const img = card.find("img").first();
    const cover = img.attr("data-src") || img.attr("src") || "";
    const title = (a.text() || img.attr("alt") || m[1]).trim();
    const durText = card.find("span.label").first().text().trim();
    items.push({
      id: m[1], type: "url", link: BASE + "/videos/" + m[1] + "/",
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    });
  });
  return sortUncensoredFirst(items);
}


// ~50 items per Rex page (2026-12-29): site lists hold 24 per page
// (verified locally), so each Rex page merges LIST_PAGES=2 site
// pages (Rex page N -> site pages 2N-1, 2N, no
// overlap when paging), deduped by id/link, never truncated, then
// uncensored-first across the merged batch. Later pages
// failing/empty (end of list, incl. 404) degrade to what loaded;
// the first page of a batch failing, or Rex page 1 parsing empty,
// throws explicitly. Rex page >1 with an empty/404 first site page
// is end-of-list ([]).
var LIST_PAGES = 1;
async function fetchListPages(urlForPage, page, stride) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  stride = 1; // single site page (2026-12-30 speed)
  const first = (page - 1) * stride + 1;
  // Entry deadline 12s total (2026-12-29 night): ea67's 25s first
  // page + serial 10s extras (35-65s with candidates/probes) likely
  // exceeded Rex's unpublished function limit, so lists never
  // returned. First page alone first (9s, reserving 3s), extras in
  // parallel only wait the remaining budget (cap 6s) and degrade to
  // fewer items; a fast node still merges ~50.
  const deadline = Date.now() + 12000;
  let firstList;
  try { firstList = parseList(await fetchHtml(urlForPage(first), null, 12000)); }
  catch (e) {
    if (page > 1 && /404/.test(String(e && e.message))) return [];
    throw e;
  }
  if (!firstList || !firstList.length) {
    if (page > 1) return [];
    throw new Error("列表第一页没有解析到影片：" + urlForPage(first));
  }
  const extraPages = [];
  for (let i = 1; i < stride; i++) extraPages.push(first + i);
  const extraMs = Math.min(6000, Math.max(0, deadline - Date.now()));
  const extraResults = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return null;
    try { return parseList(await fetchHtml(urlForPage(pg), null, extraMs)); }
    catch (e) { return null; }
  }));
  const results = [firstList].concat(extraResults);
  const seen = {}, items = [];
  results.forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = String(it.id || it.link || "").toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return sortUncensoredFirst(items);
}

// Pagination is path-based: /latest-updates/2/, /hot/2/, /categories/<slug>/2/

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
async function loadFilterList(params) {
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return resolveFilterUrl(params, pg);
  }, page);
}

function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let path = "";
  // Front-tag ids: /categories/uncensored/ (无码解放), /categories/chinese-subtitle/;
  // 有码 has no category page, so it uses the site search path /search/有码/
  // ("search:有码" also accepted). Pagination appends <page>/ for both forms.
  let m = v.match(/^\/?search\/([^/]+)\/?$/i) || v.match(/^search[:\/](.+)$/i);
  if (m) path = "/search/" + m[1] + "/";
  else if ((m = v.match(/^\/?(models|categories|tags|directors?)\/([^/]+)\/?$/i))) path = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
  else if ((m = v.match(/^(categories|tags)[:\/](.+)$/i))) path = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
  else if ((m = v.match(/^(?:tag|genre)[:\/](.+)$/i))) path = "/tags/" + m[1] + "/";
  else if ((m = v.match(/^directors?[:\/](.+)$/i))) path = "/directors/" + m[1] + "/";
  else if ((m = v.match(/^(?:people|person|model|actress)[:\/](.+)$/i))) path = "/models/" + m[1] + "/";
  else if (v.charAt(0) !== "/") path = (f.kind === "people" ? "/models/" : "/tags/") + v + "/";
  if (!path) throw new Error("无法识别的分类/女优标识：" + f.value);
  return BASE + encodeURI(safeDecode(path)) + (page > 1 ? page + "/" : "");
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/latest-updates/";
  const page = Number(params.page) || 1;
  // Empty first page = parse failure, not end-of-list: fetchListPages
  // throws so Rex shows an error instead of flashing then blanking.
  return fetchListPages(function (pg) {
    return BASE + path + (pg > 1 ? pg + "/" : "");
  }, page);
}

async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}
async function load_latest(params) { return loadCatalog(Object.assign({}, params, { path: "/latest-updates/" })); }
async function load_hot(params) { return loadCatalog(Object.assign({}, params, { path: "/hot/" })); }
async function load_chinese_subtitle(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/chinese-subtitle/" })); }
async function load_roleplay(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/roleplay/" })); }
async function load_uniform(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/uniform/" })); }
async function load_pantyhose(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/pantyhose/" })); }
async function load_bdsm(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/bdsm/" })); }
async function load_sex_only(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/sex-only/" })); }
async function load_insult(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/insult/" })); }
async function load_private_cam(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/private-cam/" })); }
async function load_uncensored(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/uncensored/" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/pov/" })); }
async function load_groupsex(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/groupsex/" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/categories/lesbian/" })); }

async function search(params) {
  // Verified 2026-12-25 via Loon: /search/<kw>/ and /search/<kw>/<page>/;
  // page beyond the last is HTTP 404, which fetchListPages reads as
  // end-of-list [] for Rex page >1 (later merged pages degrade too).
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + "/search/" + encodeURIComponent(kw) + "/" + (pg > 1 ? pg + "/" : "");
  }, page);
}

// Detail page sets `var hlsUrl = '...m3u8'`; related videos add many
// *_preview.mp4 URLs that must not be treated as the playback source.
function extractStreams(html) {
  const urls = [];
  const hls = html.match(/hlsUrl\s*=\s*['"]([^'"]+\.m3u8[^'"]*)['"]/i);
  if (hls) urls.push(hls[1].replace(/&amp;/g, "&"));
  const re = /https?:\/\/[^\s'"<>\\]+\.m3u8(?:\?[^\s'"<>\\]*)?/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const u = m[0].replace(/&amp;/g, "&");
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  return urls;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

// Cache key v2: entries now carry briefName (full synopsis for the
// resource name, like MissAV/JavRate); v1 entries had no brief, so own /
// cached / CDN answers showed a bare "Jable".
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("jable:streams:v2:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set("jable:streams:v2:" + u, payload); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("jable:streams:v2:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
  } catch (e) {}
  return null;
}
function cachedStreams(link) { const o = cachedEntry(link); return o ? o.streams : null; }

// Full synopsis for resource name (description must stay the quality
// group key). Shared by own/cached/CDN/cross branches (MissAV/JavRate
// alignment). Rex also parses quality tokens out of the resource NAME:
// a "4K"/"1080P" tag or title word would make every tier classify as
// that quality, swallowing the other groups in the player filter.
// Strip quality tokens from the brief so description is the only key.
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
// Version label from title/description/tags text only (same signals as
// the detail front tags / same-番号 version items). Cross-site answers
// pass the search hit's label explicitly so the annotation always
// matches the version actually returned.
function versionLabel(text) {
  const t = String(text || "");
  const unc = /無碼|无码|uncensored/i.test(t), sub = /中文字幕|中字|chinese[\s_-]*subtitle/i.test(t);
  return unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版";
}
function briefFromHtml(html, slug, label, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const title = cleanText(pre ? pre.title :
      ($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d("meta[property='og:description']").attr("content") || ""))
      .replace(/https?:\/\/\S+/g, ""));
    // 番号 must be a real code, never a raw slug/link (foreign detail URL
    // passed as slug must not become the header).
    const slugSeg = String(slug || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop().toLowerCase();
    const codeM = slugSeg.match(/^([a-z]{2,10})-(\d{2,6})$/) ||
      title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
    const code = codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "";
    const extra = pre ? pre.extra : detailExtra(html, $d, slugSeg, "");
    const tags = extra.genreItems.map(function (g) { return g.title; }).filter(Boolean);
    // Own label from title/tags only: og:description may carry generic
    // site text mentioning 无码/中文字幕 for every film.
    const ver = label || (code ? versionLabel(title + " " + tags.join(" ")) : "");
    const lines = [];
    if (code) lines.push("番号：" + code + (ver ? "（" + ver + "）" : ""));
    if (title) lines.push("标题：" + title);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    const directors = extra.peoples.filter(function (p) { return p.role === "导演"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (directors.length) lines.push("导演：" + directors.map(function (p) { return p.title; }).join("、"));
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) lines.push("时长：" + secToDurText(extra.duration));
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    const views = extra.lines.filter(function (l) { return /^观看：/.test(l); })[0];
    if (views) lines.push(views);
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("Jable" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "Jable"; }
}
// 番号 from Rex params: strip URLs and UUIDs first, otherwise a foreign
// detail URL / UUID can false-match as a code (MissAV alignment).
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
}


// Code-search cache (2026-12-30 speed): detail version search and
// cross-site loadResource answering run the SAME 番号 search; without
// a timer the 4s caps cannot cut a slow search, so reuse the parsed
// hits for 5 min (empty result only 60s, in case it was a challenge
// page). This also negative-caches codes this site does not carry,
// which previously cost a full search page on every aggregation.
async function codeSearchItems(code, fetchItems) {
  const key = "jable:codesearch:v1:" + code;
  try {
    const raw = Widget.storage.get(key);
    const o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    if (o && Array.isArray(o.items) &&
        Date.now() - o.t < (o.items.length ? 300000 : 60000)) return o.items;
  } catch (e) {}
  const items = await fetchItems();
  try {
    Widget.storage.set(key, JSON.stringify({ t: Date.now(),
      items: (items || []).slice(0, 30).map(function (it) {
        return { id: it.id, link: it.link, title: it.title, type: it.type,
          mediaType: it.mediaType, posterPath: it.posterPath,
          coverUrl: it.coverUrl, genreTitle: it.genreTitle,
          customHeaders: it.customHeaders, headers: it.headers };
      }) }));
  } catch (e) {}
  return items;
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = /^https?:\/\/jable\.(space|tv)\//i.test(link);
  const entry = cachedEntry(link);
  // Cross-site 番号 answering (Jable slug is the 番号 and site search is
  // verified, same basis as the detail same-番号 version items): Rex
  // aggregation excludes the origin module, so only another module's
  // answer groups by quality. Each version (无码/中字/普通） kept, name
  // labeled with source + 番号 + version. JAVDay/91Porn do not do this
  // (unverified / not a 番号 site).
  if (!isDetail && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = await codeSearchItems(cp.code, async function () { return parseList(await fetchHtml(BASE + "/search/" +
        encodeURIComponent(cp.code.toLowerCase()) + "/")); });
      const wantSub = /中文字幕|中文|中字/.test(cp.hay), wantUnc = !(/有碼|有码/.test(cp.hay) && !/無碼|无码|uncensored/i.test(cp.hay)) /* default: uncensored first */;
      const hits = items.filter(function (it) {
        return ((it.title || "") + " " + (it.id || "") + " " + (it.link || ""))
          .toUpperCase().indexOf(cp.code) >= 0;
      }).map(function (it) {
        const label = versionLabel((it.title || "") + " " + (it.id || ""));
        let sc = 0;
        if (wantUnc && /无码/.test(label)) sc += 6;
        if (wantSub && /中字|中文字幕/.test(label)) sc += 4;
        if (wantUnc && !/无码/.test(label)) sc -= 2;
        if ((it.id || "").toUpperCase() === cp.code) sc += 1;
        return { it: it, label: label, sc: sc };
      }).sort(function (a, b) { return b.sc - a.sc; });
      const seenV = {}, versions = [];
      hits.forEach(function (h) {
        if (!seenV[h.label] && versions.length < 3) { seenV[h.label] = 1; versions.push(h); }
      });
      // Expand versions in parallel (max 3); Promise.all keeps the
      // versions order (uncensored-first scoring above unchanged), and
      // one version failing returns [] without losing the others.
      const expandVersion = async function (h) {
        try {
          const out = [];
          const hit = cachedEntry(h.it.link);
          if (hit && hit.streams && hit.streams.length) {
            const brief0 = sanitizeBrief(hit.briefName || "") ||
              ("Jable · " + cp.code + " " + h.label);
            hit.streams.filter(function (u) { return qualityNum(u) > 0; })
              .sort(function (x, y) { return qualityNum(y) - qualityNum(x); })
              .forEach(function (u) {
                const q = qualityNum(u);
                out.push({ name: brief0, url: u,
                  description: q + "P",
                  customHeaders: { Referer: h.it.link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" });
              });
            if (out.length) return out;
          }
          const dHtml = await fetchHtml(h.it.link);
          const streams = extractStreams(dHtml);
          if (!streams.length) return out;
          const briefName = briefFromHtml(dHtml, h.it.id || h.it.link, h.label);
          cacheStreams(h.it.link, streams, briefName);
          cacheStreamUrls(streams, briefName);
          const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
            .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
          (qualities.length ? qualities : streams).forEach(function (u) {
            const q = qualityNum(u);
            out.push({ name: briefName, url: u,
              description: q ? q + "P" : "自动画质",
              customHeaders: { Referer: h.it.link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" });
          });
          return out;
        } catch (e) { return []; }
      };
      const perVersion = await Promise.all(versions.map(expandVersion));
      return perVersion.reduce(function (acc, arr) { return acc.concat(arr); }, []);
    } catch (e) { return []; }
  }
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Streams in hand but brief missing: play now, no detail refetch.
  if (isDetail && !streams) {
    try {
      const dHtml = await fetchHtml(link, null, 15000);
      if (!streams) streams = extractStreams(dHtml);
      if (!briefName) briefName = briefFromHtml(dHtml,
        (link.match(/\/videos\/([^\/]+)/) || [])[1] || "");
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  // No 番号-search brief recovery: a missing brief falls back to the
  // site-name fallback below instead of blocking playback on search.
  if (!streams) streams = [];
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "Jable", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" };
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

// NOTE: jable.space verified loadable 2026-12-27; detail selectors follow
// route), so these selectors follow the site's known detail markup
// (.models a.model, .tags a, .info-header, 上市於 date) and degrade silently.
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [], backdropPaths: [], lines: [] };
  try {
    const ld = ldVideo($) || {};
    const seenPeople = {};
    $(".models a.model").each(function () {
      const a = $(this);
      const href = a.attr("href") || "";
      const m = href.match(/\/models\/([^/?#]+)/);
      const name = cleanText(a.find("span[title]").first().attr("title") || a.attr("title") || a.text());
      if (!m || !name || seenPeople[m[1]]) return;
      seenPeople[m[1]] = 1;
      const img = a.find("img").first();
      const avatar = img.attr("data-src") || img.attr("src") || "";
      const p = { id: "/models/" + m[1] + "/", title: name, role: "女优" };
      if (avatar) p.avatar = avatar;
      extra.peoples.push(p);
    });
    // Director after actresses, role 导演. UNVERIFIED (Cloudflare-gated
    // from this network): only unambiguous fields -- /director(s)/ links,
    // og:video:director, JSON-LD director; absent field adds nothing.
    // Id is the site director path, else site search /search/<name>/;
    // resolveFilterUrl accepts both for the peopleId click list.
    const addDirector = function (name, href) {
      name = cleanText(name);
      if (!name || name.length > 40) return;
      const h = String(href || "");
      const dm = (!/^https?:\/\//i.test(h) || /jable\.(space|tv)/i.test(h)) &&
        h.match(/\/(directors?)\/([^/?#]+)/i);
      const did = dm ? "/" + dm[1].toLowerCase() + "/" + dm[2] + "/"
                     : "/search/" + name + "/";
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
    $(".tags a").each(function () {
      const a = $(this);
      const href = a.attr("href") || "";
      const m = href.match(/\/(categories|tags)\/([^/?#]+)/);
      const name = cleanText(a.text());
      if (!name) return;
      const gid = m ? "/" + m[1] + "/" + m[2] + "/" : "/tags/" + name + "/";
      if (seenGenre[gid]) return;
      seenGenre[gid] = 1;
      extra.genreItems.push({ id: gid, title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const dateM = html.match(/(?:上市於|上市于|发布于|發佈於)\s*(\d{4}-\d{2}-\d{2})/);
    if (dateM) extra.releaseDate = dateM[1];
    else if (ld.uploadDate || ld.datePublished) {
      extra.releaseDate = String(ld.uploadDate || ld.datePublished).slice(0, 10);
    }
    extra.duration = Number($("meta[property='og:video:duration']").attr("content")) ||
      isoDurToSec(ld.duration);
    let views = "";
    $(".info-header .mr-3").each(function () {
      const t = cleanText($(this).text()).replace(/[,\s]/g, "");
      if (!views && /^\d+$/.test(t)) views = t;
    });
    // Preview stills outside the related cards, if the page carries any.
    const seenImg = {};
    if (cover) { extra.backdropPaths.push(cover); seenImg[cover] = 1; }
    $("img").each(function () {
      if (extra.backdropPaths.length >= 12) return;
      const img = $(this);
      if (img.closest(".video-img-box").length) return;
      const src = img.attr("data-src") || img.attr("src") || "";
      if (!/preview|screenshot/i.test(src) || seenImg[src]) return;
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
    if (views) extra.lines.push("观看：" + fmtCount(views));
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
  // Category/tag/model/search ids (incl. front-tag ids) land here if Rex
  // passes the genre id as link instead of genreId params: list detail.
  const pathOnly = String(link || "").replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(categories|tags|models|directors?|search)\/[^/]+\/?$/i.test(pathOnly) ||
      /^search[:\/]/i.test(String(link || ""))) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(pathOnly.replace(/^search[:\/]/i, "")
      .replace(/\/$/, "").split("/").pop() || "");
    const name = { uncensored: "无码", "chinese-subtitle": "中文字幕" }[seg] || seg;
    return { id: pathOnly, type: "url", link: BASE + pathOnly, title: name,
      mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link, null, 15000);
  const $ = Widget.html.load(html);
  const slug = (link.match(/\/videos\/([^\/]+)/) || [])[1] || link;
  const title = ($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug).trim();
  const cover = $("meta[property='og:image']").attr("content") ||
    $("video").first().attr("poster") || "";
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = extractStreams(html);
  if (!streams.length) throw new Error("未找到播放源（可能被 Cloudflare 拦截或站点结构已变化）");
  const extra = detailExtra(html, $, slug, cover);
  // Cache with the full brief so loadResource own/cached/CDN answers
  // carry the synopsis in the resource name, not a bare "Jable".
  const briefName = briefFromHtml(html, slug, "",
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  // Front tags 无码/有码/中文字幕 from title/description/tags text. Ids:
  // 无码解放/中文字幕 category paths; 有码 has no category page, so site
  // search path /search/有码/. Resolver accepts all three.
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    title, desc, description,
    $("meta[name='keywords']").attr("content") || "",
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/categories/uncensored/",
    censored: "/search/有码/",
    subtitle: "/categories/chinese-subtitle/"
  }).slice(0, 24);
  const detail = {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie",
    videoUrl: streams[0], playerType: "app",
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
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
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
  if (extra.peoples.length) detail.peoples = extra.peoples;
  if (extra.genreItems.length) {
    detail.genreItems = extra.genreItems;
    detail.genreTitle = extra.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  // Same-番号 versions front related entries: slug is the 番号, search it,
  // label by title badges, exclude self. JAVDay skipped (unverified/CF).
  const codeM = String(slug + " " + title).match(/([A-Za-z]{2,10})-(\d{2,6})/);
  if (codeM) {
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () {
        return parseList(await fetchHtml(BASE + "/search/" + encodeURIComponent(vCode.toLowerCase()) + "/"));
      });
      const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "普通版": 3 };
      const seenV = {};
      const versionItems = found.filter(function (it) {
        return it.id !== slug && ((it.title || "") + " " + (it.id || "") + " " + (it.link || "")).toUpperCase().indexOf(vCode) >= 0;
      }).map(function (it) {
        const t = String(it.title || "") + " " + String(it.id || "");
        const unc = /無碼|无码|uncensored/i.test(t), sub = /中文字幕|中字|chinese/i.test(t);
        const label = unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版";
        return Object.assign({}, it, { title: vCode + " " + label, _ord: order[label] });
      }).filter(function (it) {
        if (seenV[it.title]) return false; seenV[it.title] = 1; return true;
      }).sort(function (a, b) { return a._ord - b._ord; }).slice(0, 4)
        .map(function (it) { delete it._ord; return it; });
      if (versionItems.length) {
        const vIds = {}; versionItems.forEach(function (it) { vIds[it.id] = 1; });
        extra.relatedItems = versionItems.concat(extra.relatedItems.filter(function (it) { return !vIds[it.id]; }));
      }
    } catch (e) { /* degrade */ }
  }
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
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
