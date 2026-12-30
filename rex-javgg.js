// Rex module: JavGG (javgg.net, mirror javgg.co) - public pages only
// 1.0.0: NEW, NOT live-verified. Direct fetching of this domain is blocked
// by policy in the build environment, so this was written from
// search-indexed structure only and checked with node --check plus
// self-made HTML fixtures; playback/list behaviour needs a device check.
// Known structure: WordPress site; detail pages are root-path slugs
// starting with the code (e.g. /ssis-123-<title>/), taxonomies are
// /tag/<slug>/ and /genre/<slug>/ (paged /genre/<slug>/page/<n>/),
// categories include Censored / Decensored / HD Uncensored /
// English Subtitle / Chinese Subtitle / Amateur JAV, home sections
// Featured / New Post / Uncensored / Amateur / English Subtitle / Chinese.
// Category entry paths below are best-guess slugs: on failure/empty each
// entry falls back to a site search (?s=<keyword>) so a wrong slug does
// not leave an empty list. No cover probe: covers are kept as parsed
// (only an explicit-404 probe may swap a placeholder, and it is omitted).
var WidgetMetadata = {
  id: "com.mia.javgg",
  title: "JavGG",
  version: "1.0.12",
  requiredVersion: "0.0.7",
  contentType: "video",
  detailCacheDuration: 300,
  description: "JavGG 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://javgg.net",
  modules: [
    { id: "kawakita-saika-v3-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-v3-b4", title: "Uncensored", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "decensored-v3-b4", title: "Decensored", functionName: "load_decensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-post-v3-b4", title: "New Post", functionName: "load_new_post", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "english-subtitle-v3-b4", title: "English Subtitle", functionName: "load_english_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-subtitle-v3-b4", title: "Chinese Subtitle", functionName: "load_chinese_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-v3-b4", title: "Amateur", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://javgg.net";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await Widget.http.get(url, { headers: headers });
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/just a moment/i.test(html.slice(0, 2000)) && html.length < 30000) {
    throw new Error("被 Cloudflare 拦截，暂时无法访问 javgg.net");
  }
  return html;
}

function originOf(url) {
  const m = String(url || "").match(/^(https?:\/\/[^/?#]+)/i);
  return m ? m[1] : BASE;
}
function absUrl(href, baseUrl) {
  const h = String(href || "").replace(/&amp;/g, "&").trim();
  if (!h || h === "#" || /^(data|javascript|mailto|tel):/i.test(h)) return "";
  if (/^https?:\/\//i.test(h)) return h;
  if (h.indexOf("//") === 0) return "https:" + h;
  const origin = originOf(baseUrl || BASE);
  if (h[0] === "/") return origin + h;
  if (h[0] === "?") {
    const bp = String(baseUrl || BASE).replace(/^https?:\/\/[^/?#]+/i, "").split(/[?#]/)[0] || "/";
    return origin + bp + h;
  }
  if (baseUrl) {
    const bp = String(baseUrl).replace(/^https?:\/\/[^/?#]+/i, "").split(/[?#]/)[0];
    return origin + bp.replace(/[^/]*$/, "") + h;
  }
  return BASE + "/" + h;
}
function isSiteUrl(url) {
  return /^https?:\/\/(www\.)?javgg\.(net|co)(\/|$|\?|#)/i.test(String(url || ""));
}
function sitePath(url) {
  return String(url || "").replace(/^https?:\/\/[^/?#]+/i, "").split(/[?#]/)[0];
}
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
// Detail pages are root-path slugs: /<slug>/ with nothing before it.
function detailSlugFromLink(link) {
  const path = sitePath(link);
  const segs = path.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return segs.length ? safeDecode(segs[segs.length - 1]) : "";
}
function isLabelLink(link){ return /^\/label\/[^/]+\/?$/i.test(sitePath(link)); }

function coverHeaders() {
  return { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] };
}
// Multi-candidate cover pick (Thumbzilla/JAVDay lesson): img lazy
// attrs/srcset, video poster, data-bg, and CSS background-image.
function pickCover($, a, container) {
  const raw = [];
  const add = function (u) { if (u) raw.push(u); };
  const collectImg = function (img) {
    add(img.attr("data-src")); add(img.attr("data-original"));
    add(img.attr("data-lazy-src")); add(img.attr("data-poster"));
    add(img.attr("data-image")); add(img.attr("src"));
    add(String(img.attr("srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
    add(String(img.attr("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0]);
  };
  [a, container].forEach(function (scope) {
    if (!scope || !scope.length) return;
    scope.filter("img").each(function () { collectImg($(this)); });
    scope.find("img").each(function () { collectImg($(this)); });
    scope.find("video").each(function () { add($(this).attr("poster")); });
    scope.find("[data-bg], [data-background], [data-cover]").each(function () {
      const el = $(this);
      add(el.attr("data-bg")); add(el.attr("data-background")); add(el.attr("data-cover"));
    });
    const styled = scope.find("[style*='background']").add(scope.filter("[style*='background']"));
    styled.each(function () {
      const m = String($(this).attr("style") || "").match(/background(?:-image)?\s*:\s*url\(['"]?([^'")]+)['"]?\)/i);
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

// Index / non-detail root slugs that must never become list items.
var RESERVED_SLUGS = {
  tag: 1, genre: 1, category: 1, actress: 1, actresses: 1, actor: 1,
  actors: 1, model: 1, models: 1, star: 1, stars: 1, cast: 1, page: 1,
  search: 1, author: 1, feed: 1, home: 1, featured: 1, "new-post": 1,
  about: 1, contact: 1, dmca: 1, "privacy-policy": 1, privacy: 1,
  terms: 1, "terms-of-service": 1, login: 1, register: 1, "wp-admin": 1,
  "wp-login": 1, "wp-content": 1, "wp-includes": 1, "wp-json": 1,
  uncensored: 1, censored: 1, decensored: 1, amateur: 1,
  "english-subtitle": 1, "chinese-subtitle": 1, "hd-uncensored": 1, javhd: 1, jav: 1, star: 1, label: 1, random: 1, trending: 1
};
// Slug carries a code: ssis-123-..., ssis123-..., fc2-ppv-123456-...,
// heyzo-1234-..., or a code segment anywhere in the slug.
function isCodeSlug(slug) {
  const s = String(slug || "").toLowerCase();
  return /^[a-z]{2,10}-?\d{2,6}(?:[-_]|$)/.test(s) ||
    /^fc2[-_]?ppv[-_]?\d{4,}/.test(s) ||
    /(?:^|[-_])[a-z]{2,10}-\d{2,6}(?:[-_]|$)/.test(s);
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
  $("a[href]").each(function () {
    const a = $(this);
    if (a.closest("nav, header, footer").length) return;
    const link = absUrl(a.attr("href"));
    if (!isSiteUrl(link)) return;
    const slug = detailSlugFromLink(link);
    if (!slug || slug.indexOf(".") >= 0) return;
    const slugKey = slug.toLowerCase();
    if (RESERVED_SLUGS[slugKey] || /^wp-/.test(slugKey) || seen[slugKey]) return;
    let container = a.closest("article, li, .post, .video-item, .item, .card, .thumb, .thumbnail");
    if (!container.length) container = a.parent();
    const img = a.find("img").first();
    // Accept a root slug when it carries a code, or when it sits in an
    // article/card with a cover or heading (generic WP tube markup).
    if (a.closest("aside, .sidebar, #sidebar, .widget").length) return;
    if (!isLabelLink(link) && !isCodeSlug(slug)) return;
    let title = (a.attr("title") || img.attr("alt") ||
      container.find("h2, h3, .title, .entry-title, .video-title").first().text() ||
      a.text() || "").replace(/\s+/g, " ").trim();
    title = title.replace(/(^|\D)\d{1,2}:\d{2}(:\d{2})?(?!\d)/g, "$1 ").replace(/\s+/g, " ").trim();
    if (!title || title.length < 2) return;
    if (!isCodeSlug(slug) &&
        /^(home|featured|new post|uncensored|censored|decensored|amateur|english subtitle|chinese subtitle)$/i.test(title)) return;
    seen[slugKey] = 1;
    const cover = pickCover($, a, container);
    // No leading \b: card text concatenates without whitespace in
    // cheerio ("...Title1:58:20"), which has no word boundary.
    const durMatch = container.text().match(/(?:^|\D)(\d{1,2}:\d{2}(?::\d{2})?)(?!\d)/);
    items.push({
      id: slugKey, type: "url", link: link,
      title: title.slice(0, 160), posterPath: cover, coverUrl: cover,
      backdropPath: cover, backdropPaths: cover ? [cover] : [],
      customHeaders: coverHeaders(), headers: coverHeaders(),
      durationText: durMatch ? durMatch[1] : undefined, mediaType: "movie"
    });
  });
  return sortUncensoredFirst(items);
}

// WordPress pagination: /page/<n>/ for home/tag/genre, /page/<n>/?s=<kw>
// for search.
function pagedPath(path, page) {
  const p = path.charAt(0) === "/" ? path : "/" + path;
  return BASE + p.replace(/\/?$/, "/") + (page > 1 ? "page/" + page + "/" : "");
}
function searchUrl(kw, page) {
  return BASE + (page > 1 ? "/page/" + page + "/" : "/") +
    "?s=" + encodeURIComponent(kw);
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

// Try candidate URLs in order; a fetch failure or an empty parse moves
// on to the next candidate (category slug guesses must not end empty).
async function tryUrls(urls, deadline) {
  // Sequential within the shared deadline, primary cap 6s,
  // fallbacks cap 3s: candidates must not race each other.
  deadline = deadline || Date.now() + 12000;
  for (let i = 0; i < urls.length; i++) {
    if (deadline - Date.now() < 800) break;
    try {
      const items = parseList(await withTimeout(fetchHtml(urls[i]),
        Math.min(i === 0 ? LIST_TIMEOUT_MS : LIST_FALLBACK_TIMEOUT_MS,
          Math.max(500, deadline - Date.now())), "搜索请求"));
      if (items.length) return items;
    } catch (e) { /* next candidate */ }
  }
  return [];
}

// Rex genre/peoples click: detail page uses genreItems/peoples id to open
// a list; the list entry receives genreId/peopleId params, NOT
// loadDetail(link). Ids are site paths (/genre/<slug>/, /tag/<slug>/,
// /actress/<slug>/); legacy forms (bare slug, "genre:<slug>",
// "search:<kw>", full URL, /?s=<kw>) are also accepted. If the resolved
// path fails or parses empty, fall back to a site search for the slug
// words / name; only then throw instead of showing an empty list.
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
function resolveFilter(params) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const sm = f.value.match(/^search[:\/](.+)$/i) ||
    f.value.match(/^\/?search\/([^/?#]+)\/?$/i) ||
    f.value.match(/[?&]s=([^&#]+)/);
  if (sm) {
    const kw = safeDecode(sm[1].replace(/\/$/, ""));
    return { generators: [function (pg) { return searchUrl(kw, pg); }],
      keyword: kw, page: page };
  }
  const v = f.value.replace(/^https?:\/\/[^/?#]+/i, "").split(/[?#]/)[0];
  let m = v.match(/^\/?(tag|genre|category|actress(?:es)?|actor|model|star|cast|directors?)\/([^/]+)\/?$/i);
  if (m) {
    const slug = safeDecode(m[2]);
    const taxPath = "/" + m[1].toLowerCase() + "/" + encodeURIComponent(slug) + "/";
    return { generators: [function (pg) { return pagedPath(taxPath, pg); }],
      keyword: slug.replace(/[-_]+/g, " "), page: page };
  }
  m = v.match(/^(tag|genre|category|actress|people|person|directors?)[:\/](.+)$/i);
  if (m) {
    const kind = m[1].toLowerCase();
    const slug = safeDecode(m[2].replace(/\/$/, ""));
    const tax = kind === "people" || kind === "person" || kind === "actress" ? "actress"
      : kind.indexOf("director") === 0 ? "director" : kind;
    const taxPath2 = "/" + tax + "/" + encodeURIComponent(slug) + "/";
    return { generators: [function (pg) { return pagedPath(taxPath2, pg); }],
      keyword: slug.replace(/[-_]+/g, " "), page: page };
  }
  if (v.charAt(0) !== "/" && v) {
    const slug = safeDecode(v.replace(/\/$/, ""));
    if (/\s/.test(slug)) {
      return { generators: [function (pg) { return searchUrl(slug, pg); }],
        keyword: slug, page: page };
    }
    // Bare slug: genre entries try /genre/ then /tag/; people /actress/.
    const paths = f.kind === "people"
      ? ["/actress/" + encodeURIComponent(slug) + "/"]
      : ["/genre/" + encodeURIComponent(slug) + "/",
         "/tag/" + encodeURIComponent(slug) + "/"];
    return { generators: paths.map(function (p) {
        return function (pg) { return pagedPath(p, pg); };
      }), keyword: slug.replace(/[-_]+/g, " "), page: page };
  }
  throw new Error("无法识别的分类/女优标识：" + f.value);
}
async function loadFilterList(params, deadline) {
  deadline = deadline || Date.now() + 12000;
  const r = resolveFilter(params);
  let items = await tryMergedCandidates(r.generators, r.page, deadline);
  if (!items.length && r.keyword && deadline - Date.now() > 1200) {
    items = await fetchListPages(function (pg) {
      return searchUrl(r.keyword, pg);
    }, r.page, LIST_FALLBACK_TIMEOUT_MS, deadline);
  }
  if (!items.length) {
    if (r.page > 1) return [];
    throw new Error("该分类/女优页面没有解析到影片：" +
      r.generators.map(function (g) { return g(r.page); }).join(" , "));
  }
  return items;
}

// Category entry: candidate paths first, site-search keyword fallback.
async function loadCatalog(params, paths, keyword, label) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const generators = paths.map(function (p) {
    return function (pg) { return pagedPath(p, pg); };
  });
  if (keyword) generators.push(function (pg) { return searchUrl(keyword, pg); });
  let items = await tryMergedCandidates(generators, page);
  if (!items.length) {
    if (page > 1) return [];
    throw new Error(label + " 没有解析到影片：" +
      generators.map(function (g) { return g(page); }).join(" , "));
  }
  return items;
}

async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const deadline = Date.now() + 12000;
  let items = await tryMergedCandidates([
    function (pg) { return searchUrl("Saika Kawakita", pg); },
    function (pg) { return pagedPath("/star/saika-kawakita/", pg); },
    function (pg) { return pagedPath("/actress/saika-kawakita/", pg); }
  ], page, deadline);
  if (!items.length && deadline - Date.now() > 1200) {
    items = await fetchListPages(function (pg) { return pagedPath("/", pg); },
      page, LIST_FALLBACK_TIMEOUT_MS, deadline);
    items.forEach(function(it){ it.title = "【回退最新帖·非河北彩花】" + it.title; });
  }
  if (!items.length) { if (page > 1) return []; throw new Error("河北彩花列表没有解析到影片"); }
  return items;
}

async function load_new_post(params) {
  return loadCatalog(params, ["/", "/new-post/"], "", "New Post");
}
async function load_uncensored(params) {
  return loadCatalog(params, ["/category/hd-uncensored/", "/category/uncensored-leak/"],
    "Uncensored", "Uncensored");
}
async function load_decensored(params) {
  return loadCatalog(params, ["/category/decensored/"],
    "Decensored", "Decensored");
}
async function load_english_subtitle(params) {
  return loadCatalog(params,
    ["/category/english-subtitle/"],
    "English Subtitle", "English Subtitle");
}
async function load_chinese_subtitle(params) {
  return loadCatalog(params,
    ["/category/chinese-subtitle/"],
    "Chinese Subtitle", "Chinese Subtitle");
}
async function load_amateur(params) {
  return loadCatalog(params,
    ["/genre/amateurs/", "/category/amateur-jav/"],
    "Amateur", "Amateur");
}

function codeOfKeyword(kw) {
  const fc2 = kw.match(/^fc2[- ]?ppv[- ]?(\d{4,})$/i);
  if (fc2) return "FC2-PPV-" + fc2[1];
  const m = kw.match(/^([A-Za-z]{2,10})-?(\d{2,6})$/);
  return m ? (m[1] + "-" + m[2]).toUpperCase() : "";
}
async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const code = codeOfKeyword(kw);
  if (code && page === 1) {
    // 番号: search first so every version (有码/无码/中字) is kept for
    // Mia to choose; exact-code matches win over loose search hits.
    const flat = code.replace(/[^A-Z0-9]/g, "");
    const deadline = Date.now() + 12000;
    const hits = await tryUrls([searchUrl(code, 1)], deadline);
    const exact = hits.filter(function (it) {
      return (it.id + " " + it.title).toUpperCase().replace(/[^A-Z0-9]/g, "")
        .indexOf(flat) >= 0;
    });
    if (exact.length) return exact;
    // 番号直达: WP root slug starts with the code, so try the bare code
    // slugs; only accept when the page canonical/og confirms the code.
    const cands = [code.toLowerCase(), code.toLowerCase().replace(/-/g, "")];
    // Slug spellings probed SEQUENTIALLY (cap 3s each within the
    // shared deadline), first confirmed wins. Degrades to hits.
    for (let ci = 0; ci < cands.length; ci++) {
      if (deadline - Date.now() < 800) break;
      try {
        const url = BASE + "/label/" + cands[ci] + "/";
        const html = await withTimeout(fetchHtml(url),
          Math.min(LIST_FALLBACK_TIMEOUT_MS,
            Math.max(500, deadline - Date.now())), "搜索请求");
        const $ = Widget.html.load(html);
        const canon = absUrl($("link[rel='canonical']").attr("href") ||
          $("meta[property='og:url']").attr("content") || "");
        const slug = isSiteUrl(canon) ? detailSlugFromLink(canon) : "";
        const title = cleanText($("meta[property='og:title']").attr("content") ||
          $("h1").first().text() || "");
        const confirmed = (slug && slug.toUpperCase().replace(/[^A-Z0-9]/g, "")
            .indexOf(flat) === 0) ||
          title.toUpperCase().replace(/[^A-Z0-9]/g, "").indexOf(flat) >= 0;
        if (confirmed && slug) {
          const cover = absUrl($("meta[property='og:image']").attr("content") || "");
          return [{ id: slug.toLowerCase(), type: "url",
            link: BASE + "/label/" + slug + "/", title: title || code,
            posterPath: cover, coverUrl: cover, backdropPath: cover,
            backdropPaths: cover ? [cover] : [],
            customHeaders: coverHeaders(), headers: coverHeaders(),
            mediaType: "movie" }];
        }
      } catch (e) { /* degrade to loose hits */ }
    }
    if (hits.length) return hits;
    throw new Error("没有搜到：" + kw);
  }
  const items = await fetchListPages(function (pg) {
    return searchUrl(kw, pg);
  }, page);
  if (!items.length) {
    if (page > 1) return [];
    throw new Error("没有搜到：" + kw);
  }
  return items;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/[\/_-](2160|1440|1080|720|480|360|240)(?:[\/_.-]|$)/);
  return m ? Number(m[1]) : 0;
}
function extractStreams(html, pageUrl) {
  const text = String(html || "").replace(/\\\//g, "/").replace(/\\u0026/gi, "&");
  const urls = [];
  const push = function (u) {
    const v = absUrl(String(u || "").trim(), pageUrl);
    if (!v || /_preview\.mp4|kwai|doubleclick/i.test(v)) return;
    if (urls.indexOf(v) < 0) urls.push(v);
  };
  let m;
  const named = /(?:hlsUrl|videoUrl|sourceUrl|file|hls|src)\s*[:=]\s*['"]([^'"]+\.(?:m3u8|mp4)[^'"]*)['"]/gi;
  while ((m = named.exec(text)) !== null) push(m[1]);
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g;
  while ((m = re.exec(text)) !== null) push(m[0]);
  const rel = /['"](\/[^\s'"<>]+\.(?:m3u8|mp4)(?:\?[^\s'"<>]*)?)['"]/g;
  while ((m = rel.exec(text)) !== null) push(m[1]);
  urls.sort(function (x, y) {
    return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
      qualityNum(y) - qualityNum(x);
  });
  return urls;
}

// Iframe/embed candidates in their many spellings: src, lazy data-*
// attrs, data-embed/data-video holders, /embed/ links, srcdoc players.
function iframeCandidates(html, pageUrl) {
  const out = [];
  const seen = {};
  const add = function (u) {
    const v = absUrl(u, pageUrl);
    if (!v || v === pageUrl || seen[v]) return;
    if (/doubleclick|googlesyndication|google-analytics|facebook\.com|twitter\.com|disqus|youtube\.com|youtu\.be|vimeo\.com/i.test(v)) return;
    if (/\.(jpe?g|png|gif|webp|css|js)(\?|#|$)/i.test(v)) return;
    seen[v] = 1;
    out.push(v);
  };
  try {
    const $ = Widget.html.load(html);
    $("iframe, embed").each(function () {
      const el = $(this);
      add(el.attr("src")); add(el.attr("data-src"));
      add(el.attr("data-lazy-src")); add(el.attr("data-video"));
      add(el.attr("data-embed")); add(el.attr("data-url"));
      const doc = el.attr("srcdoc") || "";
      const dm = doc.match(/(?:src|href)\s*=\s*['"]([^'"]+)['"]/i);
      if (dm) add(dm[1]);
    });
    $("[data-embed], [data-video-url], [data-player]").each(function () {
      const el = $(this);
      add(el.attr("data-embed")); add(el.attr("data-video-url"));
      add(el.attr("data-player"));
    });
    $("a[href*='/embed/'], a[href*='player']").each(function () {
      add($(this).attr("href"));
    });
  } catch (e) {}
  return out;
}
function looksLikePlayer(url) {
  return isSiteUrl(url) || /embed|player|video|stream|watch/i.test(url);
}
// Recursive embed extraction (depth <= 3, visited set): WP tube themes
// often nest the real player one or two iframes deep.
async function resolveStreams(link, depth, visited) {
  depth = depth || 0;
  visited = visited || {};
  // Global fetch cap (CPU guard 2026-12-30, aligned with JavMost):
  // depth 3 x 6 parallel candidates had no total bound, each page
  // DOM-parsed + regex-swept.
  if (Object.keys(visited).length >= 8) return { html: "", streams: [] };
  const key = String(link).split("#")[0];
  visited[key] = 1;
  // Per-request deadline: the detail page itself (and any same-site
  // embed) is on the slow source (18-36s/page), so it keeps the
  // 45s detail cap -- a shorter cap would cut working pages. External
  // embed hosts get 10s. Either way a hung request no longer blocks
  // 起播 indefinitely; the source's own slowness is not fixable here.
  const fetchMs = (depth === 0 || isSiteUrl(link)) ? DETAIL_TIMEOUT_MS : 10000;
  const html = await withTimeout(
    fetchHtml(link, depth > 0 ? BASE + "/" : undefined), fetchMs, "详情/播放源请求");
  let streams = extractStreams(html, link);
  if (depth < 3) {
    let cands = iframeCandidates(html, link)
      .filter(function (u) { return !visited[u.split("#")[0]]; });
    // With streams already in hand only chase player-looking embeds
    // (main player vs preview); with none, try every candidate.
    if (streams.length) cands = cands.filter(looksLikePlayer).slice(0, 3);
    else cands = cands.slice(0, 6);
    // Candidates raced in parallel (was serial: on this slow source
    // each embed page stacked another 18-36s before 起播). Same
    // candidate count, merged back in candidate order; one dead or
    // timed-out embed degrades without killing the rest.
    cands.forEach(function (u) { visited[u.split("#")[0]] = 1; });
    const subs = await Promise.all(cands.map(async function (u) {
      try { return await resolveStreams(u, depth + 1, visited); }
      catch (e) { return null; }
    }));
    subs.forEach(function (sub) {
      if (!sub) return;
      sub.streams.forEach(function (u) {
        if (streams.indexOf(u) < 0) streams.push(u);
      });
    });
    streams.sort(function (x, y) {
      return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
        qualityNum(y) - qualityNum(x);
    });
  }
  return { html: html, streams: streams };
}

// Cache (10s, matching detailCacheDuration) with the full brief so
// loadResource own/cached/CDN answers carry the synopsis in the
// resource name, not a bare "JavGG".
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("javgg:streams:v1:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  // Serialize once, reuse for every stream URL (CPU guard 2026-12-30).
  var payload = JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" });
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set("javgg:streams:v1:" + u, payload); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("javgg:streams:v1:" + link);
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
function codeFromTitleSlug(title, slug) {
  const fc2 = String(title).match(/\bFC2[- ]?PPV[- ]?(\d{4,})/i) ||
    String(slug).match(/^fc2[-_]?ppv[-_]?(\d{4,})/i);
  if (fc2) return "FC2-PPV-" + fc2[1];
  const m = String(title).match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/) ||
    String(slug).toLowerCase().match(/^([a-z]{2,10})-(\d{2,6})(?:[-_]|$)/) ||
    String(slug).toLowerCase().match(/^([a-z]{2,10})(\d{2,6})(?:[-_]|$)/);
  return m ? (m[1] + "-" + m[2]).toUpperCase() : "";
}
function briefFromHtml(html, slug, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const title = cleanText(pre ? pre.title :
      ($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d("meta[property='og:description']").attr("content") || ""))
      .replace(/https?:\/\/\S+/g, ""));
    // 番号 only when a real code appears in title or a code-shaped slug;
    // never a raw slug/link.
    const slugSeg = detailSlugFromLink(slug) ||
      String(slug || "").split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop();
    const code = codeFromTitleSlug(title, slugSeg);
    const extra = pre ? pre.extra : detailExtra(html, $d, slugSeg, "");
    const lines = [];
    if (code) lines.push("番号：" + code);
    if (title) lines.push("标题：" + title);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    const directors = extra.peoples.filter(function (p) { return p.role === "导演"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (directors.length) lines.push("导演：" + directors.map(function (p) { return p.title; }).join("、"));
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (extra.duration) lines.push("时长：" + secToDurText(extra.duration));
    if (extra.rating) lines.push("评分：" + extra.rating);
    const tags = extra.genreItems.map(function (g) { return g.title; }).filter(Boolean);
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    const views = extra.lines.filter(function (l) { return /^观看：/.test(l); })[0];
    if (views) lines.push(views);
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("JavGG" + (code ? " · " + code : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "JavGG"; }
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = isSiteUrl(link) && !!detailSlugFromLink(link);
  const entry = cachedEntry(link);
  // Own detail (javgg.net / javgg.co) / own cached CDN only; no
  // cross-site 番号 answering (unverified site, conservative).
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
      if (!briefName) briefName = briefFromHtml(resolved.html, detailSlugFromLink(link));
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
    return { name: briefName || "JavGG", url: u, playerType: "app",
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
      headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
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

// Detail parsing: meta/JSON-LD first, scoped actress/genre/tag links
// second; everything degrades silently if the markup differs.
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [], backdropPaths: [], lines: [] };
  try {
    const ld = ldVideo($) || {};
    const seenPeople = {};
    $("a[href*='/actress'], a[href*='/actor/'], a[href*='/model/'], a[href*='/star/'], a[href*='/cast/'], a[href*='/performer/']")
      .each(function () {
        const a = $(this);
        if (a.closest("nav, header, footer, aside").length) return;
        const m = (a.attr("href") || "").match(/\/(actress(?:es)?|actor|model|star|cast|performer)\/([^/?#]+)/i);
        const name = cleanText(a.text());
        if (!m || !name || name.length > 40 || seenPeople[m[2]]) return;
        seenPeople[m[2]] = 1;
        const img = a.find("img").first();
        const avatar = absUrl(img.attr("data-src") || img.attr("src") || "");
        const p = { id: "/" + m[1].toLowerCase() + "/" + m[2] + "/", title: name, role: "女优" };
        if (avatar) p.avatar = avatar;
        extra.peoples.push(p);
      });
    extra.peoples = extra.peoples.slice(0, 12);
    // Director after actresses, role 导演: only unambiguous fields --
    // /director(s)/ links, og:video:director, JSON-LD director.
    const addDirector = function (name, href) {
      name = cleanText(name);
      if (!name || name.length > 40) return;
      const h = String(href || "");
      const dm = (!/^https?:\/\//i.test(h) || isSiteUrl(h)) &&
        h.match(/\/(directors?)\/([^/?#]+)/i);
      const did = dm ? "/" + dm[1].toLowerCase() + "/" + dm[2] + "/"
                     : "search:" + name;
      if (seenPeople[did] || extra.peoples.some(function (x) { return x.title === name; })) return;
      seenPeople[did] = 1;
      extra.peoples.push({ id: did, title: name, role: "导演" });
    };
    $("a[href*='/director']").each(function () {
      const a = $(this); const href = a.attr("href") || "";
      if (a.closest("nav, header, footer, aside").length) return;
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
    const addGenre = function (a) {
      const href = a.attr("href") || "";
      const m = href.match(/\/(genre|tag|category)\/([^/?#]+)/i);
      const name = cleanText(a.text());
      if (!m || !name || name.length > 40) return;
      const gid = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
      if (seenGenre[gid]) return;
      seenGenre[gid] = 1;
      extra.genreItems.push({ id: gid, title: name });
    };
    // Genre/tag links outside nav/header/footer/aside (sidebar taxonomy
    // lists must not pollute the detail tags); categories only inside
    // the article body, so nav categories stay out.
    $("a[rel='tag'], a[href*='/genre/'], a[href*='/tag/']").each(function () {
      if (!$(this).closest("nav, header, footer, aside").length) addGenre($(this));
    });
    $("article a[href*='/category/'], main a[href*='/category/']").each(function () {
      if (!$(this).closest("nav, header, footer, aside").length) addGenre($(this));
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    const published = $("meta[property='article:published_time']").attr("content") ||
      ld.uploadDate || ld.datePublished ||
      $("time[datetime]").first().attr("datetime") || "";
    if (published) extra.releaseDate = String(published).slice(0, 10);
    extra.duration = Number($("meta[property='og:video:duration']").attr("content")) ||
      isoDurToSec(ld.duration);
    if (ld.aggregateRating && Number(ld.aggregateRating.ratingValue)) {
      extra.rating = Number(ld.aggregateRating.ratingValue);
    }
    const viewsM = cleanText($("article, main").first().text())
      .match(/([\d,]{2,})\s*(?:views?|次观看|次觀看|观看|觀看)/i);
    const seenImg = {};
    if (cover) { extra.backdropPaths.push(cover); seenImg[cover] = 1; }
    $("article img, main img").each(function () {
      if (extra.backdropPaths.length >= 12) return;
      const img = $(this);
      const src = pickCover($, img, img.parent());
      if (!src || seenImg[src] || /logo|avatar|icon|banner|ads?\b/i.test(src)) return;
      const wrap = img.closest("a[href]");
      if (wrap.length) {
        const wslug = detailSlugFromLink(absUrl(wrap.attr("href")));
        if (wslug && wslug.toLowerCase() !== String(slug).toLowerCase()) return;
      }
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
    if (viewsM) extra.lines.push("观看：" + viewsM[1]);
    extra.relatedItems = parseList(html).filter(function (x) {
      return x.id !== String(slug).toLowerCase();
    }).slice(0, 24);
  } catch (e) {}
  return extra;
}

// Front genre tags: detect 无码/有码/中文字幕 from title/description/tags
// text only (never whole-page text: nav carries those category names on
// every page). 无码 (incl. 無碼/uncensored/decensored/HD Uncensored) wins
// over 有码 (incl. 有碼/censored): mutually exclusive, and "uncensored"
// contains "censored" so it must be judged first. Order: 无码/有码, then
// 中文字幕 (incl. 中文/字幕/chinese subtitle(s)). Existing same-name /
// synonym tags are dropped so the front tag is not duped.
function isFrontTagTitle(name) {
  const t = String(name || "").trim();
  return /^(無碼|无码)(破解|流出|解放)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) ||
    /^(hd\s+)?(un)?censored$/i.test(t) || /^decensored$/i.test(t) ||
    /^chinese\s+subtitles?$/i.test(t) || /^subtitles?\s+chinese$/i.test(t);
}
function prependFrontGenres(genreItems, text, ids) {
  const t = String(text || "");
  const front = [];
  if (/無碼|无码|uncensored|decensored/i.test(t)) front.push({ id: ids.uncensored, title: "无码" });
  else if (/有碼|有码|censored/i.test(t)) front.push({ id: ids.censored, title: "有码" });
  if (/中文字幕|中文|字幕|zh[-_]hant|zh[-_]hans|subtitles?\s+chinese|chinese\s+subtitles?/i.test(t)) {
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
  // Category/tag/genre/actress/search ids (incl. front-tag ids) land
  // here if Rex passes the genre id as link instead of genreId params:
  // list detail.
  const rawLink = String(link || "");
  const pathOnly = sitePath(rawLink);
  if (/^\/(tag|genre|category|actress(?:es)?|actor|model|star|cast|directors?)\/[^/]+\/?$/i.test(pathOnly) ||
      /^search[:\/]/i.test(rawLink) ||
      (/^\/(page\/\d+\/)?$/.test(pathOnly) && /[?&]s=/.test(rawLink))) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(rawLink.replace(/^search[:\/]/i, "")
      .replace(/^.*[?&]s=/, "").split(/[&#]/)[0]
      .replace(/\/$/, "").split("/").pop() || "");
    const name = { uncensored: "无码", censored: "有码",
      decensored: "无码", "chinese-subtitle": "中文字幕" }[seg] || seg;
    return { id: /^search[:\/]/i.test(rawLink) ? rawLink : pathOnly, type: "url",
      link: /^https?:\/\//i.test(rawLink) ? rawLink : BASE + pathOnly,
      title: name, mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      customHeaders: coverHeaders(), headers: coverHeaders(),
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const resolved = await resolveStreams(link);
  const $ = Widget.html.load(resolved.html);
  const slug = detailSlugFromLink(link) || link;
  const title = ($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug).trim();
  const cover = absUrl($("meta[property='og:image']").attr("content") ||
    $("meta[name='twitter:image']").attr("content") ||
    $("video").first().attr("poster") || "", link) ||
    pickCover($, $("main, article").first(), $("body"));
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = resolved.streams;
  if (!streams.length) throw new Error("未找到播放源（播放器结构可能已变化或被拦截）");
  const extra = detailExtra(resolved.html, $, slug, cover);
  const briefName = briefFromHtml(resolved.html, slug,
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  // Front tags 无码/有码/中文字幕 first, ids are the site tag paths
  // (resolver falls back to search if a slug guess is wrong).
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    title, desc, description,
    $("meta[name='keywords']").attr("content") || "",
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/tag/uncensored/",
    censored: "/tag/censored/",
    subtitle: "/tag/chinese-subtitle/"
  }).slice(0, 24);
  const detail = {
    id: String(slug).toLowerCase(), type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPath: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie", playerType: "app",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    headers: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    // 每档一季: one season per quality tier, episode 1 each.
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (u) { var q = qualityNum(u); if (!q || seen[q]) return false; seen[q] = 1; return true; })
        .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      return (tiers.length ? tiers : [streams[0]]).map(function (u, i) {
        var q = qualityNum(u);
        return {
          id: String(slug).toLowerCase() + "-1" + (q ? "-" + q : ""), type: "url", link: link,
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
