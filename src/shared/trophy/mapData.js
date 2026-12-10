// Logika peta. Simpan di: src/shared/trophy/mapData.js
//
// Bentuk data yang disimpan (dan disinkronkan ke cloud):
// {
//   maps: { [gameId]: [{ id, name, src, kind }] },           // peta tambahan; kind = 'image' | 'embed'
//   pins: { [gameId]: { [itemId]: { map, x, y } | null } },  // posisi item (persen 0-100)
//   areas: { [gameId]: [{ id, map, name, x, y, w, h }] }      // bagian peta (persen 0-100)
// }
// `null` pada pin berarti "pin bawaan dari maps.js dihapus pengguna".
import { defaultMapsFor } from './maps';

export const EMPTY_MAPDATA = { maps: {}, pins: {}, areas: {} };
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
    return `${base}${s.replace(/^\/+/, '')}`;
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

/* ---------- Normalisasi (dari penyimpanan, cloud, atau backup) ---------- */

export function sanitizeMapData(raw) {
    const maps = {};
    const pins = {};
    const areas = {};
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
    }
    return { maps, pins, areas };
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
    const own = (mapData.maps[gameId] ?? []).map((m) => ({ ...m, builtin: false }));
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
    const own = (mapData.areas?.[gameId] ?? [])
        .filter((a) => a.map === mapId)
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
    if (defaultPins(gameId)[itemId]) own[itemId] = null; // sembunyikan pin bawaan
    else delete own[itemId];
    return { ...mapData, pins: withPins(mapData.pins, gameId, own) };
}

/** Tambah peta. Mengembalikan { data, id }. */
export function addMap(mapData, gameId, { name, src, kind = 'image' }, now = Date.now()) {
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
export function addArea(mapData, gameId, { map, name, x, y, w, h }, now = Date.now()) {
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
        data: { ...mapData, areas: withAreas(mapData.areas, gameId, [...own, area]) },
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
    const ownAreas = (mapData.areas?.[gameId] ?? []).filter((a) => a.map !== mapId);
    return {
        maps,
        pins: withPins(mapData.pins, gameId, pinsOfGame),
        areas: withAreas(mapData.areas, gameId, ownAreas),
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