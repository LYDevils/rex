// Rex module: MissTV (misstv.mrst.one) - public pages only
// Verified live 2026-12-27: home/category/search cards (box-item,
// /video/<slug>, upload18.cc poster), /search?keyword=, detail info
// (Code/Actresses/Genres category links/Director=maker), player iframe
// https://playrandom.click/play/index/<slug>. Player host is Cloudflare-
// challenged from datacenter IPs; stream extraction runs on-device.
var WidgetMetadata = {
  id: "com.mia.misstv",
  title: "MissTV",
  version: "1.0.11",
  detailCacheDuration: 300,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "MissTV 列表、搜索与播放",
  author: "Mia",
  site: "https://misstv.mrst.one",
  modules: [
    { id: "kawakita-saika-b4", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-b4", title: "无码", functionName: "load_uncensored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-leaked-b4", title: "无码泄露", functionName: "load_uncensored_leaked", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b4", title: "新发布", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored-b4", title: "有码", functionName: "load_censored", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-b4", title: "中文字幕", functionName: "load_chinese", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur-b4", title: "Amateur", functionName: "load_amateur", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai-b4", title: "Hentai", functionName: "load_hentai", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b4", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://misstv.mrst.one";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8"
};
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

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
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await Widget.http.get(url, { headers: headers });
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [], seen = {};
  $("a[href*='/video/']").each(function () {
    const a = $(this), href = a.attr("href") || "";
    const m = href.match(/\/video\/([^/?#]+)/);
    if (!m || seen[m[1]]) return;
    const img = a.find("img").first();
    let cover = img.attr("data-src") || img.attr("src") || "";
    if (/placeholder/i.test(cover)) cover = img.attr("data-src") || "";
    const title = cleanText(img.attr("alt") || a.text() || m[1].toUpperCase());
    if (!cover && !img.length) return; // detail text link duplicate
    seen[m[1]] = 1;
    items.push({ id: m[1], type: "url", link: BASE + "/video/" + m[1],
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


// ~50 items per Rex page (2026-12-29, verified locally): category
// lists hold 24 per page -> merge 2 site pages; search holds 12 per
// page -> merge 4; the home aggregate already holds ~42 on one page
// (static sections repeat across ?page=, merging would mostly
// duplicate), so home keeps stride 1 and is never truncated. Merged
// pages are fetched in parallel (Rex page N -> site pages
// (N-1)*stride+1..N*stride, no overlap when paging), deduped by
// id/link. Later pages failing/empty (end of list) degrade to what
// loaded; the first page of a batch failing, or Rex page 1 parsing
// empty, throws explicitly. Rex page >1 with an empty/404 first
// site page is end-of-list ([]).
var LIST_PAGES = 1;
var SEARCH_LIST_PAGES = 1;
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
async function fetchListPages(urlForPage, page, stride) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  stride = 1; // single site page (2026-12-30 speed)
  const first = (page - 1) * stride + 1;
  const sitePages = [];
  for (let i = 0; i < stride; i++) sitePages.push(first + i);
  let firstErr = null;
  const deadline = Date.now() + 12000;
  const results = await Promise.all(sitePages.map(function (pg) {
    return raceDeadline((async function () {
      try { return parseList(await fetchHtml(urlForPage(pg))); }
      catch (e) { if (pg === first) firstErr = e; return null; }
    })(), deadline - Date.now(), null);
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
  return labelVersions(items);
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
  if (m) url = BASE + "/search?keyword=" + encodeURIComponent(safeDecode(m[1]));
  else if (/^\/?(category\/[^/]+|censored|uncensored|uncensored-leaked|chinese|amateur|hentai|actress\/[^/]+)\/?$/i.test(v))
    url = BASE + "/" + v.replace(/^\//, "").replace(/\/$/, "");
  else if (v.charAt(0) !== "/") url = BASE + "/search?keyword=" + encodeURIComponent(safeDecode(v));
  if (!url) throw new Error("无法识别的分类/女优标识：" + raw);
  // Search-backed filter (people / keyword) pages hold 12, category
  // pages hold 24: stride follows the resolved URL form.
  const stride = url.indexOf("/search?") >= 0 ? SEARCH_LIST_PAGES : LIST_PAGES;
  return fetchListPages(function (pg) {
    return url + (pg > 1 ? (url.indexOf("?") >= 0 ? "&" : "?") + "page=" + pg : "");
  }, page, stride);
}
async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "/";
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + path + (pg > 1 ? (path.indexOf("?") >= 0 ? "&" : "?") + "page=" + pg : "");
  }, page, path === "/" ? 1 : LIST_PAGES);
}
function catalogFn(path) {
  return async function (params) { return loadCatalog(Object.assign({}, params, { path: path })); };
}
var load_new = catalogFn("/");
var load_censored = catalogFn("/censored");
var load_uncensored = catalogFn("/uncensored");
var load_uncensored_leaked = catalogFn("/uncensored-leaked");
var load_chinese = catalogFn("/chinese");
var load_amateur = catalogFn("/amateur");
var load_hentai = catalogFn("/hentai");
async function load_kawakita_saika(params) {
  return search(Object.assign({}, params, { keyword: "Kawakita Saika" }));
}
async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  return fetchListPages(function (pg) {
    return BASE + "/search?keyword=" + encodeURIComponent(kw) + (pg > 1 ? "&page=" + pg : "");
  }, page, SEARCH_LIST_PAGES);
}

// Streams: detail iframe -> playrandom player page -> m3u8/mp4 in page
// (generic extraction; variants expanded from master playlist).
function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}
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
async function extractStreams(html, referer) {
  const collect = function (text, baseUrl) {
    const found = [];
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
    while ((m = re.exec(t)) !== null) if (found.indexOf(m[0]) < 0) found.push(m[0]);
    if (baseUrl) {
      const rel = /["']([^"']+\.(?:m3u8|mp4)(?:\?[^"']*)?)["']/gi;
      while ((m = rel.exec(t)) !== null) {
        if (/^https?:\/\//i.test(m[1])) continue;
        const origin = baseUrl.replace(/^(https?:\/\/[^/]+).*$/, "$1");
        const dir = baseUrl.replace(/[^/]*$/, "");
        const u = m[1].indexOf("//") === 0 ? "https:" + m[1]
          : m[1].charAt(0) === "/" ? origin + m[1] : dir + m[1];
        if (found.indexOf(u) < 0) found.push(u);
      }
    }
    return found;
  };
  let urls = collect(html, referer);
  if (!urls.length) {
    // Player iframe may use single quotes / data-src / JS-set src; also
    // construct the known player URL from the slug as a fallback.
    const candidates = [];
    const ifrRe = /<iframe[^>]+(?:src|data-src)\s*=\s*["']([^"']+)["']/gi;
    let im;
    while ((im = ifrRe.exec(String(html || ""))) !== null) candidates.push(im[1]);
    const anyPlay = String(html || "").match(/https?:\/\/playrandom\.click\/[^\s'"<>\\]+/gi) || [];
    anyPlay.forEach(function (u) { candidates.push(u); });
    const slug = (String(referer || "").match(/\/video\/([^/?#]+)/) || [])[1];
    if (slug) candidates.push("https://playrandom.click/play/index/" + slug);
    const seenC = {}, uniq = [];
    candidates.forEach(function (cand) {
      const u = cand.replace(/&amp;/g, "&");
      if (!seenC[u]) { seenC[u] = 1; uniq.push(u); }
    });
    // Candidates in parallel, first one yielding streams wins; each
    // chain (player page + nested iframe) capped at 8s so a hung /
    // challenged player host degrades to the no-own-source detail
    // (cross-site aggregation) instead of hanging the detail.
    // (Candidates usually dedupe to the single playrandom URL.)
    urls = await new Promise(function (resolve) {
      let remaining = uniq.length;
      if (!remaining) { resolve([]); return; }
      uniq.forEach(function (u) {
        withTimeout((async function () {
          const page = await fetchHtml(u, referer);
          let found = collect(page, u);
          if (!found.length) {
            const nested = page.match(/<iframe[^>]+(?:src|data-src)\s*=\s*["']([^"']+)["']/i);
            if (nested) {
              try {
                found = collect(await fetchHtml(nested[1].replace(/&amp;/g, "&"), u), nested[1]);
              } catch (e) {}
            }
          }
          return found;
        })(), 8000, []).then(function (found) {
          if (found.length) resolve(found);
          else if (--remaining === 0) resolve([]);
        });
      });
    });
  }
  // Variant probes in parallel (each 4s-capped, master kept on timeout).
  const perUrl = await Promise.all(urls.map(function (u) {
    return /\.m3u8/i.test(u) ? variantsFromPlaylist(u, referer) : Promise.resolve([u]);
  }));
  const out = [];
  perUrl.forEach(function (vars) {
    vars.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
  });
  return out;
}
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("misstv:streams:v1:" + link,
    JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("misstv:streams:v1:" + link);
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
    const rows = {};
    $("[class*='detail-item'] > div").each(function () {
      const spans = $(this).find("span");
      if (spans.length < 2) return;
      const label = cleanText(spans.first().text()).replace(/:$/, "");
      if (label && !rows[label]) rows[label] = $(this);
    });
    const val = function (k) {
      if (!rows[k]) return "";
      const spans = rows[k].find("span");
      return cleanText(spans.eq(1).text());
    };
    info.code = val("Code");
    const date = val("Release date").match(/\d{4}-\d{2}-\d{2}/);
    if (date) info.releaseDate = date[0];
    const dur = val("Runtime").match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
    if (dur) info.duration = Number(dur[1] || 0) * 3600 + Number(dur[2]) * 60 + Number(dur[3]);
    info.maker = val("Director");
    info.typeText = val("Genres") + " " + val("Quality");
    val("Actresses").split(/[,、]/).map(cleanText).filter(Boolean).forEach(function (name) {
      info.peoples.push({ id: "/search/" + name, title: name, role: "女优" });
    });
    const seen = {};
    $("a[class*='tag'][href*='/category/']").each(function () {
      const href = $(this).attr("href") || "";
      const m = href.match(/\/category\/([^/?#]+)/);
      const title = cleanText($(this).text()).replace(/&amp;/g, "&");
      if (!m || !title || seen[m[1]]) return;
      seen[m[1]] = 1;
      info.genreItems.push({ id: "/category/" + m[1], title: title });
    });
    // Front tags 无码/有码/中文字幕 first (detail genre row only).
    const front = [];
    const gt = info.genreItems.map(function (g) { return g.title; }).join(" ");
    if (/uncensored/i.test(gt) || /uncensored/i.test(info.typeText)) front.push({ id: "/uncensored", title: "无码" });
    else if (/censored/i.test(gt)) front.push({ id: "/censored", title: "有码" });
    if (/chinese/i.test(gt)) front.push({ id: "/chinese", title: "中文字幕" });
    const frontIds = {}; front.forEach(function (g) { frontIds[g.id] = 1; });
    info.genreItems = front.concat(info.genreItems.filter(function (g) {
      return !frontIds[g.id] && !/^(un)?censored$/i.test(g.title);
    })).slice(0, 24);
    if (info.peoples.length) info.lines.push("女优：" + info.peoples.map(function (p) { return p.title; }).join("、"));
    if (info.maker) info.lines.push("制作商：" + info.maker);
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
    return sanitizeBrief("MissTV" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "MissTV"; }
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
    return { name: briefName || "MissTV", url: u,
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
  const key = "misstv:codesearch:v1:" + code;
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
  const isOwn = /^https?:\/\/misstv\.mrst\.one\//i.test(link);
  const entry = (isOwn || /\.m3u8(\?|$)/i.test(link)) ? cachedEntry(link) : null;
  if (!isOwn && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = await codeSearchItems(cp.code, async function () { return parseList(await fetchHtml(BASE + "/search?keyword=" + encodeURIComponent(cp.code))); });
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
      const perVersion = await Promise.all(versions.map(async function (h) {
        try {
          const hit = cachedEntry(h.it.link);
          if (hit && hit.streams && hit.streams.length)
            return toResources(hit.streams,
              sanitizeBrief(hit.briefName || "") || ("MissTV · " + cp.code + " " + h.label),
              h.it.link);
          const dHtml = await fetchHtml(h.it.link);
          const streams = await extractStreams(dHtml, h.it.link);
          if (!streams.length) return [];
          let briefName = briefFrom(dHtml, h.it.id, h.label);
          // Missing brief: no 番号-search fallback -- 站名·番号
          // (+version label, versions all kept) directly.
          if (!briefName || briefName === "MissTV")
            briefName = sanitizeBrief("MissTV · " + cp.code + " " + h.label);
          cacheStreams(h.it.link, streams, briefName);
          return toResources(streams, briefName, h.it.link);
        } catch (e) { return []; }
      }));
      const out = [];
      perVersion.forEach(function (rs) { out.push.apply(out, rs); });
      return out;
    } catch (e) { return []; }
  }
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  // Streams in hand but brief missing: play now, no detail refetch.
  if (isOwn && !streams) {
    try {
      const dHtml = await fetchHtml(link);
      if (!streams) streams = await extractStreams(dHtml, link);
      if (!briefName) briefName = briefFrom(dHtml, (link.match(/\/video\/([^/?#]+)/) || [])[1] || "");
      if (streams && streams.length) cacheStreams(link, streams, briefName);
    } catch (e) { if (!streams) return []; }
  }
  if (!briefName) {
    // Missing brief (cached entry without one / own detail refetch
    // failed): no 番号-search fallback -- 站名·番号 directly.
    const cpBrief = codeFromParams(params, "");
    const slugM = link.match(/\/video\/([a-z]{2,10})-(\d{2,6})(?:-|[/?#]|$)/i);
    const code = cpBrief.code || (slugM ? (slugM[1] + "-" + slugM[2]).toUpperCase() : "");
    briefName = sanitizeBrief("MissTV" + (code ? " · " + code : ""));
  }
  return toResources(streams || [], briefName, link);
}

async function loadDetail(link) {
  link = String(link || "").trim();
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/misstv\.mrst\.one\//i.test(link)) {
    throw new Error("不是 MissTV 详情链接");
  }
  if (/^[a-z0-9][a-z0-9_-]*$/i.test(link)) link = BASE + "/video/" + link.toLowerCase();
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
  const slug = (link.match(/\/video\/([^/?#]+)/) || [])[1] || link;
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
  const versionPromise = (async function () {
    const codeM = String(slug).replace(/-(uncensored-leaked|uncensored|chinese-subtitle)$/i, "")
      .match(/^([A-Za-z]{2,10})-(\d{2,6})$/);
    if (!codeM) return [];
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = await codeSearchItems(vCode, async function () { return parseList(await fetchHtml(BASE + "/search?keyword=" + encodeURIComponent(vCode))); });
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
  })();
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
  if (info.peoples.length) detail.peoples = info.peoples;
  if (info.genreItems.length) {
    detail.genreItems = info.genreItems;
    detail.genreTitle = info.genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (info.releaseDate) detail.releaseDate = info.releaseDate;
  if (info.duration) detail.duration = info.duration;
  let related = labelVersions(parseList(html).filter(function (x) { return x.id !== slug; })).slice(0, 24);
  const versionItems = await withTimeout(versionPromise, 4000, []);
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
