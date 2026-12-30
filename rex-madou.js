// Rex module: Madou 麻豆社 (madou.club, madou.study, madou.mrst.one, madou.living mirrors) - public
// Verified 2026-12-27 via page text: home 最新发布 + /page/2 pagination;
// card/detail markup not visible in text fetch, so parsing is generic
// (image anchors + m3u8/mp4/iframe extraction), unverified on-device.
var WidgetMetadata = {
  id: "com.mia.madou",
  title: "麻豆社",
  version: "1.0.27",
  detailCacheDuration: 10,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "麻豆社列表、搜索与播放",
  author: "Mia",
  site: "https://madou.club",
  modules: [
    { id: "new-v3-b6", title: "最新发布", functionName: "load_new_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "madou-chuanmei-v3-b6", title: "麻豆传媒", functionName: "load_madou_chuanmei_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "guodong-v3-b6", title: "果冻传媒", functionName: "load_guodong_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "jingdong-v3-b6", title: "精东影业", functionName: "load_jingdong_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "mitao-v3-b6", title: "蜜桃影像", functionName: "load_mitao_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tianmei-v3-b6", title: "天美传媒", functionName: "load_tianmei_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "huangjia-v3-b6", title: "皇家华人", functionName: "load_huangjia_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "xingba-v3-b6", title: "杏吧", functionName: "load_xingba_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lebo-v3-b6", title: "乐播传媒", functionName: "load_lebo_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "wuya-v3-b6", title: "乌鸦传媒", functionName: "load_wuya_v3", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 10, params: [] }
  ],
  search: { id: "search-v3-b2-b6", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://madou.mrst.one";
// Page fetching only: club first, living/study/mrst are fetch
// fallbacks for list/detail/search pages and never playback sources.
// 1.0.23 (Mia): playback is club-only, study/living sources removed.
// On Mia's Japan egress madou.living pages hung for minutes and
// dash.madou.living playlist requests repeated every ~3s with no
// segments (Loon log 2026-12-29 15:45-15:46) - the living dash host
// stalls that egress, headers/token are not the cause (playlist/
// segment/key all serve bare requests; living token does not unlock
// club, club token is required there). Fixed route-side 2026-12-29:
// Loon local rule DOMAIN-SUFFIX,madou.living -> 香港自动策略, and
// Mia device-confirmed living plays in the browser via the Hong
// Kong egress, so living is back as a real fallback source.
// madou.study verified 2026-12-29 same backend (same share id,
// dash.madou.study playlist/segment/key bare 200) but still
// unverified on Mia's route, so it ranks after living.
var MIRRORS = ["madou.club", "madou.living", "madou.study", "madou.mrst.one"];
var lastGoodMirror = "";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8"
};
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const hostM = String(url).match(/^https?:\/\/(madou\.living|madou\.study|madou\.mrst\.one|madou\.club)(\/.*)?$/i);
  // Sticky mirror (2026-12-30): no timer can cut a hung first
  // mirror, so reuse the last one that answered (fetch only;
  // playback stays club-only in extractStreams).
  const hosts = (lastGoodMirror && MIRRORS.indexOf(lastGoodMirror) >= 0)
    ? [lastGoodMirror].concat(MIRRORS.filter(function (h) { return h !== lastGoodMirror; }))
    : MIRRORS;
  const tries = hostM ? hosts.map(function (h) { return "https://" + h + (hostM[2] || "/"); }) : [url];
  let lastErr = null;
  // madou.mrst.one intermittently Cloudflare-403s (verified on-device
  // 2026-12-27: detail 403 "Just a moment" then 200; rapid requests
  // also 403 the dash key). madou.club serves the same pages without
  // the challenge, so fetch club first. Keep attempts low: a burst of
  // retries is what triggers the challenge in the first place.
  const attempts = tries.concat(tries[0]);
  for (const u of attempts) {
    try {
      const r = await Widget.http.get(u, { headers: headers });
      const text = typeof r.data === "string" ? r.data : String(r.data || "");
      if (text.length > 500 && !/Just a moment|Attention Required|cf-challenge/i.test(text)) {
        if (hostM) lastGoodMirror = (u.match(/^https?:\/\/([^/]+)/) || [])[1] || lastGoodMirror;
        return text;
      }
    } catch (e) { lastErr = e; if (/404/.test(String(e && e.message))) throw e; }
  }
  // Never return a Cloudflare challenge page: parsing it produced a
  // detail with slug title, no cover and no stream (Mia 2026-12-27).
  throw lastErr || new Error("麻豆社页面获取失败（Cloudflare 拦截，稍后再试）");
}

function absUrl(u) {
  u = cleanText(String(u || "").replace(/&amp;/g, "&"));
  if (!u || /^data:/i.test(u)) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  return BASE + (u.charAt(0) === "/" ? u : "/" + u);
}
function isPlaceholder(u) {
  return !u || /^data:/i.test(u) ||
    /(placeholder|thumb\.png|blank|loading|spinner|default[-_]?img|no[-_]?image)/i.test(u);
}
function coverFromImg(img) {
  if (!img || !img.length) return "";
  const attrs = ["data-src", "data-original", "data-lazy-src", "data-lazy",
    "data-url", "data-image", "data-thumb", "data-poster", "data-echo",
    "data-img", "data-cover", "data-background", "data-bg", "data-full",
    "data-large", "data-medium", "data-actualsrc"];
  for (const k of attrs) {
    const v = img.attr(k);
    if (v && !isPlaceholder(v)) return absUrl(v);
  }
  const srcset = img.attr("data-srcset") || img.attr("srcset") || "";
  if (srcset) {
    const parts = srcset.split(",").map(function (p) { return p.trim().split(/\s+/)[0]; })
      .filter(function (p) { return p && !isPlaceholder(p); });
    if (parts.length) return absUrl(parts[parts.length - 1]);
  }
  const src = img.attr("src") || "";
  return isPlaceholder(src) ? "" : absUrl(src);
}
function coverFromStyle(el) {
  if (!el || !el.length) return "";
  const m = String(el.attr("style") || "").match(/url\(["']?([^"')]+)["']?\)/i);
  return m && !isPlaceholder(m[1]) ? absUrl(m[1]) : "";
}
function titleFromSlug(slug) {
  let t = safeDecode(String(slug || "")).replace(/\.html?$/i, "")
    .replace(/[-_]+/g, " ").trim();
  t = t.replace(/^([a-z]{2,10}\d{2,6})\b/i, function (m) { return m.toUpperCase(); });
  return cleanText(t);
}
function proxyCover(u) {
  // Verified on-device 2026-12-27: card data-src points at
  // /wp-content/uploads/... which 404s; the same file under /covers/
  // returns 200 without Referer. weserv cannot proxy this domain
  // (400 "Domain or TLD blocked by policy"), so covers go direct.
  if (!u) return "";
  // Serve covers from madou.club: same files. mrst.one
  // intermittently Cloudflare-403s image requests on-device, and
  // madou.living hotlink-403s covers whose Referer is another madou
  // host (verified 2026-12-29: living cover + mrst Referer = 403,
  // bare or club = 200; Mia black covers after living went first).
  return String(u).replace(/\/wp-content\/uploads\//i, "/covers/")
    .replace(/^https?:\/\/madou\.(mrst\.one|study|living)\//i, "https://madou.club/");
}
function coverNearSlug(html, slug) {
  // Card markup unseen in text fetch and cover attrs vary; the cover URL
  // sits in the raw HTML near the detail slug. Scan a window around each
  // slug occurrence for image URLs, preferring cover-like paths.
  const raw = String(html || "");
  const esc = String(slug).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(esc, "gi");
  let m, best = "", bestScore = -1, tries = 0;
  while ((m = re.exec(raw)) !== null && tries++ < 6) {
    const win = raw.slice(Math.max(0, m.index - 2500), m.index + 2500)
      .replace(/\\\//g, "/").replace(/&amp;/g, "&");
    const urls = win.match(/(?:https?:)?\/\/[^\s'"<>\\]+?\.(?:jpe?g|png|webp|avif)(?:\?[^\s'"<>\\]*)?|\/[^\s'"<>\\]+?\.(?:jpe?g|png|webp|avif)(?:\?[^\s'"<>\\]*)?/gi) || [];
    for (const u of urls) {
      if (isPlaceholder(u) || /(^|[-_/])(logo|icon|avatar|favicon|banner|ads?)([-_/.]|$)/i.test(u)) continue;
      let sc = 0;
      if (/(cover|poster|thumb|wp-content|uploads)/i.test(u)) sc += 3;
      if (u.toLowerCase().indexOf(String(slug).toLowerCase().slice(0, 12)) >= 0) sc += 2;
      if (sc > bestScore) { bestScore = sc; best = u; }
    }
    if (bestScore >= 3) break;
  }
  return best ? absUrl(best) : "";
}
function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [], bySlug = {};
  $("a[href]").each(function () {
    const a = $(this);
    if (a.closest("nav, header, footer").length) return;
    let href = cleanText(a.attr("href") || "");
    if (!href || href.charAt(0) === "#" || /^(javascript|mailto):/i.test(href)) return;
    const path = href.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
    if (!path || path === "/" ||
        /^\/(page|category|tag|author|search|wp-admin|wp-login|feed)\b/i.test(path)) return;
    // Detail pages all end .html; nav anchors (/tags /likes /week
    // /month) otherwise become coverless black cards in the list.
    if (!/\.html$/i.test(path)) return;
    if (/^https?:\/\//i.test(href) && !/madou\.(mrst\.one|club|study|living)/i.test(href)) return;
    const slug = path.replace(/\/$/, "").split("/").pop();
    if (!slug) return;
    const card = a.closest("article, li, div");
    let img = a.find("img").first();
    if (!img.length && card.length) img = card.find("img").first();
    let cover = coverFromImg(img) || coverFromStyle(a) ||
      (img.length ? coverFromStyle(img.parent()) : "") ||
      (card.length ? coverFromStyle(card) ||
        coverFromStyle(card.find("[style*='background']").first()) : "");
    if (!cover && card.length) {
      const ns = card.find("noscript").first().text() || "";
      const nm = ns.match(/<img[^>]+(?:data-src|data-original|src)\s*=\s*["']([^"']+)["']/i);
      if (nm && !isPlaceholder(nm[1])) cover = absUrl(nm[1]);
    }
    if (!cover && card.length) {
      // Any element/attribute in the card holding an image URL
      // (picture/source, video poster, data-* on wrapper divs).
      card.find("source, video, [data-bg], [data-background], [data-poster]").each(function () {
        if (cover) return;
        const el = $(this);
        const v = el.attr("poster") || el.attr("data-bg") || el.attr("data-background") ||
          el.attr("data-poster") || (el.attr("srcset") || el.attr("data-srcset") || "").split(",")[0].trim().split(/\s+/)[0];
        if (v && !isPlaceholder(v)) cover = absUrl(v);
      });
    }
    if (!cover) cover = coverNearSlug(html, slug);
    let title = cleanText(a.attr("title") || (img.length ? img.attr("alt") : "") || "");
    if (!title && card.length)
      title = cleanText(card.find("h1, h2, h3, h4, .title, .entry-title, .post-title").first().text());
    if (!title) title = cleanText(a.text());
    if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(title) || /^(播放|play)$/i.test(title)) title = "";
    // Detail cards split image anchor and title anchor: merge by slug so
    // the title anchor fills the image anchor (and vice versa) instead
    // of falling back to the percent-encoded slug with a black cover.
    if (!cover && !title) return;
    let item = bySlug[slug];
    if (!item) {
      item = { id: slug, type: "url",
        link: /^https?:\/\//i.test(href) ? href : absUrl(path),
        title: "", posterPath: "", coverUrl: "", mediaType: "movie",
        customHeaders: { Referer: "https://madou.club/", "User-Agent": HEADERS["User-Agent"] },
        headers: { Referer: "https://madou.club/", "User-Agent": HEADERS["User-Agent"] } };
      bySlug[slug] = item;
      items.push(item);
    }
    if (cover && !item.coverUrl) { item.coverUrl = proxyCover(cover); item.posterPath = item.coverUrl; }
    if (title) {
      // A percent-encoded slug title is far longer than the Chinese
      // title; length alone would keep the garbled one.
      const cur = item.title || "";
      const tPct = /%[0-9a-f]{2}/i.test(title), cPct = /%[0-9a-f]{2}/i.test(cur);
      if (!cur || (cPct && !tPct) || (tPct === cPct && title.length > cur.length))
        item.title = title;
    }
  });
  items.forEach(function (it) {
    if (!it.title || /%[0-9a-f]{2}/i.test(it.title)) {
      const dec = safeDecode(it.title || "");
      it.title = dec && !/%[0-9a-f]{2}/i.test(dec) ? dec : titleFromSlug(it.id);
    }
  });
  return items;
}
function labelVersions(items) {
  const list = items || [];
  const baseOf = function (it) {
    const slug = String(it.id || "").toLowerCase()
      .replace(/-(uncensored-leaked|uncensored|chinese-subtitle|english-subtitle|sub)$/, "");
    const cm = slug.match(/^([a-z]{2,10})-?(\d{2,6})$/);
    return cm ? cm[1] + "-" + cm[2] : slug;
  };
  const counts = {};
  list.forEach(function (it) { const k = baseOf(it); if (k) counts[k] = (counts[k] || 0) + 1; });
  list.forEach(function (it) {
    const slug = String(it.id || "").toLowerCase();
    let label = "";
    if (/-uncensored(-leaked)?($|-)/.test(slug)) label = "无码版";
    else if (/-chinese-subtitle($|-)/.test(slug) || /中文字幕/.test(it.title || "")) label = "中文字幕版";
    else if (/-sub$/.test(slug) || /ENGLISH-SUBTITLE/i.test(it.title || "")) label = "英文字幕版";
    else if (counts[baseOf(it)] > 1) label = "有码版";
    if (!label || (it.title || "").indexOf(label) >= 0) return;
    it.title = /^[A-Za-z]{2,10}-?\d{2,6}\b/.test(it.title || "")
      ? it.title.replace(/^([A-Za-z]{2,10}-?\d{2,6})\b/, "$1 " + label)
      : (it.title || "") + " " + label;
  });
  return list;
}

// genre/people click: genreId=/category/<slug> or /censored etc.,
// peopleId=/search/<name>; never fall back to entry list.
function hasFilterParams(params) {
  return !!(params && (params.genreId || params.genre_id || params.genre ||
    params.peopleId || params.people_id || params.people || params.personId || params.actorId));
}

// Site lists hold 20 per page; ~50 per Rex page (2026-12-29), so each
// Rex page merges three site pages fetched in parallel (~60 items;
// Rex page N -> site pages 3N-2, 3N-1, 3N, no overlap when paging).
// Later pages failing/empty (end of list) keep what loaded; the first
// page of a batch failing, or Rex page 1 parsing empty, throws.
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
async function fetchListPages(urlForPage, page) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  const first = page; // single site page (2026-12-30 speed)
  const deadline = Date.now() + 12000;
  const results = await Promise.all(
    [first].map(function (pg) {
      return raceDeadline((async function () {
        return parseList(await fetchHtml(urlForPage(pg)));
      })(), deadline - Date.now(), pg === first ? null : []);
    }));
  if (!results[0]) throw new Error("列表第" + first + "页加载失败，请稍后重试");
  const seen = {}, items = [];
  results.forEach(function (list) {
    (list || []).forEach(function (it) {
      if (seen[it.id]) return;
      seen[it.id] = 1; items.push(it);
    });
  });
  if (!items.length && page <= 1)
    throw new Error("列表第一页没有解析到影片：" + urlForPage(1));
  return labelVersions(items);
}
async function loadFilterList(params) {
  const pick = function (v) { return v && typeof v === "object" ? (v.id || v.title || "") : (v || ""); };
  const raw = String(pick(params.genreId || params.genre_id || params.genre ||
    params.peopleId || params.people_id || params.people || params.personId || params.actorId)).trim();
  if (!raw) throw new Error("无法识别的分类/女优标识");
  const page = Number(params.page) || 1;
  let v = raw.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let url = "";
  let m = v.match(/^\/?search\/(.+?)\/?$/i) || v.match(/^search[:\/](.+)$/i);
  if (m) url = BASE + "/?s=" + encodeURIComponent(safeDecode(m[1]));
  else if (/^\/?((category|tag|author)\/[^/]+|censored|uncensored|uncensored-leaked|chinese|amateur|hentai|actress\/[^/]+)\/?$/i.test(v))
    url = BASE + "/" + v.replace(/^\//, "").replace(/\/$/, "");
  else if (v.charAt(0) !== "/") url = BASE + "/?s=" + encodeURIComponent(safeDecode(v));
  if (!url) throw new Error("无法识别的分类/女优标识：" + raw);
  return fetchListPages(function (pg) {
    return pg > 1 ? url + (url.indexOf("?s=") >= 0 ? "&paged=" + pg : "/page/" + pg) : url;
  }, page);
}
async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/";
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + path + (pg > 1 ? (path.indexOf("?") >= 0 ? "&" : "?") + "page=" + pg : "");
  }, page);
}
function catalogFn(path) {
  return async function (params) { return loadCatalog(Object.assign({}, params, { path: path })); };
}
async function load_new(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + (pg > 1 ? "/page/" + pg : "/");
  }, page);
}
// Studio entries: site collects these studios (per site description);
// no verified /category/ slugs, so each entry searches the studio name.
function studioFn(keyword) {
  return async function (params) {
    if (hasFilterParams(params)) return loadFilterList(params);
    return search(Object.assign({}, params, { keyword: keyword }));
  };
}
var load_madou_chuanmei = studioFn("麻豆传媒");
var load_guodong = studioFn("果冻传媒");
var load_jingdong = studioFn("精东影业");
var load_mitao = studioFn("蜜桃影像");
var load_tianmei = studioFn("天美传媒");
var load_huangjia = studioFn("皇家华人");
var load_xingba = studioFn("杏吧");
var load_lebo = studioFn("乐播传媒");
var load_wuya = studioFn("乌鸦传媒");
async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + "/?s=" + encodeURIComponent(kw) + (pg > 1 ? "&paged=" + pg : "");
  }, page);
}

