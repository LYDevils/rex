// Rex module: Eporner (https://www.eporner.com) - public pages only
// Verified 2026-12-25: cards div.mb -> /video-<id>/<slug>/, categories
// /cat/<slug>/<page>/, best/top-rated /<slug>/<page>/ but most-viewed and
// longest paginate as /<page>/<slug>/; search is the tag index
// /tag/<slugified-kw>/<page>/ (site search redirects there). Detail streams
// are per-quality MP4 download links /dload/<id>/<q>/<num>-<q>p.mp4
// (302 to signed CDN; AV1 variants skipped for player compatibility).
var WidgetMetadata = {
  id: "com.mia.eporner",
  title: "Eporner",
  version: "1.0.16",
  detailCacheDuration: 180,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "Eporner 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.eporner.com",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian-b4", title: "亚洲", functionName: "load_asian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese-b4", title: "日本", functionName: "load_japanese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "best-b4", title: "精选", functionName: "load_best", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-viewed-b4", title: "最多观看", functionName: "load_most_viewed", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "top-rated-b4", title: "最高评分", functionName: "load_top_rated", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "longest-b4", title: "最长", functionName: "load_longest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "all-b4", title: "全部最新", functionName: "load_all", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "4k-b4", title: "4K", functionName: "load_4k", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hd-b4", title: "HD 1080p", functionName: "load_hd", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-b4", title: "素人", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "homemade-b4", title: "自拍", functionName: "load_homemade", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf-b4", title: "熟女", functionName: "load_milf", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mature-b4", title: "成熟", functionName: "load_mature", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits-b4", title: "巨乳", functionName: "load_big_tits", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-ass-b4", title: "巨臀", functionName: "load_big_ass", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-b4", title: "主视角", functionName: "load_pov", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbians-b4", title: "女同", functionName: "load_lesbians", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai-b4", title: "里番", functionName: "load_hentai", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay-b4", title: "角色扮演", functionName: "load_cosplay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie-b4", title: "中出", functionName: "load_creampie", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "anal-b4", title: "肛交", functionName: "load_anal", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ebony-b4", title: "黑人", functionName: "load_ebony", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bbw-b4", title: "丰满", functionName: "load_bbw", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "threesome-b4", title: "3P", functionName: "load_threesome", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hardcore-b4", title: "重口", functionName: "load_hardcore", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "indian-b4", title: "印度", functionName: "load_indian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "latina-b4", title: "拉丁", functionName: "load_latina", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "for-women-b4", title: "女性向", functionName: "load_for_women", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "vr-b4", title: "VR", functionName: "load_vr", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "60fps-b4", title: "60FPS", functionName: "load_60fps", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "east-asian-b4", title: "日韩国产", functionName: "load_east_asian_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.eporner.com";
var SITE_TITLE = "Eporner";
var CACHE_NS = "eporner:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?eporner\.com\//i;

// path: "post:<path>" -> /<path>/[<page>/]; "pre:<slug>" -> /[<page>/]<slug>/
function pageUrl(path, page) {
  if (path.indexOf("pre:") === 0)
    return BASE + "/" + (page > 1 ? page + "/" : "") + path.slice(4) + "/";
  return BASE + "/" + path.slice(5) + "/" + (page > 1 ? page + "/" : "");
}
function slugify(kw) {
  return String(kw || "").toLowerCase().trim()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-+|-+$/g, "");
}
function searchUrl(kw, page) {
  return BASE + "/tag/" + encodeURIComponent(slugify(kw)) + "/" + (page > 1 ? page + "/" : "");
}
function detailId(link) {
  const m = String(link).match(/\/video-([A-Za-z0-9]+)/i);
  return m ? m[1] : link;
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  function push(href, title, cover, dur) {
    const m = String(href || "").match(/\/video-([A-Za-z0-9]+)(\/[^?#]*)?/i);
    if (!m || seen[m[1]] || !title) return;
    seen[m[1]] = 1;
    cover = absUrl(cover);
    items.push({
      id: m[1], type: "url", link: BASE + "/video-" + m[1] + (m[2] || "/"),
      title: title, posterPath: cover, coverUrl: cover,
      durationText: dur || undefined, mediaType: "movie"
    });
  }
  $("div.mb").each(function () {
    const card = $(this);
    const a = card.find(".mbtit a").first();
    const img = card.find("img").first();
    push(a.attr("href") || card.find("a[href*='/video-']").first().attr("href"),
      (a.text() || img.attr("alt") || "").replace(/\s+/g, " ").trim(),
      img.attr("data-src") || img.attr("src"),
      card.find(".mbtim").first().text().trim());
  });
  if (!items.length) {
    $("a[href*='/video-']").each(function () {
      const a = $(this);
      const img = a.find("img").first();
      push(a.attr("href"), (a.attr("title") || img.attr("alt") || a.text() || "").replace(/\s+/g, " ").trim(),
        img.attr("data-src") || img.attr("src"), "");
    });
  }
  return items;
}

var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
};

// Detail/playback fetches had no timeout (only lists were bounded in
// other modules): a hung connection blocked 起播 indefinitely. Race a
// deadline; the underlying request may finish in the background but
// no longer blocks the caller.
function withTimeout(promise, ms, label) {
  return Promise.race([promise, new Promise(function (_, reject) {
    rexSetTimeout(function () {
      reject(new Error((label || "请求") + "超时，请稍后重试"));
    }, ms);
  })]);
}
async function fetchHtml(url) {
  // Age-verification gate (2026-12-25 实测): some egress regions get a
  // 200 "Age verification" page (account + AI age check) instead of the
  // listing, intermittently per request/backend; parsing it silently
  // yielded an empty list. Retry a few times, then fail with the real
  // reason so switching proxy region is the obvious fix. Transient
  // network errors retry the same way.
  let lastErr = null;
  let sawGate = false;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await Widget.http.get(url, { headers: HEADERS });
      const html = typeof r.data === "string" ? r.data : String(r.data || "");
      if (!/<title[^>]*>\s*Age verification|agegate-page/i.test(html)) return html;
      sawGate = true;
      lastErr = new Error("Eporner 年龄验证拦截（当前出口地区要求账号验龄），请切换代理节点/地区后重试");
    } catch (e) {
      const msg = String(e && e.message);
      if (!/403|429|terminated|fetch failed|socket|eof|timeout|timed out|network|connection|reset|aborted|closed|-100[15]\b/i.test(msg)) throw e;
      lastErr = e;
    }
    if (attempt < 3) await new Promise(function (resolve) { if (typeof setTimeout === "function") setTimeout(resolve, 600); else resolve(); });
  }
  if (sawGate) throw new Error("Eporner 年龄验证拦截（当前出口地区要求账号验龄），请切换代理节点/地区后重试");
  throw lastErr;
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
// ~50 items per Rex page (2026-12-29): site list/search page already holds 54-59 (>=50, 2026-12-29 实测), so stride 1: never merged, never truncated, so each Rex page merges
// LIST_PAGES site pages fetched in parallel (Rex page N -> site pages
// (N-1)*LIST_PAGES+1 .. N*LIST_PAGES, no overlap when paging), deduped
// by link/id and never truncated. A later site page failing/empty
// degrades to what loaded; the batch's first site page failing, or
// Rex page 1 parsing empty, throws instead of silently returning less
// (Rex page >1 empty just means end of list).
var LIST_PAGES = 1;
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
async function fetchListPages(urlForPage, page, label) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  const first = (page - 1) * LIST_PAGES + 1;
  const urls = [];
  for (let i = 0; i < LIST_PAGES; i++) urls.push(urlForPage(first + i));
  const deadline = Date.now() + 12000;
  const results = await Promise.all(urls.map(function (url, i) {
    return raceDeadline((async function () {
      return parseList(await fetchHtml(url));
    })(), deadline - Date.now(), i === 0 ? null : []);
  }));
  if (!results[0]) throw new Error((label || "列表") + "第" + first +
    "页加载失败，请稍后重试：" + urls[0]);
  if (!results[0].length && page <= 1) throw new Error((label || "列表") +
    "第一页没有解析到影片：" + urls[0]);
  const seen = {}, items = [];
  results.forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = it.link || it.id;
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return items;
}
async function loadFilterList(params) {
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return resolveFilterUrl(params, pg);
  }, page, "该分类/作者页面");
}

