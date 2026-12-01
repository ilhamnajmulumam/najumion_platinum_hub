import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftRight, ChevronDown } from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { PlatformTag } from '../shared/trophy/Controls';
import { GAMES, PROFILES, SEED_PROGRESS, TIERS } from '../shared/trophy/data';
import {
    gameStats,
    libraryStats,
    profileProgress,
    TIER_LABEL,
} from '../shared/trophy/logic';
import { ProgressBar } from '../shared/trophy/ProgressBar';
import { TrophyIcon } from '../shared/trophy/TrophyIcon';

const DEFAULTS = {
    left: 'me',
    right: 'kai',
    expandedGame: 'elden',
};

export default function CompareProfiles(props) {
    const {
        progress = SEED_PROGRESS,
        onNavigate,
        onOpenGame,
        left: leftProp = DEFAULTS.left,
        right: rightProp = DEFAULTS.right,
        expandedGame: expandedProp = DEFAULTS.expandedGame,
    } = props;
    const reduce = useReducedMotion();

    const [leftId, setLeftId] = useState(leftProp);
    const [rightId, setRightId] = useState(rightProp);
    const [open, setOpen] = useState(expandedProp || null);

    const [prevLeft, setPrevLeft] = useState(leftProp);
    const [prevRight, setPrevRight] = useState(rightProp);
    const [prevExpanded, setPrevExpanded] = useState(expandedProp);

    if (leftProp !== prevLeft) {
        setPrevLeft(leftProp);
        setLeftId(leftProp);
    }
    if (rightProp !== prevRight) {
        setPrevRight(rightProp);
        setRightId(rightProp);
    }
    if (expandedProp !== prevExpanded) {
        setPrevExpanded(expandedProp);
        setOpen(expandedProp || null);
    }

    const left = PROFILES.find((p) => p.id === leftId) ?? PROFILES[0];
    const right = PROFILES.find((p) => p.id === rightId) ?? PROFILES[1];
    const lp = useMemo(
        () => profileProgress(left.id, progress),
        [left.id, progress],
    );
    const rp = useMemo(
        () => profileProgress(right.id, progress),
        [right.id, progress],
    );
    const ls = libraryStats(lp);
    const rs = libraryStats(rp);
    const lTotal = TIERS.reduce((s, t) => s + ls.totals[t], 0);
    const rTotal = TIERS.reduce((s, t) => s + rs.totals[t], 0);
    const leader = lTotal === rTotal ? null : lTotal > rTotal ? left : right;
    const lead = Math.abs(lTotal - rTotal);

    const rows = [
        ...TIERS.map((tier) => ({
            key: tier,
            label: (
                <span className="inline-flex items-center gap-1.5">
                    <TrophyIcon tier={tier} size={16} /> {TIER_LABEL[tier]}
                </span>
            ),
            l: ls.totals[tier],
            r: rs.totals[tier],
        })),
        {
            key: 'avg',
            label: 'Avg. completion',
            l: ls.average,
            r: rs.average,
            suffix: '%',
        },
    ];

    return (
        <AppShell active="compare" onNavigate={onNavigate}>
            <main className="mx-auto flex max-w-310 flex-col gap-10 px-4 pb-24 pt-8 sm:px-8 sm:pt-10">
                {/* Who is being compared */}
                <section className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                            {leader ? (
                                <>
                                    {leader.id === 'me'
                                        ? 'You lead'
                                        : `${leader.name} leads`}{' '}
                                    by {lead}{' '}
                                    {lead === 1 ? 'trophy' : 'trophies'}
                                </>
                            ) : (
                                'Dead even'
                            )}
                        </h1>
                        <p className="text-fg-muted">
                            Local profiles only — progress for each is entered
                            by hand on this device.
                        </p>
                    </div>

                    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6">
                        <ProfilePicker
                            value={left.id}
                            exclude={right.id}
                            onChange={setLeftId}
                            tone="cobalt"
                            total={lTotal}
                        />
                        <button
                            type="button"
                            aria-label="Swap profiles"
                            onClick={() => {
                                setLeftId(right.id);
                                setRightId(left.id);
                            }}
                            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-fg-muted transition-colors duration-150 ease-out hover:border-line-strong hover:text-fg"
                        >
                            <ArrowLeftRight className="size-4" />
                        </button>
                        <ProfilePicker
                            value={right.id}
                            exclude={left.id}
                            onChange={setRightId}
                            tone="rival"
                            total={rTotal}
                            align="right"
                        />
                    </div>
                </section>

                {/* Head to head, by tier */}
                <section className="glass rounded-3xl px-4 py-2 sm:px-8">
                    <ul className="divide-y divide-line">
                        {rows.map((row) => {
                            const max =
                                row.suffix === '%'
                                    ? 100
                                    : Math.max(row.l, row.r, 1);
                            return (
                                <li
                                    key={row.key}
                                    className="grid grid-cols-[2.5rem_minmax(0,1fr)_7.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 py-4 sm:grid-cols-[3rem_minmax(0,1fr)_10rem_minmax(0,1fr)_3rem] sm:gap-5"
                                >
                                    <span
                                        className={`text-lg font-semibold tabular-nums ${row.l >= row.r ? 'text-fg' : 'text-fg-subtle'}`}
                                    >
                                        {row.l}
                                        {row.suffix}
                                    </span>
                                    <Bar
                                        value={(row.l / max) * 100}
                                        tone="cobalt"
                                        flip
                                        reduce={!!reduce}
                                    />
                                    <span className="flex justify-center whitespace-nowrap text-sm text-fg-muted">
                                        {row.label}
                                    </span>
                                    <Bar
                                        value={(row.r / max) * 100}
                                        tone="rival"
                                        reduce={!!reduce}
                                    />
                                    <span
                                        className={`text-right text-lg font-semibold tabular-nums ${row.r >= row.l ? 'text-fg' : 'text-fg-subtle'}`}
                                    >
                                        {row.r}
                                        {row.suffix}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                {/* Game by game */}
                <section className="flex flex-col gap-4">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Game by game
                    </h2>
                    <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
                        {GAMES.map((game) => {
                            const a = gameStats(game, lp[game.id]);
                            const b = gameStats(game, rp[game.id]);
                            const diff = a.percent - b.percent;
                            const expanded = open === game.id;
                            const la = new Set(lp[game.id] ?? []);
                            const rb = new Set(rp[game.id] ?? []);
                            const onlyLeft = game.trophies.filter(
                                (t) => la.has(t.id) && !rb.has(t.id),
                            );
                            const onlyRight = game.trophies.filter(
                                (t) => rb.has(t.id) && !la.has(t.id),
                            );
                            return (
                                <li key={game.id}>
                                    <button
                                        type="button"
                                        aria-expanded={expanded}
                                        onClick={() =>
                                            setOpen(expanded ? null : game.id)
                                        }
                                        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-4 py-3 text-left transition-colors duration-150 ease-out hover:bg-surface-strong sm:px-5 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_88px]"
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
                                                <PlatformTag
                                                    platform={game.platform}
                                                />
                                            </span>
                                        </span>
                                        <span className="col-span-2 row-start-2 grid grid-cols-2 gap-4 md:col-span-2 md:row-auto">
                                            <GameScore
                                                percent={a.percent}
                                                platinum={a.platinum}
                                                tone="cobalt"
                                            />
                                            <GameScore
                                                percent={b.percent}
                                                platinum={b.platinum}
                                                tone="rival"
                                            />
                                        </span>
                                        <span className="flex items-center justify-end gap-2">
                                            <span
                                                className={`text-sm font-semibold tabular-nums ${diff > 0 ? 'text-cobalt-bright' : diff < 0 ? 'text-rival' : 'text-fg-subtle'}`}
                                            >
                                                {diff === 0
                                                    ? 'Even'
                                                    : `${diff > 0 ? '+' : '−'}${Math.abs(diff)}%`}
                                            </span>
                                            <ChevronDown
                                                className={`size-4 text-fg-subtle transition-transform duration-200 ease-out ${expanded ? 'rotate-180' : ''}`}
                                            />
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {expanded && (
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
                                                    ease: [0.23, 1, 0.32, 1],
                                                }}
                                                className="overflow-hidden"
                                            >
                                                <div className="grid gap-6 border-t border-line bg-black/20 px-4 py-5 sm:grid-cols-2 sm:px-5">
                                                    <OnlyList
                                                        title={`Only ${left.id === 'me' ? 'you' : left.name}`}
                                                        trophies={onlyLeft}
                                                        tone="text-cobalt-bright"
                                                    />
                                                    <OnlyList
                                                        title={`Only ${right.id === 'me' ? 'you' : right.name}`}
                                                        trophies={onlyRight}
                                                        tone="text-rival"
                                                    />
                                                    <div className="sm:col-span-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onOpenGame?.(
                                                                    game.id,
                                                                )
                                                            }
                                                            className="text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                                                        >
                                                            Open {game.title}{' '}
                                                            tracker →
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </main>
        </AppShell>
    );
}

function ProfilePicker({
    value,
    exclude,
    onChange,
    tone,
    total,
    align = 'left',
}) {
    const profile = PROFILES.find((p) => p.id === value) ?? PROFILES[0];
    const ring = tone === 'cobalt' ? 'ring-cobalt-bright' : 'ring-rival';
    return (
        <label
            className={`glass relative flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl p-3 transition-colors duration-150 ease-out hover:border-line-strong sm:gap-4 sm:p-4 ${
                align === 'right' ? 'flex-row-reverse text-right' : ''
            }`}
        >
            <img
                src={profile.avatar}
                alt=""
                className={`size-11 shrink-0 rounded-full ring-2 sm:size-14 ${ring}`}
            />
            <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1 font-semibold sm:text-lg">
                    <span className="truncate">{profile.name}</span>
                    <ChevronDown className="size-4 shrink-0 text-fg-subtle" />
                </span>
                <span className="block truncate text-sm text-fg-muted">
                    {profile.handle} ·{' '}
                    <span className="tabular-nums">{total}</span> trophies
                </span>
            </span>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label="Choose profile"
                className="absolute inset-0 cursor-pointer opacity-0"
            >
                {PROFILES.filter((p) => p.id !== exclude).map((p) => (
                    <option key={p.id} value={p.id}>
                        {p.name} ({p.handle})
                    </option>
                ))}
            </select>
        </label>
    );
}

function Bar({ value, tone, flip = false, reduce }) {
    return (
        <div
            className={`flex h-2 overflow-hidden rounded-full bg-white/6 ${flip ? 'justify-end' : ''}`}
        >
            <motion.div
                className={`h-full rounded-full ${tone === 'cobalt' ? 'bg-cobalt-bright' : 'bg-rival'}`}
                initial={false}
                animate={{ width: `${value}%` }}
                transition={{
                    duration: reduce ? 0 : 0.28,
                    ease: [0.23, 1, 0.32, 1],
                }}
            />
        </div>
    );
}

function GameScore({ percent, platinum, tone }) {
    return (
        <span className="flex items-center gap-3">
            <ProgressBar value={percent} tone={tone} />
            <span className="flex w-12 shrink-0 items-center justify-end gap-1 text-sm tabular-nums">
                {platinum && <TrophyIcon tier="platinum" size={14} />}
                {percent}%
            </span>
        </span>
    );
}

function OnlyList({ title, trophies, tone }) {
    return (
        <div>
            <p className={`text-sm font-medium ${tone}`}>
                {title}{' '}
                <span className="text-fg-subtle tabular-nums">
                    · {trophies.length}
                </span>
            </p>
            {trophies.length === 0 ? (
                <p className="mt-2 text-sm text-fg-subtle">
                    Nothing the other profile is missing.
                </p>
            ) : (
                <ul className="mt-2 flex flex-col gap-2">
                    {trophies.map((t) => (
                        <li
                            key={t.id}
                            className="flex items-center gap-2.5 text-sm"
                        >
                            <TrophyIcon tier={t.tier} size={16} />
                            <span className="truncate">
                                {t.hidden ? 'Hidden trophy' : t.title}
                            </span>
                            <span className="ml-auto shrink-0 text-xs text-fg-subtle tabular-nums">
                                {t.rarity.toFixed(1)}%
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
