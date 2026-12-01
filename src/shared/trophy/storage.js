import { useEffect, useState } from 'react';

export function usePersistentState(key, initial) {
    const [value, setValue] = useState(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* storage penuh atau diblokir */
        }
    }, [key, value]);

    return [value, setValue];
}

export function exportBackup(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'najumion-backup.json';
    a.click();
    URL.revokeObjectURL(url);
}

export async function importBackup(file) {
    return JSON.parse(await file.text());
}
