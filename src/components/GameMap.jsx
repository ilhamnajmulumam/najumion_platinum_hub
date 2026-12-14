import { Fragment, useEffect, useRef, useState } from 'react';
import {
    Check,
    MapPin,
    Minus,
    Move,
    Plus,
    RotateCcw,
    Search,
    Trash2,
    X,
} from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { Segmented } from '../shared/trophy/Controls';
import { GAMES, SEED_PROGRESS } from '../shared/trophy/data';
import { GameHeader } from '../shared/trophy/GameHeader';
import IconEditor from './IconEditor';
import IconGlyph from './IconGlyph';
import PublishPanel from './PublishPanel';
import { guideFor, guideStats, SEED_GUIDE } from '../shared/trophy/guides';
import {
    groupByCategory,
    itemsFor,
    regionsOf,
    SEED_ITEMS,
    toggleItem,
} from '../shared/trophy/items';
import {
    addArea,
    addMap,
    areasFor,
    DEFAULT_VIEW,
    EMPTY_MAPDATA,
    focusRect,
    focusView,
    luminance,
    mapsFor,
    normalizeImageSrc,
    panView,
    parseEmbedSrc,
    pinsFor,
    pointInRect,
    readableOn,
    removeArea,
    removeMap,
    removePin,
    resolveIcon,
    resolveSrc,
    setPin,
    zoomView,
} from '../shared/trophy/mapData';

const DEFAULTS = {
    gameId: 'astro',
};

const inputClass =
    'h-9 w-full rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright';
const pillButton =
    'inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong px-4 text-sm font-semibold text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20 disabled:opacity-50';
const iconButton =
    'grid size-8 shrink-0 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg disabled:opacity-40';

const clampPct = (v) => Math.min(100, Math.max(0, v));

const chipClass = (active) =>
    `inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm transition-colors duration-150 ease-out ${
        active
            ? 'border-cobalt-bright bg-cobalt/25 text-fg'
            : 'border-line text-fg-muted hover:text-fg'
    }`;

