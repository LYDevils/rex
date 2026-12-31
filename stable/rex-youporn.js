// Rex module: YouPorn (https://www.youporn.com) - public pages only
var WidgetMetadata = {
  id: "com.mia.youporn",
  title: "YouPorn",
  version: "1.0.26",
  detailCacheDuration: 180,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "YouPorn 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.youporn.com",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian-b4", title: "亚洲", functionName: "load_asian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese-b4", title: "日本", functionName: "load_japanese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "recommended-b4", title: "推荐", functionName: "load_recommended", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "newest-b4", title: "最新", functionName: "load_newest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "top-rated-b4", title: "最高评分", functionName: "load_top_rated", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-viewed-b4", title: "最多观看", functionName: "load_most_viewed", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-favorited-b4", title: "最多收藏", functionName: "load_most_favorited", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "longest-b4", title: "最长", functionName: "load_longest", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gay-b4", title: "Gay", functionName: "load_gay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hd-b4", title: "HD高清", functionName: "load_hd", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "vr-b4", title: "VR", functionName: "load_vr", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "indian-b4", title: "印度", functionName: "load_indian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "arab-b4", title: "阿拉伯", functionName: "load_arab", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-b4", title: "素人", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "verified-amateurs-b4", title: "认证素人", functionName: "load_verified_amateurs", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mature-b4", title: "熟女", functionName: "load_mature", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf-b4", title: "MILF", functionName: "load_milf", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian-b4", title: "女同", functionName: "load_lesbian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "anal-b4", title: "肛交", functionName: "load_anal", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits-b4", title: "巨乳", functionName: "load_big_tits", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-ass-b4", title: "巨臀", functionName: "load_big_ass", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-dick-b4", title: "巨根", functionName: "load_big_dick", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "blonde-b4", title: "金发", functionName: "load_blonde", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "brunette-b4", title: "黑发", functionName: "load_brunette", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "redhead-b4", title: "红发", functionName: "load_redhead", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bbw-b4", title: "丰满", functionName: "load_bbw", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ebony-b4", title: "黑人", functionName: "load_ebony", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "latina-b4", title: "拉丁", functionName: "load_latina", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "interracial-b4", title: "跨种族", functionName: "load_interracial", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie-b4", title: "中出", functionName: "load_creampie", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gangbang-b4", title: "群交", functionName: "load_gangbang", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hardcore-b4", title: "重口", functionName: "load_hardcore", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai-b4", title: "里番", functionName: "load_hentai", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cartoon-b4", title: "卡通", functionName: "load_cartoon", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay-b4", title: "角色扮演", functionName: "load_cosplay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "massage-b4", title: "按摩", functionName: "load_massage", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-b4", title: "主视角", functionName: "load_pov", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "public-b4", title: "户外", functionName: "load_public", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "reality-b4", title: "真实", functionName: "load_reality", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "teens-b4", title: "18-25", functionName: "load_teens", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "transgender-b4", title: "跨性别", functionName: "load_transgender", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "compilation-b4", title: "合集", functionName: "load_compilation", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "threesome-b4", title: "3P", functionName: "load_threesome", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "double-penetration-b4", title: "双插", functionName: "load_double_penetration", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "step-fantasy-b4", title: "继亲剧情", functionName: "load_step_fantasy", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "popular-with-women-b4", title: "女性热门", functionName: "load_popular_with_women", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "east-asian-b4", title: "日韩国产", functionName: "load_east_asian_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.youporn.com";
var SITE_NAME = "YouPorn";
var CACHE_NS = "youporn:streams:";
var OWN_SITE_RE = /^https?:\/\/(www\.)?youporn\.com\//i;
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9"
};

