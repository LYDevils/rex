// Rex module: MissRun (run.missav.fans / missrun.mrst.one) - public pages
// Verified 2026-12-27: home/search cards link /videos/<slug>
// (uncensored-leak / chinese-subtitle version slugs), /search/<keyword>.
// Detail page embeds ~33 preview mp4s (own + related cards, <slug>.mp4
// on missrun.mrstcdn.store, <1MB trailers); the ONLY full feature is
// <hash>/<hash>.m3u8 on the same CDN (verified doa-127: 2109 segments,
// 8433s; snis-519-uncensored-leak / roe-402-chinese-subtitle / ipzz-304
// same pattern). Never return the preview mp4s.
var WidgetMetadata = {
  id: "com.mia.missrun",
  title: "MissRun",
  version: "1.0.12",
  detailCacheDuration: 300,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "MissRun 列表、搜索与播放",
  author: "Mia",
  site: "https://missrun.mrst.one",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-leaked-b4", title: "无码流出", functionName: "load_uncensored_leaked", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "最近更新", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-subtitle-b4", title: "中文字幕", functionName: "load_chinese_subtitle", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://missrun.mrst.one";
var MIRRORS = ["missrun.mrst.one", "run.missav.fans"];
var lastGoodMirror = "";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8"
};
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

// Non-essential requests must not gate playback (2026-12-29 speed):
// race a promise against a deadline; on timeout (or error, when a
// fallback is given) resolve the fallback instead of holding detail /
// loadResource. The underlying request is not cancelled, it just
// stops blocking. No fallback argument = timeout rejects.
function withTimeout(promise, ms, fallback) {
  const hasFallback = arguments.length >= 3;
  const guarded = Promise.resolve(promise).catch(function (e) {
    if (hasFallback) return fallback;
    throw e;
  });
  return Promise.race([guarded, new Promise(function (resolve, reject) {
    rexSetTimeout(function () {
      if (hasFallback) resolve(fallback);
      else reject(new Error("request timeout"));
    }, ms);
  })]);
}

// Entry deadline 12s total (2026-12-29 night): ea67's 25s/15s/10s
// mirror budgets + serial 10s extras (35-65s) likely exceeded Rex's
// unpublished function limit, so lists never returned. fetchHtml's
// totalMs is now the TOTAL across mirrors: primary keeps most
// of the budget, each fallback mirror is reserved 2s, slices sum
// within the total. Detail/playback default 12s total.
async function fetchHtml(url, referer, totalMs) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const deadline = Date.now() + (totalMs || 12000);
  const hostM = String(url).match(/^https?:\/\/(missrun\.mrst\.one|run\.missav\.fans)(\/.*)?$/i);
  // Sticky mirror (2026-12-30): slices cannot cut a hung primary
  // without setTimeout, so once a mirror answers go straight to it.
  const hosts = (lastGoodMirror && MIRRORS.indexOf(lastGoodMirror) >= 0)
    ? [lastGoodMirror].concat(MIRRORS.filter(function (h) { return h !== lastGoodMirror; }))
    : MIRRORS;
  const tries = hostM ? hosts.map(function (h) { return "https://" + h + (hostM[2] || "/"); }) : [url];
  let lastErr = null, lastText = "";
  for (let i = 0; i < tries.length; i++) {
    const remain = deadline - Date.now();
    if (remain <= 0) break;
    const slice = i < tries.length - 1
      ? Math.min(remain, Math.max(2000, remain - 2000 * (tries.length - 1 - i)))
      : remain;
    try {
      const r = await withTimeout(Widget.http.get(tries[i], { headers: headers }), slice);
      const text = typeof r.data === "string" ? r.data : String(r.data || "");
      lastText = text;
      if (text.length > 500 && !/Just a moment|Attention Required|cf-challenge/i.test(text)) {
        if (hostM) lastGoodMirror = (tries[i].match(/^https?:\/\/([^/]+)/) || [])[1] || lastGoodMirror;
        return text;
      }
    } catch (e) { lastErr = e; if (/404/.test(String(e && e.message))) throw e; }
  }
  if (lastText) return lastText;
  throw lastErr || new Error("MissRun 页面获取失败");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [], seen = {};
  $("a[href*='/videos/']").each(function () {
    const a = $(this), href = a.attr("href") || "";
    const m = href.match(/\/videos\/([^/?#]+)/);
    if (!m || seen[m[1]]) return;
    const img = a.find("img").first();
    let cover = img.attr("data-src") || img.attr("src") || "";
    if (/placeholder/i.test(cover)) cover = img.attr("data-src") || "";
    const title = cleanText(img.attr("alt") || a.text() || m[1].toUpperCase());
    if (!cover && !img.length) return; // detail text link duplicate
    seen[m[1]] = 1;
    items.push({ id: m[1], type: "url", link: BASE + "/videos/" + m[1],
      title: title, posterPath: cover, coverUrl: cover, mediaType: "movie",
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] } });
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


// ~50 items per Rex page (2026-12-29, verified locally): site lists
// hold 24 per page, so each Rex page merges LIST_PAGES=2 site pages
// (Rex page N -> site pages 2N-1, 2N, no overlap when paging),
// deduped by id/link, never truncated. Pagination is path-based
// /page-N (the old ?page=N was ignored by the site, so every Rex page
// repeated page 1). The batch's first site page is fetched alone
// first (9s of the 12s entry deadline); extra pages follow in
// parallel waiting only the remaining budget (cap 6s) and degrade to [] on timeout/failure (end of list; this
// host intermittently 503s) instead of erroring the whole list. The
// first page failing, or Rex page 1 parsing empty, throws explicitly.
// Rex page >1 with an empty/404 first site page is end-of-list ([]).
var LIST_PAGES = 1;
async function fetchListPages(urlForPage, page, stride) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  stride = 1; // single site page (2026-12-30 speed)
  const first = (page - 1) * stride + 1;
  const deadline = Date.now() + 12000;
  let firstItems;
  try {
    firstItems = parseList(await fetchHtml(urlForPage(first), undefined,
      12000));
  } catch (e) {
    if (page > 1 && /404/.test(String(e && e.message))) return [];
    throw e;
  }
  if (!firstItems.length) {
    if (page > 1) return [];
    throw new Error("列表第一页没有解析到影片：" + urlForPage(first));
  }
  const extraPages = [];
  for (let i = 1; i < stride; i++) extraPages.push(first + i);
  const extraMs = Math.min(6000, Math.max(0, deadline - Date.now()));
  const extraResults = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return [];
    const items = await withTimeout((async function () {
      return parseList(await fetchHtml(urlForPage(pg), undefined, extraMs));
    })(), extraMs, []);
    return items || [];
  }));
  const seen = {}, items = [];
  [firstItems].concat(extraResults).forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = String(it.id || it.link || "").toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  return labelVersions(items);
}
function pagedUrl(baseUrl, pg) {
  return baseUrl + (pg > 1 ? "/page-" + pg : "");
}

