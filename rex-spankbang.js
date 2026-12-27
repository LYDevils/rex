// Rex module: SpankBang (https://spankbang.com) - public pages only
var WidgetMetadata = {
  id: "com.mia.spankbang",
  title: "SpankBang",
  version: "1.0.10",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "SpankBang 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://spankbang.com",
  modules: [
    { id: "new", title: "最新", functionName: "load_new", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "trending", title: "趋势热门", functionName: "load_trending", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "most-popular", title: "最受欢迎", functionName: "load_most_popular", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "asian", title: "亚洲", functionName: "load_asian", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "japanese", title: "日本", functionName: "load_japanese", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese", title: "中文", functionName: "load_chinese", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "jav", title: "JAV", functionName: "load_jav", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "fc2", title: "FC2", functionName: "load_fc2", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur", title: "素人", functionName: "load_amateur", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "milf", title: "熟女", functionName: "load_milf", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "big-tits", title: "巨乳", functionName: "load_big_tits", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "pov", title: "主视角", functionName: "load_pov", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "lesbian", title: "女同", functionName: "load_lesbian", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hentai", title: "里番", functionName: "load_hentai", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "cosplay", title: "角色扮演", functionName: "load_cosplay", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "creampie", title: "中出", functionName: "load_creampie", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", params: [] }
  ],
  search: { id: "search", title: "搜索", functionName: "search",
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://spankbang.com";
var SITE_TITLE = "SpankBang";
var CACHE_NS = "spankbang:streams:";
var HOST_RE = /^https?:\/\/([a-z0-9-]+\.)?spankbang\.com\//i;
// Desktop UA hits a Cloudflare challenge; iOS Safari UA + country cookie passes.
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept-Language": "en-US,en;q=0.9",
  "Cookie": "country=US"
};

async function fetchHtml(url) {
  // Verified 2026-12-25 via Loon: Cloudflare 403 "Just a moment" is
  // intermittent per request (same URL may pass on retry); Widget.http
  // throws on 403 before the body check, so retry both shapes. CF also
  // drops the connection outright on some attempts (terminated / socket
  // closed / EOF, no HTTP status) -- those are the same interception,
  // not a parse bug, so retry them too instead of surfacing raw errors.
  let lastErr = null;
  let sawCf = false;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await Widget.http.get(url, { headers: HEADERS });
      const html = typeof r.data === "string" ? r.data : String(r.data || "");
      if (!/<title[^>]*>\s*Just a moment|challenge-platform|_cf_chl/i.test(html)) return html;
      sawCf = true;
      lastErr = new Error("SpankBang 被 Cloudflare 拦截，请确认当前网络/代理可访问 spankbang.com");
    } catch (e) {
      const msg = String(e && e.message);
      if (/403|429/.test(msg)) sawCf = true;
      else if (!/terminated|fetch failed|socket|eof|timeout|timed out|network|connection|reset|aborted|closed|-100[15]\b/i.test(msg)) throw e;
      lastErr = e;
    }
    if (attempt < 3) await new Promise(function (resolve) { setTimeout(resolve, 600); });
  }
  if (sawCf) throw new Error("SpankBang 被 Cloudflare 拦截，请确认当前网络/代理可访问 spankbang.com");
  throw new Error("SpankBang 连接被重置（疑似 Cloudflare 拦截），请确认当前网络/代理可访问 spankbang.com 后重试");
}

