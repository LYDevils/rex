// Rex module: iXXX (https://www.ixxx.com) - public pages only
// Aggregator/search index: cards link out to the hosting tube via
// /out/?l=<msgpack+base64>; the destination is decoded locally and its
// public player config is resolved to a direct stream (see shared section).
var WidgetMetadata = {
  id: "com.mia.ixxx",
  title: "iXXX",
  version: "1.0.21",
  detailCacheDuration: 30,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "iXXX 聚合搜索公开页面列表、搜索与播放（外站来源解析直链）",
  author: "Mia",
  site: "https://www.ixxx.com",
  modules: [
    { id: "kawakita-saika-v2-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-b4", title: "无码", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian-b4", title: "亚洲", functionName: "load_asian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese-b4", title: "日本", functionName: "load_japanese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-b4", title: "中文", functionName: "load_chinese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "rating-b4", title: "最高评分", functionName: "load_rating", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "home-v2-b4", title: "首页推荐", functionName: "load_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-b4", title: "素人", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf-b4", title: "熟女", functionName: "load_milf", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mature-b4", title: "成熟", functionName: "load_mature", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits-b4", title: "巨乳", functionName: "load_big_tits", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-ass-b4", title: "巨臀", functionName: "load_big_ass", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-b4", title: "主视角", functionName: "load_pov", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian-b4", title: "女同", functionName: "load_lesbian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai-b4", title: "里番", functionName: "load_hentai", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cartoon-b4", title: "卡通", functionName: "load_cartoon", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay-b4", title: "角色扮演", functionName: "load_cosplay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie-b4", title: "中出", functionName: "load_creampie", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "compilation-b4", title: "合集", functionName: "load_compilation", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "vintage-b4", title: "复古", functionName: "load_vintage", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "massage-b4", title: "按摩", functionName: "load_massage", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "threesome-b4", title: "三人", functionName: "load_threesome", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "latina-b4", title: "拉丁", functionName: "load_latina", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ebony-b4", title: "黑人", functionName: "load_ebony", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "homemade-b4", title: "自拍", functionName: "load_homemade", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "east-asian-b4", title: "日韩国产", functionName: "load_east_asian_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.ixxx.com";
var SITE_TITLE = "iXXX";
var CACHE_NS = "ixxx:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?ixxx\.com\/out\//i;
// splashPageAccepted skips the 18+ splash; pricing=free keeps the free
// layout (premium cards would not resolve to a playable source anyway).
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9",
  "Cookie": "splashPageAccepted=1"
};

function listUrl(path, page) {
  var url = BASE + path + (path.indexOf("?") >= 0 ? "&" : "?") + "pricing=free";
  if (page > 1) url += "&page=" + page;
  return url;
}
function genreIdFor(name) {
  var slug = cleanText(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug ? "/c/" + slug : "search:" + name;
}
function detailId(link) {
  var target = decodeOut(link);
  if (target) return hostOf(target) + String(target).replace(/^https?:\/\/[^/]+/i, "");
  var m = String(link).match(/[?&]l=([^&#]+)/);
  return m ? safeDecode(m[1]).slice(0, 64) : String(link);
}

// /out/?l= payload: base64(url-safe) of a msgpack blob carrying the real
// destination URL as a string; decode locally, no redirect hop needed.
function decodeOut(href) {
  var m = String(href || "").match(/[?&]l=([^&#]+)/);
  if (!m) return "";
  var bin = b64Binary(safeDecode(m[1]));
  for (var i = 0; i + 2 < bin.length; i++) {
    var tag = bin.charCodeAt(i), size = -1, start = -1;
    if (tag === 0xd9) { size = bin.charCodeAt(i + 1); start = i + 2; }
    else if (tag === 0xda) { size = (bin.charCodeAt(i + 1) << 8) | bin.charCodeAt(i + 2); start = i + 3; }
    else if (tag === 0xdb) {
      size = bin.charCodeAt(i + 1) * 16777216 + (bin.charCodeAt(i + 2) << 16) +
        (bin.charCodeAt(i + 3) << 8) + bin.charCodeAt(i + 4);
      start = i + 5;
    } else continue;
    if (size < 8 || start + size > bin.length) continue;
    var s = bin.substr(start, size);
    if (/^https?:\/\/[^\x00-\x1f]+$/.test(s)) return s;
  }
  var fallback = bin.match(/https?:\/\/[a-zA-Z0-9\-._~:/?#[\]@!$&*+;=%]+/);
  return fallback ? fallback[0] : "";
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
// CPU guard (2026-12-30, Rex paused iXXX 1.0.18 for 持续高负载):
// Widget.html.load DOM-parsing a full aggregator page (scripts/styles
// are most of the bytes) several times per entry/detail is the hot
// path in Rex's JSC sandbox. Strip script/style/svg/comments before
// every DOM parse (ld+json kept where detail enrichment reads it),
// batch list-card meta into ONE storage write, and cap parsed cards.
function slimHtml(html, keepLd) {
  return String(html || "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, function (m) {
      return keepLd && /ld\+json/i.test(m.slice(0, 160)) ? m : "";
    })
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, "")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
}
function parseList(html) {
  if (/id=["']splash-page["']|age-verification/i.test(html) &&
      html.indexOf("item-link") < 0)
    throw new Error("iXXX 年龄确认未通过，请确认当前网络/代理可访问 ixxx.com 后重试");
  var $ = Widget.html.load(slimHtml(html));
  var items = [], seen = {}, metaBatch = {};
  $("a.item-link[href]").each(function () {
    if (items.length >= 80) return false;
    var a = $(this);
    var href = absUrl(a.attr("href") || "", BASE);
    var target = decodeOut(href);
    if (!target || seen[target]) return;
    var card = a.closest(".card");
    var img = a.find("img").first();
    if (!img.length) img = card.find("img").first();
    var titleEl = card.find("a.item-title").first();
    var title = cleanText(a.attr("title") || titleEl.attr("title") ||
      titleEl.text() || img.attr("alt"));
    if (!title) return;
    seen[target] = 1;
    var cover = absUrl(img.attr("data-src") || img.attr("src") || "", BASE);
    var metaText = cleanText(card.find(".item-meta-container").first().text());
    var dur = (metaText.match(/(\d{1,3}:\d{2}(?::\d{2})?)/) || [])[1] || "";
    if (!dur) {
      var badge = cleanText(a.find(".badge").first().text());
      dur = (badge.match(/(\d{1,3}:\d{2}(?::\d{2})?)/) || [])[1] || "";
    }
    var authors = [], seenA = {};
    card.find("a.pornstar-label").each(function () {
      var n = cleanText($(this).text());
      if (n && !seenA[n]) { seenA[n] = 1; authors.push(n); }
    });
    var source = cleanText(card.find("a.item-source").first().text()) || hostOf(target);
    var age = cleanText(card.find("span.item-source").first().text());
    var score = (cleanText(card.find(".item-score").first().text()).match(/(\d{1,3})\s*%/) || [])[0] || "";
    var previewOnly = false;
    card.find(".badge").each(function () {
      if (/^(preview|trailer|sample|预览|預覽)$/i.test(cleanText($(this).text()))) previewOnly = true;
    });
    var link = href;
    metaBatch[link] = { title: title, cover: cover, durationText: dur,
      source: source, age: age, score: score, authors: authors,
      previewOnly: previewOnly, upstream: target };
    items.push({
      id: detailId(link), type: "url", link: link,
      // Preview/trailer-only cards often have no full-length source
      // upstream; label them in the list instead of letting the
      // detail fail with 无播放资源 unexplained.
      title: previewOnly ? "【预览·可能无正片】" + title : title,
      posterPath: cover, coverUrl: cover,
      backdropPath: cover || undefined,
      backdropPaths: cover ? [cover] : undefined,
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] },
      headers: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] },
      durationText: dur || undefined, mediaType: "movie"
    });
  });
  cacheMetaBatch(metaBatch);
  return sortUncensoredFirst(items);
}

// Entry deadline 12s total (2026-12-29 night): ea67's 25s first
// page + 10s extra + 15s candidate/search fallbacks stacked
// serially (up to ~100s) likely exceeded Rex's unpublished
// function limit. Now every entry chain shares one 12s deadline:
// primary candidate first page cap 6s (single path full budget), fallback
// candidates / search-form probe cap 3s, extras parallel wait only
// the remaining budget (cap 6s) and degrade to fewer items; a fast
// node still merges ~50. Rex page N -> site pages
// (N-1)*LIST_PAGES+1 .. N*LIST_PAGES, paging never overlaps.
var LIST_PAGES = 1;
var LIST_TIMEOUT_MS = 6000;
var LIST_EXTRA_TIMEOUT_MS = 6000;
var LIST_FALLBACK_TIMEOUT_MS = 3000;
function withTimeout(promise, ms, label) {
  return Promise.race([promise, new Promise(function (_, reject) {
    rexSetTimeout(function () {
      reject(new Error((label || "列表请求") + "超时"));
    }, ms);
  })]);
}
function mergeListPages(results) {
  const seen = {}, items = [];
  (results || []).forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = it.id || it.link;
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return sortUncensoredFirst(items);
}
async function fetchListPages(fetchPage, page, firstCapMs, deadline) {
  const rexPage = Math.max(1, Math.floor(Number(page)) || 1);
  const first = (rexPage - 1) * LIST_PAGES + 1;
  deadline = deadline || Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  let head = null;
  try { head = await withTimeout(fetchPage(first),
    Math.min(firstCapMs || 12000, Math.max(1000, remainMs()))); }
  catch (e) { head = null; }
  if (!head || !head.length) return [];
  if (LIST_PAGES <= 1) return mergeListPages([head]);
  const extraPages = [];
  for (let i = 1; i < LIST_PAGES; i++) extraPages.push(first + i);
  const extraMs = Math.min(LIST_EXTRA_TIMEOUT_MS, remainMs());
  const rest = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return null;
    try { return await withTimeout(fetchPage(pg), extraMs); }
    catch (e) { return null; }
  }));
  return mergeListPages([head].concat(rest));
}
// Candidates in priority order, SEQUENTIALLY within the shared
// deadline: primary first page cap 6s, fallbacks cap 3s.
async function tryListCandidates(fetchPageList, page, deadline) {
  deadline = deadline || Date.now() + 12000;
  for (let c = 0; c < fetchPageList.length; c++) {
    if (deadline - Date.now() < 1200) break;
    const items = await fetchListPages(fetchPageList[c], page,
      c === 0 ? (fetchPageList.length > 1 ? LIST_TIMEOUT_MS : 9000)
              : LIST_FALLBACK_TIMEOUT_MS, deadline);
    if (items.length) return items;
  }
  return [];
}
function catalogPage(path) {
  return async function (pg) { return parseList(await fetchHtml(listUrl(path, pg), 2)); };
}

// Search is a POST form (search_query[query]) whose action is read off the
// homepage; fall back to the same fields as a GET query, then to treating
// the keyword as a category slug. Paging reuses ?page= on the result URL.
var SEARCH_ACTION = "";
var SEARCH_ACTION_FAILED_AT = 0;
async function searchAction(deadline) {
  if (SEARCH_ACTION) return SEARCH_ACTION;
  // Negative-cache a failed homepage probe for 30s: 河北/分类回退
  // would otherwise re-fetch the homepage for every keyword.
  if (Date.now() - SEARCH_ACTION_FAILED_AT < 30000) return "";

  var home = ""; try { home = await withTimeout(fetchHtml(listUrl("/", 1), 2), Math.min(LIST_FALLBACK_TIMEOUT_MS, Math.max(500, (deadline || Date.now() + 3000) - Date.now())), "搜索表单请求"); } catch(e) {}
  // Regex the form action out of the homepage instead of DOM-parsing
  // the whole page just to find one form (CPU guard, see slimHtml).
  var formM = home.match(/<form\b[^>]*\baction\s*=\s*["']([^"']+)["'][^>]*>(?:(?!<\/form>)[\s\S]){0,4000}?search_query\[query\]/i) ||
    home.match(/search_query\[query\][\s\S]{0,200}?<\/form>/i) && null;
  SEARCH_ACTION = formM ? absUrl(formM[1], BASE) : "";
  if (!SEARCH_ACTION && home.indexOf("search_query[query]") >= 0)
    SEARCH_ACTION = absUrl("/search", BASE);
  if (!SEARCH_ACTION) SEARCH_ACTION_FAILED_AT = Date.now();
  return SEARCH_ACTION;
}
async function searchPostPage(action, kw, page) {
  var body = "search_query%5Bquery%5D=" + encodeURIComponent(kw) +
    "&pricing=free" + (page > 1 ? "&page=" + page : "");
  var headers = {};
  for (var k in HEADERS) headers[k] = HEADERS[k];
  headers["Content-Type"] = "application/x-www-form-urlencoded";
  headers.Referer = BASE + "/";
  var r = await Widget.http.post(action, { headers: headers, body: body, data: body });
  return parseList(typeof r.data === "string" ? r.data : String(r.data || ""));
}
async function searchGetPage(action, kw, page) {
  var sep = action.indexOf("?") >= 0 ? "&" : "?";
  var url = action + sep + "search_query%5Bquery%5D=" + encodeURIComponent(kw) +
    "&pricing=free" + (page > 1 ? "&page=" + page : "");
  return parseList(await fetchHtml(url, 2));
}
// Single site page (detail related / home east-asian aggregation, which
// already merges several keywords): POST, then GET, then category slug.
async function searchListSingle(kw, page, deadline) {
  deadline = deadline || Date.now() + 12000;
  var remainMs = function () { return Math.max(0, deadline - Date.now()); };
  var action = await searchAction(deadline);
  var items = [];
  if (action && Widget.http && typeof Widget.http.post === "function" && remainMs() > 500) {
    try { items = await withTimeout(searchPostPage(action, kw, page), Math.min(LIST_TIMEOUT_MS, remainMs()), "搜索请求"); } catch (e) {}
  }
  if (!items.length && action && remainMs() > 500) {
    try { items = await withTimeout(searchGetPage(action, kw, page), Math.min(LIST_FALLBACK_TIMEOUT_MS, remainMs()), "搜索请求"); } catch (e) {}
  }
  if (!items.length && remainMs() > 500) {
    var slug = cleanText(kw).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (slug) { try { items = await withTimeout((async function () { return parseList(await fetchHtml(listUrl("/c/" + slug, page), 2)); })(), Math.min(LIST_FALLBACK_TIMEOUT_MS, remainMs()), "搜索请求"); } catch (e) { items = []; } }
  }
  return items;
}
// Merged search within the shared 12s deadline: POST first page
// alone (cap 6s), extra page after (remaining budget, degrade);
// only if POST yields nothing fall back to GET, then slug (cap 3s).
async function searchList(kw, page, firstCapMs, skipSlug, deadline) {
  deadline = deadline || Date.now() + 12000;
  var action = await searchAction(deadline);
  var items = [];
  if (action && Widget.http && typeof Widget.http.post === "function") {
    items = await fetchListPages(function (pg) {
      return searchPostPage(action, kw, pg);
    }, page, firstCapMs || LIST_TIMEOUT_MS, deadline);
  }
  if (!items.length && action && deadline - Date.now() > 1200) {
    items = await fetchListPages(function (pg) {
      return searchGetPage(action, kw, pg);
    }, page, LIST_FALLBACK_TIMEOUT_MS, deadline);
  }
  if (!items.length && !skipSlug && deadline - Date.now() > 1200) {
    var slug = cleanText(kw).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (slug) items = await fetchListPages(catalogPage("/c/" + slug), page,
      LIST_FALLBACK_TIMEOUT_MS, deadline);
  }
  return items;
}

async function resolveFilterList(params, deadline) {
  deadline = deadline || Date.now() + 12000;
  var f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/作者标识");
  var page = Number(params.page) || 1;
  var v = f.value;
  var items = null;
  var sm = v.match(/^search[:\/](.+)$/i);
  if (sm) {
    items = await searchList(safeDecode(sm[1]).trim(), page, LIST_TIMEOUT_MS, false, deadline);
  } else {
    var path = v.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
    var m;
    if (/^\/(?:[a-z]{2,3}(?:-[a-zA-Z]{2,4})?\/)?c\/[^/]+\/?$/i.test(path)) {
      items = await fetchListPages(catalogPage(path.replace(/\/$/, "")), page, 12000, deadline);
    } else if ((m = v.match(/^(?:tags?|genre|category)[:\/](.+)$/i))) {
      items = await fetchListPages(catalogPage("/c/" + m[1].replace(/^\//, "")), page, 12000, deadline);
    } else if (f.kind === "people" || /\s/.test(v)) {
      items = await searchList(v, page, LIST_TIMEOUT_MS, false, deadline);
    } else {
      items = await fetchListPages(catalogPage("/c/" + v.replace(/^\//, "")), page, 12000, deadline);
    }
  }
  if (!items || !items.length)
    throw new Error("该分类/作者页面没有解析到影片：" + v);
  return items;
}

async function loadCatalog(params, deadline) {
  deadline = deadline || params._deadline || Date.now() + 12000;
  if (hasFilterParams(params)) return resolveFilterList(params, deadline);
  var page = Number(params.page) || 1;
  var items = await fetchListPages(catalogPage(params.path), page,
    params._firstCapMs || 12000, deadline);
  if (!items.length && params.path.indexOf("/c/") === 0 && deadline - Date.now() > 1200)
    items = await searchList(params.path.slice(3).replace(/-/g, " "), page, LIST_FALLBACK_TIMEOUT_MS, true, deadline);
  if (!items.length && page <= 1)
    throw new Error("iXXX 没有解析到影片（可能被 Cloudflare/年龄确认拦截），请确认当前网络/代理可访问 ixxx.com 后重试");
  return items;
}
// 河北彩花入口: iXXX has no actress page, so use the site search for
// "Saika Kawakita" (same POST/GET search as search()). If the search
// returns nothing (or errors), fall back to the Japanese category so the
// entry is not empty -- NOTE: that fallback is the generic Japanese
// category, NOT 河北彩花 herself.
async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return resolveFilterList(params);
  var page = Number(params.page) || 1;
  var items = [];
  var deadline = Date.now() + 12000;
  var kws = ["Saika Kawakita", "Kawakita Saika"]; // max 2 searches, then category fallback
  for (var i=0;i<kws.length && !items.length;i++) {
    if (deadline - Date.now() < 1200) break;
    try { items = (await searchList(kws[i], page, i === 0 ? LIST_TIMEOUT_MS : LIST_FALLBACK_TIMEOUT_MS, false, deadline)).filter(function(it){
      return /saika|kawakita|河北/i.test(it.title); }); } catch (e) {}
  }
  if (!items.length) {
    items = await loadCatalog(Object.assign({}, params,
      { path: "/c/japanese", _deadline: deadline, _firstCapMs: LIST_FALLBACK_TIMEOUT_MS }));
    items.forEach(function(it){ it.title = "【回退日本分类·非河北彩花】" + it.title; });
  }
  return items;
}
async function load_rating(params) { return loadCatalog(Object.assign({}, params, { path: "/rating" })); }
async function load_home(params) {
  if (hasFilterParams(params)) return resolveFilterList(params);
  var page = Number(params.page) || 1;
  var deadline = Date.now() + 12000;
  var items = await tryListCandidates([
    catalogPage("/"),
    catalogPage("/popular"), catalogPage("/new"), catalogPage("/trending")
  ], page, deadline);
  if (items.length) return items;
  var fb = await loadCatalog(Object.assign({}, params,
    { path: "/rating", _deadline: deadline, _firstCapMs: LIST_FALLBACK_TIMEOUT_MS }));
  fb.forEach(function(it){ it.title = "【回退最高评分】" + it.title; });
  return fb;
}

async function load_japanese(params) { return loadCatalog(Object.assign({}, params, { path: "/c/japanese" })); }
async function load_chinese(params) { return loadCatalog(Object.assign({}, params, { path: "/c/chinese" })); }
async function load_uncensored(params) { return loadCatalog(Object.assign({}, params, { path: "/c/uncensored" })); }
async function load_asian(params) { return loadCatalog(Object.assign({}, params, { path: "/c/asian" })); }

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
    if (strong.length >= 36) break;
    const remain = deadline - Date.now();
    if (remain < 500) break;
    let list = [];
    try { list = await withTimeout(
      searchListSingle(keywords[ki], page,
        Math.min(deadline, Date.now() + (ki === 0 ? 6000 : 3000))),
      Math.min(ki === 0 ? 6000 : 3000, remain), "日韩国产搜索"); }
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
async function load_east_asian_home(params) { if (hasFilterParams(params)) return resolveFilterList(params); return loadEastAsian(params, ["japanese uncensored", "jav uncensored", "korean bj", "国产"]); }
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "/c/amateur" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "/c/milf" })); }
async function load_mature(params) { return loadCatalog(Object.assign({}, params, { path: "/c/mature" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "/c/big-tits" })); }
async function load_big_ass(params) { return loadCatalog(Object.assign({}, params, { path: "/c/big-ass" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/c/pov" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/c/lesbian" })); }
async function load_hentai(params) { return loadCatalog(Object.assign({}, params, { path: "/c/hentai" })); }
async function load_cartoon(params) { return loadCatalog(Object.assign({}, params, { path: "/c/cartoon" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "/c/cosplay" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "/c/creampie" })); }
async function load_compilation(params) { return loadCatalog(Object.assign({}, params, { path: "/c/compilation" })); }
async function load_vintage(params) { return loadCatalog(Object.assign({}, params, { path: "/c/vintage" })); }
async function load_massage(params) { return loadCatalog(Object.assign({}, params, { path: "/c/massage" })); }
async function load_threesome(params) { return loadCatalog(Object.assign({}, params, { path: "/c/threesome" })); }
async function load_latina(params) { return loadCatalog(Object.assign({}, params, { path: "/c/latina" })); }
async function load_ebony(params) { return loadCatalog(Object.assign({}, params, { path: "/c/ebony" })); }
async function load_homemade(params) { return loadCatalog(Object.assign({}, params, { path: "/c/homemade" })); }

async function search(params) {
  if (hasFilterParams(params)) return resolveFilterList(params);
  var kw = searchKeyword(params);
  if (!kw) return [];
  var page = Number(params.page) || 1;
  var items = await searchList(kw, page);
  if (!items.length) {
    if (page > 1) return [];
    throw new Error("没有搜到：" + kw);
  }
  return items;
}

// Detail target: decode /out/ locally; list-card meta comes from cache.
async function ownTarget(link) {
  var meta = cachedMeta(link) || {};
  var upstream = decodeOut(link) || meta.upstream || "";
  return { upstream: upstream, meta: meta, presetHtml: "", pageExtra: {} };
}

// ---- shared aggregator helpers -------------------------------------------
// This site is a search/index aggregator: list cards point at videos hosted
// on other tubes. Playback therefore resolves the upstream page to a direct
// HLS/MP4 where the upstream player config allows it (Aylo mediaDefinitions,
// xHamster initials, KVS flashvars, videofile.php families, eporner API,
// XVideos/Pornhub embeds, plain <video> sources and bare playlist URLs).
// Anything else fails with an explicit error naming the source host instead
// of returning an embed page Rex cannot play. No upstream script is executed.

function cleanText(v) { return String(v || "").replace(/\s+/g, " ").trim(); }
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return String(s || ""); } }
function fmtDuration(sec) {
  sec = Number(sec) || 0;
  if (!sec) return undefined;
  var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = sec % 60;
  var mm = h ? String(m).padStart(2, "0") : String(m);
  return (h ? h + ":" : "") + mm + ":" + String(ss).padStart(2, "0");
}
function durationSeconds(text) {
  var m = cleanText(text).match(/(\d{1,3}):(\d{2})(?::(\d{2}))?/);
  if (!m) return 0;
  return m[3] !== undefined
    ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
    : Number(m[1]) * 60 + Number(m[2]);
}
function isoDate(v) {
  if (!v) return undefined;
  if (typeof v === "number" || /^\d{10,13}$/.test(String(v))) {
    var n = Number(v), d = new Date(n < 1e12 ? n * 1000 : n);
    return isNaN(d) ? undefined : d.toISOString().slice(0, 10);
  }
  var m = String(v).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + "-" + m[2] + "-" + m[3];
  var months = { january: "01", february: "02", march: "03", april: "04", may: "05", june: "06",
    july: "07", august: "08", september: "09", october: "10", november: "11", december: "12" };
  var m2 = String(v).match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (m2 && months[m2[1].toLowerCase()])
    return m2[3] + "-" + months[m2[1].toLowerCase()] + "-" + String(m2[2]).padStart(2, "0");
  return undefined;
}
function hostOf(url) {
  var m = String(url || "").match(/^https?:\/\/([^/?#:]+)/i);
  return m ? m[1].toLowerCase().replace(/^www\./, "") : "";
}
function originOf(url) {
  var m = String(url || "").match(/^(https?:\/\/[^/?#]+)/i);
  return m ? m[1] : BASE;
}
function absUrl(u, base) {
  u = String(u || "").replace(/&amp;/g, "&").replace(/\\\//g, "/").trim();
  if (!u || u.indexOf("data:") === 0 || u.indexOf("javascript:") === 0) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  var b = originOf(base || BASE);
  return b + (u.charAt(0) === "/" ? u : "/" + u);
}
function httpsUrl(u) {
  u = absUrl(u, BASE);
  return u.replace(/^http:\/\//i, "https://");
}

async function fetchText(url, referer, maxAttempts) {
  var headers = {};
  for (var k in HEADERS) headers[k] = HEADERS[k];
  if (referer) headers.Referer = referer;
  // ixxx.com itself sits behind Cloudflare (2026-12-25 实测: 403
  // "Just a moment" alternating with dropped connections, intermittent
  // per request like SpankBang). Retry own-host requests a few times
  // and fail with the real reason; upstream tube fetches stay single-shot.
  var ownHost = /^https?:\/\/([a-z0-9-]+\.)?ixxx\.com\//i.test(String(url || ""));
  // List fetches pass maxAttempts=2 (2026-12-29: 4 CF retries per
  // page, stacked across fallbacks, timed lists out; the timeout
  // race cannot cancel the retry loop, so fewer attempts also mean
  // less background competition after a timeout). Detail keeps 4.
  var attempts = ownHost ? (maxAttempts || 4) : 1;
  var lastErr = null, sawCf = false;
  for (var attempt = 0; attempt < attempts; attempt++) {
    try {
      var r = await Widget.http.get(url, { headers: headers });
      var text = typeof r.data === "string" ? r.data : String(r.data || "");
      if (!ownHost || !/<title[^>]*>\s*Just a moment|challenge-platform|_cf_chl/i.test(text)) return text;
      sawCf = true;
      lastErr = new Error("iXXX 被 Cloudflare 拦截，请确认当前网络/代理可访问 ixxx.com");
    } catch (e) {
      var msg = String(e && e.message);
      if (ownHost && /403|429/.test(msg)) sawCf = true;
      else if (!ownHost || !/terminated|fetch failed|socket|eof|timeout|timed out|network|connection|reset|aborted|closed|-100[15]\b/i.test(msg)) throw e;
      lastErr = e;
    }
    if (attempt < attempts - 1) await new Promise(function (resolve) { if (typeof setTimeout === "function") setTimeout(resolve, 600); else resolve(); });
  }
  if (sawCf) throw new Error("iXXX 被 Cloudflare 拦截，请确认当前网络/代理可访问 ixxx.com");
  if (ownHost) throw new Error("iXXX 连接被重置（疑似 Cloudflare 拦截），请确认当前网络/代理可访问 ixxx.com 后重试");
  throw lastErr;
}
async function fetchHtml(url, maxAttempts) { return fetchText(url, BASE + "/", maxAttempts); }

// Base64 (standard + url-safe) to a binary string; Rex's JS engine is not
// guaranteed to expose atob, and /out/ payloads are msgpack blobs.
function b64Binary(input) {
  var s = String(input || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "");
  while (s.length % 4) s += "=";
  var table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i + 3 < s.length; i += 4) {
    var a = table.indexOf(s.charAt(i)), b = table.indexOf(s.charAt(i + 1));
    var c = s.charAt(i + 2) === "=" ? -1 : table.indexOf(s.charAt(i + 2));
    var d = s.charAt(i + 3) === "=" ? -1 : table.indexOf(s.charAt(i + 3));
    if (a < 0 || b < 0) break;
    out += String.fromCharCode((a << 2) | (b >> 4));
    if (c >= 0) out += String.fromCharCode(((b & 15) << 4) | (c >> 2));
    if (d >= 0) out += String.fromCharCode(((c & 3) << 6) | d);
  }
  return out;
}

// Balanced {...} or [...] literal starting at the first opener after `re`.
function scriptLiteral(html, re) {
  var m = re.exec(html);
  if (!m) return "";
  var start = m.index + m[0].length;
  while (start < html.length && html.charAt(start) !== "{" && html.charAt(start) !== "[") start++;
  if (start >= html.length) return "";
  var depth = 0, quote = "", esc = false;
  // Cap the scan: an unbalanced literal in a MB page must not walk
  // the whole document char by char (CPU guard).
  var scanEnd = Math.min(html.length, start + 524288);
  for (var i = start; i < scanEnd; i++) {
    var ch = html.charAt(i);
    if (quote) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "{" || ch === "[") depth++;
    else if (ch === "}" || ch === "]") { if (--depth === 0) return html.slice(start, i + 1); }
  }
  return "";
}
function scriptJson(html, re) {
  try { return JSON.parse(scriptLiteral(html, re)); } catch (e) { return null; }
}

// --- stream collection: one tier per quality (or per HD/SD label) ---------
function qualityOfText(v) {
  var m = String(v || "").match(/(2160|1440|1080|720|576|480|360|240)\s*[pP]/) ||
    String(v || "").match(/^\s*(2160|1440|1080|720|576|480|360|240)\s*$/);
  return m ? Number(m[1]) : 0;
}
function streamTier(s) { return s.q ? s.q + "P" : (s.label || "自动画质"); }
function normalizeStreams(list) {
  var seen = {}, out = [];
  (list || []).forEach(function (s) {
    if (!s || !s.url || seen[s.url]) return;
    if (/preview|trailer|teaser|sample|thumb/i.test(s.url) && !/get_file/i.test(s.url)) return;
    seen[s.url] = 1;
    s.q = Number(s.q) || qualityOfText(s.url) || 0;
    s.label = s.q ? s.q + "P" : (s.label || "自动画质");
    s.rank = s.q ? s.q : (s.label === "高清" ? 3 : s.label === "标清" ? 1 : 2);
    s.hls = /\.m3u8(\?|$)/i.test(s.url) ? 1 : 0;
    out.push(s);
  });
  out.sort(function (a, b) { return b.rank - a.rank || b.hls - a.hls; });
  // Dual source per tier (Mia 2026-12-29): keep HLS + MP4 of the same
  // quality as switchable sources, HLS first; same-format dupes drop.
  var tiers = {}, result = [];
  out.forEach(function (s) {
    var key = streamTier(s) + "|" + (s.hls ? "hls" : "mp4");
    if (tiers[key]) return;
    tiers[key] = 1;
    result.push(s);
  });
  return result;
}
function collector(referer) {
  var list = [];
  return {
    add: function (url, q, label, ref) {
      url = httpsUrl(url);
      if (!url || !/^https?:\/\//i.test(url)) return;
      if (!/\.(m3u8|mp4)(\?|$)/i.test(url) && url.indexOf("/get_file/") < 0) return;
      // Eporner JSON-LD contentUrl host: anti-hotlink, 403 for every
      // Referer (verified 2026-12-30). Returning it as the only
      // stream made Rex show 无法连接到播放资源; drop it so the
      // real xhr sources (or an explicit no-source error) win.
      if (hostOf(url) === "gvideo.eporner.com") return;
      list.push({ url: url, q: Number(q) || 0, label: label || "", referer: ref || referer || "" });
    },
    list: list
  };
}

// --- upstream player-config extractors -------------------------------------
async function extractMediaDefinitions(html, pageUrl, col) {
  var defs = scriptJson(html, /"?mediaDefinitions"?\s*[:=]\s*(?=\[)/g) || [];
  if (!Array.isArray(defs)) defs = [];
  // Remote definitions fetched in parallel, each capped at 8s and
  // degrading to nothing (was serial, no timeout: HLS+MP4 endpoint
  // latencies stacked before 起播). Added back in definition order.
  var remoteResults = await Promise.all(defs.map(async function (item) {
    if (!item || !item.videoUrl || !item.remote) return null;
    try {
      var payload = JSON.parse(await withTimeout(
        fetchText(absUrl(item.videoUrl, pageUrl), pageUrl), 8000, "播放源请求"));
      return Array.isArray(payload) ? payload : [];
    } catch (e) { return []; }
  }));
  defs.forEach(function (item, i) {
    if (!item || !item.videoUrl) return;
    var q = Array.isArray(item.quality) ? item.quality[0] : item.quality;
    if (item.remote) {
      (remoteResults[i] || []).forEach(function (sub) {
        if (sub && sub.videoUrl) col.add(sub.videoUrl,
          Array.isArray(sub.quality) ? sub.quality[0] : sub.quality, "", pageUrl);
      });
    } else {
      col.add(item.videoUrl, q, "", pageUrl);
    }
  });
}

function decipherXh(value) {
  value = String(value || "");
  function decode(hex) {
    if (!/^[a-f0-9]{12,}$/i.test(hex) || hex.length % 2) return "";
    var bytes = [];
    for (var i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.substr(i, 2), 16));
    var algo = bytes[0];
    var state = (bytes[1] | (bytes[2] << 8) | (bytes[3] << 16) | (bytes[4] << 24)) | 0;
    var out = "";
    for (var j = 5; j < bytes.length; j++) {
      var n;
      switch (algo) {
        case 1: state = (Math.imul(state, 1664525) + 1013904223) | 0; n = state; break;
        case 2: state ^= state << 13; state ^= state >>> 17; state ^= state << 5; n = state; break;
        case 3:
          state = (state + 0x9e3779b9) | 0; n = state; n ^= n >>> 16;
          n = Math.imul(n, 0x85ebca77); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae3d); n ^= n >>> 16; break;
        case 4:
          state = (state + 0x6d2b79f5) | 0; n = state << 7 | state >>> 25;
          n = (n + 0x9e3779b9) | 0; n ^= n >>> 11; n = Math.imul(n, 0x27d4eb2d); break;
        case 5: state ^= state << 7; state ^= state >>> 9; state ^= state << 8;
          state = (state + 0xa5a5a5a5) | 0; n = state; break;
        case 6: state = (Math.imul(state, 0x2c9277b5) + 0xac564b05) | 0;
          n = (state ^ (state >>> 18)) >>> (state >>> 27 & 31); break;
        case 7: state = (state + 0x9e3779b9) | 0;
          n = Math.imul(state ^ (state << 5), 0x7feb352d); n ^= n >>> 15;
          n = Math.imul(n, 0x846ca68b); break;
        default: return "";
      }
      out += String.fromCharCode(bytes[j] ^ (n & 255));
    }
    return out;
  }
  if (/^[a-f0-9]+$/i.test(value)) return decode(value);
  var m = value.match(/^(https?:\/\/[^/]+\/)([a-f0-9]{12,})(\/.*)$/i);
  if (m) {
    var path = decode(m[2]);
    if (path) return m[1] + path.replace(/^\//, "") + m[3];
  }
  return value;
}

function extractXhamster(html, pageUrl, col) {
  var data = scriptJson(html, /window\.initials\s*=\s*(?=\{)/);
  var sources = data && data.xplayerSettings && data.xplayerSettings.sources;
  if (sources) {
    var h264 = (sources.standard && sources.standard.h264) || [];
    h264.forEach(function (entry) {
      if (!entry) return;
      var q = parseInt(entry.quality, 10) || 0;
      col.add(decipherXh(entry.url), q, "", pageUrl);
      col.add(decipherXh(entry.fallback), q, "", pageUrl);
    });
    if (sources.hls && sources.hls.url) col.add(decipherXh(sources.hls.url), 0, "自动画质", pageUrl);
  }
  // Preloaded HLS master with a _TPL_ placeholder expands to every tier.
  // Gate on the marker and sweep only the region around it instead of
  // copying + regexing the whole page on every upstream (CPU guard).
  var tplAt = html.indexOf("_TPL_");
  if (tplAt < 0) {
    var share0 = data && data.sharingComponent && data.sharingComponent.shareLink;
    return share0 ? absUrl(share0, pageUrl) : "";
  }
  var text = html.slice(Math.max(0, tplAt - 4096), tplAt + 8192).replace(/\\\//g, "/");
  var re = /https?:\/\/[^\s'"<>]+\.m3u8[^\s'"<>]*/g, m;
  while ((m = re.exec(text)) !== null) {
    if (m[0].indexOf("_TPL_") < 0) continue;
    var multi = (m[0].match(/multi=([^/]+)/) || [])[1] || "";
    (multi.match(/(\d+)p/g) || []).forEach(function (qp) {
      col.add(m[0].replace("_TPL_", qp), Number(qp.replace("p", "")), "", pageUrl);
    });
    col.add(m[0], 0, "自动画质", pageUrl);
  }
  var share = data && data.sharingComponent && data.sharingComponent.shareLink;
  return share ? absUrl(share, pageUrl) : "";
}

function flashvarsFields(html) {
  var fields = {};
  var re = /\bvar\s+flashvars(?:_\d+)?\s*=\s*(?=\{)/g, m;
  while ((m = re.exec(html)) !== null) {
    var block = scriptLiteral(html.slice(m.index, m.index + 262144), /=\s*(?=\{)/);
    if (!block) continue;
    var parsed = null;
    try { parsed = JSON.parse(block); } catch (e) {}
    if (parsed && typeof parsed === "object") {
      for (var k in parsed) if (typeof parsed[k] === "string") fields[k] = parsed[k];
      continue;
    }
    // Non-JSON literal: read top-level string fields only, never eval.
    var fre = /(?:^|[,{]\s*)["']?([A-Za-z_]\w*)["']?\s*:\s*(["'])((?:\\.|(?!\2)[\s\S]){0,8192}?)\2/g, fm, freCount = 0;
    while ((fm = fre.exec(block)) !== null && ++freCount <= 400) {
      fields[fm[1]] = fm[3].replace(/\\\//g, "/").replace(/\\"/g, '"').replace(/\\'/g, "'");
    }
  }
  return fields;
}
function extractFlashvars(html, pageUrl, col) {
  var fields = flashvarsFields(html);
  Object.keys(fields).forEach(function (key) {
    if (!/^video_(?:alt_)?url\d*$/.test(key)) return;
    if (fields[key + "_redirect"] === "1") return;
    var q = parseInt(fields[key + "_text"], 10) || qualityOfText(fields[key + "_text"]);
    col.add(absUrl(fields[key], pageUrl), q, q ? "" : "自动画质", originOf(pageUrl) + "/");
  });
  return fields;
}

function decodeVideoFile(value) {
  var map = { "Ѕ": "S", "І": "I", "Ј": "J", "А": "A", "В": "B", "Е": "E", "К": "K",
    "М": "M", "Н": "H", "О": "O", "Р": "P", "С": "C", "Х": "X", ",": "/", ".": "+", "~": "=" };
  var s = String(value || "").replace(/[ЅІЈАВЕКМНОРСХ,.~]/g, function (c) { return map[c]; });
  return b64Binary(s);
}
function videofileStreams(data, base, col) {
  if (!Array.isArray(data)) return;
  data.slice(0, 16).forEach(function (entry) {
    if (!entry) return;
    var format = Array.isArray(entry.format) ? entry.format[0] : entry.format;
    if ([".mp4", "_hq.mp4", "_sd.mp4", "_lq.mp4"].indexOf(format) < 0) return;
    var url = decodeVideoFile(entry.video_url);
    // hq/sd/lq are tier names, not verified pixel heights: label, don't invent P.
    col.add(absUrl(url, base), 0,
      format === "_hq.mp4" ? "高清" : format === ".mp4" ? "自动画质" : "标清", base + "/");
  });
}

var VIDEOFILE_FAMILIES = [
  { pages: ["abxxx.tube", "abxxx.com"], base: "https://abxxx.com" },
  { pages: ["vid-xm.com", "xmilf.com"], base: "https://xmilf.com" },
  { pages: ["videotxxx.com", "txxx.me"], base: "https://txxx.me" },
  { pages: ["videopornl.com", "pornl.com"], base: "https://pornl.com" }
];
function familyOf(host, families) {
  for (var i = 0; i < families.length; i++) {
    for (var j = 0; j < families[i].pages.length; j++) {
      var d = families[i].pages[j];
      if (host === d || host.slice(-d.length - 1) === "." + d) return families[i];
    }
  }
  return null;
}

async function epornerStreams(url, col) {
  var m = String(url).match(/\/video-([A-Za-z0-9]{1,32})(?:\/|$)/);
  if (!m) return;
  var base = "https://www.eporner.com", id = m[1];
  // Retry the whole api -> page-hash -> xhr chain: on device this
  // chain intermittently yielded nothing (age-gate page with no
  // player hash, or a transient upstream failure on a single-shot
  // fetch), and the generic fallback then returned Eporner's
  // JSON-LD gvideo contentUrl, which 403s in the player
  // (2026-12-30, SNOS-449C). Eporner's own module retries its
  // age-gate the same way. Referer for the signed CDN sources is
  // the video page, matching the Eporner module, not the site root.
  for (var attempt = 0; attempt < 3; attempt++) {
    var before = col.list.length;
    try {
      var hash = "", pageUrl = url;
      var data = JSON.parse(await withTimeout(fetchText(base + "/api/v2/video/id/?id=" + id + "&format=json", base + "/"), 8000, "播放源请求"));
      var video = (data && data.video) || data || {};
      hash = String(video.hash || "");
      if (video.url && hostOf(video.url) === "eporner.com") pageUrl = video.url;
      if (!/^[a-f0-9]{32}$/i.test(hash)) {
        var page = await withTimeout(fetchText(pageUrl, base + "/"), 8000, "播放源请求");
        if (/<title[^>]*>\s*Age verification|agegate-page/i.test(page)) continue;
        hash = (page.match(/EP\.video\.player\.hash\s*=\s*['"]([a-f0-9]{32})['"]/i) || [])[1] || "";
      }
      if (!hash) continue;
      var transformed = "";
      for (var i = 0; i < 32; i += 8) transformed += parseInt(hash.slice(i, i + 8), 16).toString(36);
      var media = JSON.parse(await withTimeout(fetchText(
        base + "/xhr/video/" + id + "?hash=" + transformed + "&device=generic&domain=www.eporner.com&fallback=false",
        pageUrl), 8000, "播放源请求"));
      var mp4 = (media && media.sources && media.sources.mp4) || {};
      Object.keys(mp4).forEach(function (label) {
        var entry = mp4[label];
        var u = typeof entry === "string" ? entry : entry && entry.src;
        // Label is like "2160p(4K)@60fps HD": stripping non-digits
        // gave q=2160460. Use labelShort / first quality token.
        var q = qualityOfText(entry && entry.labelShort) || qualityOfText(label) ||
          qualityOfText(u);
        if (u && hostOf(u).slice(-11) === "eporner.com")
          col.add(u, q, "", pageUrl);
      });
      if (col.list.length > before) return;
    } catch (e) {}
  }
}
async function extractGeneric(html, pageUrl, col) {
  // Host/marker-gate every extractor (CPU guard): running all of them
  // (full-page regex sweeps + DOM parses) on every upstream page was
  // the detail hot path behind Rex's high-load pause.
  var host = hostOf(pageUrl);
  if (html.indexOf("mediaDefinitions") >= 0)
    await extractMediaDefinitions(html, pageUrl, col);
  var share = (host === "xhamster.com" || html.indexOf("window.initials") >= 0)
    ? extractXhamster(html, pageUrl, col) : "";
  if (html.indexOf("flashvars") >= 0) extractFlashvars(html, pageUrl, col);
  var m;
  var xvRe = /html5player\.setVideoUrl(High|Low)\(\s*['"]([^'"]+)['"]\s*\)/g;
  while ((m = xvRe.exec(html)) !== null)
    col.add(m[2], 0, m[1] === "High" ? "高清" : "标清", pageUrl);
  // XVideos HLS master (only High/Low MP4 were read before; pages
  // carrying HLS alone yielded no source).
  var xvHls = html.match(/html5player\.setVideoHLS\(\s*['"]([^'"]+)['"]\s*\)/);
  if (xvHls) col.add(xvHls[1], 0, "自动画质", pageUrl);
  // SpankBang stream_data = { '720p': [mp4], 'm3u8_720p': [hls], ... }:
  // parse tiers explicitly instead of relying on the bare-URL sweep
  // (which also loses quality labels).
  var sdM = html.indexOf("stream_data") >= 0
    ? html.match(/stream_data\s*=\s*(\{[\s\S]{0,65536}?\});/) : null;
  if (sdM) {
    var sdRe = /['"](m3u8_)?(\d{3,4})p['"]\s*:\s*\[\s*['"]([^'"]+)['"]/g, sm2;
    while ((sm2 = sdRe.exec(sdM[1])) !== null)
      col.add(sm2[3], Number(sm2[2]), "", pageUrl);
  }
  // <video>/<source>/og:video via regex: no second full DOM parse.
  var vRe = /<(?:video|source)\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi, vm2, vCount = 0;
  while ((vm2 = vRe.exec(html)) !== null && ++vCount <= 24) {
    var labM = vm2[0].match(/\b(?:label|data-quality)\s*=\s*["'](\d{3,4})/i);
    var vq = labM ? Number(labM[1]) : 0;
    col.add(absUrl(vm2[1], pageUrl), vq, vq ? "" : "自动画质", pageUrl);
  }
  var ogM = html.match(/<meta\b[^>]*(?:property\s*=\s*["']og:video(?::url)?["']|name\s*=\s*["']twitter:player:stream["'])[^>]*\bcontent\s*=\s*["']([^"']+)["']/i) ||
    html.match(/<meta\b[^>]*\bcontent\s*=\s*["']([^"']+)["'][^>]*(?:property\s*=\s*["']og:video(?::url)?["']|name\s*=\s*["']twitter:player:stream["'])/i);
  if (ogM) col.add(absUrl(ogM[1], pageUrl), 0, "自动画质", pageUrl);
  var init = html.indexOf("initPlayer") >= 0
    ? html.match(/window\.initPlayer\([\s\S]{0,262144}?\}\}\},\s*'([^']+)'/) : null;
  if (init) {
    try { videofileStreams(JSON.parse(decodeVideoFile(init[1])), originOf(pageUrl), col); } catch (e) {}
  }
  if (!col.list.length) {
    var re = /https?:(?:\\?\/){2}(?:[^\s'"<>\\]|\\\/)+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g, bareCount = 0;
    while ((m = re.exec(html)) !== null && ++bareCount <= 64)
      col.add(m[0].replace(/\\\//g, "/"), 0, "自动画质", pageUrl);
  }
  return share;
}

function iframeTargets(html, pageUrl) {
  // Regex instead of a third full DOM parse of the upstream page.
  var out = [], re = /<iframe\b[^>]*\b(?:src|data-src)\s*=\s*["']([^"']+)["']/gi, m, n = 0;
  while ((m = re.exec(html)) !== null && ++n <= 32 && out.length < 3) {
    var src = absUrl(m[1], pageUrl);
    if (src && hostOf(src) && hostOf(src) !== hostOf(BASE) &&
        !/ads|doubleclick|googlesyndication|trafficjunky|exoclick|popads/i.test(src) &&
        out.indexOf(src) < 0) out.push(src);
  }
  return out;
}

// Resolve an upstream video page (or embed) to direct streams.
// Returns {streams, html, url, host}; html is the upstream page when fetched
// so detail enrichment can reuse it without a second request.
async function resolveUpstream(url, presetHtml, depth) {
  url = httpsUrl(url);
  depth = depth || 0;
  var host = hostOf(url);
  var col = collector(url);
  var family = familyOf(host, VIDEOFILE_FAMILIES);
  var idMatch = String(url).match(/\/(?:videos?|embed)\/(\d+)(?:\/|$|\?)/);
  if (family && idMatch) {
    try {
      var data = JSON.parse(await withTimeout(fetchText(
        family.base + "/api/videofile.php?video_id=" + idMatch[1] + "&lifetime=8640000",
        family.base + "/"), 10000, "播放源请求"));
      videofileStreams(data, family.base, col);
    } catch (e) {}
    if (col.list.length) return { streams: normalizeStreams(col.list), html: presetHtml || "", url: url, host: host };
  }
  if (host === "eporner.com") {
    await epornerStreams(url, col);
    if (col.list.length) {
      // No extra detail-page fetch just for enrichment (2026-12-30
      // speed): list-card meta already carries title/cover/authors.
      return { streams: normalizeStreams(col.list), html: presetHtml || "", url: url, host: host };
    }
  }
  var html = presetHtml || "";
  if (!html) html = await withTimeout(fetchText(url, BASE + "/"), 20000, "上游详情请求");
  var share = await extractGeneric(html, url, col);
  // One retry when the upstream answered a challenge / age gate /
  // interstitial instead of the video page (xHamster small page,
  // SpankBang-style intermittent CF): single-shot fetch parsed to
  // zero streams and Rex showed 无播放资源. Retry only this
  // recognisable dead-end, never a plain no-parser page.
  if (!col.list.length && depth < 1 && !presetHtml &&
      (/Just a moment|challenge-platform|_cf_chl|age-verification|Age verification/i.test(html) ||
       html.length < 20000)) {
    try {
      var html2 = await withTimeout(fetchText(url, BASE + "/"), 20000, "上游详情请求");
      if (html2 && html2.length > html.length) {
        html = html2;
        share = await extractGeneric(html, url, col);
      }
    } catch (e) {}
  }
  if (!col.list.length && share && hostOf(share) !== host && depth < 1) {
    try {
      var viaShare = await withTimeout(
        resolveUpstream(share, "", depth + 1), 10000, "播放源请求");
      if (viaShare.streams.length) return viaShare;
    } catch (e) {}
  }
  if (!col.list.length && depth < 1) {
    // Iframe candidates raced in parallel (was serial, no timeout:
    // each dead/slow frame stacked its full latency). First frame
    // yielding streams wins; each is capped at 10s. Same request
    // count as before, just concurrent.
    var frames = iframeTargets(html, url);
    var viaFrame = await new Promise(function (resolve) {
      var pending = frames.length, settled = false;
      if (!pending) { resolve(null); return; }
      frames.forEach(function (frame) {
        withTimeout(resolveUpstream(frame, "", depth + 1), 10000, "播放源请求")
          .then(function (r) {
            if (settled) return;
            if (r && r.streams && r.streams.length) { settled = true; resolve(r); }
            else if (--pending === 0) resolve(null);
          }, function () {
            if (!settled && --pending === 0) resolve(null);
          });
      });
    });
    if (viaFrame) {
      viaFrame.html = viaFrame.html || html;
      return viaFrame;
    }
  }
  return { streams: normalizeStreams(col.list), html: html, url: url, host: host };
}

// --- detail enrichment from the upstream page ------------------------------
function ldVideo($) {
  var out = null;
  $("script[type='application/ld+json']").each(function () {
    try {
      var d = JSON.parse($(this).text());
      (d && d["@graph"] ? d["@graph"] : [d]).forEach(function (g) {
        if (g && /VideoObject/i.test(String(g["@type"] || ""))) out = g;
      });
    } catch (e) {}
  });
  return out;
}
function ptSeconds(v) {
  var m = String(v || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?/);
  return m ? (Number(m[1]) || 0) * 3600 + (Number(m[2]) || 0) * 60 + Math.round(Number(m[3]) || 0) : 0;
}
function nameOf(v) {
  if (!v) return "";
  if (typeof v === "string") return cleanText(v);
  if (Array.isArray(v)) return v.map(nameOf).filter(Boolean).join("、");
  return cleanText(v.name || v.title || "");
}

// peoples/genre ids are this site's own search/category forms (see
// resolveFilterList in the site section), never foreign paths: clicking one
// must open a list in this module.
function detailExtraGeneric(html, upstreamUrl, cover) {
  var extra = { peoples: [], genreItems: [], backdropPaths: cover ? [cover] : [] };
  if (!html) return extra;
  try {
    var $ = Widget.html.load(slimHtml(html, true).slice(0, 524288));
    extra.title = cleanText($("meta[property='og:title']").attr("content") || $("h1").first().text());
    extra.description = cleanText($("meta[property='og:description']").attr("content") ||
      $("meta[name='description']").attr("content"));
    var seenP = {}, seenG = {}, seenB = {};
    if (cover) seenB[cover] = 1;
    function addBackdrop(u) {
      u = absUrl(u, upstreamUrl);
      if (u && !seenB[u] && extra.backdropPaths.length < 10) {
        seenB[u] = 1; extra.backdropPaths.push(u);
      }
    }
    addBackdrop($("meta[property='og:image']").attr("content"));
    addBackdrop($("meta[name='twitter:image']").attr("content"));
    $("video[poster]").each(function () { addBackdrop($(this).attr("poster")); });
    function addPerson(name, role, avatar) {
      name = cleanText(name).replace(/,\s*$/, "");
      if (!name || name.length > 80 || seenP[name.toLowerCase()]) return;
      seenP[name.toLowerCase()] = 1;
      extra.peoples.push({ id: "search:" + name, title: name,
        avatar: avatar ? absUrl(avatar, upstreamUrl) : undefined, role: role || "演员" });
    }
    function addGenre(name) {
      name = cleanText(name).replace(/,\s*$/, "");
      if (!name || name.length > 60 || seenG[name.toLowerCase()]) return;
      seenG[name.toLowerCase()] = 1;
      extra.genreItems.push({ id: genreIdFor(name), title: name });
    }
    var ld = ldVideo($);
    if (ld) {
      extra.releaseDate = isoDate(ld.uploadDate || ld.datePublished);
      extra.duration = ptSeconds(ld.duration) || undefined;
      if (!extra.description) extra.description = cleanText(ld.description);
      if (!extra.title) extra.title = cleanText(ld.name);
      var thumbs = ld.thumbnailUrl || ld.thumbnail;
      (Array.isArray(thumbs) ? thumbs : [thumbs]).forEach(function (t) {
        addBackdrop(typeof t === "string" ? t : t && t.url);
      });
      nameOf(ld.actor).split("、").forEach(function (n) { addPerson(n, "演员"); });
      nameOf(ld.author || ld.creator).split("、").forEach(function (n) { addPerson(n, "上传者"); });
      String(ld.genre || "").split(/[,，、]/).forEach(addGenre);
      String(ld.keywords || "").split(/[,，、]/).slice(0, 16).forEach(addGenre);
      var stats = ld.interactionStatistic;
      (Array.isArray(stats) ? stats : [stats]).forEach(function (s) {
        if (s && /Watch/i.test(String(s.interactionType || "")) && s.userInteractionCount)
          extra.views = Number(s.userInteractionCount).toLocaleString("en-US");
      });
      var agg = ld.aggregateRating;
      if (agg && Number(agg.ratingValue) > 0) {
        var best = Number(agg.bestRating) || 5;
        extra.rating = Math.round(Number(agg.ratingValue) / best * 100) / 10;
      }
    }
    if (!extra.duration)
      extra.duration = Number($("meta[property='video:duration']").attr("content")) || undefined;
    if (!extra.releaseDate)
      extra.releaseDate = isoDate($("meta[property='video:release_date']").attr("content") ||
        $("time[datetime]").first().attr("datetime"));
    String($("meta[name='keywords']").attr("content") || "")
      .split(/[,，、]/).slice(0, 16).forEach(addGenre);
    // One anchor pass instead of nine attribute-contains selector
    // scans over the whole DOM (CPU guard).
    $("a[href]").each(function () {
      if (extra.peoples.length >= 24 && extra.genreItems.length >= 32) return false;
      var a = $(this), href = a.attr("href") || "";
      if (extra.peoples.length < 24 &&
          /\/(?:pornstars?|models?|channels?|creators?|user)\//.test(href))
        addPerson(a.text() || a.attr("title"),
          /channel|creator|user/i.test(href) ? "频道" : "演员",
          a.find("img").first().attr("src"));
      else if (extra.genreItems.length < 32 &&
          /\/(?:tags?|categories|category)\//.test(href))
        addGenre(a.text() || a.attr("title"));
    });
    extra.peoples = extra.peoples.slice(0, 16);
    extra.genreItems = extra.genreItems.slice(0, 24);
  } catch (e) {}
  return extra;
}

// Front genre tags (无码/有码/中文字幕) from title/description/tag text,
// prepended in that order; 无码 wins over 有码 ("uncensored" contains
// "censored"); concept duplicates in the existing tags are dropped.
function frontGenreItems(text, existing) {
  var t = String(text || "");
  var uncensored = /无码|無碼|uncensored/i.test(t);
  var censored = !uncensored && /有码|有碼|censored/i.test(t);
  var subtitle = /中文字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  var front = [];
  if (uncensored) front.push({ id: "search:uncensored", title: "无码" });
  else if (censored) front.push({ id: "search:censored", title: "有码" });
  if (subtitle) front.push({ id: "search:chinese subtitle", title: "中文字幕" });
  if (!front.length) return existing || [];
  var rest = (existing || []).filter(function (g) {
    var name = String((g && g.title) || "");
    if ((uncensored || censored) && /无码|無碼|有码|有碼|uncensored|censored/i.test(name)) return false;
    if (subtitle && /中文字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese/i.test(name)) return false;
    return true;
  });
  return front.concat(rest).slice(0, 24);
}

// --- cache + brief (resource name) ------------------------------------------
// Rex parses quality tokens out of the resource NAME, so strip them from the
// brief: description must stay the only quality group key.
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
function briefFromParts(title, desc, extra, genreItems, source) {
  extra = extra || {};
  var lines = [];
  title = cleanText(title);
  desc = cleanText(String(desc || "").replace(/https?:\/\/\S+/g, ""));
  if (title) lines.push("标题：" + title);
  var peoples = extra.peoples || [];
  var authors = peoples.filter(function (x) { return x.role !== "演员"; })
    .map(function (x) { return x.title; }).filter(Boolean);
  var actors = peoples.filter(function (x) { return x.role === "演员"; })
    .map(function (x) { return x.title; }).filter(Boolean);
  if (authors.length) lines.push("作者：" + authors.join("、"));
  if (actors.length) lines.push("演员：" + actors.join("、"));
  if (source) lines.push("来源：" + source);
  if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
  var dur = fmtDuration(extra.duration);
  if (dur) lines.push("时长：" + dur);
  if (extra.views) lines.push("观看：" + extra.views);
  if (extra.rating) lines.push("评分：" + extra.rating);
  var tags = (genreItems || []).map(function (g) { return g.title; }).filter(Boolean);
  if (tags.length) lines.push("标签：" + tags.join("、"));
  if (desc && desc !== title) lines.push("简介：" + desc);
  return sanitizeBrief(SITE_TITLE + (lines.length ? "\n" + lines.join("\n") : ""));
}
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set(CACHE_NS + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Only the main (first) stream URL: Rex passes the detail videoUrl,
  // and a storage write per tier was pure CPU/IO on every detail.
  (streams || []).slice(0, 1).forEach(function (x) {
    var u = typeof x === "string" ? x : x && x.url;
    if (u) { try { Widget.storage.set(CACHE_NS + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} }
  });
}
function cachedEntry(link) {
  try {
    var raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    var o = typeof raw === "string" ? JSON.parse(raw) : raw;
    // 60s, aligned with detailCacheDuration (same URLs already sit
    // in the 60s-cached detail/episodes); the 10s loadResource
    // module cache re-asks but is answered from here instantly
    // instead of re-resolving the upstream page.
    if (o && o.streams && o.streams.length && Date.now() - o.t < 60000) return o;
  } catch (e) {}
  return null;
}
// List-card metadata (title/cover/authors/source) is not passed to
// loadDetail, and an aggregator has no detail page of its own to refetch it
// from, so parseList caches it keyed by the detail link.
var __metaMem = null;
function metaBatchRead() {
  if (__metaMem) return __metaMem;
  try {
    var raw = Widget.storage.get(CACHE_NS + "meta:batch");
    var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    __metaMem = (o && o.map) ? o : { t: 0, map: {} };
  } catch (e) { __metaMem = { t: 0, map: {} }; }
  return __metaMem;
}
function cacheMetaBatch(batch) {
  var keys = Object.keys(batch || {});
  if (!keys.length) return;
  var store = metaBatchRead();
  keys.forEach(function (k) { store.map[k] = batch[k]; });
  // Prune to the newest ~240 cards so the batch JSON stays small.
  var all = Object.keys(store.map);
  if (all.length > 240) all.slice(0, all.length - 240)
    .forEach(function (k) { delete store.map[k]; });
  store.t = Date.now();
  try { Widget.storage.set(CACHE_NS + "meta:batch", JSON.stringify(store)); } catch (e) {}
}
function cachedMeta(link) {
  var store = metaBatchRead();
  if (store.map[link] && Date.now() - store.t < 86400000) return store.map[link];
  try { // legacy per-card keys from <=1.0.20
    var raw = Widget.storage.get(CACHE_NS + "meta:" + link);
    if (!raw) return null;
    var o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.meta && Date.now() - o.t < 86400000) return o.meta;
  } catch (e) {}
  return null;
}

// --- search / filter plumbing ------------------------------------------------
function searchKeyword(params) {
  if (!params) return "";
  if (typeof params === "string") return params.trim();
  var fields = ["keyword", "keywords", "query", "q", "search", "key", "term", "text", "name", "title"];
  for (var i = 0; i < fields.length; i++) {
    var v = params[fields[i]];
    if (v && typeof v === "object") v = v.keyword || v.query || v.title || v.name || v.id || "";
    if (v !== undefined && v !== null && String(v).trim()) return String(v).trim();
  }
  return "";
}
// Rex genre/peoples click: the list entry receives genreId/peopleId params,
// NOT loadDetail(link). Ids are this site's own forms ("search:<kw>",
// category path, bare slug/name; legacy full URLs also accepted). No
// fallback to the entry's own list: unresolvable/empty throws instead of
// showing wrong or empty content.
function hasFilterParams(params) {
  if (!params) return false;
  return !!(params.genreId || params.genre_id || params.genre ||
    params.peopleId || params.people_id || params.people ||
    params.personId || params.actorId);
}
function filterValue(params) {
  function pick(v) {
    if (v && typeof v === "object") return v.id || v.title || "";
    return v || "";
  }
  var g = pick(params.genreId || params.genre_id || params.genre);
  if (g) return { kind: "genre", value: String(g).trim() };
  var p = pick(params.peopleId || params.people_id || params.people ||
    params.personId || params.actorId);
  if (p) return { kind: "people", value: String(p).trim() };
  return null;
}

// --- detail + resources -------------------------------------------------------
function descWithMeta(lines, desc) {
  var head = lines.filter(Boolean).join("\n");
  if (!head) return desc || "";
  return desc ? head + "\n\n" + desc : head;
}
function titleWords(title) {
  return cleanText(title).replace(/[^\w\s\u4e00-\u9fff-]/g, " ")
    .split(/\s+/).filter(function (w) { return w.length > 2; }).slice(0, 5).join(" ");
}


// Related background fetch (2026-12-30, Mia: 推荐要抓但可以后抓):
// Rex has no lazy relatedItems mechanism -- loadDetail returns once.
// So: start the actress/maker/related-search fetch early, never await
// it for the first screen, write results to Widget.storage; the next
// detail load (detailCacheDuration shortened to 30s on these sites)
// merges the cached full related list. If the fetch happens to finish
// while the rest of the detail is still loading, it is included in
// this very response. Failures are swallowed (no unhandled rejection,
// no empty-result cache poisoning); a 15s claim stamp stops duplicate
// background fetches across JS contexts.
var __relatedInFlight = {};
function cachedRelated(link) {
  try {
    var raw = Widget.storage.get("ixxx:related:v1:" + link);
    var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    if (o && Array.isArray(o.items) && o.items.length &&
        Date.now() - o.t < 3600000) return o.items;
  } catch (e) {}
  return null;
}
function scheduleRelated(link, fetchFn) {
  var cached = cachedRelated(link);
  if (cached) return { done: true, items: cached };
  var key = "ixxx:related:v1:" + link;
  if (__relatedInFlight[key]) return __relatedInFlight[key];
  var state = { done: false, items: [] };
  try {
    var craw = Widget.storage.get(key + ":claim");
    var c = craw ? (typeof craw === "string" ? JSON.parse(craw) : craw) : null;
    if (c && Date.now() - c.t < 15000) return state;
    Widget.storage.set(key + ":claim", JSON.stringify({ t: Date.now() }));
  } catch (e) {}
  __relatedInFlight[key] = state;
  Promise.resolve().then(fetchFn).then(function (items) {
    items = (items || []).slice(0, 24);
    state.done = true; state.items = items;
    if (items.length) {
      try {
        Widget.storage.set(key, JSON.stringify({ t: Date.now(),
          items: items.map(function (it) {
            return { id: it.id, link: it.link, title: it.title, type: it.type,
              mediaType: it.mediaType, posterPath: it.posterPath,
              coverUrl: it.coverUrl, genreTitle: it.genreTitle,
              durationText: it.durationText,
              customHeaders: it.customHeaders, headers: it.headers };
          }) }));
      } catch (e) {}
    }
  }).catch(function () { state.done = true; })
    .then(function () { delete __relatedInFlight[key]; });
  return state;
}
function relatedNow(state, fallback) {
  return (state && state.done && state.items && state.items.length)
    ? state.items : (fallback || []);
}

async function buildDetail(link) {
  var target = await ownTarget(link);
  var meta = target.meta || {};
  if (!target.upstream)
    throw new Error("无法识别该影片的来源地址（聚合链接已失效或站点结构已变化）");
  // Related search: background fetch from list-card meta, never
  // awaited for the first screen; cached for next detail load.
  var relatedKw = (meta.authors && meta.authors[0]) || titleWords(meta.title || "");
  var relatedState = relatedKw ? scheduleRelated(link, async function () {
    var items = await searchListSingle(relatedKw, 1, Date.now() + 15000);
    return (items || []).filter(function (it) { return it.link !== link; }).slice(0, 24);
  }) : null;
  var resolved = await resolveUpstream(target.upstream, target.presetHtml || "");
  var streams = resolved.streams;
  if (!streams.length) {
    // 番号换源兜底: this upstream yielded nothing (embed-only /
    // paid / preview / challenge), but the same code may be listed
    // from another upstream. Search iXXX itself once and try up to
    // two different-host candidates before giving up.
    var codeM = String(meta.title || "").match(/\b([A-Za-z]{2,10})-(\d{2,6})\b/);
    if (codeM && !meta.previewOnly) {
      try {
        var altItems = await searchListSingle(
          (codeM[1] + "-" + codeM[2]).toUpperCase(), 1, Date.now() + 12000);
        var tried = 0;
        for (var ai = 0; ai < altItems.length && tried < 2 && !streams.length; ai++) {
          var altUp = decodeOut(altItems[ai].link);
          if (!altUp || altUp === target.upstream ||
              hostOf(altUp) === hostOf(target.upstream)) continue;
          tried++;
          try {
            var alt = await resolveUpstream(altUp, "", 0);
            if (alt.streams.length) { resolved = alt; streams = alt.streams; }
          } catch (e) {}
        }
      } catch (e) {}
    }
  }
  if (!streams.length)
    throw new Error("未找到可直链播放源：来源 " + (resolved.host || hostOf(target.upstream)) +
      " 为外站嵌入/付费/预览内容，暂不支持解析，请换一条来源重试" +
      (meta.previewOnly ? "（该条目标记为预览/预告）" : ""));
  var cover = meta.cover || "";
  var extra = detailExtraGeneric(resolved.html, resolved.url, cover);
  var pageExtra = target.pageExtra || {};
  // Merge, in trust order: list-card meta, own detail page, upstream page.
  var title = meta.title || pageExtra.title || extra.title || detailId(link);
  cover = cover || pageExtra.cover || (extra.backdropPaths && extra.backdropPaths[0]) || "";
  var desc = pageExtra.description || extra.description || "";
  var peoples = [], seenP = {};
  function mergePeople(list) {
    (list || []).forEach(function (p) {
      if (!p || !p.title || seenP[p.title.toLowerCase()]) return;
      seenP[p.title.toLowerCase()] = 1;
      peoples.push(p);
    });
  }
  mergePeople((meta.authors || []).map(function (n) {
    return { id: "search:" + n, title: n, role: "演员" };
  }));
  mergePeople(pageExtra.peoples);
  mergePeople(extra.peoples);
  var genreItems = [], seenG = {};
  function mergeGenres(list) {
    (list || []).forEach(function (g) {
      if (!g || !g.title || seenG[g.title.toLowerCase()]) return;
      seenG[g.title.toLowerCase()] = 1;
      genreItems.push(g);
    });
  }
  mergeGenres(pageExtra.genreItems);
  mergeGenres(extra.genreItems);
  genreItems = frontGenreItems(
    [title, desc].concat(genreItems.map(function (g) { return g.title; })).join(" "),
    genreItems);
  var backdropPaths = [], seenB = {};
  [cover].concat(pageExtra.backdropPaths || [], extra.backdropPaths || []).forEach(function (u) {
    if (u && !seenB[u] && backdropPaths.length < 10) { seenB[u] = 1; backdropPaths.push(u); }
  });
  var duration = extra.duration || pageExtra.duration ||
    durationSeconds(meta.durationText) || undefined;
  var source = meta.source || resolved.host || hostOf(target.upstream);
  var mergedExtra = {
    peoples: peoples, releaseDate: extra.releaseDate || pageExtra.releaseDate,
    duration: duration, views: extra.views || pageExtra.views,
    rating: extra.rating || pageExtra.rating ||
      (meta.score ? Math.round(parseFloat(meta.score)) / 10 : undefined)
  };
  if (!desc)
    desc = "聚合来源：" + source + (meta.age ? "，收录于 " + meta.age : "") +
      "。播放直链解析自来源站公开播放器配置。";
  var relatedItems = (pageExtra.relatedItems || [])
    .filter(function (it) { return it.link !== link; }).slice(0, 24);
  // Related: page cards first screen; background search results
  // merge in when cached/finished (see scheduleRelated above). If
  // meta had no keyword, schedule now from the resolved title.
  if (!relatedState) {
    var kw2 = (peoples[0] && peoples[0].title) || titleWords(title);
    if (kw2) relatedState = scheduleRelated(link, async function () {
      var items = await searchListSingle(kw2, 1, Date.now() + 15000);
      return (items || []).filter(function (it) { return it.link !== link; }).slice(0, 24);
    });
  }
  relatedItems = relatedNow(relatedState, relatedItems);
  var briefName = briefFromParts(title, desc, mergedExtra, genreItems, source);
  cacheStreams(link, streams, briefName);
  cacheStreamUrls(streams, briefName);
  var main = streams[0];
  var author = peoples.length ? peoples[0].title : "";
  var id = detailId(link);
  // One season per quality tier (season = tier index, episode 1);
  // loadResource kept for Rex's aggregated resource list.
  return {
    id: id, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPath: (backdropPaths.length ? backdropPaths[0] : cover) || undefined,
    backdropPaths: backdropPaths.length ? backdropPaths : (cover ? [cover] : []),
    description: descWithMeta([
      author ? "作者：" + author : "",
      source ? "来源：" + source : "",
      mergedExtra.releaseDate ? "发布日期：" + mergedExtra.releaseDate : "",
      mergedExtra.views ? "观看：" + mergedExtra.views : ""
    ], desc),
    mediaType: "movie",
    peoples: peoples.length ? peoples : undefined,
    genreItems: genreItems.length ? genreItems : undefined,
    genreTitle: genreItems.length ? genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: relatedItems.length ? relatedItems : undefined,
    releaseDate: mergedExtra.releaseDate,
    rating: mergedExtra.rating,
    duration: duration,
    durationText: fmtDuration(duration) || meta.durationText || undefined,
    videoUrl: main.url, playerType: "app",
    customHeaders: { Referer: main.referer || link, "User-Agent": HEADERS["User-Agent"] },
    headers: { Referer: main.referer || link, "User-Agent": HEADERS["User-Agent"] },
    // Same-tier HLS/MP4 sources as episodes (season per tier,
    // episode per source): Rex excludes the source module from
    // playback-resource aggregation, own source shows as one 其他
    // card there, so episodes are the switchable surface.
    episodeItems: (function () {
      var tierIdx = {}, epCount = {};
      return streams.map(function (s) {
        var tier = streamTier(s);
        if (!(tier in tierIdx)) tierIdx[tier] = Object.keys(tierIdx).length;
        epCount[tier] = (epCount[tier] || 0) + 1;
        var multi = streams.filter(function (x) { return streamTier(x) === tier; }).length > 1;
        var tag = s.hls ? "HLS" : "MP4";
        return {
        id: id + "-1-" + tier + (multi ? "-" + epCount[tier] : ""), type: "url", link: link,
        title: "正片 " + tier + (multi ? " · " + tag : ""),
        season: tierIdx[tier] + 1, episode: epCount[tier], videoUrl: s.url, playerType: "app",
        posterPath: cover, coverUrl: cover,
        backdropPath: cover || undefined,
        backdropPaths: cover ? [cover] : undefined,
        customHeaders: { Referer: s.referer || link, "User-Agent": HEADERS["User-Agent"] },
        headers: { Referer: s.referer || link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
}

async function loadDetail(link) { return buildDetail(String(link || "")); }

// Playback resources: one entry per quality tier, Rex groups/filters by
// description; name carries the full brief. Own guard: only this site's
// detail links, or stream URLs this module itself cached, are answered --
// a foreign detail page (another module's site, or the raw upstream URL)
// returns [] so aggregated resources never cross-answer.
async function loadResource(params) {
  var link = String((params && params.link) || "");
  var entry = cachedEntry(link);
  var isOwn = HOST_RE.test(link);
  if (!isOwn && !entry) return [];
  var streams = entry ? entry.streams : null;
  var briefName = sanitizeBrief(entry ? entry.briefName : "");
  // Cached streams without a briefName are answered as-is (hint
  // fallback below): rebuilding the whole detail (upstream resolve
  // + related search) just for the synopsis blocked 起播.
  if (isOwn && !streams) {
    try {
      var detail = await buildDetail(link);
      var fresh = cachedEntry(link);
      if (fresh) { streams = fresh.streams; briefName = sanitizeBrief(fresh.briefName); }
      if (!briefName && detail) briefName = sanitizeBrief(SITE_TITLE + "\n标题：" + detail.title);
    } catch (e) {}
  }
  if (!streams) streams = [];
  if (!briefName) {
    var hint = cleanText((params && (params.seriesName || params.episodeName)) || "");
    if (hint && !/^https?:\/\//i.test(hint) && !/^正片/.test(hint) && sanitizeBrief(hint))
      briefName = sanitizeBrief(SITE_TITLE + "\n标题：" + hint);
  }
  return streams.map(function (s) {
    return { name: (briefName || SITE_TITLE) + " · " + (s.hls ? "HLS" : "MP4"), url: s.url,
      description: streamTier(s), playerType: "app",
      customHeaders: { Referer: s.referer || link, "User-Agent": HEADERS["User-Agent"] },
      headers: { Referer: s.referer || link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
