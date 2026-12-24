// Rex module: 91Porn (91porn.com) - public pages only
// Note: detail pages need the c token from list links; newest videos are login-only for guests.
var WidgetMetadata = {
  id: "com.mia.91porn",
  title: "91Porn",
  version: "1.0.0",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "91Porn 公开页面列表、搜索与播放（新片游客限看）",
  author: "Mia",
  site: "https://91porn.com",
  modules: [
    { id: "mr", title: "最近更新", functionName: "load_mr", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ori", title: "91原创", functionName: "load_ori", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hot", title: "当前最热", functionName: "load_hot", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "md", title: "本月最热", functionName: "load_md", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "rf", title: "精选", functionName: "load_rf", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "top", title: "最高评分", functionName: "load_top", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hd", title: "高清", functionName: "load_hd", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "long", title: "10分钟以上", functionName: "load_long", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "longer", title: "20分钟以上", functionName: "load_longer", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", params: [] }
  ],
  search: { id: "search", title: "搜索", functionName: "search",
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://91porn.com";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

async function fetchHtml(url, referer) {
  const headers = Object.assign({}, HEADERS);
  if (referer) headers.Referer = referer;
  const r = await Widget.http.get(url, { headers: headers });
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("article.vitem").each(function () {
    const card = $(this);
    const a = card.find("a[href*='view_video.php']").first();
    const href = (a.attr("href") || "").replace(/&amp;/g, "&");
    const m = href.match(/viewkey=([A-Za-z0-9]+)/);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    // Keep the full href: the c token in it is required to open the detail page.
    const link = /^https?:\/\//i.test(href) ? href : BASE + "/" + href.replace(/^\//, "");
    const cover = card.find("img").first().attr("src") || "";
    let title = card.find("bdi").first().text().trim();
    if (!title) title = (a.attr("title") || m[1]).trim();
    const durText = card.find("span.duration").first().text().trim();
    items.push({
      id: m[1], type: "url", link: link,
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    });
  });
  return items;
}

async function loadCatalog(params) {
  const category = params.category || "mr";
  const page = Number(params.page) || 1;
  const url = BASE + "/v.php?category=" + category + (page > 1 ? "&page=" + page : "");
  return parseList(await fetchHtml(url));
}

async function load_mr(params) { return loadCatalog(Object.assign({}, params, { category: "mr" })); }
async function load_ori(params) { return loadCatalog(Object.assign({}, params, { category: "ori" })); }
async function load_hot(params) { return loadCatalog(Object.assign({}, params, { category: "hot" })); }
async function load_md(params) { return loadCatalog(Object.assign({}, params, { category: "md" })); }
async function load_rf(params) { return loadCatalog(Object.assign({}, params, { category: "rf" })); }
async function load_top(params) { return loadCatalog(Object.assign({}, params, { category: "top" })); }
async function load_hd(params) { return loadCatalog(Object.assign({}, params, { category: "hd" })); }
async function load_long(params) { return loadCatalog(Object.assign({}, params, { category: "long" })); }
async function load_longer(params) { return loadCatalog(Object.assign({}, params, { category: "longer" })); }

async function search(params) {
  const kw = (params.keyword || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  const url = BASE + "/v.php?search_type=search_videos&search_query=" +
    encodeURIComponent(kw) + "&page=" + page;
  return parseList(await fetchHtml(url));
}

// Player source is a signed mp4 in a <source> tag (inside an HTML comment);
// ad mp4s (e.g. kwai) also appear on the page and must be excluded.
function extractStreams(html) {
  const urls = [];
  const re = /https?:\/\/[^\s'"<>\\]+\.(?:m3u8|mp4)(?:\?[^\s'"<>\\]*)?/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const u = m[0].replace(/&amp;/g, "&");
    if (/kwai|ads?[-_.]|doubleclick/i.test(u)) continue;
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  urls.sort(function (x, y) {
    const score = function (u) { return (/91p/i.test(u) ? 2 : 0) + (/\.m3u8/i.test(u) ? 1 : 0); };
    return score(y) - score(x);
  });
  return urls;
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

// Signed mp4 URLs expire, so keep the cache short.
function cacheStreams(link, streams) {
  try { Widget.storage.set("91porn:streams:" + link, JSON.stringify({ t: Date.now(), streams: streams })); } catch (e) {}
}
function cachedStreams(link) {
  try {
    const raw = Widget.storage.get("91porn:streams:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 1800000) return o.streams;
  } catch (e) {}
  return null;
}

async function loadResource(params) {
  const link = (params && params.link) || "";
  if (!/^https?:\/\/91porn\.com\//i.test(link)) return [];
  let streams = cachedStreams(link);
  if (!streams) {
    streams = extractStreams(await fetchHtml(link, BASE + "/v.php"));
    if (streams.length) cacheStreams(link, streams);
  }
  return streams.map(function (u) {
    const q = qualityNum(u);
    return { name: "91Porn", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

async function loadDetail(link) {
  const html = await fetchHtml(link, BASE + "/v.php");
  const $ = Widget.html.load(html);
  const viewkey = (link.match(/viewkey=([A-Za-z0-9]+)/) || [])[1] || link;
  if (html.indexOf("仅限登录") >= 0) {
    throw new Error("该视频仅限登录用户观看，游客只能看 14 天前的视频");
  }
  const title = ($("h4.login_register_header").first().text() ||
    $("title").first().text() || viewkey).trim();
  const cover = $("video").first().attr("poster") ||
    $("meta[property='og:image']").attr("content") || "";
  const streams = extractStreams(html);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录或站点结构已变化）");
  cacheStreams(link, streams);
  return {
    id: viewkey, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: cover ? [cover] : [],
    description: "", mediaType: "movie",
    videoUrl: streams[0],
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    episodeItems: [{
      id: viewkey + "-1", type: "url", link: link, title: "正片",
      season: 1, episode: 1, videoUrl: streams[0],
      posterPath: cover, coverUrl: cover,
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
    }]
  };
}
