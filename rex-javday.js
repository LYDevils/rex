// Rex module: JAVDay (javday.tv) - public pages only
// UNVERIFIED 2026-12-25: javday.tv returns a Cloudflare challenge (403) both
// direct and via the user's Loon network, so list/detail/playback could not be
// tested end to end. Categories/search follow the site's WordPress-style URLs;
// parsing is generic and may need adjustment once the site is reachable.
var WidgetMetadata = {
  id: "com.mia.javday",
  title: "JAVDay",
  version: "1.0.0",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "JAVDay 公开页面列表、搜索与播放（未验证，站点有 Cloudflare 拦截）",
  author: "Mia",
  site: "https://javday.tv",
  modules: [
    { id: "latest", title: "最新更新", functionName: "load_latest", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "chinese-av", title: "国产AV", functionName: "load_chinese_av", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored-leaked", title: "无码流出", functionName: "load_uncensored_leaked", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored", title: "无码", functionName: "load_uncensored", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored", title: "有码", functionName: "load_censored", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "sex8", title: "杏吧", functionName: "load_sex8", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hongkongdoll", title: "HongKongDoll", functionName: "load_hongkongdoll", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", params: [] }
  ],
  search: { id: "search", title: "搜索", functionName: "search",
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://javday.tv";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await Widget.http.get(url, { headers: headers });
  const html = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/just a moment|challenge-platform/i.test(html.slice(0, 8000))) {
    throw new Error("被 Cloudflare 拦截，暂时无法访问 javday.tv");
  }
  return html;
}

function absUrl(href) {
  const h = String(href || "").replace(/&amp;/g, "&").trim();
  if (!h || h === "#") return "";
  if (/^https?:\/\//i.test(h)) return h;
  if (h.indexOf("//") === 0) return "https:" + h;
  return BASE + (h[0] === "/" ? "" : "/") + h;
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("a[href]").each(function () {
    const a = $(this);
    const link = absUrl(a.attr("href"));
    if (!/^https?:\/\/(www\.)?javday\.tv\//i.test(link)) return;
    if (!/\/(video|videos|watch|detail)\/[^\/]+\/?(\?.*)?$/i.test(link)) return;
    const slug = (link.match(/\/(?:video|videos|watch|detail)\/([^\/\?]+)/i) || [])[1];
    if (!slug || seen[slug]) return;
    const img = a.find("img").first();
    const container = a.closest("article, li, .card, .video-item, div");
    let title = (a.attr("title") || img.attr("alt") ||
      container.find("h2, h3, .title, .video-title").first().text() ||
      a.text() || "").replace(/\s+/g, " ").trim();
    title = title.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, " ").replace(/\s+/g, " ").trim();
    if (!title || title.length < 2) return;
    seen[slug] = 1;
    const cover = absUrl(img.attr("data-src") || img.attr("data-original") ||
      img.attr("data-lazy-src") || img.attr("src") || "");
    const durMatch = container.text().match(/\b\d{1,2}:\d{2}(:\d{2})?\b/);
    items.push({
      id: slug, type: "url", link: link,
      title: title.slice(0, 160), posterPath: cover, coverUrl: cover,
      durationText: durMatch ? durMatch[0] : undefined, mediaType: "movie"
    });
  });
  return items;
}

// WordPress-style pagination: /page/2/, /category/<slug>/page/2/
async function loadCatalog(params) {
  const path = params.path || "/";
  const page = Number(params.page) || 1;
  const url = BASE + path + (page > 1 ? "page/" + page + "/" : "");
  return parseList(await fetchHtml(url));
}

async function load_latest(params) { return loadCatalog(Object.assign({}, params, { path: "/" })); }
async function load_chinese_av(params) { return loadCatalog(Object.assign({}, params, { path: "/category/chinese-av/" })); }
async function load_uncensored_leaked(params) { return loadCatalog(Object.assign({}, params, { path: "/category/uncensored-leaked/" })); }
async function load_uncensored(params) { return loadCatalog(Object.assign({}, params, { path: "/category/uncensored/" })); }
async function load_censored(params) { return loadCatalog(Object.assign({}, params, { path: "/category/censored/" })); }
async function load_sex8(params) { return loadCatalog(Object.assign({}, params, { path: "/category/sex8/" })); }
async function load_hongkongdoll(params) { return loadCatalog(Object.assign({}, params, { path: "/category/hongkongdoll/" })); }

async function search(params) {
  const kw = (params.keyword || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  const url = BASE + (page > 1 ? "/page/" + page + "/" : "/") + "?s=" + encodeURIComponent(kw);
  return parseList(await fetchHtml(url));
}

function extractStreams(html) {
  const urls = [];
  const push = function (u) {
    const v = absUrl(String(u || "").replace(/\\\//g, "/"));
    if (!v || /_preview\.mp4|kwai|doubleclick/i.test(v)) return;
    if (urls.indexOf(v) < 0) urls.push(v);
  };
  let m;
  const named = /(?:hlsUrl|videoUrl|sourceUrl|file|hls)\s*[:=]\s*['"]([^'"]+\.(?:m3u8|mp4)[^'"]*)['"]/gi;
  while ((m = named.exec(html)) !== null) push(m[1]);
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g;
  while ((m = re.exec(html)) !== null) push(m[0]);
  urls.sort(function (x, y) {
    return (/\.m3u8/i.test(y) ? 1 : 0) - (/\.m3u8/i.test(x) ? 1 : 0) ||
      qualityNum(y) - qualityNum(x);
  });
  return urls;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

function cacheStreams(link, streams) {
  try { Widget.storage.set("javday:streams:" + link, JSON.stringify({ t: Date.now(), streams: streams })); } catch (e) {}
}
function cachedStreams(link) {
  try {
    const raw = Widget.storage.get("javday:streams:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 3600000) return o.streams;
  } catch (e) {}
  return null;
}

async function resolveStreams(link) {
  const html = await fetchHtml(link);
  let streams = extractStreams(html);
  if (!streams.length) {
    // Many WordPress tube themes embed the player in an iframe.
    const $ = Widget.html.load(html);
    const embed = absUrl($("iframe[src]").first().attr("src") || "");
    if (embed && embed !== link) {
      try { streams = extractStreams(await fetchHtml(embed, link)); } catch (e) {}
    }
  }
  return { html: html, streams: streams };
}

async function loadResource(params) {
  const link = (params && params.link) || "";
  if (!/^https?:\/\/(www\.)?javday\.tv\//i.test(link)) return [];
  let streams = cachedStreams(link);
  if (!streams) {
    streams = (await resolveStreams(link)).streams;
    if (streams.length) cacheStreams(link, streams);
  }
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: "JAVDay", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

async function loadDetail(link) {
  const resolved = await resolveStreams(link);
  const $ = Widget.html.load(resolved.html);
  const slug = (link.match(/\/(?:video|videos|watch|detail)\/([^\/\?]+)/i) || [])[1] || link;
  const title = ($("meta[property='og:title']").attr("content") ||
    $("h1").first().text() || slug).trim();
  const cover = absUrl($("meta[property='og:image']").attr("content") ||
    $("video").first().attr("poster") || "");
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = resolved.streams;
  if (!streams.length) throw new Error("未找到播放源（站点未验证，可能被 Cloudflare 拦截或结构已变化）");
  cacheStreams(link, streams);
  return {
    id: slug, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: cover ? [cover] : [],
    description: desc, mediaType: "movie",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    episodeItems: [{
      id: slug + "-1", type: "url", link: link, title: "正片",
      season: 1, episode: 1, videoUrl: streams[0],
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
    }]
  };
}
