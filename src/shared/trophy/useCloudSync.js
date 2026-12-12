// Sinkronisasi data ke Supabase. Simpan di: src/shared/trophy/useCloudSync.js
//
// Cara kerja singkat:
// - Seluruh data (progress, guide, items, playtime) disimpan sebagai SATU baris JSON
//   per pengguna di tabel `user_data`.
// - `localStorage` tetap jadi cadangan, jadi situs tetap jalan saat offline.
// - Setiap perubahan lokal dikirim ke cloud setelah jeda singkat.
// - Saat situs dibuka / tab kembali aktif, data cloud dicek. Bila cloud lebih baru
//   dan perangkat ini tidak punya perubahan yang belum terkirim, data cloud dipakai.
// - Bila KEDUANYA berubah, pengguna diminta memilih salah satu.
import { useCallback, useEffect, useRef, useState } from 'react';

import { isCloudConfigured, supabase } from './supabase';

const META_KEY = 'trophy-log:sync:v1';
const TABLE = 'user_data';
const PUSH_DELAY = 1500;

/* ---------- Catatan sinkronisasi terakhir (di perangkat ini) ---------- */

function loadMeta(userId) {
    const empty = { userId, remoteVersion: null, syncedJSON: null };
    try {
        const raw = window.localStorage.getItem(META_KEY);
        const meta = raw ? JSON.parse(raw) : null;
        return meta && meta.userId === userId ? meta : empty;
    } catch {
        return empty;
    }
}

