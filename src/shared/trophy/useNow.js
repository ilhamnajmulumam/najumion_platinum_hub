// Hook "waktu sekarang" yang berdetik tiap detik.
// Simpan di: src/shared/trophy/useNow.js
//
// Satu interval dipakai bersama oleh semua komponen yang memanggil useNow(),
// dan otomatis berhenti bila tidak ada komponen yang memakainya.
import { useSyncExternalStore } from 'react';

let current = Date.now();
let timer = null;
const listeners = new Set();

function subscribe(callback) {
    listeners.add(callback);
    current = Date.now();
    if (!timer) {
        timer = setInterval(() => {
            current = Date.now();
            listeners.forEach((l) => l());
        }, 1000);
    }
    return () => {
        listeners.delete(callback);
        if (listeners.size === 0 && timer) {
            clearInterval(timer);
            timer = null;
        }
    };
}

const getSnapshot = () => current;

export function useNow() {
    return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
