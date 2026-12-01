import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
    Check,
    ChevronDown,
    Clock,
    Eye,
    EyeOff,
    Lightbulb,
    Search,
    TriangleAlert,
} from 'lucide-react';

import { AppShell } from '../shared/trophy/AppShell';
import { Segmented } from '../shared/trophy/Controls';
import { GAMES, SEED_PROGRESS, TIERS } from '../shared/trophy/data';
import { GameHeader } from '../shared/trophy/GameHeader';
import { guideFor, guideStats, SEED_GUIDE } from '../shared/trophy/guides';
import { gameStats, TIER_LABEL, toggleTrophy } from '../shared/trophy/logic';
import { TrophyIcon } from '../shared/trophy/TrophyIcon';

const DEFAULTS = {
    gameId: 'astro',
    tier: 'all',
    status: 'all',
    revealHidden: false,
    query: '',
    expanded: 'astro-2',
};

export default function GameTracker(props) {
    const {
        gameId = DEFAULTS.gameId,
        progress = SEED_PROGRESS,
        guideProgress = SEED_GUIDE,
        tier: tierProp = DEFAULTS.tier,
        status: statusProp = DEFAULTS.status,
        revealHidden = DEFAULTS.revealHidden,
        query: queryProp = DEFAULTS.query,
        expanded = DEFAULTS.expanded,
        onProgressChange,
        onTab,
        onBack,
        onNavigate,
    } = props;
    const game = GAMES.find((g) => g.id === gameId) ?? GAMES[0];
    const reduce = useReducedMotion();

    const [local, setLocal] = useState(progress);
    const [tier, setTier] = useState(tierProp);
    const [status, setStatus] = useState(statusProp);
    const [reveal, setReveal] = useState(revealHidden);
    const [query, setQuery] = useState(queryProp);
    const [open, setOpen] = useState(expanded || null);
    const [peeked, setPeeked] = useState(() => new Set());
    const [toast, setToast] = useState(null);

    // Sinkronkan state dengan props saat render (bukan lewat useEffect).
    const [prev, setPrev] = useState({
        progress,
        tierProp,
        statusProp,
        revealHidden,
        queryProp,
        expanded,
    });
    if (progress !== prev.progress) {
        setPrev((p) => ({ ...p, progress }));
        setLocal(progress);
    }
    if (tierProp !== prev.tierProp) {
        setPrev((p) => ({ ...p, tierProp }));
        setTier(tierProp);
    }
    if (statusProp !== prev.statusProp) {
        setPrev((p) => ({ ...p, statusProp }));
        setStatus(statusProp);
    }
    if (revealHidden !== prev.revealHidden) {
        setPrev((p) => ({ ...p, revealHidden }));
        setReveal(revealHidden);
    }
    if (queryProp !== prev.queryProp) {
        setPrev((p) => ({ ...p, queryProp }));
        setQuery(queryProp);
    }
    if (expanded !== prev.expanded) {
        setPrev((p) => ({ ...p, expanded }));
        setOpen(expanded || null);
    }

    // Tanpa useMemo: komputasinya ringan dan React Compiler memoize otomatis.
    const unlocked = new Set(local[game.id] ?? []);
    const guide = guideStats(
        guideFor(game.id),
        guideProgress[game.id],
        local[game.id],
    );
    const hiddenCount = game.trophies.filter(
        (t) => t.hidden && !unlocked.has(t.id),
    ).length;

    const visible = game.trophies.filter((t) => {
        if (tier !== 'all' && t.tier !== tier) return false;
        if (status === 'locked' && unlocked.has(t.id)) return false;
        if (status === 'unlocked' && !unlocked.has(t.id)) return false;
        if (query) {
            const q = query.toLowerCase();
            const concealed = t.hidden && !unlocked.has(t.id) && !reveal;
            if (
                concealed ||
                !(t.title + ' ' + t.description).toLowerCase().includes(q)
            )
                return false;
        }
        return true;
    });

    function toggle(trophy) {
        const next = toggleTrophy(local, game.id, trophy.id);
        const hadPlat = gameStats(game, local[game.id]).platinum;
        const hasPlat = gameStats(game, next[game.id]).platinum;
        setLocal(next);
        onProgressChange?.(next);
        if (!hadPlat && hasPlat) {
            setToast(`Platinum unlocked — ${game.title}`);
            setTimeout(() => setToast(null), 2600);
        }
    }

    return (
        <AppShell active="library" onNavigate={onNavigate}>
            {/* Header: the game, and how far along it is */}
            <GameHeader
                game={game}
                unlocked={local[game.id]}
                tab="trophies"
                onTab={onTab}
                onBack={onBack}
                guide={{ done: guide.done, total: guide.total }}
            />

            {/* Filters */}
            <div className="sticky top-16 z-20 border-b border-line bg-obsidian/80 backdrop-blur-xl">
                <div className="mx-auto flex max-w-310 flex-wrap items-center gap-2 px-4 py-3 sm:px-8">
                    <label className="relative flex h-9 w-full items-center sm:w-56">
                        <Search className="pointer-events-none absolute left-3 size-4 text-fg-subtle" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search trophies"
                            className="h-full w-full rounded-full border border-line bg-surface pl-9 pr-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright"
                        />
                    </label>
                    <Segmented
                        value={tier}
                        options={['all', ...TIERS]}
                        onChange={setTier}
                        render={(o) =>
                            o === 'all' ? (
                                'All'
                            ) : (
                                <>
                                    <TrophyIcon tier={o} size={14} />
                                    <span className="hidden md:inline">
                                        {TIER_LABEL[o]}
                                    </span>
                                </>
                            )
                        }
                    />
                    <Segmented
                        value={status}
                        options={['all', 'locked', 'unlocked']}
                        onChange={setStatus}
                        render={(o) =>
                            o === 'all'
                                ? 'Any'
                                : o === 'locked'
                                  ? 'Locked'
                                  : 'Unlocked'
                        }
                    />
                    <button
                        type="button"
                        role="switch"
                        aria-checked={reveal}
                        onClick={() => setReveal(!reveal)}
                        className="ml-auto inline-flex h-9 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface pl-3 pr-1.5 text-sm text-fg-muted transition-colors duration-150 ease-out hover:text-fg"
                    >
                        {reveal ? (
                            <Eye className="size-4" />
                        ) : (
                            <EyeOff className="size-4" />
                        )}
                        Hidden trophies
                        <span className="rounded-full bg-white/10 px-1.5 text-xs tabular-nums">
                            {hiddenCount}
                        </span>
                        <span
                            className={`relative h-5 w-9 rounded-full transition-colors duration-150 ease-out ${reveal ? 'bg-cobalt' : 'bg-white/15'}`}
                        >
                            <span
                                className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-150 ease-out ${reveal ? 'translate-x-4.5' : 'translate-x-0.5'}`}
                            />
                        </span>
                    </button>
                </div>
            </div>

            {/* Trophy list */}
            <main className="mx-auto max-w-310 px-4 pb-24 pt-6 sm:px-8">
                {visible.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-line-strong px-6 py-14 text-center text-fg-muted">
                        No trophies match these filters.
                    </p>
                ) : (
                    <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
                        {visible.map((trophy) => {
                            const has = unlocked.has(trophy.id);
                            const isPlat = trophy.tier === 'platinum';
                            const concealed =
                                trophy.hidden &&
                                !has &&
                                !reveal &&
                                !peeked.has(trophy.id);
                            const isExpanded = open === trophy.id;
                            return (
                                <li
                                    key={trophy.id}
                                    className={has ? 'bg-white/2.5' : ''}
                                >
                                    <div className="flex items-start gap-4 px-4 py-4 sm:px-5">
                                        <motion.div
                                            key={has ? 'on' : 'off'}
                                            initial={
                                                reduce
                                                    ? false
                                                    : {
                                                          scale: 0.96,
                                                          opacity: 0.6,
                                                      }
                                            }
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{
                                                duration: 0.2,
                                                ease: [0.23, 1, 0.32, 1],
                                            }}
                                            className={`grid size-12 shrink-0 place-items-center rounded-xl border ${has ? 'border-line-strong bg-white/6' : 'border-line bg-black/20'}`}
                                        >
                                            <TrophyIcon
                                                tier={trophy.tier}
                                                size={28}
                                                locked={!has}
                                            />
                                        </motion.div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                <h3
                                                    className={`font-semibold ${concealed ? 'select-none blur-[5px]' : ''} ${has ? '' : 'text-fg/90'}`}
                                                >
                                                    {trophy.title}
                                                </h3>
                                                <TierLabel tier={trophy.tier} />
                                                {trophy.hidden && !has && (
                                                    <span className="inline-flex items-center gap-1 rounded-md bg-danger/12 px-1.5 py-0.5 text-[11px] font-medium text-danger">
                                                        <TriangleAlert className="size-3" />{' '}
                                                        Spoiler
                                                    </span>
                                                )}
                                            </div>
                                            <div className="relative mt-1">
                                                <p
                                                    className={`text-sm text-fg-muted ${concealed ? 'select-none blur-[5px]' : ''}`}
                                                >
                                                    {trophy.description}
                                                </p>
                                                {concealed && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setPeeked(
                                                                new Set(
                                                                    peeked,
                                                                ).add(
                                                                    trophy.id,
                                                                ),
                                                            )
                                                        }
                                                        className="absolute inset-y-0 left-0 inline-flex items-center gap-1.5 text-sm font-medium text-fg hover:text-cobalt-bright"
                                                    >
                                                        <Eye className="size-3.5" />{' '}
                                                        Reveal this trophy
                                                    </button>
                                                )}
                                            </div>
                                            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-fg-subtle">
                                                <span className="tabular-nums">
                                                    <span
                                                        className={
                                                            trophy.rarity < 10
                                                                ? 'text-platinum'
                                                                : 'text-fg-muted'
                                                        }
                                                    >
                                                        {trophy.rarity.toFixed(
                                                            1,
                                                        )}
                                                        %
                                                    </span>{' '}
                                                    ·{' '}
                                                    {rarityLabel(trophy.rarity)}
                                                </span>
                                                <DifficultyTag
                                                    difficulty={
                                                        trophy.difficulty
                                                    }
                                                />
                                                {!isPlat && (
                                                    <span className="inline-flex items-center gap-1 tabular-nums">
                                                        <Clock className="size-3" />{' '}
                                                        ~
                                                        {trophy.hours < 1
                                                            ? `${Math.round(trophy.hours * 60)} min`
                                                            : `${trophy.hours} h`}
                                                    </span>
                                                )}
                                                <button
                                                    type="button"
                                                    disabled={concealed}
                                                    aria-expanded={isExpanded}
                                                    onClick={() =>
                                                        setOpen(
                                                            isExpanded
                                                                ? null
                                                                : trophy.id,
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white disabled:cursor-not-allowed disabled:text-fg-subtle"
                                                >
                                                    <Lightbulb className="size-3" />{' '}
                                                    Guide & tips
                                                    <ChevronDown
                                                        className={`size-3 transition-transform duration-200 ease-out ${isExpanded ? 'rotate-180' : ''}`}
                                                    />
                                                </button>
                                            </div>
                                        </div>

                                        {isPlat ? (
                                            <span
                                                className={`hidden max-w-37.5 shrink-0 text-right text-xs sm:block ${has ? 'text-platinum' : 'text-fg-subtle'}`}
                                            >
                                                {has
                                                    ? 'Earned'
                                                    : 'Earned automatically with every other trophy'}
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                aria-pressed={has}
                                                onClick={() => toggle(trophy)}
                                                className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-bright ${
                                                    has
                                                        ? 'bg-white text-void hover:bg-platinum'
                                                        : 'border border-line-strong text-fg hover:border-cobalt-bright hover:bg-cobalt/20'
                                                }`}
                                            >
                                                {has ? (
                                                    <>
                                                        <Check className="size-4" />{' '}
                                                        Unlocked
                                                    </>
                                                ) : (
                                                    'Unlock'
                                                )}
                                            </button>
                                        )}
                                    </div>

                                    <AnimatePresence initial={false}>
                                        {isExpanded && (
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
                                                <div className="mx-4 mb-4 ml-20 rounded-xl border border-line bg-black/25 p-4 sm:mr-5 sm:ml-21">
                                                    <p className="text-xs font-medium text-cobalt-bright">
                                                        Guide
                                                    </p>
                                                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-fg">
                                                        {trophy.guide}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </main>

            <AnimatePresence>
                {toast && (
                    <motion.div
                        role="status"
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.96 }}
                        transition={{
                            duration: 0.24,
                            ease: [0.23, 1, 0.32, 1],
                        }}
                        className="glass fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3 shadow-2xl shadow-black/60"
                    >
                        <TrophyIcon tier="platinum" size={28} />
                        <span className="whitespace-nowrap text-sm font-semibold">
                            {toast}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </AppShell>
    );
}

function TierLabel({ tier }) {
    const color = {
        platinum: 'text-platinum',
        gold: 'text-gold',
        silver: 'text-silver',
        bronze: 'text-bronze',
    };
    return (
        <span className={`text-xs font-medium ${color[tier]}`}>
            {TIER_LABEL[tier]}
        </span>
    );
}

function DifficultyTag({ difficulty }) {
    const tone = {
        Easy: 'border-success/30 text-success',
        Medium: 'border-line-strong text-fg-muted',
        Hard: 'border-danger/35 text-danger',
        Grind: 'border-gold/35 text-gold',
    };
    return (
        <span
            className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none ${tone[difficulty]}`}
        >
            {difficulty}
        </span>
    );
}

function rarityLabel(rarity) {
    if (rarity < 5) return 'Ultra rare';
    if (rarity < 15) return 'Very rare';
    if (rarity < 50) return 'Rare';
    return 'Common';
}
