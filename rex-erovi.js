// Rex module: erovi (erovi.jp) - JAV catalog / sample site
// Verified 2026-12-28: site only carries DMM/FANZA free sample video +
// purchase links, NO full-length stream. Module is a catalog entry:
// list/detail carry the 番号 so Rex aggregates full sources cross-site
// (MissAV/JavRate/123AV). Preview mp4 is never returned as 正片.
// Direct fetch from non-JP IP returns 403 Access Denied; needs JP route.
var WidgetMetadata = {
  id: "com.mia.erovi",
  title: "erovi",
  version: "1.0.6",
  detailCacheDuration: 60,
  requiredVersion: "0.0.7",
  contentType: "video",
  description: "erovi 目录、搜索与详情（正片跨站聚合）",
  author: "Mia",
  site: "https://erovi.jp",
  modules: [
    { id: "kawakita-saika-b3", title: "河北彩花", functionName: "load_kawakita_saika", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "new-b3", title: "新着配信", functionName: "load_new", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "kyonyu-b3", title: "巨乳", functionName: "load_kyonyu", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "jukujo-b3", title: "熟女", functionName: "load_jukujo", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hitozuma-b3", title: "人妻・主婦", functionName: "load_hitozuma", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "nakadashi-b3", title: "中出し", functionName: "load_nakadashi", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "vr-b3", title: "VR専用", functionName: "load_vr", type: "video", cacheDuration: 300, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "loadResource", title: "播放资源", functionName: "loadResource", type: "stream", cacheDuration: 60, params: [] }
  ],
  search: { id: "search-b3", title: "搜索", functionName: "search", cacheDuration: 300,
    params: [{ name: "page", title: "页码", type: "page" }] }
};

var BASE = "https://erovi.jp";
var HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept-Language": "ja-JP,ja;q=0.9"
};
function cleanText(s) {
  return String(s || "").replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim();
}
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

