// Rex module: Pornhub (https://www.pornhub.com) - public pages only
var WidgetMetadata = {
  id: "com.mia.pornhub",
  title: "Pornhub",
  version: "1.0.24",
  detailCacheDuration: 180,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "Pornhub 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.pornhub.com",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian-b4", title: "亚洲", functionName: "load_asian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese-b4", title: "日本", functionName: "load_japanese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "korean-b4", title: "韩国", functionName: "load_korean", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "最新", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hot-b4", title: "热门", functionName: "load_hot", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-viewed-b4", title: "最多观看", functionName: "load_most_viewed", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "top-rated-b4", title: "最高评分", functionName: "load_top_rated", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-b4", title: "素人", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf-b4", title: "熟女", functionName: "load_milf", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits-b4", title: "巨乳", functionName: "load_big_tits", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-ass-b4", title: "美臀", functionName: "load_big_ass", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov-b4", title: "主视角", functionName: "load_pov", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian-b4", title: "女同", functionName: "load_lesbian", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay-b4", title: "角色扮演", functionName: "load_cosplay", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie-b4", title: "中出", functionName: "load_creampie", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cartoon-b4", title: "卡通", functionName: "load_cartoon", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "east-asian-b4", title: "日韩国产", functionName: "load_east_asian_home", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.pornhub.com";
var SITE_TITLE = "Pornhub";
var CACHE_NS = "pornhub:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?pornhub\.com\//i;

function searchUrl(kw, page) {
  return BASE + "/video/search?search=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
}
function detailId(link) {
  const m = String(link).match(/viewkey=([a-z0-9]+)/i);
  return m ? m[1] : link;
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  function push(href, title, cover, dur) {
    const m = String(href || "").match(/viewkey=([a-z0-9]+)/i);
    if (!m || seen[m[1]] || !title) return;
    seen[m[1]] = 1;
    cover = absUrl(cover);
    items.push({
      id: m[1], type: "url", link: BASE + "/view_video.php?viewkey=" + m[1],
      title: title, posterPath: cover, coverUrl: cover,
      durationText: dur || undefined, mediaType: "movie",
      // pix-cdn77 signed covers 403 without a Referer (black posters);
      // Rex sends item customHeaders with poster/image loading.
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] }
    });
  }
  $("li.pcVideoListItem, li.videoblock").each(function () {
    const card = $(this);
    const a = card.find("a[href*='view_video.php']").first();
    const img = card.find("img").first();
    const title = (card.find(".title a").first().text() || a.attr("title") || img.attr("alt") || "").trim();
    push(a.attr("href"), title,
      img.attr("src") || img.attr("data-src") || img.attr("data-image"),
      card.find(".duration").first().text().trim());
  });
  if (!items.length) {
    $("a[href*='view_video.php']").each(function () {
      const a = $(this);
      const img = a.find("img").first();
      push(a.attr("href"), (a.attr("title") || img.attr("alt") || "").trim(),
        img.attr("src") || img.attr("data-src"), "");
    });
  }
  return items;
}

var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
};

