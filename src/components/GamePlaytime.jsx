import { useState } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Pencil,
    Play,
    Plus,
    Square,
    Trash2,
    X,
} from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { GAMES, SEED_PROGRESS } from '../shared/trophy/data';
import { GameHeader } from '../shared/trophy/GameHeader';
import { guideFor, guideStats, SEED_GUIDE } from '../shared/trophy/guides';
import {
    addManual,
    dateKey,
    EMPTY_PLAYTIME,
    formatClock,
    formatDayLabel,
    formatDuration,
    groupByDay,
    keyFromParts,
    lastNDaysSeconds,
    removeSession,
    secondsByDate,
    sessionsFor,
    startTimer,
    stopTimer,
    sumSeconds,
    updateSession,
} from '../shared/trophy/playtime';
import { useNow } from '../shared/trophy/useNow';

const DEFAULTS = {
    gameId: 'astro',
};

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const LEVEL_CLASSES = [
    'bg-white/3 text-fg-subtle',
    'bg-cobalt/25 text-fg',
    'bg-cobalt/45 text-fg',
    'bg-cobalt/65 text-white',
    'bg-cobalt-bright text-void',
];

const inputClass =
    'h-9 rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright';

export default function GamePlaytime(props) {
    const {
        gameId = DEFAULTS.gameId,
        progress = SEED_PROGRESS,
        guideProgress = SEED_GUIDE,
        playtime = EMPTY_PLAYTIME,
        onPlaytimeChange,
        onTab,
        onBack,
        onNavigate,
    } = props;
    const game = GAMES.find((g) => g.id === gameId) ?? GAMES[0];
    const now = useNow();

    const [offset, setOffset] = useState(0);
    const [selected, setSelected] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [formDate, setFormDate] = useState('');
    const [formH, setFormH] = useState('');
    const [formM, setFormM] = useState('');
    const [formError, setFormError] = useState('');

    const guide = guideStats(
        guideFor(game.id),
        guideProgress[game.id],
        progress[game.id],
    );

    const mine = sessionsFor(playtime, game.id);
    const total = sumSeconds(mine);
    const week = lastNDaysSeconds(mine, now);
    const byDate = secondsByDate(mine);
    const daysPlayed = Object.keys(byDate).length;
    const average = daysPlayed ? Math.round(total / daysPlayed) : 0;

    const active = playtime.active;
    const runningHere = active?.gameId === game.id;
    const otherGame =
        active && !runningHere
            ? GAMES.find((g) => g.id === active.gameId)
            : null;
    const todayKey = dateKey(now);

    function commit(next) {
        onPlaytimeChange?.(next);
    }

    function start() {
        commit(startTimer(playtime, game.id));
    }

    function stop() {
        commit(stopTimer(playtime));
    }

    function resetForm() {
        setEditingId(null);
        setFormDate('');
        setFormH('');
        setFormM('');
        setFormError('');
    }

    function submit() {
        const h = Number(formH || 0);
        const m = Number(formM || 0);
        const seconds = Math.round(h * 3600 + m * 60);
        const date = formDate || todayKey;
        if (!Number.isFinite(seconds) || h < 0 || m < 0 || seconds <= 0) {
            setFormError('Enter a duration greater than 0.');
            return;
        }
        if (date > todayKey) {
            setFormError("The date can't be in the future.");
            return;
        }
        if (editingId) {
            commit(updateSession(playtime, editingId, { date, seconds }));
        } else {
            commit(addManual(playtime, { gameId: game.id, date, seconds }));
        }
        resetForm();
    }

    function startEdit(session) {
        setEditingId(session.id);
        setFormDate(session.date);
        setFormH(String(Math.floor(session.seconds / 3600)));
        setFormM(String(Math.round((session.seconds % 3600) / 60)));
        setFormError('');
    }

    function remove(session) {
        if (
            !window.confirm(
                `Delete this ${formatDuration(session.seconds)} session?`,
            )
        )
            return;
        if (editingId === session.id) resetForm();
        commit(removeSession(playtime, session.id));
    }

    // Kalender bulanan
    const nowDate = new Date(now);
    const view = new Date(
        nowDate.getFullYear(),
        nowDate.getMonth() + offset,
        1,
    );
    const year = view.getFullYear();
    const month = view.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const lead = (view.getDay() + 6) % 7; // minggu dimulai Senin
    let monthMax = 0;
    for (let d = 1; d <= daysInMonth; d++) {
        monthMax = Math.max(
            monthMax,
            byDate[keyFromParts(year, month, d)] ?? 0,
        );
    }
    const level = (sec) =>
        sec <= 0 ? 0 : Math.min(4, Math.ceil((sec / monthMax) * 4));

    const groups = groupByDay(
        selected ? mine.filter((s) => s.date === selected) : mine,
    );

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            <GameHeader
                game={game}
                unlocked={progress[game.id]}
                tab="playtime"
                onTab={onTab}
                onBack={onBack}
                guide={{ done: guide.done, total: guide.total }}
                playtime={total > 0 ? formatDuration(total) : ''}
            />

            <main className="mx-auto grid max-w-310 gap-8 px-4 pb-24 pt-8 sm:px-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
                {/* Kiri: stopwatch, statistik, tambah manual */}
                <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
                    <div className="glass flex flex-col gap-4 rounded-2xl p-5">
                        <p className="text-xs font-medium text-cobalt-bright">
                            {runningHere ? 'Playing now' : 'Stopwatch'}
                        </p>
                        <p className="text-5xl font-semibold tabular-nums tracking-tight">
                            {formatClock(
                                runningHere
                                    ? (now - active.startedAt) / 1000
                                    : 0,
                            )}
                        </p>
                        {otherGame && (
                            <p className="text-sm text-fg-muted">
                                The timer is running for {otherGame.title}.
                                Starting here stops it and saves that session.
                            </p>
                        )}
                        {runningHere ? (
                            <button
                                type="button"
                                onClick={stop}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-cobalt px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-cobalt-bright active:scale-[0.97]"
                            >
                                <Square className="size-4" /> Stop &amp; save
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={start}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-void transition-[background-color,transform] duration-150 ease-out hover:bg-platinum active:scale-[0.97]"
                            >
                                <Play className="size-4" /> Start playing
                            </button>
                        )}
                    </div>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-1 text-sm">
                        <Stat
                            label="Total playtime"
                            value={formatDuration(total)}
                        />
                        <Stat
                            label="Last 7 days"
                            value={formatDuration(week)}
                        />
                        <Stat label="Days played" value={`${daysPlayed}`} />
                        <Stat
                            label="Avg per day"
                            value={daysPlayed ? formatDuration(average) : '—'}
                        />
                    </dl>

                    <div className="glass flex flex-col gap-3 rounded-2xl p-5">
                        <p className="text-sm font-semibold">
                            {editingId ? 'Edit session' : 'Add time manually'}
                        </p>
                        <label className="flex flex-col gap-1.5 text-xs text-fg-subtle">
                            Date
                            <input
                                type="date"
                                value={formDate || todayKey}
                                max={todayKey}
                                onChange={(e) => setFormDate(e.target.value)}
                                className={inputClass}
                            />
                        </label>
                        <div className="flex gap-3">
                            <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-xs text-fg-subtle">
                                Hours
                                <input
                                    type="number"
                                    min="0"
                                    inputMode="numeric"
                                    placeholder="0"
                                    value={formH}
                                    onChange={(e) => setFormH(e.target.value)}
                                    className={inputClass}
                                />
                            </label>
                            <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-xs text-fg-subtle">
                                Minutes
                                <input
                                    type="number"
                                    min="0"
                                    inputMode="numeric"
                                    placeholder="0"
                                    value={formM}
                                    onChange={(e) => setFormM(e.target.value)}
                                    className={inputClass}
                                />
                            </label>
                        </div>
                        {formError && (
                            <p role="alert" className="text-xs text-danger">
                                {formError}
                            </p>
                        )}
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={submit}
                                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-line-strong text-sm font-semibold text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20"
                            >
                                {editingId ? (
                                    'Save changes'
                                ) : (
                                    <>
                                        <Plus className="size-4" /> Add session
                                    </>
                                )}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    aria-label="Cancel editing"
                                    className="grid size-9 place-items-center rounded-full border border-line text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                                >
                                    <X className="size-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </aside>

                {/* Kanan: kalender dan riwayat */}
                <div className="flex min-w-0 flex-col gap-8">
                    <section className="glass rounded-2xl p-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold tracking-tight">
                                {view.toLocaleDateString('en-GB', {
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </h2>
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    aria-label="Previous month"
                                    onClick={() => setOffset(offset - 1)}
                                    className="grid size-8 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next month"
                                    onClick={() => setOffset(offset + 1)}
                                    disabled={offset >= 0}
                                    className="grid size-8 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg disabled:opacity-30 disabled:hover:bg-transparent"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                            </div>
                        </div>
                        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs text-fg-subtle">
                            {WEEKDAYS.map((w, i) => (
                                <span key={i}>{w}</span>
                            ))}
                        </div>
                        <div className="mt-1.5 grid grid-cols-7 gap-1.5">
                            {Array.from({ length: lead }, (_, i) => (
                                <span key={`blank-${i}`} />
                            ))}
                            {Array.from({ length: daysInMonth }, (_, i) => {
                                const day = i + 1;
                                const key = keyFromParts(year, month, day);
                                const sec = byDate[key] ?? 0;
                                const isToday = key === todayKey;
                                const isSelected = key === selected;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        aria-pressed={isSelected}
                                        title={`${formatDayLabel(key)}: ${sec ? formatDuration(sec) : 'no playtime'}`}
                                        onClick={() =>
                                            setSelected(isSelected ? null : key)
                                        }
                                        className={`grid aspect-square place-items-center rounded-lg text-xs tabular-nums transition-colors duration-150 ease-out ${LEVEL_CLASSES[level(sec)]} ${isToday ? 'ring-1 ring-white/60' : ''} ${isSelected ? 'outline-2 outline-offset-1 outline-cobalt-bright' : ''}`}
                                    >
                                        {day}
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <section className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3 px-1">
                            <h2 className="text-lg font-semibold tracking-tight">
                                {selected
                                    ? formatDayLabel(selected)
                                    : 'Play history'}
                            </h2>
                            {selected && (
                                <button
                                    type="button"
                                    onClick={() => setSelected(null)}
                                    className="text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                                >
                                    Show all days
                                </button>
                            )}
                        </div>

                        {groups.length === 0 ? (
                            <p className="rounded-2xl border border-dashed border-line-strong px-6 py-12 text-center text-fg-muted">
                                {selected
                                    ? 'No playtime on this day.'
                                    : 'No sessions yet. Press Start playing, or add time manually.'}
                            </p>
                        ) : (
                            groups.map((g) => (
                                <div
                                    key={g.date}
                                    className="flex flex-col gap-2"
                                >
                                    <div className="flex items-baseline justify-between px-1 text-sm">
                                        <span className="font-medium">
                                            {formatDayLabel(g.date)}
                                        </span>
                                        <span className="tabular-nums text-fg-muted">
                                            {formatDuration(g.seconds)}
                                        </span>
                                    </div>
                                    <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
                                        {g.sessions.map((s) => (
                                            <li
                                                key={s.id}
                                                className="flex items-center gap-3 px-4 py-3 sm:px-5"
                                            >
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-medium tabular-nums">
                                                        {formatDuration(
                                                            s.seconds,
                                                        )}
                                                    </p>
                                                    <p className="text-xs text-fg-subtle">
                                                        {s.source === 'timer' &&
                                                        s.start
                                                            ? `Timer · started ${new Date(
                                                                  s.start,
                                                              ).toLocaleTimeString(
                                                                  'en-GB',
                                                                  {
                                                                      hour: '2-digit',
                                                                      minute: '2-digit',
                                                                  },
                                                              )}`
                                                            : 'Added manually'}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    aria-label="Edit session"
                                                    onClick={() => startEdit(s)}
                                                    className="grid size-8 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                                                >
                                                    <Pencil className="size-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Delete session"
                                                    onClick={() => remove(s)}
                                                    className="grid size-8 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-danger"
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))
                        )}
                    </section>
                </div>
            </main>
        </AppShell>
    );
}

function Stat({ label, value }) {
    return (
        <div className="min-w-0">
            <dt className="text-xs text-fg-subtle">{label}</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{value}</dd>
        </div>
    );
}
