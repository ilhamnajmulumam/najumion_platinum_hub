import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, Square } from 'lucide-react';

import { GAMES } from '../shared/trophy/data';
import { formatClock } from '../shared/trophy/playtime';
import { useNow } from '../shared/trophy/useNow';

// Setelah selama ini, tampilkan pengingat "lupa menghentikan?"
const LONG_RUN_SECONDS = 6 * 3600;

/**
 * Pemutar mini untuk stopwatch: tetap terlihat di pojok kanan bawah saat Anda
 * berpindah halaman, mirip miniplayer YouTube.
 *
 * Dipasang HANYA saat ada stopwatch yang berjalan (`active` tidak kosong).
 * Saat `hidden` bernilai true tampilannya disembunyikan (mis. sedang membuka tab
 * Playtime game yang sama), tetapi judul tab browser tetap diperbarui.
 */
export default function ActiveTimer({
    active,
    hidden = false,
    onStop,
    onOpen,
}) {
    const now = useNow();
    const reduce = useReducedMotion();
    const [collapsed, setCollapsed] = useState(false);

    const game = GAMES.find((g) => g.id === active.gameId);
    const title = game?.title ?? 'Unknown game';
    const elapsed = Math.max(0, (now - active.startedAt) / 1000);
    const clock = formatClock(elapsed);

    // Tampilkan waktu berjalan di judul tab browser
    useEffect(() => {
        const previous = document.title;
        document.title = `● ${clock} · ${title}`;
        return () => {
            document.title = previous;
        };
    }, [clock, title]);

    if (hidden) return null;

    const motionProps = {
        initial: reduce ? false : { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
    };

    const dot = (
        <span className="size-2 shrink-0 animate-pulse rounded-full bg-cobalt-bright motion-reduce:animate-none" />
    );

    if (collapsed) {
        return (
            <motion.div
                {...motionProps}
                role="region"
                aria-label="Playtime tracker"
                className="glass flex items-center gap-2 rounded-full py-1.5 pl-3 pr-1.5 text-sm shadow-2xl shadow-black/50"
            >
                {dot}
                <button
                    type="button"
                    onClick={onOpen}
                    aria-label={`Open ${title} playtime`}
                    className="font-semibold tabular-nums"
                >
                    {clock}
                </button>
                <button
                    type="button"
                    onClick={() => setCollapsed(false)}
                    aria-label="Expand tracker"
                    className="grid size-7 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                >
                    <ChevronUp className="size-4" />
                </button>
                <button
                    type="button"
                    onClick={onStop}
                    aria-label="Stop and save session"
                    className="grid size-7 place-items-center rounded-full bg-cobalt text-white transition-colors duration-150 ease-out hover:bg-cobalt-bright"
                >
                    <Square className="size-3.5" />
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div
            {...motionProps}
            role="region"
            aria-label="Playtime tracker"
            className="glass flex w-72 max-w-[calc(100vw-2rem)] flex-col gap-3 rounded-2xl p-3 shadow-2xl shadow-black/50"
        >
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onOpen}
                    aria-label={`Open ${title} playtime`}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                    {game && (
                        <img
                            src={game.cover}
                            alt=""
                            className="aspect-3/4 w-10 shrink-0 rounded-md object-cover"
                        />
                    )}
                    <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-xs text-cobalt-bright">
                            {dot} Tracking playtime
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold">
                            {title}
                        </span>
                    </span>
                </button>
                <button
                    type="button"
                    onClick={() => setCollapsed(true)}
                    aria-label="Minimize tracker"
                    className="grid size-8 shrink-0 place-items-center rounded-full text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                >
                    <ChevronDown className="size-4" />
                </button>
            </div>

            <div className="flex items-center justify-between gap-3">
                <span className="text-2xl font-semibold tabular-nums">
                    {clock}
                </span>
                <button
                    type="button"
                    onClick={onStop}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cobalt px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-cobalt-bright active:scale-[0.97]"
                >
                    <Square className="size-4" /> Stop &amp; save
                </button>
            </div>

            {elapsed >= LONG_RUN_SECONDS && (
                <p className="text-xs text-danger">
                    Running for a long time. Did you forget to stop?
                </p>
            )}
        </motion.div>
    );
}