export default function GameMap(props) {
    const {
        gameId = DEFAULTS.gameId,
        progress = SEED_PROGRESS,
        guideProgress = SEED_GUIDE,
        itemProgress = SEED_ITEMS,
        mapData = EMPTY_MAPDATA,
        onItemsChange,
        onMapDataChange,
        onTab,
        onBack,
        onNavigate,
    } = props;
    const game = GAMES.find((g) => g.id === gameId) ?? GAMES[0];

    const items = itemsFor(game.id);
    const collected = new Set(itemProgress[game.id] ?? []);
    const guide = guideStats(
        guideFor(game.id),
        guideProgress[game.id],
        progress[game.id],
    );

    const maps = mapsFor(mapData, game.id);
    const pins = pinsFor(mapData, game.id);

    const [mapId, setMapId] = useState(null); // null = peta pertama
    const [view, setView] = useState(DEFAULT_VIEW);
    const [selectedId, setSelectedId] = useState(null);
    const [placingId, setPlacingId] = useState(null);
    const [hidePinsDone, setHidePinsDone] = useState(false);
    const [query, setQuery] = useState('');
    const [hideDone, setHideDone] = useState(false);
    const [region, setRegion] = useState('all');
    const [activeAreaId, setActiveAreaId] = useState(null);
    const [areaForm, setAreaForm] = useState(null); // null | { name }
    const [drawName, setDrawName] = useState(null); // string = sedang menggambar area
    const [showAreas, setShowAreas] = useState(true);
    const [adding, setAdding] = useState(false);
    const [newName, setNewName] = useState('');
    const [newSrc, setNewSrc] = useState('');
    const [newKind, setNewKind] = useState('image'); // 'image' | 'embed'
    const [addError, setAddError] = useState('');
    const [showRef, setShowRef] = useState(false);
    const [iconsOpen, setIconsOpen] = useState(false);
    const [publishOpen, setPublishOpen] = useState(false);
    const [refId, setRefId] = useState(null);
    const frameRef = useRef(null);
    const stageRef = useRef(null);

    const current = maps.find((m) => m.id === mapId) ?? maps[0] ?? null;
    const isEmbed = current?.kind === 'embed';
    const iconOf = (it) => resolveIcon(mapData, game.id, it);
    // Peta embed bisa dipakai sebagai referensi di samping peta gambar sendiri
    const refMaps = maps.filter((m) => m.kind === 'embed');
    const refMap = refMaps.find((m) => m.id === refId) ?? refMaps[0] ?? null;

    // Batalkan mode menempatkan pin / menggambar area dengan Esc
    const busy = Boolean(placingId) || drawName !== null;
    useEffect(() => {
        if (!busy) return;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setPlacingId(null);
                setDrawName(null);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [busy]);

    /* ---------- aksi ---------- */

    const commitMap = (next) => onMapDataChange?.(next);

    function dims() {
        const s = stageRef.current;
        return { w: s?.offsetWidth ?? 0, h: s?.offsetHeight ?? 0 };
    }

    function selectMap(id) {
        setMapId(id);
        setView(DEFAULT_VIEW);
        setPlacingId(null);
        setActiveAreaId(null);
        setAreaForm(null);
        setDrawName(null);
    }

    function tick(item) {
        onItemsChange?.(toggleItem(itemProgress, game.id, item.id));
    }

    function zoomAt(q, factor) {
        const d = dims();
        setView((v) => zoomView(v, q, factor, d));
    }

    function pan(dx, dy) {
        const d = dims();
        setView((v) => panView(v, dx, dy, d));
    }

    function place(x, y) {
        if (!placingId || !current) return;
        commitMap(
            setPin(mapData, game.id, placingId, { map: current.id, x, y }),
        );
        setSelectedId(placingId);
        setPlacingId(null);
    }

    function locate(item) {
        const pin = pins[item.id];
        if (!pin) return;
        setSelectedId(item.id);
        setPlacingId(null);
        if (pin.map !== current?.id) {
            setMapId(pin.map);
            setView(DEFAULT_VIEW);
        } else {
            setView(focusView(pin, dims()));
        }
    }

    function submitMap() {
        const name = newName.trim();
        let src = newSrc.trim();
        if (!name || !src) return;
        if (newKind === 'embed') {
            src = parseEmbedSrc(src);
            if (!src) {
                setAddError(
                    'Could not find a valid https:// address in that embed code.',
                );
                return;
            }
        } else {
            const checked = normalizeImageSrc(src);
            if (checked.error) {
                setAddError(checked.error);
                return;
            }
            src = checked.src;
        }
        const { data, id } = addMap(mapData, game.id, {
            name,
            src,
            kind: newKind,
        });
        commitMap(data);
        selectMap(id);
        setNewName('');
        setNewSrc('');
        setNewKind('image');
        setAddError('');
        setAdding(false);
    }

    function deleteMap() {
        if (!current || current.builtin) return;
        if (
            !window.confirm(
                `Delete the map "${current.name}" and the pins placed on it? Collected items are not affected.`,
            )
        )
            return;
        commitMap(removeMap(mapData, game.id, current.id));
        selectMap(null);
    }

    function frameDims() {
        const f = frameRef.current;
        return { w: f?.clientWidth ?? 0, h: f?.clientHeight ?? 0 };
    }

    function chooseArea(area) {
        setPlacingId(null);
        if (!area) {
            setActiveAreaId(null);
            setView(DEFAULT_VIEW);
            return;
        }
        setActiveAreaId(area.id);
        setView(focusRect(area, dims(), frameDims()));
    }

    function startDraw() {
        const name = areaForm?.name.trim();
        if (!name) return;
        setDrawName(name);
        setAreaForm(null);
        setPlacingId(null);
    }

    function drawArea(rect) {
        if (!current || drawName === null) return;
        const { data, id } = addArea(mapData, game.id, {
            map: current.id,
            name: drawName,
            ...rect,
        });
        commitMap(data);
        setDrawName(null);
        setActiveAreaId(id);
        setView(focusRect(rect, dims(), frameDims()));
    }

    function deleteArea(area) {
        if (
            !window.confirm(
                `Delete the area "${area.name}"? Pins and checkmarks are not affected.`,
            )
        )
            return;
        commitMap(removeArea(mapData, game.id, area.id));
        setActiveAreaId(null);
        setView(DEFAULT_VIEW);
    }

    /* ---------- turunan ---------- */

    const q = query.trim().toLowerCase();

    const areas = current ? areasFor(mapData, game.id, current.id) : [];
    const activeArea = areas.find((a) => a.id === activeAreaId) ?? null;
    const inArea = (it, area) =>
        pins[it.id]?.map === current?.id && pointInRect(pins[it.id], area);
    const areaStats = (area) => {
        const inside = items.filter((it) => inArea(it, area));
        return {
            done: inside.filter((it) => collected.has(it.id)).length,
            total: inside.length,
        };
    };

    const regions = regionsOf(items);
    const listItems = items.filter(
        (it) =>
            (region === 'all' || it.region === region) &&
            (!activeArea || inArea(it, activeArea)) &&
            (!hideDone || !collected.has(it.id)) &&
            (!q || (it.name + ' ' + it.description).toLowerCase().includes(q)),
    );
    const groups = groupByCategory(listItems);

    const onThisMap = current
        ? items.filter((it) => pins[it.id]?.map === current.id)
        : [];
    const doneHere = onThisMap.filter((it) => collected.has(it.id)).length;
    const unplaced = items.filter((it) => !pins[it.id]).length;
    const visiblePins = onThisMap
        .filter((it) => !(hidePinsDone && collected.has(it.id)))
        .map((it) => ({ item: it, x: pins[it.id].x, y: pins[it.id].y }));

    const selected = items.find((it) => it.id === selectedId) ?? null;
    const placingItem = items.find((it) => it.id === placingId) ?? null;
    const mapName = (id) =>
        maps.find((m) => m.id === id)?.name ?? 'another map';

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            <GameHeader
                game={game}
                unlocked={progress[game.id]}
                tab="map"
                onTab={onTab}
                onBack={onBack}
                guide={{ done: guide.done, total: guide.total }}
            />

            <main className="mx-auto grid max-w-310 gap-8 px-4 pb-24 pt-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
                {/* ---------- Peta ---------- */}
                <section className="flex min-w-0 flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        {maps.length > 1 && current && (
                            <Segmented
                                value={current.id}
                                options={maps.map((m) => m.id)}
                                onChange={selectMap}
                                render={(id) => mapName(id)}
                            />
                        )}
                        {current && !isEmbed && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Zoom out"
                                    onClick={() =>
                                        zoomAt({ x: 0, y: 0 }, 1 / 1.4)
                                    }
                                    className={iconButton}
                                >
                                    <Minus className="size-4" />
                                </button>
                                <span className="w-12 text-center text-sm tabular-nums text-fg-muted">
                                    {Math.round(view.scale * 100)}%
                                </span>
                                <button
                                    type="button"
                                    aria-label="Zoom in"
                                    onClick={() => zoomAt({ x: 0, y: 0 }, 1.4)}
                                    className={iconButton}
                                >
                                    <Plus className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Fit map"
                                    onClick={() => setView(DEFAULT_VIEW)}
                                    className={iconButton}
                                >
                                    <RotateCcw className="size-4" />
                                </button>
                                <label className="ml-auto inline-flex items-center gap-2 text-sm text-fg-muted">
                                    <input
                                        type="checkbox"
                                        checked={hidePinsDone}
                                        onChange={(e) =>
                                            setHidePinsDone(e.target.checked)
                                        }
                                        className="size-4 accent-cobalt"
                                    />
                                    Hide collected pins
                                </label>
                            </>
                        )}
                        {items.length > 0 && (
                            <button
                                type="button"
                                aria-pressed={iconsOpen}
                                onClick={() => setIconsOpen(!iconsOpen)}
                                className={chipClass(iconsOpen)}
                            >
                                Icons
                            </button>
                        )}
                        {maps.length > 0 && (
                            <button
                                type="button"
                                aria-pressed={publishOpen}
                                onClick={() => setPublishOpen(!publishOpen)}
                                className={chipClass(publishOpen)}
                            >
                                Publish
                            </button>
                        )}
                        {current && !isEmbed && refMap && (
                            <button
                                type="button"
                                aria-pressed={showRef}
                                onClick={() => setShowRef(!showRef)}
                                className={chipClass(showRef)}
                            >
                                Reference map
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setAdding(!adding)}
                            className={`${pillButton} ${current ? '' : 'ml-auto'}`}
                        >
                            <Plus className="size-4" /> Add map
                        </button>
                        {current && !current.builtin && (
                            <button
                                type="button"
                                onClick={deleteMap}
                                aria-label="Delete this map"
                                className={`${iconButton} hover:text-danger`}
                            >
                                <Trash2 className="size-4" />
                            </button>
                        )}
                    </div>

                    {iconsOpen && (
                        <IconEditor
                            gameId={game.id}
                            items={items}
                            mapData={mapData}
                            onChange={commitMap}
                            onClose={() => setIconsOpen(false)}
                        />
                    )}

                    {publishOpen && (
                        <PublishPanel
                            gameId={game.id}
                            mapData={mapData}
                            onClose={() => setPublishOpen(false)}
                        />
                    )}

                    {adding && (
                        <div className="glass flex flex-col gap-3 rounded-2xl p-4">
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    aria-pressed={newKind === 'image'}
                                    onClick={() => {
                                        setNewKind('image');
                                        setAddError('');
                                    }}
                                    className={chipClass(newKind === 'image')}
                                >
                                    Image
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={newKind === 'embed'}
                                    onClick={() => {
                                        setNewKind('embed');
                                        setAddError('');
                                    }}
                                    className={chipClass(newKind === 'embed')}
                                >
                                    Embed from a website
                                </button>
                            </div>
                            <input
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                placeholder="Map name, e.g. Overworld"
                                className={inputClass}
                            />
                            {newKind === 'image' ? (
                                <>
                                    <input
                                        value={newSrc}
                                        onChange={(e) => {
                                            setNewSrc(e.target.value);
                                            setAddError('');
                                        }}
                                        placeholder="Image URL, or a file in public/, e.g. maps/overworld.jpg"
                                        className={inputClass}
                                    />
                                    <p className="text-xs text-fg-subtle">
                                        Put image files in{' '}
                                        <code className="text-fg-muted">
                                            public/maps/
                                        </code>{' '}
                                        and type{' '}
                                        <code className="text-fg-muted">
                                            maps/name.jpg
                                        </code>
                                        . A link to another website only works
                                        if that site allows its images to be
                                        shown elsewhere.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <textarea
                                        rows={3}
                                        value={newSrc}
                                        onChange={(e) => {
                                            setNewSrc(e.target.value);
                                            setAddError('');
                                        }}
                                        placeholder={
                                            'Paste the embed code (<iframe src="https://…">) or the embed address'
                                        }
                                        className="w-full rounded-2xl border border-line bg-surface p-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright"
                                    />
                                    <p className="text-xs text-fg-subtle">
                                        Use only the embed code a website
                                        officially offers (for example the Share
                                        → Embed option on wand.com). An embedded
                                        map is shown inside this page, but pins
                                        and areas are not available on it. You
                                        can still tick items in the list.
                                    </p>
                                </>
                            )}
                            {addError && (
                                <p role="alert" className="text-xs text-danger">
                                    {addError}
                                </p>
                            )}
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={submitMap}
                                    disabled={!newName.trim() || !newSrc.trim()}
                                    className={pillButton}
                                >
                                    Add map
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setAdding(false);
                                        setAddError('');
                                    }}
                                    className={pillButton}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    {current && !isEmbed && (
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                aria-pressed={!activeArea}
                                onClick={() => chooseArea(null)}
                                className={chipClass(!activeArea)}
                            >
                                All
                            </button>
                            {areas.map((a) => {
                                const st = areaStats(a);
                                return (
                                    <button
                                        key={a.id}
                                        type="button"
                                        aria-pressed={a.id === activeAreaId}
                                        onClick={() => chooseArea(a)}
                                        className={chipClass(
                                            a.id === activeAreaId,
                                        )}
                                    >
                                        {a.name}
                                        <span className="tabular-nums text-fg-subtle">
                                            {st.done}/{st.total}
                                        </span>
                                    </button>
                                );
                            })}
                            <button
                                type="button"
                                onClick={() =>
                                    setAreaForm(areaForm ? null : { name: '' })
                                }
                                className={`${pillButton} h-8 px-3 font-medium`}
                            >
                                <Plus className="size-4" /> Add area
                            </button>
                            {activeArea && !activeArea.builtin && (
                                <button
                                    type="button"
                                    onClick={() => deleteArea(activeArea)}
                                    aria-label={`Delete the area ${activeArea.name}`}
                                    className={`${iconButton} hover:text-danger`}
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            )}
                            {areas.length > 0 && (
                                <label className="ml-auto inline-flex items-center gap-2 text-sm text-fg-muted">
                                    <input
                                        type="checkbox"
                                        checked={showAreas}
                                        onChange={(e) =>
                                            setShowAreas(e.target.checked)
                                        }
                                        className="size-4 accent-cobalt"
                                    />
                                    Show area outlines
                                </label>
                            )}
                        </div>
                    )}

                    {areaForm && (
                        <div className="glass flex flex-col gap-3 rounded-2xl p-4">
                            <input
                                value={areaForm.name}
                                onChange={(e) =>
                                    setAreaForm({ name: e.target.value })
                                }
                                placeholder="Area name, e.g. Westminster"
                                className={inputClass}
                            />
                            <p className="text-xs text-fg-subtle">
                                After you press Draw, drag a rectangle around
                                that part of the map. You can then jump to it
                                with one click, and the item list shows only
                                what is inside it.
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={startDraw}
                                    disabled={!areaForm.name.trim()}
                                    className={pillButton}
                                >
                                    Draw on map
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setAreaForm(null)}
                                    className={pillButton}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    {drawName !== null && (
                        <div
                            role="status"
                            className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm"
                        >
                            <span>
                                Drag a rectangle around{' '}
                                <strong className="font-semibold">
                                    {drawName}
                                </strong>{' '}
                                on the map.
                            </span>
                            <button
                                type="button"
                                onClick={() => setDrawName(null)}
                                className="font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                            >
                                Cancel (Esc)
                            </button>
                        </div>
                    )}

                    {placingItem && (
                        <div
                            role="status"
                            className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm"
                        >
                            <span>
                                Click on the map to place{' '}
                                <strong className="font-semibold">
                                    {placingItem.name}
                                </strong>
                                .
                            </span>
                            <button
                                type="button"
                                onClick={() => setPlacingId(null)}
                                className="font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                            >
                                Cancel (Esc)
                            </button>
                        </div>
                    )}

                    {current ? (
                        <>
                            {isEmbed ? (
                                <EmbedViewer
                                    key={current.id}
                                    src={current.src}
                                    title={current.name}
                                />
                            ) : (
                                <MapViewer
                                    key={current.id}
                                    src={resolveSrc(current.src)}
                                    pins={visiblePins}
                                    selectedId={selectedId}
                                    collected={collected}
                                    placing={Boolean(placingId)}
                                    drawing={drawName !== null}
                                    iconOf={iconOf}
                                    areas={areas}
                                    showAreas={showAreas}
                                    activeAreaId={activeAreaId}
                                    onDrawArea={drawArea}
                                    view={view}
                                    frameRef={frameRef}
                                    stageRef={stageRef}
                                    onZoomAt={zoomAt}
                                    onPan={pan}
                                    onPlace={place}
                                    onSelect={setSelectedId}
                                    onClear={() => setSelectedId(null)}
                                />
                            )}
                            {isEmbed ? (
                                <p className="px-1 text-sm text-fg-muted">
                                    This map is embedded from another website.
                                    Pins and areas are not available here, but
                                    you can still tick items in the list. Ticks
                                    made inside the embedded map are separate
                                    from this list.
                                </p>
                            ) : (
                                <p className="px-1 text-sm text-fg-muted">
                                    <span className="tabular-nums text-fg">
                                        {doneHere}/{onThisMap.length}
                                    </span>{' '}
                                    collected on this map ·{' '}
                                    <span className="tabular-nums">
                                        {unplaced}
                                    </span>{' '}
                                    item
                                    {unplaced === 1 ? '' : 's'} not placed yet
                                </p>
                            )}

                            {showRef && !isEmbed && refMap && (
                                <div className="flex flex-col gap-2">
                                    {refMaps.length > 1 && (
                                        <select
                                            value={refMap.id}
                                            onChange={(e) =>
                                                setRefId(e.target.value)
                                            }
                                            aria-label="Reference map"
                                            className={inputClass}
                                        >
                                            {refMaps.map((m) => (
                                                <option key={m.id} value={m.id}>
                                                    {m.name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                    <EmbedViewer
                                        key={refMap.id}
                                        src={refMap.src}
                                        title={`${refMap.name} (reference)`}
                                        heightClass="h-[45vh]"
                                    />
                                    <p className="px-1 text-xs text-fg-subtle">
                                        Use this only to see where an item is,
                                        then place your own pin on the map
                                        above. Its pins cannot be hidden or
                                        copied into this app.
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-fg-muted">
                            No map for this game yet. Press Add map and give it
                            an image, then place your items on it.
                        </p>
                    )}

                    {selected && (
                        <div className="glass flex flex-col gap-3 rounded-2xl p-4">
                            <div className="flex items-start gap-3">
                                <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={collected.has(selected.id)}
                                    aria-label={`Mark ${selected.name} as collected`}
                                    onClick={() => tick(selected)}
                                    className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-150 ease-out ${
                                        collected.has(selected.id)
                                            ? 'border-white bg-white text-void'
                                            : 'border-line-strong hover:border-cobalt-bright'
                                    }`}
                                >
                                    {collected.has(selected.id) && (
                                        <Check
                                            className="size-4"
                                            strokeWidth={3}
                                        />
                                    )}
                                </button>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs text-fg-subtle">
                                        {selected.category}
                                    </p>
                                    <p className="font-semibold">
                                        {selected.name}
                                    </p>
                                    {selected.description && (
                                        <p className="mt-1 text-sm text-fg-muted">
                                            {selected.description}
                                        </p>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    aria-label="Close details"
                                    onClick={() => setSelectedId(null)}
                                    className={iconButton}
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* ---------- Daftar item ---------- */}
                <aside className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-6 lg:self-start">
                    <div className="flex items-center gap-2">
                        <label className="relative flex h-9 min-w-0 flex-1 items-center">
                            <Search className="pointer-events-none absolute left-3 size-4 text-fg-subtle" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search items"
                                className={`${inputClass} pl-9`}
                            />
                        </label>
                        <label className="inline-flex shrink-0 items-center gap-2 text-sm text-fg-muted">
                            <input
                                type="checkbox"
                                checked={hideDone}
                                onChange={(e) => setHideDone(e.target.checked)}
                                className="size-4 accent-cobalt"
                            />
                            Hide done
                        </label>
                    </div>

                    {regions.length > 1 && (
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            aria-label="Region"
                            className={`${inputClass}`}
                        >
                            <option value="all">All regions</option>
                            {regions.map((r) => (
                                <option key={r} value={r}>
                                    {r}
                                </option>
                            ))}
                        </select>
                    )}

                    {activeArea && (
                        <p className="px-1 text-xs text-fg-subtle">
                            Showing items in{' '}
                            <span className="text-fg-muted">
                                {activeArea.name}
                            </span>
                            .{' '}
                            <button
                                type="button"
                                onClick={() => chooseArea(null)}
                                className="font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                            >
                                Show all
                            </button>
                        </p>
                    )}

                    {items.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-line-strong px-4 py-10 text-center text-sm text-fg-muted">
                            This game has no items yet. Add them in items.js and
                            they will show up here.
                        </p>
                    ) : groups.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-line-strong px-4 py-10 text-center text-sm text-fg-muted">
                            No items match these filters.
                        </p>
                    ) : (
                        <div className="flex max-h-[75vh] flex-col gap-4 overflow-y-auto pr-1">
                            {groups.map(({ category, items: list }) => (
                                <section
                                    key={category}
                                    className="flex flex-col gap-2"
                                >
                                    <h2 className="px-1 text-sm font-semibold">
                                        {category}{' '}
                                        <span className="ml-1 font-normal text-fg-subtle tabular-nums">
                                            {
                                                list.filter((it) =>
                                                    collected.has(it.id),
                                                ).length
                                            }
                                            /{list.length}
                                        </span>
                                    </h2>
                                    <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
                                        {list.map((it, idx) => {
                                            const has = collected.has(it.id);
                                            const pin = pins[it.id];
                                            const here =
                                                pin && pin.map === current?.id;
                                            const ic = iconOf(it);
                                            const startsRegion =
                                                it.region &&
                                                list.some(
                                                    (x) =>
                                                        x.region !==
                                                        list[0].region,
                                                ) &&
                                                (idx === 0 ||
                                                    list[idx - 1].region !==
                                                        it.region);
                                            const inRegion = startsRegion
                                                ? list.filter(
                                                      (x) =>
                                                          x.region ===
                                                          it.region,
                                                  )
                                                : [];
                                            return (
                                                <Fragment key={it.id}>
                                                    {startsRegion && (
                                                        <li className="flex items-center justify-between bg-white/3 px-3 py-1.5 text-xs font-medium text-fg-muted">
                                                            <span>
                                                                {it.region}
                                                            </span>
                                                            <span className="tabular-nums text-fg-subtle">
                                                                {
                                                                    inRegion.filter(
                                                                        (x) =>
                                                                            collected.has(
                                                                                x.id,
                                                                            ),
                                                                    ).length
                                                                }
                                                                /
                                                                {
                                                                    inRegion.length
                                                                }
                                                            </span>
                                                        </li>
                                                    )}
                                                    <li
                                                        className={`flex items-start gap-2.5 px-3 py-2.5 ${it.id === selectedId ? 'bg-cobalt/15' : ''}`}
                                                    >
                                                        <button
                                                            type="button"
                                                            role="checkbox"
                                                            aria-checked={has}
                                                            aria-label={`Mark ${it.name} as collected`}
                                                            onClick={() =>
                                                                tick(it)
                                                            }
                                                            className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-150 ease-out ${
                                                                has
                                                                    ? 'border-white bg-white text-void'
                                                                    : 'border-line-strong hover:border-cobalt-bright'
                                                            }`}
                                                        >
                                                            {has && (
                                                                <Check
                                                                    className="size-3.5"
                                                                    strokeWidth={
                                                                        3
                                                                    }
                                                                />
                                                            )}
                                                        </button>
                                                        <span
                                                            aria-hidden
                                                            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    ic.color,
                                                            }}
                                                        >
                                                            <IconGlyph
                                                                spec={ic}
                                                                color={readableOn(
                                                                    ic.color,
                                                                )}
                                                                className="size-3"
                                                            />
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                pin
                                                                    ? locate(it)
                                                                    : setSelectedId(
                                                                          it.id,
                                                                      )
                                                            }
                                                            className="min-w-0 flex-1 text-left"
                                                        >
                                                            <span
                                                                className={`block text-sm leading-snug ${has ? 'text-fg-muted line-through decoration-fg-subtle/60' : 'font-medium'}`}
                                                            >
                                                                {it.name}
                                                            </span>
                                                            <span className="mt-0.5 block text-xs text-fg-subtle">
                                                                {pin
                                                                    ? here
                                                                        ? 'Placed on this map'
                                                                        : `On ${mapName(pin.map)}`
                                                                    : 'Not placed yet'}
                                                            </span>
                                                        </button>
                                                        <div className="flex shrink-0 items-center">
                                                            {pin ? (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        aria-label={`Show ${it.name} on the map`}
                                                                        title="Show on map"
                                                                        onClick={() =>
                                                                            locate(
                                                                                it,
                                                                            )
                                                                        }
                                                                        className={
                                                                            iconButton
                                                                        }
                                                                    >
                                                                        <MapPin className="size-4" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        aria-label={`Move the pin of ${it.name}`}
                                                                        title="Move pin"
                                                                        disabled={
                                                                            !current ||
                                                                            isEmbed
                                                                        }
                                                                        onClick={() =>
                                                                            setPlacingId(
                                                                                it.id,
                                                                            )
                                                                        }
                                                                        className={
                                                                            iconButton
                                                                        }
                                                                    >
                                                                        <Move className="size-4" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        aria-label={`Remove the pin of ${it.name}`}
                                                                        title="Remove pin"
                                                                        onClick={() =>
                                                                            commitMap(
                                                                                removePin(
                                                                                    mapData,
                                                                                    game.id,
                                                                                    it.id,
                                                                                ),
                                                                            )
                                                                        }
                                                                        className={`${iconButton} hover:text-danger`}
                                                                    >
                                                                        <X className="size-4" />
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <button
                                                                    type="button"
                                                                    disabled={
                                                                        !current ||
                                                                        isEmbed
                                                                    }
                                                                    title={
                                                                        isEmbed
                                                                            ? 'Pins are not available on an embedded map'
                                                                            : current
                                                                              ? 'Place on map'
                                                                              : 'Add a map first'
                                                                    }
                                                                    onClick={() => {
                                                                        setSelectedId(
                                                                            it.id,
                                                                        );
                                                                        setPlacingId(
                                                                            it.id,
                                                                        );
                                                                    }}
                                                                    className="inline-flex h-8 items-center gap-1 rounded-full border border-line-strong px-2.5 text-xs font-medium text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20 disabled:opacity-40"
                                                                >
                                                                    <MapPin className="size-3.5" />{' '}
                                                                    Place
                                                                </button>
                                                            )}
                                                        </div>
                                                    </li>
                                                </Fragment>
                                            );
                                        })}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    )}
                </aside>
            </main>
        </AppShell>
    );
}