// genre/people click: genreId=/category/<slug> or /censored etc.,
// peopleId=/search/<name>; never fall back to entry list.
function hasFilterParams(params) {
  return !!(params && (params.genreId || params.genre_id || params.genre ||
    params.peopleId || params.people_id || params.people || params.personId || params.actorId));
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
  if (m) url = BASE + "/search/" + encodeURIComponent(safeDecode(m[1]));
  else if (/^\/?(category\/[^/]+|cate\/\d+|tag\/[^/]+|censored|uncensored|uncensored-leaked|chinese|amateur|hentai|actress\/[^/]+|new|releases|weekly|monthly|hot)\/?$/i.test(v))
    url = BASE + "/" + v.replace(/^\//, "").replace(/\/$/, "");
  else if (v.charAt(0) !== "/") url = BASE + "/search/" + encodeURIComponent(safeDecode(v));
  if (!url) throw new Error("无法识别的分类/女优标识：" + raw);
  return fetchListPages(function (pg) { return pagedUrl(url, pg); }, page);
}
async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/new";
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) { return pagedUrl(BASE + path, pg); }, page);
}
function catalogFn(path) {
  return async function (params) { return loadCatalog(Object.assign({}, params, { path: path })); };
}
// 最近更新 uses /new （最新上线， 24/page, /page-N) instead of the home
// aggregate (22 items, ?page= mostly repeats static sections), so
// merged Rex pages reach ~48 without overlap. Home head items match
// /new head (verified locally 2026-12-29).
var load_new = catalogFn("/new");
async function load_uncensored_leaked(params) { return search(Object.assign({}, params, { keyword: "无码流出" })); }
async function load_chinese_subtitle(params) { return search(Object.assign({}, params, { keyword: "中文字幕" })); }
async function load_kawakita_saika(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}
async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return pagedUrl(BASE + "/search/" + encodeURIComponent(kw), pg);
  }, page);
}

