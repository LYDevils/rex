// Rex module: 123AV (24av.fans primary, 123av.online / 123av.com fallback) - public pages only
// Verified live 2026-12-25 from public pages: /cn list cards (div.card),
// /cn/search?keyword=, detail .watch__info rows, player episodes JSON in
// x-data (embed https://sadie-shop.site/e/<hash>), stream API
// GET https://sadie-shop.site/stream?id=<hash> -> media.stream (m3u8 master).
var WidgetMetadata = {
  id: "com.mia.123av",
  title: "123AV",
  version: "1.0.19",
  detailCacheDuration: 30,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "123AV 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://123av.online",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-b4", title: "无码", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-leaked-b4", title: "无码泄露", functionName: "load_uncensored_leaked", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "新发布", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "recent-b4", title: "最近添加", functionName: "load_recent", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hot-b4", title: "热门", functionName: "load_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "today-hot-b4", title: "今日热门", functionName: "load_today_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "week-hot-b4", title: "本周热门", functionName: "load_week_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "month-hot-b4", title: "本月热门", functionName: "load_month_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored-b4", title: "有码", functionName: "load_censored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "fc2-b4", title: "FC2", functionName: "load_fc2", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "heyzo-b4", title: "HEYZO", functionName: "load_heyzo", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "1pondo-b4", title: "一本道", functionName: "load_1pondo", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tokyo-hot-b4", title: "东京热", functionName: "load_tokyo_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "caribbeancom-b4", title: "Caribbeancom", functionName: "load_caribbeancom", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "10musume-b4", title: "10musume", functionName: "load_10musume", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "s-cute-b4", title: "S-CUTE", functionName: "load_s_cute", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pacopacomama-b4", title: "pacopacomama", functionName: "load_pacopacomama", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "xxx-av-b4", title: "XXX-AV", functionName: "load_xxx_av", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "siro-b4", title: "SIRO", functionName: "load_siro", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "luxu-b4", title: "LUXU", functionName: "load_luxu", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "gana-b4", title: "GANA", functionName: "load_gana", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ara-b4", title: "ARA", functionName: "load_ara", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "prestige-premium-b4", title: "PRESTIGE PREMIUM", functionName: "load_prestige_premium", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "actresses-b4", title: "女优一览", functionName: "load_actresses", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "genres-b4", title: "类别", functionName: "load_genres", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "makers-b4", title: "制作商", functionName: "load_makers", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "series-b4", title: "系列", functionName: "load_series", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://123av.online/cn";
// 123av.online verified 403-blocked 2026-12-29 (25-byte block page)
// while 24av.fans / 123av.com answer 200, so fans is the primary
// mirror; the rest are sequential fallback only.
var MIRRORS = ["24av.fans", "123av.online", "123av.com"];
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
// 15s. Only the primary mirror page is fetched; other mirrors are
// a sequential fallback on failure / short / CF page only -- never
// dual-mirror parallel.
function httpGetTimeout(url, headers, ms) {
  return raceTimeout(Widget.http.get(url, { headers: headers }), ms || 8000);
}

async function fetchHtml(url, referer, timeoutMs) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const hostM = String(url).match(/^https?:\/\/(123av\.online|24av\.fans|123av\.com)(\/.*)?$/i);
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
      const r = await httpGetTimeout(u, headers, slice);
      const text = typeof r.data === "string" ? r.data : String(r.data || "");
      lastText = text;
      if (text.length > 500 && !/Just a moment|Attention Required|cf-challenge/i.test(text)) {
        if (hostM) lastGoodMirror = (u.match(/^https?:\/\/([^/]+)/) || [])[1] || lastGoodMirror;
        return text;
      }
    } catch (e) { lastErr = e; }
  }
  if (lastText) return lastText;
  throw lastErr || new Error("123AV 页面获取失败");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("div.card").each(function () {
    const card = $(this);
    const a = card.find("a.card__link[href*='/v/']").first();
    const href = a.attr("href") || card.find("a[href*='/v/']").first().attr("href") || "";
    const m = href.match(/\/v\/([^/?#]+)/);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    const img = card.find("img.card__img").first();
    const cover = img.attr("src") || img.attr("data-src") || "";
    const title = cleanText(a.text() || img.attr("alt") || m[1].toUpperCase());
    const durText = card.find("span.card__dur").first().text().trim();
    const item = {
      id: m[1], type: "url", link: BASE + "/v/" + m[1],
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    };
    if (/-uncensored(-leaked)?$/i.test(m[1])) {
      item.genreItems = [{ id: "/cn/uncensored-leaked", title: "无码" }];
      item.genreTitle = "无码";
    }
    items.push(item);
  });
  if (!items.length) {
    // Mirror domains (123av.online) rename/prefix CSS classes like
    // jable.space did, so div.card matches nothing and Rex categories
    // flash then disappear. Fall back to bare /v/ anchors.
    $("a[href*='/v/']").each(function () {
      const a = $(this);
      const href = a.attr("href") || "";
      const m = href.match(/\/v\/([^/?#]+)/);
      if (!m || seen[m[1]]) return;
      const img = a.find("img").first();
      let cover = img.attr("src") || img.attr("data-src") || "";
      if (!cover && img.attr("srcset")) cover = img.attr("srcset").split(",")[0].trim().split(/\s+/)[0];
      let title = cleanText(a.attr("title") || img.attr("alt") || a.text());
      title = title.replace(/\s*\d{1,2}:\d{2}(:\d{2})?\s*$/, "").trim();
      if (!title) title = m[1].toUpperCase();
      seen[m[1]] = 1;
      const item = {
        id: m[1], type: "url", link: BASE + "/v/" + m[1],
        title: title, posterPath: cover, coverUrl: cover, mediaType: "movie"
      };
      if (/-uncensored(-leaked)?$/i.test(m[1])) {
        item.genreItems = [{ id: "/cn/uncensored-leaked", title: "无码" }];
        item.genreTitle = "无码";
      }
      items.push(item);
    });
  }
  return items;
}

// Keep every version in lists (Mia chooses): same-番号 censored /
// uncensored-leaked / chinese-subtitle entries all stay, labeled.
function labelVersions(items) {
  const list = items || [];
  const baseOf = function (it) {
    const slug = String(it.id || "").toLowerCase()
      .replace(/-(uncensored-leaked|uncensored|chinese-subtitle|english-subtitle)$/, "");
    const cm = slug.match(/^([a-z]{2,10})-?(\d{2,6})$/);
    return cm ? cm[1] + "-" + cm[2] : slug;
  };
  const counts = {};
  list.forEach(function (it) { const k = baseOf(it); if (k) counts[k] = (counts[k] || 0) + 1; });
  list.forEach(function (it) {
    const slug = String(it.id || "").toLowerCase();
    let label = "";
    if (/-uncensored(-leaked)?($|-)/.test(slug) || it.genreTitle === "无码") label = "无码版";
    else if (/-chinese-subtitle($|-)/.test(slug) || /中文字幕/.test(it.title || "")) label = "中文字幕版";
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
// page (verified locally via mirror), so each Rex page merges
// LIST_PAGES=4 site pages (Rex page N -> site
// pages 4N-3..4N, no overlap when paging), deduped by id/link, never
// truncated. Index lists pass their own stride (actresses ~29/page
// -> 2; series 41, makers 59, genres 538 on one page -> 1, already
// ~50 or more). Later pages failing/empty (end of list) degrade to
// what loaded; the first page of a batch failing, or Rex page 1
// parsing empty, throws explicitly. Rex page >1 with an empty/404
// first site page is end-of-list ([]).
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
  let firstList;
  try { firstList = parse(await fetchHtml(urlForPage(first), null, 12000)); }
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
    try { return parse(await fetchHtml(urlForPage(pg), null, extraMs)); }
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

// Rex genre/peoples click: list entry receives genreId/peopleId params,
// NOT loadDetail(link). Ids are site paths (/cn/actresses/<slug>,
// /cn/genres|makers|series|tags/<slug>, front-tag /cn/censored,
// /cn/uncensored-leaked, /cn/search/<kw>); legacy forms also accepted.
// No fallback to the entry's own list: unresolvable/empty throws.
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
function resolveFilterUrl(params, pageOverride) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  const page = Number(pageOverride) || Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let path = "";
  let m = v.match(/^\/?(?:cn\/)?search\/(.+?)\/?$/i) || v.match(/^search[:\/](.+)$/i);
  if (m) {
    return BASE + "/search?keyword=" + encodeURIComponent(safeDecode(m[1])) +
      (page > 1 ? "&page=" + page : "");
  }
  if ((m = v.match(/^\/?(?:cn\/)?(actresses|genres|makers|series|tags)\/([^/]+)\/?$/i))) {
    path = "/cn/" + m[1].toLowerCase() + "/" + m[2];
  } else if ((m = v.match(/^\/?(?:cn\/)?(censored|uncensored|uncensored-leaked)\/?$/i))) {
    path = "/cn/" + m[1].toLowerCase();
  } else if ((m = v.match(/^(actresses|genres|makers|series|tags)[:\/](.+)$/i))) {
    path = "/cn/" + m[1].toLowerCase() + "/" + m[2];
  } else if ((m = v.match(/^(?:genre|tag)[:\/](.+)$/i))) path = "/cn/genres/" + m[1];
  else if ((m = v.match(/^(?:people|person|actress)[:\/](.+)$/i))) path = "/cn/actresses/" + m[1];
  else if (v.charAt(0) !== "/") path = (f.kind === "people" ? "/cn/actresses/" : "/cn/genres/") + v;
  if (!path) throw new Error("无法识别的分类/女优标识：" + f.value);
  return "https://123av.online" + encodeURI(safeDecode(path)) + (page > 1 ? "?page=" + page : "");
}
async function loadFilterList(params) {
  const page = Number(params.page) || 1;
  return labelVersions(await fetchListPages(function (pg) {
    return resolveFilterUrl(params, pg);
  }, page));
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/new";
  const page = Number(params.page) || 1;
  const sep = path.indexOf("?") >= 0 ? "&" : "?";
  return labelVersions(await fetchListPages(function (pg) {
    return BASE + path + (pg > 1 ? sep + "page=" + pg : "");
  }, page));
}
function catalogFn(path) {
  return async function (params) { return loadCatalog(Object.assign({}, params, { path: path })); };
}
var load_new = catalogFn("/new");
var load_recent = catalogFn("/recent");
var load_hot = catalogFn("/hot");
var load_today_hot = catalogFn("/all?sort=today");
var load_week_hot = catalogFn("/all?sort=week");
var load_month_hot = catalogFn("/all?sort=month");
var load_censored = catalogFn("/censored");
var load_uncensored = catalogFn("/uncensored");
var load_uncensored_leaked = catalogFn("/uncensored-leaked");
var load_fc2 = catalogFn("/makers/fc2");
var load_heyzo = catalogFn("/makers/heyzo");
var load_1pondo = catalogFn("/makers/1pondo");
var load_tokyo_hot = catalogFn("/makers/tokyo-hot");
var load_caribbeancom = catalogFn("/makers/caribbeancom");
var load_10musume = catalogFn("/makers/10musume");
var load_s_cute = catalogFn("/makers/s-cute");
var load_pacopacomama = catalogFn("/makers/pacopacomama");
var load_xxx_av = catalogFn("/makers/xxx-av");
var load_siro = catalogFn("/tags/siro");
var load_luxu = catalogFn("/tags/259luxu");
var load_gana = catalogFn("/tags/200gana");
var load_ara = catalogFn("/tags/261ara");
var load_prestige_premium = catalogFn("/tags/prestige-premium");

// Index pages (actresses/genres/makers/series): entries link to a list
// page; loadDetail turns that list page into childItems (second level).
function parseIndex(html, kind) {
  const $ = Widget.html.load(html);
  const items = []; const seen = {};
  const scoped = $("a.gchip[href*='/cn/" + kind + "/'], a.srow[href*='/cn/" + kind +
    "/'], a.actress__name[href*='/cn/" + kind + "/']");
  (scoped.length ? scoped : $("a[href*='/cn/" + kind + "/']")).each(function () {
    const a = $(this); const href = a.attr("href") || "";
    const m = href.match(new RegExp("/cn/" + kind + "/([^/?#]+)"));
    if (!m || seen[m[1]]) return;
    let name = cleanText(a.find(".gchip__name, .srow__name, .actress__name").first().text() || a.text());
    name = name.replace(/\s+[\d,]+$/, "");
    if (!name || name.length > 40) return;
    seen[m[1]] = 1;
    const img = a.find("img").first();
    let cover = img.attr("src") || img.attr("data-src") || "";
    if (!cover) {
      const bg = (a.attr("style") || "").match(/url\(['"]?([^'")]+)['"]?\)/);
      if (bg) cover = bg[1];
    }
    items.push({ id: "/cn/" + kind + "/" + m[1], type: "url",
      link: BASE + "/" + kind + "/" + m[1], title: name,
      posterPath: cover || undefined, coverUrl: cover || undefined, mediaType: "movie" });
  });
  // Actress index: name link and avatar link are separate anchors.
  if (kind === "actresses") {
    const avatars = {};
    $("a.actress__avatar[href*='/cn/actresses/']").each(function () {
      const a = $(this);
      const m = (a.attr("href") || "").match(/\/cn\/actresses\/([^/?#]+)/);
      const bg = (a.attr("style") || "").match(/url\(['"]?([^'")]+)['"]?\)/);
      if (m && bg) avatars[m[1]] = bg[1];
    });
    items.forEach(function (it) {
      const slug = it.id.split("/").pop();
      if (avatars[slug] && !it.posterPath) { it.posterPath = avatars[slug]; it.coverUrl = avatars[slug]; }
    });
  }
  return items;
}
async function loadIndex(params, kind, stride) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + "/" + kind + (pg > 1 ? "?page=" + pg : "");
  }, page, stride, function (html) { return parseIndex(html, kind); });
}
async function load_actresses(params) { return loadIndex(params, "actresses", 2); }
async function load_genres(params) { return loadIndex(params, "genres", 1); }
async function load_makers(params) { return loadIndex(params, "makers", 1); }
async function load_series(params) { return loadIndex(params, "series", 1); }


// 河北彩花入口: fixed search keyword; genre/people taps still take
// precedence because search() checks filter params first.
async function load_kawakita_saika(params) {
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return labelVersions(await fetchListPages(function (pg) {
    return BASE + "/search?keyword=" + encodeURIComponent(kw) +
      (pg > 1 ? "&page=" + pg : "");
  }, page));
}

// Detail player episodes: x-data="player(JSON.parse('[{\"url\":\"https:
// \\/\\/sadie-shop.site\\/e\\/<hash>?poster=...\"}]'), ...)" — extract the
// embed hashes (unescaping \/ and \u0022), then the embed's own stream
// API returns the m3u8 master. Multiple episodes = multiple embeds.
function extractEmbeds(html) {
  const text = String(html || "").replace(/\\+\//g, "/").replace(/\\u0022/g, '"');
  const out = []; const seen = {};
  const re = /https?:\/\/([a-z0-9.-]+)\/e\/([A-Za-z0-9_]+)/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const key = m[1] + "/" + m[2];
    if (seen[key]) continue;
    seen[key] = 1;
    out.push({ host: m[1], hash: m[2], embedUrl: "https://" + m[1] + "/e/" + m[2] });
  }
  return out;
}
async function streamForEmbed(embed, referer) {
  const url = "https://" + embed.host + "/stream?id=" + encodeURIComponent(embed.hash);
  const r = await Widget.http.get(url, {
    headers: Object.assign({}, HEADERS, { Referer: embed.embedUrl })
  });
  const data = typeof r.data === "string" ? JSON.parse(r.data) : r.data;
  const media = data && data.media;
  if (!media || !media.stream) return null;
  return { stream: media.stream, vtt: media.vtt || "" };
}
// Master playlist -> per-quality variant URLs (RESOLUTION height, ?q= tag
// appended when the variant path carries no quality number).
async function variantsFromPlaylist(url, referer) {
  try {
    // Playlist probe capped at 4s; timeout keeps the master URL.
    const text = await withTimeout(fetchHtml(url, referer), 4000, "");
    if (text.indexOf("#EXT-X-STREAM-INF") >= 0) {
      const dir = url.replace(/[^/]*$/, ""), origin = url.replace(/^(https?:\/\/[^/]+).*$/, "$1");
      const lines = text.split(/\r?\n/), out = [];
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim().indexOf("#EXT-X-STREAM-INF") !== 0) continue;
        const res = lines[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        let uri = "";
        for (let j = i + 1; j < lines.length; j++) {
          const t = lines[j].trim(); if (!t) continue;
          if (t.charAt(0) !== "#") uri = t;
          break;
        }
        if (!uri) continue;
        let u = /^https?:\/\//i.test(uri) ? uri
          : uri.indexOf("//") === 0 ? "https:" + uri
          : uri.charAt(0) === "/" ? origin + uri : dir + uri;
        if (res && !qualityNum(u)) u += (u.indexOf("?") >= 0 ? "&" : "?") + "q=" + res[2] + "p";
        out.push(u);
      }
      if (out.length) return out;
    }
  } catch (e) {}
  return [url];
}
function streamHostTag(u) {
  const h = (String(u).match(/^https?:\/\/([^/]+)/i) || [])[1] || "";
  const parts = h.split(".");
  return parts.length > 2 ? parts[parts.length - 2] : h;
}
var lastEmbedReferer = "";
async function extractStreams(html, referer) {
  const embeds = extractEmbeds(html);
  // Playlist/segments only accept the embed host as Referer (verified
  // 2026-12-29: detail/no Referer = 403, embed host = 200/206).
  if (embeds.length) lastEmbedReferer = "https://" + embeds[0].host + "/";
  // Embeds in parallel (order preserved); one embed failing/hanging
  // no longer serially blocks the others.
  const perEmbed = await Promise.all(embeds.map(async function (embed) {
    try {
      // Dual source (Mia 2026-12-29): the stream API rotates between
      // two CDN domains per title (verified 2026-12-29, both playable,
      // same path/token). Keep the serial rotation calls (parallel
      // calls could all land on one host), but bound them: first
      // source hunt capped at 8s total, second-host hunt gets 2.5s
      // after the first master lands, then play with what we have.
      const masters = [], seenHost = {};
      let deadline = Date.now() + 8000;
      for (let t = 0; t < 4 && masters.length < 2; t++) {
        const budget = deadline - Date.now();
        if (budget <= 0) break;
        let got = null;
        try { got = await raceTimeout(streamForEmbed(embed, referer), budget); }
        catch (e) { break; }
        if (!got || !got.stream) continue;
        const host = (got.stream.match(/^https?:\/\/([^/]+)/i) || [])[1] || "";
        if (!masters.length) deadline = Date.now() + 2500;
        if (seenHost[host]) continue;
        seenHost[host] = 1;
        masters.push(got.stream);
      }
      // Variant probes for both masters in parallel (each 4s-capped).
      const perMaster = await Promise.all(masters.map(function (master) {
        return variantsFromPlaylist(master, embed.embedUrl);
      }));
      const out = [];
      perMaster.forEach(function (vars) {
        vars.forEach(function (u) { if (out.indexOf(u) < 0) out.push(u); });
      });
      return out;
    } catch (e) { return []; /* one embed failing must not lose the others */ }
  }));
  const urls = [];
  perEmbed.forEach(function (arr) {
    arr.forEach(function (u) { if (urls.indexOf(u) < 0) urls.push(u); });
  });
  if (!urls.length) {
    const re = /https?:\/\/[^\s'"<>\\]+\.m3u8(?:\?[^\s'"<>\\]*)?/g;
    let m;
    const text = String(html || "").replace(/\\+\//g, "/");
    while ((m = re.exec(text)) !== null) {
      const u = m[0].replace(/&amp;/g, "&");
      if (urls.indexOf(u) < 0) urls.push(u);
    }
  }
  return urls;
}
function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("123av:streams:v1:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "", referer: lastEmbedReferer || "" })); } catch (e) {}
}
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "", referer: lastEmbedReferer || "" });
  (streams || []).forEach(function (x) {
    var u = typeof x === "string" ? x : (x && x.url);
    if (u) { try { Widget.storage.set("123av:streams:v1:" + u, payload); } catch (e) {} }
  });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("123av:streams:v1:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
  } catch (e) {}
  return null;
}

// Full synopsis for resource name (description must stay the quality
// group key). Rex also parses quality tokens out of the resource NAME,
// so strip them from the brief (MissAV/Jable alignment).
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
function versionLabel(text) {
  const t = String(text || "");
  const unc = /無碼|无码|uncensored/i.test(t), sub = /中文字幕|中字|chinese[\s_-]*subtitle/i.test(t);
  return unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版";
}
function briefFromHtml(html, slug, label, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const extra = pre ? pre.extra : detailExtra(html, $d, slug, "");
    const title = cleanText(pre ? pre.title :
      ($d("h1.watch__title").first().text() || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d(".watch__desc-text").first().text() || "")).replace(/https?:\/\/\S+/g, ""));
    const slugSeg = String(slug || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop().toLowerCase();
    const codeM = slugSeg.replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/, "")
        .match(/^([a-z]{2,10})-(\d{2,6})$/) ||
      title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
    const code = codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "";
    const tags = extra.genreItems.map(function (g) { return g.title; }).filter(Boolean);
    const ver = label || (code ? versionLabel(extra.typeText + " " + slugSeg + " " + title) : "");
    const lines = [];
    if (code) lines.push("番号：" + code + (ver ? "（" + ver + "）" : ""));
    if (title) lines.push("标题：" + title);
    if (extra.maker) lines.push("制作商：" + extra.maker);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) lines.push("时长：" + secToDurText(extra.duration));
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("123AV" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "123AV"; }
}
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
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
    var raw = Widget.storage.get("123av:related:v1:" + link);
    var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    if (o && Array.isArray(o.items) && o.items.length &&
        Date.now() - o.t < 3600000) return o.items;
  } catch (e) {}
  return null;
}
function scheduleRelated(link, fetchFn) {
  var cached = cachedRelated(link);
  if (cached) return { done: true, items: cached };
  var key = "123av:related:v1:" + link;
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
  const key = "123av:codesearch:v1:" + code;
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
  const isDetail = /^https?:\/\/(123av\.online|24av\.fans|123av\.com)\//i.test(link);
  // Own guard: only own detail links / own cached stream URLs may use the
  // cache; a foreign detail link goes through cross-site 番号 answering.
  const entry = (isDetail || /\.m3u8(\?|$)/i.test(link)) ? cachedEntry(link) : null;
  if (!isDetail && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = await codeSearchItems(cp.code, async function () { return parseList(await fetchHtml(BASE + "/search?keyword=" +
        encodeURIComponent(cp.code))); });
      const wantSub = /中文字幕|中文|中字/.test(cp.hay), wantUnc = !(/有碼|有码/.test(cp.hay) && !/無碼|无码|uncensored/i.test(cp.hay)) /* default: uncensored first */;
      const hits = items.filter(function (it) {
        return ((it.title || "") + " " + (it.id || "")).toUpperCase().indexOf(cp.code) >= 0;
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
          // Stream-cache hit (5 min): skip detail + embed API chain.
          const hit = cachedEntry(h.it.link);
          if (hit && hit.streams && hit.streams.length) {
            const brief0 = sanitizeBrief(hit.briefName || "") ||
              ("123AV · " + cp.code + " " + h.label);
            const seenTier0 = {};
            hit.streams.filter(function (u) { return qualityNum(u) > 0; })
              .sort(function (x, y) { return qualityNum(y) - qualityNum(x); })
              .filter(function (u) {
                const q = qualityNum(u);
                if (seenTier0[q]) return false;
                seenTier0[q] = 1; return true;
              }).forEach(function (u) {
                const q = qualityNum(u);
                out.push({ name: brief0 + " · " + streamHostTag(u), url: u,
                  description: q + "P",
                  customHeaders: { Referer: hit.referer || h.it.link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" });
              });
            if (out.length) return out;
          }
          const dHtml = await fetchHtml(h.it.link);
          const streams = await extractStreams(dHtml, h.it.link);
          const embedRef = lastEmbedReferer || h.it.link;
          if (!streams.length) return out;
          const briefName = briefFromHtml(dHtml, h.it.id || h.it.link, h.label);
          cacheStreams(h.it.link, streams, briefName);
          cacheStreamUrls(streams, briefName);
          const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
            .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
          // Cross-site aggregation: one host per tier (dual hosts are
          // for the own detail page; versions x hosts would explode).
          const seenTier = {};
          (qualities.length ? qualities : streams).filter(function (u) {
            const q = qualityNum(u);
            if (seenTier[q]) return false;
            seenTier[q] = 1; return true;
          }).forEach(function (u) {
            const q = qualityNum(u);
            out.push({ name: briefName + " · " + streamHostTag(u), url: u,
              description: q ? q + "P" : "自动画质",
              customHeaders: { Referer: embedRef, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" });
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
      if (!streams) streams = await extractStreams(dHtml, link);
      if (!briefName) briefName = briefFromHtml(dHtml,
        (link.match(/\/v\/([^/?#]+)/) || [])[1] || "");
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  // No 番号-search brief recovery: a missing brief falls back to the
  // site-name fallback below instead of blocking playback on search.
  if (!streams) streams = [];
  const playRef = (entry && entry.referer) || lastEmbedReferer || link;
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: (briefName || "123AV") + " · " + streamHostTag(u), url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: playRef, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" };
  });
}

// --- detail enrichment (best-effort: failures degrade, never break play) ---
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
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [],
    backdropPaths: [], lines: [], typeText: "", maker: "" };
  try {
    const rows = {};
    $(".watch__info-row").each(function () {
      const row = $(this);
      const label = cleanText(row.find("dt").first().text());
      if (!label || rows[label]) return;
      const links = [];
      row.find("dd a").each(function () {
        links.push({ href: $(this).attr("href") || "", title: cleanText($(this).text()) });
      });
      rows[label] = { value: cleanText(row.find("dd").first().text()), links: links };
    });
    extra.typeText = (rows["类型"] || {}).value || "";
    extra.maker = ((rows["制作商"] || {}).links || []).map(function (l) { return l.title; }).join("、");
    const seenPeople = {};
    ((rows["演员"] || {}).links || []).forEach(function (l) {
      const m = l.href.match(/\/actresses\/([^/?#]+)/);
      if (!m || !l.title || seenPeople[m[1]]) return;
      seenPeople[m[1]] = 1;
      extra.peoples.push({ id: "/cn/actresses/" + m[1], title: l.title, role: "女优" });
    });
    const seenGenre = {};
    ["类别", "标签", "系列", "制作商"].forEach(function (label) {
      ((rows[label] || {}).links || []).forEach(function (l) {
        const m = l.href.match(/\/(genres|tags|series|makers)\/([^/?#]+)/);
        if (!m || !l.title) return;
        const gid = "/cn/" + m[1] + "/" + m[2];
        if (seenGenre[gid]) return;
        seenGenre[gid] = 1;
        extra.genreItems.push({ id: gid, title: l.title });
      });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const date = ((rows["发布日期"] || {}).value || "").match(/\d{4}-\d{2}-\d{2}/);
    if (date) extra.releaseDate = date[0];
    extra.duration = durTextToSec((rows["时长"] || {}).value || "");
    const viewsM = cleanText($(".watch__meta--stats").first().text())
      .match(/([\d.,]+[KMB]?)\s*次观看/i);
    if (cover) extra.backdropPaths.push(cover);
    if (extra.peoples.length) {
      extra.lines.push("女优：" + extra.peoples.map(function (p) { return p.title; }).join("、"));
    }
    if (extra.maker) extra.lines.push("制作商：" + extra.maker);
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    if (viewsM) extra.lines.push("观看：" + viewsM[1]);
    extra.relatedItems = labelVersions(parseList(html)
      .filter(function (x) { return x.id !== slug; })).slice(0, 24);
    extra.relatedUrls = [((rows["演员"] || {}).links || [])[0],
      ((rows["制作商"] || {}).links || [])[0]]
      .filter(Boolean).map(function (l) { return l.href; }).filter(Boolean);
  } catch (e) {}
  return extra;
}

// Front genre tags 无码/有码/中文字幕 from the 类型 row + title/tags text
// only (never whole-page text: nav carries those names on every page).
function isFrontTagTitle(name) {
  const t = String(name || "").trim();
  return /^(無碼|无码)(破解|流出|泄露|解放)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) || /^(un)?censored$/i.test(t) ||
    /^(chinese\s+subtitle|subtitle\s+chinese)$/i.test(t);
}
function prependFrontGenres(genreItems, text, ids) {
  const t = String(text || "");
  const front = [];
  if (/無碼|无码|uncensored/i.test(t)) front.push({ id: ids.uncensored, title: "无码" });
  else if (/有碼|有码|censored/i.test(t)) front.push({ id: ids.censored, title: "有码" });
  if (/中文字幕|中文|字幕|chinese\s+subtitle/i.test(t)) {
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
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/(123av\.online|24av\.fans|123av\.com)\//i.test(link)) {
    throw new Error("不是 123AV 详情链接");
  }
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(link)) link = BASE + "/v/" + link.toLowerCase();
  // Category/index/search ids land here if Rex passes the id as link.
  const pathOnly = link.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(?:cn\/)?(actresses|genres|makers|series|tags|censored|uncensored|uncensored-leaked|search)(\/[^/]+)?\/?$/i.test(pathOnly) &&
      !/\/v\//.test(pathOnly)) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(pathOnly.replace(/\/$/, "").split("/").pop() || "");
    const name = { censored: "有码", uncensored: "无码",
      "uncensored-leaked": "无码泄露" }[seg] || seg;
    return { id: pathOnly, type: "url",
      link: /^https?:\/\//i.test(link) ? link : "https://123av.online" + pathOnly,
      title: name, mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link, null, 15000);
  const $ = Widget.html.load(html);
  const slug = (link.match(/\/v\/([^/?#]+)/) || [])[1] || link;
  const title = cleanText($("h1.watch__title").first().text() ||
    $("h1").first().text() || slug);
  let cover = "";
  const bgM = html.match(/player[^>]*background-image:url\('([^']+)'\)/) ||
    html.match(/poster=([^&"']+)/);
  if (bgM) cover = safeDecode(bgM[1]);
  const desc = cleanText($(".watch__desc-text").first().text());
  // Same-番号 version search only needs the slug, so start it now and
  // let it run in parallel with extractStreams (embed + playlist
  // expansion) below; merged into relatedItems further down. Failures
  // degrade to [] inside, so an early throw cannot leave it unhandled.
  const versionItemsPromise = (async function () {
    const codeM = String(slug).replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/i, "")
      .match(/^([A-Za-z]{2,10})-(\d{2,6})$/);
    if (!codeM) return [];
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(BASE + "/search?keyword=" +
        encodeURIComponent(vCode))); });
      const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "普通版": 3 };
      const seenV = {};
      const versionItems = found.filter(function (it) {
        return it.id !== slug &&
          ((it.title || "") + " " + (it.id || "")).toUpperCase().indexOf(vCode) >= 0;
      }).map(function (it) {
        const label = versionLabel((it.title || "") + " " + (it.id || ""));
        return Object.assign({}, it, { title: vCode + " " + label, _ord: order[label] });
      }).filter(function (it) {
        if (seenV[it.title]) return false;
        seenV[it.title] = 1; return true;
      }).sort(function (a, b) { return a._ord - b._ord; }).slice(0, 4)
        .map(function (it) { delete it._ord; return it; });
      return versionItems;
    } catch (e) { return []; }
  })();
  // detailExtra is pure parsing of this page: do it now so the
  // actress/maker related fetch can also run parallel to
  // extractStreams instead of serially after the version await.
  const extra = detailExtra(html, $, slug, cover);
  // Actress/maker related: background fetch, never awaited for the
  // first screen; cached for next detail load (see scheduleRelated).
  const relatedState = (extra.relatedUrls && extra.relatedUrls.length)
    ? scheduleRelated(link, async function () {
        for (const href of extra.relatedUrls) {
          try {
            const u = /^https?:\/\//i.test(href) ? href
              : "https://123av.online" + (href.charAt(0) === "/" ? href : "/" + href);
            const items = labelVersions(parseList(await fetchHtml(u, null, 12000)))
              .filter(function (x) { return x.id !== slug; }).slice(0, 24);
            if (items.length) return items;
          } catch (e) {}
        }
        return [];
      })
    : { done: true, items: [] };
  const relatedPromise = Promise.resolve(extra.relatedItems);
  const streams = await extractStreams(html, link);
  if (!streams.length) throw new Error("未找到播放源（站点结构可能已变化）");
  const briefName = briefFromHtml(html, slug, "",
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    extra.typeText, title,
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/cn/uncensored-leaked",
    censored: "/cn/censored",
    subtitle: "/cn/search/中文字幕"
  }).slice(0, 24);
  const detail = {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie",
    videoUrl: streams[0], playerType: "app",
    customHeaders: { Referer: lastEmbedReferer || link, "User-Agent": HEADERS["User-Agent"] },
    // One season per quality tier (same season/episode is deduped by Rex).
    // Same-tier dual-CDN sources as episodes (season per tier,
    // episode per source): Rex excludes the source module from
    // playback-resource aggregation, own source shows as one 其他
    // card there, so episodes are the switchable surface.
    episodeItems: (function () {
      const sorted = streams.filter(function (u) { return qualityNum(u) > 0; })
        .slice().sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      const list = sorted.length ? sorted : streams.slice(0, 1);
      const tierIdx = {}, epCount = {};
      return list.map(function (u) {
        const q = qualityNum(u);
        if (!(q in tierIdx)) tierIdx[q] = Object.keys(tierIdx).length;
        epCount[q] = (epCount[q] || 0) + 1;
        const multi = list.filter(function (x) { return qualityNum(x) === q; }).length > 1;
        return {
          id: slug + "-1" + (q ? "-" + q : "") + (multi ? "-" + epCount[q] : ""),
          type: "url", link: link,
          title: (q ? "正片 " + q + "P" : "正片") + (multi ? " · " + streamHostTag(u) : ""),
          season: tierIdx[q] + 1, episode: epCount[q], videoUrl: u, playerType: "app",
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: lastEmbedReferer || link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
  if (extra.peoples.length) detail.peoples = extra.peoples;
  if (extra.genreItems.length) {
    detail.genreItems = extra.genreItems;
    detail.genreTitle = extra.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  // Same-番号 versions front related entries: search the code, label by
  // slug suffix / title, exclude self.
  // Version + related both non-essential and already running since
  // before extractStreams: cap the remaining wait at 4s total.
  const nonEssential = await Promise.all([
    withTimeout(versionItemsPromise, 4000, []),
    withTimeout(relatedPromise, 4000, extra.relatedItems)
  ]);
  const versionItems = nonEssential[0];
  extra.relatedItems = relatedNow(relatedState, nonEssential[1]);
  if (versionItems.length) {
    const vIds = {};
    versionItems.forEach(function (it) { vIds[it.id] = 1; });
    extra.relatedItems = versionItems.concat(
      extra.relatedItems.filter(function (it) { return !vIds[it.id]; }));
  }
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  if (extra.duration) {
    detail.duration = extra.duration;
    detail.durationText = secToDurText(extra.duration);
  }
  return detail;
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
