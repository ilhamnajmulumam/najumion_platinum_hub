import { ICON_PRESETS } from '../shared/trophy/mapIcons';
import { resolveSrc } from '../shared/trophy/mapData';

/**
 * Menggambar ikon dari spesifikasi { kind, value }.
 * `color` hanya berlaku untuk ikon preset (emoji dan gambar memakai warnanya sendiri).
 */
export default function IconGlyph({ spec, color, className = 'size-4' }) {
    if (spec.kind === 'emoji') {
        return (
            <span aria-hidden className="text-sm leading-none">
                {spec.value}
            </span>
        );
    }
    if (spec.kind === 'image') {
        return (
            <img
                src={resolveSrc(spec.value)}
                alt=""
                draggable={false}
                className="size-5 object-contain"
            />
        );
    }
    const Icon = ICON_PRESETS[spec.value] ?? ICON_PRESETS.pin;
    return (
        <Icon
            aria-hidden
            className={className}
            style={color ? { color } : undefined}
        />
    );
}
