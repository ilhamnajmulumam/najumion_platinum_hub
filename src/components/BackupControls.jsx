import { useRef, useState } from 'react';
import { Cloud, Download, RotateCcw, Upload } from 'lucide-react';

import CloudPanel from './CloudPanel';

const APP_ID = 'trophy-log';
const VERSION = 1;

function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
}

const barButton =
    'inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-fg-muted transition-colors duration-150 ease-out hover:bg-white/10 hover:text-fg';

export default function BackupControls({
    progress,
    guide,
    items,
    playtime,
    mapData,
    cloud,
    onImport,
    onReset,
}) {
    const inputRef = useRef(null);
    const [message, setMessage] = useState('');
    const [cloudOpen, setCloudOpen] = useState(false);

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
            mapData,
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
            // `items` dan `playtime` opsional supaya backup lama tetap bisa diimpor.
            if (
                data?.app !== APP_ID ||
                !isPlainObject(data.progress) ||
                !isPlainObject(data.guide) ||
                (data.items !== undefined && !isPlainObject(data.items)) ||
                (data.playtime !== undefined &&
                    !isPlainObject(data.playtime)) ||
                (data.mapData !== undefined && !isPlainObject(data.mapData))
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
                mapData: data.mapData ?? null,
            });
            flash('Progres berhasil dipulihkan.');
        } catch {
            flash('Gagal membaca file backup.');
        }
    }

    function handleReset() {
        if (
            !window.confirm(
                'Semua progres (trophy, roadmap, items, playtime) akan dihapus dan kembali ke 0. ' +
                    'Jika Anda login ke Cloud, data di cloud ikut terhapus. Lanjutkan?',
            )
        )
            return;
        onReset();
        flash('Semua progres sudah di-reset ke 0.');
    }

    // Titik status di tombol Cloud
    const dot = !cloud?.user
        ? null
        : cloud.status === 'error'
          ? 'bg-danger'
          : cloud.status === 'syncing'
            ? 'bg-cobalt-bright'
            : cloud.status === 'synced'
              ? 'bg-success'
              : 'bg-fg-subtle';

    return (
        <div className="flex flex-col items-end gap-2">
            {message && (
                <p
                    role="status"
                    className="glass rounded-xl px-3 py-2 text-xs text-fg"
                >
                    {message}
                </p>
            )}
            {cloud?.configured && cloudOpen && <CloudPanel cloud={cloud} />}
            <div className="glass flex items-center gap-1 rounded-full p-1 text-sm">
                {cloud?.configured && (
                    <button
                        type="button"
                        onClick={() => setCloudOpen(!cloudOpen)}
                        aria-expanded={cloudOpen}
                        className={barButton}
                    >
                        <Cloud className="size-4" /> Cloud
                        {dot && (
                            <span className={`size-2 rounded-full ${dot}`} />
                        )}
                    </button>
                )}
                <button
                    type="button"
                    onClick={handleExport}
                    className={barButton}
                >
                    <Download className="size-4" /> Export
                </button>
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className={barButton}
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
