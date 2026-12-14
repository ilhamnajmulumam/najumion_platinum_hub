// Logika peta. Simpan di: src/shared/trophy/mapData.js
//
// Bentuk data yang disimpan (dan disinkronkan ke cloud):
// {
//   maps: { [gameId]: [{ id, name, src, kind }] },           // peta tambahan; kind = 'image' | 'embed'
//   pins: { [gameId]: { [itemId]: { map, x, y } | null } },  // posisi item (persen 0-100)
//   areas: { [gameId]: [{ id, map, name, x, y, w, h }] },     // bagian peta (persen 0-100)
//   icons: { [gameId]: { game?, categories?: {..}, items?: {..} } }  // ikon pin (override pengguna)
// }
// `null` pada pin berarti "pin bawaan dari maps.js dihapus pengguna".
import { defaultIconsFor, defaultMapsFor } from './maps';

export const EMPTY_MAPDATA = { maps: {}, pins: {}, areas: {}, icons: {} };
export const FALLBACK_ICON = { kind: 'preset', value: 'pin', color: '#3b6cf0' };
export const DEFAULT_VIEW = { scale: 1, x: 0, y: 0 };

const MIN_SCALE = 1;
const MAX_SCALE = 12;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const pct = (v) => Math.round(clamp(v, 0, 100) * 100) / 100;

