import { useEffect, useState } from 'react';

import Library from './components/Library';
import GameTracker from './components/GameTracker';
import GameGuide from './components/GameGuide';
import GameItems from './components/GameItems';
import GameMap from './components/GameMap';
import GamePlaytime from './components/GamePlaytime';
import PlaytimeOverview from './components/PlaytimeOverview';
import CompareProfiles from './components/CompareProfiles';
import ActiveTimer from './components/ActiveTimer';
import BackupControls from './components/BackupControls';

import { GAMES, SEED_PROGRESS } from './shared/trophy/data';
import { SEED_GUIDE } from './shared/trophy/guides';
import { SEED_ITEMS } from './shared/trophy/items';
import { sanitizeMapData } from './shared/trophy/mapData';
import { useCloudSync } from './shared/trophy/useCloudSync';
import {
    EMPTY_PLAYTIME,
    sanitizePlaytime,
    stopTimer,
} from './shared/trophy/playtime';

const LIBRARY = 'library';
const TRACKER = 'tracker';
const GUIDE = 'guide';
const ITEMS = 'items';
const MAP = 'map';
const PLAYTIME = 'playtime';
const PLAYTIME_ALL = 'playtime-all';
const COMPARE = 'compare';

const STORAGE_KEY = 'trophy-log:progress:v1';
const GUIDE_KEY = 'trophy-log:guide:v1';
const ITEMS_KEY = 'trophy-log:items:v1';
const PLAYTIME_KEY = 'trophy-log:playtime:v1';
const MAP_KEY = 'trophy-log:map:v1';

// Membaca data dari Local Storage
function load(key) {
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

// Menyimpan data ke Local Storage
function save(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        console.warn('Data tidak dapat disimpan');
    }
}

// Pastikan setiap game di GAMES punya entri (kosong bila game baru).
// Data lama tidak disentuh, jadi menambah game tidak menghilangkan progres.
function normalize(data) {
    const out = { ...data };
    for (const g of GAMES) {
        if (!Array.isArray(out[g.id])) out[g.id] = [];
    }
    return out;
}

