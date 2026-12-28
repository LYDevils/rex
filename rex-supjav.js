// Rex module: SupJav (supjav.com) - public pages only
// NOTE: supjav.com is Cloudflare-gated from this network (403 challenge,
// like jable.tv), so live parsing could not be verified here; it needs
// the user's Loon route / on-device check. URL shapes are the site's
// public WordPress forms: /zh/ home, /zh/category/<slug>, /zh/popular,
// /zh/?s=<kw>, posts /zh/<id>.html, /zh/tag/<slug>, pagination /page/<n>/.
// Parsing is generic WordPress (post anchors, og meta, rel=tag links,
// m3u8/mp4 + iframe embed extraction) and degrades silently.
var WidgetMetadata = {
  id: "com.mia.supjav",
  title: "SupJav",
  version: "1.0.3",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "SupJav 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://supjav.com",
  modules: [
    { id: "latest", title: "最新", functionName: "load_latest", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored", title: "无码", functionName: "load_uncensored", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "reducing-mosaic", title: "马赛克破解", functionName: "load_reducing_mosaic", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "popular", title: "热门", functionName: "load_popular", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored", title: "有码", functionName: "load_censored", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-subtitles", title: "中文字幕", functionName: "load_chinese_subtitles", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "english-subtitles", title: "英文字幕", functionName: "load_english_subtitles", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur", title: "素人", functionName: "load_amateur", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", params: [] }
  ],
  search: { id: "search", title: "搜索", functionName: "search",
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://supjav.com/zh";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

var CF_MSG = "站点触发 Cloudflare 验证：请先在 Rex 内置浏览器打开 supjav.com 过一次验证";

async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  let r;
  try {
    r = await Widget.http.get(url, { headers: headers });
  } catch (e) {
    if (/403|429/.test(String(e && e.message))) throw new Error(CF_MSG);
    throw e;
  }
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  // Cloudflare interstitial (403 "Just a moment...") otherwise parses as an
  // empty list with no explanation. Title check only: normal pages also
  // carry challenge-platform scripts.
  if (/<title>\s*(Just a moment|Attention Required)/i.test(html.slice(0, 8000))) {
    throw new Error(CF_MSG);
  }
  return html;
}
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

// Post cards: anchors to /(zh/)?<id>.html carrying a cover img and a
// title (anchor title attr, img alt, or heading text in the card).
function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("a[href*='.html']").each(function () {
    const a = $(this);
    const href = a.attr("href") || "";
    const m = href.match(/\/(?:zh\/)?(\d+)\.html(?:[?#]|$)/);
    if (!m || seen[m[1]]) return;
    const card = a.closest("article, li, div");
    const img = a.find("img").first().length ? a.find("img").first()
      : card.find("img").first();
    const cover = img.attr("data-src") || img.attr("data-lazy-src") ||
      img.attr("src") || "";
    let title = cleanText(a.attr("title") || img.attr("alt") || "");
    if (!title) {
      title = cleanText(card.find("h2, h3, .title, .entry-title").first().text());
    }
    if (!title) title = cleanText(a.text());
    if (!title && !cover) return;
    seen[m[1]] = 1;
    const durM = cleanText(card.text()).match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);
    const item = {
      id: m[1], type: "url", link: BASE + "/" + m[1] + ".html",
      title: title || m[1], posterPath: cover, coverUrl: cover,
      durationText: durM ? durM[1] : undefined, mediaType: "movie"
    };
    if (/無修正|无码破解|无码流出|uncensored/i.test(title)) {
      item.genreItems = [{ id: "/zh/category/uncensored-jav", title: "无码" }];
      item.genreTitle = "无码";
    } else if (/中文字幕|中字/.test(title)) {
      item.genreItems = [{ id: "/zh/category/chinese-subtitles", title: "中文字幕" }];
      item.genreTitle = "中文字幕";
    }
    items.push(item);
  });
  return items;
}

// Keep every version in lists (Mia chooses): same-番号 entries all stay,
// title labeled by version when the title itself does not say it.
function labelVersions(items) {
  const list = items || [];
  const codeOf = function (it) {
    const cm = String(it.title || "").match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
    return cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "";
  };
  const counts = {};
  list.forEach(function (it) { const k = codeOf(it); if (k) counts[k] = (counts[k] || 0) + 1; });
  list.forEach(function (it) {
    const code = codeOf(it);
    if (!code || counts[code] < 2) return;
    const label = versionLabel(it.title);
    if ((it.title || "").indexOf(label) >= 0) return;
    it.title = it.title.replace(/\b([A-Za-z]{2,10}-\d{2,6})\b/, "$1 " + label);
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
function versionLabel(text) {
  const t = String(text || "");
  const unc = /無碼|无码|無修正|uncensored|reducing/i.test(t);
  const sub = /中文字幕|中字|chinese[\s_-]*subtitle/i.test(t);
  return unc && sub ? "无码中字版" : unc ? "无码版" : sub ? "中文字幕版" : "普通版";
}

// Rex genre/peoples click: list entry receives genreId/peopleId params,
// NOT loadDetail(link). Ids are site paths (/zh/category/<slug>,
// /zh/tag/<slug>, /zh/search/<kw>); legacy forms also accepted.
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
function resolveFilterUrl(params) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/女优标识");
  const page = Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let path = "";
  let m = v.match(/^\/?(?:zh\/)?search\/(.+?)\/?$/i) || v.match(/^search[:\/](.+)$/i);
  if (m) {
    return BASE + (page > 1 ? "/page/" + page : "") +
      "/?s=" + encodeURIComponent(safeDecode(m[1]));
  }
  if ((m = v.match(/^\/?(?:zh\/)?(category|tag)\/([^/]+)\/?$/i))) {
    path = "/zh/" + m[1].toLowerCase() + "/" + m[2];
  } else if ((m = v.match(/^(category|tag)[:\/](.+)$/i))) {
    path = "/zh/" + m[1].toLowerCase() + "/" + m[2];
  } else if ((m = v.match(/^(?:genre|people|person|actress)[:\/](.+)$/i))) {
    path = "/zh/tag/" + m[1];
  } else if (v.charAt(0) !== "/") path = "/zh/tag/" + v;
  if (!path) throw new Error("无法识别的分类/女优标识：" + f.value);
  return "https://supjav.com" + encodeURI(safeDecode(path)) +
    (page > 1 ? "/page/" + page : "");
}
async function loadFilterList(params) {
  const url = resolveFilterUrl(params);
  const items = labelVersions(parseList(await fetchHtml(url)));
  if (!items.length) throw new Error("该分类/女优页面没有解析到影片：" + url);
  return items;
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const path = params.path || "";
  const page = Number(params.page) || 1;
  const url = BASE + path + (page > 1 ? "/page/" + page : "");
  return labelVersions(parseList(await fetchHtml(url)));
}
function catalogFn(path) {
  return async function (params) { return loadCatalog(Object.assign({}, params, { path: path })); };
}
var load_latest = catalogFn("");
var load_popular = catalogFn("/popular");
var load_censored = catalogFn("/category/censored-jav");
var load_uncensored = catalogFn("/category/uncensored-jav");
var load_chinese_subtitles = catalogFn("/category/chinese-subtitles");
var load_english_subtitles = catalogFn("/category/english-subtitles");
var load_reducing_mosaic = catalogFn("/category/reducing-mosaic");
var load_amateur = catalogFn("/category/amateur");

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  const url = BASE + (page > 1 ? "/page/" + page : "") +
    "/?s=" + encodeURIComponent(kw);
  return labelVersions(parseList(await fetchHtml(url)));
}

// Streams: direct m3u8/mp4 in the page first; otherwise follow player
// iframe embeds (incl. the site's supremejav player) one level and
// extract from there. Multiple servers stay as separate urls; quality
// tiers are derived from the url / master playlist RESOLUTION.
function streamUrlsIn(html) {
  const text = String(html || "").replace(/\\+\//g, "/");
  const urls = [];
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const u = m[0].replace(/&amp;/g, "&").replace(/\\+$/, "");
    if (/preview|trailer|thumb/i.test(u)) continue;
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  return urls;
}
async function variantsFromPlaylist(url, referer) {
  if (!/\.m3u8(\?|$)/i.test(url)) return [url];
  try {
    const text = await fetchHtml(url, referer);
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
  let urls = streamUrlsIn(html);
  if (!urls.length) {
    const $ = Widget.html.load(html);
    const embeds = [];
    $("iframe[src]").each(function () {
      const src = $(this).attr("src") || "";
      if (/^https?:\/\//i.test(src) && embeds.indexOf(src) < 0) embeds.push(src);
    });
    const linkRe = /https?:\/\/[^\s'"<>\\]*(?:supremejav|player|embed)[^\s'"<>\\]*/gi;
    let m;
    const text = String(html || "").replace(/\\+\//g, "/");
    while ((m = linkRe.exec(text)) !== null) {
      const u = m[0].replace(/&amp;/g, "&");
      if (embeds.indexOf(u) < 0) embeds.push(u);
    }
    for (const embed of embeds.slice(0, 6)) {
      try {
        const got = streamUrlsIn(await fetchHtml(embed, referer));
        got.forEach(function (u) { if (urls.indexOf(u) < 0) urls.push(u); });
        if (urls.length) break;
      } catch (e) { /* try next server */ }
    }
  }
  const out = [];
  for (const u of urls.slice(0, 8)) {
    const vars = await variantsFromPlaylist(u, referer);
    vars.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
  }
  return out;
}
function qualityNum(u) {
  const m = String(u).match(/(2160|1440|1080|720|480|360|240)p/i) ||
    String(u).match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("supjav:streams:v1:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
function cacheStreamUrls(streams, briefName) {
  (streams || []).forEach(function (x) {
    const u = typeof x === "string" ? x : (x && x.url);
    if (u) { try { Widget.storage.set("supjav:streams:v1:" + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} }
  });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("supjav:streams:v1:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 3600000) return o;
  } catch (e) {}
  return null;
}

// Full synopsis for resource name (description must stay the quality
// group key); strip quality tokens from the brief (MissAV/Jable rule).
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
function briefFromHtml(html, slug, label, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const extra = pre ? pre.extra : detailExtra(html, $d, slug, "");
    const title = cleanText(pre ? pre.title :
      ($d("meta[property='og:title']").attr("content") || $d("h1").first().text() || ""));
    const desc = cleanText((pre ? pre.desc :
      ($d("meta[property='og:description']").attr("content") || ""))
      .replace(/https?:\/\/\S+/g, ""));
    const codeM = title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
    const code = codeM ? (codeM[1] + "-" + codeM[2]).toUpperCase() : "";
    const tags = extra.genreItems.map(function (g) { return g.title; }).filter(Boolean);
    const ver = label || (code ? versionLabel(title + " " + tags.join(" ")) : "");
    const lines = [];
    if (code) lines.push("番号：" + code + (ver ? "（" + ver + "）" : ""));
    if (title) lines.push("标题：" + title);
    const actresses = extra.peoples.filter(function (p) { return p.role === "女优"; });
    if (actresses.length) lines.push("女优：" + actresses.map(function (p) { return p.title; }).join("、"));
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    if (tags.length) lines.push("标签：" + tags.slice(0, 24).join("、"));
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("SupJav" + (code ? " · " + code + (ver ? " " + ver : "") : "") +
      (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "SupJav"; }
}
function codeFromParams(params, link) {
  const hay = [params && params.seriesName, params && params.episodeName,
    params && params.id, link].join(" ");
  const clean = hay.replace(/https?:\/\/\S+/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ");
  const cm = clean.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  return { code: cm ? (cm[1] + "-" + cm[2]).toUpperCase() : "", hay: hay };
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = /^https?:\/\/(www\.)?supjav\.com\//i.test(link);
  // Own guard: only own detail links / own cached stream URLs may use
  // the cache; a foreign detail link goes through cross-site answering.
  const entry = (isDetail || /\.(m3u8|mp4)(\?|$)/i.test(link)) ? cachedEntry(link) : null;
  if (!isDetail && !entry) {
    const cp = codeFromParams(params, link);
    if (!cp.code) return [];
    try {
      const items = parseList(await fetchHtml(BASE + "/?s=" +
        encodeURIComponent(cp.code)));
      const wantSub = /中文字幕|中文|中字/.test(cp.hay), wantUnc = !(/有碼|有码/.test(cp.hay) && !/無碼|无码|uncensored/i.test(cp.hay)) /* default: uncensored first */;
      const hits = items.filter(function (it) {
        return (it.title || "").toUpperCase().indexOf(cp.code) >= 0;
      }).map(function (it) {
        const label = versionLabel(it.title);
        let sc = 0;
        if (wantUnc && /无码/.test(label)) sc += 6;
        if (wantSub && /中字|中文字幕/.test(label)) sc += 4;
        if (wantUnc && !/无码/.test(label)) sc -= 2;
        return { it: it, label: label, sc: sc };
      }).sort(function (a, b) { return b.sc - a.sc; });
      const seenV = {}, versions = [];
      hits.forEach(function (h) {
        if (!seenV[h.label] && versions.length < 3) { seenV[h.label] = 1; versions.push(h); }
      });
      const out = [];
      for (const h of versions) {
        try {
          const dHtml = await fetchHtml(h.it.link);
          const streams = await extractStreams(dHtml, h.it.link);
          if (!streams.length) continue;
          const briefName = briefFromHtml(dHtml, h.it.id, h.label);
          cacheStreams(h.it.link, streams, briefName);
          cacheStreamUrls(streams, briefName);
          const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
            .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
          (qualities.length ? qualities : streams).forEach(function (u) {
            const q = qualityNum(u);
            out.push({ name: briefName, url: u,
              description: q ? q + "P" : "自动画质", playerType: "app",
              customHeaders: { Referer: h.it.link, "User-Agent": HEADERS["User-Agent"] } });
          });
        } catch (e) { /* one version failing must not lose the others */ }
      }
      return out;
    } catch (e) { return []; }
  }
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  if (isDetail && (!streams || !briefName)) {
    try {
      const dHtml = await fetchHtml(link);
      if (!streams) streams = await extractStreams(dHtml, link);
      if (!briefName) briefName = briefFromHtml(dHtml,
        (link.match(/\/(\d+)\.html/) || [])[1] || "");
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  if (!briefName) {
    const cp2 = codeFromParams(params, "");
    if (cp2.code) {
      try {
        const items2 = parseList(await fetchHtml(BASE + "/?s=" +
          encodeURIComponent(cp2.code)));
        const hit2 = items2.filter(function (it) {
          return (it.title || "").toUpperCase().indexOf(cp2.code) >= 0;
        })[0];
        if (hit2) briefName = briefFromHtml(await fetchHtml(hit2.link),
          hit2.id, versionLabel(hit2.title));
      } catch (e) {}
    }
  }
  if (!streams) streams = [];
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "SupJav", url: u,
      description: q ? q + "P" : "自动画质", playerType: "app",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

// --- detail enrichment (best-effort; unverified markup, degrade silently) ---
function detailExtra(html, $, slug, cover) {
  const extra = { peoples: [], genreItems: [], relatedItems: [],
    backdropPaths: [], lines: [] };
  try {
    const seenGenre = {};
    $("a[href*='/tag/'], a[rel='tag']").each(function () {
      const a = $(this);
      const m = (a.attr("href") || "").match(/\/tag\/([^/?#]+)/);
      const name = cleanText(a.text());
      if (!m || !name || name.length > 40) return;
      const gid = "/zh/tag/" + m[1];
      if (seenGenre[gid]) return;
      seenGenre[gid] = 1;
      extra.genreItems.push({ id: gid, title: name });
    });
    $("a[href*='/category/']").each(function () {
      const a = $(this);
      if (a.closest("nav, header, footer").length) return;
      const m = (a.attr("href") || "").match(/\/category\/([^/?#]+)/);
      const name = cleanText(a.text());
      if (!m || !name || name.length > 40) return;
      const gid = "/zh/category/" + m[1];
      if (seenGenre[gid]) return;
      seenGenre[gid] = 1;
      extra.genreItems.push({ id: gid, title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    // Actress names: only from an explicitly labeled row, to avoid
    // guessing which tags are people.
    const seenPeople = {};
    $("p, li, div, td").each(function () {
      if (extra.peoples.length >= 12) return;
      const el = $(this);
      const t = cleanText(el.clone().children().remove().end().text());
      if (!/^(女优|女優|演员|演員|出演|Cast|Actress)[:：]?$/i.test(t)) return;
      el.find("a[href*='/tag/']").each(function () {
        const a = $(this);
        const m = (a.attr("href") || "").match(/\/tag\/([^/?#]+)/);
        const name = cleanText(a.text());
        if (!m || !name || seenPeople[m[1]]) return;
        seenPeople[m[1]] = 1;
        extra.peoples.push({ id: "/zh/tag/" + m[1], title: name, role: "女优" });
      });
    });
    const dateM = html.match(/(?:article:published_time" content="|datetime=")(\d{4}-\d{2}-\d{2})/);
    if (dateM) extra.releaseDate = dateM[1];
    if (cover) extra.backdropPaths.push(cover);
    const seenImg = {};
    if (cover) seenImg[cover] = 1;
    $("img").each(function () {
      if (extra.backdropPaths.length >= 12) return;
      const img = $(this);
      if (img.closest("a[href*='.html']").length) return;
      const src = img.attr("data-src") || img.attr("src") || "";
      if (!/screenshot|preview|sample/i.test(src) || seenImg[src]) return;
      seenImg[src] = 1;
      extra.backdropPaths.push(src);
    });
    if (extra.peoples.length) {
      extra.lines.push("女优：" + extra.peoples.map(function (p) { return p.title; }).join("、"));
    }
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    extra.relatedItems = labelVersions(parseList(html)
      .filter(function (x) { return x.id !== slug; })).slice(0, 24);
  } catch (e) {}
  return extra;
}

function isFrontTagTitle(name) {
  const t = String(name || "").trim();
  return /^(無碼|无码)(破解|流出|解放)?$/.test(t) || /^有[码碼]$/.test(t) ||
    /^(中文字幕|中文|字幕)$/.test(t) || /^(un)?censored$/i.test(t) ||
    /^(chinese\s+subtitle|subtitle\s+chinese)$/i.test(t);
}
function prependFrontGenres(genreItems, text, ids) {
  const t = String(text || "");
  const front = [];
  if (/無碼|无码|無修正|uncensored/i.test(t)) front.push({ id: ids.uncensored, title: "无码" });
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
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/(www\.)?supjav\.com\//i.test(link)) {
    throw new Error("不是 SupJav 详情链接");
  }
  if (/^\d+$/.test(link)) link = BASE + "/" + link + ".html";
  const pathOnly = link.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/(?:zh\/)?(category|tag|search)\/[^/]+\/?$/i.test(pathOnly)) {
    const children = await loadFilterList({ genreId: link, page: 1 });
    const seg = safeDecode(pathOnly.replace(/\/$/, "").split("/").pop() || "");
    const name = { "censored-jav": "有码", "uncensored-jav": "无码",
      "chinese-subtitles": "中文字幕" }[seg] || seg;
    return { id: pathOnly, type: "url",
      link: /^https?:\/\//i.test(link) ? link : "https://supjav.com" + pathOnly,
      title: name, mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const slug = (link.match(/\/(\d+)\.html/) || [])[1] || link;
  const title = cleanText($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug);
  const cover = $("meta[property='og:image']").attr("content") || "";
  const desc = cleanText(($("meta[property='og:description']").attr("content") || "")
    .replace(/https?:\/\/\S+/g, ""));
  const streams = await extractStreams(html, link);
  if (!streams.length) {
    throw new Error("未找到播放源（可能被 Cloudflare 拦截或站点结构已变化）");
  }
  const extra = detailExtra(html, $, slug, cover);
  const briefName = briefFromHtml(html, slug, "",
    { extra: extra, title: title === slug ? "" : title, desc: desc });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), desc].filter(Boolean).join("\n\n");
  extra.genreItems = prependFrontGenres(extra.genreItems, [
    title,
    extra.genreItems.map(function (g) { return g.title; }).join(" ")
  ].join(" "), {
    uncensored: "/zh/category/uncensored-jav",
    censored: "/zh/category/censored-jav",
    subtitle: "/zh/category/chinese-subtitles"
  }).slice(0, 24);
  const detail = {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: description, mediaType: "movie", playerType: "app",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    // One season per quality tier (same season/episode is deduped by Rex).
    episodeItems: (function () {
      const seen = {}, tiers = streams.filter(function (u) {
        const q = qualityNum(u);
        if (!q || seen[q]) return false;
        seen[q] = 1; return true;
      }).sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      return (tiers.length ? tiers : [streams[0]]).map(function (u, i) {
        const q = qualityNum(u);
        return {
          id: slug + "-1" + (q ? "-" + q : ""), type: "url", link: link,
          title: q ? "正片 " + q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: u, playerType: "app",
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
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
  // title, exclude self.
  const codeM = title.match(/\b([A-Za-z]{2,10})-(\d{2,6})(?!\d)/);
  if (codeM) {
    const vCode = (codeM[1] + "-" + codeM[2]).toUpperCase();
    try {
      const found = parseList(await fetchHtml(BASE + "/?s=" +
        encodeURIComponent(vCode)));
      const order = { "无码版": 0, "无码中字版": 1, "中文字幕版": 2, "普通版": 3 };
      const seenV = {};
      const versionItems = found.filter(function (it) {
        return it.id !== slug && (it.title || "").toUpperCase().indexOf(vCode) >= 0;
      }).map(function (it) {
        const label = versionLabel(it.title);
        return Object.assign({}, it, { title: vCode + " " + label, _ord: order[label] });
      }).filter(function (it) {
        if (seenV[it.title]) return false;
        seenV[it.title] = 1; return true;
      }).sort(function (a, b) { return a._ord - b._ord; }).slice(0, 4)
        .map(function (it) { delete it._ord; return it; });
      if (versionItems.length) {
        const vIds = {};
        versionItems.forEach(function (it) { vIds[it.id] = 1; });
        extra.relatedItems = versionItems.concat(
          extra.relatedItems.filter(function (it) { return !vIds[it.id]; }));
      }
    } catch (e) { /* degrade */ }
  }
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  return detail;
}
