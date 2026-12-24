// Rex module: MissAV (missav.mrst.one) - public pages only
var WidgetMetadata = {
  id: "com.mia.missav",
  title: "MissAV",
  version: "1.1.1",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "MissAV 公开页面列表、搜索与播放",
  author: "Mia",
  site: "https://missav.mrst.one/cn",
  modules: [
    { id: "new", title: "最新", functionName: "loadCatalog", type: "video",
      params: [
        { name: "category", title: "分类", type: "enumeration", enumOptions: [
          { title: "最新", value: "new" }, { title: "今日热门", value: "today-hot" },
          { title: "本周热门", value: "weekly-hot" }, { title: "本月热门", value: "monthly-hot" },
          { title: "中文字幕", value: "chinese-subtitle" }, { title: "发行日期", value: "release" }
        ] },
        { name: "page", title: "页码", type: "page" }
      ] }
    ,
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", params: [] }
  ],
  search: { id: "search", title: "搜索", functionName: "search",
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://missav.mrst.one/cn";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  "Accept-Language": "zh-CN,zh;q=0.9"
};

async function fetchHtml(url) {
  const r = await Widget.http.get(url, { headers: HEADERS });
  return typeof r.data === "string" ? r.data : String(r.data || "");
}

function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("div[class*='thumbnail']").each(function () {
    const card = $(this);
    const a = card.find("a[href*='/cn/']").first();
    const href = a.attr("href") || "";
    const m = href.match(/\/cn\/([a-z0-9][a-z0-9-]*)\/?$/i);
    if (!m || seen[m[1]]) return;
    const slug = m[1];
    if (["new","today-hot","weekly-hot","monthly-hot","chinese-subtitle","release","vip","genres","actresses","makers"].indexOf(slug) >= 0) return;
    seen[slug] = 1;
    const img = card.find("img[data-src]").first();
    const cover = img.attr("data-src") || "";
    let title = card.find("a[class*='text-secondary']").first().text().trim();
    if (!title) title = (a.attr("alt") || slug).trim();
    const durText = card.find("span").filter(function () {
      return /^\d{1,2}:\d{2}(:\d{2})?$/.test($(this).text().trim());
    }).first().text().trim();
    items.push({
      id: slug, type: "url", link: BASE + "/" + slug,
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    });
  });
  return items;
}

async function loadCatalog(params) {
  const category = params.category || "new";
  const page = Number(params.page) || 1;
  const url = BASE + "/" + category + (page > 1 ? "?page=" + page : "");
  return parseList(await fetchHtml(url));
}

async function search(params) {
  const kw = (params.keyword || "").trim();
  if (!kw) return [];
  const page = Number(params.page) || 1;
  const url = BASE + "/search/" + encodeURIComponent(kw) + (page > 1 ? "?page=" + page : "");
  return parseList(await fetchHtml(url));
}

// Dean Edwards packer unpack (player source is packed in detail page)
function unpackPacked(html) {
  const m = html.match(/\}\('((?:\\.|[^'\\])*)',(\d+),(\d+),'((?:\\.|[^'\\])*)'\.split\('\|'\)/);
  if (!m) return "";
  let p = m[1]; const a = Number(m[2]); let c = Number(m[3]);
  const k = m[4].split("|");
  const enc = function (n) { return n.toString(a); };
  const d = {};
  while (c--) { d[enc(c)] = k[c] || enc(c); }
  return p.replace(/\b\w+\b/g, function (w) { return d[w] || w; });
}

function extractStreams(html) {
  const text = html + "\n" + unpackPacked(html);
  const urls = [];
  const re = /https?:\/\/[^\s'"<>\\]+\.m3u8[^\s'"<>\\]*/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const u = m[0].replace(/\\+$/, "");
    if (urls.indexOf(u) < 0) urls.push(u);
  }
  // playlist first, then others
  urls.sort(function (x, y) {
    return (y.indexOf("playlist") >= 0 ? 1 : 0) - (x.indexOf("playlist") >= 0 ? 1 : 0);
  });
  return urls;
}

// streams are quality variants (resolutions), label by URL
function qualityLabel(u, i) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  if (m) return m[1] + "p";
  if (/playlist\.m3u8/i.test(u)) return "自动画质";
  return "画质 " + (i + 1);
}

function qualityNum(u) {
  const m = u.match(/(2160|1440|1080|720|480|360|240)p/i) || u.match(/\/(2160|1440|1080|720|480|360|240)\//);
  return m ? Number(m[1]) : 0;
}

// Cache parsed quality streams so loadResource need not refetch the detail page.
function cacheStreams(link, streams) {
  try { Widget.storage.set("missav:streams:" + link, JSON.stringify({ t: Date.now(), streams: streams })); } catch (e) {}
}
function cachedStreams(link) {
  try {
    const raw = Widget.storage.get("missav:streams:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 3600000) return o.streams;
  } catch (e) {}
  return null;
}

// Playback resources: one entry per quality, Rex groups/filters by description (720P/480P/360P).
async function loadResource(params) {
  const link = (params && params.link) || "";
  if (!/^https?:\/\/missav\.mrst\.one\//i.test(link)) return [];
  let streams = cachedStreams(link);
  if (!streams) {
    streams = extractStreams(await fetchHtml(link));
    if (streams.length) cacheStreams(link, streams);
  }
  const qualities = streams.filter(function (u) { return qualityNum(u) > 0; })
    .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
  const list = qualities.length ? qualities : streams;
  return list.map(function (u) {
    const q = qualityNum(u);
    return { name: "MissAV", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] } };
  });
}

async function loadDetail(link) {
  const html = await fetchHtml(link);
  const $ = Widget.html.load(html);
  const slug = (link.match(/\/cn\/([a-z0-9-]+)/i) || [])[1] || link;
  const title = ($("h1").first().text() || $("meta[property='og:title']").attr("content") || slug).trim();
  const cover = $("meta[property='og:image']").attr("content") || "";
  const desc = $("meta[property='og:description']").attr("content") || "";
  const streams = extractStreams(html);
  if (!streams.length) throw new Error("未找到播放源（可能需要登录或站点结构已变化）");
  cacheStreams(link, streams);
  // Single episode only; quality variants are playback resources via loadResource.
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
