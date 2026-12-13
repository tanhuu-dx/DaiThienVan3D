// Đài Thiên Văn 3D — service worker tự viết, không thư viện (3.14).
// MẪU: scripts/pwa-plugin.mjs điền VERSION, CORE, EXTRA (ba dòng const bên dưới) rồi ghi ra dist/sw.js khi `npm run build`.
// Đừng sửa dist/sw.js — sửa tệp này.
//
// Cách lưu:
//  • Lõi (mã JS/CSS, trang, biểu tượng, ảnh ≤ 600 KB): lưu ngay khi cài → mở được khi mất mạng.
//  • Dữ liệu lớn (ảnh nét cao, ảnh kính viễn vọng, Gaia, ô bản đồ): lưu lần đầu người dùng mở tới;
//    hoặc lưu hết một lần bằng nút "Lưu dữ liệu lớn" (tin nhắn 'cacheExtra').
//  • Trang (điều hướng): mạng trước (4 giây), mất mạng thì dùng bản đã lưu.
//  • manifest.json của photos/, gaia/, nebulae/: mạng trước, mất mạng dùng bản lưu.
//  • Font Google: lưu khi dùng lần đầu.
//  • Đổi phiên bản: bộ nhớ lõi cũ bị xóa khi bản mới kích hoạt (dữ liệu lớn giữ lại vì tên tệp không đổi).

