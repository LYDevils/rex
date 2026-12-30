// Rex module: JavMost (www.javmost.ws) - public pages only
// 1.0.0 (2026-12-28): NEW module, NOT live-verified. Direct fetching of
// this domain is policy-blocked in the authoring environment, so this
// file was only checked with `node --check` plus self-made HTML
// fixtures simulating the known structure below. Playback, cover hosts
// and exact paths still need a real-device check before relying on it.
// Known structure (from search-result inspection, not a live fetch):
// javmost.com redirects to www.javmost.ws (primary base here; both
// javmost.com and javmost.ws hosts are recognised). Detail pages are a
// single root slug, e.g. /JUR-446-UNCENSORED-EDIT/; actress pages are
// /star/<Name>/; menu sections include Censor / Uncensor / Porn Star /
// New Release / Code / Best Rated / Director / Maker. The player is an
// iframe embed on dooplayer.com / mostplayer.com. Version suffixes such
// as -UNCENSORED-EDIT / -LEAK / -SUB are kept and labelled, never merged.
var WidgetMetadata = {
  id: "com.mia.javmost",
  title: "JavMost",
  version: "1.0.12",
  requiredVersion: "0.0.7",
  contentType: "video",
  detailCacheDuration: 300,
  description: "JavMost 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://www.javmost.ws",
  modules: [
    { id: "kawakita-saika-v3-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensor-v3-b4", title: "无码", functionName: "load_uncensor", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-release-v3-b4", title: "新作上市", functionName: "load_new_release", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censor-v3-b4", title: "有码", functionName: "load_censor", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "best-rated-v3-b4", title: "最佳评分", functionName: "load_best_rated", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://www.javmost.ws";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};
// Single-segment index paths that are never detail pages.
var INDEX_SEGMENTS = {
  "star": 1, "category": 1, "maker": 1, "director": 1, "code": 1,
  "page": 1, "censor": 1, "uncensor": 1, "best-rated": 1,
  "new-release": 1, "porn-star": 1, "search": 1, "tag": 1,
  "genre": 1, "actress": 1, "model": 1, "actor": 1, "label": 1,
  "studio": 1, "series": 1, "login": 1, "register": 1, "wp-admin": 1,
  "wp-login.php": 1, "feed": 1, "sitemap.xml": 1
};

async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await Widget.http.get(url, { headers: headers });
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/just a moment/i.test(html.slice(0, 2000)) && html.length < 30000) {
    throw new Error("被 Cloudflare 拦截，暂时无法访问 www.javmost.ws");
  }
  return html;
}

function isSiteHost(host) {
  return /^(www\.)?javmost\.(com|ws)$/i.test(String(host || ""));
}
function absUrl(href) {
  const h = String(href || "").replace(/&amp;/g, "&").trim();
  if (!h || h === "#") return "";
  if (/^https?:\/\//i.test(h)) {
    // Canonicalise javmost.com / bare .ws page links onto the primary
    // www.javmost.ws base; other hosts (covers, player embeds) stay.
    const m = h.match(/^https?:\/\/([^\/]+)(\/.*)?$/i);
    if (m && isSiteHost(m[1])) return BASE + (m[2] || "/");
    return h;
  }
  if (h.indexOf("//") === 0) return absUrl("https:" + h);
  return BASE + (h[0] === "/" ? "" : "/") + h;
}
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

// Detail slug = one root segment carrying a 番号-style code, e.g.
// JUR-446, JUR-446-UNCENSORED-EDIT, FC2-PPV-1234567, ABC12345-SUB.
function isDetailSlug(seg) {
  const s = safeDecode(String(seg || ""));
  if (!s || INDEX_SEGMENTS[s.toLowerCase()]) return false;
  if (!/[A-Za-z]/.test(s) || !/\d/.test(s)) return false;
  return /^[A-Za-z0-9]{2,12}-\d{2,7}(?:[-_][A-Za-z0-9]+)*$/.test(s) ||
    /^[A-Za-z]{2,10}\d{2,7}(?:[-_][A-Za-z0-9]+)*$/.test(s);
}
function slugFromLink(link) {
  const path = String(link || "").replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  const seg = path.replace(/^\/+|\/+$/g, "");
  return seg && seg.indexOf("/") < 0 ? safeDecode(seg) : "";
}
function codeFromSlug(slug) {
  const s = String(slug || "").toUpperCase();
  let m = s.match(/^([A-Z]{2,10})-(\d{2,7})(?![0-9])/);
  if (m) return m[1] + "-" + m[2];
  m = s.match(/^(FC2(?:-PPV)?-\d{5,7})/);
  if (m) return m[1];
  m = s.match(/^([A-Z]{2,10})(\d{2,7})(?![0-9])/);
  if (m) return m[1] + "-" + m[2];
  m = s.match(/^([A-Z0-9]{2,12}-\d{2,7})(?![0-9])/);
  return m ? m[1] : "";
}
// Version suffixes are preserved and labelled, never merged away:
// -UNCENSORED(-EDIT) 无码版 / -LEAK 流出版 / -SUB 字幕版 / 中字版.
function versionLabels(text) {
  const t = String(text || "").toUpperCase();
  const labels = [];
  if (/UNCENSORED|無碼|无码/.test(t)) labels.push("无码版");
  if (/(?:^|[-_\s])LEAK(?:[-_\s]|$)|流出/.test(t)) labels.push("流出版");
  if (/CHINESE[-_\s]?SUB|中文字幕|中字/.test(t)) labels.push("中文字幕版");
  else if (/(?:^|[-_\s])SUB(?:TITLE)?(?:[-_\s]|$)|字幕/.test(t)) labels.push("字幕版");
  return labels;
}
function withVersionLabel(title, slug) {
  let out = String(title || "").trim();
  versionLabels(slug).forEach(function (label) {
    const stem = label.replace(/版$/, "");
    if (out.indexOf(stem) < 0 && !/uncensored|leak|subtitle/i.test(out)) {
      out += "【" + label + "】";
    }
  });
  return out;
}

function coverHeaders() {
  return { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] };
}
// Multi-candidate cover pick (Thumbzilla/JAVDay lesson): img lazy
// attrs/srcset, video poster, data-bg, CSS background-image.
function pickCover($, a, container) {
  const raw = [];
  const add = function (u) { if (u) raw.push(u); };
  [a, container].forEach(function (scope) {
    if (!scope || !scope.length) return;
    scope.find("img").each(function () {
      const img = $(this);
      add(img.attr("data-src")); add(img.attr("data-original"));
      add(img.attr("data-lazy-src")); add(img.attr("data-poster"));
      add(img.attr("data-image")); add(img.attr("src"));
      add(String(img.attr("srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
      add(String(img.attr("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
    });
    scope.find("video").each(function () { add($(this).attr("poster")); });
    scope.find("[data-bg], [data-background], [data-cover]").each(function () {
      const el = $(this);
      add(el.attr("data-bg")); add(el.attr("data-background")); add(el.attr("data-cover"));
    });
    scope.find("[style*='background']").add(scope.filter("[style*='background']"))
      .each(function () {
        const m = String($(this).attr("style") || "")
          .match(/background(?:-image)?\s*:\s*url\(['"]?([^'")]+)['"]?\)/i);
        if (m) add(m[1]);
      });
  });
  const cands = [];
  raw.forEach(function (u) {
    const v = absUrl(u);
    if (!v || /placeholder|blank|spacer|loading|1x1|logo|favicon/i.test(v)) return;
    if (cands.indexOf(v) < 0) cands.push(v);
  });
  const still = cands.filter(function (u) { return /\.(jpe?g|png|webp)(\?|#|$)/i.test(u); });
  return (still.length ? still : cands)[0] || "";
}

// Generic list parsing: same-site root-slug links whose slug carries a
// 番号-style code. Index links (/star/, /category/, /maker/,
// /director/, /code/, /page/, /censor/, ...) are multi-segment or
// code-less, so they never qualify; INDEX_SEGMENTS guards the rest.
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
  $("a[href]").each(function () {
    const a = $(this);
    if (a.closest("aside, .sidebar, #sidebar, .widget, nav, header, footer").length) return;
    const rawHref = String(a.attr("href") || "");
    if (/^(javascript:|mailto:|#)/i.test(rawHref)) return;
    const link = absUrl(rawHref);
    if (!/^https:\/\/www\.javmost\.ws\//i.test(link)) return;
    const slug = slugFromLink(link);
    if (!isDetailSlug(slug) || seen[slug.toLowerCase()]) return;
    const img = a.find("img").first();
    const container = a.closest("article, li, .card, .video-item, .item, .post, .thumb");
    let title = (a.attr("title") || img.attr("alt") || a.text() ||
      container.find("h2, h3, .title, .video-title").first().text() ||
      "").replace(/\s+/g, " ").trim();
    title = title.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, " ").replace(/\s+/g, " ").trim();
    if (!title || title.length < 2) title = codeFromSlug(slug) || slug;
    seen[slug.toLowerCase()] = 1;
    const cover = pickCover($, a, container.length ? container : a.parent());
    const durMatch = (container.text() || a.text() || "").match(/\b\d{1,2}:\d{2}(:\d{2})?\b/);
    items.push({
      id: slug, type: "url", link: BASE + "/" + slug + "/",
      title: withVersionLabel(title.slice(0, 160), slug),
      posterPath: cover, coverUrl: cover,
      backdropPath: cover, backdropPaths: cover ? [cover] : [],
      customHeaders: coverHeaders(), headers: coverHeaders(),
      durationText: durMatch ? durMatch[0] : undefined, mediaType: "movie"
    });
  });
  return sortUncensoredFirst(items);
}

// WordPress-style pagination guess: /page/2/, /uncensor/page/2/,
// /star/<Name>/page/2/. Search pagination: /page/2/?s=<kw>.
function pagedUrl(path, page) {
  const p = path.charAt(0) === "/" ? path : "/" + path;
  const base = p.replace(/\/?$/, "/");
  return BASE + base + (page > 1 ? "page/" + page + "/" : "");
}
function searchUrls(kw, page) {
  const q = encodeURIComponent(kw);
  return [
    BASE + "/" + (page > 1 ? "page/" + page + "/" : "") + "?s=" + q,
    BASE + "/search/" + q + "/" + (page > 1 ? "page/" + page + "/" : "")
  ];
}
// Entry deadline 12s total (2026-12-29 night): ea67's 30s first
// page + 10s extra + 15s candidates stacked serially (35-65s+)
// likely exceeded Rex's unpublished function limit on this slow
// source. Now every entry chain shares one 12s deadline: primary
// candidate first page cap 6s (single path full budget), fallback
// candidates cap 3s, extras parallel wait only the remaining
// budget (cap 6s) and degrade to fewer items. Merge LIST_PAGES=2
// site pages (~40 items); Rex page N -> site pages
// (N-1)*LIST_PAGES+1 .. N*LIST_PAGES, paging never overlaps.
// Detail/same-site embed fetches keep DETAIL_TIMEOUT_MS=45s.
var LIST_PAGES = 1;
var LIST_TIMEOUT_MS = 6000;
var LIST_EXTRA_TIMEOUT_MS = 6000;
var LIST_FALLBACK_TIMEOUT_MS = 3000;
var DETAIL_TIMEOUT_MS = 45000; // detail/embed keep the old 45s cap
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
      const key = String(it.id || it.link || "").toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return sortUncensoredFirst(items);
}
async function fetchListPage(url, ms) {
  try { return await withTimeout((async function () {
    return parseList(await fetchHtml(url));
  })(), ms || LIST_TIMEOUT_MS); } catch (e) { return null; }
}
async function fetchListPages(urlForPage, page, firstCapMs, deadline) {
  const rexPage = Math.max(1, Math.floor(Number(page)) || 1);
  const first = (rexPage - 1) * LIST_PAGES + 1;
  deadline = deadline || Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  // First page alone first: no extra page / candidate shares the
  // slow source until it has answered.
  const head = await fetchListPage(urlForPage(first),
    Math.min(firstCapMs || 12000, Math.max(1000, remainMs())));
  if (!head || !head.length) return [];
  if (LIST_PAGES <= 1) return mergeListPages([head]);
  const extraPages = [];
  for (let i = 1; i < LIST_PAGES; i++) extraPages.push(first + i);
  const extraMs = Math.min(LIST_EXTRA_TIMEOUT_MS, remainMs());
  const rest = await Promise.all(extraPages.map(function (pg) {
    return extraMs < 300 ? null : fetchListPage(urlForPage(pg), extraMs);
  }));
  return mergeListPages([head].concat(rest));
}
// Candidates in priority order, SEQUENTIALLY within the shared
// deadline: primary first page cap 6s, fallbacks cap 3s, so
// fallbacks never steal bandwidth from the primary first page.
async function tryMergedCandidates(urlForPageList, page, deadline) {
  deadline = deadline || Date.now() + 12000;
  for (let c = 0; c < urlForPageList.length; c++) {
    if (deadline - Date.now() < 1200) break;
    const items = await fetchListPages(urlForPageList[c], page,
      c === 0 ? (urlForPageList.length > 1 ? LIST_TIMEOUT_MS : 9000)
              : LIST_FALLBACK_TIMEOUT_MS, deadline);
    if (items.length) return items;
  }
  return [];
}

// Try each URL in order; first non-empty list wins. Errors are kept so
// the caller can report them instead of silently showing nothing.
async function tryListUrls(urls, deadline) {
  // Sequential, primary first (30s), fallbacks 15s: candidates must
  // not race each other on this slow source. Errors are kept so the
  // caller can report them instead of silently showing nothing.
  deadline = deadline || Date.now() + 12000;
  let firstResult = null;
  for (let i = 0; i < urls.length; i++) {
    if (deadline - Date.now() < 800) break;
    let result;
    try { result = { items: parseList(await withTimeout(fetchHtml(urls[i]),
      Math.min(i === 0 ? LIST_TIMEOUT_MS : LIST_FALLBACK_TIMEOUT_MS,
        Math.max(500, deadline - Date.now())), "搜索请求")), url: urls[i] }; }
    catch (e) { result = { items: [], url: urls[i], error: e }; }
    if (!firstResult) firstResult = result;
    if (result.items.length) return result;
  }
  return firstResult || { items: [], url: urls[0] || "" };
}

// Category entrance: primary path first; on failure/empty, fall back
// to site search (both /?s=<kw> and /search/<kw>/ forms are tried).
// Page 1 with nothing anywhere is an explicit error, never a blank list.
async function loadCatalog(params, path, fallbackKw, label) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Math.max(1, Math.floor(Number(params && params.page)) || 1);
  const slug = path.replace(/^\/|\/$/g, "");
  const cands = slug ? [path, "/category/" + slug + "/"] : [path];
  const generators = [];
  cands.forEach(function (c) {
    const gen = function (pg) { return pagedUrl(c, pg); };
    if (!generators.some(function (g) { return g(1) === gen(1); }))
      generators.push(gen);
  });
  if (fallbackKw) generators.push(function (pg) {
    return searchUrls(fallbackKw, pg)[0];
  });
  let items = await tryMergedCandidates(generators, page);
  if (label === "有码") items = items.filter(function(it){ return !/uncensored|leak/i.test(it.id); });
  if (!items.length) {
    if (page === 1) throw new Error(label + "没有解析到影片（分类路径未命中，未回退首页）：" +
      generators.map(function (g) { return g(page); }).join(" , "));
    return [];
  }
  return items;
}

async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Math.max(1, Math.floor(Number(params && params.page)) || 1);
  // 河北彩花 first: her /star/ page. Fallback chain if that path fails
  // or parses empty: site search "Saika Kawakita", then New Release
  // (homepage) as a last resort so the entrance is never blank -- that
  // last step shows general new releases, NOT her films, and only
  // happens if both her page and search are broken.
  const deadline = Date.now() + 12000;
  let items = await tryMergedCandidates([
    function (pg) { return pagedUrl("/star/Saika-Kawakita/", pg); },
    function (pg) { return pagedUrl("/star/kawakita-saika/", pg); },
    function (pg) { return searchUrls("Saika Kawakita", pg)[0]; }
  ], page, deadline);
  if (items.length) return items;
  if (deadline - Date.now() > 1200)
    items = await fetchListPages(function (pg) { return pagedUrl("/", pg); },
      page, LIST_FALLBACK_TIMEOUT_MS, deadline);
  if (items.length) { items.forEach(function(it){ it.title="【回退新作·非河北彩花】"+it.title; }); return items; }
  if (page === 1) {
    throw new Error("河北彩花列表没有解析到影片：" + pagedUrl("/star/Saika-Kawakita/", page));
  }
  return [];
}

async function load_new_release(params) { return loadCatalog(params, "/", "new release", "新作上市"); }
async function load_uncensor(params) { return loadCatalog(params, "/uncensor/", "uncensored", "无码"); }
async function load_censor(params) { return loadCatalog(params, "/censor/", "censored", "有码"); }
async function load_best_rated(params) { return loadCatalog(params, "/best-rated/", "Best Rated", "最佳评分"); }

// Rex genre/peoples click: detail genreItems/peoples id opens a list;
// the entry receives genreId/peopleId params, NOT loadDetail(link).
// Ids are site paths (/star/<Name>/, /director/<slug>/, /maker/<slug>/,
// /category/<slug>/, /censor/, ...); legacy forms (bare slug,
// "search:<kw>", full URL) are also accepted. No fallback to the
// entry's own list: unresolvable/empty throws instead of wrong content.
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
function slugifyName(name) {
  return String(name || "").trim().replace(/\s+/g, "-");
}
function resolveFilterGenerators(params) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  // Search form "search:<kw>" (front 中文字幕 tag, director/maker with
  // no site page), "/search/<kw>/" and "/?s=<kw>" all mean site search.
  const sm = f.value.match(/^search[:\/](.+)$/i) ||
    f.value.match(/^\/?search\/([^/?#]+)\/?$/i) ||
    f.value.match(/[?&]s=([^&#]+)/);
  if (sm) {
    const kw = safeDecode(sm[1]);
    return [function (pg) { return searchUrls(kw, pg)[0]; },
            function (pg) { return searchUrls(kw, pg)[1]; }];
  }
  const v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(star|director|maker|category|tag|code|actress|model|actor)\/[^/]+\/?$/i.test(v) ||
      /^\/(censor|uncensor|best-rated|new-release)\/?$/i.test(v)) {
    const path = encodeURI(safeDecode(v));
    return [function (pg) { return pagedUrl(path, pg); }];
  }
  let m = v.match(/^(star|director|maker|category|tag|code)[:\/](.+)$/i);
  if (m) {
    const path2 = "/" + m[1].toLowerCase() + "/" + slugifyName(m[2]) + "/";
    return [function (pg) { return pagedUrl(path2, pg); }];
  }
  if ((m = v.match(/^(?:genre)[:\/](.+)$/i))) {
    const path3 = "/category/" + slugifyName(m[1]) + "/";
    return [function (pg) { return pagedUrl(path3, pg); }];
  }
  if ((m = v.match(/^(?:people|person|actress)[:\/](.+)$/i))) {
    const path4 = "/star/" + slugifyName(m[1]) + "/";
    return [function (pg) { return pagedUrl(path4, pg); }];
  }
  if (v.charAt(0) !== "/") {
    // Bare people id is a star name/slug; bare genre id is a category.
    const path5 = (f.kind === "people" ? "/star/" : "/category/") +
      slugifyName(v) + "/";
    return [function (pg) { return pagedUrl(path5, pg); }];
  }
  throw new Error("无法识别的分类/女优标识：" + f.value);
}

async function loadFilterList(params, deadline) {
  deadline = deadline || Date.now() + 12000;
  const generators = resolveFilterGenerators(params);
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const items = await tryMergedCandidates(generators, page, deadline);
  if (items.length) return items;
  // Category-style ids get the same site-search fallback as entrances.
  const path = generators[0](1).replace(/^https?:\/\/[^/]+/i, "");
  const kw = { "/uncensor/": "uncensored", "/censor/": "censored",
    "/best-rated/": "Best Rated" }[path.replace(/page\/\d+\/$/, "")];
  if (kw) {
    const viaSearch = deadline - Date.now() > 1200
      ? await tryMergedCandidates([
          function (pg) { return searchUrls(kw, pg)[0]; },
          function (pg) { return searchUrls(kw, pg)[1]; }
        ], page, deadline)
      : [];
    if (viaSearch.length) return viaSearch;
  }
  if (page > 1) return [];
  throw new Error("该分类/女优页面没有解析到影片：" + generators[0](page));
}

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  if (page === 1) {
    // 番号直达 /<CODE>/, keeping any version suffix the user typed
    // (JUR-446-UNCENSORED-EDIT, JUR-446-LEAK, JUR-446-SUB, ...).
    const codeM = kw.match(/^([A-Za-z]{2,10})-?(\d{2,7})(?:[-_\s]+(.+))?$/);
    const suffixOk = !codeM || !codeM[3] ||
      /^(uncensored(?:[-_\s]?edit)?|leak|sub(?:title)?|chinese[-_\s]?sub(?:title)?)$/i.test(codeM[3].trim());
    if (codeM && suffixOk) {
      const code = (codeM[1] + "-" + codeM[2]).toUpperCase();
      const slug = code + (codeM[3]
        ? "-" + codeM[3].trim().toUpperCase().replace(/[\s_]+/g, "-") : "");
      return [{ id: slug, type: "url", link: BASE + "/" + slug + "/",
        title: withVersionLabel(code, slug), mediaType: "movie",
        customHeaders: coverHeaders(), headers: coverHeaders() }];
    }
    if (/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+$/.test(kw) && isDetailSlug(kw)) {
      const slug = kw.toUpperCase();
      return [{ id: slug, type: "url", link: BASE + "/" + slug + "/",
        title: withVersionLabel(codeFromSlug(slug) || slug, slug),
        mediaType: "movie",
        customHeaders: coverHeaders(), headers: coverHeaders() }];
    }
  }
  const items = await tryMergedCandidates([
    function (pg) { return searchUrls(kw, pg)[0]; },
    function (pg) { return searchUrls(kw, pg)[1]; }
  ], page);
  if (items.length) return items;
  if (page === 1) throw new Error("没有搜到：" + kw);
  return [];
}

function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/[\/_-](2160|1440|1080|720|480|360|240)(?:[\/_.-]|$)/);
  return m ? Number(m[1]) : 0;
}
function extractStreams(html) {
  const urls = [];
  const push = function (u) {
    const v = absUrl(String(u || "").replace(/\\\//g, "/").replace(/&amp;/g, "&"));
    if (!v || /_preview\.mp4|kwai|doubleclick/i.test(v)) return;
    if (urls.indexOf(v) < 0) urls.push(v);
  };
  const text = String(html || "");
  let m;
  const named = /(?:hlsUrl|videoUrl|sourceUrl|file|hls|src)\s*[:=]\s*['"]([^'"]+\.(?:m3u8|mp4)[^'"]*)['"]/gi;
  while ((m = named.exec(text)) !== null) push(m[1]);
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g;
  while ((m = re.exec(text)) !== null) push(m[0]);
  const esc = /https?%3A%2F%2F[^\s'"<>]+?\.(?:m3u8|mp4)(?:%3F[^\s'"<>]*)?/gi;
  while ((m = esc.exec(text)) !== null) {
    try { push(decodeURIComponent(m[0])); } catch (e) {}
  }
  // Some embed players hide the playlist behind atob("...").
  const b64 = /atob\(\s*['"]([A-Za-z0-9+/=]{24,})['"]\s*\)/g;
  while ((m = b64.exec(text)) !== null) {
    try {
      if (typeof atob === "function") {
        const decoded = atob(m[1]);
        if (/\.(m3u8|mp4)/i.test(decoded)) push(decoded.trim());
      }
    } catch (e) {}
  }
  urls.sort(function (x, y) {
    return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
      qualityNum(y) - qualityNum(x);
  });
  return urls;
}

// Player iframe candidates, many writings: iframe/embed src and lazy
// variants, plus dooplayer/mostplayer (or generic /embed/) URLs buried
// in scripts. Relative and protocol-relative forms go through absUrl.
function embedUrls(html, $) {
  const out = [];
  const add = function (u) {
    const v = absUrl(String(u || "").replace(/\\\//g, "/"));
    if (!v || /\.(jpe?g|png|webp|gif|css|ico)(\?|#|$)/i.test(v)) return;
    if (out.indexOf(v) < 0) out.push(v);
  };
  $("iframe, embed").each(function () {
    const el = $(this);
    add(el.attr("src")); add(el.attr("data-src"));
    add(el.attr("data-lazy-src")); add(el.attr("data-url"));
    add(el.attr("data-embed"));
  });
  let m;
  const re = /https?:\/\/[^\s'"<>\\]*(?:dooplayer\.com|mostplayer\.com|\/embed\/)[^\s'"<>\\]*/gi;
  while ((m = re.exec(String(html || ""))) !== null) add(m[0]);
  return out;
}

// Recursively walk detail -> player iframe (dooplayer/mostplayer) ->
// nested iframe, collecting m3u8/mp4 at every level. Bounded: depth 3,
// at most 8 fetches, visited set; embed failures degrade silently,
// only the detail fetch itself may throw.
async function resolveStreams(link) {
  // Level-parallel BFS (was a serial queue: detail -> embed ->
  // nested embed each stacked the slow source's 18-36s before
  // 起播). Same bounds as before -- depth 3, at most 8 fetches,
  // visited set -- but every frontier level is fetched concurrently.
  // Per-request deadline: detail/same-site pages keep the 45s detail
  // cap (source is slow; a shorter cap would cut working pages),
  // external embed hosts (dooplayer/mostplayer) get 10s. The
  // source's own slowness is not fixable here.
  let frontier = [{ url: link, referer: "", depth: 0 }];
  const visited = {};
  const streams = [];
  let detailHtml = "";
  let fetches = 0;
  while (frontier.length && fetches < 8) {
    const jobs = [];
    frontier.forEach(function (job) {
      if (!job.url || visited[job.url] || jobs.length >= 8 - fetches) return;
      visited[job.url] = 1;
      jobs.push(job);
    });
    frontier = [];
    if (!jobs.length) break;
    fetches += jobs.length;
    const pages = await Promise.all(jobs.map(async function (job) {
      const fetchMs = (job.depth === 0 ||
        /^https?:\/\/(www\.)?javmost\.(com|ws)\//i.test(job.url))
        ? DETAIL_TIMEOUT_MS : 10000;
      try {
        const html = await withTimeout(
          fetchHtml(job.url, job.referer || undefined), fetchMs, "详情/播放源请求");
        return { job: job, html: html };
      } catch (e) {
        if (job.depth === 0) throw e;
        return null; // one dead/timed-out embed must not kill the rest
      }
    }));
    pages.forEach(function (page) {
      if (!page) return;
      const job = page.job, html = page.html;
      if (job.depth === 0) detailHtml = html;
      extractStreams(html).forEach(function (u) {
        if (streams.indexOf(u) < 0) streams.push(u);
      });
      if (job.depth < 3) {
        const $ = Widget.html.load(html);
        embedUrls(html, $).forEach(function (u) {
          if (u !== job.url && !visited[u] &&
              !frontier.some(function (f) { return f.url === u; })) {
            frontier.push({ url: u, referer: job.url, depth: job.depth + 1 });
          }
        });
      }
    });
  }
  streams.sort(function (x, y) {
    return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
      qualityNum(y) - qualityNum(x);
  });
  return { html: detailHtml, streams: streams };
}

// Cache key v1: entries carry briefName (full synopsis for the
// resource name, like MissAV/JavRate/JAVDay) so own / cached / CDN
// answers never show a bare "JavMost".
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("javmost:streams:v1:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams || []).forEach(function (x) {
    var u = typeof x === "string" ? x : (x && x.url);
    if (u) { try { Widget.storage.set("javmost:streams:v1:" + u, payload); } catch (e) {} }
  });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("javmost:streams:v1:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
  } catch (e) {}
  return null;
}

// Full synopsis for resource name (description must stay the quality
// group key). Rex also parses quality tokens out of the resource NAME:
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
function briefFromHtml(html, slug, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const title = cleanText(pre ? pre.title :
      ($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d("meta[property='og:description']").attr("content") || ""))
      .replace(/https?:\/\/\S+/g, ""));
    const slugSeg = slugFromLink(slug) || String(slug || "");
    const code = codeFromSlug(slugSeg) ||
      ((title.match(/\b([A-Za-z]{2,10})-(\d{2,7})(?!\d)/) || []).slice(1).join("-").toUpperCase());
    const extra = pre ? pre.extra : detailExtra(html, $d, slugSeg, "");
    const lines = [];
    if (code) lines.push("番号：" + code);
    const labels = versionLabels(slugSeg + " " + title);
    if (labels.length) lines.push("版本：" + labels.join("、"));
    if (title) lines.push("标题：" + title);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    const directors = extra.peoples.filter(function (p) { return p.role === "导演"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (directors.length) lines.push("导演：" + directors.map(function (p) { return p.title; }).join("、"));
    if (extra.maker) lines.push("厂商：" + extra.maker);
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) lines.push("时长：" + secToDurText(extra.duration));
    if (extra.rating) lines.push("评分：" + extra.rating);
    const tags = extra.genreItems.map(function (g) { return g.title; })
      .filter(function (t) { return t && t !== extra.maker && !isFrontTagTitle(t); });
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    const views = extra.lines.filter(function (l) { return /^观看：/.test(l); })[0];
    if (views) lines.push(views);
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("JavMost" + (code ? " · " + code : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "JavMost"; }
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = /^https?:\/\/(www\.)?javmost\.(com|ws)\//i.test(link) &&
    isDetailSlug(slugFromLink(link));
  const entry = cachedEntry(link);
  // Own detail / own cached CDN only; no cross-site 番号 answering
  // (unverified site, conservative -- unlike Jable).
  if (!isDetail && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Cached streams (300s internal cache, already past the 60s
  // detail alignment) without a briefName are answered as-is:
  // re-resolving detail+embeds on this slow source just for the
  // synopsis blocked 起播.
  if (isDetail && !streams) {
    try {
      const resolved = await resolveStreams(link);
      if (!streams) streams = resolved.streams;
      if (!briefName) briefName = briefFromHtml(resolved.html, slugFromLink(link));
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  if (!streams) streams = [];
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "JavMost", url: u, playerType: "app",
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

// --- detail enrichment helpers (extra parsing is best-effort: failures
// degrade to the plain detail instead of breaking playback) ---
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function secToDurText(sec) {
  sec = Math.round(Number(sec) || 0);
  if (!sec) return "";
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  const p = function (n) { return (n < 10 ? "0" : "") + n; };
  return h ? h + ":" + p(m) + ":" + p(s) : m + ":" + p(s);
}
function durTextToSec(t) {
  const s = String(t || "");
  let m = s.match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
  if (m) return Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  m = s.match(/(\d{1,4})\s*(?:min|mins|minutes|分钟|分)/i);
  return m ? Number(m[1]) * 60 : 0;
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
function inChrome($, el) {
  return $(el).closest("nav, header, footer, .menu, .nav, .navigation, .header, .footer").length > 0;
}
// Info-block text fallback: "Release Date: 2024-01-02  Duration:
// 1:58:20  Director: X  Maker: Y" style lines, English or Chinese.
function infoFromText(text) {
  const t = cleanText(text);
  const info = {};
  let m = t.match(/(?:release\s*date|date|发布日期|发行日期|発売日)\s*[:：]?\s*(\d{4})[-/](\d{1,2})[-/](\d{1,2})/i);
  if (m) {
    info.releaseDate = m[1] + "-" +
      (m[2].length < 2 ? "0" : "") + m[2] + "-" +
      (m[3].length < 2 ? "0" : "") + m[3];
  }
  m = t.match(/(?:duration|length|runtime|时长|長さ)\s*[:：]?\s*(\d{1,2}:\d{2}(?::\d{2})?|\d{1,4}\s*(?:min|mins|minutes|分钟|分))/i);
  if (m) info.duration = durTextToSec(m[1]);
  const stop = "(?=\\s*(?:release\\s*date|date|duration|length|runtime|director|maker|studio|label|actress|star|porn\\s*star|category|censor|code|发布日期|时长|导演|厂商|女优)\\s*[:：]|$)";
  m = t.match(new RegExp("(?:director|导演)\\s*[:：]\\s*([^|]{1,40}?)" + stop, "i"));
  if (m) info.director = cleanText(m[1]);
  m = t.match(new RegExp("(?:maker|studio|label|厂商|制作商|片商)\\s*[:：]\\s*([^|]{1,40}?)" + stop, "i"));
  if (m) info.maker = cleanText(m[1]);
  m = t.match(new RegExp("(?:actress|porn\\s*star|star|女优|演员)\\s*[:：]\\s*([^|]{1,80}?)" + stop, "i"));
  if (m) info.actress = cleanText(m[1]);
  return info;
}

// Detail parsing: meta/JSON-LD first, scoped /star/ /director/ /maker/
// and category links second, info-block text last. 女优 and category
// (incl. maker/code/censor) entries stay clickable via peoples /
// genreItems ids that resolveFilterGenerators understands.
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [],
    backdropPaths: [], lines: [], maker: "" };
  try {
    const ld = ldVideo($) || {};
    const seenPeople = {};
    const addPeople = function (id, name, role, avatar) {
      name = cleanText(name);
      if (!id || !name || name.length > 40 || seenPeople[id]) return;
      seenPeople[id] = 1;
      const p = { id: id, title: name, role: role };
      if (avatar) p.avatar = avatar;
      extra.peoples.push(p);
    };
    $("a[href*='/star/'], a[href*='/actress'], a[href*='/model/'], a[href*='/actor/']")
      .each(function () {
        const a = $(this);
        if (inChrome($, this)) return;
        const m = String(a.attr("href") || "")
          .match(/\/(star|actress(?:es)?|model|actor)\/([^/?#]+)/i);
        if (!m) return;
        const img = a.find("img").first();
        addPeople("/" + m[1].toLowerCase() + "/" + m[2] + "/",
          a.attr("title") || a.text(), "女优",
          absUrl(img.attr("data-src") || img.attr("src") || ""));
      });
    $("a[href*='/director']").each(function () {
      const a = $(this);
      if (inChrome($, this)) return;
      const m = String(a.attr("href") || "").match(/\/(directors?)\/([^/?#]+)/i);
      if (!m) return;
      addPeople("/" + m[1].toLowerCase() + "/" + m[2] + "/",
        a.attr("title") || a.text(), "导演", "");
    });
    const seenGenre = {};
    const addGenre = function (id, name) {
      name = cleanText(name);
      if (!id || !name || name.length > 40 || seenGenre[id]) return;
      seenGenre[id] = 1;
      extra.genreItems.push({ id: id, title: name });
    };
    $("a[href]").each(function () {
      const a = $(this);
      if (inChrome($, this)) return;
      const path = String(a.attr("href") || "")
        .replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
      let m = path.match(/^\/(category|tag|code|maker)\/([^/]+)\/?$/i);
      if (m) {
        const id = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
        addGenre(id, a.attr("title") || a.text());
        if (m[1].toLowerCase() === "maker" && !extra.maker) {
          extra.maker = cleanText(a.text());
        }
        return;
      }
      m = path.match(/^\/(censor|uncensor|best-rated)\/?$/i);
      if (m) addGenre("/" + m[1].toLowerCase() + "/", a.attr("title") || a.text());
    });
    const info = infoFromText($("main, article").first().text() || $("body").text());
    // Text-only fallbacks (no site page): search-form ids stay clickable.
    if (info.actress && !extra.peoples.some(function (p) { return p.role === "女优"; })) {
      info.actress.split(/[,，、/]/).slice(0, 6).forEach(function (name) {
        name = cleanText(name);
        if (name) addPeople("/star/" + slugifyName(name) + "/", name, "女优", "");
      });
    }
    if (info.director && !extra.peoples.some(function (p) { return p.role === "导演"; })) {
      addPeople("search:" + info.director, info.director, "导演", "");
    }
    if (!extra.peoples.some(function (p) { return p.role === "导演"; })) {
      const dirs = ld && ld.director ? [].concat(ld.director) : [];
      dirs.forEach(function (d) {
        const name = typeof d === "string" ? d : d && d.name;
        const href = String((d && d.url) || "");
        const dm = href.match(/\/(directors?)\/([^/?#]+)/i);
        if (name) {
          addPeople(dm ? "/" + dm[1].toLowerCase() + "/" + dm[2] + "/"
            : "search:" + cleanText(name), name, "导演", "");
        }
      });
    }
    if (!extra.maker && info.maker) {
      extra.maker = info.maker;
      addGenre("search:" + info.maker, info.maker);
    }
    extra.peoples = extra.peoples.slice(0, 12);
    extra.genreItems = extra.genreItems.slice(0, 24);
    const published = $("meta[property='article:published_time']").attr("content") ||
      ld.uploadDate || ld.datePublished ||
      $("time[datetime]").first().attr("datetime") || info.releaseDate || "";
    if (published) extra.releaseDate = String(published).slice(0, 10);
    extra.duration = Number($("meta[property='og:video:duration']").attr("content")) ||
      isoDurToSec(ld.duration) || info.duration || 0;
    if (ld.aggregateRating && Number(ld.aggregateRating.ratingValue)) {
      extra.rating = Number(ld.aggregateRating.ratingValue);
    }
    const viewsM = cleanText($("main, article").first().text())
      .match(/([\d,]{2,})\s*(?:views?|次观看|次觀看|观看|觀看)/i);
    const seenImg = {};
    if (cover) { extra.backdropPaths.push(cover); seenImg[cover] = 1; }
    $("article img, main img").each(function () {
      if (extra.backdropPaths.length >= 12) return;
      const img = $(this);
      const src = pickCover($, img, img.parent());
      if (!src || seenImg[src] || /logo|avatar|icon|banner|ads?\b/i.test(src)) return;
      const cardLink = img.closest("a[href]");
      if (cardLink.length && isDetailSlug(slugFromLink(absUrl(cardLink.attr("href"))))) return;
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
    if (extra.maker) extra.lines.push("厂商：" + extra.maker);
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) extra.lines.push("时长：" + secToDurText(extra.duration));
    if (viewsM) extra.lines.push("观看：" + viewsM[1]);
    extra.relatedItems = parseList(html).filter(function (x) {
      return x.id.toLowerCase() !== String(slug || "").toLowerCase();
    }).slice(0, 24);
  } catch (e) {}
  return extra;
}

// Front genre tags: detect 无码/有码/中文字幕 from slug/title/description/
// tags text only (never whole-page text: the menu carries Censor /
// Uncensor on every page). 无码 (incl. 無碼/uncensored/uncensor) wins
// over 有码 (incl. 有碼/censored/censor): mutually exclusive, and the
// uncensor forms contain the censor forms, so judge them first.
// Order: 无码/有码, then 中文字幕. Same-name/synonym tags are dropped
// so the front tag is not duplicated.
function isFrontTagTitle(name) {
  const t = String(name || "").trim();
  return /^(無碼|无码)(破解|流出|解放)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) || /^(un)?censor(ed)?$/i.test(t) ||
    /^(chinese\s+subtitle|subtitle\s+chinese)$/i.test(t);
}
function prependFrontGenres(genreItems, text, ids) {
  const t = String(text || "");
  const front = [];
  if (/無碼|无码|uncensored|uncensor\b/i.test(t)) {
    front.push({ id: ids.uncensored, title: "无码" });
  } else if (/有碼|有码|censored|censor\b/i.test(t)) {
    front.push({ id: ids.censored, title: "有码" });
  }
  if (/中文字幕|中文|字幕|zh[-_]hant|zh[-_]hans|chinese\s+sub|subtitle\s+chinese|chinese\s+subtitle/i.test(t)) {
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
  // Category/star/director/maker/search ids (incl. front-tag ids) land
  // here if Rex passes the genre id as link instead of genreId params:
  // answer with a list detail instead of treating it as a film slug.
  const rawLink = String(link || "");
  const pathOnly = rawLink.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(star|director|maker|category|tag|code|actress|model|actor)\/[^/]+\/?$/i.test(pathOnly) ||
      /^\/(censor|uncensor|best-rated|new-release)\/?$/i.test(pathOnly) ||
      /^search[:\/]/i.test(rawLink) ||
      (/^\/(page\/\d+\/)?$/.test(pathOnly) && /[?&]s=/.test(rawLink))) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(rawLink.replace(/^search[:\/]/i, "")
      .replace(/^.*[?&]s=/, "").split(/[&#]/)[0]
      .replace(/\/$/, "").split("/").pop() || "");
    const name = { uncensor: "无码", censor: "有码",
      "best-rated": "最佳评分", "new-release": "新作上市" }[seg.toLowerCase()] ||
      seg.replace(/-/g, " ");
    return { id: /^search[:\/]/i.test(rawLink) ? rawLink : pathOnly, type: "url",
      link: /^https?:\/\//i.test(rawLink) ? absUrl(rawLink) : BASE + pathOnly,
      title: name, mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      customHeaders: coverHeaders(), headers: coverHeaders(),
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const slug = slugFromLink(link) || String(link || "");
  const resolved = await resolveStreams(link);
  const $ = Widget.html.load(resolved.html);
  const title = cleanText($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug);
  const cover = absUrl($("meta[property='og:image']").attr("content") ||
    $("meta[name='twitter:image']").attr("content") ||
    $("video").first().attr("poster") || "") ||
    pickCover($, $("main, article").first(), $("body"));
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = resolved.streams;
  if (!streams.length) {
    throw new Error("未找到播放源（dooplayer/mostplayer 播放器结构可能已变化）");
  }
  const extra = detailExtra(resolved.html, $, slug, cover);
  // Cache with the full brief so loadResource own/cached/CDN answers
  // carry the synopsis in the resource name, not a bare "JavMost".
  const briefName = briefFromHtml(resolved.html, slug,
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  // Front tags 无码/有码/中文字幕 from slug/title/description/tags.
  // Ids: /uncensor/ and /censor/ section paths; 中文字幕 has no known
  // section page, so the search form "search:中文字幕". All three are
  // accepted by resolveFilterGenerators and by the list branch above.
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    slug, title, desc, description,
    $("meta[name='keywords']").attr("content") || "",
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/uncensor/",
    censored: "/censor/",
    subtitle: "search:中文字幕"
  }).slice(0, 24);
  const detail = {
    id: slug, type: "url", link: link,
    title: withVersionLabel(title, slug),
    posterPath: cover, coverUrl: cover, backdropPath: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie", playerType: "app",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    // 每档一季: one season per quality tier, episode 1 each.
    episodeItems: (function () {
      var seen = {};
      var tiers = streams.filter(function (u) {
        var q = qualityNum(u);
        if (!q || seen[q]) return false;
        seen[q] = 1; return true;
      }).sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      return (tiers.length ? tiers : [streams[0]]).map(function (u, i) {
        var q = qualityNum(u);
        return {
          id: slug + "-1" + (q ? "-" + q : ""), type: "url", link: link,
          title: q ? "正片 " + q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: u, playerType: "app",
          description: briefName,
          posterPath: cover, coverUrl: cover, backdropPath: cover,
          backdropPaths: cover ? [cover] : [],
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
          headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
  if (extra.peoples.length) detail.peoples = extra.peoples;
  if (extra.genreItems.length) {
    detail.genreItems = extra.genreItems;
    detail.genreTitle = extra.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  if (extra.rating) detail.rating = extra.rating;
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
