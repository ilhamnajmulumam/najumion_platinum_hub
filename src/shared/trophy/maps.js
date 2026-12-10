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

export function defaultMapsFor(gameId) {
    return MAPS[gameId] ?? [];
}