const VERSION = "86502f0ccebe";
const CORE = ["./","assets/AppInstall-DGhE9Xpj.js","assets/BodyModels-B4a6aGDP.js","assets/CSS2DRenderer-BUfqY7Wx.js","assets/EarthHistory-ry51AQZg.js","assets/EarthHistoryUI-o1JRkzKv.js","assets/Exo3DPanel-B0SFKnt2.js","assets/ExoPanel-DhzGlI3L.js","assets/GaiaBHCloseup-C19A2Gqx.js","assets/Genesis-DUSZa8E6.js","assets/GenesisUI-D-loGlZJ.js","assets/GravityLab-CUy8JgBt.js","assets/GravityPanel-BGZ-kDAJ.js","assets/Habitability-DngiuH6c.js","assets/HypoPanel-DvLDLOot.js","assets/HypothesisLab-C9IRcCT8.js","assets/LabShaders-D-Is3pW4.js","assets/Landing-BnpV1CSB.js","assets/NebulaLayer-Cj21-2Ke.js","assets/NebulaPanel-UWZM4nGS.js","assets/PhenomenaPanel-BP8IV55I.js","assets/Postcard-sZqCUd06.js","assets/SkyDome-uxUsNBnj.js","assets/SolarZenith-DEC5HAA4.js","assets/StarLab-BPIzWSa1.js","assets/StarPanel-D-Q0dzsa.js","assets/StarSurface-BsmJ1W0N.js","assets/WeatherLayer-DM-AF0XN.js","assets/WeatherUI-CwuxfAEA.js","assets/ZenithPanel-D-dGSSTG.js","assets/astro-tzMwDune.js","assets/atmosphere-Bze8kElS.js","assets/bodies-ALuQo7mh.js","assets/common-pmbaa34g.js","assets/countries-BRoqerX0.js","assets/earthHistory-D1EgpEEL.js","assets/exoBundle-DZ72x9dS.js","assets/features-B9K-vQ8H.js","assets/genesis-1vGUBDX0.js","assets/hooks-Cebq7ure.js","assets/index-CuJNjRw6.css","assets/index-DSgk-Dj6.js","assets/labSheet-DhW-AXiH.js","assets/names-lAyoI1wP.js","assets/nebulae-C2gaUdKm.js","assets/preload-helper-CRzLMJPS.js","assets/questions-Ca8Gq3EL.js","assets/starColor-eDgiIg8p.js","assets/starTimeline-CwRqJuek.js","assets/stars-BdA6GiCd.js","assets/three.core-BUPaVTbj.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","textures/badge_ask-bronze.webp","textures/badge_ask-gold.webp","textures/badge_ask-silver.webp","textures/badge_body-bronze.webp","textures/badge_body-gold.webp","textures/badge_body-silver.webp","textures/badge_forge-bronze.webp","textures/badge_forge-gold.webp","textures/badge_forge-silver.webp","textures/badge_geo-bronze.webp","textures/badge_geo-gold.webp","textures/badge_geo-silver.webp","textures/badge_guess-bronze.webp","textures/badge_guess-gold.webp","textures/badge_guess-silver.webp","textures/badge_level-bronze.webp","textures/badge_level-gold.webp","textures/badge_level-silver.webp","textures/badge_mode-bronze.webp","textures/badge_mode-gold.webp","textures/badge_mode-silver.webp","textures/badge_quiz-bronze.webp","textures/badge_quiz-gold.webp","textures/badge_quiz-silver.webp","textures/badge_secret-bronze.webp","textures/badge_secret-gold.webp","textures/badge_secret-silver.webp","textures/badge_sp-low.webp","textures/badge_sp-night.webp","textures/badge_sp-vn.webp","textures/badge_sp-zenith.webp","textures/badge_try-bronze.webp","textures/badge_try-gold.webp","textures/badge_try-silver.webp","textures/badge_wx-bronze.webp","textures/badge_wx-gold.webp","textures/badge_wx-silver.webp","textures/borders.bin","textures/countries_id.webp","textures/earth_clouds_2k.webp","textures/earth_day.webp","textures/earth_day_2k.webp","textures/earth_night.webp","textures/earth_night_2k.webp","textures/earth_normal.webp","textures/earth_specular.webp","textures/flare0.webp","textures/flare3.webp","textures/jupitermap.webp","textures/marsmap1k.webp","textures/mercurymap.webp","textures/moon.webp","textures/neptunemap.webp","textures/plutomap1k.webp","textures/saturn_ring.webp","textures/saturnmap.webp","textures/sky_nx.webp","textures/sky_ny.webp","textures/sky_nz.webp","textures/sky_px.webp","textures/sky_py.webp","textures/sky_pz.webp","textures/uranusmap.webp","textures/uranusringcolour.webp","textures/venusmap.webp"];
const EXTRA = [["gaia/cepheids.bin",2080],["gaia/cepheids.json",572],["gaia/manifest.json",1028],["gaia/near.bin",2479936],["gaia/near.json",447],["gaia/ob.bin",339232],["gaia/ob.json",446],["gaia/sky_equ.webp",178164],["gaia/sky_gal.webp",164226],["nebulae/carina.webp",215554],["nebulae/carina_nho.webp",30908],["nebulae/crab.webp",483882],["nebulae/crab_nho.webp",67590],["nebulae/helix.webp",264528],["nebulae/helix_nho.webp",34052],["nebulae/horsehead.webp",33212],["nebulae/horsehead_nho.webp",15162],["nebulae/lagoon.webp",123362],["nebulae/lagoon_nho.webp",16830],["nebulae/manifest.json",3937],["nebulae/orion.webp",34610],["nebulae/orion_nho.webp",9832],["nebulae/pleiades.webp",357886],["nebulae/pleiades_nho.webp",36396],["nebulae/rosette.webp",47234],["nebulae/rosette_nho.webp",30304],["nebulae/southern-ring.webp",107032],["nebulae/southern-ring_nho.webp",16904],["nebulae/tarantula.webp",139354],["nebulae/tarantula_nho.webp",41606],["photos/manifest.json",3717],["photos/roman/abell-3128.webp",953908],["photos/roman/abell-3128_nho.webp",31424],["photos/roman/carina.webp",1276948],["photos/roman/carina_nho.webp",50338],["photos/roman/fornax-a.webp",1071124],["photos/roman/fornax-a_nho.webp",22086],["photos/roman/lmc.webp",2212532],["photos/roman/lmc_nho.webp",46144],["photos/roman/milky-way-core.webp",3831976],["photos/roman/milky-way-core_nho.webp",66820],["photos/roman/orion.webp",671144],["photos/roman/orion_nho.webp",29684],["textures/earth_clouds.webp",1008670],["textures/earth_day_8k.webp",3602300],["textures/earth_vn.webp",1598478],["textures/paleodem_atlas.webp",1767742]];
const CORE_CACHE = 'dtv-core-' + VERSION;
const DATA_CACHE = 'dtv-data';
const FONT_CACHE = 'dtv-fonts';
const TILE_MAX = 600; // ô bản đồ địa hình giữ tối đa chừng này, cũ nhất bị bỏ trước
const BASE = new URL('./', self.location).href;
const DATA_DIRS = ['textures/', 'photos/', 'gaia/', 'nebulae/', 'tiles/', 'icons/'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((c) => c.addAll(CORE.map((u) => new Request(BASE + u, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('dtv-core-') && k !== CORE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d === 'skipWaiting' || d.type === 'skipWaiting') self.skipWaiting();
  else if (d.type === 'info') event.source && event.source.postMessage({ type: 'info', version: VERSION, core: CORE.length, extra: EXTRA.length, extraBytes: EXTRA.reduce((a, e) => a + e[1], 0) });
  else if (d.type === 'cacheExtra') event.waitUntil(cacheExtra(event.source));
});

/** Lưu toàn bộ dữ liệu lớn (bấm nút trong bảng "Cài đặt & dùng khi mất mạng"), báo tiến độ về trang. */
async function cacheExtra(client) {
  const c = await caches.open(DATA_CACHE);
  let done = 0, bytes = 0, failed = 0;
  const total = EXTRA.length, totalBytes = EXTRA.reduce((a, e) => a + e[1], 0);
  for (const [u, size] of EXTRA) {
    const url = BASE + u;
    try {
      if (!(await c.match(url, { ignoreVary: true }))) {
        const r = await fetch(url, { cache: 'reload' });
        if (!r.ok) throw new Error(r.status);
        await c.put(url, r);
      }
      bytes += size;
    } catch {
      failed++;
    }
    done++;
    if (client) client.postMessage({ type: 'extraProgress', done, total, bytes, totalBytes, failed });
  }
}

async function trimTiles() {
  const c = await caches.open(DATA_CACHE);
  const tiles = (await c.keys()).filter((r) => r.url.startsWith(BASE + 'tiles/'));
  for (const r of tiles.slice(0, Math.max(0, tiles.length - TILE_MAX))) await c.delete(r);
}

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

async function networkFirst(req, cacheName, fallbackUrl, ms) {
  try {
    const r = await (ms ? Promise.race([fetch(req), timeout(ms)]) : fetch(req));
    if (r.ok && cacheName) (await caches.open(cacheName)).put(req, r.clone());
    return r;
  } catch (e) {
    const hit = (await caches.match(req, { ignoreSearch: true, ignoreVary: true })) || (fallbackUrl && (await caches.match(fallbackUrl, { ignoreVary: true })));
    if (hit) return hit;
    throw e;
  }
}

async function cacheFirst(req, cacheName, after) {
  const hit = await caches.match(req, { ignoreVary: true }); // máy chủ hay gửi Vary: Origin — yêu cầu mô-đun có Origin, bản lưu thì không
  if (hit) return hit;
  const r = await fetch(req);
  if (cacheName && (r.ok || r.type === 'opaque')) {
    await (await caches.open(cacheName)).put(req, r.clone());
    if (after) after();
  }
  return r;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(req, FONT_CACHE));
    return;
  }
  if (!req.url.startsWith(BASE)) return; // máy chủ khác (thời tiết, ô vệ tinh, ISS…): để trình duyệt tự lo
  const rel = url.pathname.slice(new URL(BASE).pathname.length);
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, null, BASE + 'index.html', 4000));
    return;
  }
  if (/^(photos|gaia|nebulae)\/manifest\.json$/.test(rel)) {
    event.respondWith(networkFirst(req, DATA_CACHE));
    return;
  }
  const dataDir = DATA_DIRS.some((d) => rel.startsWith(d));
  event.respondWith(cacheFirst(req, dataDir ? DATA_CACHE : null, rel.startsWith('tiles/') ? () => trimTiles() : null));
});