function saveMeta(meta) {
    try {
        window.localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch {
        /* penyimpanan penuh atau diblokir */
    }
}

/* ---------- Pembantu ---------- */

function hasEntries(obj) {
    return Object.values(obj ?? {}).some(
        (v) => Array.isArray(v) && v.length > 0,
    );
}

function isEmptySnapshot(s) {
    return (
        !hasEntries(s.progress) &&
        !hasEntries(s.guide) &&
        !hasEntries(s.items) &&
        s.playtime.sessions.length === 0 &&
        !s.playtime.active &&
        Object.keys(s.mapData?.maps ?? {}).length === 0 &&
        Object.keys(s.mapData?.pins ?? {}).length === 0 &&
        Object.keys(s.mapData?.areas ?? {}).length === 0 &&
        Object.keys(s.mapData?.icons ?? {}).length === 0
    );
}

// Ambil data cloud dan terapkan ke aplikasi.
function pullRemote(uid, remote, apply) {
    const next = apply(remote.data);
    saveMeta({
        userId: uid,
        remoteVersion: remote.updated_at,
        syncedJSON: JSON.stringify(next),
    });
}

// Kirim data ke cloud. Mengembalikan false bila ada konflik (data cloud sudah berubah).
async function pushSnapshot(uid, snap, version) {
    const now = new Date().toISOString();
    const body = JSON.stringify(snap);

    if (version) {
        const res = await supabase
            .from(TABLE)
            .update({ data: snap, updated_at: now })
            .eq('user_id', uid)
            .eq('updated_at', version)
            .select('updated_at');
        if (res.error) throw res.error;
        if (!res.data?.length) return false;
        saveMeta({
            userId: uid,
            remoteVersion: res.data[0].updated_at,
            syncedJSON: body,
        });
        return true;
    }

    const res = await supabase
        .from(TABLE)
        .insert({ user_id: uid, data: snap, updated_at: now })
        .select('updated_at')
        .single();
    if (res.error) {
        if (res.error.code === '23505') return false; // baris sudah ada
        throw res.error;
    }
    saveMeta({
        userId: uid,
        remoteVersion: res.data.updated_at,
        syncedJSON: body,
    });
    return true;
}

/* ---------- Hook ---------- */

/**
 * @param snapshot     { progress, guide, items, playtime } — data lokal saat ini
 * @param applyRemote  (remoteData) => snapshot ternormalisasi (juga mengisi state aplikasi)
 * @param enabled      false untuk mematikan cloud (mis. mode demo)
 */
export function useCloudSync({ snapshot, applyRemote, enabled = true }) {
    const active = enabled && isCloudConfigured;

    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(!active);
    const [status, setStatus] = useState('idle'); // idle | syncing | synced | offline | error
    const [message, setMessage] = useState('');

    const snapshotRef = useRef(snapshot);
    const applyRef = useRef(applyRemote);
    const busyRef = useRef(false);
    const pendingRef = useRef(false);

    const json = JSON.stringify(snapshot);
    const userId = user?.id ?? null;

    useEffect(() => {
        snapshotRef.current = snapshot;
        applyRef.current = applyRemote;
    });

    // Status login
    useEffect(() => {
        if (!active) return;
        let alive = true;
        supabase.auth.getSession().then(({ data }) => {
            if (!alive) return;
            setUser(data.session?.user ?? null);
            setReady(true);
        });
        const { data: sub } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(session?.user ?? null);
            },
        );
        return () => {
            alive = false;
            sub.subscription.unsubscribe();
        };
    }, [active]);

    // Cocokkan data lokal dengan cloud
    const reconcile = useCallback(async function run(uid) {
        if (!supabase) return;
        if (busyRef.current) {
            pendingRef.current = true;
            return;
        }
        busyRef.current = true;
        setStatus('syncing');
        let again;

        try {
            const { data: remote, error } = await supabase
                .from(TABLE)
                .select('data, updated_at')
                .eq('user_id', uid)
                .maybeSingle();
            if (error) throw error;

            const snap = snapshotRef.current;
            const localJSON = JSON.stringify(snap);
            const meta = loadMeta(uid);
            const dirty = localJSON !== meta.syncedJSON;

            if (!remote) {
                // Belum ada data di cloud
                if (!isEmptySnapshot(snap)) {
                    const ok = await pushSnapshot(uid, snap, null);
                    if (!ok) pendingRef.current = true;
                }
            } else if (remote.updated_at === meta.remoteVersion) {
                // Cloud tidak berubah sejak sinkronisasi terakhir
                if (dirty) {
                    const ok = await pushSnapshot(uid, snap, remote.updated_at);
                    if (!ok) pendingRef.current = true;
                }
            } else if (!dirty || isEmptySnapshot(snap)) {
                // Cloud berubah, perangkat ini tidak punya perubahan baru
                pullRemote(uid, remote, applyRef.current);
            } else {
                // Kedua sisi berubah
                const useCloud = window.confirm(
                    'Data di cloud berbeda dari data di perangkat ini.\n\n' +
                        'OK = pakai data CLOUD (data perangkat ini diganti)\n' +
                        'Batal = pakai data PERANGKAT INI (data cloud ditimpa)',
                );
                if (useCloud) {
                    pullRemote(uid, remote, applyRef.current);
                } else {
                    const ok = await pushSnapshot(uid, snap, remote.updated_at);
                    if (!ok) pendingRef.current = true;
                }
            }
            setStatus('synced');
            setMessage('');
        } catch (e) {
            const denied =
                e?.code === '42501' &&
                /permission denied/i.test(e?.message ?? '');
            setStatus(navigator.onLine ? 'error' : 'offline');
            setMessage(
                denied
                    ? `${e.message}. Jalankan perintah GRANT dari supabase_setup.sql di SQL Editor (di proyek yang sama dengan file .env).`
                    : (e?.message ?? 'Sinkronisasi gagal.'),
            );
        } finally {
            busyRef.current = false;
            again = pendingRef.current;
            pendingRef.current = false;
        }

        if (again) run(uid);
    }, []);

    // Sinkronisasi saat login, saat tab aktif kembali, dan saat kembali online
    useEffect(() => {
        if (!active || !userId) return;
        const run = () => reconcile(userId);
        const first = setTimeout(run, 0);
        const onVisible = () => {
            if (document.visibilityState === 'visible') run();
        };
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('online', run);
        return () => {
            clearTimeout(first);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener('online', run);
        };
    }, [active, userId, reconcile]);

    // Kirim perubahan lokal setelah jeda singkat
    useEffect(() => {
        if (!active || !userId) return;
        if (json === loadMeta(userId).syncedJSON) return;
        const id = setTimeout(() => reconcile(userId), PUSH_DELAY);
        return () => clearTimeout(id);
    }, [active, userId, json, reconcile]);

    const signIn = useCallback(async (email, password) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
    }, []);

    const signUp = useCallback(async (email, password) => {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        return { needsConfirmation: !data.session };
    }, []);

    const signOut = useCallback(async () => {
        await supabase.auth.signOut();
        setStatus('idle');
        setMessage('');
    }, []);

    const syncNow = useCallback(() => {
        if (userId) reconcile(userId);
    }, [userId, reconcile]);

    return {
        configured: active,
        ready,
        user,
        status,
        message,
        signIn,
        signUp,
        signOut,
        syncNow,
    };
}