function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/作者标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "");
  let path = "";
  let m;
  if ((m = v.match(/^\/(?:search_result\.php|searches\.html|search)\/?\?(?:[^#]*&)?(?:search_id|q|query|search|keyword)=([^&#]+)/i)))
    return searchUrl(safeDecode(m[1].replace(/\+/g, " ")), page);
  if (/^(?:无码|無碼|有码|有碼|中文字幕|uncensored|censored|chinese subtitle)$/i.test(v))
    return searchUrl(v, page);
  if (/^\/(cat|tag|pornstar|profile|channel)\/[^/?#]+\/?(\?.*)?$/i.test(v)) path = v;
  else if ((m = v.match(/^(?:tags?|genre|category)[:\/](.+)$/i))) path = "/cat/" + slugify(safeDecode(m[1])) + "/";
  else if ((m = v.match(/^(?:people|person|actor|pornstar)[:\/](.+)$/i))) path = "/pornstar/" + m[1] + "/";
  else if ((m = v.match(/^(?:profile|channel|uploader)[:\/](.+)$/i))) path = "/profile/" + m[1] + "/";
  else if (v.charAt(0) !== "/" && v.indexOf("/") > 0) path = "/" + v + (v.charAt(v.length - 1) === "/" ? "" : "/");
  else if (v.charAt(0) !== "/") {
    path = f.kind === "people" ? "/pornstar/" + v + "/" : "/cat/" + slugify(v) + "/";
  }
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  path = encodeURI(safeDecode(path.replace(/\?.*$/, "")));
  if (path.charAt(path.length - 1) !== "/") path += "/";
  if (page > 1) path += page + "/";
  return BASE + path;
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return pageUrl(params.path, pg);
  }, page, "该分类");
}

async function load_best(params) { return loadCatalog(Object.assign({}, params, { path: "post:best-videos" })); }
async function load_most_viewed(params) { return loadCatalog(Object.assign({}, params, { path: "pre:most-viewed" })); }
async function load_top_rated(params) { return loadCatalog(Object.assign({}, params, { path: "post:top-rated" })); }
async function load_longest(params) { return loadCatalog(Object.assign({}, params, { path: "pre:longest" })); }
async function load_all(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/all" })); }
async function load_4k(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/4k-porn" })); }
async function load_hd(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/hd-1080p" })); }
async function load_asian(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/asian" })); }
async function load_japanese(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/japanese" })); }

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
// East-Asian home: 1 page/keyword already yields ~154 strong, so no extra pages (speed cap). Rex page N takes site search pages
// (N-1)*EAST_PAGES+1 .. N*EAST_PAGES per keyword, so paging never
// overlaps; single raw search pages are aggregated here, not the
// merged search() (which would multiply fetches by LIST_PAGES).
var EAST_PAGES = 1;
async function loadEastAsian(params, keywords) {
  const page = Math.max(1, Math.floor(Number(params && params.page)) || 1);
  const jobs = [];
  keywords.forEach(function (k) {
    for (let i = 0; i < EAST_PAGES; i++)
      jobs.push(raceDeadline(searchRawPage(k, (page - 1) * EAST_PAGES + 1 + i),
        12000, []));
  });
  const lists = await Promise.all(jobs);
  const seen = {}, strong = [], rest = [];
  lists.forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = it.link || it.id;
      if (!key || seen[key]) return;
      seen[key] = 1;
      if (isEastAsianTitle(it.title)) strong.push(it);
      else if (!/thai|vietnam|filipina|indian|arab|latina|ebony|blonde|african|brazilian/i.test(it.title || "")) rest.push(it);
    });
  });
  const out = strong.length >= 6 ? strong : strong.concat(rest);
  if (!out.length && page <= 1) throw new Error("日韩/国产搜索没有解析到影片，请稍后重试");
  return out;
}
async function load_east_asian_home(params) { if (hasFilterParams(params)) return loadFilterList(params); return loadEastAsian(params, ["japanese uncensored", "jav uncensored", "korean bj", "国产"]); }
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/amateur" })); }
async function load_homemade(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/homemade" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/milf" })); }
async function load_mature(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/mature" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/big-tits" })); }
async function load_big_ass(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/big-ass" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/pov-porn" })); }
async function load_lesbians(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/lesbians" })); }
async function load_hentai(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/hentai" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/cosplay" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/creampie" })); }
async function load_anal(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/anal" })); }
async function load_ebony(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/ebony" })); }
async function load_bbw(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/bbw" })); }
async function load_threesome(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/threesome" })); }
async function load_hardcore(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/hardcore" })); }
async function load_indian(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/indian" })); }
async function load_latina(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/latina" })); }
async function load_for_women(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/for-women" })); }
async function load_vr(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/vr-porn" })); }
async function load_60fps(params) { return loadCatalog(Object.assign({}, params, { path: "post:cat/60fps" })); }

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
  return search(Object.assign({}, params, { keyword: "Saika Kawakita" }));
}

// One raw site search page; loadEastAsian aggregates these itself.
function searchRawUrl(kw, pg) {
  return searchUrl(kw, pg);
}
async function searchRawPage(kw, pg) {
  return parseList(await fetchHtml(searchRawUrl(kw, pg)));
}

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = searchKeyword(params);
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return searchRawUrl(kw, pg);
  }, page, "搜索");
}

// --- playback sources: per-quality MP4 /dload/ links in detail page ---
async function resolveStreams(html, link) {
  const id = detailId(link);
  const byQ = {};
  const re = /\/dload\/[A-Za-z0-9]+\/(\d+)\/[A-Za-z0-9_-]+-(\d+)p(-av1)?\.mp4/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[3]) continue; // AV1 variant: skip, H.264 twin exists per quality
    const q = Number(m[2]) || Number(m[1]);
    if (q && !byQ[q]) byQ[q] = { url: BASE + m[0], q: q, f: "mp4", d: false };
  }
  let streams = Object.keys(byQ).map(function (k) { return byQ[k]; })
    .sort(function (a, b) { return b.q - a.q; });
  if (!streams.length) {
    // Fallback: JSON-LD contentUrl (single MP4, may 403 without session).
    const cm = html.match(/"contentUrl"\s*:\s*"([^"]+\.mp4[^"]*)"/);
    if (cm) {
      const hm = html.match(/"height"\s*:\s*"?(\d+)"?/);
      streams = [{ url: cm[1].replace(/\\\//g, "/"), q: hm ? Number(hm[1]) : 0, f: "mp4", d: true }];
    }
  }
  return streams;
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
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set(CACHE_NS + u, payload); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    // 60s, aligned with detailCacheDuration: /dload/ links carry no
    // short-lived signature (302 to CDN is minted per request), and
    // Rex already holds the same URLs in the 60s-cached detail. The
    // 10s loadResource module cache still re-asks, but is answered
    // from here instantly instead of refetching the detail page.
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
    const title = cleanTitle($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || "");
    const desc = cleanDesc($d("meta[property='og:description']").attr("content") || "");
    const extra = detailExtra($d, html, detailId(link), "");
    return briefFromDetail(title, desc, extra, frontGenreItems([title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "), extra.genreItems));
  } catch (e) { return SITE_TITLE; }
}

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.

function cleanTitle(t) {
  return cleanText(t).replace(/\s*-\s*EPORNER$/i, "").replace(/\s+\d+min\s+\d+p$/i, "");
}
function cleanDesc(d) {
  return cleanText(d)
    .replace(/^Watch\s+/i, "")
    .replace(/\.?\s*Eporner is the largest hd porn source\.?$/i, "")
    .replace(/,?\s*available in:[^.]*$/i, "");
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
  if (isOwn && !streams) {
    // Own detail link with no cached streams: fetch once. Cached
    // streams without a briefName (pre-brief cache entries) are
    // answered as-is -- refetching the whole detail page just for
    // the resource-name synopsis blocked 起播; the hint fallback
    // below covers the name.
    try {
      const html = await withTimeout(fetchHtml(link), 15000, "Eporner 播放源请求");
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
    return { name: briefName || SITE_TITLE, url: s.url,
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
  if (/\/profile\//.test(href)) return "上传者";
  if (/\/pornstar\//.test(href)) return "演员";
  return "上传者";
}

// Extra detail fields: uploader + pornstars + category/tag pills from
// #video-info-tags (li.vit-uploader / .vit-pornstar / .vit-category /
// .vit-tag), JSON-LD uploadDate/duration/thumbnail (1280 backdrop),
// view counter and like/dislike ratio, related cards via parseList.
// Front genre tags (无码/有码/中文字幕) prepended to genreItems; ids are
// site tag-search paths opened through loadFilterList/resolveFilterUrl.
function frontGenreItems(text, existing) {
  const t = String(text || "");
  const uncensored = /无码|無碼|uncensored/i.test(t);
  const censored = !uncensored && /有码|有碼|censored/i.test(t);
  const subtitle = /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  const front = [];
  if (uncensored) front.push({ id: "/tag/" + encodeURIComponent(slugify("uncensored")) + "/", title: "无码" });
  else if (censored) front.push({ id: "/tag/" + encodeURIComponent(slugify("censored")) + "/", title: "有码" });
  if (subtitle) front.push({ id: "/tag/" + encodeURIComponent(slugify("chinese subtitle")) + "/", title: "中文字幕" });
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
    function addPerson(href, name) {
      href = href || ""; name = cleanText(name).replace(/,\s*$/, "");
      const key = href || name;
      if (!name || seenP[key]) return;
      seenP[key] = 1;
      const hp = href.replace(/^https?:\/\/[^/]+/i, "");
      extra.peoples.push({ id: hp || "/tag/" + encodeURIComponent(slugify(name)) + "/",
        title: name, role: roleOf(href) });
    }
    $("#video-info-tags li.vit-uploader a").each(function () {
      addPerson($(this).attr("href"), $(this).text());
    });
    $("#video-info-tags li.vit-pornstar a").each(function () {
      addPerson($(this).attr("href"), $(this).text());
    });
    const seenG = {};
    $("#video-info-tags li.vit-category a, #video-info-tags li.vit-tag a").each(function () {
      const a = $(this), href = a.attr("href") || "", name = cleanText(a.text());
      const key = href || name.toLowerCase();
      if (!name || seenG[key]) return;
      seenG[key] = 1;
      const hp = href.replace(/^https?:\/\/[^/]+/i, "");
      extra.genreItems.push({ id: hp || "/tag/" + encodeURIComponent(slugify(name)) + "/", title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const ld = ldVideo($);
    if (ld) {
      extra.releaseDate = isoDate(ld.uploadDate);
      extra.duration = ptSeconds(ld.duration) || undefined;
      const thumbs = Array.isArray(ld.thumbnailUrl) ? ld.thumbnailUrl : [ld.thumbnailUrl];
      const big = thumbs.filter(Boolean).map(absUrl)
        .sort(function (a, b) { return b.length - a.length; })[0];
      if (big) extra.backdropPaths = [big];
      if (!extra.backdropPaths.length && cover) extra.backdropPaths = [cover];
    }
    extra.views = cleanText($(".ep-view-counter").first().text()) || undefined;
    const up = parseInt(cleanText($(".likeup i, .likeup small").first().text()).replace(/[^0-9]/g, ""), 10);
    const down = parseInt(cleanText($(".likedown i, .likedown small").first().text()).replace(/[^0-9]/g, ""), 10);
    if (up > 0 && down >= 0) extra.rating = Math.round(up / (up + down) * 100) / 10;
    extra.relatedItems = parseList(html)
      .filter(function (it) { return it.id !== id; })
      .slice(0, 24);
  } catch (e) {}
  return extra;
}

async function loadDetail(link) {
  const html = await withTimeout(fetchHtml(link), 20000, "Eporner 详情请求");
  const $ = Widget.html.load(html);
  const id = detailId(link);
  const title = cleanTitle($("meta[property='og:title']").attr("content") || $("h1").first().text() || id);
  const cover = absUrl($("meta[property='og:image']").attr("content") || "");
  const desc = cleanDesc($("meta[property='og:description']").attr("content") || "");
  const streams = await resolveStreams(html, link);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录、地区限制或站点结构已变化）");
  const main = pickDefault(streams);
  const extra = detailExtra($, html, id, cover);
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
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (s) { if (!s.q || seen[s.q]) return false; seen[s.q] = 1; return true; })
        .sort(function (x, y) { return y.q - x.q; });
      return (tiers.length ? tiers : [main]).map(function (s, i) {
        return {
          id: id + "-1" + (s.q ? "-" + s.q : ""), type: "url", link: link,
          title: s.q ? "正片 " + s.q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: s.url, playerType: "app",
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
