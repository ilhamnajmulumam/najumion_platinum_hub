import { ChevronLeft } from 'lucide-react';

import { PlatformTag } from './Controls';
import { gameStats } from './logic';
import { ProgressBar } from './ProgressBar';
import { TierCounts } from './TierCounts';

/** The game, how far along it is, and the Trophies / Roadmap / Items / Map / Playtime switch beneath. */
export function GameHeader({
    game,
    unlocked,
    tab,
    onTab,
    onBack,
    guide,
    items,
    playtime,
}) {
    const stats = gameStats(game, unlocked);
    const tabs = [
        {
            id: 'trophies',
            label: 'Trophies',
            count: `${stats.earned}/${stats.total}`,
        },
        {
            id: 'guide',
            label: 'Roadmap',
            count: guide ? `${guide.done}/${guide.total}` : '',
        },
        {
            id: 'items',
            label: 'Items',
            count: items ? `${items.done}/${items.total}` : '',
        },
        {
            id: 'map',
            label: 'Map',
            count: '',
        },
        {
            id: 'playtime',
            label: 'Playtime',
            count: playtime ?? '',
        },
    ];
    return (
        <section className="relative isolate overflow-hidden border-b border-line">
            <img
                src={game.cover}
                alt=""
                className="absolute inset-0 -z-10 size-full scale-125 object-cover opacity-30 blur-3xl"
            />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_0%,rgb(7_11_24/0.85)_100%)]" />
            <div className="mx-auto max-w-310 px-4 pt-6 sm:px-8">
                <button
                    type="button"
                    onClick={onBack}
                    className="-ml-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                >
                    <ChevronLeft className="size-4" /> Library
                </button>
                <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end">
                    <img
                        src={game.cover}
                        alt=""
                        className="aspect-3/4 w-28 shrink-0 rounded-2xl object-cover shadow-2xl shadow-black/50 ring-1 ring-line-strong sm:w-36"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-xs text-fg-subtle">
                                <PlatformTag platform={game.platform} />
                                Last played {game.lastPlayed.toLowerCase()}
                            </div>
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                                {game.title}
                            </h1>
                        </div>
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-10">
                            <div className="flex min-w-0 flex-1 flex-col gap-3">
                                <div className="flex items-baseline gap-3">
                                    <span
                                        className={`text-4xl font-semibold tabular-nums ${stats.platinum ? 'text-platinum' : ''}`}
                                    >
                                        {stats.percent}%
                                    </span>
                                    <span className="text-sm text-fg-muted tabular-nums">
                                        {stats.earned} of {stats.total} trophies
                                        {!stats.platinum && (
                                            <>
                                                {' '}
                                                · ~{stats.hoursLeft} h to
                                                Platinum
                                            </>
                                        )}
                                    </span>
                                </div>
                                <ProgressBar
                                    value={stats.percent}
                                    complete={stats.platinum}
                                    height={6}
                                />
                            </div>
                            <TierCounts counts={stats.counts} size="md" />
                        </div>
                    </div>
                </div>

                <nav
                    role="tablist"
                    className="mt-7 flex gap-5 overflow-x-auto sm:gap-6 scrollbar-none"
                >
                    {tabs.map((t) => {
                        const on = t.id === tab;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                role="tab"
                                aria-selected={on}
                                onClick={() => onTab?.(t.id)}
                                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors duration-150 ease-out ${
                                    on
                                        ? 'border-cobalt-bright text-fg'
                                        : 'border-transparent text-fg-muted hover:text-fg'
                                }`}
                            >
                                {t.label}
                                {t.count && (
                                    <span className="text-xs tabular-nums text-fg-subtle">
                                        {t.count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>
            </div>
        </section>
    );
}