async function fetchHtml(url) {
  const r = await Widget.http.get(url, { headers: HEADERS });
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function absUrl(u) {
  u = String(u || "").replace(/&amp;/g, "&").trim();
  if (!u || u.indexOf("data:") === 0) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  return BASE + (u.charAt(0) === "/" ? u : "/" + u);
}

function pageUrl(path, page) {
  if (page <= 1) return BASE + path;
  return BASE + path + (path.indexOf("?") >= 0 ? "&page=" : "?page=") + page;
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
// ~50 items per Rex page (2026-12-29): site list/search page holds 34 on page 1, ~46 after (2026-12-29 实测), so each Rex page merges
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
  if ((m = v.match(/^\/(?:search_result\.php|searches\.html|search|video\/search)?\?(?:[^#]*&)?(?:search_id|q|search|keyword)=([^&#]+)/i))) path = "/video/search?search=" + m[1];
  else if (/^\/(model|pornstar|channels|users)\/[^/?#]+\/?$/i.test(v)) path = v;
  else if (/^\/video(\?|$)/i.test(v) || /^\/tags\//i.test(v)) path = v;
  else if ((m = v.match(/^(?:c|category)[:\/](\d+)$/i))) path = "/video?c=" + m[1];
  else if ((m = v.match(/^(?:tag|genre)[:\/](.+)$/i))) path = "/video/search?search=" + encodeURIComponent(m[1]);
  else if ((m = v.match(/^(model|pornstar|channels|users)[:\/](.+)$/i))) path = "/" + m[1].toLowerCase() + "/" + m[2];
  else if ((m = v.match(/^(?:people|person|actor)[:\/](.+)$/i))) path = "/model/" + m[1];
  else if (v.charAt(0) !== "/") {
    path = f.kind === "people" ? "/model/" + v
      : (/^\d+$/.test(v) ? "/video?c=" + v : "/video/search?search=" + encodeURIComponent(v));
  }
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  return pageUrl(encodeURI(safeDecode(path)), page);
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return pageUrl(params.path, pg);
  }, page, "该分类");
}

async function load_new(params) { return loadCatalog(Object.assign({}, params, { path: "/video" })); }
async function load_hot(params) { return loadCatalog(Object.assign({}, params, { path: "/video?o=ht" })); }
async function load_most_viewed(params) { return loadCatalog(Object.assign({}, params, { path: "/video?o=mv" })); }
async function load_top_rated(params) { return loadCatalog(Object.assign({}, params, { path: "/video?o=tr" })); }
async function load_asian(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=1" })); }
async function load_japanese(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=111" })); }
async function load_korean(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=103" })); }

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
// East-Asian home: 1 page/keyword already yields ~82 strong, so no extra pages (speed cap). Rex page N takes site search pages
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
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=3" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=29" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=8" })); }
async function load_big_ass(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=4" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=41" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=27" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=241" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=15" })); }
async function load_cartoon(params) { return loadCatalog(Object.assign({}, params, { path: "/video?c=86" })); }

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

// Cap a best-effort request: on timeout resolve the fallback instead of
// blocking playback start; the underlying request may finish in background.
function withTimeout(promise, ms, fallback) {
  return Promise.race([promise, new Promise(function (resolve) {
    rexSetTimeout(function () { resolve(fallback); }, ms);
  })]);
}

async function resolveStreams(html, link) {
  const entries = [];
  function addTo(list, url, item) {
    url = absUrl(String(url || "").replace(/\\\//g, "/"));
    if (!url || !/\.(m3u8|mp4)(\?|$)/i.test(url)) return;
    const format = /\.m3u8(\?|$)/i.test(url) ? "hls" : "mp4";
    list.push({ url: url, q: qualityOf(item, url), f: format, d: !!(item && item.defaultQuality) });
  }
  function add(url, item) { addTo(entries, url, item); }
  const defs = mediaDefinitions(html);
  // Remote format is only trusted when the def itself says so (format
  // field) or its endpoint path names it (/media/hls, /media/mp4);
  // anything else is "unknown" and always fetched.
  function remoteFormat(item) {
    const f = String((item && item.format) || "").toLowerCase();
    if (f === "hls" || f === "mp4") return f;
    const u = String((item && item.videoUrl) || "");
    if (/\/media\/hls(\/|\?|$)/i.test(u)) return "hls";
    if (/\/media\/mp4(\/|\?|$)/i.test(u)) return "mp4";
    return "";
  }
  async function fetchRemote(item) {
    try {
      const r = await withTimeout(Widget.http.get(absUrl(item.videoUrl), {
        headers: Object.assign({}, HEADERS, { "Accept": "application/json,text/plain,*/*", "Referer": link })
      }), 3000, null);
      if (!r) return [];
      let payload = r.data !== undefined ? r.data : r;
      if (typeof payload === "string") { try { payload = JSON.parse(payload); } catch (e) { payload = []; } }
      const list = [];
      if (Array.isArray(payload)) payload.forEach(function (sub) { if (sub && sub.videoUrl) addTo(list, sub.videoUrl, sub); });
      return list;
    } catch (e) { return []; }
  }
  // Fetch remotes in parallel (3s cap each), results kept per-def so the
  // merge below preserves the original def order. Only HLS tiers are
  // kept when available (see pool below), so a provably-mp4 remote is
  // skipped while an HLS source may still appear; if none materialises
  // (HLS remote failed/timed out) the mp4 remotes are fetched then, so
  // the mp4-only fallback is unchanged.
  const perDef = defs.map(function () { return null; });
  const mayHaveHls = defs.some(function (item) {
    if (!item || !item.videoUrl) return false;
    return item.remote ? remoteFormat(item) !== "mp4" : /\.m3u8(\?|$)/i.test(item.videoUrl);
  });
  const deferredMp4 = [];
  const jobs = [];
  defs.forEach(function (item, i) {
    if (!item || !item.videoUrl) { perDef[i] = []; return; }
    if (!item.remote) {
      const list = [];
      addTo(list, item.videoUrl, item);
      perDef[i] = list;
    } else if (mayHaveHls && remoteFormat(item) === "mp4") {
      deferredMp4.push(i);
    } else {
      jobs.push(fetchRemote(item).then(function (list) { perDef[i] = list; }));
    }
  });
  await Promise.all(jobs);
  const gotHls = perDef.some(function (list) {
    return (list || []).some(function (e) { return e.f === "hls"; });
  });
  if (!gotHls && deferredMp4.length) {
    await Promise.all(deferredMp4.map(function (i) {
      return fetchRemote(defs[i]).then(function (list) { perDef[i] = list; });
    }));
  }
  perDef.forEach(function (list) {
    (list || []).forEach(function (e) { entries.push(e); });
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
  // HLS qualities only when available (MP4 duplicates the same qualities).
  const hls = entries.filter(function (e) { return e.f === "hls"; });
  const pool = hls.length ? hls : entries;
  const byQ = {};
  pool.forEach(function (e) { if (!byQ[e.q] || e.d) byQ[e.q] = e; });
  return Object.keys(byQ).map(function (k) { return byQ[k]; })
    .sort(function (a, b) { return b.q - a.q; });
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
    // 30s (was 10s): returned CDN urls may carry a signed query whose
    // lifetime is not documented in-page, so stay under the 60s detail
    // cache instead of assuming a long-lived signature.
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
  const dur = secToDurText(extra.duration);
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
    const extra = detailExtra(html, $d, detailId(link));
    return briefFromDetail(title, desc, extra, frontGenreItems([title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "), extra.genreItems));
  } catch (e) { return SITE_TITLE; }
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
    // Own detail link: fetch once for streams (brief rides along when
    // missing). Cached streams without a briefName return as-is below
    // (hint fallback) instead of refetching just for the brief.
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
    return { name: briefName || SITE_TITLE, url: s.url,
      description: s.q ? s.q + "P" : "自动画质",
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

// Front genre tags (无码/有码/中文字幕) derived from title/description/tag
// text, prepended to genreItems in that order. 无码/有码 are mutually
// exclusive with 无码 winning ("uncensored" is checked first since it
// contains "censored"); existing items for the same concept are dropped to
// avoid duplicates. Ids are site search paths, so clicking one opens a
// search list through loadFilterList/resolveFilterUrl.
function frontGenreItems(text, existing) {
  const t = String(text || "");
  const uncensored = /无码|無碼|uncensored/i.test(t);
  const censored = !uncensored && /有码|有碼|censored/i.test(t);
  const subtitle = /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  const front = [];
  if (uncensored) front.push({ id: "/video/search?search=uncensored", title: "无码" });
  else if (censored) front.push({ id: "/video/search?search=censored", title: "有码" });
  if (subtitle) front.push({ id: "/video/search?search=" + encodeURIComponent("chinese subtitle"), title: "中文字幕" });
  if (!front.length) return existing || [];
  const rest = (existing || []).filter(function (g) {
    const name = String((g && g.title) || "");
    if ((uncensored || censored) && /无码|無碼|有码|有碼|uncensored|censored/i.test(name)) return false;
    if (subtitle && /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(name)) return false;
    return true;
  });
  return front.concat(rest).slice(0, 24);
}

function detailExtra(html, $, id) {
  const extra = { peoples: [], genreItems: [], relatedItems: [], lines: [] };
  try {
    const ld = ldVideo($) || {};
    // Uploader (avatar + name) and credited performers, scoped to the info box
    // so nav/related-card people are not picked up.
    const seenPeople = {};
    const addPerson = function (href, name, avatar, role) {
      const pm = String(href || "").match(/\/(model|pornstar|channels|users)\/([^/?#]+)/);
      name = cleanText(name);
      if (!pm || !name || seenPeople[pm[2]]) return;
      seenPeople[pm[2]] = 1;
      const p = { id: "/" + pm[1] + "/" + pm[2], title: name, role: role };
      if (avatar) p.avatar = absUrl(avatar);
      extra.peoples.push(p);
    };
    const userRow = $(".video-detailed-info .userRow").first();
    addPerson(userRow.find("a[href*='/model/'], a[href*='/channels/'], a[href*='/users/']").first().attr("href"),
      userRow.find(".usernameWrap a").first().text() || (ld.creator && ld.creator.name),
      userRow.find(".userAvatar img").first().attr("src"), "上传者");
    if (!extra.peoples.length && ld.creator && ld.creator.name) {
      addPerson(ld.creator.url, ld.creator.name, "", "上传者");
    }
    $(".js-pornstarsWrapper a.pstar-list-btn").each(function () {
      const a = $(this);
      addPerson(a.attr("href"), a.text(), a.find("img").first().attr("src"), "演员");
    });
    // Categories + tags from the info box.
    const seenGenre = {};
    $(".video-detailed-info a[href*='/video?c=']").each(function () {
      const a = $(this);
      const m = (a.attr("href") || "").match(/[?&]c=(\d+)/);
      const name = cleanText(a.text());
      if (!m || !name || seenGenre["c" + m[1]]) return;
      seenGenre["c" + m[1]] = 1;
      extra.genreItems.push({ id: "/video?c=" + m[1], title: name });
    });
    $(".video-detailed-info a.isTag").each(function () {
      const a = $(this);
      const name = cleanText(a.text());
      if (!name || seenGenre["t" + name]) return;
      seenGenre["t" + name] = 1;
      const hp = (a.attr("href") || "").replace(/^https?:\/\/[^/]+/i, "");
      extra.genreItems.push({ id: hp && hp !== "#" ? hp
        : "/video/search?search=" + encodeURIComponent(name), title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    if (ld.uploadDate) extra.releaseDate = String(ld.uploadDate).slice(0, 10);
    extra.duration = isoDurToSec(ld.duration);
    let views = 0;
    (ld.interactionStatistic || []).forEach(function (x) {
      if (x && /WatchAction/.test(x.interactionType || "")) views = Number(x.userInteractionCount) || 0;
    });
    // Only the up-vote count is rendered (no down-vote count), so no rating
    // can be derived; surface likes in the description instead.
    const likes = Number($(".votesUp").first().attr("data-rating")) || 0;
    if (extra.peoples.length) extra.lines.push("作者：" + extra.peoples[0].title);
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    if (views) extra.lines.push("观看：" + fmtCount(views));
    if (likes) extra.lines.push("点赞：" + fmtCount(likes));
    extra.relatedItems = parseList(html).filter(function (x) { return x.id !== id; }).slice(0, 24);
  } catch (e) {}
  return extra;
}

async function loadDetail(link) {
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const id = detailId(link);
  const title = ($("meta[property='og:title']").attr("content") || $("h1").first().text() || id).trim();
  const cover = absUrl($("meta[property='og:image']").attr("content") || "");
  const desc = ($("meta[property='og:description']").attr("content") || "").trim();
  const streams = await resolveStreams(html, link);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录、地区限制或站点结构已变化）");
  const main = pickDefault(streams);
  const extra = detailExtra(html, $, id);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  // One season per quality tier (season = tier index, episode 1); loadResource kept.
  const detail = {
    id: id, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: cover ? [cover] : [],
    description: description, mediaType: "movie",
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
  if (extra.peoples.length) detail.peoples = extra.peoples;
  const genreItems = frontGenreItems(
    [title, desc].concat(extra.genreItems.map(function (g) { return g.title; })).join(" "),
    extra.genreItems);
  if (genreItems.length) {
    detail.genreItems = genreItems;
    detail.genreTitle = genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  if (extra.rating) detail.rating = extra.rating;
  if (extra.duration) { detail.duration = extra.duration; detail.durationText = secToDurText(extra.duration); }
  const briefName = briefFromDetail(title, desc, extra, genreItems);
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  return detail;
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
