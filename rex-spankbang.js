// Rex module: SpankBang (https://spankbang.com) - public pages only
var WidgetMetadata = {
  id: "com.mia.spankbang",
  title: "SpankBang",
  version: "1.0.0",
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
  const r = await Widget.http.get(url, { headers: HEADERS });
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/<title[^>]*>\s*Just a moment/i.test(html)) {
    throw new Error("SpankBang 被 Cloudflare 拦截，请确认当前网络/代理可访问 spankbang.com");
  }
  return html;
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

async function loadCatalog(params) {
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
  const kw = (params.keyword || "").trim();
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

function cacheStreams(link, streams) {
  try { Widget.storage.set(CACHE_NS + link, JSON.stringify({ t: Date.now(), streams: streams })); } catch (e) {}
}
function cachedStreams(link) {
  try {
    const raw = Widget.storage.get(CACHE_NS + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 3600000) return o.streams;
  } catch (e) {}
  return null;
}

async function streamsFor(link) {
  let streams = cachedStreams(link);
  if (!streams) {
    streams = resolveStreams(await fetchHtml(link));
    if (streams.length) cacheStreams(link, streams);
  }
  return streams;
}

// Playback resources: one entry per quality, Rex groups/filters by description (720P/480P/360P).
async function loadResource(params) {
  const link = (params && params.link) || "";
  if (!HOST_RE.test(link)) return [];
  const streams = await streamsFor(link);
  return streams.map(function (s) {
    return { name: SITE_TITLE, url: s.url,
      description: s.q ? s.q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] } };
  });
}

async function loadDetail(link) {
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
  cacheStreams(link, streams);
  const main = pickDefault(streams);
  // Single episode only; quality variants are playback resources via loadResource.
  return {
    id: id, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: cover ? [cover] : [],
    description: desc, mediaType: "movie",
    videoUrl: main.url,
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] },
    episodeItems: [{
      id: id + "-1", type: "url", link: link, title: "正片",
      season: 1, episode: 1, videoUrl: main.url,
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"], "Cookie": HEADERS["Cookie"] }
    }]
  };
}
