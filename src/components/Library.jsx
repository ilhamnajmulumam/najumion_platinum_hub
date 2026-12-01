import { useMemo, useState } from 'react';
import { ArrowRight, Clock, LayoutGrid, List, Plus } from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { PlatformTag, Segmented } from '../shared/trophy/Controls';
import { SEED_PROGRESS } from '../shared/trophy/data';
import { libraryStats } from '../shared/trophy/logic';
import PlaytimeSummary from './PlaytimeSummary';
import { ProgressBar } from '../shared/trophy/ProgressBar';
import { TierCounts } from '../shared/trophy/TierCounts';
import { TrophyIcon } from '../shared/trophy/TrophyIcon';

const DEFAULTS = {
    state: 'default',
    view: 'grid',
    platform: 'All',
    sort: 'recent',
};

export default function Library(props) {
    const {
        state = DEFAULTS.state,
        progress = SEED_PROGRESS,
        view: viewProp = DEFAULTS.view,
        platform: platformProp = DEFAULTS.platform,
        sort: sortProp = DEFAULTS.sort,
        playtime,
        onStopTimer,
        onOpenPlaytime,
        onOpenGame,
        onNavigate,
    } = props;
    const [view, setView] = useState(viewProp);
    const [platform, setPlatform] = useState(platformProp);
    const [sort, setSort] = useState(sortProp);

    // Sinkronkan state dengan props saat render (bukan lewat useEffect).
    const [prevView, setPrevView] = useState(viewProp);
    const [prevPlatform, setPrevPlatform] = useState(platformProp);
    const [prevSort, setPrevSort] = useState(sortProp);
    if (viewProp !== prevView) {
        setPrevView(viewProp);
        setView(viewProp);
    }
    if (platformProp !== prevPlatform) {
        setPrevPlatform(platformProp);
        setPlatform(platformProp);
    }
    if (sortProp !== prevSort) {
        setPrevSort(sortProp);
        setSort(sortProp);
    }

    const empty = state === 'empty';
    const stats = useMemo(
        () => libraryStats(empty ? {} : progress),
        [progress, empty],
    );
    const rows = useMemo(() => {
        const list = stats.per.filter(
            (g) => platform === 'All' || g.game.platform === platform,
        );
        if (sort === 'completion')
            return [...list].sort((a, b) => b.percent - a.percent);
        return list;
    }, [stats, platform, sort]);

    const next = stats.next;
    const totalEarned =
        stats.totals.gold +
        stats.totals.silver +
        stats.totals.bronze +
        stats.totals.platinum;

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            <main className="mx-auto flex max-w-310 flex-col gap-12 px-4 pb-20 pt-8 sm:px-8 sm:pt-10">
                {/* Hero: the game closest to its platinum, beside the account totals */}
                <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
                    {empty ? (
                        <div className="glass flex min-h-70 flex-col items-start justify-end gap-4 rounded-3xl p-6 sm:p-8">
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Start your trophy log
                            </h1>
                            <p className="max-w-md text-fg-muted">
                                Add the games you are playing and tick trophies
                                off as you earn them. Everything stays on this
                                device — no PSN sign-in.
                            </p>
                            <button
                                type="button"
                                className="mt-2 inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-cobalt-bright"
                            >
                                <Plus className="size-4" /> Add a game
                            </button>
                        </div>
                    ) : (
                        next && (
                            <button
                                type="button"
                                onClick={() => onOpenGame?.(next.game.id)}
                                className="group relative isolate flex min-h-75 overflow-hidden rounded-3xl border border-line text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-bright"
                            >
                                <img
                                    src={next.game.cover}
                                    alt=""
                                    className="absolute inset-0 -z-20 size-full object-cover object-[50%_30%] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_6_13/0.94)_0%,rgb(7_11_24/0.82)_45%,rgb(7_11_24/0.2)_100%)]" />
                                <div className="flex w-full max-w-xl flex-col justify-end gap-5 p-6 sm:p-8">
                                    <p className="text-sm font-medium text-cobalt-bright">
                                        Closest to Platinum
                                    </p>
                                    <div className="flex flex-col gap-2">
                                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                                            {next.game.title}
                                        </h1>
                                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-fg-muted">
                                            <span className="text-fg tabular-nums">
                                                {next.percent}% complete
                                            </span>
                                            <span className="text-fg-subtle">
                                                ·
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                                                <Clock className="size-4" /> ~
                                                {next.hoursLeft} h to Platinum
                                            </span>
                                        </p>
                                    </div>
                                    <ProgressBar
                                        value={next.percent}
                                        height={6}
                                    />
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <TierCounts
                                            counts={next.counts}
                                            size="md"
                                        />
                                        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-void transition-colors duration-150 ease-out group-hover:bg-platinum">
                                            Continue tracking{' '}
                                            <ArrowRight className="size-4" />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        )
                    )}

                    <aside className="glass flex flex-col rounded-3xl p-6">
                        <div className="flex items-center gap-3">
                            <TrophyIcon
                                tier="platinum"
                                size={40}
                                locked={stats.platinums === 0}
                            />
                            <div>
                                <p className="text-5xl font-semibold leading-none tabular-nums">
                                    {stats.platinums}
                                </p>
                                <p className="mt-1.5 text-sm text-fg-muted">
                                    Platinums unlocked
                                </p>
                            </div>
                        </div>
                        <dl className="mt-6 divide-y divide-line border-t border-line text-sm">
                            <div className="flex items-baseline justify-between py-3">
                                <dt className="text-fg-muted">
                                    Average completion
                                </dt>
                                <dd className="font-semibold tabular-nums">
                                    {stats.average}%
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between py-3">
                                <dt className="text-fg-muted">
                                    To next Platinum
                                </dt>
                                <dd className="font-semibold tabular-nums">
                                    {next ? `~${next.hoursLeft} h` : '—'}
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between py-3">
                                <dt className="text-fg-muted">
                                    Trophies earned
                                </dt>
                                <dd className="font-semibold tabular-nums">
                                    {totalEarned}
                                </dd>
                            </div>
                        </dl>
                        <ul className="mt-auto flex items-center justify-between pt-4 text-sm tabular-nums">
                            {['gold', 'silver', 'bronze'].map((tier) => (
                                <li
                                    key={tier}
                                    className="flex items-center gap-1.5"
                                >
                                    <TrophyIcon tier={tier} size={16} />
                                    {stats.totals[tier]}
                                </li>
                            ))}
                        </ul>
                    </aside>
                </section>

                {!empty && playtime && (
                    <PlaytimeSummary
                        playtime={playtime}
                        onStop={onStopTimer}
                        onOpenPlaytime={onOpenPlaytime}
                        onViewAll={() => onNavigate?.('playtime')}
                    />
                )}

                {/* Library */}
                <section className="flex flex-col gap-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-xl font-semibold tracking-tight">
                            Your games{' '}
                            <span className="ml-1 font-normal text-fg-subtle tabular-nums">
                                {empty ? 0 : rows.length}
                            </span>
                        </h2>
                        <div className="flex flex-wrap items-center gap-2">
                            <Segmented
                                value={platform}
                                options={['All', 'PS5', 'PS4']}
                                onChange={setPlatform}
                            />
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="h-9 rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none focus-visible:border-cobalt-bright"
                            >
                                <option value="recent">Recently played</option>
                                <option value="completion">Completion</option>
                            </select>
                            <div className="flex rounded-full border border-line bg-surface p-0.5">
                                {['grid', 'list'].map((v) => (
                                    <button
                                        key={v}
                                        type="button"
                                        aria-label={
                                            v === 'grid'
                                                ? 'Grid view'
                                                : 'List view'
                                        }
                                        onClick={() => setView(v)}
                                        className={`grid size-8 place-items-center rounded-full transition-colors duration-150 ease-out ${
                                            view === v
                                                ? 'bg-white text-void'
                                                : 'text-fg-muted hover:text-fg'
                                        }`}
                                    >
                                        {v === 'grid' ? (
                                            <LayoutGrid className="size-4" />
                                        ) : (
                                            <List className="size-4" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {empty ? (
                        <p className="rounded-2xl border border-dashed border-line-strong px-6 py-12 text-center text-fg-muted">
                            No games yet. Your library fills in as you add
                            games.
                        </p>
                    ) : view === 'grid' ? (
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {rows.map(
                                ({
                                    game,
                                    percent,
                                    counts,
                                    earned,
                                    total,
                                    platinum,
                                }) => (
                                    <li key={game.id}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onOpenGame?.(game.id)
                                            }
                                            className="glass group flex h-full w-full gap-4 rounded-2xl p-3 text-left transition-[border-color,background-color] duration-150 ease-out hover:border-line-strong hover:bg-[rgb(22_34_68/0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-bright"
                                        >
                                            <img
                                                src={game.cover}
                                                alt=""
                                                className="aspect-3/4 w-24 shrink-0 rounded-xl object-cover sm:w-28"
                                            />
                                            <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
                                                <div className="flex items-center gap-2">
                                                    <PlatformTag
                                                        platform={game.platform}
                                                    />
                                                    <span className="truncate text-xs text-fg-subtle">
                                                        {game.lastPlayed}
                                                    </span>
                                                </div>
                                                <h3 className="mt-2 line-clamp-2 font-semibold leading-snug">
                                                    {game.title}
                                                </h3>
                                                <div className="mt-auto flex flex-col gap-2.5 pt-3">
                                                    <div className="flex items-baseline justify-between text-xs tabular-nums">
                                                        <span
                                                            className={
                                                                platinum
                                                                    ? 'font-semibold text-platinum'
                                                                    : 'font-semibold'
                                                            }
                                                        >
                                                            {platinum
                                                                ? 'Platinum'
                                                                : `${percent}%`}
                                                        </span>
                                                        <span className="text-fg-subtle">
                                                            {earned}/{total}
                                                        </span>
                                                    </div>
                                                    <ProgressBar
                                                        value={percent}
                                                        complete={platinum}
                                                    />
                                                    <TierCounts
                                                        counts={counts}
                                                    />
                                                </div>
                                            </div>
                                        </button>
                                    </li>
                                ),
                            )}
                        </ul>
                    ) : (
                        <div className="glass overflow-hidden rounded-2xl">
                            <div className="hidden grid-cols-[minmax(0,2.2fr)_minmax(0,1.6fr)_minmax(0,1.4fr)_90px] gap-6 border-b border-line px-5 py-3 text-xs text-fg-subtle md:grid">
                                <span>Game</span>
                                <span>Trophies</span>
                                <span>Completion</span>
                                <span className="text-right">To Platinum</span>
                            </div>
                            <ul className="divide-y divide-line">
                                {rows.map(
                                    ({
                                        game,
                                        percent,
                                        counts,
                                        platinum,
                                        hoursLeft,
                                    }) => (
                                        <li key={game.id}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onOpenGame?.(game.id)
                                                }
                                                className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-5 py-3 text-left transition-colors duration-150 ease-out hover:bg-surface-strong md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.6fr)_minmax(0,1.4fr)_90px]"
                                            >
                                                <span className="flex min-w-0 items-center gap-3">
                                                    <img
                                                        src={game.cover}
                                                        alt=""
                                                        className="aspect-3/4 w-10 shrink-0 rounded-md object-cover"
                                                    />
                                                    <span className="min-w-0">
                                                        <span className="block truncate font-medium">
                                                            {game.title}
                                                        </span>
                                                        <span className="mt-0.5 flex items-center gap-2">
                                                            <PlatformTag
                                                                platform={
                                                                    game.platform
                                                                }
                                                            />
                                                            <span className="text-xs text-fg-subtle">
                                                                {
                                                                    game.lastPlayed
                                                                }
                                                            </span>
                                                        </span>
                                                    </span>
                                                </span>
                                                <span className="hidden md:block">
                                                    <TierCounts
                                                        counts={counts}
                                                    />
                                                </span>
                                                <span className="col-span-2 flex items-center gap-3 md:col-span-1">
                                                    <ProgressBar
                                                        value={percent}
                                                        complete={platinum}
                                                    />
                                                    <span
                                                        className={`w-10 shrink-0 text-right text-sm tabular-nums ${platinum ? 'text-platinum' : ''}`}
                                                    >
                                                        {percent}%
                                                    </span>
                                                </span>
                                                <span className="row-start-1 text-right text-sm tabular-nums text-fg-muted md:row-auto">
                                                    {platinum ? (
                                                        <TrophyIcon
                                                            tier="platinum"
                                                            size={18}
                                                            className="ml-auto"
                                                        />
                                                    ) : (
                                                        `~${hoursLeft} h`
                                                    )}
                                                </span>
                                            </button>
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                    )}
                </section>
            </main>
        </AppShell>
    );
}
