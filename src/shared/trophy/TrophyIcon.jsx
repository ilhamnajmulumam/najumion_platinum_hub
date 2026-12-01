import { useId } from 'react';

export function TrophyIcon({ tier, size = 20, locked = false, className }) {
    const uid = useId().replace(/:/g, '');
    const stops = METAL[tier];
    const fill = locked ? 'none' : `url(#m-${uid})`;
    const stroke = locked ? 'rgb(255 255 255 / 0.28)' : stops[3];
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={className}
            aria-hidden
        >
            <defs>
                <linearGradient id={`m-${uid}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={stops[0]} />
                    <stop offset="45%" stopColor={stops[1]} />
                    <stop offset="70%" stopColor={stops[2]} />
                    <stop offset="100%" stopColor={stops[3]} />
                </linearGradient>
            </defs>
            <path
                d="M7 3h10v3h3a1 1 0 0 1 1 1c0 3-2 5-4.6 5.4A5.5 5.5 0 0 1 13 15.4V18h3v3H8v-3h3v-2.6A5.5 5.5 0 0 1 7.6 12.4C5 12 3 10 3 7a1 1 0 0 1 1-1h3V3Zm0 5H5.1c.3 1.4 1.1 2.3 2.2 2.6A9 9 0 0 1 7 8.6V8Zm10 0v.6c0 .7-.1 1.4-.3 2 1.1-.3 1.9-1.2 2.2-2.6H17Z"
                fill={fill}
                stroke={stroke}
                strokeWidth={locked ? 1.2 : 0.6}
                strokeLinejoin="round"
            />
            {!locked && (
                <path
                    d="M9 5.2h2.2v5.6c-.9-.6-1.8-2.4-2.2-5.6Z"
                    fill="white"
                    opacity={0.35}
                />
            )}
        </svg>
    );
}

/** Light → mid → shadow → rim, per metal. Platinum shifts through blue and violet for its iridescence. */
const METAL = {
    platinum: ['#f2f8ff', '#a9cbff', '#c9b6ff', '#6c8fd6'],
    gold: ['#fff1b8', '#f0c75e', '#c9932a', '#8a5d12'],
    silver: ['#ffffff', '#d4dbe5', '#9aa6b6', '#5f6b7c'],
    bronze: ['#f7c49a', '#d08a58', '#a35f30', '#6a3a18'],
};
