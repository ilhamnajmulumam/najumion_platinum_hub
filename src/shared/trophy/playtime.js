// Logika jam bermain. Simpan di: src/shared/trophy/playtime.js
//
// Bentuk data:
// {
//   active:   { gameId, startedAt } | null,   // stopwatch yang sedang jalan (hanya satu)
//   sessions: [{ id, gameId, date, seconds, start, source }]
// }
// - date   : 'YYYY-MM-DD' (tanggal lokal saat sesi dimulai)
// - start  : timestamp ms (null untuk sesi manual)
// - source : 'timer' | 'manual'

export const EMPTY_PLAYTIME = { active: null, sessions: [] };

const pad = (n) => String(n).padStart(2, '0');

function makeId(now) {
    return `${now}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Pastikan data dari localStorage/backup berbentuk benar. */
export function sanitizePlaytime(raw) {
    const sessions = Array.isArray(raw?.sessions)
        ? raw.sessions.filter(
              (s) =>
                  s &&
                  typeof s.id === 'string' &&
                  typeof s.gameId === 'string' &&
                  typeof s.date === 'string' &&
                  Number.isFinite(s.seconds) &&
                  s.seconds >= 0,
          )
        : [];
    const a = raw?.active;
    const active =
        a && typeof a.gameId === 'string' && Number.isFinite(a.startedAt)
            ? { gameId: a.gameId, startedAt: a.startedAt }
            : null;
    return { active, sessions };
}

/* ---------- Tanggal ---------- */

export function dateKey(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function keyFromParts(year, month0, day) {
    return `${year}-${pad(month0 + 1)}-${pad(day)}`;
}

export function parseKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
}

export function formatDayLabel(key) {
    return parseKey(key).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

/* ---------- Stopwatch ---------- */

// Simpan sesi yang sedang berjalan (bila ada) lalu kosongkan `active`.
function commit(pt, now) {
    if (!pt.active) return pt;
    const seconds = Math.max(0, Math.floor((now - pt.active.startedAt) / 1000));
    if (seconds < 1) return { ...pt, active: null };
    const session = {
        id: makeId(now),
        gameId: pt.active.gameId,
        date: dateKey(pt.active.startedAt),
        seconds,
        start: pt.active.startedAt,
        source: 'timer',
    };
    return { active: null, sessions: [...pt.sessions, session] };
}

/** Mulai stopwatch. Bila game lain sedang berjalan, sesinya dihentikan dan disimpan. */
export function startTimer(pt, gameId, now = Date.now()) {
    if (pt.active?.gameId === gameId) return pt;
    const stopped = commit(pt, now);
    return { ...stopped, active: { gameId, startedAt: now } };
}

export function stopTimer(pt, now = Date.now()) {
    return commit(pt, now);
}

/* ---------- Sesi manual ---------- */

export function addManual(pt, { gameId, date, seconds }, now = Date.now()) {
    const session = {
        id: makeId(now),
        gameId,
        date,
        seconds,
        start: null,
        source: 'manual',
    };
    return { ...pt, sessions: [...pt.sessions, session] };
}

export function updateSession(pt, id, { date, seconds }) {
    return {
        ...pt,
        sessions: pt.sessions.map((s) =>
            s.id === id ? { ...s, date, seconds } : s,
        ),
    };
}

export function removeSession(pt, id) {
    return { ...pt, sessions: pt.sessions.filter((s) => s.id !== id) };
}

/* ---------- Statistik ---------- */

export function sessionsFor(pt, gameId) {
    return pt.sessions.filter((s) => s.gameId === gameId);
}

export function sumSeconds(list) {
    return list.reduce((sum, s) => sum + s.seconds, 0);
}

export function secondsByDate(list) {
    const out = {};
    for (const s of list) out[s.date] = (out[s.date] ?? 0) + s.seconds;
    return out;
}

export function totalsByGame(list) {
    const out = {};
    for (const s of list) out[s.gameId] = (out[s.gameId] ?? 0) + s.seconds;
    return out;
}

/** Total detik dalam n hari terakhir (termasuk hari ini). */
export function lastNDaysSeconds(list, nowMs, n = 7) {
    const d = new Date(nowMs);
    const from = dateKey(
        new Date(
            d.getFullYear(),
            d.getMonth(),
            d.getDate() - (n - 1),
        ).getTime(),
    );
    return sumSeconds(list.filter((s) => s.date >= from));
}

/** Ringkasan per game: total, 7 hari terakhir, hari bermain, jumlah sesi, tanggal terakhir. */
export function summarizeGames(sessions, games, nowMs) {
    const byGame = {};
    for (const s of sessions) (byGame[s.gameId] ??= []).push(s);
    return games.map((game) => {
        const list = byGame[game.id] ?? [];
        const dates = new Set(list.map((s) => s.date));
        let lastDate = null;
        for (const d of dates) if (!lastDate || d > lastDate) lastDate = d;
        return {
            game,
            total: sumSeconds(list),
            week: lastNDaysSeconds(list, nowMs),
            days: dates.size,
            sessions: list.length,
            lastDate,
        };
    });
}

/** Kelompokkan per hari, hari terbaru lebih dulu. */
export function groupByDay(list) {
    const map = new Map();
    for (const s of list) {
        if (!map.has(s.date)) map.set(s.date, []);
        map.get(s.date).push(s);
    }
    return [...map.entries()]
        .sort(([a], [b]) => (a < b ? 1 : -1))
        .map(([date, sessions]) => ({
            date,
            seconds: sumSeconds(sessions),
            sessions: [...sessions].sort(
                (a, b) => (b.start ?? 0) - (a.start ?? 0),
            ),
        }));
}

/* ---------- Format ---------- */

/** 01:05:09 */
export function formatClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
}

/** 2 h 05 m / 45 m / 30 s */
export function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.round(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (h > 0) return `${h} h ${pad(m)} m`;
    if (m > 0) return `${m} m`;
    return `${s} s`;
}
