// Rex module: 91Porn (91porn.com) - public pages only
// Note: detail pages need the c token from list links; newest videos are login-only for guests.
var WidgetMetadata = {
  id: "com.mia.91porn",
  title: "91Porn",
  version: "1.0.10",
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "91Porn 公开页面列表、搜索与播放（新片游客限看）",
  author: "Mia",
  site: "https://91porn.com",
  modules: [
    { id: "kawakita-saika", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", params: [{ name: "page", title: "页码", type: "page" }] },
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

// Card links are view_video.php, except the hd category which uses
// view_video_hd.php; match the common prefix or hd parses as empty.
function parseList(html) {
  const $ = Widget.html.load(html);
  const items = [];
  const seen = {};
  $("article.vitem").each(function () {
    const card = $(this);
    const a = card.find("a[href*='view_video']").first();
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
  if (items.length) return items;
  // Search results (search_result.php) use div.well cards, not article.vitem.
  $("div.well.well-sm").each(function () {
    const card = $(this);
    const a = card.find("a[href*='view_video']").first();
    const href = (a.attr("href") || "").replace(/&amp;/g, "&");
    const m = href.match(/viewkey=([A-Za-z0-9]+)/);
    if (!m || seen[m[1]]) return;
    seen[m[1]] = 1;
    const link = /^https?:\/\//i.test(href) ? href : BASE + "/" + href.replace(/^\//, "");
    const cover = card.find("img").first().attr("src") || "";
    const title = card.find(".video-title").first().text().replace(/\s+/g, " ").trim() || m[1];
    const durText = card.find("span.duration").first().text().trim();
    items.push({
      id: m[1], type: "url", link: link,
      title: title, posterPath: cover, coverUrl: cover,
      durationText: durText || undefined, mediaType: "movie"
    });
  });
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
  const v = f.value.replace(/^https?:\/\/[^/]+/i, "");
  const sm = v.match(/^\/(?:search_result\.php|searches\.html|search|video\/search)?\?(?:[^#]*&)?(?:search_id|q|search|keyword)=([^&#]+)/i);
  if (sm) {
    return BASE + "/search_result.php?search_type=search_videos&search_id=" +
      encodeURIComponent(safeDecode(sm[1].replace(/\+/g, " "))) + "&page=" + page;
  }
  if (f.kind === "genre" && /^(?:无码|無碼|有码|有碼|中文字幕|uncensored|censored|chinese subtitle)$/i.test(v)) {
    return BASE + "/search_result.php?search_type=search_videos&search_id=" +
      encodeURIComponent(v) + "&page=" + page;
  }
  let m = v.match(/uvideos\.php\?UID=(\d+)/i) || v.match(/^(?:people|user|author)[:\/](\d+)$/i) ||
    (f.kind === "people" ? v.match(/^(\d+)$/) : null);
  if (f.kind === "people" && m) {
    return BASE + "/uvideos.php?UID=" + m[1] + (page > 1 ? "&page=" + page : "");
  }
  throw new Error("91Porn 不支持该分类/作者导航：" + f.value);
}

async function loadCatalog(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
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


// 河北彩花入口: fixed search keyword; genre/people taps still take
// precedence because search() checks filter params first.
async function load_kawakita_saika(params) {
  return search(Object.assign({}, params, { keyword: "河北彩花" }));
}

async function search(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const kw = String((params && (params.keyword || params.query)) || "").trim();
  if (!kw) return [];
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  // Real search endpoint (site form action); /v.php?search_query= is ignored
  // and returns a generic list. Keyword param is search_id, not search_query.
  const url = BASE + "/search_result.php?search_type=search_videos&search_id=" +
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

// Signed mp4 URLs expire, so keep the cache short. Cache key v2:
// entries now carry briefName (full synopsis for the resource name,
// like MissAV/JavRate); v1 entries had no brief, so own / cached / CDN
// answers showed a bare "91Porn".
function cacheStreams(link, streams, briefName) {
  try { Widget.storage.set("91porn:streams:v2:" + link, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {}
}
// Rex may pass the detail videoUrl (CDN playlist) as loadResource link
// instead of the detail URL; cache under stream URLs too so only this
// module (which cached them) answers for its own playlist.
function cacheStreamUrls(streams, briefName) {
  (streams||[]).forEach(function (x) { var u = typeof x === "string" ? x : (x && x.url); if (u) { try { Widget.storage.set("91porn:streams:v2:" + u, JSON.stringify({ t: Date.now(), streams: streams, briefName: briefName || "" })); } catch (e) {} } });
}
function cachedEntry(link) {
  try {
    const raw = Widget.storage.get("91porn:streams:v2:" + link);
    if (!raw) return null;
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (o && o.streams && o.streams.length && Date.now() - o.t < 1800000) return o;
  } catch (e) {}
  return null;
}
function cachedStreams(link) { const o = cachedEntry(link); return o ? o.streams : null; }

// Full synopsis for resource name (description must stay the quality
// group key). Shared by own/cached/CDN branches (MissAV/JavRate
// alignment). Rex also parses quality tokens out of the resource NAME:
// a "4K"/"1080P" word in the title/description would make every tier
// classify as that quality, swallowing the other groups in the player
// filter. Strip quality tokens so description is the only key.
// Conservative: not a 番号 site (viewkey + signed/login limits), so no
// cross-site answering and no version label; reuse only fields
// detailExtra already parses (no tags are parsed on this site).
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
function briefFromHtml(html, pre) {
  try {
    const $d = pre ? null : Widget.html.load(html);
    const title = cleanText(pre ? pre.title :
      ($d("h4.login_register_header").first().text() || $d("title").first().text() || ""));
    const extra = pre ? pre.extra : detailExtra(html, $d, "");
    const lines = [];
    if (title) lines.push("标题：" + title);
    const author = extra.peoples.filter(function (p) { return p.role === "上传者"; })[0];
    if (author && author.title && author.title !== "作者") lines.push("作者：" + author.title);
    if (extra.releaseDate) lines.push("发布日期：" + extra.releaseDate);
    const dur = extra.durationText || (extra.duration ? secToDurText(extra.duration) : "");
    if (dur) lines.push("时长：" + dur);
    // 观看/收藏/留言/好评率 already formatted in extra.lines.
    extra.lines.forEach(function (l) {
      if (/^(观看|收藏|留言|好评率)：/.test(l)) lines.push(l);
    });
    const desc = cleanText((extra.desc || "").replace(/https?:\/\/\S+/g, ""));
    if (desc) lines.push("简介：" + desc);
    return sanitizeBrief("91Porn" + (lines.length ? "\n" + lines.join("\n") : ""));
  } catch (e) { return "91Porn"; }
}

async function loadResource(params) {
  const link = String((params && params.link) || "");
  const isDetail = /^https?:\/\/91porn\.com\//i.test(link);
  const entry = cachedEntry(link);
  // Own detail / own cached CDN only; no cross-site answering
  // (not a 番号 site, conservative -- unlike Jable).
  if (!isDetail && !entry) return [];
  let streams = entry ? entry.streams : null;
  let briefName = sanitizeBrief(entry ? (entry.briefName || "") : "");
  if (isDetail && (!streams || !briefName)) {
    try {
      const html = await fetchHtml(link, BASE + "/v.php");
      if (!streams) streams = extractStreams(html);
      if (!briefName) briefName = briefFromHtml(html);
      if (streams && streams.length) {
        cacheStreams(link, streams, briefName);
        cacheStreamUrls(streams, briefName);
      }
    } catch (e) { if (!streams) throw e; }
  }
  if (!streams) streams = [];
  return streams.map(function (u) {
    const q = qualityNum(u);
    return { name: briefName || "91Porn", url: u,
      description: q ? q + "P" : "自动画质",
      customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }, playerType: "app" };
  });
}

// --- detail enrichment helpers (extra parsing is best-effort: failures degrade
// to the plain detail instead of breaking playback) ---
function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function durTextToSec(t) {
  const m = String(t || "").match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
  return m ? (Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3])) : 0;
}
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
function fmtCount(n) {
  n = Number(n);
  return isFinite(n) && n > 0 ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "";
}

// Related ("hot videos") cards on the detail page use div.well markup, unlike
// list pages (article.vitem), so parseList finds nothing there; mirror its
// item shape here, keeping the full href with its c token.
function parseRelated(html, selfId) {
  let items = [];
  try { items = parseList(html); } catch (e) {}
  if (!items.length) {
    const $ = Widget.html.load(html);
    const seen = {};
    $("div.well.well-sm").each(function () {
      const card = $(this);
      const a = card.find("a[href*='view_video']").first();
      const href = (a.attr("href") || "").replace(/&amp;/g, "&");
      const m = href.match(/viewkey=([A-Za-z0-9]+)/);
      if (!m || seen[m[1]]) return;
      seen[m[1]] = 1;
      const link = /^https?:\/\//i.test(href) ? href : BASE + "/" + href.replace(/^\//, "");
      const cover = card.find("img").first().attr("src") || "";
      const title = cleanText(card.find(".video-title").first().text()) || m[1];
      const durText = card.find("span.duration").first().text().trim();
      items.push({
        id: m[1], type: "url", link: link,
        title: title, posterPath: cover, coverUrl: cover,
        durationText: durText || undefined, mediaType: "movie"
      });
    });
  }
  return items.filter(function (x) { return x.id !== selfId; }).slice(0, 24);
}

// Front genre tags (无码/有码/中文字幕) derived from title/description/tag
// text, prepended to genreItems in that order. 无码/有码 are mutually
// exclusive with 无码 winning ("uncensored" is checked first since it
// contains "censored"); existing items for the same concept are dropped to
// avoid duplicates. Ids are site search paths, so clicking one opens a
// search list through loadFilterList/resolveFilterUrl.
function frontGenreItems(text, existing) {
  const t = String(text || "");
  const uncensored = /无码|無碼|uncensored/i.test(t);
  const censored = !uncensored && /有码|有碼|censored/i.test(t);
  const subtitle = /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(t);
  const front = [];
  if (uncensored) front.push({ id: "/search_result.php?search_type=search_videos&search_id=" + encodeURIComponent("无码"), title: "无码" });
  else if (censored) front.push({ id: "/search_result.php?search_type=search_videos&search_id=" + encodeURIComponent("有码"), title: "有码" });
  if (subtitle) front.push({ id: "/search_result.php?search_type=search_videos&search_id=" + encodeURIComponent("中文字幕"), title: "中文字幕" });
  if (!front.length) return existing || [];
  const rest = (existing || []).filter(function (g) {
    const name = String((g && g.title) || "");
    if ((uncensored || censored) && /无码|無碼|有码|有碼|uncensored|censored/i.test(name)) return false;
    if (subtitle && /中文字幕|中文|字幕|chinese[\s_-]*subtitle|subtitle[\s_-]*chinese|zh[-_]hant/i.test(name)) return false;
    return true;
  });
  return front.concat(rest).slice(0, 24);
}

function detailExtra(html, $, viewkey) {
  const extra = { peoples: [], genreItems: [], relatedItems: [], lines: [] };
  try {
    // 添加时间/Added date; the author name next to it is obfuscated with decoy
    // spans (anti-scraping), so peoples is intentionally left unset.
    const dateM = html.match(/(?:添加时间|Added)\s*:\s*<\/span>\s*<span[^>]*>(\d{4}-\d{2}-\d{2})/) ||
      cleanText($("#videodetails-content").text()).match(/(\d{4}-\d{2}-\d{2})/);
    if (dateM) extra.releaseDate = dateM[1];
    // 时长/Runtime, 热度/Views, 留言/Comments, 收藏/Favorites, 积分/Point spans.
    const spans = [];
    $("#useraction .video-info-span").each(function () { spans.push(cleanText($(this).text())); });
    if (spans[0]) { extra.durationText = spans[0]; extra.duration = durTextToSec(spans[0]); }
    const like = Number(cleanText($("#useraction .like .counter").first().text())) || 0;
    const dislike = Number(cleanText($("#useraction .dislike .counter").first().text())) || 0;
    if (like + dislike > 0) {
      extra.ratingPercent = Math.round(like / (like + dislike) * 100);
      extra.rating = Math.round(extra.ratingPercent) / 10;
    }
    if (extra.releaseDate) extra.lines.push("发布日期：" + extra.releaseDate);
    if (spans[1]) extra.lines.push("观看：" + spans[1]);
    if (spans[3]) extra.lines.push("收藏：" + spans[3]);
    if (spans[2]) extra.lines.push("留言：" + spans[2]);
    if (extra.ratingPercent) extra.lines.push("好评率：" + extra.ratingPercent + "%");
    const ua = $("a[href*='uvideos.php']").first();
    const um = (ua.attr("href") || "").match(/UID=(\d+)/i);
    if (um) extra.peoples.push({ id: "/uvideos.php?UID=" + um[1],
      title: cleanText(ua.text()) || "作者", role: "上传者" });
    extra.desc = cleanText($("#v_desc").first().text());
    extra.relatedItems = parseRelated(html, viewkey);
  } catch (e) {}
  return extra;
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
  if (!streams.length) {
    // view_video_hd.php pages omit the 仅限登录 marker even when guest-
    // blocked; the plain view_video.php variant of the same link has it.
    if (link.indexOf("view_video_hd.php") >= 0) {
      try {
        const alt = await fetchHtml(link.replace("view_video_hd.php", "view_video.php"), BASE + "/v.php");
        if (alt.indexOf("仅限登录") >= 0) {
          throw new Error("该视频仅限登录用户观看，游客只能看 14 天前的视频");
        }
      } catch (e) {
        if (String(e && e.message).indexOf("仅限登录") >= 0) throw e;
      }
    }
    throw new Error("未找到播放源（可能需要登录或站点结构已变化）");
  }
  const extra = detailExtra(html, $, viewkey);
  // Cache with the full brief so loadResource own/cached/CDN answers
  // carry the synopsis in the resource name, not a bare "91Porn".
  const briefName = briefFromHtml(html, { extra: extra, title: title === viewkey ? "" : title });
  cacheStreams(link, streams, briefName); cacheStreamUrls(streams, briefName);
  const description = [extra.lines.join("\n"), extra.desc].filter(Boolean).join("\n\n");
  const detail = {
    id: viewkey, type: "url", link: link, title: title,
    posterPath: cover, coverUrl: cover, backdropPaths: cover ? [cover] : [],
    description: description, mediaType: "movie",
    videoUrl: streams[0], playerType: "app",
    customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] },
    episodeItems: (function () {
      var seen = {}, tiers = streams.filter(function (u) { var q = qualityNum(u); if (!q || seen[q]) return false; seen[q] = 1; return true; })
        .sort(function (x, y) { return qualityNum(y) - qualityNum(x); });
      return (tiers.length ? tiers : [streams[0]]).map(function (u, i) {
        var q = qualityNum(u);
        return {
          id: viewkey + "-1" + (q ? "-" + q : ""), type: "url", link: link,
          title: q ? "正片 " + q + "P" : "正片",
          season: i + 1, episode: 1, videoUrl: u, playerType: "app",
          posterPath: cover, coverUrl: cover,
          customHeaders: { Referer: link, "User-Agent": HEADERS["User-Agent"] }
        };
      });
    })()
  };
  const genreItems = frontGenreItems(title + " " + (extra.desc || ""), extra.genreItems);
  if (genreItems.length) {
    detail.genreItems = genreItems;
    detail.genreTitle = genreItems.map(function (g) { return g.title; }).join(" · ");
  }
  if (extra.peoples.length) detail.peoples = extra.peoples;
  if (extra.relatedItems.length) detail.relatedItems = extra.relatedItems;
  if (extra.releaseDate) detail.releaseDate = extra.releaseDate;
  if (extra.rating) detail.rating = extra.rating;
  if (extra.duration) detail.duration = extra.duration;
  if (extra.durationText) detail.durationText = extra.durationText;
  return detail;
}
