import { useRef, useState } from 'react';

import {
    exportBuiltinSnippet,
    mapsFor,
    normalizeImageSrc,
} from '../shared/trophy/mapData';

/**
 * Membuat kode untuk maps.js dari peta, pin, area, dan ikon yang Anda atur,
 * supaya semua pengunjung situs bisa melihatnya (bukan hanya akun Anda).
 */
export default function PublishPanel({ gameId, mapData, onClose }) {
    const [copied, setCopied] = useState(false);
    const area = useRef(null);
    const code = exportBuiltinSnippet(mapData, gameId);
    // Peta gambar yang alamatnya tidak akan tampil di situs yang terbit
    const problems = mapsFor(mapData, gameId)
        .filter((m) => m.kind !== 'embed')
        .map((m) => ({ name: m.name, error: normalizeImageSrc(m.src).error }))
        .filter((m) => m.error);

    async function copy() {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            area.current?.select(); // cadangan: pilih teks agar bisa disalin dengan Ctrl+C
        }
    }

    return (
        <div className="glass flex flex-col gap-3 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="font-semibold">Publish for everyone</p>
                    <p className="mt-0.5 text-xs text-fg-subtle">
                        Your maps, pins, areas and icons are private to your
                        account. To show them to every visitor, put them in the
                        project code:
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
            <ol className="list-decimal space-y-1 pl-5 text-xs text-fg-muted">
                <li>
                    Image maps must be files in{' '}
                    <code className="text-fg">public/maps/</code> (written as{' '}
                    <code className="text-fg">maps/name.jpg</code>), because a
                    link to your private computer cannot be seen by others.
                </li>
                <li>
                    Copy the code below and paste it into the places named in
                    its comments in maps.js.
                </li>
                <li>
                    Commit and push. After the site redeploys, every visitor
                    sees the result.
                </li>
            </ol>
            {problems.length > 0 && (
                <div
                    role="alert"
                    className="rounded-2xl border border-danger/40 bg-danger/10 p-3 text-xs text-danger"
                >
                    <p className="font-medium">
                        Fix these maps first, or others will not see their
                        images:
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                        {problems.map((m) => (
                            <li key={m.name}>
                                <strong>{m.name}</strong>: {m.error}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <textarea
                ref={area}
                readOnly
                rows={12}
                value={code}
                onFocus={(e) => e.target.select()}
                className="w-full rounded-2xl border border-line bg-black/30 p-3 font-mono text-xs text-fg outline-none"
            />
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={copy}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-line-strong px-4 text-sm font-semibold text-fg transition-colors duration-150 ease-out hover:border-cobalt-bright hover:bg-cobalt/20"
                >
                    {copied ? 'Copied' : 'Copy code'}
                </button>
                <span className="text-xs text-fg-subtle">
                    Pins that others make themselves stay private. Only what is
                    in maps.js is shared.
                </span>
            </div>
        </div>
    );
}
