import { useState } from 'react';

import {
    FALLBACK_ICON,
    readableOn,
    removeIconOverride,
    resolveIcon,
    setIconOverride,
} from '../shared/trophy/mapData';
import {
    EMOJI_SUGGESTIONS,
    ICON_PRESETS,
    PALETTE,
} from '../shared/trophy/mapIcons';
import IconGlyph from './IconGlyph';

const inputClass =
    'h-9 w-full rounded-full border border-line bg-surface px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus-visible:border-cobalt-bright';
const pillButton =
    'inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong px-4 text-sm font-semibold text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20 disabled:opacity-50';
const chip = (active) =>
    `inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm transition-colors duration-150 ease-out ${
        active
            ? 'border-cobalt-bright bg-cobalt/25 text-fg'
            : 'border-line text-fg-muted hover:text-fg'
    }`;

const SCOPES = [
    { id: 'game', label: 'All items' },
    { id: 'category', label: 'A category' },
    { id: 'item', label: 'One item' },
];

const isHex = (v) => /^#[0-9a-fA-F]{6}$/.test(v);

/** Panel untuk mengubah ikon pin: per game, per kategori, atau per item. */
export default function IconEditor({
    gameId,
    items,
    mapData,
    onChange,
    onClose,
}) {
    const categories = [...new Set(items.map((i) => i.category))];

    const [scope, setScope] = useState('game');
    const [category, setCategory] = useState(categories[0] ?? '');
    const [itemId, setItemId] = useState(items[0]?.id ?? '');
    const [tab, setTab] = useState('icons'); // icons | emoji | image
    const [emoji, setEmoji] = useState('');
    const [image, setImage] = useState('');
    const [hex, setHex] = useState('');

    const key =
        scope === 'category' ? category : scope === 'item' ? itemId : null;
    const user = mapData.icons?.[gameId] ?? {};
    const override =
        scope === 'game'
            ? user.game
            : scope === 'category'
              ? user.categories?.[category]
              : user.items?.[itemId];

    // Contoh item untuk pratinjau (ikon efektif setelah semua pewarisan)
    const sample =
        scope === 'item'
            ? items.find((i) => i.id === itemId)
            : scope === 'category'
              ? items.find((i) => i.category === category)
              : items[0];
    const effective = sample
        ? resolveIcon(mapData, gameId, sample)
        : FALLBACK_ICON;
    const ready = scope === 'game' || Boolean(key);

    function apply(patch) {
        if (!ready) return;
        onChange(setIconOverride(mapData, gameId, scope, key, patch));
    }

    function reset() {
        if (!ready) return;
        onChange(removeIconOverride(mapData, gameId, scope, key));
    }

    const target =
        scope === 'game'
            ? 'every item in this game'
            : scope === 'category'
              ? `every item in "${category}"`
              : `"${sample?.name ?? '…'}"`;

    return (
        <div className="glass flex flex-col gap-4 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="font-semibold">Pin icons</p>
                    <p className="mt-0.5 text-xs text-fg-subtle">
                        Priority: one item, then its category, then the whole
                        game. Icons you set here are private to your account.
                        Use Publish to show them to everyone.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    className="text-sm font-medium text-cobalt-bright transition-colors duration-150 ease-out hover:text-white"
                >
                    Close
                </button>
            </div>

            {items.length === 0 ? (
                <p className="text-sm text-fg-muted">
                    This game has no items yet. Add items first, then set their
                    icons.
                </p>
            ) : (
                <>
                    {/* Cakupan */}
                    <div className="flex flex-wrap items-center gap-2">
                        {SCOPES.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                aria-pressed={scope === s.id}
                                onClick={() => setScope(s.id)}
                                className={chip(scope === s.id)}
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    {scope === 'category' && (
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            aria-label="Category"
                            className={inputClass}
                        >
                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    )}
                    {scope === 'item' && (
                        <select
                            value={itemId}
                            onChange={(e) => setItemId(e.target.value)}
                            aria-label="Item"
                            className={inputClass}
                        >
                            {items.map((i) => (
                                <option key={i.id} value={i.id}>
                                    {i.category} — {i.name}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Pratinjau */}
                    <div className="flex items-center gap-3">
                        <span
                            className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-white/80 shadow-lg"
                            style={{ backgroundColor: effective.color }}
                        >
                            <IconGlyph
                                spec={effective}
                                color={readableOn(effective.color)}
                                className="size-5"
                            />
                        </span>
                        <p className="text-sm text-fg-muted">
                            Editing the icon for{' '}
                            <span className="text-fg">{target}</span>.{' '}
                            {override
                                ? 'This level has its own setting.'
                                : 'Nothing set at this level yet (inherited).'}
                        </p>
                    </div>

                    {/* Jenis ikon */}
                    <div className="flex flex-wrap gap-2">
                        {[
                            ['icons', 'Icons'],
                            ['emoji', 'Emoji'],
                            ['image', 'Your image'],
                        ].map(([id, label]) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={tab === id}
                                onClick={() => setTab(id)}
                                className={chip(tab === id)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {tab === 'icons' && (
                        <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-10">
                            {Object.keys(ICON_PRESETS).map((name) => {
                                const on =
                                    override?.kind === 'preset' &&
                                    override.value === name;
                                return (
                                    <button
                                        key={name}
                                        type="button"
                                        title={name}
                                        aria-label={name}
                                        aria-pressed={on}
                                        onClick={() =>
                                            apply({
                                                kind: 'preset',
                                                value: name,
                                            })
                                        }
                                        className={`grid aspect-square place-items-center rounded-lg border transition-colors duration-150 ease-out ${
                                            on
                                                ? 'border-cobalt-bright bg-cobalt/25 text-fg'
                                                : 'border-line text-fg-muted hover:border-line-strong hover:text-fg'
                                        }`}
                                    >
                                        <IconGlyph
                                            spec={{
                                                kind: 'preset',
                                                value: name,
                                            }}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {tab === 'emoji' && (
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-wrap gap-1.5">
                                {EMOJI_SUGGESTIONS.map((e) => (
                                    <button
                                        key={e}
                                        type="button"
                                        aria-label={`Use ${e}`}
                                        onClick={() =>
                                            apply({ kind: 'emoji', value: e })
                                        }
                                        className="grid size-9 place-items-center rounded-lg border border-line text-lg transition-colors duration-150 ease-out hover:border-line-strong"
                                    >
                                        {e}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    value={emoji}
                                    onChange={(e) => setEmoji(e.target.value)}
                                    placeholder="Or type any emoji or short text"
                                    maxLength={8}
                                    className={inputClass}
                                />
                                <button
                                    type="button"
                                    disabled={!emoji.trim()}
                                    onClick={() =>
                                        apply({ kind: 'emoji', value: emoji })
                                    }
                                    className={pillButton}
                                >
                                    Use
                                </button>
                            </div>
                        </div>
                    )}

                    {tab === 'image' && (
                        <div className="flex flex-col gap-2">
                            <div className="flex gap-2">
                                <input
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                    placeholder="icons/flower.png or https://…"
                                    className={inputClass}
                                />
                                <button
                                    type="button"
                                    disabled={!image.trim()}
                                    onClick={() =>
                                        apply({ kind: 'image', value: image })
                                    }
                                    className={pillButton}
                                >
                                    Use
                                </button>
                            </div>
                            <p className="text-xs text-fg-subtle">
                                Put small square images (a transparent PNG about
                                64×64 works well) in{' '}
                                <code className="text-fg-muted">
                                    public/icons/
                                </code>{' '}
                                and type{' '}
                                <code className="text-fg-muted">
                                    icons/name.png
                                </code>
                                . Image icons keep their own colors.
                            </p>
                        </div>
                    )}

                    {/* Warna */}
                    <div className="flex flex-col gap-2">
                        <p className="text-xs text-fg-subtle">Pin color</p>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {PALETTE.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    aria-label={`Color ${c}`}
                                    aria-pressed={override?.color === c}
                                    onClick={() => apply({ color: c })}
                                    className={`size-7 rounded-full border-2 transition-transform duration-150 ease-out hover:scale-110 ${
                                        override?.color === c
                                            ? 'border-white'
                                            : 'border-line'
                                    }`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                            <input
                                value={hex}
                                onChange={(e) => setHex(e.target.value)}
                                placeholder="#rrggbb"
                                maxLength={7}
                                aria-label="Custom color"
                                className={`${inputClass} w-28`}
                            />
                            <button
                                type="button"
                                disabled={!isHex(hex)}
                                onClick={() => apply({ color: hex })}
                                className={pillButton}
                            >
                                Use color
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={reset}
                            disabled={!override}
                            className={pillButton}
                        >
                            Reset this level
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
