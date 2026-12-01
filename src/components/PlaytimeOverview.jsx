import { useState } from 'react';
import { Play, Search, Square } from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { PlatformTag, Segmented } from '../shared/trophy/Controls';
import { GAMES } from '../shared/trophy/data';
import {
    EMPTY_PLAYTIME,
    formatClock,
    formatDayLabel,
    formatDuration,
    lastNDaysSeconds,
    secondsByDate,
    startTimer,
    stopTimer,
    sumSeconds,
    summarizeGames,
} from '../shared/trophy/playtime';
import { useNow } from '../shared/trophy/useNow';

const SORTS = [
    { id: 'most', label: 'Most played' },
    { id: 'least', label: 'Least played' },
    { id: 'recent', label: 'Recently played' },
    { id: 'days', label: 'Most days played' },
    { id: 'title', label: 'Title (A–Z)' },
];

const COMPARATORS = {
    most: (a, b) => b.total - a.total,
    least: (a, b) => a.total - b.total,
    recent: (a, b) =>
        (b.lastDate ?? '').localeCompare(a.lastDate ?? '') || b.total - a.total,
    days: (a, b) => b.days - a.days || b.total - a.total,
    title: (a, b) => a.game.title.localeCompare(b.game.title),
};

export default function PlaytimeOverview(props) {
    const {
        playtime = EMPTY_PLAYTIME,
        onPlaytimeChange,
        onOpenPlaytime,
        onNavigate,
    } = props;
    const now = useNow();

    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('most');
    const [platform, setPlatform] = useState('All');
    const [showUnplayed, setShowUnplayed] = useState(false);

    const sessions = playtime.sessions;
    const active = playtime.active;
    const activeGame = active
        ? GAMES.find((g) => g.id === active.gameId)
        : null;

    // Ringkasan keseluruhan
    const total = sumSeconds(sessions);
    const week = lastNDaysSeconds(sessions, now);
    const daysPlayed = Object.keys(secondsByDate(sessions)).length;
    const all = summarizeGames(sessions, GAMES, now);
    const gamesPlayed = all.filter((r) => r.total > 0).length;
    const top = Math.max(0, ...all.map((r) => r.total));

    // Filter + sort
    const q = query.trim().toLowerCase();
    const rows = all
        .filter((r) => showUnplayed || r.total > 0)
        .filter((r) => platform === 'All' || r.game.platform === platform)
        .filter((r) => !q || r.game.title.toLowerCase().includes(q))
        .sort(COMPARATORS[sort]);

    function toggleTimer(gameId) {
        onPlaytimeChange?.(
            active?.gameId === gameId
                ? stopTimer(playtime)
                : startTimer(playtime, gameId),
        );
    }

    return (
        <AppShell active="playtime" onNavigate={onNavigate}>
            <main className="mx-auto flex max-w-310 flex-col gap-8 px-4 pb-24 pt-8 sm:px-8 sm:pt-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                            Playtime
                        </h1>
                        <p className="mt-1 text-fg-muted">
                            Hours across every game, tracked with the stopwatch.
                        </p>
                    </div>
                    {active && activeGame && (
                        <div className="flex items-center gap-2 rounded-full border border-line-strong bg-white/5 py-1 pl-3 pr-1 text-sm">
                            <span className="size-2 shrink-0 rounded-full bg-cobalt-bright" />
                            <span className="truncate text-fg-muted">
                                Playing {activeGame.title}
                            </span>
                            <span className="font-semibold tabular-nums">
                                {formatClock((now - active.startedAt) / 1000)}
                            </span>
                            <button
                                type="button"
                                onClick={() =>
                                    onPlaytimeChange?.(stopTimer(playtime))
                                }
                                aria-label="Stop and save session"
                                className="grid size-7 place-items-center rounded-full bg-cobalt text-white transition-colors duration-150 ease-out hover:bg-cobalt-bright"
                            >
                                <Square className="size-3.5" />
                            </button>
                        </div>
                    )}
                </div>

                <dl className="glass grid grid-cols-2 gap-x-4 gap-y-5 rounded-2xl p-5 sm:grid-cols-4">
                    <Stat
                        label="Total playtime"
                        value={formatDuration(total)}
                    />
                    <Stat label="Last 7 days" value={formatDuration(week)} />
                    <Stat label="Games played" value={`${gamesPlayed}`} />
                    <Stat label="Days played" value={`${daysPlayed}`} />
                </dl>

                {/* Search, filter, sort */}
                <div className="flex flex-wrap items-center gap-2">
                    <label className="relative flex h-9 w-full items-center sm:w-64">
                        <Search className="pointer-events-none absolute left-3 size-4 text-fg-subtle" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search games"
                            className="h-full w-full rounded-full border border-line bg-surface pl-9 pr-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright"
                        />
                    </label>
                    <Segmented
                        value={platform}
                        options={['All', 'PS5', 'PS4']}
                        onChange={setPlatform}
                    />
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        aria-label="Sort games"
                        className="h-9 rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none focus-visible:border-cobalt-bright"
                    >
                        {SORTS.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.label}
                            </option>
                        ))}
                    </select>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={showUnplayed}
                        onClick={() => setShowUnplayed(!showUnplayed)}
                        className="ml-auto inline-flex h-9 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface pl-3 pr-1.5 text-sm text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                    >
                        Show unplayed games
                        <span
                            className={`relative h-5 w-9 rounded-full transition-colors duration-150 ease-out ${showUnplayed ? 'bg-cobalt' : 'bg-white/15'}`}
                        >
                            <span
                                className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-150 ease-out ${showUnplayed ? 'translate-x-4.5' : 'translate-x-0.5'}`}
                            />
                        </span>
                    </button>
                </div>

                {rows.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-fg-muted">
                        {total === 0 && !q && platform === 'All'
                            ? 'No playtime recorded yet. Open a game and press Start playing on its Playtime tab.'
                            : 'No games match these filters.'}
                    </p>
                ) : (
                    <ul className="flex flex-col gap-3">
                        {rows.map((row) => {
                            const running = active?.gameId === row.game.id;
                            return (
                                <li
                                    key={row.game.id}
                                    className="glass flex items-center gap-3 rounded-2xl p-3 sm:gap-4 sm:p-4"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onOpenPlaytime?.(row.game.id)
                                        }
                                        className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
                                    >
                                        <img
                                            src={row.game.cover}
                                            alt=""
                                            className="aspect-3/4 w-12 shrink-0 rounded-lg object-cover sm:w-14"
                                        />
                                        <span className="min-w-0 flex-1">
                                            <span className="flex items-center gap-2">
                                                <PlatformTag
                                                    platform={row.game.platform}
                                                />
                                                <span className="truncate text-xs text-fg-subtle">
                                                    {running
                                                        ? 'Playing now'
                                                        : row.lastDate
                                                          ? `Last played ${formatDayLabel(row.lastDate)}`
                                                          : 'No playtime yet'}
                                                </span>
                                            </span>
                                            <span className="mt-1 block truncate font-semibold">
                                                {row.game.title}
                                            </span>
                                            <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/10">
                                                <span
                                                    className="block h-full rounded-full bg-cobalt-bright"
                                                    style={{
                                                        width: `${row.total > 0 && top > 0 ? Math.max(3, (row.total / top) * 100) : 0}%`,
                                                    }}
                                                />
                                            </span>
                                        </span>
                                        <span className="hidden shrink-0 gap-8 text-right text-sm tabular-nums md:flex">
                                            <span>
                                                <span className="block text-xs text-fg-subtle">
                                                    Last 7 days
                                                </span>
                                                {formatDuration(row.week)}
                                            </span>
                                            <span>
                                                <span className="block text-xs text-fg-subtle">
                                                    Days
                                                </span>
                                                {row.days}
                                            </span>
                                        </span>
                                        <span className="w-20 shrink-0 text-right text-base font-semibold tabular-nums sm:w-24">
                                            {formatDuration(row.total)}
                                        </span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => toggleTimer(row.game.id)}
                                        aria-label={
                                            running
                                                ? `Stop timer for ${row.game.title}`
                                                : `Start timer for ${row.game.title}`
                                        }
                                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-150 ease-out ${
                                            running
                                                ? 'bg-cobalt text-white hover:bg-cobalt-bright'
                                                : 'border border-line-strong text-fg hover:border-cobalt-bright hover:bg-cobalt/20'
                                        }`}
                                    >
                                        {running ? (
                                            <Square className="size-4" />
                                        ) : (
                                            <Play className="size-4" />
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </main>
        </AppShell>
    );
}

function Stat({ label, value }) {
    return (
        <div className="min-w-0">
            <dt className="text-xs text-fg-subtle">{label}</dt>
            <dd className="mt-0.5 text-lg font-semibold tabular-nums">
                {value}
            </dd>
        </div>
    );
}