// Streams: detail page / player iframe -> m3u8/mp4 in page
// (generic extraction; variants expanded from master playlist).
function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}
function qualityOf(u) {
  // Dash share playlist is a single-tier 720P index.m3u8 with no
  // quality marker in the URL (verified living+club 2026-12-29);
  // label it 720P so it groups under 720P instead of 其他.
  return qualityNum(u) || (/dash\.madou\.club/i.test(String(u)) ? 720 : 0);
}
async function variantsFromPlaylist(url, referer) {
  try {
    const text = await fetchHtml(url, referer);
    if (text.indexOf("#EXTM3U") < 0) return [url];
    if (text.indexOf("#EXT-X-STREAM-INF") < 0) {
      // Single-tier media playlist (dash share page hands out a 720P
      // one, Mia 2026-12-29). Probe the 1080 sibling variant; only
      // expose it if it is a real playlist, never fake the label.
      if (qualityNum(url) === 720) {
        const cand = /720p/i.test(url) ? url.replace(/720p/i, "1080p")
          : /\/720\//.test(url) ? url.replace("/720/", "/1080/") : "";
        if (cand && cand !== url) {
          try {
            const t2 = await fetchHtml(cand, referer);
            if (t2.indexOf("#EXTM3U") >= 0 &&
                (t2.indexOf("#EXTINF") >= 0 || t2.indexOf("#EXT-X-STREAM-INF") >= 0))
              return [cand, url];
          } catch (e) {}
        }
      }
      return [url];
    }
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
async function extractStreams(html, referer) {
  // Fast path: fetch ONLY the club share page for its token and
  // construct the single club stream URL (1.0.23, Mia: club-only
  // playback, no study/living sources). Club requires its own token
  // (living/study tokens 404 there, verified 2026-12-29), so no
  // other dash host is fetched or emitted here.
  const shareM = String(html || "").match(/dash(?:-madou\.mrst\.one|\.madou\.(?:club|study|living))\/share\/([A-Za-z0-9]+)/i);
  if (shareM) {
    const shareId = shareM[1];
    const streamUrl = function (host, tok) {
      return "https://" + host + "/videos/" + shareId + "/index.m3u8" +
        (tok ? "?token=" + tok : "");
    };
    try {
      const page = await fetchHtml("https://dash.madou.club/share/" + shareId, referer);
      const tokM = page.match(/var token\s*=\s*["']([^"']+)["']/i);
      if (tokM) return [streamUrl("dash.madou.club", tokM[1])];
    } catch (e) {}
    // Club share unreachable / no token: emit nothing (club playlist
    // 404s without the club token; study/living are not fallbacks).
    // Detail keeps its placeholder episode and loadResource retries.
    return [];
  }
  const urls = [];
  const pushUrl = function (u) {
    // Club-only playback: drop any living/study/mrst stream the
    // generic scan surfaces, whatever page it was found on.
    if (/^https?:\/\/(dash\.madou\.(living|study)|dash-madou\.mrst\.one|madou\.(living|study|mrst\.one))\//i.test(String(u))) return;
    // Same playlist can surface twice: once with the share token
    // (var m3u8 + var token, playable) and once bare via the generic
    // relative-URL scan (bare = 404, Mia 2026-12-29 two identical
    // index.m3u8 sources, one unplayable). Dedupe by path, keep the
    // token-carrying one.
    const path = String(u).split(/[?#]/)[0];
    for (let i = 0; i < urls.length; i++) {
      if (urls[i].split(/[?#]/)[0] === path) {
        if (urls[i].indexOf("token=") < 0 && String(u).indexOf("token=") >= 0) urls[i] = u;
        return;
      }
    }
    urls.push(u);
  };
  const collect = function (text, baseUrl) {
    let t = String(text || "").replace(/\\+\//g, "/").replace(/&amp;/g, "&")
      .replace(/\\u002f/gi, "/");
    // base64 blobs sometimes hide the stream URL in player pages.
    const b64 = t.match(/[A-Za-z0-9+/=_-]{40,}/g) || [];
    b64.slice(0, 40).forEach(function (blob) {
      try {
        const dec = typeof atob === "function"
          ? atob(blob.replace(/-/g, "+").replace(/_/g, "/")) : "";
        if (/\.m3u8|\.mp4/i.test(dec)) t += " " + dec;
      } catch (e) {}
    });
    const m3M = t.match(/var m3u8\s*=\s*["']([^"']+\.m3u8)["']/i);
    if (m3M && baseUrl) {
      // On-device 2026-12-27: dash-madou.mrst.one playlist requests
      // repeat every few seconds at ~5KB with no segments (Cloudflare
      // challenge on the phone route), while madou.club pages/covers
      // load fine. dash.madou.club serves the same playlist but
      // requires the share token (bare = 404, +token = 200; key and
      // segments are bare 200). Token lives ~100s; loadResource
      // re-extracts with 10s cache at play time, so it is fresh.
      const tokM = t.match(/var token\s*=\s*["']([^"']+)["']/i);
      // Club-only: only a club share page's token unlocks the club
      // playlist (living/study tokens 404 there, verified
      // 2026-12-29), so a non-club share page yields no source.
      const hostM2 = String(baseUrl || "").match(/^https?:\/\/(dash\.madou\.(?:club|study|living))/i);
      if (!hostM2 || /club$/i.test(hostM2[1])) {
        const origin = "https://dash.madou.club";
        let u = /^https?:\/\//i.test(m3M[1]) ? m3M[1] : origin + (m3M[1].charAt(0) === "/" ? m3M[1] : "/" + m3M[1]);
        u = u.replace(/^https?:\/\/(dash-madou\.mrst\.one|dash\.madou\.(?:club|study|living))/i, origin);
        if (tokM && u.indexOf("token=") < 0)
          u += (u.indexOf("?") >= 0 ? "&" : "?") + "token=" + tokM[1];
        pushUrl(u);
      }
    }
    const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/gi;
    let m;
    while ((m = re.exec(t)) !== null) pushUrl(m[0]);
    if (baseUrl) {
      const rel = /["']([^"']+\.(?:m3u8|mp4)(?:\?[^"']*)?)["']/gi;
      while ((m = rel.exec(t)) !== null) {
        if (/^https?:\/\//i.test(m[1])) continue;
        const origin = baseUrl.replace(/^(https?:\/\/[^/]+).*$/, "$1");
        const dir = baseUrl.replace(/[^/]*$/, "");
        const u = m[1].indexOf("//") === 0 ? "https:" + m[1]
          : m[1].charAt(0) === "/" ? origin + m[1] : dir + m[1];
        pushUrl(u);
      }
    }
  };
  collect(html, referer);
  if (!urls.length) {
    // Player iframe may use single quotes / data-src / JS-set src; also
    // construct the known player URL from the slug as a fallback.
    const candidates = [];
    // Detail player iframe has UNQUOTED src (verified:
    // <iframe ... src=https://dash-madou.mrst.one/share/<id> ...>),
    // so the quoted-only regex never found the player page.
    const ifrRe = /<iframe[^>]+(?:src|data-src)\s*=\s*(?:["']([^"']+)["']|([^\s>]+))/gi;
    let im;
    while ((im = ifrRe.exec(String(html || ""))) !== null) candidates.push(im[1] || im[2]);
    const anyPlay = String(html || "").match(/https?:\/\/(?:playrandom\.click|dash-madou\.mrst\.one|dash\.madou\.club|dash\.madou\.study|dash\.madou\.living)\/[^\s'"<>\\]+/gi) || [];
    anyPlay.forEach(function (u) { candidates.push(u); });
    const seenC = {};
    for (const cand of candidates) {
      // Same share id on every dash host, but playback is club-only:
      // fetch only the club share page, whatever host the iframe
      // pointed at.
      const sharePath = cand.replace(/&amp;/g, "&")
        .replace(/^https?:\/\/[^/]+/i, "");
      if (!/^\/share\//i.test(sharePath)) continue;
      for (const dashHost of ["dash.madou.club"]) {
        const u = "https://" + dashHost + sharePath;
        if (seenC[u]) continue;
        seenC[u] = 1;
        const before = urls.length;
        try {
          const page = await fetchHtml(u, referer);
          collect(page, u);
          if (urls.length === before) {
            const nested = page.match(/<iframe[^>]+(?:src|data-src)\s*=\s*(?:["']([^"']+)["']|([^\s>]+))/i);
            if (nested) {
              const nu = (nested[1] || nested[2]).replace(/&amp;/g, "&");
              try { collect(await fetchHtml(nu, u), nu); } catch (e) {}
            }
          }
        } catch (e) {}
      }
      if (urls.length) break;
    }
  }
  const deduped = urls.filter(function (u, i, a) { return a.indexOf(u) === i; });
  const out = [];
  for (const u of deduped) {
    if (/dash\.madou\.club\/videos\/[^/]+\/index\.m3u8/i.test(u)) {
      // Known single-tier 720P playlist: hand it to the player
      // untouched. Pre-fetching it (1.0.11) only burns token life
      // (~100s) and an extra request on a challenge-prone host;
      // there is no 1080 sibling to probe (verified 2026-12-29).
      if (out.indexOf(u) < 0) out.push(u);
    } else if (/\.m3u8/i.test(u)) {
      const vars = await variantsFromPlaylist(u, referer);
      vars.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
    } else if (out.indexOf(u) < 0) out.push(u);
  }
  // Final club-only guard (variants/generic scan included).
  return out.filter(function (u) {
    return !/^https?:\/\/(dash\.madou\.(living|study)|dash-madou\.mrst\.one|madou\.(living|study|mrst\.one))\//i.test(String(u));
  });
}
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("madou:streams:v5:" + link,
    JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("madou:streams:v5:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 10000) return o;
  } catch (e) {}
  return null;
}
function sanitizeBrief(s) {
  return String(s || "")
    .replace(/\b(8K|4K|UHD|2160P|1440P|1080P|720P|480P|360P|240P)\b/gi, "")
    .replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
function versionLabel(text) {
  const t = String(text || "");
  const unc = /無碼|无码|uncensored/i.test(t), sub = /中文字幕|中字|chinese/i.test(t);
  if (/ENGLISH-SUBTITLE|-sub\b/i.test(t)) return "英文字幕版";
  return unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版";
}
function detailInfo(html, $) {
  const info = { peoples: [], genreItems: [], lines: [], maker: "", typeText: "" };
  try {
    const text = cleanText($("body").text());
    const date = text.match(/发行日期[:：]\s*(\d{4}-\d{2}-\d{2})/);
    if (date) info.releaseDate = date[1];
    const codeM = text.match(/番号[:：]\s*([A-Za-z0-9-]+)/);
    if (codeM) info.code = codeM[1].toUpperCase().replace(/-(UNCENSORED-LEAK|CHINESE-SUBTITLE)$/, "");
    const seen = {};
    $("a[href*='/actors/'], a[href*='/actresses/'], a[href*='/models/']").each(function () {
      const name = cleanText($(this).text());
      if (!name || seen[name]) return;
      seen[name] = 1;
      info.peoples.push({ id: "/search/" + name, title: name, role: "女优" });
    });
    const gSeen = {};
    $("a[href*='/category/'], a[href*='/tag/']").each(function () {
      const href = cleanText($(this).attr("href") || "");
      const path = href.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0].replace(/\/$/, "");
      const name = cleanText($(this).text());
      if (!name || !path || gSeen[path] || info.genreItems.length >= 12) return;
      gSeen[path] = 1;
      info.genreItems.push({ id: path, title: name });
    });
    if (info.peoples.length) info.lines.push("女优：" + info.peoples.map(function (x) { return x.title; }).join("、"));
    if (info.releaseDate) info.lines.push("发布日期：" + info.releaseDate);
  } catch (e) {}
  return info;
}
function briefFrom(html, slug, label) {
  try {
    const $ = Widget.html.load(html);
    const info = detailInfo(html, $);
    const title = cleanText($("h1").first().text());
    const codeM = String(slug || "").replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/i, "")
      .match(/^([a-z]{2,10})-(\d{2,6})$/i) || title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
    const code = info.code || (codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "");
    const ver = label || (code ? versionLabel(info.typeText + " " + slug) : "");
    const lines = [];
    if (code) lines.push("番号：" + code + (ver ? "（" + ver + "）" : ""));
    if (title) lines.push("标题：" + title);
    lines.push.apply(lines, info.lines);
    const tags = info.genreItems.map(function (g) { return g.title; });
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    return sanitizeBrief("麻豆社" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "麻豆社"; }
}
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
}
function clubOnlyStreams(streams) {
  return (streams || []).filter(function (u) {
    return !/^https?:\/\/(dash\.madou\.(living|study)|dash-madou\.mrst\.one|madou\.(living|study|mrst\.one))\//i.test(String(u));
  });
}
function toResources(streams, briefName, referer) {
  // Club-only (1.0.23): filter here too so a stale cached stream
  // list can never surface study/living as playback resources.
  streams = clubOnlyStreams(streams);
  const qualities = streams.filter(function (u) { return qualityOf(u) > 0; })
    .sort(function (x, y) { return qualityOf(y) - qualityOf(x); });
  return (qualities.length ? qualities : streams).map(function (u) {
    const q = qualityOf(u);
    const hostTag = (String(u).match(/dash\.madou\.(club)/i) || [])[1];
    return { name: (briefName || "麻豆社") + (hostTag ? " · " + hostTag : ""), url: u,
      description: q ? q + "P" : "自动画质",
      // Referer aligned to the source site (browser-verified path);
      // episode/resource headers override the detail headers, and
      // dropping Referer stalled playback on-device
      // 2026-12-29 while local bare requests still returned 200.
      customHeaders: { Referer: "https://madou." + (hostTag || "club") + "/",
        "User-Agent": HEADERS["User-Agent"] },
      playerType: "app" };
  });
}
// Cross-site versions (<=3, already sorted uncensored-first): expand
// with concurrency 2 instead of serially. Results are reassembled in
// versions order (every version kept); a failed version yields [] and
// never blocks the others. The 3rd version starts as soon as a slot
// frees, so its token is fresher than under full serial expansion.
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

// Code-search cache (2026-12-30 speed): detail version search and
// cross-site loadResource answering run the SAME 番号 search; without
// a timer the 4s caps cannot cut a slow search, so reuse the parsed
// hits for 5 min (empty result only 60s, in case it was a challenge
// page). This also negative-caches codes this site does not carry,
// which previously cost a full search page on every aggregation.
async function codeSearchItems(code, fetchItems) {
  const key = "madou:codesearch:v1:" + code;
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
  const isOwn = /^https?:\/\/(madou\.living|madou\.study|madou\.mrst\.one|madou\.club)\//i.test(link);
  const entry = (isOwn || /\.m3u8(\?|$)/i.test(link)) ? cachedEntry(link) : null;
  if (!isOwn && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = await codeSearchItems(cp.code, async function () { return parseList(await fetchHtml(BASE + "/?s=" + encodeURIComponent(cp.code))); });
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
      return await expandVersionsLimit2(versions, async function (h) {
        const hit = cachedEntry(h.it.link);
        if (hit && hit.streams && hit.streams.length)
          return toResources(hit.streams,
            sanitizeBrief(hit.briefName || "") || ("麻豆社 · " + cp.code + " " + h.label),
            h.it.link);
        const dHtml = await fetchHtml(h.it.link);
        const streams = await extractStreams(dHtml, h.it.link);
        if (!streams.length) return [];
        let briefName = briefFrom(dHtml, h.it.id, h.label);
        // briefFrom degrades to bare 站名 on parse failure; label the
        // version as 站名 · 番号 instead of searching again for a brief.
        if (briefName === "麻豆社") briefName = "麻豆社 · " + cp.code + " " + h.label;
        cacheStreams(h.it.link, streams, briefName);
        return toResources(streams, briefName, h.it.link);
      });
    } catch (e) { return []; }
  }
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Own detail link known: fetching it to fill a missing brief/streams
  // is kept. There is no 番号-search brief fallback in this module.
  if (isOwn && (!streams || !briefName)) {
    try {
      const dHtml = await fetchHtml(link);
      if (!streams) streams = await extractStreams(dHtml, link);
      if (!briefName) briefName = briefFrom(dHtml, (link.replace(/\/$/,"").match(/\/([^/?#]+)$/) || [])[1] || "");
      if (streams && streams.length) cacheStreams(link, streams, briefName);
    } catch (e) { if (!streams) return []; }
  }
  if (!briefName || briefName === "麻豆社") {
    // Brief still missing (cache hit without brief, or detail fetch
    // failed): return immediately as 站名 · 番号, never block on a
    // 番号 search just for the resource name.
    const cp = codeFromParams(params, link);
    const slugM = isOwn ? String(link).match(/\/([A-Za-z]{2,10})-(\d{2,6})(?!\d)/) : null;
    const code = cp.code || (slugM ? (slugM[1] + "-" + slugM[2]).toUpperCase() : "");
    if (code) briefName = "麻豆社 · " + code;
  }
  return toResources(streams || [], briefName, link);
}

async function loadDetail(link) {
  link = String(link || "").trim();
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/(madou\.living|madou\.study|madou\.mrst\.one|madou\.club)\//i.test(link)) {
    throw new Error("不是麻豆社详情链接");
  }
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(link)) link = BASE + "/" + link.toLowerCase();
  const pathOnly = link.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(category\/[^/]+|censored|uncensored|uncensored-leaked|chinese|amateur|hentai|search\/[^/]+|actress\/[^/]+)\/?$/i.test(pathOnly)) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(pathOnly.replace(/\/$/, "").split("/").pop() || "");
    return { id: pathOnly, type: "url",
      link: /^https?:\/\//i.test(link) ? link : BASE + pathOnly,
      title: seg, mediaType: "movie", description: seg + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const slug = (link.replace(/\/$/,"").match(/\/([^/?#]+)$/) || [])[1] || link;
  const title = cleanText($("h1").first().text()).replace(/[-–|]\s*麻豆社\s*$/, "") ||
    titleFromSlug(slug);
  const coverM = html.match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
    html.match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
  let cover = coverM && !isPlaceholder(coverM[1]) ? absUrl(coverM[1]) : "";
  if (!cover) {
    // No og:image on this site and the first <img> is the site logo
    // (that was the black detail cover). The share id's poster.jpg
    // on the dash host is the real cover (verified 200 on-device).
    const shareM = html.match(/dash(?:-madou\.mrst\.one|\.madou\.club|\.madou\.study|\.madou\.living)\/share\/([A-Za-z0-9]+)/i);
    if (shareM) cover = "https://dash.madou.club/videos/" + shareM[1] + "/poster.jpg";
  }
  if (!cover) {
    const poster = $("video").first().attr("poster") || "";
    cover = poster && !isPlaceholder(poster) ? absUrl(poster) : "";
  }
  cover = proxyCover(cover);
  const desc = cleanText($("[class*='description'] p").first().text());
  const info = detailInfo(html, $);
  // Same-番号 version search depends only on the slug, not on the
  // player/playlist chain, so start it now and let it run alongside
  // extractStreams instead of serially after the detail is built.
  // Streams are still cached the moment extractStreams finishes; the
  // post-token wait (~100s token) is only whatever remains of the
  // search, never extract + search serially. Failure degrades to []
  // exactly as before.
  const versionItemsP = (async function () {
    const codeM = String(slug).replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/i, "")
      .match(/^([A-Za-z]{2,10})-(\d{2,6})$/);
    if (!codeM) return [];
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(BASE + "/?s=" + encodeURIComponent(vCode))); });
      const order = { "无码中字版": 0, "无码版": 1, "中文字幕版": 2, "英文字幕版": 3, "普通版": 4 };
      const seenV = {};
      return found.filter(function (it) {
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
    } catch (e) { return []; }
  })();
  const streams = await extractStreams(html, link);
  const briefName = briefFrom(html, slug, "");
  if (streams.length) cacheStreams(link, streams, briefName);
  // Own source must be an episode: Rex excludes the source module
  // from playback-resource aggregation, so it only shows as a single
  // 其他 card there. Club-only (1.0.23): one 720P episode.
  const sortedStreams = clubOnlyStreams(streams).sort(function (x, y) {
    return qualityOf(y) - qualityOf(x);
  });
  const tierIdx = {}, epCount = {};
  const episodeItems = sortedStreams.map(function (u) {
    const q = qualityOf(u);
    if (!(q in tierIdx)) tierIdx[q] = Object.keys(tierIdx).length;
    epCount[q] = (epCount[q] || 0) + 1;
    const hostTag = (String(u).match(/dash\.madou\.(club)/i) || [])[1];
    const multi = sortedStreams.filter(function (x) { return qualityOf(x) === q; }).length > 1;
    return { id: slug + "-1" + (q ? "-" + q : "") + (hostTag ? "-" + hostTag : ""),
      type: "url", link: link,
      title: (q ? "正片 " + q + "P" : "正片") + (multi && hostTag ? " · " + hostTag : ""),
      season: tierIdx[q] + 1, episode: epCount[q],
      videoUrl: u, playerType: "app", description: briefName,
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: "https://madou." + (hostTag || "club") + "/",
        "User-Agent": HEADERS["User-Agent"] } };
  });
  if (!episodeItems.length) {
    // Player host challenged: keep detail usable so Rex can aggregate
    // cross-site resources by 番号; own source retries in loadResource.
    episodeItems.push({ id: slug + "-1", type: "url", link: link,
      title: "正片", season: 1, episode: 1, playerType: "app",
      description: briefName, posterPath: cover, coverUrl: cover });
  }
  const detail = { id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: cover ? [cover] : [],
    description: [info.lines.join("\n"), desc].filter(Boolean).join("\n\n"),
    mediaType: "movie", playerType: "app", episodeItems: episodeItems,
    customHeaders: { Referer: "https://madou.club/", "User-Agent": HEADERS["User-Agent"] } };
  if (streams.length) detail.videoUrl = sortedStreams[0];
  if (!info.genreItems.length) {
    if (/-uncensored/.test(slug)) info.genreItems.push({ id: "/search/无码流出", title: "无码" });
    if (/-chinese-subtitle/.test(slug)) info.genreItems.push({ id: "/search/中文字幕", title: "中文字幕" });
  }
  if (info.peoples.length) detail.peoples = info.peoples;
  if (info.genreItems.length) {
    detail.genreItems = info.genreItems;
    detail.genreTitle = info.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (info.releaseDate) detail.releaseDate = info.releaseDate;
  if (info.duration) detail.duration = info.duration;
  let related = labelVersions(parseList(html).filter(function (x) { return x.id !== slug; })).slice(0, 24);
  // Related versions must not hold up playback: cap the wait at 4s
  // (search runs in parallel with extractStreams; whatever is still
  // pending after that is dropped, related falls back to page cards).
  const versionItems = await Promise.race([versionItemsP,
    new Promise(function (res) { rexSetTimeout(function () { res([]); }, 4000); })]);
  if (versionItems.length) {
    const vIds = {}; versionItems.forEach(function (it) { vIds[it.id] = 1; });
    related = versionItems.concat(related.filter(function (it) { return !vIds[it.id]; }));
  }
  if (related.length) detail.relatedItems = related;
  return detail;
}

// Entry ids/functionNames carry a -v2/_v2 suffix (1.0.7) purely to
// bust Rex list caches keyed by entry: lists fetched under older
// versions (day-long default cache, expired signed covers, percent
// titles) otherwise survive module updates until the module is
// deleted. Logic is unchanged; aliases point at the same loaders.
var load_new_v2 = load_new;
var load_madou_chuanmei_v2 = load_madou_chuanmei;
var load_guodong_v2 = load_guodong;
var load_jingdong_v2 = load_jingdong;
var load_mitao_v2 = load_mitao;
var load_tianmei_v2 = load_tianmei;
var load_huangjia_v2 = load_huangjia;
var load_xingba_v2 = load_xingba;
var load_lebo_v2 = load_lebo;
var load_wuya_v2 = load_wuya;
// 1.0.14: -v3/_v3 busts list caches holding living-host covers that
// 403 under a cross-host Referer. _v2 aliases stay for the home
// package, which references entries by functionName.
var load_new_v3 = load_new;
var load_madou_chuanmei_v3 = load_madou_chuanmei;
var load_guodong_v3 = load_guodong;
var load_jingdong_v3 = load_jingdong;
var load_mitao_v3 = load_mitao;
var load_tianmei_v3 = load_tianmei;
var load_huangjia_v3 = load_huangjia;
var load_xingba_v3 = load_xingba;
var load_lebo_v3 = load_lebo;
var load_wuya_v3 = load_wuya;

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
