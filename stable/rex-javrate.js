// Rex module: JavRate (www.javrate.com) - public pages only.
// Structure verified in browser 2026-12-25:
//  cards: /movie/detail/<UUID>.html, cover picture.avking.xyz/..._thumbnail.webp, alt=code, title in h3/h5
//  search: /search/<keyword-lowercase>
//  detail: player is an iframe embed; streams live inside the iframe page.
var WidgetMetadata = {
  id: "com.mia.javrate",
  title: "JavRate",
  version: "1.4.45",
  detailCacheDuration: 30,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "JavRate 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.javrate.com",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-b4", title: "无码A片", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "demosaic-b4", title: "无码破解", functionName: "load_demosaic", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "home-b4", title: "首页", functionName: "load_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "最新A片", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "best-b4", title: "热门A片", functionName: "load_best", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored-b4", title: "日本A片", functionName: "load_censored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-b4", title: "国产AV", functionName: "load_chinese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "subtitle-b4", title: "中文字幕", functionName: "load_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "actors-b4", title: "AV女优", functionName: "load_actors", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "issuers-b4", title: "A片厂商", functionName: "load_issuers", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "keywords-b4", title: "全部标签", functionName: "load_keywords", type: "video", cacheDuration: 300, params: [] },
    { id: "moviesets-b4", title: "全部专辑", functionName: "load_moviesets", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] },
    { id: "loadSubtitle", title: "字幕", functionName: "loadSubtitle", type: "subtitle", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

function headers(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh-Hans;q=0.9",
    "Referer": referer || "https://www.javrate.com/"
  };
}

function base(params) {
  return ((params && params.baseUrl) || "https://www.javrate.com").replace(/\/$/, "");
}

var CF_MSG = "站点触发 Cloudflare 验证：请先在 Rex 内置浏览器打开 javrate.com 过一次验证";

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
// forever; 8s is generous for a page fetch, then move on.
function httpGetTimeout(url, headers, ms) {
  return raceTimeout(Widget.http.get(url, { headers: headers }), ms || 8000);
}

async function fetchHtml(url, referer) {
  let r;
  try {
    r = await Widget.http.get(url, { headers: headers(referer) });
  } catch (e) {
    if (/403|429/.test(String(e && e.message))) throw new Error(CF_MSG);
    throw e;
  }
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/Just a moment|challenges\.cloudflare\.com|cf-challenge|Attention Required/i.test(html)) {
    throw new Error(CF_MSG);
  }
  return html;
}

