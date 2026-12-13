import { Fragment, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Search } from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { Segmented } from '../shared/trophy/Controls';
import { GAMES, SEED_PROGRESS } from '../shared/trophy/data';
import { GameHeader } from '../shared/trophy/GameHeader';
import { guideFor, guideStats, SEED_GUIDE } from '../shared/trophy/guides';
import {
    groupByCategory,
    itemsFor,
    itemStats,
    regionsOf,
    SEED_ITEMS,
    toggleItem,
} from '../shared/trophy/items';

const EASE = [0.23, 1, 0.32, 1];

const DEFAULTS = {
    gameId: 'astro',
    hideCollected: false,
};

export default function GameItems(props) {
    const {
        gameId = DEFAULTS.gameId,
        hideCollected = DEFAULTS.hideCollected,
        progress = SEED_PROGRESS,
        guideProgress = SEED_GUIDE,
        itemProgress = SEED_ITEMS,
        onItemsChange,
        onTab,
        onBack,
        onNavigate,
    } = props;
    const game = GAMES.find((g) => g.id === gameId) ?? GAMES[0];
    const reduce = useReducedMotion();

    const [collected, setCollected] = useState(itemProgress);
    const [onlyLeft, setOnlyLeft] = useState(hideCollected);
    const [category, setCategory] = useState('all');
    const [query, setQuery] = useState('');
    const [region, setRegion] = useState('all');

    // Sinkronkan state dengan props saat render (bukan lewat useEffect).
    const [prevItems, setPrevItems] = useState(itemProgress);
    const [prevHide, setPrevHide] = useState(hideCollected);
    if (itemProgress !== prevItems) {
        setPrevItems(itemProgress);
        setCollected(itemProgress);
    }
    if (hideCollected !== prevHide) {
        setPrevHide(hideCollected);
        setOnlyLeft(hideCollected);
    }

    const items = itemsFor(game.id);
    const collectedSet = new Set(collected[game.id] ?? []);
    const stats = itemStats(items, collected[game.id]);
    const guide = guideStats(
        guideFor(game.id),
        guideProgress[game.id],
        progress[game.id],
    );
    const categories = [...new Set(items.map((i) => i.category))];
    const regions = regionsOf(items);

    const q = query.trim().toLowerCase();
    const visible = items.filter((it) => {
        if (category !== 'all' && it.category !== category) return false;
        if (region !== 'all' && it.region !== region) return false;
        if (onlyLeft && collectedSet.has(it.id)) return false;
        if (q && !(it.name + ' ' + it.description).toLowerCase().includes(q))
            return false;
        return true;
    });
    const groups = groupByCategory(visible);

    function commit(next) {
        setCollected(next);
        onItemsChange?.(next);
    }

    function tick(it) {
        commit(toggleItem(collected, game.id, it.id));
    }

    function setGroup(list, value) {
        const ids = new Set(collected[game.id] ?? []);
        list.forEach((it) => (value ? ids.add(it.id) : ids.delete(it.id)));
        commit({ ...collected, [game.id]: [...ids] });
    }

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            <GameHeader
                game={game}
                unlocked={progress[game.id]}
                tab="items"
                onTab={onTab}
                onBack={onBack}
                guide={{ done: guide.done, total: guide.total }}
                items={{ done: stats.done, total: stats.total }}
            />

            {/* Filters */}
            <div className="sticky top-16 z-20 border-b border-line bg-obsidian/80 backdrop-blur-xl">
                <div className="mx-auto flex max-w-310 flex-wrap items-center gap-2 px-4 py-3 sm:px-8">
                    <label className="relative flex h-9 w-full items-center sm:w-56">
                        <Search className="pointer-events-none absolute left-3 size-4 text-fg-subtle" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search items"
                            className="h-full w-full rounded-full border border-line bg-surface pl-9 pr-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright"
                        />
                    </label>
                    {categories.length > 1 &&
                        (categories.length <= 6 ? (
                            <Segmented
                                value={category}
                                options={['all', ...categories]}
                                onChange={setCategory}
                                render={(o) => (o === 'all' ? 'All' : o)}
                            />
                        ) : (
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                aria-label="Category"
                                className="h-9 max-w-56 rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none focus-visible:border-cobalt-bright"
                            >
                                <option value="all">All categories</option>
                                {categories.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                        ))}
                    {regions.length > 1 && (
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            aria-label="Region"
                            className="h-9 max-w-56 rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none focus-visible:border-cobalt-bright"
                        >
                            <option value="all">All regions</option>
                            {regions.map((r) => (
                                <option key={r} value={r}>
                                    {r}
                                </option>
                            ))}
                        </select>
                    )}
                    <button
                        type="button"
                        role="switch"
                        aria-checked={onlyLeft}
                        onClick={() => setOnlyLeft(!onlyLeft)}
                        className="ml-auto inline-flex h-9 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface pl-3 pr-1.5 text-sm text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                    >
                        Hide collected
                        <span
                            className={`relative h-5 w-9 rounded-full transition-colors duration-150 ease-out ${onlyLeft ? 'bg-cobalt' : 'bg-white/15'}`}
                        >
                            <span
                                className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-150 ease-out ${onlyLeft ? 'translate-x-4.5' : 'translate-x-0.5'}`}
                            />
                        </span>
                    </button>
                </div>
            </div>

            <main className="mx-auto flex max-w-310 flex-col gap-8 px-4 pb-24 pt-6 sm:px-8">
                {/* Overall progress */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-baseline justify-between">
                        <span className="text-sm text-fg-muted">
                            Items collected
                        </span>
                        <span className="text-sm font-semibold tabular-nums">
                            {stats.done} / {stats.total}
                        </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                            className="h-full rounded-full bg-cobalt-bright"
                            initial={false}
                            animate={{ width: `${stats.percent}%` }}
                            transition={{
                                duration: reduce ? 0 : 0.28,
                                ease: EASE,
                            }}
                        />
                    </div>
                </div>

                {items.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-fg-muted">
                        No items listed for this game yet. Add them in items.js.
                    </p>
                ) : groups.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-fg-muted">
                        No items match these filters.
                    </p>
                ) : (
                    groups.map(({ category: name, items: list }) => {
                        const doneInGroup = list.filter((it) =>
                            collectedSet.has(it.id),
                        ).length;
                        const allDone = doneInGroup === list.length;
                        const multiRegion =
                            new Set(list.map((x) => x.region ?? '')).size > 1;
                        return (
                            <section key={name} className="flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-3 px-1">
                                    <h2 className="text-lg font-semibold tracking-tight">
                                        {name}{' '}
                                        <span className="ml-1 text-sm font-normal text-fg-subtle tabular-nums">
                                            {doneInGroup}/{list.length}
                                        </span>
                                    </h2>
                                    <button
                                        type="button"
                                        onClick={() => setGroup(list, !allDone)}
                                        className="text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                                    >
                                        {allDone ? 'Clear all' : 'Check all'}
                                    </button>
                                </div>
                                <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
                                    {list.map((it, idx) => {
                                        const has = collectedSet.has(it.id);
                                        const startsRegion =
                                            multiRegion &&
                                            it.region &&
                                            (idx === 0 ||
                                                list[idx - 1].region !==
                                                    it.region);
                                        const inRegion = startsRegion
                                            ? list.filter(
                                                  (x) => x.region === it.region,
                                              )
                                            : [];
                                        return (
                                            <Fragment key={it.id}>
                                                {startsRegion && (
                                                    <li className="flex items-center justify-between bg-white/3 px-4 py-2 text-xs font-medium text-fg-muted sm:px-5">
                                                        <span>{it.region}</span>
                                                        <span className="tabular-nums text-fg-subtle">
                                                            {
                                                                inRegion.filter(
                                                                    (x) =>
                                                                        collectedSet.has(
                                                                            x.id,
                                                                        ),
                                                                ).length
                                                            }
                                                            /{inRegion.length}
                                                        </span>
                                                    </li>
                                                )}
                                                <li
                                                    className={
                                                        has ? 'bg-white/2' : ''
                                                    }
                                                >
                                                    <button
                                                        type="button"
                                                        role="checkbox"
                                                        aria-checked={has}
                                                        onClick={() => tick(it)}
                                                        className="flex w-full items-start gap-3.5 px-4 py-4 text-left transition-colors duration-150 ease-out hover:bg-white/3 sm:px-5"
                                                    >
                                                        <span
                                                            className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-150 ease-out ${
                                                                has
                                                                    ? 'border-white bg-white text-void'
                                                                    : 'border-line-strong'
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
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span
                                                                className={`block text-[15px] leading-snug ${has ? 'text-fg-muted line-through decoration-fg-subtle/60' : 'font-medium'}`}
                                                            >
                                                                {it.name}
                                                            </span>
                                                            {it.description && (
                                                                <span className="mt-1 block text-sm text-fg-subtle">
                                                                    {
                                                                        it.description
                                                                    }
                                                                </span>
                                                            )}
                                                        </span>
                                                    </button>
                                                </li>
                                            </Fragment>
                                        );
                                    })}
                                </ul>
                            </section>
                        );
                    })
                )}
            </main>
        </AppShell>
    );
}