function absUrl(u) {
  u = String(u || "").replace(/&amp;/g, "&").trim();
  if (!u || u.indexOf("data:") === 0) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  return BASE + (u.charAt(0) === "/" ? u : "/" + u);
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  function push(href, title, cover, dur) {
    const m = String(href || "").match(/^\/([a-z0-9]+)\/video\//i) ||
              String(href || "").match(/spankbang\.com\/([a-z0-9]+)\/video\//i);
    if (!m || seen[m[1]] || !title) return;
    seen[m[1]] = 1;
    cover = absUrl(cover);
    items.push({
      id: m[1], type: "url", link: absUrl(href),
      title: title, posterPath: cover, coverUrl: cover,
      durationText: dur || undefined, mediaType: "movie"
    });
  }
  $("div[data-testid='video-item']").each(function () {
    const card = $(this);
    const a = card.find("a[href*='/video/']").first();
    const img = card.find("img").first();
    const titleA = card.find("p a[title]").first();
    const title = (titleA.attr("title") || titleA.text() || img.attr("alt") || "").trim();
    push(a.attr("href"), title, img.attr("src") || img.attr("data-src"),
      card.find("[data-testid='video-item-length']").first().text().trim());
  });
  if (!items.length) {
    $("a[href*='/video/']").each(function () {
      const a = $(this);
      const img = a.find("img").first();
      push(a.attr("href"), (a.attr("title") || img.attr("alt") || "").trim(),
        img.attr("src") || img.attr("data-src"), "");
    });
  }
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
async function loadFilterList(params) {
  const url = resolveFilterUrl(params);
  const items = parseList(await fetchHtml(url));
  if (!items.length) throw new Error("该分类/作者页面没有解析到影片：" + url);
  return items;
}

function resolveFilterUrl(params) {
  const f = filterValue(params);
  if (!f) throw new Error("无法识别的分类/作者标识");
  const page = Number(params.page) || 1;
  let v = f.value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  let path = "";
  let m;
  if (/^\/(pornstar|profile|channel|user|s|tags?|directors?)\/[^/]+\/?$/i.test(v)) {
    path = v.charAt(v.length - 1) === "/" ? v : v + "/";
  }
  else if ((m = v.match(/^(?:tags?|genre)[:\/](.+)$/i))) path = "/s/" + m[1] + "/";
  else if ((m = v.match(/^(pornstar|profile|channel|user)[:\/](.+)$/i))) path = "/" + m[1].toLowerCase() + "/" + m[2] + "/";
  else if ((m = v.match(/^(?:people|person|actor|directors?)[:\/](.+)$/i))) path = "/s/" + encodeURIComponent(m[1]).replace(/%20/g, "+") + "/";
  else if (v.charAt(0) !== "/") {
    // Bare value: genre slug, or a person name from JSON-LD (search locates them).
    path = "/s/" + encodeURIComponent(v).replace(/%20/g, "+") + "/";
  }
  if (!path) throw new Error("无法识别的分类/作者标识：" + f.value);
  return BASE + encodeURI(safeDecode(path)) + (page > 1 ? page + "/" : "");
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params.page) || 1;
  return parseList(await fetchHtml(BASE + params.path + page + "/"));
}

async function load_new(params) { return loadCatalog(Object.assign({}, params, { path: "/new_videos/" })); }
async function load_trending(params) { return loadCatalog(Object.assign({}, params, { path: "/trending_videos/" })); }
async function load_most_popular(params) { return loadCatalog(Object.assign({}, params, { path: "/most_popular/" })); }
async function load_asian(params) { return loadCatalog(Object.assign({}, params, { path: "/s/asian/" })); }
async function load_japanese(params) { return loadCatalog(Object.assign({}, params, { path: "/s/japanese/" })); }
async function load_chinese(params) { return loadCatalog(Object.assign({}, params, { path: "/s/chinese/" })); }
async function load_jav(params) { return loadCatalog(Object.assign({}, params, { path: "/s/jav/" })); }
async function load_fc2(params) { return loadCatalog(Object.assign({}, params, { path: "/s/fc2/" })); }
async function load_amateur(params) { return loadCatalog(Object.assign({}, params, { path: "/s/amateur/" })); }
async function load_milf(params) { return loadCatalog(Object.assign({}, params, { path: "/s/milf/" })); }
async function load_big_tits(params) { return loadCatalog(Object.assign({}, params, { path: "/s/big+tits/" })); }
async function load_pov(params) { return loadCatalog(Object.assign({}, params, { path: "/s/pov/" })); }
async function load_lesbian(params) { return loadCatalog(Object.assign({}, params, { path: "/s/lesbian/" })); }
async function load_hentai(params) { return loadCatalog(Object.assign({}, params, { path: "/s/hentai/" })); }
async function load_cosplay(params) { return loadCatalog(Object.assign({}, params, { path: "/s/cosplay/" })); }
async function load_creampie(params) { return loadCatalog(Object.assign({}, params, { path: "/s/creampie/" })); }

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  const q = encodeURIComponent(kw).replace(/%20/g, "+");
  return parseList(await fetchHtml(BASE + "/s/" + q + "/" + page + "/"));
}

// --- playback sources: var stream_data = { '720p': [mp4], 'm3u8_720p': [hls], 'm3u8': [master], ... } ---
function streamData(html) {
  const m = html.match(/stream_data\s*=\s*(\{[\s\S]*?\});/);
  const data = {};
  if (!m) return data;
  const re = /'([a-z0-9_]+)'\s*:\s*\[([^\]]*)\]/gi;
  let kv;
  while ((kv = re.exec(m[1])) !== null) {
    const urls = [];
    const ure = /'([^']+)'/g;
    let u;
    while ((u = ure.exec(kv[2])) !== null) urls.push(u[1].replace(/\\\//g, "/"));
    data[kv[1]] = urls;
  }
  const cover = m[1].match(/'cover_image'\s*:\s*'([^']+)'/);
  if (cover) data.cover_image = cover[1].replace(/\\\//g, "/");
  return data;
}

