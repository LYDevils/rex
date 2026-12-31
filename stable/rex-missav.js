// Rex module: MissAV (missav.media, missav.mrst.one mirror) - public pages only
// Verified 2026-12-27: missav.media/cn + /cn/snos-535 same structure.
var WidgetMetadata = {
  id: "com.mia.missav",
  title: "MissAV",
  version: "1.4.43",
  detailCacheDuration: 30,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "MissAV 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://missav.media/cn",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-leak-b4", title: "无码流出", functionName: "load_uncensored_leak", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "最近更新", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "today-hot-b4", title: "今日热门", functionName: "load_today_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "weekly-hot-b4", title: "本周热门", functionName: "load_weekly_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "monthly-hot-b4", title: "本月热门", functionName: "load_monthly_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-subtitle-b4", title: "中文字幕", functionName: "load_chinese_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "release-b4", title: "新作上市", functionName: "load_release", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "fc2-b4", title: "FC2", functionName: "load_fc2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "madou-b4", title: "麻豆传媒", functionName: "load_madou", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "vr-b4", title: "VR", functionName: "load_vr", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "siro-b4", title: "SIRO", functionName: "load_siro", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "luxu-b4", title: "LUXU", functionName: "load_luxu", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gana-b4", title: "GANA", functionName: "load_gana", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "maan-b4", title: "PRESTIGE PREMIUM", functionName: "load_maan", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "scute-b4", title: "S-CUTE", functionName: "load_scute", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ara-b4", title: "ARA", functionName: "load_ara", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "heyzo-b4", title: "HEYZO", functionName: "load_heyzo", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tokyohot-b4", title: "东京热", functionName: "load_tokyohot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "1pondo-b4", title: "一本道", functionName: "load_1pondo", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "caribbeancom-b4", title: "Caribbeancom", functionName: "load_caribbeancom", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "caribbeancompr-b4", title: "Caribbeancompr", functionName: "load_caribbeancompr", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "10musume-b4", title: "10musume", functionName: "load_10musume", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pacopacomama-b4", title: "pacopacomama", functionName: "load_pacopacomama", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gachinco-b4", title: "Gachinco", functionName: "load_gachinco", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "xxxav-b4", title: "XXX-AV", functionName: "load_xxxav", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "marriedslash-b4", title: "人妻斩", functionName: "load_marriedslash", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "naughty4610-b4", title: "顽皮4610", functionName: "load_naughty4610", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "naughty0930-b4", title: "顽皮0930", functionName: "load_naughty0930", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "twav-b4", title: "TWAV", functionName: "load_twav", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "furuke-b4", title: "Furuke", functionName: "load_furuke", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "actresses-b4", title: "女优一览", functionName: "load_actresses", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "actresses-ranking-b4", title: "女优排行", functionName: "load_actresses_ranking", type: "video", cacheDuration: 300, params: [] },
    { id: "genres-b4", title: "类型", functionName: "load_genres", type: "video", cacheDuration: 300, params: [] },
    { id: "makers-b4", title: "发行商", functionName: "load_makers", type: "video", cacheDuration: 300, params: [] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://missav.media/cn";
var MIRRORS = ["missav.media", "missav.mrst.one"];
// Sticky mirror: once a mirror answers, later pages go straight to
// it instead of re-trying a blocked/slow main host on every page.
var lastGoodMirror = "";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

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
// failure / short / CF page -- never in parallel.
function httpGetTimeout(url, headers, ms) {
  return raceTimeout(Widget.http.get(url, { headers: headers }), ms || 8000);
}

async function fetchHtml(url, timeoutMs) {
  // Mirror fallback (123AV pattern): missav.media first, mrst.one second.
  const hostM = String(url).match(/^https?:\/\/(missav\.media|missav\.mrst\.one)(\/.*)?$/i);
  const hosts = (lastGoodMirror && MIRRORS.indexOf(lastGoodMirror) >= 0)
    ? [lastGoodMirror].concat(MIRRORS.filter(function (h) { return h !== lastGoodMirror; }))
    : MIRRORS;
  const tries = hostM
    ? hosts.map(function (h) { return "https://" + h + (hostM[2] || "/"); })
    : [url];
  let lastErr = null, lastText = "";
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
      const r = await httpGetTimeout(u, HEADERS, slice);
      const text = typeof r.data === "string" ? r.data : String(r.data || "");
      lastText = text;
      if (text.length > 500 && !/Just a moment|Attention Required|cf-challenge/i.test(text)) {
        if (hostM) lastGoodMirror = (u.match(/^https?:\/\/([^/]+)/) || [])[1] || lastGoodMirror;
        return text;
      }
    } catch (e) { lastErr = e; if (/404/.test(String(e && e.message))) throw e; }
  }
  if (lastText) return lastText;
  throw lastErr || new Error("MissAV 页面获取失败");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("div[class*='thumbnail']").each(function () {
    const card = $(this);
    const a = card.find("a[href*='/cn/']").first();
    const href = a.attr("href") || "";
    const m = href.match(/\/cn\/([a-z0-9][a-z0-9_-]*)\/?$/i);
    if (!m || seen[m[1]]) return;
    const slug = m[1];
    if (["new","today-hot","weekly-hot","monthly-hot","chinese-subtitle","release","vip","genres","actresses","makers","uncensored-leak","fc2","madou","vr","siro","luxu","gana","maan","scute","ara","heyzo","tokyohot","1pondo","caribbeancom","caribbeancompr","10musume","pacopacomama","gachinco","xxxav","marriedslash","naughty4610","naughty0930","twav","furuke","klive","clive","directors","saved","playlists","history","contact","ads","terms","upload","articles"].indexOf(slug) >= 0) return;
    seen[slug] = 1;
    const img = card.find("img[data-src]").first();
    const cover = img.attr("data-src") || "";
    let title = card.find("a[class*='text-secondary']").first().text().trim();
    if (!title) title = (a.attr("alt") || slug).trim();
    const durText = card.find("span").filter(function () {
      return /^\d{1,2}:\d{2}(:\d{2})?$/.test($(this).text().trim());
    }).first().text().trim();
    // Uncensored card: bottom-left badge span (absolute bottom-1 left-1
    // bg-blue-800, text 无码影片) scoped to this card, or slug suffix
    // -uncensored-leak. Nav also carries 无码影片 text, so never page-wide.
    let uncensored = /-uncensored(-leak)?$/i.test(slug);
    if (!uncensored) {
      card.find("span[class*='bottom-1'][class*='left-1']").each(function () {
        if (/^(无码影片|無碼影片)$/.test($(this).text().trim())) uncensored = true;
      });
    }
    const item = {
      id: slug, type: "url", link: BASE + "/" + slug,
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    };
    if (uncensored) {
      item.genreItems = [{ id: "/cn/uncensored-leak", title: "无码" }];
      item.genreTitle = "无码";
    }
    items.push(item);
  });
  return items;
}