// Streams: detail page / player iframe -> m3u8/mp4 in page
// (generic extraction; variants expanded from master playlist).
function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}
async function variantsFromPlaylist(url, referer) {
  try {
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
// Full feature = <hash>/<hash>.m3u8; every <slug>.mp4 on the page is a
// preview trailer (own title + related cards). Keep only the feature;
// with no m3u8 return nothing so Rex aggregates cross-site full sources
// instead of playing a trailer.
function featureStreams(urls) {
  const hash = urls.filter(function (u) {
    const m = String(u).match(/\/([0-9a-f]{16,})\/\1\.m3u8(?:\?|$)/i);
    return !!m;
  });
  if (hash.length) return hash;
  return urls.filter(function (u) {
    return /\.m3u8(?:\?|$)/i.test(u) && !/preview|trailer|sample/i.test(u);
  });
}
async function extractStreams(html, referer) {
  const urls = [];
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
    const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/gi;
    let m;
    while ((m = re.exec(t)) !== null) if (urls.indexOf(m[0]) < 0) urls.push(m[0]);
    if (baseUrl) {
      const rel = /["']([^"']+\.(?:m3u8|mp4)(?:\?[^"']*)?)["']/gi;
      while ((m = rel.exec(t)) !== null) {
        if (/^https?:\/\//i.test(m[1])) continue;
        const origin = baseUrl.replace(/^(https?:\/\/[^/]+).*$/, "$1");
        const dir = baseUrl.replace(/[^/]*$/, "");
        const u = m[1].indexOf("//") === 0 ? "https:" + m[1]
          : m[1].charAt(0) === "/" ? origin + m[1] : dir + m[1];
        if (urls.indexOf(u) < 0) urls.push(u);
      }
    }
  };
  collect(html, referer);
  if (!featureStreams(urls).length) {
    // Player iframe may use single quotes / data-src / JS-set src; also
    // construct the known player URL from the slug as a fallback.
    const candidates = [];
    const ifrRe = /<iframe[^>]+(?:src|data-src)\s*=\s*["']([^"']+)["']/gi;
    let im;
    while ((im = ifrRe.exec(String(html || ""))) !== null) candidates.push(im[1]);
    const anyPlay = String(html || "").match(/https?:\/\/playrandom\.click\/[^\s'"<>\\]+/gi) || [];
    anyPlay.forEach(function (u) { candidates.push(u); });
    const seenC = {};
    for (const cand of candidates) {
      const u = cand.replace(/&amp;/g, "&");
      if (seenC[u]) continue;
      seenC[u] = 1;
      try {
        const page = await withTimeout(fetchHtml(u, referer), 4000, "");
        collect(page, u);
        if (!featureStreams(urls).length) {
          const nested = page.match(/<iframe[^>]+(?:src|data-src)\s*=\s*["']([^"']+)["']/i);
          if (nested) {
            try { collect(await withTimeout(fetchHtml(nested[1].replace(/&amp;/g, "&"), u), 4000, ""), nested[1]); } catch (e) {}
          }
        }
      } catch (e) {}
      if (featureStreams(urls).length) break;
    }
  }
  // Expand master playlists in parallel (each capped at 4s inside
  // variantsFromPlaylist, falling back to the master URL itself);
  // flattening in array order keeps the original stream order.
  const perUrl = await Promise.all((featureStreams(urls)).map(function (u) {
    return /\.m3u8/i.test(u) ? variantsFromPlaylist(u, referer) : [u];
  }));
  const out = [];
  perUrl.forEach(function (vars) {
    vars.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
  });
  return out;
}
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("missrun:streams:v2:" + link,
    JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("missrun:streams:v2:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 300000) return o;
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
    return sanitizeBrief("MissRun" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "MissRun"; }
}
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
}
function toResources(streams, briefName, referer) {
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  return (qualities.length ? qualities : streams).map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "MissRun", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: referer, "User-Agent": HEADERS["User-Agent"] },
      playerType: "app" };
  });
}