/** Alamat gambar: URL lengkap dipakai apa adanya, path relatif diawali BASE_URL. */
export function resolveSrc(src) {
    const s = String(src ?? '').trim();
    if (/^(https?:|data:|blob:)/i.test(s)) return s;
    const base = import.meta.env?.BASE_URL ?? '/';
    // "public/maps/a.jpg", "./maps/a.jpg" dan "/maps/a.jpg" semuanya berarti "maps/a.jpg"
    const path = s
        .replace(/\\/g, '/')
        .replace(/^(\.?\/+)+/, '')
        .replace(/^public\//i, '');
    return `${base}${path}`;
}

/**
 * Periksa alamat gambar peta sebelum disimpan. Mengembalikan { src } bila bisa dipakai
 * (sudah dirapikan), atau { error } bila alamat itu tidak akan tampil di situs yang terbit.
 */
export function normalizeImageSrc(input) {
    const raw = String(input ?? '').trim();
    if (!raw) return { error: 'Enter an image address.' };
    const s = raw.replace(/\\/g, '/');

    if (/^(file:|[a-zA-Z]:\/)/.test(s)) {
        return {
            error: 'That is a path on your own computer, so no one else can see it. Copy the file into public/maps/ and type maps/<file name>.',
        };
    }
    if (/^blob:/i.test(s)) {
        return { error: 'A blob: address only lasts for one browser session.' };
    }
    if (/^https?:\/\/(localhost|127\.|0\.0\.0\.0|192\.168\.|10\.)/i.test(s)) {
        return {
            error: 'A localhost address only works on your own computer. Put the file in public/maps/ and type maps/<file name>.',
        };
    }
    if (/^http:\/\//i.test(s)) {
        return {
            error: 'Use an https:// address. Plain http images are blocked on GitHub Pages.',
        };
    }
    if (/^(https:|data:)/i.test(s)) return { src: s };

    const path = s.replace(/^(\.?\/+)+/, '').replace(/^public\//i, '');
    if (/^src\//i.test(path)) {
        return {
            error: 'Files in src/ are not published. Move the file to public/maps/ and type maps/<file name>.',
        };
    }
    return { src: path };
}

/**
 * Ambil alamat dari kode embed (<iframe src="...">) atau URL biasa.
 * Hanya alamat https:// yang diterima; selain itu mengembalikan null.
 */
export function parseEmbedSrc(input) {
    const text = String(input ?? '').trim();
    const m = text.match(/<iframe[^>]*\ssrc\s*=\s*["']([^"']+)["']/i);
    const raw = (m ? m[1] : text).trim().replace(/&amp;/g, '&');
    try {
        const url = new URL(raw);
        return url.protocol === 'https:' ? url.href : null;
    } catch {
        return null;
    }
}

/* ---------- Spesifikasi ikon ---------- */

const ICON_KINDS = ['preset', 'emoji', 'image'];
const HEX = /^#[0-9a-fA-F]{6}$/;

/** Bersihkan satu spesifikasi ikon. Mengembalikan null bila kosong/tidak valid. */
function cleanSpec(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const out = {};
    if (
        ICON_KINDS.includes(raw.kind) &&
        typeof raw.value === 'string' &&
        raw.value.trim()
    ) {
        const value =
            raw.kind === 'emoji'
                ? Array.from(raw.value.trim()).slice(0, 4).join('')
                : raw.value.trim().slice(0, 300);
        if (value) {
            out.kind = raw.kind;
            out.value = value;
        }
    }
    if (typeof raw.color === 'string' && HEX.test(raw.color)) {
        out.color = raw.color.toLowerCase();
    }
    return Object.keys(out).length ? out : null;
}

// Susun ulang kunci (game, categories, items) agar JSON selalu stabil.
function orderIconCfg(cfg) {
    const out = {};
    if (cfg.game) out.game = cfg.game;
    if (cfg.categories && Object.keys(cfg.categories).length)
        out.categories = cfg.categories;
    if (cfg.items && Object.keys(cfg.items).length) out.items = cfg.items;
    return out;
}

function withIcons(allIcons = {}, gameId, cfg) {
    const next = { ...allIcons };
    if (Object.keys(cfg).length) next[gameId] = cfg;
    else delete next[gameId];
    return next;
}

/* ---------- Normalisasi (dari penyimpanan, cloud, atau backup) ---------- */

export function sanitizeMapData(raw) {
    const maps = {};
    const pins = {};
    const areas = {};
    const icons = {};
    if (raw && typeof raw === 'object') {
        for (const [gid, list] of Object.entries(raw.maps ?? {})) {
            if (!Array.isArray(list)) continue;
            const clean = list
                .filter(
                    (m) =>
                        m &&
                        typeof m.id === 'string' &&
                        typeof m.name === 'string' &&
                        typeof m.src === 'string' &&
                        m.src,
                )
                .map((m) => ({
                    id: m.id,
                    name: m.name,
                    src: m.src,
                    kind: m.kind === 'embed' ? 'embed' : 'image',
                }));
            if (clean.length) maps[gid] = clean;
        }
        for (const [gid, byItem] of Object.entries(raw.pins ?? {})) {
            if (!byItem || typeof byItem !== 'object') continue;
            const clean = {};
            for (const [iid, p] of Object.entries(byItem)) {
                if (p === null) {
                    clean[iid] = null;
                } else if (
                    p &&
                    typeof p.map === 'string' &&
                    Number.isFinite(p.x) &&
                    Number.isFinite(p.y)
                ) {
                    clean[iid] = { map: p.map, x: pct(p.x), y: pct(p.y) };
                }
            }
            if (Object.keys(clean).length) pins[gid] = clean;
        }
        for (const [gid, list] of Object.entries(raw.areas ?? {})) {
            if (!Array.isArray(list)) continue;
            const clean = list
                .filter(
                    (a) =>
                        a &&
                        typeof a.id === 'string' &&
                        typeof a.map === 'string' &&
                        typeof a.name === 'string' &&
                        [a.x, a.y, a.w, a.h].every(Number.isFinite),
                )
                .map((a) => {
                    const x = pct(a.x);
                    const y = pct(a.y);
                    return {
                        id: a.id,
                        map: a.map,
                        name: a.name,
                        x,
                        y,
                        w: Math.max(1, Math.min(pct(a.w), 100 - x)),
                        h: Math.max(1, Math.min(pct(a.h), 100 - y)),
                    };
                });
            if (clean.length) areas[gid] = clean;
        }
        for (const [gid, cfg] of Object.entries(raw.icons ?? {})) {
            if (!cfg || typeof cfg !== 'object') continue;
            const clean = {};
            const game = cleanSpec(cfg.game);
            if (game) clean.game = game;
            for (const bucket of ['categories', 'items']) {
                const src = cfg[bucket];
                if (!src || typeof src !== 'object') continue;
                const bucketClean = {};
                for (const [k, v] of Object.entries(src)) {
                    const spec = cleanSpec(v);
                    if (spec) bucketClean[k] = spec;
                }
                if (Object.keys(bucketClean).length)
                    clean[bucket] = bucketClean;
            }
            if (Object.keys(clean).length) icons[gid] = clean;
        }
    }
    return { maps, pins, areas, icons };
}

/* ---------- Membaca ---------- */

/** Semua peta sebuah game: bawaan (maps.js) lalu buatan pengguna. */
export function mapsFor(mapData, gameId) {
    const builtin = defaultMapsFor(gameId).map((m) => ({
        id: m.id,
        name: m.name,
        src: m.src,
        kind: m.kind === 'embed' ? 'embed' : 'image',
        builtin: true,
    }));
    // Peta milik pengguna dengan id yang sama dengan peta bawaan = sudah diterbitkan; sembunyikan salinannya.
    const builtinIds = new Set(builtin.map((m) => m.id));
    const own = (mapData.maps[gameId] ?? [])
        .filter((m) => !builtinIds.has(m.id))
        .map((m) => ({ ...m, builtin: false }));
    return [...builtin, ...own];
}

function defaultPins(gameId) {
    const out = {};
    for (const m of defaultMapsFor(gameId)) {
        for (const [iid, p] of Object.entries(m.pins ?? {})) {
            out[iid] = { map: m.id, x: pct(p.x), y: pct(p.y) };
        }
    }
    return out;
}

/** Posisi semua item sebuah game: { [itemId]: { map, x, y } }. */
export function pinsFor(mapData, gameId) {
    const out = defaultPins(gameId);
    for (const [iid, p] of Object.entries(mapData.pins[gameId] ?? {})) {
        if (p === null) delete out[iid];
        else out[iid] = p;
    }
    return out;
}

/** Bagian-bagian (area) sebuah peta: bawaan dari maps.js lalu buatan pengguna. */
export function areasFor(mapData, gameId, mapId) {
    const def = defaultMapsFor(gameId).find((m) => m.id === mapId);
    const builtin = (def?.areas ?? []).map((a) => ({
        id: a.id,
        map: mapId,
        name: a.name,
        x: pct(a.x),
        y: pct(a.y),
        w: pct(a.w),
        h: pct(a.h),
        builtin: true,
    }));
    const builtinIds = new Set(builtin.map((a) => a.id));
    const own = (mapData.areas?.[gameId] ?? [])
        .filter((a) => a.map === mapId && !builtinIds.has(a.id))
        .map((a) => ({ ...a, builtin: false }));
    return [...builtin, ...own];
}

/** Apakah titik (pin) berada di dalam area? */
export function pointInRect(p, rect) {
    return (
        p.x >= rect.x &&
        p.x <= rect.x + rect.w &&
        p.y >= rect.y &&
        p.y <= rect.y + rect.h
    );
}

/* ---------- Mengubah (selalu mengembalikan objek baru) ---------- */

/** Ganti pin satu game; hapus kuncinya bila kosong (selaras dengan sanitizeMapData). */
function withPins(allPins, gameId, byItem) {
    const next = { ...allPins };
    if (Object.keys(byItem).length) next[gameId] = byItem;
    else delete next[gameId];
    return next;
}

function withAreas(allAreas = {}, gameId, list) {
    const next = { ...allAreas };
    if (list.length) next[gameId] = list;
    else delete next[gameId];
    return next;
}

export function setPin(mapData, gameId, itemId, { map, x, y }) {
    return {
        ...mapData,
        pins: {
            ...mapData.pins,
            [gameId]: {
                ...(mapData.pins[gameId] ?? {}),
                [itemId]: { map, x: pct(x), y: pct(y) },
            },
        },
    };
}

export function removePin(mapData, gameId, itemId) {
    const own = { ...(mapData.pins[gameId] ?? {}) };
    if (defaultPins(gameId)[itemId])
        own[itemId] = null; // sembunyikan pin bawaan
    else delete own[itemId];
    return { ...mapData, pins: withPins(mapData.pins, gameId, own) };
}

/** Tambah peta. Mengembalikan { data, id }. */
export function addMap(
    mapData,
    gameId,
    { name, src, kind = 'image' },
    now = Date.now(),
) {
    const existing = new Set(mapsFor(mapData, gameId).map((m) => m.id));
    let id = `m-${now.toString(36)}`;
    let n = 2;
    while (existing.has(id)) id = `m-${now.toString(36)}-${n++}`;
    const data = {
        ...mapData,
        maps: {
            ...mapData.maps,
            [gameId]: [
                ...(mapData.maps[gameId] ?? []),
                { id, name, src, kind: kind === 'embed' ? 'embed' : 'image' },
            ],
        },
    };
    return { data, id };
}

/** Tambah area (bagian peta). rect dalam persen. Mengembalikan { data, id }. */
export function addArea(
    mapData,
    gameId,
    { map, name, x, y, w, h },
    now = Date.now(),
) {
    const own = mapData.areas?.[gameId] ?? [];
    const taken = new Set(own.map((a) => a.id));
    let id = `a-${now.toString(36)}`;
    let n = 2;
    while (taken.has(id)) id = `a-${now.toString(36)}-${n++}`;
    const px = pct(x);
    const py = pct(y);
    const area = {
        id,
        map,
        name,
        x: px,
        y: py,
        w: Math.max(1, Math.min(pct(w), 100 - px)),
        h: Math.max(1, Math.min(pct(h), 100 - py)),
    };
    return {
        data: {
            ...mapData,
            areas: withAreas(mapData.areas, gameId, [...own, area]),
        },
        id,
    };
}

export function removeArea(mapData, gameId, areaId) {
    const own = (mapData.areas?.[gameId] ?? []).filter((a) => a.id !== areaId);
    return { ...mapData, areas: withAreas(mapData.areas, gameId, own) };
}

/** Hapus peta buatan pengguna beserta pin dan area-nya. */
export function removeMap(mapData, gameId, mapId) {
    const own = (mapData.maps[gameId] ?? []).filter((m) => m.id !== mapId);
    const maps = { ...mapData.maps };
    if (own.length) maps[gameId] = own;
    else delete maps[gameId];

    const pinsOfGame = {};
    for (const [iid, p] of Object.entries(mapData.pins[gameId] ?? {})) {
        if (p === null || p.map !== mapId) pinsOfGame[iid] = p;
    }
    const ownAreas = (mapData.areas?.[gameId] ?? []).filter(
        (a) => a.map !== mapId,
    );
    return {
        maps,
        pins: withPins(mapData.pins, gameId, pinsOfGame),
        areas: withAreas(mapData.areas, gameId, ownAreas),
        icons: mapData.icons ?? {},
    };
}

/* ---------- Zoom dan geser ---------- */
// Titik acuan: pusat bingkai peta. `q` = posisi kursor relatif terhadap pusat bingkai.
// `dims` = ukuran panggung peta (lebar, tinggi) sebelum diperbesar.

export function clampView(view, { w, h }) {
    if (view.scale <= MIN_SCALE) return DEFAULT_VIEW;
    const mx = (w * view.scale) / 2;
    const my = (h * view.scale) / 2;
    return {
        scale: view.scale,
        x: clamp(view.x, -mx, mx),
        y: clamp(view.y, -my, my),
    };
}

/** Perbesar/perkecil dengan titik di bawah kursor tetap diam. */
export function zoomView(view, q, factor, dims) {
    const scale = clamp(view.scale * factor, MIN_SCALE, MAX_SCALE);
    if (scale === view.scale) return view;
    const k = scale / view.scale;
    return clampView(
        {
            scale,
            x: q.x - k * (q.x - view.x),
            y: q.y - k * (q.y - view.y),
        },
        dims,
    );
}

export function panView(view, dx, dy, dims) {
    return clampView({ ...view, x: view.x + dx, y: view.y + dy }, dims);
}

/** Pusatkan tampilan pada sebuah pin. */
export function focusView(pin, dims, scale = 2.5) {
    const px = (pin.x / 100 - 0.5) * dims.w;
    const py = (pin.y / 100 - 0.5) * dims.h;
    return clampView({ scale, x: -scale * px, y: -scale * py }, dims);
}

/**
 * Perbesar tampilan agar sebuah area (persen) memenuhi bingkai.
 * `dims` = ukuran panggung peta, `frame` = ukuran bingkai yang terlihat.
 */
export function focusRect(rect, dims, frame, padding = 0.92) {
    const rw = (rect.w / 100) * dims.w;
    const rh = (rect.h / 100) * dims.h;
    if (rw <= 0 || rh <= 0 || frame.w <= 0 || frame.h <= 0) return DEFAULT_VIEW;
    const scale = clamp(
        Math.min(frame.w / rw, frame.h / rh) * padding,
        MIN_SCALE,
        MAX_SCALE,
    );
    const px = ((rect.x + rect.w / 2) / 100 - 0.5) * dims.w;
    const py = ((rect.y + rect.h / 2) / 100 - 0.5) * dims.h;
    return clampView({ scale, x: -scale * px, y: -scale * py }, dims);
}

/* ---------- Ikon ---------- */

/**
 * Ikon efektif sebuah item. Prioritas (yang pertama menang):
 * item (pengguna) > item (bawaan) > kategori (pengguna) > kategori (bawaan) > game (pengguna) > game (bawaan).
 * Jenis ikon dan warna diambil terpisah, jadi mengubah warna saja tidak mengganti ikonnya.
 */
export function resolveIcon(mapData, gameId, item) {
    const user = mapData.icons?.[gameId] ?? {};
    const base = defaultIconsFor(gameId) ?? {};
    const chain = [
        user.items?.[item.id],
        base.items?.[item.id],
        user.categories?.[item.category],
        base.categories?.[item.category],
        user.game,
        base.game,
    ]
        .map(cleanSpec)
        .filter(Boolean);
    const shape = chain.find((sp) => sp.kind);
    const tint = chain.find((sp) => sp.color);
    return {
        kind: shape?.kind ?? FALLBACK_ICON.kind,
        value: shape?.value ?? FALLBACK_ICON.value,
        color: tint?.color ?? FALLBACK_ICON.color,
    };
}

/**
 * Atur ikon override. scope: 'game' | 'category' | 'item'; key = nama kategori / id item.
 * `patch` digabung ke override yang ada; nilai null/undefined menghapus bagian itu.
 * Contoh: { kind: 'emoji', value: '🌸' }, { color: '#ef4444' }, { kind: null, value: null }.
 */
export function setIconOverride(mapData, gameId, scope, key, patch) {
    const cfg = { ...(mapData.icons?.[gameId] ?? {}) };
    const bucket =
        scope === 'item' ? 'items' : scope === 'category' ? 'categories' : null;
    const current = bucket ? (cfg[bucket]?.[key] ?? null) : (cfg.game ?? null);

    const merged = { ...(current ?? {}), ...patch };
    for (const k of Object.keys(merged)) {
        if (merged[k] === null || merged[k] === undefined) delete merged[k];
    }
    if (!merged.kind) delete merged.value;
    const spec = cleanSpec(merged);

    if (!bucket) {
        if (spec) cfg.game = spec;
        else delete cfg.game;
    } else {
        const next = { ...(cfg[bucket] ?? {}) };
        if (spec) next[key] = spec;
        else delete next[key];
        if (Object.keys(next).length) cfg[bucket] = next;
        else delete cfg[bucket];
    }
    return {
        ...mapData,
        icons: withIcons(mapData.icons, gameId, orderIconCfg(cfg)),
    };
}

/** Hapus override ikon pada satu cakupan (kembali ke ikon bawaan/standar). */
export function removeIconOverride(mapData, gameId, scope, key) {
    return setIconOverride(mapData, gameId, scope, key, {
        kind: null,
        value: null,
        color: null,
    });
}

/* ---------- Menerbitkan ke maps.js (terlihat oleh semua pengunjung) ---------- */

const indent = (text, spaces) =>
    text
        .split('\n')
        .map((line) => (line ? ' '.repeat(spaces) + line : line))
        .join('\n');

/**
 * Buat kode untuk ditempel di maps.js: entri MAPS (peta, pin, area) dan entri ICONS
 * untuk satu game. Dipakai agar peta/pin/ikon yang Anda buat dilihat semua orang.
 */
export function exportBuiltinSnippet(mapData, gameId) {
    const pins = pinsFor(mapData, gameId);
    const maps = mapsFor(mapData, gameId).map((m) => {
        const fixed = m.kind === 'embed' ? null : normalizeImageSrc(m.src);
        const entry = { id: m.id, name: m.name, src: fixed?.src ?? m.src };
        if (m.kind === 'embed') entry.kind = 'embed';
        const onMap = {};
        for (const [iid, p] of Object.entries(pins)) {
            if (p.map === m.id) onMap[iid] = { x: p.x, y: p.y };
        }
        if (Object.keys(onMap).length) entry.pins = onMap;
        const areas = areasFor(mapData, gameId, m.id).map((a) => ({
            id: a.id,
            name: a.name,
            x: a.x,
            y: a.y,
            w: a.w,
            h: a.h,
        }));
        if (areas.length) entry.areas = areas;
        return entry;
    });

    // Ikon efektif = bawaan yang ditimpa pengguna (per cakupan)
    const base = defaultIconsFor(gameId) ?? {};
    const user = mapData.icons?.[gameId] ?? {};
    const cfg = {};
    if (user.game || base.game)
        cfg.game = { ...(base.game ?? {}), ...(user.game ?? {}) };
    const cats = { ...(base.categories ?? {}) };
    for (const [k, v] of Object.entries(user.categories ?? {}))
        cats[k] = { ...(cats[k] ?? {}), ...v };
    if (Object.keys(cats).length) cfg.categories = cats;
    const its = { ...(base.items ?? {}) };
    for (const [k, v] of Object.entries(user.items ?? {}))
        its[k] = { ...(its[k] ?? {}), ...v };
    if (Object.keys(its).length) cfg.items = its;

    const key = JSON.stringify(gameId);
    const parts = [
        '// 1) Tempel di dalam `export const MAPS = { ... }` pada maps.js:',
        indent(`${key}: ${JSON.stringify(maps, null, 4)},`, 4),
    ];
    if (Object.keys(cfg).length) {
        parts.push(
            '',
            '// 2) Tempel di dalam `export const ICONS = { ... }` pada maps.js:',
            indent(`${key}: ${JSON.stringify(cfg, null, 4)},`, 4),
        );
    }
    return parts.join('\n');
}

/* ---------- Warna ---------- */

/** Kecerahan warna hex (0 gelap - 1 terang). */
export function luminance(hex) {
    const h = HEX.test(hex) ? hex : FALLBACK_ICON.color;
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/** Warna ikon yang terbaca di atas latar berwarna `hex`. */
export function readableOn(hex) {
    return luminance(hex) > 0.6 ? '#111827' : '#ffffff';
}
