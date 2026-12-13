// Peta bawaan per game. Simpan di: src/shared/trophy/maps.js
//
// Anda TIDAK wajib mengisi file ini. Peta juga bisa ditambah langsung dari tab Map
// (tombol "Add map"), dan posisi pin bisa ditentukan dengan mengklik di peta.
// Isi file ini hanya bila Anda ingin peta/pin tertentu ikut di dalam kode.
//
// Cara menambah peta:
// 1. Taruh gambar peta di folder public/maps/, mis. public/maps/astro-galaxy.jpg
// 2. Tambahkan entri di bawah. `src` ditulis tanpa awalan "/", mis. 'maps/astro-galaxy.jpg'
//    (URL lengkap https://... juga boleh).
//    Untuk peta tertanam (embed) dari situs lain, tambahkan `kind: 'embed'` dan isi `src`
//    dengan alamat https:// dari kode embed. Pin dan area tidak tersedia di peta embed.
// 3. `pins` (opsional): posisi item dalam PERSEN dari lebar/tinggi gambar.
//    x = 0 di tepi kiri, 100 di tepi kanan; y = 0 di tepi atas, 100 di tepi bawah.
//    Kuncinya adalah id item dari items.js.
//
// 4. `areas` (opsional): membagi satu gambar peta menjadi beberapa bagian (mis. distrik).
//    Tiap area adalah kotak dalam persen: x,y = sudut kiri-atas; w,h = lebar dan tinggi.
//    Area juga bisa digambar langsung di tab Map lewat tombol "Add area".
//
// ID peta (`id`) harus unik per game dan jangan diubah setelah dipakai.

export const MAPS = {
    // astro: [
    //     {
    //         id: 'galaxy',
    //         name: 'Galaxy',
    //         src: 'maps/astro-galaxy.jpg',
    //         pins: {
    //             'astro-i-1': { x: 42.5, y: 61.2 },
    //             'astro-i-2': { x: 70, y: 30 },
    //         },
    //         areas: [
    //             { id: 'north', name: 'North', x: 0, y: 0, w: 50, h: 50 },
    //         ],
    //     },
    // ],
};

// Ikon pin bawaan, terlihat oleh SEMUA pengunjung. Urutan prioritas (yang pertama menang):
//   items[idItem]  >  categories[namaKategori]  >  game  >  ikon standar
// Tiap spesifikasi: { kind: 'preset' | 'emoji' | 'image', value, color }
//   preset : value = nama di ICON_PRESETS (src/shared/trophy/mapIcons.js), mis. 'flower'
//   emoji  : value = emoji, mis. '🌸'
//   image  : value = file di public/ (mis. 'icons/flower.png') atau URL https://
//   color  : warna lingkaran pin, format '#rrggbb' (opsional)
// Ikon yang Anda atur lewat tombol "Icons" di tab Map bersifat pribadi per akun.
// Tombol "Publish" di tab Map membuatkan kode untuk ditempel di sini.
export const ICONS = {
    // Assassin's Creed Syndicate: satu ikon dan warna per jenis koleksi (terlihat semua pengunjung).
    syndicate: {
        categories: {
            'Helix Glitches': {
                kind: 'preset',
                value: 'zap',
                color: '#06b6d4',
            },
            'Secrets of London (Music Boxes)': {
                kind: 'preset',
                value: 'music',
                color: '#ec4899',
            },
            'Vintage Beer Bottles': {
                kind: 'preset',
                value: 'bottle',
                color: '#f59e0b',
            },
            'Pressed Flowers': {
                kind: 'preset',
                value: 'flower',
                color: '#22c55e',
            },
            'Historical Posters (Illustrations)': {
                kind: 'preset',
                value: 'poster',
                color: '#a855f7',
            },
            'Royal Correspondence': {
                kind: 'preset',
                value: 'crown',
                color: '#ef4444',
            },
            'Letters From the Front': {
                kind: 'preset',
                value: 'mail',
                color: '#94a3b8',
            },
            Chests: { kind: 'preset', value: 'chest', color: '#d97706' },
            'Locked Chests': {
                kind: 'preset',
                value: 'lock',
                color: '#b91c1c',
            },
        },
    },
    // astro: {
    //     game: { kind: 'preset', value: 'pin', color: '#3b6cf0' },
    //     categories: { Collectibles: { kind: 'emoji', value: '🧩' } },
    //     items: { 'astro-i-3': { kind: 'preset', value: 'star', color: '#f59e0b' } },
    // },
};

export function defaultMapsFor(gameId) {
    return MAPS[gameId] ?? [];
}

export function defaultIconsFor(gameId) {
    return ICONS[gameId] ?? null;
}
