import { HardDrive } from 'lucide-react';

import { ME } from './data';
import { TrophyIcon } from './TrophyIcon';

export function AppShell({ active, onNavigate, children }) {
    return (
        <div className="ps-backdrop min-h-full w-full text-fg">
            <header className="sticky top-0 z-30 border-b border-line bg-obsidian/70 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-310 items-center gap-4 px-4 sm:gap-8 sm:px-8">
                    <div className="flex shrink-0 items-center gap-2.5">
                        <TrophyIcon tier="platinum" size={22} />
                        <span className="text-[15px] font-semibold tracking-tight">
                            Trophy Log
                        </span>
                    </div>
                    <nav className="flex items-center gap-1">
                        {NAV.map((item) => {
                            const on = item.id === active;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => onNavigate?.(item.id)}
                                    className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ease-out sm:px-4 ${
                                        on
                                            ? 'bg-white text-void'
                                            : 'text-fg-muted hover:bg-surface-strong hover:text-fg'
                                    } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-bright`}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>
                    <div className="ml-auto flex items-center gap-3">
                        <span className="hidden items-center gap-1.5 text-xs text-fg-subtle md:flex">
                            <HardDrive className="size-3.5" />
                            Saved on this device
                        </span>
                        <img
                            src={ME.avatar}
                            alt=""
                            className="size-8 rounded-full ring-1 ring-line-strong"
                        />
                        <span className="hidden text-sm font-medium sm:inline">
                            {ME.handle}
                        </span>
                    </div>
                </div>
            </header>
            {children}
        </div>
    );
}

const NAV = [
    { id: 'library', label: 'Library' },
    { id: 'compare', label: 'Compare' },
];
