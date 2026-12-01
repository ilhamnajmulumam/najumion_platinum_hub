import { motion } from 'framer-motion';

export function ProgressBar({
    value,
    complete = false,
    height = 4,
    tone = 'cobalt',
}) {
    const fill = complete
        ? 'bg-platinum'
        : tone === 'amber'
          ? 'bg-rival'
          : 'bg-cobalt-bright';
    return (
        <div
            className="w-full overflow-hidden rounded-full bg-white/8"
            style={{ height }}
        >
            <motion.div
                className={`h-full rounded-full ${fill}`}
                initial={false}
                animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
                transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            />
        </div>
    );
}