async function fetchHtml(url) {
  const r = await Widget.http.get(url, { headers: HEADERS });
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [], seen = {};
  $(".video-box").each(function () {
    const card = $(this);
    const a = card.find("a.video-title-text").first();
    const href = a.attr("href") || card.find("a[href*='/watch/']").first().attr("href") || "";
    const m = href.match(/\/watch\/(\d+)\//);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    const img = card.find("img").first();
    const cover = img.attr("data-src") || "";
    const title = (a.text() || card.attr("aria-label") || img.attr("alt") || m[1]).replace(/\s+/g, " ").trim();
    const dur = card.find(".video-duration").first().text().replace(/\s+/g, " ").trim();
    items.push({
      id: m[1], type: "url", link: BASE + "/watch/" + m[1] + "/", title: title,
      posterPath: cover, coverUrl: cover,
      durationText: dur || undefined, mediaType: "movie",
      // pix-cdn77 signed covers 403 without a Referer (black posters);
      // Rex sends item customHeaders with poster/image loading.
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] }
    });
  });
  return items;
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
// ~50 items per Rex page (2026-12-29): site list page holds 32-36 (2026-12-29 实测), so each Rex page merges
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
  if (/^\/[a-z0-9_-]+\/[^/?#]+\/?(\?.*)?$/i.test(v) &&
      !/^\/(porn-video|watch|video)\//i.test(v)) path = v;
  else if (/^\/(searches\.html|search\/)(\?.*)?$/i.test(v)) path = v;
  else if ((m = v.match(/^(?:tags?|genre|category)[:\/](.+)$/i))) path = "/cat/" + m[1] + "/";
  else if ((m = v.match(/^(?:people|person|actor|pornstar)[:\/](.+)$/i))) path = "/pornstar/" + m[1] + "/";
  else if (v.charAt(0) !== "/" && v.indexOf("/") > 0) path = "/" + v + (v.charAt(v.length - 1) === "/" ? "" : "/");
  else if (v.charAt(0) !== "/") {
    path = f.kind === "people" ? "/pornstar/" + v + "/" : "/cat/" + v + "/";
  }
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  path = encodeURI(safeDecode(path));
  if (page > 1) path += (path.indexOf("?") >= 0 ? "&page=" : "?page=") + page;
  return BASE + path;
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + params.path + (pg > 1 ? "?page=" + pg : "");
  }, page, "该分类");
}

