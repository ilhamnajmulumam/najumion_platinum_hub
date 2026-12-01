import { Square } from 'lucide-react';

import { GAMES } from '../shared/trophy/data';
import {
    EMPTY_PLAYTIME,
    formatClock,
    formatDuration,
    lastNDaysSeconds,
    secondsByDate,
    sumSeconds,
    totalsByGame,
} from '../shared/trophy/playtime';
import { useNow } from '../shared/trophy/useNow';

/** Ringkasan jam bermain untuk halaman Library. */
export default function PlaytimeSummary({
    playtime = EMPTY_PLAYTIME,
    onStop,
    onOpenPlaytime,
    onViewAll,
}) {
    const now = useNow();
    const sessions = playtime.sessions;
    const total = sumSeconds(sessions);
    const week = lastNDaysSeconds(sessions, now);
    const days = Object.keys(secondsByDate(sessions)).length;

    const perGame = Object.entries(totalsByGame(sessions))
        .map(([id, seconds]) => ({
            game: GAMES.find((g) => g.id === id),
            seconds,
        }))
        .filter((row) => row.game)
        .sort((a, b) => b.seconds - a.seconds)
        .slice(0, 3);
    const top = perGame[0]?.seconds ?? 0;

    const active = playtime.active;
    const activeGame = active
        ? GAMES.find((g) => g.id === active.gameId)
        : null;

    return (
        <section className="glass flex flex-col gap-5 rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Playtime
                    </h2>
                    {onViewAll && (
                        <button
                            type="button"
                            onClick={onViewAll}
                            className="text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                        >
                            View all games
                        </button>
                    )}
                </div>
                {active && activeGame && (
                    <div className="flex items-center gap-2 rounded-full border border-line-strong bg-white/5 py-1 pl-3 pr-1 text-sm">
                        <button
                            type="button"
                            onClick={() => onOpenPlaytime?.(activeGame.id)}
                            className="flex min-w-0 items-center gap-2 text-left"
                        >
                            <span className="size-2 shrink-0 rounded-full bg-cobalt-bright" />
                            <span className="truncate text-fg-muted">
                                Playing {activeGame.title}
                            </span>
                            <span className="font-semibold tabular-nums">
                                {formatClock((now - active.startedAt) / 1000)}
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={onStop}
                            aria-label="Stop and save session"
                            className="grid size-7 place-items-center rounded-full bg-cobalt text-white transition-colors duration-150 ease-out hover:bg-cobalt-bright"
                        >
                            <Square className="size-3.5" />
                        </button>
                    </div>
                )}
            </div>

            <dl className="grid grid-cols-3 gap-4 text-sm">
                <div>
                    <dt className="text-xs text-fg-subtle">Total</dt>
                    <dd className="mt-0.5 text-lg font-semibold tabular-nums">
                        {formatDuration(total)}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs text-fg-subtle">Last 7 days</dt>
                    <dd className="mt-0.5 text-lg font-semibold tabular-nums">
                        {formatDuration(week)}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs text-fg-subtle">Days played</dt>
                    <dd className="mt-0.5 text-lg font-semibold tabular-nums">
                        {days}
                    </dd>
                </div>
            </dl>

            {perGame.length === 0 ? (
                <p className="text-sm text-fg-muted">
                    No playtime yet. Open a game and press Start playing on its
                    Playtime tab.
                </p>
            ) : (
                <ul className="flex flex-col gap-3 border-t border-line pt-4">
                    {perGame.map(({ game, seconds }) => (
                        <li key={game.id}>
                            <button
                                type="button"
                                onClick={() => onOpenPlaytime?.(game.id)}
                                className="flex w-full flex-col gap-1.5 text-left"
                            >
                                <span className="flex items-baseline justify-between gap-3 text-sm">
                                    <span className="truncate">
                                        {game.title}
                                    </span>
                                    <span className="shrink-0 tabular-nums text-fg-muted">
                                        {formatDuration(seconds)}
                                    </span>
                                </span>
                                <span className="h-1 overflow-hidden rounded-full bg-white/10">
                                    <span
                                        className="block h-full rounded-full bg-cobalt-bright"
                                        style={{
                                            width: `${Math.max(4, (seconds / top) * 100)}%`,
                                        }}
                                    />
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
