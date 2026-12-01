import { TIERS } from './data';
import { TrophyIcon } from './TrophyIcon';

export function TierCounts({ counts, size = 'sm', earnedOnly = false }) {
    const icon = size === 'sm' ? 14 : 18;
    return (
        <ul
            className={`flex flex-wrap items-center ${size === 'sm' ? 'gap-x-3 gap-y-1 text-xs' : 'gap-x-5 gap-y-2 text-sm'}`}
        >
            {TIERS.map((tier) => {
                const { earned, total } = counts[tier];
                if (total === 0) return null;
                return (
                    <li
                        key={tier}
                        className="flex items-center gap-1.5 tabular-nums"
                    >
                        <TrophyIcon
                            tier={tier}
                            size={icon}
                            locked={earned === 0}
                        />
                        <span
                            className={
                                earned === 0 ? 'text-fg-subtle' : 'text-fg'
                            }
                        >
                            {earned}
                            {!earnedOnly && (
                                <span className="text-fg-subtle">/{total}</span>
                            )}
                        </span>
                    </li>
                );
            })}
        </ul>
    );
}