async function load_recommended(params) { return loadCatalog(Object.assign({}, params, { path: "/recommended/" })); }
async function load_newest(params) { return loadCatalog(Object.assign({}, params, { path: "/browse/time/" })); }
async function load_top_rated(params) { return loadCatalog(Object.assign({}, params, { path: "/top_rated/" })); }
async function load_most_viewed(params) { return loadCatalog(Object.assign({}, params, { path: "/most_viewed/" })); }
async function load_most_favorited(params) { return loadCatalog(Object.assign({}, params, { path: "/most_favorited/" })); }
async function load_longest(params) { return loadCatalog(Object.assign({}, params, { path: "/browse/duration/" })); }
async function load_gay(params) { return loadCatalog(Object.assign({}, params, { path: "/gay/" })); }
async function load_hd(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hd/" })); }
async function load_vr(params) { return loadCatalog(Object.assign({}, params, { path: "/category/virtualreality/" })); }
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
// East-Asian home: 1 page/keyword already yields ~47 strong, so no extra pages (speed cap). Rex page N takes site search pages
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
async function load_indian(params) { return loadCatalog(Object.assign({}, params, { path: "/category/indian/" })); }
async function load_arab(params) { return loadCatalog(Object.assign({}, params, { path: "/category/arab/" })); }
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "/category/amateur/" })); }
async function load_verified_amateurs(params) { return loadCatalog(Object.assign({}, params, { path: "/category/verifiedamateurs/" })); }
async function load_mature(params) { return loadCatalog(Object.assign({}, params, { path: "/category/mature/" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "/category/milf/" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/category/lesbian/" })); }
async function load_anal(params) { return loadCatalog(Object.assign({}, params, { path: "/category/anal/" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bigtits/" })); }
async function load_big_ass(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bigass/" })); }
async function load_big_dick(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bigdick/" })); }
async function load_blonde(params) { return loadCatalog(Object.assign({}, params, { path: "/category/blonde/" })); }
async function load_brunette(params) { return loadCatalog(Object.assign({}, params, { path: "/category/brunette/" })); }
async function load_redhead(params) { return loadCatalog(Object.assign({}, params, { path: "/category/redhead/" })); }
async function load_bbw(params) { return loadCatalog(Object.assign({}, params, { path: "/category/bbw/" })); }
async function load_ebony(params) { return loadCatalog(Object.assign({}, params, { path: "/category/ebony/" })); }
async function load_latina(params) { return loadCatalog(Object.assign({}, params, { path: "/category/latina/" })); }
async function load_interracial(params) { return loadCatalog(Object.assign({}, params, { path: "/category/interracial/" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "/category/creampie/" })); }
async function load_gangbang(params) { return loadCatalog(Object.assign({}, params, { path: "/category/gangbang/" })); }
async function load_hardcore(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hardcore/" })); }
async function load_hentai(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hentai/" })); }
async function load_cartoon(params) { return loadCatalog(Object.assign({}, params, { path: "/category/cartoon/" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "/category/cosplay/" })); }
async function load_massage(params) { return loadCatalog(Object.assign({}, params, { path: "/category/massage/" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/category/pov/" })); }
async function load_public(params) { return loadCatalog(Object.assign({}, params, { path: "/category/public/" })); }
async function load_reality(params) { return loadCatalog(Object.assign({}, params, { path: "/category/reality/" })); }
async function load_teens(params) { return loadCatalog(Object.assign({}, params, { path: "/category/teens/" })); }
async function load_transgender(params) { return loadCatalog(Object.assign({}, params, { path: "/category/transgender/" })); }
async function load_compilation(params) { return loadCatalog(Object.assign({}, params, { path: "/category/compilation/" })); }
async function load_threesome(params) { return loadCatalog(Object.assign({}, params, { path: "/category/threesome/" })); }
async function load_double_penetration(params) { return loadCatalog(Object.assign({}, params, { path: "/category/doublepenetration/" })); }
async function load_step_fantasy(params) { return loadCatalog(Object.assign({}, params, { path: "/category/stepfantasy/" })); }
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
  return search(Object.assign({}, params, { keyword: "Saika Kawakita" }));
}

// One raw site search page; loadEastAsian aggregates these itself.
function searchRawUrl(kw, pg) {
  // "+"-joined query: %20 makes the site ignore &page= and repeat page 1
  // (2026-12-29 实测), which would dedupe the merged search back to 32.
  return BASE + "/search/?query=" + encodeURIComponent(kw).replace(/%20/g, "+") +
    (pg > 1 ? "&page=" + pg : "");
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

function detailId(link) {
  return (link.match(/\/watch\/(\d+)/) || [])[1] || link;
}

// Detail page embeds mediaDefinition: [{format:"hls",videoUrl:"https://www.youporn.com/media/hls/?s=..."},
// {format:"mp4",videoUrl:".../media/mp4/?s=..."}]; each endpoint returns a JSON array of
// per-quality entries {quality:"720", videoUrl:"https://ev-h-ph.ypncdn.com/.../master.m3u8?..."}.
function extractMediaDefs(html) {
  const m = html.match(/mediaDefinition\s*:\s*\[/);
  if (!m) return [];
  let i = m.index + m[0].length - 1, depth = 0, inStr = false, esc = false;
  for (let k = i; k < html.length; k++) {
    const c = html[k];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === "[") depth++;
    else if (c === "]") { depth--; if (!depth) { try { return JSON.parse(html.slice(i, k + 1)); } catch (e) { return []; } } }
  }
  return [];
}

// Cap a best-effort request: on timeout resolve the fallback instead of
// blocking playback start; the underlying request may finish in background.
function withTimeout(promise, ms, fallback) {
  return Promise.race([promise, new Promise(function (resolve) {
    rexSetTimeout(function () { resolve(fallback); }, ms);
  })]);
}

async function fetchQualityList(url) {
  try {
    const r = await withTimeout(Widget.http.get(url, { headers: HEADERS }), 3000, null);
    if (!r) return [];
    let data = r.data;
    if (typeof data === "string") { try { data = JSON.parse(data); } catch (e) { return []; } }
    if (!Array.isArray(data)) return [];
    const streams = [];
    data.forEach(function (d) {
      if (d && d.videoUrl) streams.push({ url: d.videoUrl, q: Number(d.quality) || qualityNum(d.videoUrl) });
    });
    return streams;
  } catch (e) { return []; }
}

async function resolveStreams(link, html) {
  // Dual source per tier (Mia 2026-12-29): HLS + MP4 are different CDN
  // hosts, keep both, HLS first (default), MP4 switchable fallback.
  const defs = extractMediaDefs(html || await fetchHtml(link));
  // Both format endpoints in parallel (3s cap each in fetchQualityList);
  // results merged in hls-then-mp4 order regardless of completion order.
  const perFmt = await Promise.all(["hls", "mp4"].map(async function (fmt) {
    const def = defs.filter(function (d) { return d.format === fmt; })[0];
    if (!def || !def.videoUrl) return [];
    const streams = await fetchQualityList(def.videoUrl);
    streams.forEach(function (s) { s.f = fmt; });
    return streams;
  }));
  const out = [];
  perFmt.forEach(function (streams) {
    streams.forEach(function (s) { out.push(s); });
  });
  const byQF = {};
  out.forEach(function (s) { const k = s.q + "|" + s.f; if (!byQF[k]) byQF[k] = s; });
  return Object.keys(byQF).map(function (k) { return byQF[k]; })
    .sort(function (a, b) { return b.q - a.q || (a.f === b.f ? 0 : a.f === "hls" ? -1 : 1); });
}

function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i);
  return m ? Number(m[1]) : 0;
}

// Cache parsed quality streams so loadResource need not refetch the detail page.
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
    // 30s (was 10s): CDN urls carry a signed query (master.m3u8?...) of
    // undocumented lifetime, so stay under the 60s detail cache instead
    // of assuming a long-lived signature.
    if (o && o.streams && o.streams.length && Date.now() - o.t < 30000) return o;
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
  return sanitizeBrief(SITE_NAME + (lines.length ? "\n" + lines.join("\n") : ""));
}
function briefFromHtml(html, link) {
  try {
    const $d = Widget.html.load(html);
    const title = $d("meta[property='og:title']").attr("content") || $d("h1").first().text() || "";
    const desc = $d("meta[property='og:description']").attr("content") || "";
    const extra = detailExtra($d, html, detailId(link), "");
    return briefFromDetail(title, desc, extra, prefixGenreItems(title + " | " + desc, extra.genreItems));
  } catch (e) { return SITE_NAME; }
}

// Playback resources: one entry per quality, Rex groups/filters by
// description (720P/480P/360P); name carries the full brief above.
async function loadResource(params) {
  const link = String((params && params.link) || "");
  const entry = cachedEntry(link);
  const isOwn = OWN_SITE_RE.test(link);
  if (!isOwn && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? entry.briefName : "");
  if (isOwn && !streams) {
    // Own detail link: fetch once for streams (brief rides along when
    // missing). Cached streams without a briefName return as-is below
    // (hint fallback) instead of refetching just for the brief.
    try {
      const html = await fetchHtml(link);
      if (!streams) streams = await resolveStreams(link, html);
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
      briefName = sanitizeBrief(SITE_NAME + "\n标题：" + hint);
  }
  const qualities = streams.filter(function (s) { return s.q > 0; })
    .sort(function (x, y) { return y.q - x.q || (x.f === y.f ? 0 : x.f === "mp4" ? 1 : -1); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (s) {
    return { name: (briefName || SITE_NAME) + (s.f ? " · " + s.f.toUpperCase() : ""), url: s.url,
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

// Detail prefix genres: detect 无码/有码/中文字幕 from title/description/tag
// text and prepend them (无码 before 有码, mutually exclusive with 无码
// winning; 中文字幕 last). Ids use this site's search form so a click opens
// a list via loadFilterList. Concept-equivalent existing tags are dropped
// (dedup), and genreTitle is rebuilt from genreItems in loadDetail.
var PREFIX_GENRES = [
  { key: "uncensored", title: "无码", id: "/search/?query=uncensored" },
  { key: "censored", title: "有码", id: "/search/?query=censored" },
  { key: "chineseSubtitle", title: "中文字幕", id: "/search/?query=chinese+subtitle" }
];
function prefixGenreItems(text, genreItems) {
  const tagText = function (g) {
    return (g.title || "") + " " +
      safeDecode(String(g.id || "")).replace(/[-_+/]+/g, " ");
  };
  const src = String(text || "") + " | " + (genreItems || []).map(tagText).join(" | ");
  const uncRe = /无码|無碼|\buncensored\b/i;
  const cenRe = /有码|有碼|\bcensored\b/i;
  const subRe = /中文|字幕|\bchinese\s+subtitles?\b|\bsubtitles?\s+chinese\b|\bzh[\s_-]?hant\b/i;
  const hasUnc = uncRe.test(src);
  const hasCen = !hasUnc && cenRe.test(src);
  const hasSub = subRe.test(src);
  const prefix = [];
  if (hasUnc) prefix.push({ id: PREFIX_GENRES[0].id, title: PREFIX_GENRES[0].title });
  else if (hasCen) prefix.push({ id: PREFIX_GENRES[1].id, title: PREFIX_GENRES[1].title });
  if (hasSub) prefix.push({ id: PREFIX_GENRES[2].id, title: PREFIX_GENRES[2].title });
  if (!prefix.length) return genreItems || [];
  const seen = {}, rest = [];
  (genreItems || []).forEach(function (g) {
    if (!g || !g.title) return;
    const t = tagText(g);
    if ((hasUnc || hasCen) && (uncRe.test(t) || cenRe.test(t))) return;
    if (hasSub && subRe.test(t)) return;
    const idKey = String(g.id || "").toLowerCase();
    const titleKey = "t:" + String(g.title).toLowerCase();
    if ((idKey && seen[idKey]) || seen[titleKey]) return;
    if (idKey) seen[idKey] = 1;
    seen[titleKey] = 1;
    rest.push(g);
  });
  return prefix.concat(rest).slice(0, 24);
}

async function loadDetail(link) {
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const id = detailId(link);
  const title = ($("meta[property='og:title']").attr("content") || $("h1").first().text() || id).trim();
  const cover = $("meta[property='og:image']").attr("content") || "";
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = await resolveStreams(link, html);
  if (!streams.length) throw new Error("未找到播放源（视频可能已下线，或站点结构已变化）");
  const master = streams.filter(function (s) { return !s.q; })[0];
  const best = streams.slice().sort(function (x, y) { return y.q - x.q; })[0];
  const videoUrl = (master || best).url;
  const extra = detailExtra($, html, id, cover);
  extra.genreItems = prefixGenreItems(title + " | " + desc + " | " + (extra.description || ""), extra.genreItems);
  const author = extra.peoples.length ? extra.peoples[0].title : "";
  const briefName = briefFromDetail(title, desc, extra, extra.genreItems);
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
    genreItems: extra.genreItems.length ? extra.genreItems : undefined,
    genreTitle: extra.genreItems.length ? extra.genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: extra.relatedItems.length ? extra.relatedItems : undefined,
    releaseDate: extra.releaseDate,
    rating: extra.rating,
    duration: extra.duration,
    durationText: fmtDuration(extra.duration),
    videoUrl: videoUrl, playerType: "app",
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    // Same-tier HLS/MP4 sources as episodes (season per tier,
    // episode per source): Rex excludes the source module from
    // playback-resource aggregation, own source shows as one 其他
    // card there, so episodes are the switchable surface.
    episodeItems: (function () {
      var sorted = streams.filter(function (s) { return s.q; }).slice()
        .sort(function (x, y) { return y.q - x.q; });
      var list = sorted.length ? sorted : [{ url: videoUrl, q: 0 }];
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

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