function absUrl(href, b) {
  if (!href) return "";
  href = href.trim().replace(/&amp;/g, "&");
  if (/^https?:\/\//i.test(href)) return href;
  if (href.indexOf("//") === 0) return "https:" + href;
  if (href.charAt(0) === "/") return b + href;
  return b + "/" + href;
}

var DETAIL_RE = /\/movie\/detail\/([0-9a-fA-F-]{36})\.html/;
var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Also covers the front-tag category ids /menu/uncensored, /menu/censored,
// /movie/subtitle (plus sibling list pages), so genreId clicks resolve.
var INDEX_PATH_RE = /^\/(actor\/(detail|movie)\/[0-9a-f-]{36}\.html|issuer\/[^/?#]+|keywords\/movie\/[^/?#]+|moviesets\/[^/?#]+|menu\/(uncensored|censored|chinese)|movie\/(subtitle|demosaic|new)|search\/[^/?#]+)$/i;

function stripPrefix(path) {
  return path.replace(/^\/[a-z0-9]{6}(?=\/(actor|issuer|keywords|moviesets|movie|menu|search)\/)/, "");
}
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

// Rex genre/peoples click: the detail page uses genreItems/peoples id to open
// a list, and the list entry receives genreId/peopleId params (Forward/Rex
// model) -- it does NOT call loadDetail(link). Entries that ignore those
// params return their own list (homepage), which is why every genre/actress
// page showed identical content. Our ids are site paths; also accept legacy
// forms: "keywords:名称", bare actress UUID, bare name, full URL, "idx:<path>".
function resolveIndexPath(value, kind) {
  if (value == null) return "";
  let v = decodeEntities(String(value).trim());
  if (!v) return "";
  if (v.indexOf("idx:") === 0) v = v.slice(4);
  v = v.replace(/^https?:\/\/[^/]+/i, "");
  if (v.charAt(0) === "/") {
    v = stripPrefix(v.split(/[?#]/)[0]);
    return INDEX_PATH_RE.test(v) ? v : "";
  }
  let m = v.match(/^(?:keywords|genre|tag)[:/](.+)$/i);
  if (m) return "/keywords/movie/" + safeDecode(m[1]);
  m = v.match(/^(?:actor|people|person|actress)[:/](.+)$/i);
  if (m) {
    const id = safeDecode(m[1]).replace(/\.html$/, "");
    return UUID_RE.test(id) ? "/actor/detail/" + id + ".html"
      : "/search/" + encodeURIComponent(id);
  }
  m = v.match(/^(issuer|moviesets)[:/](.+)$/i);
  if (m) return "/" + m[1].toLowerCase() + "/" + safeDecode(m[2]);
  if (UUID_RE.test(v)) return "/actor/detail/" + v + ".html";
  if (kind === "people") return "/search/" + encodeURIComponent(v);
  if (kind === "genre") return "/keywords/movie/" + v;
  return "";
}
function filterPath(params) {
  if (!params) return "";
  const pick = function (v) {
    if (v && typeof v === "object") return v.id || v.title || "";
    return v || "";
  };
  const g = pick(params.genreId || params.genre_id || params.genre);
  if (g) return resolveIndexPath(g, "genre");
  const p = pick(params.peopleId || params.people_id || params.people ||
    params.personId || params.actorId);
  if (p) return resolveIndexPath(p, "people");
  return "";
}
// Actress profile page /actor/detail/<uuid>.html only ever shows the first
// 20 films and ignores ?page= (verified via Loon 2026-12-25: 河北彩花
// profile = 20 cards, ?page=2/3 byte-identical). The full filmography is
// the "收錄:N部" link on that page: /actor/movie/<other-id>.html, 20/page,
// ?page=N works (45 total = 20/20/5), page beyond last clamps to last page.
function actorMoviePath(html) {
  const m = String(html || "").match(/href="([^"]*\/actor\/movie\/[0-9a-f-]{36}\.html)"/i);
  if (!m) return "";
  return stripPrefix(m[1].replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0]);
}
async function resolveActorListPath(b, path) {
  const m = path.match(/^\/actor\/detail\/([0-9a-f-]{36})\.html$/i);
  if (!m) return path;
  const key = "javrate:actorMovie:" + m[1];
  try {
    const cached = Widget.storage.get(key);
    if (cached) return cached;
  } catch (e) {}
  const moviePath = actorMoviePath(await fetchHtml(b + path, b + "/"));
  if (moviePath) {
    try { Widget.storage.set(key, moviePath); } catch (e) {}
    return moviePath;
  }
  return path;
}
async function loadFilterList(params, path) {
  const b = base(params);
  const page = Number(params.page) || 1;
  path = await resolveActorListPath(b, path);
  const enc = encodeURI(decodeURI(path));
  return fetchListPages(function (pg) {
    return b + enc + (pg > 1 ? "?page=" + pg : "");
  }, page, b, {});
}

// Cards only: /movie/detail/<UUID>.html anchors with cover image.
function parseList(html, b) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("a[href*='/movie/detail/']").each(function () {
    const a = $(this);
    const href = a.attr("href") || "";
    const m = href.match(DETAIL_RE);
    if (!m || seen[m[1]]) return;
    const img = a.find("img").first();
    let cover = img.attr("data-src") || img.attr("data-original") || img.attr("src") || "";
    const code = (img.attr("alt") || "").trim();
    // Title may be in the same card container (h3/h5 below cover) or in the anchor.
    let title = "";
    const card = a.closest("div,li,article");
    if (card && card.length) {
      title = card.find("h3,h5,h4").first().text().trim().replace(/\s+/g, " ");
    }
    if (!title) title = a.find("h3,h5,h4").first().text().trim().replace(/\s+/g, " ");
    if (!title) title = (a.attr("title") || a.text() || "").trim().replace(/\s+/g, " ");
    if (!cover && !title) return;
    seen[m[1]] = 1;
    cover = absUrl(cover, b);
    const link = absUrl(href, b);
    const item = {
      id: m[1], type: "url", link: link,
      title: title || code || m[1],
      posterPath: cover, coverUrl: cover, mediaType: "movie",
      customHeaders: { Referer: b + "/", "User-Agent": UA }
    };
    // Card badge top-right (無碼·中字 / 有碼): read card text only when the
    // card holds a single film, so a grid container cannot false-positive.
    let badgeText = item.title;
    if (card && card.length && card.find("a[href*='/movie/detail/']").length <= 2) {
      badgeText += " " + card.text().replace(/\s+/g, " ");
    }
    const unc = /無碼|无码/.test(badgeText), sub = /中文字幕|中字/.test(badgeText);
    if (unc || sub) {
      item.genreTitle = unc && sub ? "无码·中字" : unc ? "无码" : "中文字幕";
      item.genreItems = [{ id: unc ? "/menu/uncensored" : "/movie/subtitle",
        title: unc ? "无码" : "中文字幕" }];
    }
    items.push(item);
  });
  return items;
}


// Keep every version in lists (Mia chooses): same-番号 censored /
// uncensored / subtitle entries all stay, title labeled by version
// (card badge 無碼·中字 / 有碼 read in parseList).
function labelVersions(items) {
  const list = items || [];
  const codeOf = function (it) {
    const cm = String(it.title || "").match(/\b([A-Za-z]{2,10})-(\d{2,6})\b/);
    return cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "";
  };
  const counts = {};
  list.forEach(function (it) { const k = codeOf(it); if (k) counts[k] = (counts[k] || 0) + 1; });
  list.forEach(function (it) {
    const t = String(it.genreTitle || "") + " " + String(it.title || "");
    const unc = /无码|無碼/.test(t), sub = /中文字幕|中字/.test(t);
    let label = "";
    if (unc && sub) label = "无码中字版";
    else if (unc) label = "无码版";
    else if (sub) label = "中文字幕版";
    else if (codeOf(it) && counts[codeOf(it)] > 1) label = "有码版";
    if (!label || (it.title || "").indexOf(label) >= 0) return;
    it.title = /^[A-Za-z]{2,10}-\d{2,6}\b/.test(it.title || "")
      ? it.title.replace(/^([A-Za-z]{2,10}-\d{2,6})\b/, "$1 " + label)
      : (it.title || "") + " " + label;
  });

  // Mia 2026-12-28: uncensored first in every list (versions all kept,
  // labeled; stable within each rank so site order is otherwise kept).
  const rankOf = function (it) {
    const t = String(it.genreTitle || "") + " " + String(it.title || "") + " " + String(it.id || "");
    if (/无码中字|無碼.*中字|無碼·中字/.test(t)) return 1;
    if (/无码|無碼|無修正|uncensored|decensored/i.test(t)) return 0;
    if (/中文字幕|chinese-subtitle/i.test(t)) return 2;
    if (/英文字幕|english-subtitle/i.test(t)) return 3;
    return 4;
  };
  return list.map(function (it, i) { return [rankOf(it), i, it]; })
    .sort(function (a, b) { return (a[0] - b[0]) || (a[1] - b[1]); })
    .map(function (x) { return x[2]; });
}


// ~50 items per Rex page (2026-12-29): site video lists hold 20 per
// page (verified via Loon, see search), so each Rex page merges
// LIST_PAGES=3 site pages fetched in parallel (~60; Rex page N ->
// site pages 3N-2..3N, no overlap when paging), deduped by id/link,
// never truncated. Home/best and index lists have no verified page
// size (locally Cloudflare-blocked), so they probe site page 1 and
// size a fixed stride from it (round(50/count), capped at 5; a page
// already >=50 keeps stride 1). Beyond-last site pages clamp to the
// last page (title 第N頁/第N页) and search pages clamp too, so a
// clamped page reads as empty instead of repeating items. Later
// pages failing/empty degrade to what loaded; the first page of a
// batch failing, or Rex page 1 parsing empty, throws explicitly.
// Rex page >1 with an empty/404 first site page is end-of-list ([]).
var LIST_PAGES = 1;
async function fetchSiteListPage(url, pg, b, parseFn, searchTotal) {
  const html = await fetchHtml(url, b + "/");
  if (pg > 1) {
    const pm = html.match(/第(\d+)[頁页]/);
    if (pm && Number(pm[1]) < pg) return [];
    if (searchTotal) {
      const tm = html.match(/找到\s*-\s*(\d+)\s*部/);
      if (tm && pg > Math.ceil(Number(tm[1]) / 20)) return [];
    }
  }
  return parseFn(html);
}
// Entry deadline 12s (2026-12-29 night, minimal protection for a
// working site): fetchHtml here is a bare http.get with no timeout,
// so one hung merged page held Promise.all (and the whole entry)
// until Rex's unpublished function limit killed it. Parallel merge
// order/count is unchanged; each page only waits the remaining
// budget, extras degrade to fewer items, first page timeout errors.
function raceDeadline(promise, ms, fallback) {
  return Promise.race([
    Promise.resolve(promise).catch(function () { return fallback; }),
    new Promise(function (resolve) {
      rexSetTimeout(function () { resolve(fallback); }, Math.max(0, ms));
    })]);
}
var lastListStride = 0;
async function fetchListPages(urlForPage, page, b, opts) {
  opts = opts || {};
  page = Math.max(1, Math.floor(Number(page)) || 1);
  const parseFn = opts.parseFn || function (html) { return parseList(html, b); };
  const finish = opts.finishFn || labelVersions;
  let stride = 1; // single site page (2026-12-30 speed)
  let probe = null;
  const deadline = opts.deadline || Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  if (opts.adaptive && page <= 1) { // page>1: no probe fetch, single page
    // Page 1 probe is the first page itself (full budget, extras
    // extras); page >1 probe only sizes stride, cap 3s, failure
    // reuses the cached stride instead of erroring the entry.
    probe = await raceDeadline(
      fetchSiteListPage(urlForPage(1), 1, b, parseFn, opts.searchTotal),
      page <= 1 ? Math.max(1000, remainMs()) : 3000,
      null);
    if (!probe || !probe.length) {
      if (page > 1 && !probe) { stride = 1; }
      else if (page > 1) return [];
      else throw new Error("列表第一页没有解析到影片：" + urlForPage(1));
    } else {
      stride = 1;
      lastListStride = stride;
    }
  }
  const first = (page - 1) * stride + 1;
  const sitePages = [];
  for (let i = 0; i < stride; i++) sitePages.push(first + i);
  let firstErr = null;
  const results = await Promise.all(sitePages.map(function (pg) {
    if (probe && pg === 1) return probe;
    return raceDeadline((async function () {
      try { return await fetchSiteListPage(urlForPage(pg), pg, b, parseFn, opts.searchTotal); }
      catch (e) { if (pg === first) firstErr = e; return null; }
    })(), remainMs(), null);
  }));
  if (!results[0] && !firstErr) firstErr = new Error("列表请求超时");
  if (firstErr) {
    if (page > 1 && /404/.test(String(firstErr && firstErr.message))) return [];
    throw firstErr;
  }
  if (!results[0] || !results[0].length) {
    if (page > 1) return [];
    throw new Error("列表第一页没有解析到影片：" + urlForPage(1));
  }
  const seen = {}, items = [];
  results.forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = String(it.id || it.link || "").toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return finish(items);
}

async function loadCatalog(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const b = base(params);
  const page = Number(params.page) || 1;
  const path = params.path || "/";
  // Home/best page size unverified (aggregate/ranking): adaptive
  // stride. Menu/movie lists are 20/page: fixed LIST_PAGES merge.
  const deadline = Date.now() + 12000;
  const opts = (path === "/" || path === "/best")
    ? { adaptive: true, deadline: deadline } : { deadline: deadline };
  let primaryErr = null;
  try {
    const items = await fetchListPages(function (pg) {
      return b + path + (pg > 1 ? "?page=" + pg : "");
    }, page, b, opts);
    if (items.length || page <= 1) return items;
  } catch (e) {
    // Only a 404/empty primary earns the /page/N fallback; a
    // Cloudflare failure would just repeat on the fallback and
    // burst more requests at the challenge.
    if (!/404|没有解析到/.test(String(e && e.message))) throw e;
    primaryErr = e;
  }
  try {
    return await fetchListPages(function (pg) {
      return b + path + (pg > 1 ? "/page/" + pg : "");
    }, page, b, opts);
  } catch (e) {
    if (primaryErr) throw primaryErr;
    return [];
  }
}

async function load_home(params) { return loadCatalog(Object.assign({}, params, { path: "/" })); }
async function load_new(params) { return loadCatalog(Object.assign({}, params, { path: "/movie/new" })); }
async function load_best(params) { return loadCatalog(Object.assign({}, params, { path: "/best" })); }
async function load_uncensored(params) { return loadCatalog(Object.assign({}, params, { path: "/menu/uncensored" })); }
async function load_censored(params) { return loadCatalog(Object.assign({}, params, { path: "/menu/censored" })); }
async function load_demosaic(params) { return loadCatalog(Object.assign({}, params, { path: "/movie/demosaic" })); }
async function load_chinese(params) { return loadCatalog(Object.assign({}, params, { path: "/menu/chinese" })); }
async function load_subtitle(params) { return loadCatalog(Object.assign({}, params, { path: "/movie/subtitle" })); }


// Index pages (actors/issuers/keywords/moviesets): entries link to a list
// page; loadDetail turns that list page into childItems (Rex second level).
function parseIndex(html, b, re) {
  const $ = Widget.html.load(html);
  const items = []; const seen = {};
  $("a[href]").each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const path = href.replace(/^https?:\/\/[^/]+/, "").replace(/^\/[a-z0-9]{6}(?=\/(actor|issuer|keywords|moviesets)\/)/, "");
    const m = path.match(re);
    if (!m || seen[path]) return;
    seen[path] = 1;
    let name = (a.attr("data-actress-name") || a.attr("title") || a.text()).trim().replace(/\s+/g, " ");
    name = decodeEntities(name);
    let sub = "";
    const sm = name.match(/^(.*?)\s*(?:收錄出品A片|收錄)[:：]\s*(\d+.*)$/);
    if (sm) { name = sm[1]; sub = sm[2]; }
    if (!name || name.length > 30) {
      try { name = decodeURIComponent(path.split("/").pop().replace(/\.html$/, "")); } catch (e) { name = path; }
    }
    const img = a.find("img").first();
    const cover = absUrl(img.attr("data-src") || img.attr("src") || "", b);
    items.push({ id: "idx:" + path, type: "url", link: b + encodeURI(path), title: name,
      subtitle: sub || undefined,
      posterPath: cover || undefined, coverUrl: cover || undefined, mediaType: "movie",
      customHeaders: { Referer: b + "/", "User-Agent": UA } });
  });
  return items;
}
function indexOpts(b, re) {
  return { adaptive: true,
    parseFn: function (html) { return parseIndex(html, b, re); },
    finishFn: function (items) { return items; } };
}
async function load_actors(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const b = base(params); const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return b + (pg > 1 ? "/actor/list/1-0-" + pg + ".html" : "/actor/list");
  }, page, b, indexOpts(b, /^\/actor\/detail\/[0-9a-f-]{36}\.html$/i));
}
async function load_issuers(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const b = base(params); const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return b + "/issuer" + (pg > 1 ? "?page=" + pg : "");
  }, page, b, indexOpts(b, /^\/issuer\/[^/?#]+$/));
}
async function load_keywords(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const b = base(params);
  // All tags on one page (no page param): single fetch, no truncation.
  const kwHtml = await raceDeadline(fetchHtml(b + "/keywords/movie", b + "/"),
    9000, "");
  const items = parseIndex(kwHtml, b,
    /^\/keywords\/movie\/[^/?#]+$/);
  if (!items.length) throw new Error("列表第一页没有解析到影片：" + b + "/keywords/movie");
  return items;
}
async function load_moviesets(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const b = base(params); const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return b + "/moviesets" + (pg > 1 ? "?page=" + pg : "");
  }, page, b, indexOpts(b, /^\/moviesets\/[^/?#]+$/));
}


// 河北彩花入口: fixed search keyword; genre/people taps still take
// precedence because search() checks filter params first.
async function load_kawakita_saika(params) {
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}

async function search(params) {
  const fp = filterPath(params);
  if (fp) return loadFilterList(params, fp);
  const kw = String((params && (params.keyword || params.query)) || "").trim().toLowerCase();
  if (!kw) return [];
  const b = base(params);
  const page = Number(params.page) || 1;
  // Verified 2026-12-25 via Loon: pagination is ?page=N (20/page); /page/N
  // is 404, and page beyond the last clamps to the last page, so use the
  // total in the title ("<kw>找到 - 46部A片") to signal end-of-list
  // (fetchSiteListPage searchTotal check, per merged site page).
  return fetchListPages(function (pg) {
    return b + "/search/" + encodeURIComponent(kw) + (pg > 1 ? "?page=" + pg : "");
  }, page, b, { searchTotal: true });
}

function unpackPacked(html) {
  const out = [];
  const re = /\}\('((?:\\.|[^'\\])*)',(\d+),(\d+),'((?:\\.|[^'\\])*)'\.split\('\|'\)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    let p = m[1]; const a = Number(m[2]); let c = Number(m[3]);
    const k = m[4].split("|");
    const d = {};
    while (c--) { const key = c.toString(a); d[key] = k[c] || key; }
    out.push(p.replace(/\b\w+\b/g, function (w) { return d[w] || w; }));
  }
  return out.join("\n");
}

function unescapeText(s) {
  return s.replace(/\\\//g, "/")
          .replace(/\\u002[fF]/g, "/")
          .replace(/\\u003[aA]/g, ":")
          .replace(/\\u0026/g, "&")
          .replace(/&amp;/g, "&");
}

function extractStreams(html) {
  const text = unescapeText(html + "\n" + unpackPacked(html));
  const urls = [];
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const u = m[0].replace(/\\+$/, "").replace(/[),.;]+$/, "");
    if (/preview|trailer|thumb|poster/i.test(u)) continue;
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  // m3u8 first; within same type, higher resolution first
  urls.sort(function (x, y) {
    const xm = /\.m3u8/i.test(x) ? 1 : 0, ym = /\.m3u8/i.test(y) ? 1 : 0;
    if (xm !== ym) return ym - xm;
    return qualityNum(y) - qualityNum(x);
  });
  return urls;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

function qualityLabel(u, i) {
  const q = qualityNum(u);
  if (q) return q + "p";
  if (/playlist\.m3u8/i.test(u)) return "自动画质";
  return "画质 " + (i + 1);
}

// Collect player/embed iframe URLs from detail page markup and scripts.
function collectEmbedUrls(html, b) {
  const $ = Widget.html.load(html);
  const urls = [];
  const push = function (u) {
    if (!u) return;
    u = absUrl(unescapeText(u), b);
    if (/^https?:\/\//i.test(u) && urls.indexOf(u) < 0) urls.push(u);
  };
  $("iframe").each(function () {
    const f = $(this);
    push(f.attr("src")); push(f.attr("data-src")); push(f.attr("data-url")); push(f.attr("data-lazy-src"));
  });
  const text = unescapeText(html);
  const re = /https?:\/\/[^\s'"<>\\]+(?:player|embed)[^\s'"<>\\]*/gi;
  let m;
  while ((m = re.exec(text)) !== null) push(m[0].replace(/[),.;]+$/, ""));
  const re2 = /["'](\/[^"']*(?:player|embed)[^"']*)["']/gi;
  while ((m = re2.exec(text)) !== null) push(m[1]);
  return urls.slice(0, 6);
}

// Chinese subtitles are an external WebVTT track in the player page
// (verified via Loon 2026-12-25, MIRD-277): <track kind="subtitles"
// label="繁體中文" srclang="zh-hant" src="https://subtitle.avking.xyz/
// <番号>/<hash>.vtt" default>. Master playlist has no EXT-X-MEDIA.
function extractSubtitles(html) {
  const text = unescapeText(html || "");
  const out = []; const seen = {};
  const tagRe = /<track\b[^>]*>/gi; let m;
  while ((m = tagRe.exec(text)) !== null) {
    const tag = m[0];
    const src = (tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (!src || seen[src]) continue;
    seen[src] = 1;
    out.push({
      url: src,
      title: decodeEntities((tag.match(/\blabel\s*=\s*["']([^"']*)["']/i) || [])[1] || "中文字幕"),
      lang: (tag.match(/\bsrclang\s*=\s*["']([^"']*)["']/i) || [])[1] || "zh-hant",
      isDefault: /\bdefault\b/i.test(tag)
    });
  }
  if (!out.length) {
    const vttRe = /https?:\/\/[^\s'"<>\\]+\.vtt[^\s'"<>\\]*/gi;
    while ((m = vttRe.exec(text)) !== null) {
      if (seen[m[0]]) continue;
      seen[m[0]] = 1;
      out.push({ url: m[0], title: "中文字幕", lang: "zh-hant", isDefault: out.length === 0 });
    }
  }
  return out;
}

function cacheStreams(link, streams, referer, subtitles) {
  try { Widget.storage.set("javrate:streams:" + link, JSON.stringify({ t: Date.now(), streams: streams, referer: referer || link, subtitles: subtitles || [] })); } catch (e) {}
}
function cachedStreams(link) {
  try {
    const raw = Widget.storage.get("javrate:streams:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 10000) return o;
  } catch (e) {}
  return null;
}

// Returns { streams, referer }: referer is the page the stream was found on
// (player iframe page when embedded), which the CDN usually checks.
async function getStreams(link, html) {
  const cached = cachedStreams(link);
  if (cached) return cached;
  const b = link.replace(/^(https?:\/\/[^/]+).*$/, "$1");
  if (!html) html = await fetchHtml(link, b + "/");
  // Detail page carries an unsigned mediasource playlist (403); the signed
  // stream (token/expires, ~30s TTL) lives in the player iframe. Embeds first.
  let streams = [];
  let subtitles = extractSubtitles(html);
  let referer = link;
  const embeds = collectEmbedUrls(html, b);
  for (const u of embeds) {
    try {
      const embedHtml = await withTimeout(fetchHtml(u, link), 8000, "");
      const found = extractStreams(embedHtml);
      for (const s of found) if (streams.indexOf(s) < 0) streams.push(s);
      if (!subtitles.length) subtitles = extractSubtitles(embedHtml);
      if (streams.length) { referer = u; break; }
    } catch (e) { /* try next embed */ }
  }
  if (!streams.length) {
    streams = extractStreams(html).filter(function (u) {
      return !/mediasource\.avking\.xyz/i.test(u) || /[?&]token=/i.test(u);
    });
  }
  // Player page also embeds unsigned copies of the same playlist (403);
  // keeping them made expandStreams emit a bogus 自动画质/其他 resource.
  const signed = streams.filter(function (u) { return /[?&]token=/i.test(u); });
  if (signed.length) streams = signed;
  if (streams.length) cacheStreams(link, streams, referer, subtitles);
  return { streams: streams, referer: referer, subtitles: subtitles };
}

function streamHeaders(referer) {
  const origin = (referer || "").replace(/^(https?:\/\/[^/]+).*$/, "$1");
  return { Referer: referer, Origin: origin, "User-Agent": UA };
}

// Expand an HLS master playlist into per-resolution variants.
// JavRate playlist.m3u8 carries no resolution in its URL; variants live inside.
function parseMasterPlaylist(text, playlistUrl) {
  if (!text || text.indexOf("#EXT-X-STREAM-INF") < 0) return [];
  const dir = playlistUrl.replace(/[^/]*$/, "");
  const origin = playlistUrl.replace(/^(https?:\/\/[^/]+).*$/, "$1");
  const lines = text.split(/\r?\n/);
  const variants = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    const res = line.match(/RESOLUTION=(\d+)x(\d+)/i);
    const bw = line.match(/BANDWIDTH=(\d+)/i);
    let uri = "";
    for (let j = i + 1; j < lines.length; j++) {
      const t = lines[j].trim();
      if (!t) continue;
      if (t.charAt(0) !== "#") uri = t;
      break;
    }
    if (!uri) continue;
    let url;
    if (/^https?:\/\//i.test(uri)) url = uri;
    else if (uri.indexOf("//") === 0) url = "https:" + uri;
    else if (uri.charAt(0) === "/") url = origin + uri;
    else url = dir + uri;
    const mq = playlistUrl.split("?")[1];
    if (mq && url.indexOf("?") < 0) url += "?" + mq;
    const height = res ? Number(res[2]) : qualityNum(url);
    variants.push({ url: url, height: height, bandwidth: bw ? Number(bw[1]) : 0 });
  }
  variants.sort(function (x, y) { return (y.height - x.height) || (y.bandwidth - x.bandwidth); });
  const seen = {};
  return variants.filter(function (v) {
    const k = v.height || v.url;
    if (seen[k]) return false;
    seen[k] = 1;
    return true;
  });
}

// Verified via Loon 2026-12-25 (SNOS-535): master playlist.m3u8 variants are
// exactly 720p/video.m3u8 and 1080p/video.m3u8; constructed signed children
// both return 200 (480p 404). Construct directly instead of depending on
// fetching the master -- a failed/expired master fetch used to degrade the
// resource to a single 自动画质/其他 entry.
function constructedVariants(u) {
  let m = u.match(/^(.*\/)playlist\.m3u8(\?.*)?$/i);
  if (m) return [1080, 720].map(function (h) {
    return { url: m[1] + h + "p/video.m3u8" + (m[2] || ""), height: h };
  });
  m = u.match(/^(.*\/)(?:720|1080)p\/video\.m3u8(\?.*)?$/i);
  if (m) return [1080, 720].map(function (h) {
    return { url: m[1] + h + "p/video.m3u8" + (m[2] || ""), height: h };
  });
  return [];
}

async function expandStreams(streams, referer) {
  // Actual variants only: fetch the signed master playlist.m3u8 and parse
  // its EXT-X-STREAM-INF entries (verified SNOS-535/NPJS-296 via Loon
  // 2026-12-25: exactly 720p + 1080p; 240/360/480/1440 constructed = 404).
  // Constructed 1080/720 is only a fallback when the master fetch fails.
  const master = streams.find(function (u) { return /playlist\.m3u8/i.test(u); }) ||
    streams.map(function (u) { return u.replace(/\/(?:720|1080)p\/video\.m3u8/i, "/playlist.m3u8"); })
      .find(function (u) { return /playlist\.m3u8/i.test(u); });
  if (master) {
    try {
      // Probe capped at 4s: a hung master must not eat the ~30s
      // signature life; constructed 1080/720 below is the fallback.
      const r = await withTimeout(
        Widget.http.get(master, { headers: streamHeaders(referer) }), 4000, null);
      if (r) {
        const variants = parseMasterPlaylist(
          typeof r.data === "string" ? r.data : String(r.data || ""), master);
        if (variants.length) return variants;
      }
    } catch (e) { /* fall through to constructed */ }
  }
  const out = [];
  for (const u of streams) {
    const cons = constructedVariants(u);
    if (cons.length) { for (const v of cons) out.push(v); continue; }
    const q = qualityNum(u);
    if (q || !/\.m3u8(\?|$)/i.test(u)) out.push({ url: u, height: q });
  }
  out.sort(function (x, y) { return y.height - x.height; });
  const seenH = {};
  const deduped = out.filter(function (v) {
    if (!v.height) return false;
    if (seenH[v.height]) return false;
    seenH[v.height] = 1; return true;
  });
  return deduped.length ? deduped : out.slice(0, 1);
}

function cacheVariants(link, variants, referer, briefName) {
  try { Widget.storage.set("javrate:variants:" + link,
    JSON.stringify({ t: Date.now(), variants: variants, referer: referer || link, briefName: briefName || "" })); } catch (e) {}
}
function cachedVariants(link) {
  try {
    const raw = Widget.storage.get("javrate:variants:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    // Signature TTL ~30s; serve from cache only while safely fresh so
    // loadResource answers instantly (like MissAV's cache hit) instead of
    // refetching detail+player under Rex's resource aggregation.
    if (o && o.variants && o.variants.length && Date.now() - o.t < 10000) return o;
  } catch (e) {}
  return null;
}


// Full synopsis for resource name (description stays quality group key).
// Own/cross/CDN branches all use it; previously own/CDN showed bare
// "JavRate" and cross only maker/date/actress.
// Rex also parses quality tokens out of the resource NAME: a "4K" tag
// inside the synopsis made every tier classify as 4K, swallowing the
// 720P-and-below groups in the player filter (same fix as MissAV).
// Strip quality tokens so description stays the only group key.
function sanitizeBrief(s) {
  return String(s || "")
    .replace(/\b(8K|4K|UHD|2160P|1440P|1080P|720P|480P|360P|240P)\b/gi, "")
    .replace(/：[、,，]\s*/g, "：")
    .replace(/[、,，]\s*(?=[、,，\n]|$)/g, "")
    .replace(/([、,，])\s*\1+/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/：\s*\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
}
function briefFromHtml(html, codeHint, label) {
  try {
    const $d = Widget.html.load(html); const ld = parseJsonLd(html);
    const title = ($d("h1").first().text() || ld.name || $d("meta[property='og:title']").attr("content") || "").trim().replace(/\s+/g, " ");
    let code = (ld.identifier && ld.identifier.value) || codeHint || "";
    if (!code) { const cm = title.match(/([A-Za-z]{2,10})-(\d{2,6})/); if (cm) code = (cm[1]+"-"+cm[2]).toUpperCase(); }
    code = String(code).toUpperCase();
    const plain = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const grab = function(re){ const m=plain.match(re); return m?decodeEntities(m[1]).trim():""; };
    const lines = [];
    if (code) lines.push("番号：" + code + (label ? "（" + label + "）" : ""));
    if (title) lines.push("标题：" + title);
    const mk = grab(/(?:出品廠商|出品厂商|廠商|厂商)[:：]\s*([^\s]{1,30})/); if (mk) lines.push("厂商：" + mk);
    const dr = grab(/(?:導演|导演)[:：]\s*([^\s]{1,30})/); if (dr) lines.push("导演：" + dr);
    const actors = [];
    $d("a.actress-swiper-link[href*='/actor/detail/']").each(function(){ const a=$d(this); const n=decodeEntities((a.attr("data-actress-name")||a.attr("title")||a.find("img").first().attr("alt")||a.text()).trim()); if(n&&n.length<=30&&actors.indexOf(n)<0) actors.push(n); });
    if (!actors.length && Array.isArray(ld.actor)) ld.actor.forEach(function(a){ if(a&&a.name&&actors.indexOf(a.name)<0) actors.push(a.name); });
    if (actors.length) lines.push("女优：" + actors.join("、"));
    const dm = plain.match(/(?:發片日期|发片日期|發行日期|发行日期)[:：]\s*(\d{4}[-年/]\d{1,2}[-月/]\d{1,2})/);
    const dt = dm ? dm[1] : String(ld.uploadDate || "").slice(0, 10);
    if (dt) lines.push((dm ? "发片日期：" : "上架日期：") + dt);
    const dur = isoDurationSec(ld.duration); if (dur) lines.push("时长：" + fmtDuration(dur));
    const typeName = decodeEntities(($d("a.movie-type-link").first().text() || "").trim());
    if (typeName) lines.push("类型：" + typeName);
    if (ld.subtitleLanguage) lines.push("字幕：" + ld.subtitleLanguage);
    const rm = html.match(/movie-score-badge[^>]*aria-label="[^"]*?([0-9]+(?:\.[0-9]+)?)"/);
    if (rm) lines.push("评分：" + rm[1]);
    const tags = [];
    const tagLinks = $d("a.keyword-tag-link[href*='/keywords/movie/']");
    (tagLinks.length ? tagLinks : $d("a[href*='/keywords/movie/']")).each(function(){ const m=($d(this).attr("href")||"").match(/\/keywords\/movie\/([^/?#]+)/); if(!m) return; let n=decodeEntities(m[1]); try{n=decodeURIComponent(n);}catch(e){} n=n.trim(); if(n&&n.length<=30&&tags.indexOf(n)<0) tags.push(n); });
    if (tags.length) lines.push("标签：" + tags.slice(0,24).join("、"));
    const desc = (ld.description || $d("meta[property='og:description']").attr("content") || "").replace(/^【在[綫线]觀看】/, "").replace(/https?:\/\/\S+/g, "").trim();
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("JavRate" + (code ? " · " + code + (label ? " " + label : "") : "") + (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "JavRate"; }
}

// Cross-site versions (<=3, already sorted uncensored-first): expand
// with concurrency 2 instead of serially. Results are reassembled in
// versions order (every version kept); a failed version yields [] and
// never blocks the others. The 3rd version starts as soon as a slot
// frees, so its signature is fresher than under full serial expansion.
async function expandVersionsLimit2(versions, fn) {
  const results = versions.map(function () { return []; });
  let next = 0;
  const worker = async function () {
    while (next < versions.length) {
      const i = next++;
      try { results[i] = await fn(versions[i]) || []; } catch (e) { results[i] = []; }
    }
  };
  await Promise.all([worker(), worker()]);
  const out = [];
  results.forEach(function (r) { out.push.apply(out, r); });
  return out;
}

// Playback resources: one entry per quality. Rex guide example:
// [{ name: "线路 1", url, description: "1080P", customHeaders, playerType }]
// Mia device 2026-12-25 still showed only 其他 (Rex fallback to detail
// videoUrl). Align return shape exactly with MissAV (which groups fine on
// her device): plain name, description "1080P", no undocumented fields.
// Resolve the film from ANY param form Rex may pass (guide: id/type/
// seriesName/episodeName/season/episode/link, all strings): detail link,
// episode id "<uuid>-1", or bare uuid.
// Only return [] when nothing identifies a JavRate film (other modules'
// detail pages must not get our resources).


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
    var raw = Widget.storage.get("javrate:related:v1:" + link);
    var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    if (o && Array.isArray(o.items) && o.items.length &&
        Date.now() - o.t < 3600000) return o.items;
  } catch (e) {}
  return null;
}
function scheduleRelated(link, fetchFn) {
  var cached = cachedRelated(link);
  if (cached) return { done: true, items: cached };
  var key = "javrate:related:v1:" + link;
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

// Code-search cache (2026-12-30 speed): detail version search and
// cross-site loadResource answering run the SAME 番号 search; without
// a timer the 4s caps cannot cut a slow search, so reuse the parsed
// hits for 5 min (empty result only 60s, in case it was a challenge
// page). This also negative-caches codes this site does not carry,
// which previously cost a full search page on every aggregation.
async function codeSearchItems(code, fetchItems) {
  const key = "javrate:codesearch:v1:" + code;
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

  params = params || {};
  let link = params.link || "";
  if (link && typeof link === "object") link = link.link || link.id || "";
  link = String(link || "").trim();
  let m = link.match(DETAIL_RE);
  if (!m) {
    const id = String(params.id || "").trim().replace(/-\d+$/, "");
    if (UUID_RE.test(id)) m = [null, id];
    else if (UUID_RE.test(link)) m = [null, link];
  }
  // Rex resource aggregation excludes the origin module (DIAG screenshots
  // 2026-12-25) and the guide has no detail streamItems/resources field,
  // so cross-site answering by 番号 is the only way quality tiers group.
  // Name labels the source site + 番号 so it is not mistaken for own source.
  let crossCode = "";
  if (!m) {
    const hay = [params.seriesName, params.episodeName, link, params.id].join(" ");
    const cm = hay.match(/\b([A-Za-z]{2,10})-(\d{2,6})\b/);
    if (cm) {
      crossCode = (cm[1] + "-" + cm[2]).toUpperCase();
      try {
        const b = base(params);
        const items = await codeSearchItems(crossCode, async function () { return parseList(await fetchHtml(b + "/search/" + encodeURIComponent(crossCode.toLowerCase()), b + "/"), b); });
        const wantSub = /中文字幕|中文|中字/.test(hay), wantUnc = !(/有碼|有码/.test(hay) && !/無碼|无码|uncensored/i.test(hay)) /* default: uncensored first */;
        const verOf = function (it) {
          const t = String(it.title || "");
          const unc = /無碼|无码/.test(t), sub = /中文字幕|中字/.test(t);
          return { unc: unc, sub: sub, label: unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版" };
        };
        const hits = items.filter(function (it) {
          return ((it.title || "") + " " + (it.id || "")).toUpperCase().indexOf(crossCode) >= 0 && DETAIL_RE.test(String(it.link||""));
        }).map(function(it){ const v=verOf(it); let sc=0;
          if (wantUnc && v.unc) sc+=6; if (wantSub && v.sub) sc+=4; if (wantUnc && !v.unc) sc-=2;
          return {it:it, v:v, sc:sc}; }).sort(function(a,b2){return b2.sc-a.sc;});
        const seenV={}, versions=[];
        hits.forEach(function(h){ if(!seenV[h.v.label] && versions.length<3){seenV[h.v.label]=1;versions.push(h);} });
        if (versions.length) {
          const out = await expandVersionsLimit2(versions, async function (h) {
            // Variants-cache hit (10s, signature-safe): skip the
            // detail + player-page chain entirely.
            const vHit = cachedVariants(h.it.link);
            if (vHit && vHit.variants && vHit.variants.length) {
              const brief0 = sanitizeBrief(vHit.briefName || "") ||
                ("JavRate · " + crossCode + " " + h.v.label);
              return vHit.variants.filter(function (v) { return v.height > 0; })
                .map(function (v) {
                  return { name: brief0, url: v.url,
                    description: v.height + "P",
                    customHeaders: { Referer: vHit.referer || h.it.link, "User-Agent": UA }, playerType: "app" }; });
            }
            const dHtml = await fetchHtml(h.it.link, b + "/");
            const info2 = await getStreams(h.it.link, dHtml);
            const briefName = briefFromHtml(dHtml, crossCode, h.v.label);
            const list2 = await expandStreams(info2.streams, info2.referer);
            return list2.filter(function(v){return v.height>0;}).map(function(v){
              return { name: briefName, url: v.url,
                description: v.height + "P",
                customHeaders: { Referer: info2.referer || h.it.link, "User-Agent": UA }, playerType: "app" }; });
          });
          if (out.length) return out;
        }
      } catch (e) { /* fall through */ }
    }
  }
  if (!m) {
    // Rex may pass videoUrl (own CDN signed playlist) as link.
    if (/^https?:\/\/[^/]*avking\.xyz\/[^\s]*\.m3u8(\?|$)/i.test(link)) {
      const list2 = await expandStreams([link], "https://www.javrate.com/");
      // No 番号-search brief fallback here: it blocked playback on a
      // search + detail fetch just for the resource name. The cross
      // branch above already fetched detail briefs when it matched;
      // this CDN-only path returns immediately as 站名 · 番号.
      return list2.map(function (v) {
        return { name: crossCode ? "JavRate · " + crossCode : "JavRate", url: v.url,
          description: v.height ? v.height + "P" : "自动画质",
          customHeaders: { Referer: "https://www.javrate.com/", "User-Agent": UA }, playerType: "app" };
      });
    }
    return [];
  }
  link = "https://www.javrate.com/movie/detail/" + m[1] + ".html";
  const hit = cachedVariants(link);
  if (hit) {
    const hitBrief = sanitizeBrief(hit.briefName || "");
    // Variants in hand but brief missing: return now with the fallback
    // name; refetching the detail page only burns signature life.
    return hit.variants.map(function (v) {
      return { name: hitBrief || "JavRate", url: v.url,
        description: v.height ? v.height + "P" : "自动画质",
        customHeaders: { Referer: hit.referer || link, "User-Agent": UA }, playerType: "app" };
    });
  }
  let info = null, list = [], ownBrief = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      if (attempt) { try { Widget.storage.remove("javrate:streams:" + link); } catch (e) {} }
      const dHtml2 = await fetchHtml(link, "https://www.javrate.com/");
      ownBrief = briefFromHtml(dHtml2, crossCode, "");
      info = await getStreams(link, dHtml2);
      list = await expandStreams(info.streams, info.referer);
    } catch (e) { list = []; }
    if (list.some(function (v) { return v.height > 0; })) break;
  }
  if (!list.length) return [];
  cacheVariants(link, list, info ? info.referer : link, ownBrief);
  return list.map(function (v) {
    const q = v.height ? v.height + "P" : "自动画质";
    return { name: ownBrief || (crossCode ? "JavRate · " + crossCode : "JavRate"), url: v.url,
      description: q,
      customHeaders: { Referer: info ? info.referer : link, "User-Agent": UA }, playerType: "app" };
  });
}

// Subtitle entry (Rex guide: id/functionName "loadSubtitle",
// type "subtitle", called at playback; return [{url,title,lang,
// customHeaders}] -- title/lang, not name/language).
// Cross-site: when playing a JavRate resource inside another module's
// detail (e.g. MissAV), Rex passes that module's link/id, so the old
// own-film guard returned [] and subtitles never appeared. Fall back
// to 番号 search (same as loadResource cross answering), preferring
// the 中文字幕 version, and only return tracks actually found.
async function loadSubtitle(params) {
  params = params || {};
  let link = params.link || "";
  if (link && typeof link === "object") link = link.link || link.id || "";
  link = String(link || "").trim();
  let m = link.match(DETAIL_RE);
  if (!m) {
    const id = String(params.id || "").trim().replace(/(-\d+)+$/, "");
    if (UUID_RE.test(id)) m = [null, id];
    else if (UUID_RE.test(link)) m = [null, link];
  }
  const fmt = function (info, ref) {
    return (info.subtitles || []).map(function (sub, i) {
      return { url: sub.url, title: sub.title || "中文字幕",
        lang: sub.lang || "zh-Hant", isDefault: i === 0,
        customHeaders: { Referer: info.referer || ref, "User-Agent": UA } };
    });
  };
  try {
    if (m) {
      link = "https://www.javrate.com/movie/detail/" + m[1] + ".html";
      const info = await getStreams(link);
      if (info.subtitles && info.subtitles.length) return fmt(info, link);
    }
    const hay = [params.title, params.seriesName, params.episodeName, link, params.id]
      .join(" ").replace(/https?:\/\/\S+/g, " ")
      .replace(/[0-9a-f]{8}-[0-9a-f-]{27,}/gi, " ");
    const cm = hay.match(/\b([A-Za-z]{2,10})-(\d{2,6})\b/);
    if (!cm) return [];
    const code = (cm[1] + "-" + cm[2]).toUpperCase();
    const b = base(params);
    const items = await codeSearchItems(code, async function () { return parseList(await fetchHtml(
      b + "/search/" + encodeURIComponent(code.toLowerCase()), b + "/"), b); });
    const hits = items.filter(function (it) {
      return ((it.title || "") + " " + (it.id || "")).toUpperCase().indexOf(code) >= 0 &&
        DETAIL_RE.test(String(it.link || ""));
    }).sort(function (a, b2) {
      const sc = function (it) { const t = String(it.title || "");
        return (/中文字幕|中字/.test(t) ? 4 : 0) + (/無碼|无码/.test(t) ? 2 : 0); };
      return sc(b2) - sc(a);
    });
    for (const h of hits.slice(0, 3)) {
      try {
        const info2 = await getStreams(h.link, await fetchHtml(h.link, b + "/"));
        if (info2.subtitles && info2.subtitles.length) return fmt(info2, h.link);
      } catch (e) {}
    }
  } catch (e) {}
  return [];
}

function decodeEntities(s) {
  return String(s || "")
    .replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(parseInt(d, 10)); })
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
}

// JSON-LD VideoObject: code (identifier), duration (ISO8601), uploadDate,
// description, actor[{name,url}]. Verified via Loon probe 2026-12-25.
function parseJsonLd(html) {
  const m = html.match(/application\/ld\+json[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return {};
  try { return JSON.parse(m[1]); } catch (e) { return {}; }
}

function isoDurationSec(v) {
  const m = String(v || "").match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return 0;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

function fmtDuration(sec) {
  sec = Number(sec) || 0;
  if (!sec) return "";
  const h = Math.floor(sec / 3600), mi = Math.floor((sec % 3600) / 60), ss = sec % 60;
  const mm = h ? String(mi).padStart(2, "0") : String(mi);
  return (h ? h + ":" : "") + mm + ":" + String(ss).padStart(2, "0");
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
  // Accept every form Rex may pass: full URL, site path, "idx:<path>",
  // legacy genre id "keywords:名称", peoples id (actress UUID or path),
  // bare genre/actress name. Unknown forms throw -- never degrade to homepage.
  if (link && typeof link === "object") link = link.link || link.id || "";
  link = String(link || "").trim();
  if (!link) throw new Error("无法识别的详情链接（空）");
  const b0 = "https://www.javrate.com";
  let idxPath = "";
  if (/^(idx:|keywords:|genre:|tag:|actor:|people:|person:|actress:|issuer:|moviesets:)/i.test(link)) {
    idxPath = resolveIndexPath(link);
  } else if (link.charAt(0) === "/" && INDEX_PATH_RE.test(stripPrefix(link.split(/[?#]/)[0]))) {
    idxPath = resolveIndexPath(link);
  } else if (/^https?:\/\//i.test(link) &&
      /\/(actor\/detail\/|issuer\/|keywords\/movie\/|moviesets\/|menu\/(uncensored|censored|chinese)|movie\/(subtitle|demosaic|new)|search\/)/.test(link) &&
      !DETAIL_RE.test(link)) {
    idxPath = resolveIndexPath(link);
  }
  if (idxPath) {
    // Actress profile only holds first 20; use her /actor/movie/ list page.
    idxPath = await resolveActorListPath(b0, idxPath);
    const fetchUrl = b0 + encodeURI(decodeURI(idxPath));
    const listHtml = await fetchHtml(fetchUrl, b0 + "/");
    let name = idxPath.split("/").pop().replace(/\.html$/, "");
    name = safeDecode(name);
    const catNames = { uncensored: "无码", censored: "有码", subtitle: "中文字幕",
      demosaic: "无码破解", chinese: "国产AV", "new": "最新A片" };
    if (catNames[name]) name = catNames[name];
    const $t = Widget.html.load(listHtml);
    const t = decodeEntities(($t("h1").first().text() || "").trim());
    const children = labelVersions(parseList(listHtml, b0));
    if (!children.length) throw new Error("该页面没有解析到影片：" + idxPath);
    // Rex video detail renders episodeItems/relatedItems; childItems alone
    // is only documented for music albumList, so provide all three. Keep the
    // returned id identical to the list item id ("idx:" + path) so Rex does
    // not merge/cache different index entries under one detail.
    return { id: "idx:" + idxPath, type: "url", link: fetchUrl, title: t || name,
      mediaType: "movie", description: (t || name) + " 的影片列表（" + children.length + " 部）",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  if (UUID_RE.test(link)) {
    // Legacy peoples id (actress UUID) or movie id: actress page first.
    try { return await loadDetail("/actor/detail/" + link + ".html"); }
    catch (e) { link = b0 + "/movie/detail/" + link + ".html"; }
  } else if (!/^https?:\/\//i.test(link)) {
    if (link.charAt(0) === "/") {
      if (DETAIL_RE.test(link)) link = b0 + stripPrefix(link);
      else throw new Error("无法识别的详情链接：" + link);
    } else {
      // Bare genre/actress name: tag page first, then site search.
      const name = safeDecode(link);
      try { return await loadDetail("/keywords/movie/" + name); }
      catch (e) {
        const items = labelVersions(parseList(
          await fetchHtml(b0 + "/search/" + encodeURIComponent(name), b0 + "/"), b0));
        if (!items.length) throw new Error("未找到「" + name + "」的影片列表");
        return { id: "idx:/search/" + name, type: "url",
          link: b0 + "/search/" + encodeURIComponent(name), title: name,
          mediaType: "movie",
          description: name + " 的影片列表（" + items.length + " 部）",
          posterPath: items[0].posterPath, coverUrl: items[0].coverUrl,
          episodeItems: items.map(function (c, i) {
            return Object.assign({}, c, { season: 1, episode: i + 1 });
          }),
          childItems: items, relatedItems: items };
      }
    }
  }
  const dm = link.match(DETAIL_RE);
  if (!dm) throw new Error("无法识别的详情链接：" + link);
  link = "https://www.javrate.com/movie/detail/" + dm[1] + ".html";
  const b = link.replace(/^(https?:\/\/[^/]+).*$/, "$1");
  const html = await fetchHtml(link, b + "/");
  const $ = Widget.html.load(html);
  const ld = parseJsonLd(html);
  const title = ($("h1").first().text() || ld.name ||
    $("meta[property='og:title']").attr("content") || link).trim().replace(/\s+/g, " ");
  const cover = absUrl($("meta[property='og:image']").attr("content") || ld.thumbnailUrl || "", b);
  const desc = (ld.description || $("meta[property='og:description']").attr("content") || "").trim();
  const idm = link.match(DETAIL_RE);
  const selfId = idm ? idm[1] : "";
  // 番号 from JSON-LD identifier, fallback title prefix like CLUB-949.
  let code = (ld.identifier && ld.identifier.value) || "";
  if (!code) { const cm = title.match(/^([A-Za-z]{2,}-?\d{2,})/); if (cm) code = cm[1].toUpperCase(); }
  // Cast with avatars from 出演女優 swiper cards; JSON-LD actor as fallback.
  const peoples = []; const seenPeople = {}; const actorHrefs = [];
  $("a.actress-swiper-link[href*='/actor/detail/']").each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const m = href.match(/actor\/detail\/([0-9a-f-]{36})/i);
    if (!m || seenPeople[m[1]]) return;
    const img = a.find("img").first();
    const name = decodeEntities((a.attr("data-actress-name") || a.attr("title") ||
      (img.attr("alt") || "") || a.text()).trim());
    if (!name || name.length > 30) return;
    seenPeople[m[1]] = 1;
    actorHrefs.push(absUrl(href, b));
    const avatar = absUrl(img.attr("data-src") || img.attr("src") || "", b);
    peoples.push({ id: "/actor/detail/" + m[1] + ".html", title: name, role: "女优",
      avatar: avatar && !/nopicture/i.test(avatar) ? avatar : undefined });
  });
  if (!peoples.length && Array.isArray(ld.actor)) {
    for (const person of ld.actor) {
      const name = String((person && person.name) || "").trim();
      if (!name || seenPeople[name]) continue;
      seenPeople[name] = 1;
      const uid = String((person && person.url) || "").match(/actor\/detail\/([0-9a-f-]{36})/i);
      if (uid) actorHrefs.push(absUrl(person.url, b));
      peoples.push({ id: uid ? "/actor/detail/" + uid[1] + ".html" : name, title: name, role: "女优" });
    }
  }
  // Version search and actress related depend only on the detail html
  // (番号 / actor hrefs parsed above), not on the player/playlist
  // chain below, so start both now and let them run alongside
  // getStreams + expandStreams instead of serially after them. The
  // signed variants are still cached the moment expandStreams
  // finishes; the post-signing wait (~30s TTL) is only whatever
  // remains of these two, never their serial sum. Each promise
  // swallows its own failure and degrades exactly as before (also
  // keeps the no-streams throw below free of unhandled rejections).
  // Actress related: background fetch, never awaited (signed
  // variants must not age waiting for it); cached for next detail
  // load, included now only if already finished. See scheduleRelated.
  const relatedState = actorHrefs.length ? scheduleRelated(link, async function () {
    const path = await resolveActorListPath(b,
      actorHrefs[0].replace(/^https?:\/\/[^/]+/i, ""));
    const items = labelVersions(parseList(
      await fetchHtml(b + encodeURI(decodeURI(path)), b + "/"), b))
      .filter(function (it) { return it.id !== selfId; }).slice(0, 24);
    return items;
  }) : { done: true, items: [] };
  const actressRelatedP = Promise.resolve([]);
  // Same-番号 versions merged as front related entries (无码/中字/普通):
  // search the 番号, label by title badges, include self marked 当前 so
  // both versions show (excluding self left only the other visible).
  const versionItemsP = (async function () {
    const codeM = String(code || title).match(/([A-Za-z]{2,10})-(\d{2,6})/);
    if (!codeM) return [];
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(b + "/search/" + encodeURIComponent(vCode.toLowerCase()), b + "/"), b); });
      const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "普通版": 3 };
      const seenV = {};
      return found.filter(function (it) {
        return ((it.title || "") + " " + (it.id || "")).toUpperCase().indexOf(vCode) >= 0;
      }).map(function (it) {
        const t = String(it.title || "");
        const unc = /無碼|无码/.test(t), sub = /中文字幕|中字/.test(t);
        const label = unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "有码版";
        return Object.assign({}, it, { title: vCode + " " + label + (it.id === selfId ? "（当前）" : ""), _ord: order[label.replace("有码版", "普通版")] });
      }).filter(function (it) {
        if (seenV[it.title]) return false; seenV[it.title] = 1; return true;
      }).sort(function (a, b2) { return a._ord - b2._ord; }).slice(0, 4)
        .map(function (it) { delete it._ord; return it; });
    } catch (e) { return []; /* degrade: keep actress related */ }
  })();
  const info = await getStreams(link, html);
  const streams = info.streams;
  // Default playback = highest actual variant (player page only embeds
  // playlist + 720p/video, so streams[0] was 720 = lowest; master has 1080).
  let defaultUrl = streams[0];
  let tierVariants = [];
  if (streams.length) {
    try {
      const variants = await expandStreams(streams, info.referer);
      tierVariants = variants;
      if (variants.length) {
        defaultUrl = variants[0].url;
        cacheVariants(link, variants, info.referer, briefFromHtml(html, "", ""));
      }
    } catch (e) { /* keep streams[0] */ }
  }
  if (!streams.length) {
    throw new Error("未找到播放源：播放器 iframe 未返回直链，可能需先在 Rex 内置浏览器打开该站过验证，或站点结构已变化");
  }
  // No release date / issuer / director on the detail page (verified);
  // uploadDate is the only date, labelled 上架日期.
  const uploadDate = String(ld.uploadDate || "").slice(0, 10);
  const durationSec = isoDurationSec(ld.duration);
  // Rating badge: <span class="badge movie-score-badge" aria-label="評分 3.6">
  let rating;
  const rm = html.match(/movie-score-badge[^>]*aria-label="[^"]*?([0-9]+(?:\.[0-9]+)?)"/) ||
             html.match(/aria-label="[^"]*?([0-9]+(?:\.[0-9]+)?)"[^>]*movie-score-badge/);
  if (rm) rating = Number(rm[1]);
  const typeName = decodeEntities(($("a.movie-type-link").first().text() || "").trim());
  // Tags: Rex detail fields genreItems [{id,title}] + genreTitle.
  let genreItems = []; const seenGenre = {};
  const tagLinks = $("a.keyword-tag-link[href*='/keywords/movie/']");
  (tagLinks.length ? tagLinks : $("a[href*='/keywords/movie/']")).each(function () {
    const href = $(this).attr("href") || "";
    const m = href.match(/\/keywords\/movie\/([^/?#]+)/);
    if (!m) return;
    let name = decodeEntities(m[1]);
    try { name = decodeURIComponent(name); } catch (e) {}
    name = name.trim();
    if (!name || name.length > 30 || seenGenre[name]) return;
    seenGenre[name] = 1;
    genreItems.push({ id: "/keywords/movie/" + name, title: name });
  });
  // Front tags 无码/有码/中文字幕 from title/description/type/tags text
  // (ld.subtitleLanguage like zh-Hant counts as 中文字幕). Ids are the
  // site's category paths; INDEX_PATH_RE/resolver accept all three.
  genreItems = prependFrontGenres(genreItems, [
    title, desc, typeName, ld.subtitleLanguage || "",
    Array.isArray(ld.keywords) ? ld.keywords.join(" ") : (ld.keywords || ""),
    $("meta[name='keywords']").attr("content") || "",
    genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/menu/uncensored",
    censored: "/menu/censored",
    subtitle: "/movie/subtitle"
  });
  if (genreItems.length > 24) genreItems.length = 24;
  // Stills: 本片劇照 swiper data-photo-url (_l.webp); fallback cover.
  const stills = []; const seenStill = {};
  $("[data-photo-url]").each(function () {
    const u = absUrl($(this).attr("data-photo-url") || "", b);
    if (u && !seenStill[u]) { seenStill[u] = 1; stills.push(u); }
  });
  const backdropPaths = stills.length ? stills.slice(0, 12) : (cover ? [cover] : []);
  // Related: first actress's other films (fetched in parallel above);
  // fallback 推荐影片 cards on this page. Extra request failure must
  // not break the detail.
  // Cap the post-signing wait at 4s per branch (they already ran
  // alongside the player chain above): a hung actress/version request
  // must not eat the signed variants' ~30s life before playback.
  const relatedPair = await Promise.all([
    withTimeout(actressRelatedP, 4000, []),
    withTimeout(versionItemsP, 4000, [])
  ]);
  let relatedItems = relatedNow(relatedState, relatedPair[0]);
  if (!relatedItems.length) {
    try {
      relatedItems = labelVersions(parseList(html, b)
        .filter(function (it) { return it.id !== selfId; })).slice(0, 12);
    } catch (e) { relatedItems = []; }
  }
  const versionItems = relatedPair[1];
  if (versionItems.length) {
    const vIds = {}; versionItems.forEach(function (it) { vIds[it.id] = 1; });
    relatedItems = versionItems.concat(relatedItems.filter(function (it) { return !vIds[it.id]; }));
  }
  const head = [];
  if (code) head.push("番号：" + code);
  if (typeName) head.push("类型：" + typeName);
  if (uploadDate) head.push("上架日期：" + uploadDate);
  if (durationSec) head.push("时长：" + fmtDuration(durationSec));
  if (ld.subtitleLanguage) head.push("字幕：" + ld.subtitleLanguage);
  // Trial (2026-12-25): episodeItems one season per quality tier (same
  // season/episode was deduped by Rex); cross-site loadResource kept.
  const subList = (info.subtitles && info.subtitles.length)
    ? info.subtitles.map(function (sub) {
        return { url: sub.url, title: sub.title || "中文字幕",
          language: sub.lang || "zh-Hant", isDefault: true,
          customHeaders: { Referer: info.referer || link, "User-Agent": UA } };
      })
    : undefined;
  const cleanDesc0 = desc.replace(/^【在[綫线]觀看】/, "").replace(/https?:\/\/\S+/g, "").trim();
  const description0 = head.join("\n") + (cleanDesc0 ? "\n\n" + cleanDesc0 : "");
  const episodeItems = (tierVariants.length ? tierVariants : [{ url: defaultUrl, height: 0 }])
    .map(function (v, i) {
      return {
        id: (selfId || link) + "-1" + (v.height ? "-" + v.height : ""),
        type: "url", link: link,
        title: v.height ? "正片 " + v.height + "P" : "正片",
        season: i + 1, episode: 1, videoUrl: v.url, playerType: "app", description: description0,
        posterPath: cover, coverUrl: cover,
        customHeaders: streamHeaders(info.referer),
        externalSubtitles: subList
      };
    });
  const cleanDesc = desc.replace(/^【在[綫线]觀看】/, "").replace(/https?:\/\/\S+/g, "").trim();
  const description = head.join("\n") + (cleanDesc ? "\n\n" + cleanDesc : "");
  return {
    id: selfId || link, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: backdropPaths,
    description: description, mediaType: "movie",
    releaseDate: uploadDate || undefined,
    rating: rating,
    duration: durationSec || undefined,
    durationText: durationSec ? fmtDuration(durationSec) : undefined,
    peoples: peoples.length ? peoples : undefined,
    genreItems: genreItems.length ? genreItems : undefined,
    genreTitle: genreItems.length ? genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: relatedItems.length ? relatedItems : undefined,
    videoUrl: defaultUrl, playerType: "app",
    customHeaders: streamHeaders(info.referer),
    externalSubtitles: (info.subtitles && info.subtitles.length)
      ? info.subtitles.map(function (sub) {
          return { url: sub.url, title: sub.title || "中文字幕",
            language: sub.lang || "zh-Hant", isDefault: true,
            customHeaders: { Referer: info.referer || link, "User-Agent": UA } };
        })
      : undefined,
    episodeItems: episodeItems
  };
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
