import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';

const APP_ID = 'trophy-log';
const VERSION = 1;

function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
}

export default function BackupControls({
    progress,
    guide,
    items,
    playtime,
    onImport,
    onReset,
}) {
    const inputRef = useRef(null);
    const [message, setMessage] = useState('');

    function flash(text) {
        setMessage(text);
        setTimeout(() => setMessage(''), 3500);
    }

    function handleExport() {
        const payload = {
            app: APP_ID,
            version: VERSION,
            exportedAt: new Date().toISOString(),
            progress,
            guide,
            items,
            playtime,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], {
            type: 'application/json',
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `trophy-log-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        flash('Backup berhasil diunduh.');
    }

    async function handleFile(e) {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        try {
            const data = JSON.parse(await file.text());
            // `items` opsional supaya backup lama (sebelum tab Items) tetap bisa diimpor.
            if (
                data?.app !== APP_ID ||
                !isPlainObject(data.progress) ||
                !isPlainObject(data.guide) ||
                (data.items !== undefined && !isPlainObject(data.items)) ||
                (data.playtime !== undefined && !isPlainObject(data.playtime))
            ) {
                flash('File tidak valid: bukan backup Trophy Log.');
                return;
            }
            if (
                !window.confirm(
                    'Import akan menimpa progres di browser ini. Lanjutkan?',
                )
            )
                return;
            onImport({
                progress: data.progress,
                guide: data.guide,
                items: data.items ?? null,
                playtime: data.playtime ?? null,
            });
            flash('Progres berhasil dipulihkan.');
        } catch {
            flash('Gagal membaca file backup.');
        }
    }

    function handleReset() {
        if (
            !window.confirm(
                'Semua progres (trophy, roadmap, items, playtime) akan dihapus dan kembali ke 0. Lanjutkan?',
            )
        )
            return;
        onReset();
        flash('Semua progres sudah di-reset ke 0.');
    }

    return (
        <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
            {message && (
                <p
                    role="status"
                    className="glass rounded-xl px-3 py-2 text-xs text-fg"
                >
                    {message}
                </p>
            )}
            <div className="glass flex items-center gap-1 rounded-full p-1 text-sm">
                <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                >
                    <Download className="size-4" /> Export
                </button>
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg"
                >
                    <Upload className="size-4" /> Import
                </button>
                <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-danger"
                >
                    <RotateCcw className="size-4" /> Reset
                </button>
                <input
                    ref={inputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFile}
                    className="hidden"
                />
            </div>
        </div>
    );
}
