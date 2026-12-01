import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
    Check,
    ChevronDown,
    Clock,
    Eye,
    Gauge,
    Repeat,
    TriangleAlert,
} from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { GAMES, SEED_PROGRESS } from '../shared/trophy/data';
import { GameHeader } from '../shared/trophy/GameHeader';
import {
    guideFor,
    guideStats,
    SEED_GUIDE,
    stepDone,
    toggleStep,
} from '../shared/trophy/guides';
import { toggleTrophy } from '../shared/trophy/logic';
import { TrophyIcon } from '../shared/trophy/TrophyIcon';

const EASE = [0.23, 1, 0.32, 1];

const DEFAULTS = {
    gameId: 'astro',
    hideDone: false,
};

export default function GameGuide(props) {
    const {
        gameId = DEFAULTS.gameId,
        hideDone = DEFAULTS.hideDone,
        progress = SEED_PROGRESS,
        guideProgress = SEED_GUIDE,
        onProgressChange,
        onGuideChange,
        onTab,
        onBack,
        onNavigate,
    } = props;
    const game = GAMES.find((g) => g.id === gameId) ?? GAMES[0];
    const guide = guideFor(game.id);
    const reduce = useReducedMotion();

    const [trophies, setTrophies] = useState(progress);
    const [steps, setSteps] = useState(guideProgress);
    const [onlyLeft, setOnlyLeft] = useState(hideDone);
    const [peeked, setPeeked] = useState(() => new Set());

    // Sinkronkan state dengan props saat render (bukan lewat useEffect).
    const [prevProgress, setPrevProgress] = useState(progress);
    const [prevGuide, setPrevGuide] = useState(guideProgress);
    const [prevHideDone, setPrevHideDone] = useState(hideDone);
    if (progress !== prevProgress) {
        setPrevProgress(progress);
        setTrophies(progress);
    }
    if (guideProgress !== prevGuide) {
        setPrevGuide(guideProgress);
        setSteps(guideProgress);
    }
    if (hideDone !== prevHideDone) {
        setPrevHideDone(hideDone);
        setOnlyLeft(hideDone);
    }

    // Tanpa useMemo: komputasinya ringan dan React Compiler memoize otomatis.
    const unlocked = new Set(trophies[game.id] ?? []);
    const checked = new Set(steps[game.id] ?? []);
    const stats = guideStats(guide, steps[game.id], trophies[game.id]);
    const byId = new Map(game.trophies.map((t) => [t.id, t]));

    // Finished stages start folded; the rest stay open.
    const [open, setOpen] = useState(
        () =>
            new Set(
                guide.stages
                    .filter(
                        (s) =>
                            !s.steps.every((st) =>
                                stepDone(st, checked, unlocked),
                            ),
                    )
                    .map((s) => s.id),
            ),
    );

    function tick(step) {
        const next = toggleStep(steps, game.id, step.id);
        setSteps(next);
        onGuideChange?.(next);
    }

    function toggleTrophyChip(trophy) {
        const next = toggleTrophy(trophies, game.id, trophy.id);
        setTrophies(next);
        onProgressChange?.(next);
    }

    function toggleStage(id) {
        const next = new Set(open);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setOpen(next);
    }

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            <GameHeader
                game={game}
                unlocked={trophies[game.id]}
                tab="guide"
                onTab={onTab}
                onBack={onBack}
                guide={{ done: stats.done, total: stats.total }}
            />

            <div className="mx-auto grid max-w-310 gap-8 px-4 pb-24 pt-8 sm:px-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
                {/* Aside: what to do next, and the roadmap at a glance */}
                <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
                    <div className="glass rounded-2xl p-5">
                        {stats.next ? (
                            <>
                                <p className="text-xs font-medium text-cobalt-bright">
                                    Up next · {stats.currentStage?.title}
                                </p>
                                <p className="mt-2 text-lg font-semibold leading-snug">
                                    {stats.next.text}
                                </p>
                                {stats.next.detail && (
                                    <p className="mt-1.5 text-sm text-fg-muted">
                                        {stats.next.detail}
                                    </p>
                                )}
                                {!stats.next.trophies?.length && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            stats.next && tick(stats.next)
                                        }
                                        className="mt-4 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 text-sm font-semibold text-void transition-[background-color,transform] duration-150 ease-out hover:bg-platinum active:scale-[0.97]"
                                    >
                                        <Check className="size-4" /> Mark done
                                    </button>
                                )}
                                {!!stats.next.trophies?.length && (
                                    <p className="mt-4 text-xs text-fg-subtle">
                                        Completes when its trophy is unlocked.
                                    </p>
                                )}
                            </>
                        ) : (
                            <>
                                <TrophyIcon tier="platinum" size={32} />
                                <p className="mt-3 text-lg font-semibold">
                                    Roadmap complete
                                </p>
                                <p className="mt-1 text-sm text-fg-muted">
                                    Every step of this guide is done.
                                </p>
                            </>
                        )}
                    </div>

                    <div className="flex flex-col gap-4 px-1">
                        <div>
                            <div className="flex items-baseline justify-between">
                                <span className="text-sm text-fg-muted">
                                    Roadmap
                                </span>
                                <span className="text-sm font-semibold tabular-nums">
                                    {stats.done} / {stats.total} steps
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
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-sm">
                            <Fact
                                icon={<Gauge className="size-3.5" />}
                                label="Difficulty"
                                value={`${guide.difficulty}/10`}
                            />
                            <Fact
                                icon={<Clock className="size-3.5" />}
                                label="Full platinum"
                                value={`~${guide.hours} h`}
                            />
                            <Fact
                                icon={<Repeat className="size-3.5" />}
                                label="Playthroughs"
                                value={`${guide.playthroughs}`}
                            />
                            <Fact
                                icon={<TriangleAlert className="size-3.5" />}
                                label="Missables left"
                                value={`${stats.missablesLeft}`}
                                tone={
                                    stats.missablesLeft
                                        ? 'text-danger'
                                        : undefined
                                }
                            />
                        </dl>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={onlyLeft}
                            onClick={() => setOnlyLeft(!onlyLeft)}
                            className="flex items-center justify-between border-t border-line pt-4 text-sm text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                        >
                            Hide finished steps
                            <span
                                className={`relative h-5 w-9 rounded-full transition-colors duration-150 ease-out ${onlyLeft ? 'bg-cobalt' : 'bg-white/15'}`}
                            >
                                <span
                                    className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-150 ease-out ${onlyLeft ? 'translate-x-4.5' : 'translate-x-0.5'}`}
                                />
                            </span>
                        </button>
                    </div>
                </aside>

                {/* Stages: an ordered roadmap */}
                <ol className="relative flex min-w-0 flex-col gap-8">
                    <span
                        aria-hidden
                        className="absolute bottom-4 left-3.75 top-4 w-px bg-line"
                    />
                    {guide.stages.map((stage, i) => {
                        const doneCount = stage.steps.filter((s) =>
                            stepDone(s, checked, unlocked),
                        ).length;
                        const complete = doneCount === stage.steps.length;
                        const current = stats.currentStage?.id === stage.id;
                        const isOpen = open.has(stage.id);
                        const shown = onlyLeft
                            ? stage.steps.filter(
                                  (s) => !stepDone(s, checked, unlocked),
                              )
                            : stage.steps;
                        return (
                            <li
                                key={stage.id}
                                className="relative flex gap-4 sm:gap-5"
                            >
                                <span
                                    className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums ${
                                        complete
                                            ? 'bg-white text-void'
                                            : current
                                              ? 'bg-cobalt text-white'
                                              : 'border border-line-strong bg-obsidian text-fg-muted'
                                    }`}
                                >
                                    {complete ? (
                                        <Check className="size-4" />
                                    ) : (
                                        i + 1
                                    )}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => toggleStage(stage.id)}
                                        className="group flex w-full items-start gap-3 text-left"
                                    >
                                        <div className="min-w-0 flex-1 pt-0.5">
                                            <h2
                                                className={`text-xl font-semibold tracking-tight ${complete ? 'text-fg-muted' : ''}`}
                                            >
                                                {stage.title}
                                            </h2>
                                            <p className="mt-1 text-sm text-fg-muted">
                                                {stage.summary}
                                            </p>
                                        </div>
                                        <span className="mt-1.5 shrink-0 text-sm tabular-nums text-fg-subtle">
                                            {doneCount}/{stage.steps.length}
                                        </span>
                                        <ChevronDown
                                            className={`mt-1.5 size-4 shrink-0 text-fg-subtle transition-transform duration-200 ease-out group-hover:text-fg ${isOpen ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: 'auto',
                                                    opacity: 1,
                                                }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{
                                                    duration: reduce ? 0 : 0.22,
                                                    ease: EASE,
                                                }}
                                                className="overflow-hidden"
                                            >
                                                {shown.length === 0 ? (
                                                    <p className="mt-4 text-sm text-fg-subtle">
                                                        Every step in this stage
                                                        is done.
                                                    </p>
                                                ) : (
                                                    <ul className="glass mt-4 divide-y divide-line overflow-hidden rounded-2xl">
                                                        {shown.map((step) => {
                                                            const done =
                                                                stepDone(
                                                                    step,
                                                                    checked,
                                                                    unlocked,
                                                                );
                                                            const auto =
                                                                done &&
                                                                !checked.has(
                                                                    step.id,
                                                                );
                                                            const linked = (
                                                                step.trophies ??
                                                                []
                                                            )
                                                                .map((id) =>
                                                                    byId.get(
                                                                        id,
                                                                    ),
                                                                )
                                                                .filter(
                                                                    Boolean,
                                                                );
                                                            const spoiler =
                                                                linked.some(
                                                                    (t) =>
                                                                        t.hidden &&
                                                                        !unlocked.has(
                                                                            t.id,
                                                                        ),
                                                                ) &&
                                                                !peeked.has(
                                                                    step.id,
                                                                );
                                                            const isNext =
                                                                stats.next
                                                                    ?.id ===
                                                                step.id;
                                                            return (
                                                                <li
                                                                    key={
                                                                        step.id
                                                                    }
                                                                    className={`relative flex items-start gap-3.5 px-4 py-4 sm:px-5 ${done ? 'bg-white/2' : ''}`}
                                                                >
                                                                    {isNext && (
                                                                        <span
                                                                            aria-hidden
                                                                            className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-cobalt-bright"
                                                                        />
                                                                    )}
                                                                    <button
                                                                        type="button"
                                                                        role="checkbox"
                                                                        aria-checked={
                                                                            done
                                                                        }
                                                                        disabled={
                                                                            auto
                                                                        }
                                                                        title={
                                                                            auto
                                                                                ? 'Done — its trophy is unlocked'
                                                                                : undefined
                                                                        }
                                                                        onClick={() =>
                                                                            tick(
                                                                                step,
                                                                            )
                                                                        }
                                                                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.92] disabled:cursor-default ${
                                                                            done
                                                                                ? 'border-white bg-white text-void'
                                                                                : 'border-line-strong hover:border-cobalt-bright hover:bg-cobalt/20'
                                                                        }`}
                                                                    >
                                                                        {done && (
                                                                            <Check
                                                                                className="size-3.5"
                                                                                strokeWidth={
                                                                                    3
                                                                                }
                                                                            />
                                                                        )}
                                                                    </button>

                                                                    <div className="min-w-0 flex-1">
                                                                        <div className="relative">
                                                                            <p
                                                                                className={`text-[15px] leading-snug ${done ? 'text-fg-muted line-through decoration-fg-subtle/60' : 'font-medium'} ${spoiler ? 'select-none blur-[5px]' : ''}`}
                                                                            >
                                                                                {
                                                                                    step.text
                                                                                }
                                                                            </p>
                                                                            {step.detail && (
                                                                                <p
                                                                                    className={`mt-1 text-sm text-fg-subtle ${spoiler ? 'select-none blur-[5px]' : ''}`}
                                                                                >
                                                                                    {
                                                                                        step.detail
                                                                                    }
                                                                                </p>
                                                                            )}
                                                                            {spoiler && (
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() =>
                                                                                        setPeeked(
                                                                                            new Set(
                                                                                                peeked,
                                                                                            ).add(
                                                                                                step.id,
                                                                                            ),
                                                                                        )
                                                                                    }
                                                                                    className="absolute inset-y-0 left-0 inline-flex items-center gap-1.5 text-sm font-medium text-fg hover:text-cobalt-bright"
                                                                                >
                                                                                    <Eye className="size-3.5" />{' '}
                                                                                    Reveal
                                                                                    spoiler
                                                                                    step
                                                                                </button>
                                                                            )}
                                                                        </div>

                                                                        {(linked.length >
                                                                            0 ||
                                                                            (step.missable &&
                                                                                !done)) && (
                                                                            <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                                                                {step.missable &&
                                                                                    !done && (
                                                                                        <span className="inline-flex items-center gap-1 rounded-md bg-danger/12 px-1.5 py-0.5 text-[11px] font-medium text-danger">
                                                                                            <TriangleAlert className="size-3" />{' '}
                                                                                            Missable
                                                                                        </span>
                                                                                    )}
                                                                                {linked.map(
                                                                                    (
                                                                                        trophy,
                                                                                    ) => {
                                                                                        const has =
                                                                                            unlocked.has(
                                                                                                trophy.id,
                                                                                            );
                                                                                        const hide =
                                                                                            trophy.hidden &&
                                                                                            !has &&
                                                                                            spoiler;
                                                                                        return (
                                                                                            <button
                                                                                                key={
                                                                                                    trophy.id
                                                                                                }
                                                                                                type="button"
                                                                                                aria-pressed={
                                                                                                    has
                                                                                                }
                                                                                                onClick={() =>
                                                                                                    toggleTrophyChip(
                                                                                                        trophy,
                                                                                                    )
                                                                                                }
                                                                                                title={
                                                                                                    has
                                                                                                        ? 'Unlocked — tap to undo'
                                                                                                        : 'Tap to mark this trophy unlocked'
                                                                                                }
                                                                                                className={`inline-flex h-7 max-w-full items-center gap-1.5 rounded-full border pl-1.5 pr-2.5 text-xs font-medium transition-colors duration-150 ease-out ${
                                                                                                    has
                                                                                                        ? 'border-line-strong bg-white/6 text-fg'
                                                                                                        : 'border-line text-fg-muted hover:border-cobalt-bright hover:text-fg'
                                                                                                }`}
                                                                                            >
                                                                                                <TrophyIcon
                                                                                                    tier={
                                                                                                        trophy.tier
                                                                                                    }
                                                                                                    size={
                                                                                                        16
                                                                                                    }
                                                                                                    locked={
                                                                                                        !has
                                                                                                    }
                                                                                                />
                                                                                                <span
                                                                                                    className={`truncate ${hide ? 'blur-xs' : ''}`}
                                                                                                >
                                                                                                    {
                                                                                                        trophy.title
                                                                                                    }
                                                                                                </span>
                                                                                                {has && (
                                                                                                    <Check className="size-3 shrink-0 text-success" />
                                                                                                )}
                                                                                            </button>
                                                                                        );
                                                                                    },
                                                                                )}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </AppShell>
    );
}

function Fact({ icon, label, value, tone }) {
    return (
        <div className="min-w-0">
            <dt className="flex items-center gap-1.5 text-xs text-fg-subtle">
                {icon}
                {label}
            </dt>
            <dd className={`mt-0.5 font-semibold tabular-nums ${tone ?? ''}`}>
                {value}
            </dd>
        </div>
    );
}
