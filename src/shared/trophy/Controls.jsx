export function Segmented({ value, options, onChange, render }) {
    return (
        <div className="flex rounded-full border border-line bg-surface p-0.5">
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    aria-pressed={value === option}
                    onClick={() => onChange(option)}
                    className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-cobalt-bright ${
                        value === option
                            ? 'bg-white text-void'
                            : 'text-fg-muted hover:text-fg'
                    }`}
                >
                    {render ? render(option) : option}
                </button>
            ))}
        </div>
    );
}

export function PlatformTag({ platform }) {
    return (
        <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                platform === 'PS5'
                    ? 'bg-white/90 text-void'
                    : 'border border-line-strong text-fg-muted'
            }`}
        >
            {platform}
        </span>
    );
}