export default function App({
    account = 'in-progress',
    persist = true,
    start,
}) {
    const [screen, setScreen] = useState(() => start ?? LIBRARY);

    const [gameId, setGameId] = useState('astro');

    // Bila ingin mulai dari kosong (bukan data contoh), ganti SEED_PROGRESS
    // dan SEED_GUIDE di bawah ini dengan {}.
    const [progress, setProgress] = useState(() =>
        normalize((persist && load(STORAGE_KEY)) || SEED_PROGRESS),
    );

    const [guide, setGuide] = useState(() =>
        normalize((persist && load(GUIDE_KEY)) || SEED_GUIDE),
    );

    const [items, setItems] = useState(() =>
        normalize((persist && load(ITEMS_KEY)) || SEED_ITEMS),
    );

    const [playtime, setPlaytime] = useState(() =>
        sanitizePlaytime(persist ? load(PLAYTIME_KEY) : null),
    );

    // Peta: peta tambahan dan posisi pin item
    const [mapData, setMapData] = useState(() =>
        sanitizeMapData(persist ? load(MAP_KEY) : null),
    );

    // Simpan progres trophy
    useEffect(() => {
        if (persist) {
            save(STORAGE_KEY, progress);
        }
    }, [progress, persist]);

    // Simpan progres guide
    useEffect(() => {
        if (persist) {
            save(GUIDE_KEY, guide);
        }
    }, [guide, persist]);

    // Simpan checklist item
    useEffect(() => {
        if (persist) {
            save(ITEMS_KEY, items);
        }
    }, [items, persist]);

    // Simpan jam bermain (termasuk stopwatch yang sedang berjalan)
    useEffect(() => {
        if (persist) {
            save(PLAYTIME_KEY, playtime);
        }
    }, [playtime, persist]);

    // Simpan data peta
    useEffect(() => {
        if (persist) {
            save(MAP_KEY, mapData);
        }
    }, [mapData, persist]);

    // Navigasi halaman
    const navigate = (section) => {
        if (section === 'compare') setScreen(COMPARE);
        else if (section === 'playtime') setScreen(PLAYTIME_ALL);
        else setScreen(LIBRARY);
    };

    // Membuka detail game
    const openGame = (id) => {
        setGameId(id);
        setScreen(TRACKER);
    };

    // Membuka tab Playtime sebuah game
    const openPlaytime = (id) => {
        setGameId(id);
        setScreen(PLAYTIME);
    };

    // Hentikan stopwatch dari Library
    const stopFromLibrary = () => {
        setPlaytime((p) => stopTimer(p));
    };

    // Berpindah antara tab Trophy, Guide (Roadmap), Items, dan Playtime
    const switchTab = (tab) => {
        if (tab === 'guide') setScreen(GUIDE);
        else if (tab === 'items') setScreen(ITEMS);
        else if (tab === 'map') setScreen(MAP);
        else if (tab === 'playtime') setScreen(PLAYTIME);
        else setScreen(TRACKER);
    };

    // Pulihkan dari file backup
    const handleImport = (data) => {
        setProgress(normalize(data.progress));
        setGuide(normalize(data.guide));
        if (data.items) setItems(normalize(data.items));
        if (data.playtime) setPlaytime(sanitizePlaytime(data.playtime));
        if (data.mapData) setMapData(sanitizeMapData(data.mapData));
    };

    // Kembalikan semua progres ke 0
    const handleReset = () => {
        setProgress(normalize({}));
        setGuide(normalize({}));
        setItems(normalize({}));
        setPlaytime(EMPTY_PLAYTIME);
    };

    // Terapkan data dari cloud ke semua state, lalu kembalikan hasil ternormalisasi
    const applyRemote = (remote) => {
        const next = {
            progress: normalize(remote?.progress ?? {}),
            guide: normalize(remote?.guide ?? {}),
            items: normalize(remote?.items ?? {}),
            playtime: sanitizePlaytime(remote?.playtime),
            // Cloud/backup lama tanpa data peta: pertahankan peta di perangkat ini
            mapData:
                remote?.mapData === undefined
                    ? mapData
                    : sanitizeMapData(remote.mapData),
        };
        setProgress(next.progress);
        setGuide(next.guide);
        setItems(next.items);
        setPlaytime(next.playtime);
        setMapData(next.mapData);
        return next;
    };

    // Sinkronisasi ke Supabase (nonaktif otomatis bila .env belum diisi)
    const cloud = useCloudSync({
        snapshot: { progress, guide, items, playtime, mapData },
        applyRemote,
        enabled: persist,
    });

    let content;

    if (screen === TRACKER) {
        // Halaman Trophy Tracker
        content = (
            <GameTracker
                key={gameId}
                gameId={gameId}
                expanded=""
                progress={progress}
                guideProgress={guide}
                onProgressChange={setProgress}
                onTab={switchTab}
                onBack={() => setScreen(LIBRARY)}
                onNavigate={navigate}
            />
        );
    } else if (screen === GUIDE) {
        // Halaman Game Guide
        content = (
            <GameGuide
                key={gameId}
                gameId={gameId}
                hideDone={false}
                progress={progress}
                guideProgress={guide}
                onProgressChange={setProgress}
                onGuideChange={setGuide}
                onTab={switchTab}
                onBack={() => setScreen(LIBRARY)}
                onNavigate={navigate}
            />
        );
    } else if (screen === ITEMS) {
        // Halaman daftar item (checklist)
        content = (
            <GameItems
                key={gameId}
                gameId={gameId}
                progress={progress}
                guideProgress={guide}
                itemProgress={items}
                onItemsChange={setItems}
                onTab={switchTab}
                onBack={() => setScreen(LIBRARY)}
                onNavigate={navigate}
            />
        );
    } else if (screen === MAP) {
        // Peta item + checklist
        content = (
            <GameMap
                key={gameId}
                gameId={gameId}
                progress={progress}
                guideProgress={guide}
                itemProgress={items}
                mapData={mapData}
                onItemsChange={setItems}
                onMapDataChange={setMapData}
                onTab={switchTab}
                onBack={() => setScreen(LIBRARY)}
                onNavigate={navigate}
            />
        );
    } else if (screen === PLAYTIME) {
        // Halaman jam bermain
        content = (
            <GamePlaytime
                key={gameId}
                gameId={gameId}
                progress={progress}
                guideProgress={guide}
                playtime={playtime}
                onPlaytimeChange={setPlaytime}
                onTab={switchTab}
                onBack={() => setScreen(LIBRARY)}
                onNavigate={navigate}
            />
        );
    } else if (screen === PLAYTIME_ALL) {
        // Ringkasan jam bermain semua game
        content = (
            <PlaytimeOverview
                playtime={playtime}
                onPlaytimeChange={setPlaytime}
                onOpenPlaytime={openPlaytime}
                onNavigate={navigate}
            />
        );
    } else if (screen === COMPARE) {
        // Halaman Compare Profiles
        content = (
            <CompareProfiles
                progress={progress}
                expandedGame=""
                onNavigate={navigate}
                onOpenGame={openGame}
            />
        );
    } else {
        // Halaman Library
        content = (
            <Library
                state={account === 'fresh' ? 'empty' : 'default'}
                progress={progress}
                playtime={playtime}
                onStopTimer={stopFromLibrary}
                onOpenPlaytime={openPlaytime}
                onOpenGame={openGame}
                onNavigate={navigate}
            />
        );
    }

    return (
        <>
            {content}
            {/* Pojok kanan bawah: pemutar mini stopwatch + tombol backup/cloud */}
            <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
                {playtime.active && (
                    <ActiveTimer
                        active={playtime.active}
                        hidden={
                            screen === PLAYTIME &&
                            gameId === playtime.active.gameId
                        }
                        onStop={stopFromLibrary}
                        onOpen={() => openPlaytime(playtime.active.gameId)}
                    />
                )}
                <BackupControls
                    progress={progress}
                    guide={guide}
                    items={items}
                    playtime={playtime}
                    mapData={mapData}
                    cloud={cloud}
                    onImport={handleImport}
                    onReset={handleReset}
                />
            </div>
        </>
    );
}