// Code-search cache (2026-12-30 speed): detail version search and
// cross-site loadResource answering run the SAME 番号 search; without
// a timer the 4s caps cannot cut a slow search, so reuse the parsed
// hits for 5 min (empty result only 60s, in case it was a challenge
// page). This also negative-caches codes this site does not carry,
// which previously cost a full search page on every aggregation.
async function codeSearchItems(code, fetchItems) {
  const key = "missrun:codesearch:v1:" + code;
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
  const isOwn = /^https?:\/\/(missrun\.mrst\.one|run\.missav\.fans)\//i.test(link);
  const entry = (isOwn || /\.m3u8(\?|$)/i.test(link)) ? cachedEntry(link) : null;
  if (!isOwn && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = await codeSearchItems(cp.code, async function () { return parseList(await fetchHtml(BASE + "/search/" + encodeURIComponent(cp.code))); });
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
      // Expand versions in parallel (max 3; uncensored-first order
      // already fixed above). Promise.all + flattening in array order
      // keeps that order; one version failing yields [] for it alone.
      const perVersion = await Promise.all(versions.map(function (h) {
        return withTimeout((async function () {
        try {
          const hit = cachedEntry(h.it.link);
          if (hit && hit.streams && hit.streams.length)
            return toResources(hit.streams,
              sanitizeBrief(hit.briefName || "") || ("MissRun · " + cp.code + " " + h.label),
              h.it.link);
          const dHtml = await fetchHtml(h.it.link);
          const streams = await extractStreams(dHtml, h.it.link);
          if (!streams.length) return [];
          let briefName = briefFrom(dHtml, h.it.id, h.label);
          // Missing brief: no 番号-search fallback -- 站名·番号
          // (+version label, versions all kept) directly.
          if (!briefName || briefName === "MissRun")
            briefName = sanitizeBrief("MissRun · " + cp.code + " " + h.label);
          cacheStreams(h.it.link, streams, briefName);
          return toResources(streams, briefName, h.it.link);
        } catch (e) { return []; }
        })(), 10000, []);
      }));
      const out = [];
      perVersion.forEach(function (rs) { out.push.apply(out, rs); });
      return out;
    } catch (e) { return []; }
  }
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Cached streams play immediately; a missing brief alone never
  // refetches the detail page (fallback brief below applies).
  if (isOwn && !streams) {
    try {
      const dHtml = await fetchHtml(link);
      if (!streams) streams = await extractStreams(dHtml, link);
      if (!briefName) briefName = briefFrom(dHtml, (link.match(/\/videos\/([^/?#]+)/) || [])[1] || "");
      if (streams && streams.length) cacheStreams(link, streams, briefName);
    } catch (e) { if (!streams) return []; }
  }
  if (!briefName) {
    // Missing brief (cached entry without one / own detail refetch
    // failed): no 番号-search fallback -- 站名·番号 directly.
    const cpBrief = codeFromParams(params, "");
    const slugM = link.match(/\/videos\/([a-z]{2,10})-(\d{2,6})(?:-|[/?#]|$)/i);
    const code = cpBrief.code || (slugM ? (slugM[1] + "-" + slugM[2]).toUpperCase() : "");
    briefName = sanitizeBrief("MissRun" + (code ? " · " + code : ""));
  }
  return toResources(streams || [], briefName, link);
}

async function loadDetail(link) {
  link = String(link || "").trim();
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/(missrun\.mrst\.one|run\.missav\.fans)\//i.test(link)) {
    throw new Error("不是 MissRun 详情链接");
  }
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(link)) link = BASE + "/videos/" + link.toLowerCase();
  const pathOnly = link.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(category\/[^/]+|cate\/\d+|tag\/[^/]+|censored|uncensored|uncensored-leaked|chinese|amateur|hentai|search\/[^/]+|actress\/[^/]+|new|releases|weekly|monthly|hot)\/?$/i.test(pathOnly)) {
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
  const slug = (link.match(/\/videos\/([^/?#]+)/) || [])[1] || link;
  const title = cleanText($("h1").first().text() || slug);
  const coverM = html.match(/og:image" content="([^"]+)"/);
  const cover = coverM ? coverM[1] : "";
  const desc = cleanText($("[class*='description'] p").first().text());
  const info = detailInfo(html, $);
  // Version search depends only on the slug code, not on the player
  // playlist / actress info, so start it now and let it run in
  // parallel with extractStreams instead of serially after it.
  // Failure yields [] (related then stays as parsed from this page);
  // the IIFE catches its own errors, so no unhandled rejection if
  // extractStreams throws first.
  // Related-version search is non-essential: cap the whole wait
  // at 4s from start; on timeout related stays as page cards.
  const versionPromise = withTimeout((async function () {
    const codeM = String(slug).replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/i, "")
      .match(/^([A-Za-z]{2,10})-(\d{2,6})$/);
    if (!codeM) return [];
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(BASE + "/search/" + encodeURIComponent(vCode))); });
      const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "英文字幕版": 3, "普通版": 4 };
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
  })(), 4000, []);
  const streams = await extractStreams(html, link);
  const briefName = briefFrom(html, slug, "");
  if (streams.length) cacheStreams(link, streams, briefName);
  const seenQ = {}, tiers = streams.filter(function (u) {
    const q = qualityNum(u);
    if (!q || seenQ[q]) return false;
    seenQ[q] = 1; return true;
  }).sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const episodeItems = (tiers.length ? tiers : streams.slice(0, 1)).map(function (u, i) {
    const q = qualityNum(u);
    return { id: slug + "-1" + (q ? "-" + q : ""), type: "url", link: link,
      title: q ? "正片 " + q + "P" : "正片", season: i + 1, episode: 1,
      videoUrl: u, playerType: "app", description: briefName,
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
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
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  if (streams.length) detail.videoUrl = (tiers[0] || streams[0]);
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
  const versionItems = await versionPromise;
  if (versionItems.length) {
    const vIds = {}; versionItems.forEach(function (it) { vIds[it.id] = 1; });
    related = versionItems.concat(related.filter(function (it) { return !vIds[it.id]; }));
  }
  if (related.length) detail.relatedItems = related;
  return detail;
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