function resolveStreams(html) {
  const data = streamData(html);
  const entries = [];
  Object.keys(data).forEach(function (key) {
    const qm = key.match(/^m3u8_(\d+)p$/);
    if (qm && data[key].length) entries.push({ url: data[key][0], q: Number(qm[1]), f: "hls" });
  });
  if (!entries.length && data.m3u8 && data.m3u8.length) {
    entries.push({ url: data.m3u8[0], q: 0, f: "hls" });
  }
  if (!entries.length) {
    Object.keys(data).forEach(function (key) {
      const qm = key.match(/^(\d+)p$/);
      if (qm && data[key].length) entries.push({ url: data[key][0], q: Number(qm[1]), f: "mp4" });
    });
  }
  if (!entries.length) {
    const re = /stream_url_(\d+)p\s*=\s*["']([^"']+)["']/g;
    let m;
    while ((m = re.exec(html)) !== null) entries.push({ url: m[2].replace(/\\\//g, "/"), q: Number(m[1]), f: "mp4" });
  }
  return entries.sort(function (a, b) { return b.q - a.q; });
}

function pickDefault(streams) {
  for (let i = 0; i < streams.length; i++) if (streams[i].q === 720) return streams[i];
  return streams[0];
}

function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set(CACHE_NS + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist. The brief
// synopsis rides along so cached/CDN answers carry it too.
function cacheStreamUrls(streams, briefName) {
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set(CACHE_NS + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 3600000) return o;
  } catch (e) {}
  return null;
}
// Full synopsis for resource name (description must stay the quality
// group key). Own/cached/CDN branches all carry it; previously they
// showed a bare site name. Rex also parses quality tokens out of the
// resource NAME: a "4K" tag/title inside the synopsis would make every
// tier classify as 4K, swallowing the lower groups in the player
// filter (same fix as MissAV/JavRate). Strip quality tokens from the
// brief so description stays the only group key.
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
function briefFromParts(title, extra, desc) {
  extra = extra || {};
  const lines = [];
  title = cleanText(title);
  if (title) lines.push("标题：" + title);
  const seenP = {};
  const byRole = function (roles) {
    return (extra.peoples || []).filter(function (p) {
      if (!p || !p.title || roles.indexOf(p.role) < 0 || seenP[p.title]) return false;
      seenP[p.title] = 1; return true;
    }).map(function (p) { return p.title; });
  };
  const actors = byRole(["演员"]);
  if (actors.length) lines.push("演员：" + actors.join("、"));
  const authors = byRole(["上传者", "频道", "作者"]);
  if (authors.length) lines.push("作者：" + authors.join("、"));
  const directors = byRole(["导演"]);
  if (directors.length) lines.push("导演：" + directors.join("、"));
  if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
  const dur = fmtDuration(extra.duration);
  if (dur) lines.push("时长：" + dur);
  if (extra.views) lines.push("观看：" + extra.views);
  if (extra.rating) lines.push("评分：" + extra.rating);
  const seenG = {}, tags = [];
  (extra.genreItems || []).forEach(function (g) {
    const t = g && cleanText(g.title);
    if (t && !seenG[t]) { seenG[t] = 1; tags.push(t); }
  });
  if (tags.length) lines.push("标签：" + tags.join("、"));
  desc = cleanText(String(desc || "").replace(/https?:\/\/\S+/g, ""));
  if (desc && desc !== title) lines.push("简介：" + desc);
  return sanitizeBrief(SITE_TITLE + (lines.length ? "\n" + lines.join("\n") : ""));
}
function briefFromHtml(html, link) {
  try {
    const $d = Widget.html.load(html);
    const id = (String(link || "").match(/spankbang\.com\/([a-z0-9]+)\/video\//i) || [])[1] || "";
    const title = ($d("h1").first().text() || $d("meta[property='og:title']").attr("content") || "")
      .replace(/\s*-\s*SpankBang\s*$/i, "").trim();
    const desc = ($d("meta[property='og:description']").attr("content") || "").trim();
    const extra = detailExtra($d, html, id, "");
    extra.genreItems = prefixGenreItems(title + " | " + desc, extra.genreItems);
    return briefFromParts(title, extra, desc);
  } catch (e) { return SITE_TITLE; }
}
// Old-cache CDN answer with no stored brief: fall back to the title Rex
// passes in params so the entry is not bare either.
function briefFromParams(params) {
  const t = cleanText(params && (params.seriesName || params.episodeName));
  if (!t || /^正片/.test(t)) return "";
  return sanitizeBrief(SITE_TITLE + "\n标题：" + t);
}

// Playback resources: one entry per quality, Rex groups/filters by description (720P/480P/360P).
async function loadResource(params) {
  const link = (params && params.link) || "";
  const entry = cachedEntry(link);
  if (!HOST_RE.test(link) && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry && entry.briefName);
  // Own detail: fetch once when streams or brief are missing (old cache
  // entries carry no briefName) so own and cached answers both show the
  // full synopsis in name; description stays the quality group key.
  if (HOST_RE.test(link) && (!streams || !briefName)) {
    try {
      const html = await fetchHtml(link);
      if (!streams) streams = resolveStreams(html);
      if (!briefName) briefName = briefFromHtml(html, link);
      if (streams.length) { cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName); }
    } catch (e) { if (!streams) throw e; }
  }
  if (!briefName) briefName = briefFromParams(params);
  return (streams || []).map(function (s) {
    return { name: briefName || SITE_TITLE, url: s.url,
      description: s.q ? s.q + "P" : "自动画质", playerType: "app",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] } };
  });
}


// --- detail enrichment helpers (best-effort; failures degrade to empty) ---
// NOTE: spankbang.com is Cloudflare-blocked from the build network (reachable
// via the user's Loon), so this parsing is deliberately conservative/generic:
// JSON-LD + meta tags, profile/tag anchor shapes, plain-text view/date
// patterns, and parseList() for related cards. Anything unmatched is omitted.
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

function detailExtra($, html, id, cover) {
  const extra = { peoples: [], genreItems: [], backdropPaths: cover ? [cover] : [], relatedItems: [] };
  try {
    const ld = ldVideo($);
    if (ld) {
      extra.releaseDate = isoDate(ld.uploadDate || ld.datePublished);
      extra.duration = ptSeconds(ld.duration) || undefined;
      const cnt = ld.interactionStatistic && ld.interactionStatistic.userInteractionCount;
      if (cnt) extra.views = Number(cnt).toLocaleString("en-US");
      const agg = ld.aggregateRating;
      if (agg && Number(agg.ratingValue) > 0) {
        const best = Number(agg.bestRating) || 5;
        extra.rating = Math.round(Number(agg.ratingValue) / best * 100) / 10;
      }
      const thumbs = Array.isArray(ld.thumbnailUrl) ? ld.thumbnailUrl : [ld.thumbnailUrl];
      thumbs.forEach(function (u) {
        u = absUrl(u);
        if (u && extra.backdropPaths.indexOf(u) < 0) extra.backdropPaths.push(u);
      });
      const actors = [].concat(ld.actor || [], ld.author || [], ld.creator || []);
      actors.forEach(function (a) {
        const name = cleanText(typeof a === "string" ? a : a && a.name);
        if (name && !extra.peoples.some(function (x) { return x.title === name; }))
          extra.peoples.push({ id: name, title: name, role: "演员" });
      });
    }
    if (!extra.duration) {
      extra.duration = Number($("meta[property='video:duration']").attr("content") ||
        $("meta[property='og:duration']").attr("content")) || undefined;
    }
    if (!extra.duration) {
      const dm = html.match(/['"](?:duration|length|video_length)['"]\s*:\s*['"]?(\d{2,6})\b/);
      if (dm) extra.duration = Number(dm[1]) || undefined;
    }
    // People anchors (uploader/channel/pornstar shapes), outside related cards.
    const seenP = {};
    extra.peoples.forEach(function (x) { seenP[x.title.toLowerCase()] = 1; });
    $("a[href*='/pornstar/'], a[href*='/profile/'], a[href*='/channel/'], a[href*='/user/']").each(function () {
      const a = $(this), href = a.attr("href") || "";
      if (/\/video\//.test(href)) return;
      const name = cleanText(a.text());
      if (!name || name.length > 40 || seenP[name.toLowerCase()]) return;
      if (/^(home|videos?|pornstars?|channels?|categories|tags?|login|sign ?up)$/i.test(name)) return;
      seenP[name.toLowerCase()] = 1;
      const img = a.find("img").first();
      extra.peoples.push({
        id: href.replace(/^https?:\/\/[^/]+/i, "") ||
          "/s/" + encodeURIComponent(name).replace(/%20/g, "+") + "/",
        title: name,
        avatar: absUrl(img.attr("src") || img.attr("data-src")) || undefined,
        role: /\/pornstar\//.test(href) ? "演员" : (/\/channel\//.test(href) ? "频道" : "上传者")
      });
    });
    extra.peoples = extra.peoples.slice(0, 12);
    // Director after actors, role 导演. UNVERIFIED (Cloudflare-gated from
    // this network): only unambiguous fields -- /director(s)/ links,
    // og:video:director, JSON-LD director; absent field adds nothing.
    // Id is the site director path, else site search /s/<name>/;
    // resolveFilterUrl accepts both for the peopleId click list.
    const addDirector = function (name, href) {
      name = cleanText(name);
      if (!name || name.length > 40) return;
      const h = String(href || "");
      const dm = (!/^https?:\/\//i.test(h) || /spankbang\.com/i.test(h)) &&
        h.match(/\/(directors?)\/([^/?#]+)/i);
      const did = dm ? "/" + dm[1].toLowerCase() + "/" + dm[2] + "/"
                     : "/s/" + encodeURIComponent(name).replace(/%20/g, "+") + "/";
      if (extra.peoples.some(function (x) {
        return x.id === did || x.title.toLowerCase() === name.toLowerCase();
      })) return;
      extra.peoples.push({ id: did, title: name, role: "导演" });
    };
    $("a[href*='/director']").each(function () {
      const a = $(this); const href = a.attr("href") || "";
      if (a.closest("nav, header, footer").length) return;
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
    // Tag anchors only when the anchor/parent is explicitly tag-scoped, so
    // site nav category links (/s/...) do not pollute genreItems.
    const seenG = {};
    $("a[href*='/s/'], a[href*='/tag']").each(function () {
      const a = $(this), href = a.attr("href") || "";
      const scope = ((a.attr("class") || "") + " " + (a.parent().attr("class") || "") +
        " " + (a.attr("data-testid") || "")).toLowerCase();
      if (scope.indexOf("tag") < 0) return;
      const slug = (href.match(/\/(?:s|tags?)\/([^/?#]+)/) || [])[1];
      const name = cleanText(a.text());
      if (!slug || !name || name.length > 40 || seenG[slug]) return;
      seenG[slug] = 1;
      const hp = href.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
      extra.genreItems.push({ id: hp || "/s/" + slug + "/", title: name });
    });
    extra.genreItems = extra.genreItems.slice(0, 24);
    // Plain-text fallbacks for views / relative publish time.
    const text = cleanText($("body").text());
    if (!extra.views) {
      const vm = text.match(/([\d][\d,.]*\s*[KM]?)\s*views?\b/i);
      if (vm) extra.views = vm[1].replace(/\s+/g, "");
    }
    if (!extra.releaseDate) {
      const dm2 = text.match(/(?:added|uploaded|published)(?:\s+on)?\s*:?\s*([A-Za-z]+\s+\d{1,2},?\s+\d{4}|\d{4}-\d{2}-\d{2})/i);
      if (dm2) extra.releaseDate = isoDate(dm2[1]);
    }
    // Extra stills only from explicit image keys in stream_data-like blobs.
    const imgRe = /['"](?:preview_image|thumb_image|thumbnail|poster_image|cover)['"]\s*:\s*['"]([^'"]+\.(?:jpg|jpeg|png|webp)[^'"]*)['"]/gi;
    let im;
    while ((im = imgRe.exec(html)) !== null) {
      const u = absUrl(im[1].replace(/\\\//g, "/"));
      if (u && extra.backdropPaths.indexOf(u) < 0) extra.backdropPaths.push(u);
      if (extra.backdropPaths.length >= 10) break;
    }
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
  { key: "uncensored", title: "无码", id: "/s/uncensored/" },
  { key: "censored", title: "有码", id: "/s/censored/" },
  { key: "chineseSubtitle", title: "中文字幕", id: "/s/chinese+subtitle/" }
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
  // Director id passed as link instead of peopleId params: list detail.
  const dirPath = String(link || "").replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/directors?\/[^/]+\/?$/i.test(dirPath)) {
    const children = await loadFilterList({ peopleId: link, page: 1 });
    const name = safeDecode(dirPath.replace(/\/$/, "").split("/").pop() || "");
    return { id: dirPath, type: "url", link: BASE + dirPath, title: name,
      mediaType: "movie", description: name + " 的影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const m = String(link).match(/spankbang\.com\/([a-z0-9]+)\/video\//i);
  const id = m ? m[1] : link;
  const title = ($("h1").first().text() || $("meta[property='og:title']").attr("content") || id)
    .replace(/\s*-\s*SpankBang\s*$/i, "").trim();
  const data = streamData(html);
  const cover = absUrl(data.cover_image || $("meta[property='og:image']").attr("content") || "");
  const desc = ($("meta[property='og:description']").attr("content") || "").trim();
  const streams = resolveStreams(html);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录、地区限制或站点结构已变化）");
  const main = pickDefault(streams);
  const extra = detailExtra($, html, id, cover);
  extra.genreItems = prefixGenreItems(title + " | " + desc + " | " + (extra.description || ""), extra.genreItems);
  const briefName = briefFromParts(title, extra, desc);
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const authorPeople = extra.peoples.filter(function (x) { return x.role !== "导演"; });
  const author = authorPeople.length ? authorPeople[0].title : "";
  const directorNames = extra.peoples
    .filter(function (x) { return x.role === "导演"; })
    .map(function (x) { return x.title; }).join("、");
  // One season per quality tier (season = tier index, episode 1); loadResource kept.
  return {
    id: id, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: extra.backdropPaths.length ? extra.backdropPaths : (cover ? [cover] : []),
    description: descWithMeta([
      author ? "作者：" + author : "",
      directorNames ? "导演：" + directorNames : "",
      extra.releaseDate ? "发布日期：" + extra.releaseDate : "",
      extra.views ? "观看：" + extra.views : ""
    ], desc),
    mediaType: "movie", playerType: "app",
    peoples: extra.peoples.length ? extra.peoples : undefined,
    genreItems: extra.genreItems.length ? extra.genreItems : undefined,
    genreTitle: extra.genreItems.length ? extra.genreItems.map(function (g) { return g.title; }).join(" · ") : undefined,
    relatedItems: extra.relatedItems.length ? extra.relatedItems : undefined,
    releaseDate: extra.releaseDate,
    rating: extra.rating,
    duration: extra.duration,
    durationText: fmtDuration(extra.duration),
    videoUrl: main.url,
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] },
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (s) { if (!s.q || seen[s.q]) return false; seen[s.q] = 1; return true; })
        .sort(function (x, y) { return y.q - x.q; });
      return (tiers.length ? tiers : [main]).map(function (s, i) {
        return {
          id: id + "-1" + (s.q ? "-" + s.q : ""), type: "url", link: link,
          title: s.q ? "正片 " + s.q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: s.url, playerType: "app",
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] }
        };
      });
    })()
  };
}