// Keep every version in lists (Mia chooses): same-番号 censored /
// uncensored / chinese-subtitle entries all stay, title labeled by version.
function labelVersions(items) {
  const list = items || [];
  const baseOf = function (it) {
    const slug = String(it.id || "").toLowerCase()
      .replace(/-(uncensored-leak|uncensored|chinese-subtitle|english-subtitle)$/, "");
    const cm = slug.match(/^([a-z]{2,10})-?(\d{2,6})$/);
    return cm ? cm[1] + "-" + cm[2] : slug;
  };
  const counts = {};
  list.forEach(function (it) { const k = baseOf(it); if (k) counts[k] = (counts[k] || 0) + 1; });
  list.forEach(function (it) {
    const slug = String(it.id || "").toLowerCase();
    let label = "";
    if (/-uncensored(-leak)?($|-)/.test(slug) || it.genreTitle === "无码") label = "无码版";
    else if (/-chinese-subtitle($|-)/.test(slug)) label = "中文字幕版";
    else if (/-english-subtitle($|-)/.test(slug)) label = "英文字幕版";
    else if (counts[baseOf(it)] > 1) label = "有码版";
    if (!label || (it.title || "").indexOf(label) >= 0) return;
    it.title = /^[A-Za-z]{2,10}-?\d{2,6}\b/.test(it.title || "")
      ? it.title.replace(/^([A-Za-z]{2,10}-?\d{2,6})\b/, "$1 " + label)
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



// ~50 items per Rex page (2026-12-29): site video lists hold 12 per
// page (verified locally), so each Rex page merges LIST_PAGES=4 site
// pages (Rex page N -> site pages 4N-3..4N, no
// overlap when paging), deduped by id/link, never truncated. Index
// lists pass their own stride (actresses 24/page -> 2; genres/makers
// 36-37 on one page and ranking 100 -> 1, already ~50 or more).
// Later pages failing/empty (end of list) degrade to what loaded;
// the first page of a batch failing, or Rex page 1 parsing empty,
// throws explicitly. Rex page >1 with an empty/404 first site page
// is end-of-list ([]).
var LIST_PAGES = 1;
async function fetchListPages(urlForPage, page, stride, parseFn) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  stride = 1; // single site page (2026-12-30 speed)
  const parse = parseFn || parseList;
  const first = (page - 1) * stride + 1;
  // Entry deadline 12s total (2026-12-29 night): ea67's 25s first
  // page + serial 10s extras (35-65s with candidates/probes) likely
  // exceeded Rex's unpublished function limit, so lists never
  // returned. First page alone first (9s, reserving 3s), extras in
  // parallel only wait the remaining budget (cap 6s) and degrade to
  // fewer items; a fast node still merges ~50.
  const deadline = Date.now() + 12000;
  const startedAt = Date.now();
  let firstList;
  try { firstList = parse(await fetchHtml(urlForPage(first), 12000)); }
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
  // Without setTimeout the extra-page race cannot time out, so only
  // merge extras when the first page proved the node is fast;
  // a slow first page returns alone instead of hanging the entry.
  if (Date.now() - startedAt > 6000) return firstList;
  const extraMs = Math.min(6000, Math.max(0, deadline - Date.now()));
  const extraResults = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return null;
    try { return parse(await fetchHtml(urlForPage(pg), extraMs)); }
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
  return items;
}

// Rex genre/peoples click: detail page uses genreItems/peoples id to open a
// list; the list entry receives genreId/peopleId params, NOT loadDetail(link).
// Ids are site paths (/cn/genres/<slug>, /cn/actresses/<name>,
// /cn/directors/<name>); legacy forms
// ("genres:<slug>", bare name, full URL) are also accepted. No fallback to
// the entry's own list: unresolvable/empty throws instead of showing wrong
// or empty content.
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
function resolveIndexPath(value, kind) {
  if (value == null) return "";
  let v = String(value).trim();
  if (!v) return "";
  v = v.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let m = v.match(/^\/?cn\/(actresses|genres|makers|directors)\/([^/]+)\/?$/i);
  if (m) return "/cn/" + m[1].toLowerCase() + "/" + m[2];
  // Front-tag ids: category pages /cn/uncensored-leak, /cn/chinese-subtitle;
  // 有码 has no category page, so it uses the site search path /cn/search/有码
  // ("search:有码" also accepted). Pagination is ?page=N for both forms.
  m = v.match(/^\/?cn\/(uncensored-leak|chinese-subtitle)\/?$/i);
  if (m) return "/cn/" + m[1].toLowerCase();
  m = v.match(/^\/?cn\/search\/(.+?)\/?$/i);
  if (m) return "/cn/search/" + m[1];
  m = v.match(/^search[:\/](.+)$/i);
  if (m) return "/cn/search/" + m[1];
  m = v.match(/^(actresses|genres|makers|directors)[:\/](.+)$/i);
  if (m) return "/cn/" + m[1].toLowerCase() + "/" + m[2];
  m = v.match(/^(?:genre|tag)[:\/](.+)$/i);
  if (m) return "/cn/genres/" + m[1];
  m = v.match(/^director[:\/](.+)$/i);
  if (m) return "/cn/directors/" + m[1];
  m = v.match(/^(?:people|person|actor|actress)[:\/](.+)$/i);
  if (m) return "/cn/actresses/" + m[1];
  if (v.charAt(0) === "/") return "";
  if (kind === "genre") return "/cn/genres/" + v;
  if (kind === "people") return "/cn/actresses/" + v;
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
async function loadFilterList(params) {
  const path = filterPath(params);
  if (!path) throw new Error("无法识别的分类/人物标识");
  const page = Number(params.page) || 1;
  const baseUrl = "https://missav.media" + encodeURI(safeDecode(path));
  return labelVersions(await fetchListPages(function (pg) {
    return baseUrl + (pg > 1 ? "?page=" + pg : "");
  }, page));
}

async function loadCatalog(params) {
  if (filterPath(params)) return loadFilterList(params);
  const category = params.category || "new";
  const page = Number(params.page) || 1;
  return labelVersions(await fetchListPages(function (pg) {
    return BASE + "/" + category + (pg > 1 ? "?page=" + pg : "");
  }, page));
}

async function load_new(params) { return loadCatalog(Object.assign({}, params, { category: "new" })); }
async function load_today_hot(params) { return loadCatalog(Object.assign({}, params, { category: "today-hot" })); }
async function load_weekly_hot(params) { return loadCatalog(Object.assign({}, params, { category: "weekly-hot" })); }
async function load_monthly_hot(params) { return loadCatalog(Object.assign({}, params, { category: "monthly-hot" })); }
async function load_chinese_subtitle(params) { return loadCatalog(Object.assign({}, params, { category: "chinese-subtitle" })); }
async function load_release(params) { return loadCatalog(Object.assign({}, params, { category: "release" })); }
async function load_uncensored_leak(params) { return loadCatalog(Object.assign({}, params, { category: "uncensored-leak" })); }
async function load_fc2(params) { return loadCatalog(Object.assign({}, params, { category: "fc2" })); }
async function load_madou(params) { return loadCatalog(Object.assign({}, params, { category: "madou" })); }

async function load_vr(params) { return loadCatalog(Object.assign({}, params, { category: "genres/VR" })); }
async function load_siro(params) { return loadCatalog(Object.assign({}, params, { category: "siro" })); }
async function load_luxu(params) { return loadCatalog(Object.assign({}, params, { category: "luxu" })); }
async function load_gana(params) { return loadCatalog(Object.assign({}, params, { category: "gana" })); }
async function load_maan(params) { return loadCatalog(Object.assign({}, params, { category: "maan" })); }
async function load_scute(params) { return loadCatalog(Object.assign({}, params, { category: "scute" })); }
async function load_ara(params) { return loadCatalog(Object.assign({}, params, { category: "ara" })); }
async function load_heyzo(params) { return loadCatalog(Object.assign({}, params, { category: "heyzo" })); }
async function load_tokyohot(params) { return loadCatalog(Object.assign({}, params, { category: "tokyohot" })); }
async function load_1pondo(params) { return loadCatalog(Object.assign({}, params, { category: "1pondo" })); }
async function load_caribbeancom(params) { return loadCatalog(Object.assign({}, params, { category: "caribbeancom" })); }
async function load_caribbeancompr(params) { return loadCatalog(Object.assign({}, params, { category: "caribbeancompr" })); }
async function load_10musume(params) { return loadCatalog(Object.assign({}, params, { category: "10musume" })); }
async function load_pacopacomama(params) { return loadCatalog(Object.assign({}, params, { category: "pacopacomama" })); }
async function load_gachinco(params) { return loadCatalog(Object.assign({}, params, { category: "gachinco" })); }
async function load_xxxav(params) { return loadCatalog(Object.assign({}, params, { category: "xxxav" })); }
async function load_marriedslash(params) { return loadCatalog(Object.assign({}, params, { category: "marriedslash" })); }
async function load_naughty4610(params) { return loadCatalog(Object.assign({}, params, { category: "naughty4610" })); }
async function load_naughty0930(params) { return loadCatalog(Object.assign({}, params, { category: "naughty0930" })); }
async function load_twav(params) { return loadCatalog(Object.assign({}, params, { category: "twav" })); }
async function load_furuke(params) { return loadCatalog(Object.assign({}, params, { category: "furuke" })); }


// Index pages (actresses/genres/makers): entries link to a list page;
// loadDetail turns that list page into childItems (Rex second level).
function parseIndex(html, kind) {
  const $ = Widget.html.load(html);
  const items = []; const seen = {};
  $("a[href*='/cn/" + kind + "/']").each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const m = href.match(new RegExp("/cn/" + kind + "/([^/?#]+)"));
    if (!m || seen[m[1]]) return;
    if (kind === "actresses" && m[1] === "ranking") return;
    seen[m[1]] = 1;
    let name = a.text().trim().replace(/\s+/g, " ");
    if (!name || name.length > 30) { try { name = decodeURIComponent(m[1]); } catch (e) { name = m[1]; } }
    const img = a.find("img").first();
    const cover = img.attr("data-src") || img.attr("src") || "";
    items.push({ id: "/cn/" + kind + "/" + m[1], type: "url",
      link: BASE + "/" + kind + "/" + m[1], title: name,
      posterPath: cover || undefined, coverUrl: cover || undefined, mediaType: "movie" });
  });
  return items;
}
async function loadIndex(params, path, kind, stride) {
  if (filterPath(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + "/" + path + (pg > 1 ? "?page=" + pg : "");
  }, page, stride, function (html) { return parseIndex(html, kind); });
}
async function load_actresses(params) { return loadIndex(params, "actresses", "actresses", 2); }
async function load_actresses_ranking(params) { return loadIndex(params, "actresses/ranking", "actresses", 1); }
async function load_genres(params) { return loadIndex(params, "genres", "genres", 1); }
async function load_makers(params) { return loadIndex(params, "makers", "makers", 1); }


// 河北彩花入口: actress page (all versions kept, labeled by loadFilterList);
// genre/people taps still take precedence via filterPath.
async function load_kawakita_saika(params) {
  if (filterPath(params)) return loadFilterList(params);
  return loadFilterList({ peopleId: "/cn/actresses/河北彩花", page: (params && params.page) || 1 });
}

async function search(params) {
  if (filterPath(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return labelVersions(await fetchListPages(function (pg) {
    return BASE + "/search/" + encodeURIComponent(kw) + (pg > 1 ? "?page=" + pg : "");
  }, page));
}

// Dean Edwards packer unpack (player source is packed in detail page)
function unpackPacked(html) {
  const m = html.match(/\}\('((?:\\.|[^'\\])*)',(\d+),(\d+),'((?:\\.|[^'\\])*)'\.split\('\|'\)/);
  if (!m) return "";
  let p = m[1]; const a = Number(m[2]); let c = Number(m[3]);
  const k = m[4].split("|");
  const enc = function (n) { return n.toString(a); };
  const d = {};
  while (c--) { d[enc(c)] = k[c] || enc(c); }
  return p.replace(/\b\w+\b/g, function (w) { return d[w] || w; });
}

function extractStreams(html) {
  const text = html + "\n" + unpackPacked(html);
  const urls = [];
  const re = /https?:\/\/[^\s'"<>\\]+\.m3u8[^\s'"<>\\]*/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const u = m[0].replace(/\\+$/, "");
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  // playlist first, then others
  urls.sort(function (x, y) {
    return (y.indexOf("playlist") >= 0 ? 1 : 0) - (x.indexOf("playlist") >= 0 ? 1 : 0);
  });
  return urls;
}

// streams are quality variants (resolutions), label by URL
function qualityLabel(u, i) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  if (m) return m[1] + "p";
  if (/playlist\.m3u8/i.test(u)) return "自动画质";
  return "画质 " + (i + 1);
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

// Cache parsed quality streams so loadResource need not refetch the detail page.
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("missav:streams:v2:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set("missav:streams:v2:" + u, payload); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("missav:streams:v2:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
  } catch (e) {}
  return null;
}
function cachedStreams(link) { const o = cachedEntry(link); return o ? o.streams : null; }

// Brief synopsis for resource name (description must stay the quality
// group key). Shared by own/cross branches: previously only the cross
// branch appended it, so own/cached/CDN answers (incl. the 自动画质
// playlist entry) showed a bare "MissAV" with no synopsis.
// Rex also parses quality tokens out of the resource NAME: a "4K" genre
// tag inside the synopsis (SNOS-535) made every tier classify as 4K,
// swallowing the 720P/480P/360P groups in the player filter. Strip
// quality tokens from the brief so description stays the only group key.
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
function briefFromHtml(html, slug) {
  try {
    const $d = Widget.html.load(html); const inf = parseInfoRows($d);
    const pk = function(){ for (let i=0;i<arguments.length;i++){ const r=inf[arguments[i]]; if(r&&(r.value||(r.links[0]&&r.links[0].title))) return r.links[0]&&r.links[0].title?r.links[0].title:r.value; } return ""; };
    // 番号 must be a real code, never the raw slug/link: a foreign detail
    // URL passed as slug previously became "HTTPS://WWW.JAVRATE... 有码版".
    const slugSeg = String(slug || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop().toLowerCase();
    const codeM = String(pk("番号") || "").match(/([A-Za-z]{2,10})-(\d{2,6})/) ||
      slugSeg.replace(/-(uncensored-leak|uncensored|chinese-subtitle|english-subtitle)$/, "").match(/^([a-z]{2,10})-?(\d{2,6})$/);
    const code = codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "";
    const t = slugSeg;
    const typeLinks = ((inf["类型"] || inf["類型"] || {}).links || []).map(function(l){return l.href || "";}).join(" ");
    const unc = /uncensored/.test(t) || /uncensored-leak/.test(typeLinks) ||
      /UNCENSORED/i.test(String(pk("番号") || ""));
    const sub = /chinese-subtitle/.test(t);
    // 有码版 only when slug is a plain own-site code slug; unknown/foreign
    // slug gets no version label instead of a wrong 有码版.
    const knownSlug = /^[a-z]{2,10}-?\d{2,6}(-(uncensored-leak|uncensored|chinese-subtitle|english-subtitle))?$/.test(t);
    const label = unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : knownSlug ? "有码版" : "";
    const lines = [];
    if (code) lines.push("番号：" + code + (label ? "（" + label + "）" : ""));
    const title = ($d("h1").first().text() || $d("meta[property='og:title']").attr("content") || "").trim().replace(/\s+/g, " ");
    if (title) lines.push("标题：" + title);
    const mk = pk("发行商","發行商","厂商","廠商"); if (mk) lines.push("厂商：" + mk);
    const dr = pk("导演","導演") || $d("meta[property='og:video:director']").attr("content") || ""; if (dr) lines.push("导演：" + dr);
    const ac = pk("女优","女優","演员","演員"); if (ac) lines.push("女优：" + ac);
    const rd = (pk("发行日期","發行日期") || $d("meta[property='og:video:release_date']").attr("content") || "").slice(0,10); if (rd) lines.push("发片日期：" + rd);
    const dur = Number($d("meta[property='og:video:duration']").attr("content")) || 0;
    if (dur) lines.push("时长：" + fmtDuration(dur));
    const series = pk("系列"); if (series) lines.push("系列：" + series);
    const typeRow = inf["类型"] || inf["類型"];
    if (typeRow && typeRow.links.length) lines.push("类型：" + typeRow.links.map(function(l){return l.title;}).filter(Boolean).join("、"));
    const orig = pk("标题","標題"); if (orig && title.indexOf(orig) < 0) lines.push("原标题：" + orig);
    const tags = [];
    $d("a[href*='/cn/genres/'][class*='text-nord13']").each(function(){ const n=$d(this).text().trim().replace(/\s+/g," "); if(n&&n.length<=30&&tags.indexOf(n)<0) tags.push(n); });
    const labelTags = pk("标籤","标签","標籤");
    if (tags.length) lines.push("标签：" + tags.join("、"));
    else if (labelTags) lines.push("标签：" + labelTags);
    const desc = ($d("meta[property='og:description']").attr("content") || $d("meta[name='description']").attr("content") || "").replace(/https?:\/\/\S+/g, "").trim();
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("MissAV" + (code ? " · " + code + (label ? " " + label : "") : "") + (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "MissAV"; }
}


// Parse a master playlist URL into per-quality variant URLs.
async function variantsFromPlaylist(url) {
  try {
    // Playlist probe is non-essential (master itself plays as 自动画质):
    // cap at 4s and fall back to the master URL instead of hanging.
    const r = await withTimeout(Widget.http.get(url, { headers: HEADERS }), 4000, null);
    if (!r) return [url];
    const text = typeof r.data === "string" ? r.data : String(r.data || "");
    if (text.indexOf("#EXT-X-STREAM-INF") >= 0) {
      const dir = url.replace(/[^/]*$/, ""), origin = url.replace(/^(https?:\/\/[^/]+).*$/, "$1");
      const lines = text.split(/\r?\n/), out = [];
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim().indexOf("#EXT-X-STREAM-INF") !== 0) continue;
        const res = lines[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        let uri = "";
        for (let j = i + 1; j < lines.length; j++) { const t = lines[j].trim(); if (!t) continue; if (t.charAt(0) !== "#") uri = t; break; }
        if (!uri) continue;
        let u = /^https?:\/\//i.test(uri) ? uri : uri.indexOf("//") === 0 ? "https:" + uri : uri.charAt(0) === "/" ? origin + uri : dir + uri;
        if (res && !qualityNum(u)) u += (u.indexOf("?") >= 0 ? "&" : "?") + "q=" + res[2] + "p";
        out.push(u);
      }
      if (out.length) return out;
    }
  } catch (e) {}
  return [url];
}

// 番号 from Rex params: strip URLs and UUIDs first, otherwise a JavRate
// detail URL / UUID can false-match as a code (or poison the brief name).
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})\b/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
}

// Playback resources: one entry per quality, Rex groups/filters by description (720P/480P/360P).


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
    var raw = Widget.storage.get("missav:related:v1:" + link);
    var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    if (o && Array.isArray(o.items) && o.items.length &&
        Date.now() - o.t < 3600000) return o.items;
  } catch (e) {}
  return null;
}
function scheduleRelated(link, fetchFn) {
  var cached = cachedRelated(link);
  if (cached) return { done: true, items: cached };
  var key = "missav:related:v1:" + link;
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
  const key = "missav:codesearch:v1:" + code;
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
  const isDetail = /^https?:\/\/missav\.(media|mrst\.one)\//i.test(link);
  // Rex may pass videoUrl (own CDN playlist) as link, not the detail URL.
  const isCdn = /^https?:\/\/[^/]*(surrit|mrstcdn)[^/]*\/[^\s]*\.m3u8(\?|$)/i.test(link);
  // Only own detail/CDN links may use the stream cache. A foreign detail
  // link (e.g. JavRate) must go through cross-site 番号 answering; using
  // a cache entry keyed by that link returned the other site's playlist
  // with a URL-as-番号 brief (SNOS-535 screenshot).
  let streams = (isDetail || isCdn) ? cachedStreams(link) : null;
  if (streams && streams.some(function(u){ return /avking\.xyz/i.test(String(u && u.url || u)); })) streams = null;
  // Rex resource aggregation excludes the origin module (DIAG screenshots
  // 2026-12-25: own module only appears as videoUrl in 其他, other modules
  // answer into 1080P). Guide has no detail streamItems/resources field,
  // so answer cross-site by 番号 from seriesName, labeled by name.
  let crossCode = "";
  if (!isDetail && !isCdn && !streams) {
    const cp = codeFromParams(params, link);
    const hay = cp.hay;
    if (!cp.code) return [];
    crossCode = cp.code;
    try {
      const items = await codeSearchItems(crossCode, async function () { return parseList(await fetchHtml(BASE + "/search/" + encodeURIComponent(crossCode))); });
      const low = crossCode.toLowerCase();
      const wantSub = /中文字幕|中文|中字/.test(hay), wantUnc = !(/有碼|有码/.test(hay) && !/無碼|无码|uncensored/i.test(hay)) /* default: uncensored first */;
      const verOf = function (it) {
        const t = ((it.id||"") + " " + (it.link||"")).toLowerCase();
        const unc = /uncensored/.test(t), sub = /chinese-subtitle/.test(t);
        return { unc: unc, sub: sub, label: unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版" };
      };
      const score = function (it) {
        const t = ((it.id||"") + " " + (it.link||"") + " " + (it.title||"")).toLowerCase();
        if (t.indexOf(low) < 0) return -99; // score only orders versions; exact-code 有码版 must stay (both versions kept)
        const v = verOf(it); let sc = 0;
        if (wantUnc && v.unc) sc += 6;
        if (wantSub && v.sub) sc += 4;
        if (wantUnc && !v.unc) sc -= 2;
        if (wantUnc && v.unc && !v.sub) sc += 0.5; // 无码版 before 无码中字版 by default
        if (wantUnc && !v.unc && v.sub) sc += 0.5; // 中文字幕版 before 有码版
        if ((it.id||"").toLowerCase() === low) sc += 0.1;
        return sc;
      };
      const hits = items.map(function(it){return {it:it,sc:score(it),v:verOf(it)};})
        .filter(function(x){return x.sc>-99;}).sort(function(a,b){return b.sc-a.sc;});
      // dedupe by version label, keep best per version, max 3 versions
      const seenV = {}, versions = [];
      hits.forEach(function(h){ if (!seenV[h.v.label] && versions.length < 3) { seenV[h.v.label]=1; versions.push(h); } });
      if (!versions.length) return [];
      // Expand versions in parallel (max 3); Promise.all keeps the
      // versions order (uncensored-first scoring above unchanged), and
      // one version failing returns [] without losing the others.
      const expandVersion = async function (h) {
        try {
          const out = [];
          // Stream-cache hit (5 min): answer without refetching the
          // detail page; only a master-only cache still probes the
          // playlist for tiers (small file vs 300KB detail page).
          const hit = cachedEntry(h.it.link);
          if (hit && hit.streams && hit.streams.length) {
            let st0 = hit.streams;
            const pl0 = st0.filter(function (u) { return /playlist\.m3u8/.test(u); })[0];
            if (pl0 && !st0.some(function (u) { return qualityNum(u) > 0; })) {
              const vars0 = await variantsFromPlaylist(pl0);
              if (vars0.length) st0 = vars0;
            }
            const brief0 = sanitizeBrief(hit.briefName || "") ||
              ("MissAV · " + crossCode + " " + h.v.label);
            st0.filter(function (u) { return qualityNum(u) > 0; })
              .sort(function (x, y) { return qualityNum(y) - qualityNum(x); })
              .forEach(function (u) { out.push({ name: brief0, url: u,
                description: qualityNum(u) + "P",
                customHeaders: { Referer: h.it.link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" }); });
            if (out.length) return out;
          }
          const dHtml = await fetchHtml(h.it.link);
          let st = extractStreams(dHtml);
          // Brief synopsis appended to resource name (description must stay
          // the quality group key); panel then shows more than name+URL.
          const briefName = briefFromHtml(dHtml, h.it.id || h.it.link);
          const durSec = Number((dHtml.match(/og:video:duration"[^>]*content="(\d+)"/) || dHtml.match(/content="(\d+)"[^>]*og:video:duration/) || [])[1]) || 0;
          const pl = st.filter(function(u){return /playlist\.m3u8/.test(u);})[0];
          if (pl) { const vars = await variantsFromPlaylist(pl); if (vars.length) st = vars; }
          if (st.length) { cacheStreams(h.it.link, st, briefName); cacheStreamUrls(st, briefName); }
          st.filter(function(u){return qualityNum(u)>0;})
            .sort(function(x,y){return qualityNum(y)-qualityNum(x);})
            .forEach(function(u){ out.push({ name: briefName, url: u,
              description: qualityNum(u) + "P", duration: durSec || undefined,
              customHeaders: { Referer: h.it.link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" }); });
          return out;
        } catch (e) { return []; }
      };
      const perVersion = await Promise.all(versions.map(expandVersion));
      return perVersion.reduce(function (acc, arr) { return acc.concat(arr); }, []);
    } catch (e) { return []; }
  }
  let briefName = sanitizeBrief((isDetail || isCdn) ? ((cachedEntry(link) || {}).briefName || "") : "");
  if (/^MissAV · https?:\/\//i.test(briefName)) briefName = "";
  // Streams in hand but brief missing: play now with the fallback
  // name instead of refetching the detail page just for the brief.
  if (isDetail && !streams) {
    try {
      const dHtml = await fetchHtml(link, 15000);
      if (!streams) streams = extractStreams(dHtml);
      if (!briefName) briefName = briefFromHtml(dHtml, (link.match(/\/cn\/([a-z0-9-]+)/i) || [])[1] || "");
      if (streams && streams.length) { cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName); }
    } catch (e) {}
  }
  if (!streams && isCdn) {
    streams = await variantsFromPlaylist(link);
    if (streams.length) cacheStreamUrls(streams, briefName);
  }
  // No 番号-search brief recovery: a missing brief falls back to the
  // site-name fallback below instead of blocking playback on search.
  if (!streams) streams = [];
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || (crossCode ? "MissAV · " + crossCode : "MissAV"), url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" };
  });
}


// Detail info rows: <div class="...text-secondary"><span>发行日期:</span> value/links</div>
function parseInfoRows($) {
  const info = {};
  $("div[class*='text-secondary']").each(function () {
    const row = $(this);
    const label = row.children("span").first().text().trim().replace(/[:：]$/, "");
    if (!label || label.length > 8 || info[label]) return;
    const links = [];
    row.find("a").each(function () {
      const a = $(this);
      links.push({ href: a.attr("href") || "", title: a.text().trim().replace(/\s+/g, " ") });
    });
    const time = row.find("time").first();
    let value = (time.attr("datetime") || "").slice(0, 10);
    if (!value) {
      value = row.text().trim().replace(/\s+/g, " ");
      if (value.indexOf(label) === 0) value = value.slice(label.length).replace(/^[:：]\s*/, "");
    }
    info[label] = { value: value, links: links };
  });
  return info;
}

function fmtDuration(sec) {
  sec = Number(sec) || 0;
  if (!sec) return "";
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), ss = sec % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return (h ? h + ":" : "") + mm + ":" + String(ss).padStart(2, "0");
}

// Stills: player seek thumbnails (.../seek/_N.jpg, single frames) sampled evenly.
function extractStills(html, cover) {
  const text = html.replace(/\\\//g, "/");
  const urls = []; const seen = {};
  const re = /https?:\/\/[^\s'"<>\\]+\/seek\/_\d+\.jpg/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (!seen[m[0]]) { seen[m[0]] = 1; urls.push(m[0]); }
  }
  urls.sort(function (a, b) {
    return Number((a.match(/_(\d+)\.jpg/) || [])[1] || 0) - Number((b.match(/_(\d+)\.jpg/) || [])[1] || 0);
  });
  const picked = [];
  const want = Math.min(8, urls.length);
  for (let i = 0; i < want; i++) {
    const u = urls[Math.floor((i + 0.5) * urls.length / want)];
    if (u && picked.indexOf(u) < 0) picked.push(u);
  }
  const out = cover ? [cover] : [];
  for (const u of picked) if (out.indexOf(u) < 0) out.push(u);
  return out;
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
  return /^(無碼|无码)(破解|流出|解放|影片)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) || /^(un)?censored$/i.test(t) ||
    /^(chinese\s+subtitle|subtitle\s+chinese)$/i.test(t);
}
// Structured 无码 signals beyond title/description/tags text (verified live
// on cjod-551-uncensored-leak vs cjod-551: title/description carry no 无码
// word). All scoped to this film:
//  - slug suffix -uncensored-leak; 番号 suffix -UNCENSORED-LEAK
//  - 类型 info row linking /cn/uncensored-leak (link text 无码流出)
//  - badge span (absolute bottom-1 left-1 bg-blue-800, text 无码影片)
//    inside an anchor pointing at this slug
// Never scan the whole page: nav menus carry 无码影片 text and
// /cn/uncensored-leak links, and the related-cards JS template carries the
// badge span, on EVERY detail page including censored ones.
function hasUncensoredSignal($, slug, code, info) {
  if (/-uncensored(-leak)?$/i.test(slug || "")) return true;
  if (/-uncensored(-leak)?$/i.test(String(code || "").trim())) return true;
  const typeRow = info && (info["类型"] || info["類型"]);
  if (typeRow) {
    if (/无码流出|無碼流出/.test(typeRow.value || "")) return true;
    for (const l of typeRow.links || []) {
      if (/\/cn\/uncensored-leak\/?$/.test(l.href || "")) return true;
      if (/^(无码|無碼)(流出|影片)?$/.test((l.title || "").trim())) return true;
    }
  }
  let badge = false;
  const selfHref = new RegExp("/cn/" + slug + "/?$");
  $("a[href*='/cn/" + slug + "']").each(function () {
    if (badge || !selfHref.test($(this).attr("href") || "")) return;
    $(this).find("span[class*='bottom-1'][class*='left-1']").each(function () {
      if (/^(无码影片|無碼影片)$/.test($(this).text().trim())) badge = true;
    });
  });
  return badge;
}
function prependFrontGenres(genreItems, text, ids, opts) {
  const t = String(text || "");
  const front = [];
  if ((opts && opts.uncensored) || /無碼|无码|uncensored/i.test(t)) front.push({ id: ids.uncensored, title: "无码" });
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
  link = String(link || "").trim();
  // Foreign detail link (other module's page): never fetch/cache it as
  // MissAV — that poisoned the stream cache with the other site's
  // playlist and a URL-as-番号 brief. Bare own slug is still accepted.
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/missav\.(media|mrst\.one)\//i.test(link)) {
    throw new Error("不是 MissAV 详情链接");
  }
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(link)) link = BASE + "/" + link.toLowerCase();
  const legacy = resolveIndexPath(link, "");
  if (legacy) link = "https://missav.media" + encodeURI(safeDecode(legacy));
  const idx = link.match(/\/cn\/(actresses|genres|makers|directors)\/([^/?#]+)/);
  // Front-tag category/search ids also land here if Rex passes the id as link.
  const cat = link.match(/\/cn\/(uncensored-leak|chinese-subtitle|search\/[^/?#]+)\/?(?:[?#]|$)/);
  if ((idx && idx[2] !== "ranking") || cat) {
    const listHtml = await fetchHtml(link, 9000);
    let name, listId;
    if (idx && idx[2] !== "ranking") {
      name = idx[2]; try { name = decodeURIComponent(idx[2]); } catch (e) {}
      listId = "/cn/" + idx[1] + "/" + idx[2];
    } else {
      listId = "/cn/" + cat[1];
      name = { "uncensored-leak": "无码", "chinese-subtitle": "中文字幕" }[cat[1]] ||
        safeDecode(cat[1].replace(/^search\//, ""));
    }
    const children = labelVersions(parseList(listHtml));
    // Rex video detail renders relatedItems; childItems alone is only
    // documented for music albumList, so provide both.
    return { id: listId, type: "url", link: link, title: name,
      mediaType: "movie", description: name + " 的影片列表",
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link, 15000);
  const $ = Widget.html.load(html);
  const slug = (link.match(/\/cn\/([a-z0-9-]+)/i) || [])[1] || "";
  const title = ($("h1").first().text() || $("meta[property='og:title']").attr("content") || slug).trim();
  const cover = $("meta[property='og:image']").attr("content") || "";
  const desc = ($("meta[property='og:description']").attr("content") || "").trim();
  const streams = extractStreams(html);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录或站点结构已变化）");
  cacheStreams(link, streams); cacheStreamUrls(streams);
  const info = parseInfoRows($);
  const pick = function () {
    for (let i = 0; i < arguments.length; i++) {
      const r = info[arguments[i]];
      if (r && (r.value || (r.links[0] && r.links[0].title))) return r.links[0] && r.links[0].title ? r.links[0].title : r.value;
    }
    return "";
  };
  const codeRaw = pick("番号");
  const codeM2 = String(codeRaw || slug).match(/([A-Za-z]{2,10})-(\d{2,6})/);
  const code = codeM2 ? (codeM2[1] + "-" + codeM2[2]).toUpperCase() : codeRaw;
  const releaseDate = (pick("发行日期", "發行日期") ||
    $("meta[property='og:video:release_date']").attr("content") || "").slice(0, 10);
  const maker = pick("发行商", "發行商", "厂商", "廠商");
  const director = pick("导演", "導演") || $("meta[property='og:video:director']").attr("content") || "";
  const series = pick("系列");
  const label = pick("标籤", "标签", "標籤");
  const origTitle = pick("标题", "標題");
  const durationSec = Number($("meta[property='og:video:duration']").attr("content")) || 0;
  // Cast: Rex detail field is peoples [{id,title,avatar,role}].
  const peoples = []; const seenPeople = {}; const actressHrefs = [];
  $("a[href*='/cn/actresses/'][class*='text-nord13']").each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const m = href.match(/\/cn\/actresses\/([^/?#]+)/);
    if (!m || m[1] === "ranking" || seenPeople[m[1]]) return;
    const name = a.text().trim().replace(/\s+/g, " ");
    if (!name || name.length > 30) return;
    seenPeople[m[1]] = 1;
    actressHrefs.push(href);
    peoples.push({ id: "/cn/actresses/" + m[1], title: name, role: "女优" });
  });
  // Director(s) after actresses, role 导演. Detail row links to
  // /cn/directors/<name> (verified live); id is that path so peopleId
  // click opens the director's film list. No link -> search-path id.
  const dirRow = info["导演"] || info["導演"];
  const dirLinks = (dirRow && dirRow.links) || [];
  let dirAdded = false;
  for (const dl of dirLinks) {
    const dm = (dl.href || "").match(/\/cn\/directors\/([^/?#]+)/);
    const dname = (dl.title || "").trim();
    if (!dname || dname.length > 30) continue;
    const did = dm ? "/cn/directors/" + dm[1] : "/cn/search/" + dname;
    if (seenPeople[did]) continue;
    seenPeople[did] = 1;
    peoples.push({ id: did, title: dname, role: "导演" });
    dirAdded = true;
  }
  if (!dirAdded && director && director.length <= 30 && !seenPeople["/cn/search/" + director]) {
    peoples.push({ id: "/cn/search/" + director, title: director, role: "导演" });
  }
  // Genres/tags: Rex detail fields genreItems [{id,title}] + genreTitle.
  let genreItems = []; const seenGenre = {};
  $("a[href*='/cn/genres/'][class*='text-nord13']").each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const m = href.match(/\/cn\/genres\/([^/?#]+)/);
    if (!m || seenGenre[m[1]]) return;
    const name = a.text().trim().replace(/\s+/g, " ");
    if (!name || name.length > 30) return;
    seenGenre[m[1]] = 1;
    genreItems.push({ id: "/cn/genres/" + m[1], title: name });
  });
  // Front tags 无码/有码/中文字幕 from title/description/info/tags text,
  // plus structured 无码 signals (slug/番号 suffix, 类型 row
  // /cn/uncensored-leak link, self-anchor 无码影片 badge).
  // Ids are clickable list paths: category pages for 无码/中文字幕, site
  // search path for 有码 (no category page); resolver accepts all three.
  genreItems = prependFrontGenres(genreItems, [
    title, desc, origTitle, label, series,
    $("meta[name='keywords']").attr("content") || "",
    Object.keys(info).map(function (k) { return info[k].value; }).join(" "),
    genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/cn/uncensored-leak",
    censored: "/cn/search/有码",
    subtitle: "/cn/chinese-subtitle"
  }, { uncensored: hasUncensoredSignal($, slug, code, info) });
  // Related: first actress's other films (+ her avatar from the same page).
  // Detail-page recommendations are JS-loaded (no server cards), so on failure
  // fall back to the maker's list. Extra requests must not break the detail.
  // Subtitles on MissAV are burned into a separate version, not a track:
  // verified 2026-12-25 (apgh-062-chinese-subtitle) master playlist has
  // no EXT-X-MEDIA (CLOSED-CAPTIONS=NONE), page/unpacked player has no
  // vtt/srt/track; the 中文字幕 version is its own slug
  // <base>-chinese-subtitle, linked from the normal detail page.
  // Surface it as the first related item so it is one tap away.
  const isChineseSub = /-chinese-subtitle$/i.test(slug);
  const baseSlug = slug.replace(/-(chinese-subtitle|english-subtitle|uncensored-leak)$/i, "");
  const chineseSlug = baseSlug + "-chinese-subtitle";
  // Same-番号 versions merged as front related entries （无码/中字/普通）:
  // search the 番号, label by slug suffix, include self marked 当前 so both
  // versions show (excluding self left only the other version visible).
  // Related (actress/maker page), same-番号 version search and playlist
  // variant expansion only depend on the parsed detail page, not on each
  // other: run them in parallel and merge in the original order below.
  // Inside related, maker stays a fallback for the actress page (serial).
  // Actress/maker related: background fetch, never awaited for the
  // first screen (see scheduleRelated). Starts now so it can finish
  // alongside the version search + playlist probe.
  const makerHref = (((info["发行商"] || info["發行商"] || info["厂商"] || info["廠商"] || {}).links || [])[0] || {}).href || "";
  const relatedState = scheduleRelated(link, async function () {
    const urls = [actressHrefs[0], makerHref].filter(Boolean).map(function (u) {
      return /^https?:\/\//i.test(u) ? u : "https://missav.media" + (u.charAt(0) === "/" ? u : "/" + u);
    });
    for (const u of urls) {
      try {
        const items = labelVersions(parseList(await fetchHtml(u, 12000)))
          .filter(function (it) { return it.id !== slug; }).slice(0, 24);
        if (items.length) return items;
      } catch (e) {}
    }
    return [];
  });
  const relatedPromise = Promise.resolve([]);
  const versionPromise = (async function () {
    let versionItems = [];
    const codeM = String(code || slug).match(/([A-Za-z]{2,10})-(\d{2,6})/);
    if (codeM) {
      const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase(), vLow = vCode.toLowerCase();
      try {
        const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(BASE + "/search/" + encodeURIComponent(vCode))); });
        const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "普通版": 3 };
        const seenV = {};
        versionItems = found.filter(function (it) {
          return ((it.id || "") + " " + (it.link || "")).toLowerCase().indexOf(vLow) >= 0;
        }).map(function (it) {
          const t = ((it.id || "") + " " + (it.link || "")).toLowerCase();
          const unc = /uncensored/.test(t), sub = /chinese-subtitle/.test(t);
          const label = unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版（烧录字幕）" : "有码版";
          return Object.assign({}, it, { title: vCode + " " + label + (it.id === slug ? "（当前）" : ""), _ord: order[label.replace("（烧录字幕）", "").replace("有码版", "普通版")] });
        }).filter(function (it) {
          const k = it.title; if (seenV[k]) return false; seenV[k] = 1; return true;
        }).sort(function (a, b) { return a._ord - b._ord; }).slice(0, 4)
          .map(function (it) { delete it._ord; return it; });
      } catch (e) { versionItems = []; }
    }
    return versionItems;
  })();
  const tierPromise = (async function () {
    let tierUrls = streams.filter(function (u) { return qualityNum(u) > 0; });
    try {
      const master = streams.filter(function (u) { return /playlist\.m3u8/i.test(u); })[0];
      if (master) {
        const vars = (await variantsFromPlaylist(master)).filter(function (u) { return qualityNum(u) > 0; });
        if (vars.length > tierUrls.length) tierUrls = vars;
      }
    } catch (e) {}
    return tierUrls;
  })();
  // Each non-essential branch capped at 4s: the slowest one no longer
  // drags the whole detail (probe timeout keeps the streams already
  // parsed from the page; related/version degrade to empty).
  const parallelResults = await Promise.all([
    withTimeout(relatedPromise, 4000, []),
    withTimeout(versionPromise, 4000, []),
    withTimeout(tierPromise, 4000,
      streams.filter(function (u) { return qualityNum(u) > 0; }))
  ]);
  let relatedItems = relatedNow(relatedState, parallelResults[0]);
  const versionItems = parallelResults[1];
  let tierUrls = parallelResults[2];
  if (versionItems.length) {
    const vIds = {}; versionItems.forEach(function (it) { vIds[it.id] = 1; });
    relatedItems = versionItems.concat(relatedItems.filter(function (it) { return !vIds[it.id]; }));
  } else if (!isChineseSub && html.indexOf("/cn/" + chineseSlug) >= 0) {
    relatedItems = [{
      id: chineseSlug, type: "url",
      link: "https://missav.media/cn/" + chineseSlug,
      title: code + " 中文字幕版（烧录字幕）",
      posterPath: cover, coverUrl: cover, mediaType: "movie"
    }].concat(relatedItems.filter(function (it) { return it.id !== chineseSlug; }));
  }
  const head = [];
  if (code) head.push("番号：" + code);
  if (isChineseSub) head.push("字幕：中文字幕（烧录）");
  if (maker) head.push("厂商：" + maker);
  if (director) head.push("导演：" + director);
  if (series) head.push("系列：" + series);
  if (label) head.push("标签：" + label);
  if (releaseDate) head.push("发片日期：" + releaseDate);
  if (durationSec) head.push("时长：" + fmtDuration(durationSec));
  if (origTitle && title.indexOf(origTitle) < 0) head.push("原标题：" + origTitle);
  const cleanDesc = desc.replace(/https?:\/\/\S+/g, "").trim();
  const description = head.join("\n") + (cleanDesc ? "\n\n" + cleanDesc : "");
  const briefName = briefFromHtml(html, slug);
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  // Trial (2026-12-25): episodeItems one season per quality tier (same
  // season/episode was deduped by Rex to a single item). Cross-site
  // loadResource kept for now.
  tierUrls = tierUrls.sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const episodeItems = (tierUrls.length ? tierUrls : [streams[0]]).map(function (u, i) {
    const q = qualityNum(u);
    return {
      id: slug + "-1" + (q ? "-" + q : ""), type: "url", link: link,
      title: q ? "正片 " + q + "P" : "正片",
      season: i + 1, episode: 1, videoUrl: u, playerType: "app", description: description, duration: durationSec || undefined,
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
    };
  });
  return {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: extractStills(html, cover),
    description: description, mediaType: "movie",
    releaseDate: releaseDate || undefined,
    duration: durationSec || undefined,
    durationText: durationSec ? fmtDuration(durationSec) : undefined,
    genreItems: genreItems.length ? genreItems : undefined,
    genreTitle: genreItems.length ? genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    peoples: peoples.length ? peoples : undefined,
    relatedItems: relatedItems.length ? relatedItems : undefined,
    videoUrl: tierUrls[0] || streams[0], playerType: "app",
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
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