/* ====================== Peta yang bisa di-zoom dan digeser ====================== */

function MapViewer({
    src,
    pins,
    selectedId,
    collected,
    placing,
    drawing,
    iconOf,
    areas,
    showAreas,
    activeAreaId,
    view,
    frameRef,
    stageRef,
    onZoomAt,
    onPan,
    onPlace,
    onSelect,
    onClear,
    onDrawArea,
}) {
    const [ratio, setRatio] = useState(null);
    const [failed, setFailed] = useState(false);
    const [draft, setDraft] = useState(null);
    const drag = useRef(null);
    const wheelRef = useRef(null);
    const r = ratio ?? 4 / 3;

    // Roda mouse = zoom di titik kursor (listener non-pasif agar halaman tidak ikut scroll)
    useEffect(() => {
        wheelRef.current = (e) => {
            const rect = frameRef.current.getBoundingClientRect();
            onZoomAt(
                {
                    x: e.clientX - rect.left - rect.width / 2,
                    y: e.clientY - rect.top - rect.height / 2,
                },
                e.deltaY < 0 ? 1.15 : 1 / 1.15,
            );
        };
    });
    useEffect(() => {
        const el = frameRef.current;
        if (!el) return;
        const handler = (e) => {
            e.preventDefault();
            wheelRef.current?.(e);
        };
        el.addEventListener('wheel', handler, { passive: false });
        return () => el.removeEventListener('wheel', handler);
    }, [frameRef]);

    // Posisi pointer sebagai persen dari panggung peta (memperhitungkan zoom/geser)
    function toPct(e) {
        const rect = stageRef.current.getBoundingClientRect();
        return {
            x: clampPct(((e.clientX - rect.left) / rect.width) * 100),
            y: clampPct(((e.clientY - rect.top) / rect.height) * 100),
        };
    }

    function onPointerDown(e) {
        if (e.button !== 0 || e.target.closest('[data-pin]')) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        if (drawing) {
            const p = toPct(e);
            drag.current = { draw: true, sx: p.x, sy: p.y };
            setDraft({ x: p.x, y: p.y, w: 0, h: 0 });
            return;
        }
        drag.current = { x: e.clientX, y: e.clientY, moved: false };
    }

    function onPointerMove(e) {
        const d = drag.current;
        if (!d) return;
        if (d.draw) {
            const p = toPct(e);
            setDraft({
                x: Math.min(d.sx, p.x),
                y: Math.min(d.sy, p.y),
                w: Math.abs(p.x - d.sx),
                h: Math.abs(p.y - d.sy),
            });
            return;
        }
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) < 4) return;
        d.moved = true;
        d.x = e.clientX;
        d.y = e.clientY;
        onPan(dx, dy);
    }

    function onPointerUp(e) {
        const d = drag.current;
        drag.current = null;
        if (d?.draw) {
            const p = toPct(e);
            const rect = {
                x: Math.min(d.sx, p.x),
                y: Math.min(d.sy, p.y),
                w: Math.abs(p.x - d.sx),
                h: Math.abs(p.y - d.sy),
            };
            setDraft(null);
            if (rect.w >= 2 && rect.h >= 2) onDrawArea(rect);
            return;
        }
        if (!d || d.moved) return;
        if (placing) {
            const rect = stageRef.current.getBoundingClientRect();
            onPlace(
                clampPct(((e.clientX - rect.left) / rect.width) * 100),
                clampPct(((e.clientY - rect.top) / rect.height) * 100),
            );
        } else {
            onClear();
        }
    }

    return (
        <div
            ref={frameRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
                drag.current = null;
                setDraft(null);
            }}
            className={`relative h-[65vh] touch-none select-none overflow-hidden rounded-2xl border border-line bg-black/30 ${
                placing || drawing
                    ? 'cursor-crosshair'
                    : 'cursor-grab active:cursor-grabbing'
            }`}
        >
            <div className="absolute inset-0 flex items-center justify-center">
                <div
                    ref={stageRef}
                    className="relative shrink-0"
                    style={{
                        width: `min(100%, calc(65vh * ${r}))`,
                        aspectRatio: String(r),
                        transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
                        transformOrigin: 'center',
                    }}
                >
                    <img
                        src={src}
                        alt=""
                        draggable={false}
                        onLoad={(e) =>
                            setRatio(
                                e.currentTarget.naturalWidth /
                                    e.currentTarget.naturalHeight,
                            )
                        }
                        onError={() => setFailed(true)}
                        className="absolute inset-0 size-full"
                    />
                    {showAreas &&
                        areas.map((a) => (
                            <div
                                key={a.id}
                                aria-hidden
                                className={`pointer-events-none absolute border-dashed ${
                                    a.id === activeAreaId
                                        ? 'border-cobalt-bright bg-cobalt/10'
                                        : 'border-white/50'
                                }`}
                                style={{
                                    left: `${a.x}%`,
                                    top: `${a.y}%`,
                                    width: `${a.w}%`,
                                    height: `${a.h}%`,
                                    borderWidth: `${1.5 / view.scale}px`,
                                }}
                            >
                                <span
                                    className="absolute left-0 top-0 origin-top-left whitespace-nowrap rounded-br bg-black/65 px-1.5 py-0.5 text-xs text-white"
                                    style={{
                                        transform: `scale(${1 / view.scale})`,
                                    }}
                                >
                                    {a.name}
                                </span>
                            </div>
                        ))}
                    {draft && (
                        <div
                            aria-hidden
                            className="pointer-events-none absolute border-solid border-cobalt-bright bg-cobalt/20"
                            style={{
                                left: `${draft.x}%`,
                                top: `${draft.y}%`,
                                width: `${draft.w}%`,
                                height: `${draft.h}%`,
                                borderWidth: `${2 / view.scale}px`,
                            }}
                        />
                    )}
                    {pins.map(({ item, x, y }) => {
                        const has = collected.has(item.id);
                        const sel = item.id === selectedId;
                        const spec = iconOf(item);
                        return (
                            <button
                                key={item.id}
                                type="button"
                                data-pin
                                aria-label={`${item.name}${has ? ' (collected)' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelect(item.id);
                                }}
                                className="absolute"
                                style={{
                                    left: `${x}%`,
                                    top: `${y}%`,
                                    transform: `translate(-50%, -100%) scale(${1 / view.scale})`,
                                    transformOrigin: '50% 100%',
                                }}
                            >
                                <span
                                    className={`relative grid size-7 place-items-center rounded-full border-2 shadow-lg transition-colors duration-150 ease-out ${
                                        has
                                            ? 'border-white bg-white'
                                            : 'border-white/80'
                                    } ${sel ? 'ring-4 ring-cobalt-bright/60' : ''}`}
                                    style={
                                        has
                                            ? undefined
                                            : { backgroundColor: spec.color }
                                    }
                                >
                                    <IconGlyph
                                        spec={spec}
                                        color={
                                            has
                                                ? luminance(spec.color) > 0.85
                                                    ? '#111827'
                                                    : spec.color
                                                : readableOn(spec.color)
                                        }
                                    />
                                    {has && (
                                        <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-cobalt text-white ring-2 ring-white">
                                            <Check
                                                className="size-3"
                                                strokeWidth={3}
                                            />
                                        </span>
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
            {failed && (
                <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-fg-muted">
                    <div className="flex max-w-md flex-col gap-2">
                        <p>
                            The map image could not be loaded. Check that the
                            file exists in public/maps/ and was pushed to
                            GitHub.
                        </p>
                        <p className="break-all text-xs text-fg-subtle">
                            Tried: {src}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ====================== Peta tertanam (embed resmi dari situs lain) ====================== */

function EmbedViewer({ src, title, heightClass = 'h-[65vh]' }) {
    return (
        <div className="flex flex-col gap-2">
            <div
                className={`relative ${heightClass} overflow-hidden rounded-2xl border border-line bg-black/30`}
            >
                <iframe
                    src={src}
                    title={title}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    className="size-full border-0"
                />
            </div>
            <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
            >
                Open this map in a new tab
            </a>
        </div>
    );
}