// List budgets live in fetchListPages (12s entry deadline);
// detail keeps the 10s fetchHtml default.
async function fetchHtml(url, timeoutMs) {
  const r = await withTimeout(Widget.http.get(url, { headers: HEADERS }),
    timeoutMs || 10000);
  const text = typeof r.data === "string" ? r.data : String(r.data || "");
  if (/Access Denied \/ Forbidden|erovi - 403 Forbidden/i.test(text))
    throw new Error("erovi 地区/IP拦截（403），需日本线路");
  if (text.length < 500) throw new Error("erovi 页面获取失败");
  return text;
}
// cid snos00535 / h_1615beaf00233 -> SNOS-535 / BEAF-233
function codeFromCid(cid) {
  const m = String(cid || "").toLowerCase().replace(/^h_\d+/, "").replace(/^\d+/, "")
    .match(/^([a-z]{2,10})0*(\d{2,6})[a-z]?$/);
  return m ? (m[1] + "-" + m[2]).toUpperCase() : "";
}
function coverOf(cid, raw) {
  let c = String(raw || "");
  c = c.replace(/^https?:\/\/i\d\.wp\.com\//, "https://");
  if (!c || /now_printing|placeholder/i.test(c))
    c = "https://pics.dmm.co.jp/digital/video/" + cid + "/" + cid + "pl.jpg";
  return c.replace(/ps\.jpg($|\?)/, "pl.jpg$1");
}
function parseList(html) {
  const items = [], seen = {};
  const re = /<a[^>]+href="[^"]*\/item\/ddv-([a-z0-9_]+)\.html"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const cid = m[1].toLowerCase(), inner = m[2];
    if (seen[cid]) continue;
    const imgM = inner.match(/<img[^>]+(?:data-original|data-src|src)="([^"]+)"/i);
    const altM = inner.match(/<img[^>]+alt="([^"]*)"/i);
    const relM = inner.match(/class="relitem"[^>]*>([\s\S]*?)<\/div>/i);
    let title = cleanText(relM ? relM[1] : (altM ? altM[1] : inner));
    title = title.replace(new RegExp("^" + cid + "\\s*", "i"), "")
      .replace(/^\[[A-Z0-9-]+\]\s*/, "").replace(/\s*のパッケージ$/, "")
      .replace(/\s*@動画$/, "").trim();
    if (!title && !imgM) continue;
    seen[cid] = 1;
    const code = codeFromCid(cid);
    const cover = coverOf(cid, imgM ? imgM[1] : "");
    items.push({ id: cid, type: "url", link: BASE + "/item/ddv-" + cid + ".html",
      title: (code ? code + " " : "") + (title || cid),
      posterPath: cover, coverUrl: cover, mediaType: "movie",
      customHeaders: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] },
      headers: { Referer: BASE + "/", "User-Agent": HEADERS["User-Agent"] } });
  }
  return items;
}
// ~50 items per Rex page (2026-12-29): the site page size is not fixed
// in code, so site page 1 is probed to size a fixed stride
// (ceil(50/perPage), capped at 5 site pages; a single page already
// >=50 keeps stride 1 and is never truncated). Rex page N merges site
// pages (N-1)*stride+1 .. N*stride, deduped by id/link, so paging
// never overlaps.
var lastListStride = 0;
async function fetchListPages(urlForPage, page, label) {
  page = Math.max(1, Math.floor(Number(page)) || 1);
  // Entry deadline 12s total (2026-12-29 night): ea67's 25s probe/
  // first page + serial 10s extras (35-65s with candidates) likely
  // exceeded Rex's unpublished function limit. Page 1: first page
  // alone first (full remaining budget), extras parallel wait only the
  // remaining budget (cap 6s) and degrade to fewer items; a fast
  // node still merges ~50. Page >1: stride probe capped at 3s,
  // failure reuses the cached stride (fallback 2) instead of
  // erroring; batch first page gets the remaining budget.
  const deadline = Date.now() + 12000;
  const remainMs = function () { return Math.max(0, deadline - Date.now()); };
  let firstItems = null, stride = 0, startItems = null;
  if (page <= 1) {
    try { firstItems = parseList(await fetchHtml(urlForPage(1), 12000)); }
    catch (e) {
      throw new Error((label || "列表") + "第一页加载失败：" +
        String(e && e.message || e));
    }
    if (!firstItems.length) throw new Error((label || "列表") +
      "第一页没有解析到影片：" + urlForPage(1));
    stride = firstItems.length >= 50 ? 1 :
      Math.min(5, Math.ceil(50 / firstItems.length));
    lastListStride = stride;
    startItems = firstItems;
  } else {
    try {
      const probe = parseList(await fetchHtml(urlForPage(1), 3000));
      if (!probe.length) return [];
      stride = probe.length >= 50 ? 1 :
        Math.min(5, Math.ceil(50 / probe.length));
      lastListStride = stride;
    } catch (e) { stride = lastListStride || 2; }
  }
  const start = (page - 1) * stride + 1;
  if (!startItems) {
    try {
      startItems = parseList(await fetchHtml(urlForPage(start), Math.max(1000, remainMs())));
    } catch (e) {
      throw new Error((label || "列表") + "第" + start + "页加载失败：" +
        String(e && e.message || e));
    }
    if (!startItems.length) return [];
  }
  const extraPages = [];
  for (let i = 1; i < stride; i++) extraPages.push(start + i);
  const extraMs = Math.min(6000, remainMs());
  const extraResults = await Promise.all(extraPages.map(async function (pg) {
    if (extraMs < 300) return [];
    const items = await withTimeout((async function () {
      return parseList(await fetchHtml(urlForPage(pg), extraMs));
    })(), extraMs, []);
    return items || [];
  }));
  const seen = {}, items = [];
  [startItems].concat(extraResults).forEach(function (list) {
    (list || []).forEach(function (it) {
      const key = it.id || it.link;
      if (!key || seen[key]) return;
      seen[key] = 1; items.push(it);
    });
  });
  if (!items.length && page <= 1) throw new Error((label || "列表") +
    "第一页没有解析到影片：" + urlForPage(1));
  return items;
}
// urlForPage(pg) builds the site URL for site page pg (for load_new
// that is a date, not a page number; stride = days merged per Rex page).
async function loadListUrl(urlForPage, page) {
  return fetchListPages(urlForPage, page, "erovi 列表");
}
function listPage(path, page) {
  // /list/dv_actress-1044864_n1.html style pagination
  return BASE + path.replace(/_n\d+\.html$/, "_n" + page + ".html");
}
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
  const v = raw.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/list\/dv_[a-z]+-[^/]+\.html$/i.test(v))
    return loadListUrl(function (pg) { return listPage(v, pg); }, page);
  throw new Error("无法识别的分类/女优标识: " + raw);
}
async function entry(params, path) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params && params.page) || 1;
  return loadListUrl(function (pg) { return listPage(path, pg); }, page);
}
async function load_kawakita_saika(params) {
  return entry(params, "/list/dv_actress-1044864_n1.html");
}
async function load_new(params) {
  if (hasFilterParams(params)) return loadFilterList(params);
  const page = Number(params && params.page) || 1;
  // 按配信日翻页：第1页=今日(JST)，之后逐日往前；~50条/页时一个
  // Rex 页合并 stride 天（stride 由今日条数定），翻页不重叠。
  return loadListUrl(function (pg) {
    const d = new Date(Date.now() + 9 * 3600 * 1000 - (pg - 1) * 86400 * 1000);
    const ymd = d.getUTCFullYear() +
      ("0" + (d.getUTCMonth() + 1)).slice(-2) + ("0" + d.getUTCDate()).slice(-2);
    return BASE + "/list/dv_saledate-" + ymd + "_n1.html";
  }, page);
}
function searchEntry(kw) {
  return async function (params) {
    if (hasFilterParams(params)) return loadFilterList(params);
    const page = Number(params && params.page) || 1;
    return loadListUrl(function (pg) {
      return BASE + "/list/dv_search-" + encodeURIComponent(kw) +
        (pg > 1 ? "_n" + pg : "") + ".html";
    }, page);
  };
}
var load_kyonyu = searchEntry("巨乳");
var load_jukujo = searchEntry("熟女");
var load_hitozuma = searchEntry("人妻・主婦");
var load_nakadashi = searchEntry("中出し");
var load_vr = searchEntry("VR専用");
async function search(params) {
  const kw = cleanText(params && (params.keyword || params.query || params.title));
  if (!kw) throw new Error("请输入关键词");
  const page = Number(params && params.page) || 1;
  // 番号搜索去掉连字符更准：SNOS-535 -> snos00535 形式站内也能搜原样，先原样
  return loadListUrl(function (pg) {
    return BASE + "/list/dv_search-" + encodeURIComponent(kw) +
      (pg > 1 ? "_n" + pg : "") + ".html";
  }, page);
}
function sanitizeBrief(s) {
  return String(s || "")
    .replace(/\b(8K|4K|UHD|2160P|1440P|1080P|720P|480P|360P|240P)\b/gi, "")
    .replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
function specRow(html, label) {
  const re = new RegExp(label + "：</td>\\s*<td[^>]*>([\\s\\S]*?)</td>", "i");
  const m = html.match(re);
  return m ? m[1] : "";
}
function linksIn(fragment) {
  const out = [], seen = {};
  const re = /<a[^>]+href="([^"]*\/list\/(dv_[a-z]+-[^"/]+)\.html)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(fragment || ""))) {
    const name = cleanText(m[3]);
    if (!name || name === "--" || seen[m[2]]) continue;
    seen[m[2]] = 1;
    out.push({ id: "/list/" + m[2].replace(/_n\d+$/, "") + "_n1.html", title: name });
  }
  return out;
}
async function loadDetail(link) {
  link = String(link || "").trim();
  if (/^https?:\/\//i.test(link) && !/^https?:\/\/(www\.)?erovi\.jp\//i.test(link))
    throw new Error("不是 erovi 详情链接");
  const pathOnly = link.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0];
  if (/^\/list\/dv_[a-z]+-[^/]+\.html$/i.test(pathOnly)) {
    const children = await loadFilterList({ genreId: pathOnly, page: 1 });
    return { id: pathOnly, type: "url", link: BASE + pathOnly, title: "erovi 列表",
      mediaType: "movie", description: "erovi 影片列表",
      posterPath: children[0].posterPath, coverUrl: children[0].coverUrl,
      episodeItems: children.map(function (c, i) {
        return Object.assign({}, c, { season: 1, episode: i + 1 });
      }),
      childItems: children, relatedItems: children };
  }
  const cidM = pathOnly.match(/\/item\/ddv-([a-z0-9_]+)\.html/i) ||
    link.match(/^([a-z0-9_]+)$/i);
  if (!cidM) throw new Error("无法识别的 erovi 详情链接");
  const cid = cidM[1].toLowerCase();
  const url = BASE + "/item/ddv-" + cid + ".html";
  const html = await fetchHtml(url);
  const code = codeFromCid(cid);
  const ogT = html.match(/og:title" content="([^"]+)"/i);
  let title = cleanText(ogT ? ogT[1] : cid)
    .replace(new RegExp("^" + cid + "\\s*", "i"), "").replace(/\s*動画$/, "").trim();
  const ogI = html.match(/og:image" content="([^"]+)"/i);
  const cover = coverOf(cid, ogI ? ogI[1] : "");
  const date = cleanText(specRow(html, "配信日"));
  const duration = cleanText(specRow(html, "収録時間"));
  const actresses = linksIn(specRow(html, "女優"));
  const directors = linksIn(specRow(html, "監督"));
  const series = linksIn(specRow(html, "シリーズ"));
  const makers = linksIn(specRow(html, "メーカー"));
  const labels = linksIn(specRow(html, "レーベル"));
  const genres = linksIn(specRow(html, "ジャンル"));
  const capM = html.match(/class="captext"[^>]*>\s*<p>([\s\S]*?)<\/p>/i);
  let synopsis = capM ? cleanText(capM[1].replace(/<br\s*\/?>/gi, "\n")) : "";
  synopsis = synopsis.replace(new RegExp("^" + cid + "\\s*(\\[[^\\]]+\\])?\\s*"), "")
    .replace(/^.*?@動画\s*/, "").trim();
  const lines = [];
  if (code) lines.push("番号：" + code + "（有码版）");
  if (actresses.length) lines.push("女优：" + actresses.map(function (x) { return x.title; }).join("、"));
  if (directors.length) lines.push("导演：" + directors.map(function (x) { return x.title; }).join("、"));
  if (makers.length) lines.push("厂商：" + makers.map(function (x) { return x.title; }).join("、"));
  if (labels.length) lines.push("レーベル：" + labels.map(function (x) { return x.title; }).join("、"));
  if (series.length) lines.push("シリーズ：" + series.map(function (x) { return x.title; }).join("、"));
  if (date) lines.push("配信日：" + date);
  if (duration) lines.push("时长：" + duration);
  if (genres.length) lines.push("ジャンル：" + genres.map(function (x) { return x.title; }).join("、"));
  lines.push("注：erovi 只有免费样片，正片由 Rex 跨站聚合（按番号）");
  const brief = sanitizeBrief("erovi" + (code ? " · " + code + " 有码版" : "") +
    "\n" + lines.join("\n") + (synopsis ? "\n" + synopsis : ""));
  // 剧照：サンプル画像 cid-1.jpg ... cid-N.jpg
  const backdrops = [], seenB = {};
  const bRe = new RegExp("https?://[^\"' ]*/" + cid + "/(" + cid + "-\\d+\\.jpg)", "gi");
  let bm;
  while ((bm = bRe.exec(html)) && backdrops.length < 20) {
    const u = "https://pics.dmm.co.jp/digital/video/" + cid + "/" + bm[1];
    if (!seenB[u]) { seenB[u] = 1; backdrops.push(u); }
  }
  const detail = { id: cid, type: "url", link: url,
    title: (code ? code + " " : "") + title,
    posterPath: cover, coverUrl: cover,
    backdropPaths: backdrops.length ? backdrops : [cover],
    description: brief, mediaType: "movie", playerType: "app",
    episodeItems: [{ id: cid + "-1", type: "url", link: url, title: "正片",
      season: 1, episode: 1, playerType: "app", description: brief,
      posterPath: cover, coverUrl: cover }],
    customHeaders: { Referer: url, "User-Agent": HEADERS["User-Agent"] } };
  if (actresses.length)
    detail.peoples = actresses.map(function (a) {
      return { id: a.id, title: a.title, role: "女优" };
    });
  // 前三标签：有码（DMM 正规版，无无码/中字标识）+ ジャンル原序
  const genreItems = [{ id: "/list/dv_search-" + encodeURIComponent("単体作品") + ".html", title: "有码" }]
    .concat(genres, makers, labels, series, directors);
  const seenG = {};
  detail.genreItems = genreItems.filter(function (g) {
    if (seenG[g.id + g.title]) return false;
    seenG[g.id + g.title] = 1; return true;
  });
  detail.genreTitle = detail.genreItems.map(function (g) { return g.title; }).join(" · ");
  const dm = date.match(/(\d{4})\/(\d{2})\/(\d{2})/);
  if (dm) detail.releaseDate = dm[1] + "-" + dm[2] + "-" + dm[3];
  const related = parseList(html).filter(function (x) { return x.id !== cid; }).slice(0, 24);
  if (related.length) detail.relatedItems = related;
  return detail;
}
async function loadResource(params) {
  // erovi 无正片源（只有样片），永不返回预告；正片靠其他模块跨站聚合
  return [];
}

// Rex JS env may not provide setTimeout (flash-then-fail 2026-12-30):
// never throw; without a timer the race simply never times out and
// Widget.http's native timeout bounds the request.
function rexSetTimeout(cb, ms) {
  if (typeof setTimeout === "function") return setTimeout(cb, ms);
  return 0;
}
