// Daftar item yang bisa didapat di tiap game.
// Simpan di: src/shared/trophy/items.js
//
// ATURAN PENTING:
// - `id` item harus unik dan JANGAN diubah setelah dipakai (progres disimpan per id).
// - Menambah item/game baru aman: progres lama tidak terpengaruh.
// - Isi di bawah hanyalah CONTOH. Ganti dengan item game Anda.

const item = (id, category, name, description = '') => ({
    id,
    category,
    name,
    description,
});

export const ITEMS = {
    astro: [
        item(
            'astro-i-1',
            'Collectibles',
            'Puzzle Piece — Sky Garden',
            'Behind the cracked wall after the second checkpoint.',
        ),
        item(
            'astro-i-2',
            'Collectibles',
            'Puzzle Piece — Tropical Tropic',
            'Hidden in the cave to the right of the beach.',
        ),
        item(
            'astro-i-3',
            'Collectibles',
            'Rare Bot — Captain',
            'Rescue him at the end of the speedrun level.',
        ),
        item(
            'astro-i-4',
            'Outfits',
            'Space Suit',
            'Gatcha machine in the Crash Site.',
        ),
        item(
            'astro-i-5',
            'Outfits',
            'Explorer Hat',
            'Gatcha machine in the Crash Site.',
        ),
        item(
            'astro-i-6',
            'Upgrades',
            'Radar Upgrade',
            'Buy it at the Gatcha Lab. Pings bots within range.',
        ),
    ],
    syndicate: [
        // ==========================================
        // WHITECHAPEL
        // ==========================================
        item(
            'acs-wc-1',
            'Collectibles',
            'Helix Glitches — Whitechapel (12)',
            '12 Helix Glitch tersebar di area industri, atap pabrik, dan gang sempit Whitechapel.',
        ),
        item(
            'acs-wc-2',
            'Collectibles',
            'Vintage Beer Bottles — Whitechapel (3)',
            '3 Vintage Beer Bottle tersembunyi di dalam bangunan/kedai sekitar Whitechapel.',
        ),
        item(
            'acs-wc-3',
            'Collectibles',
            'Pressed Flowers — Whitechapel (3)',
            '3 Pressed Flower berada di sudut area terbuka dan taman kecil Whitechapel.',
        ),
        item(
            'acs-wc-4',
            'Collectibles',
            'Historical Posters — Whitechapel (5)',
            '5 Historical Poster (Illustrations) tertempel di dinding dan lorong Whitechapel.',
        ),
        item(
            'acs-wc-5',
            'Collectibles',
            'Secrets of London — Whitechapel (4)',
            '4 Music Box (Secrets of London) di Whitechapel untuk membuka Aegis Outfit.',
        ),
        item(
            'acs-wc-6',
            'Collectibles',
            'Chests & Locked Chests — Whitechapel (25 Chests, 2 Locked)',
            '25 peti biasa dan 2 peti terkunci di wilayah Whitechapel.',
        ),

        // ==========================================
        // CITY OF LONDON
        // ==========================================
        item(
            'acs-cl-1',
            'Collectibles',
            'Helix Glitches — City of London (30)',
            '30 Helix Glitch di kubah, menara, dan bangunan tinggi sekitar City of London.',
        ),
        item(
            'acs-cl-2',
            'Collectibles',
            'Vintage Beer Bottles — City of London (5)',
            '5 Vintage Beer Bottle di dalam bangunan sekitar City of London.',
        ),
        item(
            'acs-cl-3',
            'Collectibles',
            'Pressed Flowers — City of London (5)',
            '5 Pressed Flower di area taman dan halaman sekitar City of London.',
        ),
        item(
            'acs-cl-4',
            'Collectibles',
            'Historical Posters — City of London (10)',
            '10 Historical Poster (Illustrations) di dinding dan gang sekitar City of London.',
        ),
        item(
            'acs-cl-5',
            'Collectibles',
            'Secrets of London — City of London (5)',
            '5 Music Box (Secrets of London) di City of London; lokasi Reuge Vault juga berada di sini.',
        ),
        item(
            'acs-cl-6',
            'Collectibles',
            'Chests & Locked Chests — City of London (65 Chests, 5 Locked)',
            '65 peti biasa dan 5 peti terkunci di wilayah City of London.',
        ),

        // ==========================================
        // THE STRAND
        // ==========================================
        item(
            'acs-st-1',
            'Collectibles',
            'Helix Glitches — The Strand (23)',
            '23 Helix Glitch di sekitar Trafalgar Square, teater, dan atap bangunan The Strand.',
        ),
        item(
            'acs-st-2',
            'Collectibles',
            'Vintage Beer Bottles — The Strand (4)',
            '4 Vintage Beer Bottle di dalam bangunan sekitar The Strand.',
        ),
        item(
            'acs-st-3',
            'Collectibles',
            'Pressed Flowers — The Strand (5)',
            '5 Pressed Flower di area taman dan halaman The Strand.',
        ),
        item(
            'acs-st-4',
            'Collectibles',
            'Historical Posters — The Strand (8)',
            '8 Historical Poster (Illustrations) di dinding dan gang sekitar The Strand.',
        ),
        item(
            'acs-st-5',
            'Collectibles',
            'Secrets of London — The Strand (4)',
            '4 Music Box (Secrets of London) di wilayah The Strand.',
        ),
        item(
            'acs-st-6',
            'Collectibles',
            'Chests & Locked Chests — The Strand (50 Chests, 4 Locked)',
            '50 peti biasa dan 4 peti terkunci di wilayah The Strand.',
        ),

        // ==========================================
        // WESTMINSTER
        // ==========================================
        item(
            'acs-wm-1',
            'Collectibles',
            'Helix Glitches — Westminster (28)',
            '28 Helix Glitch di sekitar Big Ben, istana, dan taman besar Westminster.',
        ),
        item(
            'acs-wm-2',
            'Collectibles',
            'Vintage Beer Bottles — Westminster (4)',
            '4 Vintage Beer Bottle di dalam bangunan sekitar Westminster.',
        ),
        item(
            'acs-wm-3',
            'Collectibles',
            'Pressed Flowers — Westminster (6)',
            '6 Pressed Flower di taman dan area sekitar Westminster.',
        ),
        item(
            'acs-wm-4',
            'Collectibles',
            'Historical Posters — Westminster (10)',
            '10 Historical Poster (Illustrations) di dinding dan lorong Westminster.',
        ),
        item(
            'acs-wm-5',
            'Collectibles',
            'Secrets of London — Westminster (7)',
            '7 Music Box (Secrets of London) di wilayah Westminster.',
        ),
        item(
            'acs-wm-6',
            'Collectibles',
            'Royal Correspondence — Westminster (12)',
            'Seluruh 12 Royal Correspondence berada di Westminster, di sekitar Buckingham Palace.',
        ),
        item(
            'acs-wm-7',
            'Collectibles',
            'Chests & Locked Chests — Westminster (60 Chests, 5 Locked)',
            '60 peti biasa dan 5 peti terkunci (termasuk skema gear tingkat tinggi) di Westminster.',
        ),

        // ==========================================
        // THE THAMES
        // ==========================================
        item(
            'acs-th-1',
            'Collectibles',
            'Helix Glitches — The Thames (23)',
            '23 Helix Glitch di jembatan, tiang kapal, tongkang, dan sepanjang Sungai Thames.',
        ),
        item(
            'acs-th-2',
            'Collectibles',
            'Pressed Flowers — The Thames (3)',
            '3 Pressed Flower di area tepi sungai dan dermaga The Thames.',
        ),
        item(
            'acs-th-3',
            'Collectibles',
            'Historical Posters — The Thames (4)',
            '4 Historical Poster (Illustrations) di area dermaga dan struktur Sungai Thames.',
        ),
        item(
            'acs-th-4',
            'Collectibles',
            'Secrets of London — The Thames (4)',
            '4 Music Box (Secrets of London) di kapal/area Sungai Thames.',
        ),
        item(
            'acs-th-5',
            'Collectibles',
            'Chests & Locked Chests — The Thames (25 Chests, 1 Locked)',
            '25 peti biasa dan 1 peti terkunci di atas kapal dan dermaga Sungai Thames.',
        ),

        // ==========================================
        // SOUTHWARK
        // ==========================================
        item(
            'acs-sw-1',
            'Collectibles',
            'Helix Glitches — Southwark (24)',
            '24 Helix Glitch di distrik industri, jalur kereta, dan atap bangunan Southwark.',
        ),
        item(
            'acs-sw-2',
            'Collectibles',
            'Vintage Beer Bottles — Southwark (2)',
            '2 Vintage Beer Bottle di dalam bangunan sekitar Southwark.',
        ),
        item(
            'acs-sw-3',
            'Collectibles',
            'Pressed Flowers — Southwark (4)',
            '4 Pressed Flower di area sekitar Southwark.',
        ),
        item(
            'acs-sw-4',
            'Collectibles',
            'Historical Posters — Southwark (7)',
            '7 Historical Poster (Illustrations) di dinding dan gang sekitar Southwark.',
        ),
        item(
            'acs-sw-5',
            'Collectibles',
            'Secrets of London — Southwark (4)',
            '4 Music Box (Secrets of London) di wilayah Southwark.',
        ),
        item(
            'acs-sw-6',
            'Collectibles',
            'Chests & Locked Chests — Southwark (40 Chests, 4 Locked)',
            '40 peti biasa dan 4 peti terkunci di wilayah Southwark.',
        ),

        // ==========================================
        // LAMBETH
        // ==========================================
        item(
            'acs-lb-1',
            'Collectibles',
            'Helix Glitches — Lambeth (20)',
            '20 Helix Glitch di sekitar rumah sakit jiwa, dermaga, dan atap bangunan Lambeth.',
        ),
        item(
            'acs-lb-2',
            'Collectibles',
            'Vintage Beer Bottles — Lambeth (2)',
            '2 Vintage Beer Bottle di dalam bangunan sekitar Lambeth.',
        ),
        item(
            'acs-lb-3',
            'Collectibles',
            'Pressed Flowers — Lambeth (4)',
            '4 Pressed Flower di area sekitar Lambeth.',
        ),
        item(
            'acs-lb-4',
            'Collectibles',
            'Historical Posters — Lambeth (6)',
            '6 Historical Poster (Illustrations) di dinding dan lorong Lambeth.',
        ),
        item(
            'acs-lb-5',
            'Collectibles',
            'Secrets of London — Lambeth (4)',
            '4 Music Box (Secrets of London) di wilayah Lambeth.',
        ),
        item(
            'acs-lb-6',
            'Collectibles',
            'Chests & Locked Chests — Lambeth (40 Chests, 3 Locked)',
            '40 peti biasa dan 3 peti terkunci di wilayah Lambeth.',
        ),

        // ==========================================
        // WORLD WAR I (RIFT / ANOMALY)
        // ==========================================
        item(
            'acs-ww1-1',
            'Collectibles',
            'Helix Glitches — World War I (20)',
            '20 Helix Glitch di area simulasi World War I London.',
        ),
        item(
            'acs-ww1-2',
            'Collectibles',
            'Letters From The Front — World War I (10)',
            '10 surat koleksi yang tersebar di area World War I.',
        ),

        // ==========================================
        // OUTFITS (JACOB & EVIE)
        // ==========================================
        item(
            'acs-out-1',
            'Outfits',
            'Aegis Outfit (Evie)',
            'Kumpulkan seluruh 32 Music Box (Secrets of London) lalu buka Reuge Vault di City of London.',
        ),
        item(
            'acs-out-2',
            'Outfits',
            'Master Assassin Outfit (Jacob & Evie)',
            'Capai Level 10 dan buka seluruh Assassin skill untuk masing-masing karakter.',
        ),
        item(
            'acs-out-3',
            'Outfits',
            "Simply Evie / Baron Jordane's Finery",
            'Dibuat lewat menu Crafting menggunakan skema dan material langka.',
        ),
        item(
            'acs-out-4',
            'Outfits',
            'Outdoorsman Outfit (Jacob)',
            'Dibuat menggunakan skema dari peti tingkat tinggi atau hadiah Associate.',
        ),
        item(
            'acs-out-5',
            'Outfits',
            'Maximum Dracula Outfit (Jacob)',
            'Dibuat setelah menemukan skema di peti tingkat tinggi.',
        ),
        item(
            'acs-out-6',
            'Outfits',
            'Shao Jun / Elise / Edward Kenway / Ezio Outfits',
            'Terbuka melalui Ubisoft Connect rewards atau pencapaian Sequence cerita.',
        ),

        // ==========================================
        // WEAPONS
        // ==========================================
        item(
            'acs-wpn-1',
            'Weapons',
            'Sword of Eden (Cane-Sword)',
            'Hadiah setelah menyelesaikan cerita utama (Sequence 9).',
        ),
        item(
            'acs-wpn-2',
            'Weapons',
            'Lion-Headed Cane-Sword',
            'Capai Loyalty Level 5 bersama Associate Henry Green.',
        ),
        item(
            'acs-wpn-3',
            'Weapons',
            'The Copper-Knit Kukri',
            "Capai Loyalty Level 5 bersama Associate Clara O'Dea.",
        ),
        item(
            'acs-wpn-4',
            'Weapons',
            "Death's Head Brass Knuckles",
            'Capai Loyalty Level 5 bersama Associate Robert Topping.',
        ),
        item(
            'acs-wpn-5',
            'Weapons',
            "Mars's Revolver",
            'Capai Loyalty Level 5 bersama Associate Frederick Abberline.',
        ),
        item(
            'acs-wpn-6',
            'Weapons',
            "Eagle's Splendor Kukri",
            'Capai Loyalty Level 5 bersama Associate Ned Wynert.',
        ),

        // ==========================================
        // GEAR & GADGETS
        // ==========================================
        item(
            'acs-gear-1',
            'Gear',
            "Devil's Handshake Gauntlet",
            'Gauntlet tingkat tertinggi; skema ditemukan di peti Westminster dan dibuat dengan material langka.',
        ),
        item(
            'acs-gear-2',
            'Gear',
            "Lady Melyne's Cloak (Evie)",
            'Cloak tingkat tertinggi untuk Evie; dibuat dari skema peti tingkat tinggi.',
        ),
        item(
            'acs-gear-3',
            'Gear',
            "The Monster's Belt (Jacob)",
            'Belt tingkat tertinggi untuk Jacob; memberi bonus health dan pertahanan maksimal.',
        ),
        item(
            'acs-gear-4',
            'Gear',
            'Rope Launcher',
            'Didapat dari Alexander Graham Bell di Sequence 3 untuk zip-line vertikal dan horizontal.',
        ),
        item(
            'acs-gear-5',
            'Gear',
            'Voltaic Bombs',
            'Terbuka setelah membantu Alexander Graham Bell di Sequence 4; memberi efek kejut/stun.',
        ),
        item(
            'acs-gear-6',
            'Gear',
            'Hallucinogenic Darts',
            'Terbuka lewat Alexander Graham Bell di Sequence 4; membuat musuh saling serang.',
        ),

        // ==========================================
        // GANG UPGRADES (THE ROOKS)
        // ==========================================
        item(
            'acs-upg-1',
            'Upgrades',
            'Ringleader — Rook Training',
            'Meningkatkan level dan kekuatan bertarung anggota geng The Rooks.',
        ),
        item(
            'acs-upg-2',
            'Upgrades',
            'Insider — Police Bribes & Black Market',
            'Menurunkan tingkat buronan polisi serta mengurangi biaya item dan material di toko.',
        ),
        item(
            'acs-upg-3',
            'Upgrades',
            'Swindler — Train Safe & Pub Income',
            'Meningkatkan pendapatan pasif yang masuk ke brankas markas kereta (Train Safe).',
        ),
    ],
    re2remake: [
        // ==========================================
        // COLLECTIBLES — MR. RACCOONS (15 TOTAL)
        // ==========================================
        item(
            're2r-mr-1',
            'Collectibles',
            'Mr. Raccoons — R.P.D. Exterior & Main Hall (3)',
            '3 patung Mr. Raccoon di area sekitar R.P.D. (mulai dari jalur depan R.P.D., area tangga/lorong awal, dan sudut ruangan R.P.D.).',
        ),
        item(
            're2r-mr-2',
            'Collectibles',
            'Mr. Raccoons — R.P.D. West & East Wings (4)',
            '4 patung Mr. Raccoon di sayap barat dan timur R.P.D. (termasuk area kantor, ruang tunggu, atau lorong lantai atas/bawah).',
        ),
        item(
            're2r-mr-3',
            'Collectibles',
            'Mr. Raccoons — Underground, Sewers & NEST (4)',
            '4 patung Mr. Raccoon di area bawah tanah/parkiran, saluran pembuangan (Sewers), dan fasilitas laboratorium NEST.',
        ),
        item(
            're2r-mr-4',
            'Collectibles',
            'Mr. Raccoons — Campaign & 2nd Run Exclusives (4)',
            '4 patung Mr. Raccoon tambahan pada rute/skenario tertentu (Leon/Claire 1st & 2nd Run atau segmen karakter khusus).',
        ),

        // ==========================================
        // COLLECTIBLES — FILES, SAFES & INVENTORY
        // ==========================================
        item(
            're2r-col-1',
            'Collectibles',
            'All Files (58 Total)',
            '58 dokumen/catatan yang tersebar di seluruh skenario Leon A/B dan Claire A/B; progres tersimpan lintas playthrough.',
        ),
        item(
            're2r-col-2',
            'Collectibles',
            'Safes, Dial Locks & Portable Safes (8 Total)',
            'Seluruh kunci putar, brankas kombinasi, dan portable safe di R.P.D. serta Sewers untuk trophy Master of Unlocking.',
        ),
        item(
            're2r-col-3',
            'Collectibles',
            'Hip Pouches (6 Total)',
            '6 kantong penambah slot inventory (maksimal 20 slot) yang tersebar di R.P.D., Sewers, dan NEST.',
        ),
        item(
            're2r-col-4',
            'Collectibles',
            'Film Rolls & Hidden Photo Clues',
            'Roll film seperti "Hiding Place" yang dicuci di Darkroom untuk menemukan item tersembunyi di meja S.T.A.R.S. Office dan Press Room.',
        ),

        // ==========================================
        // WEAPONS & CUSTOM PARTS
        // ==========================================
        item(
            're2r-wpn-1',
            'Weapons',
            'Leon Arsenal (Matilda, Shotgun, Lightning Hawk, Flamethrower)',
            'Senjata utama dan opsional milik Leon (termasuk part kustomisasi seperti Long Barrel, Stock, dan High-Capacity Mag).',
        ),
        item(
            're2r-wpn-2',
            'Weapons',
            'Claire Arsenal (SLS 60, Grenade Launcher, MQ 11, Spark Shot, Minigun)',
            'Senjata utama dan opsional milik Claire (termasuk Flame/Acid Rounds serta senjata khusus di area NEST/2nd Run).',
        ),
        item(
            're2r-wpn-3',
            'Weapons',
            'Combat Knife & Sub-Weapons (Flash / Hand Grenades)',
            'Pisau tempur untuk serangan jarak dekat/counter grab serta granat kilat dan granat tangan untuk kontrol kerumunan.',
        ),
        item(
            're2r-wpn-4',
            'Weapons',
            'Anti-Tank Rocket Launcher',
            'Senjata berat yang dijatuhkan Ada pada pertarungan klimaks melawan Super Tyrant di rute Leon.',
        ),

        // ==========================================
        // UNLOCKABLES & BONUS ITEMS
        // ==========================================
        item(
            're2r-unl-1',
            'Upgrades',
            'Infinite Combat Knife',
            'Senjata bonus tak terbatas yang terbuka setelah menghancurkan seluruh 15 Mr. Raccoon.',
        ),
        item(
            're2r-unl-2',
            'Upgrades',
            'LE 5 / Samurai Edge / Bonus Weapons (S-Rank & Extra Mode Rewards)',
            'Senjata atau reward tambahan yang terbuka setelah menyelesaikan tantangan tertentu, S-Rank, atau mode ekstra.',
        ),
        item(
            're2r-unl-3',
            'Upgrades',
            'The 4th Survivor (HUNK Mode)',
            'Mode ekstra yang terbuka setelah menamatkan 2nd Run; menuntut manajemen item ketat dari Sewers hingga gerbang R.P.D.',
        ),

        // ==========================================
        // KEY ITEMS & PUZZLE GEAR
        // ==========================================
        item(
            're2r-key-1',
            'Gear',
            'R.P.D. Keys & Three Medallions (Lion, Unicorn, Maiden)',
            'Kunci ruangan R.P.D. dan tiga medali patung dewi untuk membuka jalur rahasia di bawah Main Hall.',
        ),
        item(
            're2r-key-2',
            'Gear',
            'EMF Visualizer (Ada) & Stuffed Doll / Block Puzzle (Sherry)',
            'Perangkat pemindai elektromagnetik milik Ada dan petunjuk teka-teki kamar pada segmen Sherry.',
        ),
        item(
            're2r-key-3',
            'Gear',
            'Sewers & NEST Access Gear (T-Bar Valve, ID Wristbands, Signal Modulator)',
            'Perlengkapan kunci progres di saluran pembuangan dan fasilitas laboratorium NEST.',
        ),
    ],
    dmc5: [
        // ==========================================
        // COLLECTIBLES — ORB FRAGMENTS & SECRET MISSIONS
        // ==========================================
        item(
            'dmc5-col-1',
            'Collectibles',
            'Blue Orb Fragments (32 Total)',
            '32 pecahan Blue Orb yang tersembunyi di berbagai misi serta hadiah penyelesaian Secret Mission untuk memaksimalkan bar Vitality (20 bar).',
        ),
        item(
            'dmc5-col-2',
            'Collectibles',
            'Purple Orb Fragments (8 Total)',
            '8 pecahan Purple Orb yang tersebar di dalam level untuk menambah kapasitas bar Devil Trigger hingga maksimal (10 bar).',
        ),
        item(
            'dmc5-col-3',
            'Collectibles',
            'Secret Missions (12 Total)',
            '12 tantangan rahasia yang tersebar di Mission 02 hingga Mission 16 untuk trophy Secrets Exposed dan hadiah Blue Orb Fragment.',
        ),
        item(
            'dmc5-col-4',
            'Collectibles',
            'Gold Orbs & Red Orb Caches',
            'Item kebangkitan (Gold Orb) dan tumpukan Red Orb tersembunyi (seperti atap hotel di Mission 02 atau jalur dinding rahasia di Mission 04).',
        ),

        // ==========================================
        // WEAPONS & DEVIL ARMS
        // ==========================================
        item(
            'dmc5-wpn-1',
            'Weapons',
            'Nero Arsenal (Red Queen, Blue Rose & Devil Breakers)',
            'Pedang bermesin Red Queen, revolver laras ganda Blue Rose, serta 8 jenis Devil Breaker standar (Overture, Gerbera, Punch Line, Buster Arm, Helter Skelter, Tomboy, Rawhide, Ragtime).',
        ),
        item(
            'dmc5-wpn-2',
            'Weapons',
            'Dante Melee Devil Arms (Rebellion, Sparda, Devil Sword Dante, Balrog, Cavaliere, King Cerberus)',
            'Jajaran senjata jarak dekat Dante mulai dari Rebellion hingga Devil Sword Dante, sarung tangan/sepatu api Balrog, motor tempur Cavaliere, dan tongkat elemen King Cerberus.',
        ),
        item(
            'dmc5-wpn-3',
            'Weapons',
            'Dante Firearms (Ebony & Ivory, Coyote-A, Kalina Ann, Double Kalina Ann, Dr. Faust)',
            'Senjata jarak jauh Dante termasuk peluncur roket ganda Double Kalina Ann serta topi Dr. Faust untuk farming Red Orb dan serangan Red Hot Night.',
        ),
        item(
            'dmc5-wpn-4',
            'Weapons',
            'V Familiars (Griffon, Shadow & Nightmare)',
            'Tiga demon familiar milik V untuk serangan jarak jauh (Griffon), jarak dekat (Shadow), dan summon raksasa (Nightmare) sebelum dieksekusi dengan tongkat V.',
        ),
        item(
            'dmc5-wpn-5',
            'Weapons',
            'Vergil Arsenal — DLC (Yamato, Beowulf & Mirage Edge)',
            'Tiga senjata utama Vergil pada DLC Playable Character: Vergil lengkap dengan Mirage Blades dan kemampuan World of V.',
        ),

        // ==========================================
        // UPGRADES, ABILITIES & UNLOCKABLES
        // ==========================================
        item(
            'dmc5-upg-1',
            'Upgrades',
            'Vitality & Devil Trigger Max Upgrades (Nico’s Shop)',
            "Pembelian seluruh Blue Orb dan Purple Orb utuh di toko Nico untuk melengkapi pecahan dari misi (trophy Physical Perfection & The Devil's Own).",
        ),
        item(
            'dmc5-upg-2',
            'Upgrades',
            'Sin Devil Trigger & Devil Trigger Transformations',
            'Wujud puncak Dante (terbuka di Mission 12) dan Devil Trigger sejati Nero (terbuka setelah menamatkan cerita) untuk serangan pamungkas.',
        ),
        item(
            'dmc5-upg-3',
            'Upgrades',
            'Irregular Full Custom (Dante Loadout Freedom)',
            'Kemampuan yang terbuka setelah menamatkan Son of Sparda, memungkinkan Dante membawa semua senjata sekaligus atau mengosongkan slot senjata (trophy Who Needs Weapons Anyway?).',
        ),
        item(
            'dmc5-upg-4',
            'Upgrades',
            'EX Provocation & Super Costumes',
            'Taunt spesial bernilai 3.000.000 Red Orbs per karakter serta kostum Super (DT tak terbatas) yang terbuka setelah menamatkan Dante Must Die.',
        ),

        // ==========================================
        // MODES, DIFFICULTIES & KEY ITEMS
        // ==========================================
        item(
            'dmc5-gear-1',
            'Gear',
            'Nidhogg Hatchlings & Qliphoth Blood Clots',
            'Item kunci di dalam pohon iblis Qliphoth untuk membuka penghalang akar dan jalur rahasia menuju area tersembunyi maupun Secret Mission.',
        ),
        item(
            'dmc5-gear-2',
            'Gear',
            'Difficulty Modes (Son of Sparda, Dante Must Die, Heaven or Hell, Hell and Hell)',
            'Tingkat kesulitan lanjutan yang terbuka bertahap setelah menamatkan cerita untuk mengejar trophy Worthy of Legend (S-Rank di semua tingkat kesulitan).',
        ),
        item(
            'dmc5-gear-3',
            'Gear',
            'Bloody Palace (101 Floors)',
            "Mode survival 101 lantai melawan gelombang iblis dan bos secara beruntun (wajib diselesaikan dengan Vergil untuk trophy Vergil's Path).",
        ),
    ],
    fc27: [
        // The Grounds — milestone tiap karakter
        item(
            'fc27-i-1',
            'The Grounds milestones',
            'Alex Hunter — Milestone 1',
            'Unlocks the trophy Welcome to The Grounds.',
        ),
        item(
            'fc27-i-2',
            'The Grounds milestones',
            'Alex Hunter — Milestone 2',
            'No trophy is tied to this milestone. Tick it manually.',
        ),
        item(
            'fc27-i-3',
            'The Grounds milestones',
            'Alex Hunter — Milestone 3',
            'Unlocks the trophy Taking it to the Max.',
        ),
        item(
            'fc27-i-4',
            'The Grounds milestones',
            'Chloe Kelly — Milestone 1',
            'Unlocks the trophy Exploring Kickabouts.',
        ),
        item(
            'fc27-i-5',
            'The Grounds milestones',
            'Chloe Kelly — Milestone 2',
            "Unlocks the trophy Let's Get Social.",
        ),
        item(
            'fc27-i-6',
            'The Grounds milestones',
            'Chloe Kelly — Milestone 3',
            'Unlocks the trophy Kickabout Legend.',
        ),
        item(
            'fc27-i-7',
            'The Grounds milestones',
            'Paulo Dybala — Milestone 1',
            'Unlocks the trophy The Journey Begins.',
        ),
        item(
            'fc27-i-8',
            'The Grounds milestones',
            'Paulo Dybala — Milestone 2',
            'No trophy is tied to this milestone. Tick it manually.',
        ),
        item(
            'fc27-i-9',
            'The Grounds milestones',
            'Paulo Dybala — Milestone 3',
            'Unlocks the trophy Club Legend.',
        ),
        item(
            'fc27-i-10',
            'The Grounds milestones',
            'Kylian Mbappé — Milestone 1',
            'Unlocks the trophy Hit the Streets.',
        ),
        item(
            'fc27-i-11',
            'The Grounds milestones',
            'Kylian Mbappé — Milestone 2',
            'Unlocks the trophy Group Effort.',
        ),
        item(
            'fc27-i-12',
            'The Grounds milestones',
            'Kylian Mbappé — Milestone 3',
            'Unlocks the trophy Street Football Master.',
        ),

        // Ultimate Team
        item(
            'fc27-i-13',
            'Ultimate Team',
            'Custom tactic created',
            'Create, name and save your own tactic in Ultimate Team.',
        ),
        item(
            'fc27-i-14',
            'Ultimate Team',
            'Squad with 33 chemistry',
            'Concept players and SBC squads do not count.',
        ),
        item(
            'fc27-i-15',
            'Ultimate Team',
            'Evolution completed',
            'Finish an Evolution and claim its upgrades.',
        ),
        item(
            'fc27-i-16',
            'Ultimate Team',
            '10 SBCs completed',
            'Squad Building Challenges. Start with the cheapest ones.',
        ),
        item(
            'fc27-i-17',
            'Ultimate Team',
            'Champions Event played',
            'Join one while it is live.',
        ),
        item(
            'fc27-i-18',
            'Ultimate Team',
            '3 ICONs or Heroes fielded together',
            'Have all three on the pitch in the same match.',
        ),
        item(
            'fc27-i-19',
            'Ultimate Team',
            'S grade on a Gallery subset',
            'Pick a small subset first.',
        ),
        item(
            'fc27-i-20',
            'Ultimate Team',
            'Player with 200 club appearances',
            'Use the same player in every Ultimate Team match.',
        ),

        // Career Mode
        item(
            'fc27-i-21',
            'Career Mode',
            'Youth Academy star',
            'A youth player developed by +20 OVR and named in the Team of the Season.',
        ),
        item(
            'fc27-i-22',
            'Career Mode',
            'Five seasons at one club',
            'Represent the same club for 5 or more seasons.',
        ),
        item(
            'fc27-i-23',
            'Career Mode',
            'Trophy won in country 1',
            'Part of winning trophies in 3 different countries.',
        ),
        item(
            'fc27-i-24',
            'Career Mode',
            'Trophy won in country 2',
            'Part of winning trophies in 3 different countries.',
        ),
        item(
            'fc27-i-25',
            'Career Mode',
            'Trophy won in country 3',
            'Part of winning trophies in 3 different countries.',
        ),
        item(
            'fc27-i-26',
            'Career Mode',
            'Champions League title',
            'Win it in Player or Manager Career.',
        ),
        item(
            'fc27-i-27',
            'Career Mode',
            'Treble season',
            'League, main domestic cup and Champions League in the same season.',
        ),

        // Pass
        item(
            'fc27-i-28',
            'Passes',
            'Season Pass fully completed',
            'Every level unlocked in one Season Pass.',
        ),
        item(
            'fc27-i-29',
            'Passes',
            'Premium Pass fully completed',
            'Every level unlocked on the Premium track.',
        ),
    ],
    rdr2: [
        // Missables (Chapters 2–6)
        item(
            'rdr2-i-1',
            'Missables',
            'Companion Activity — Chapter 2 (Horseshoe Overlook)',
            'Complete at least one white-icon camp activity before moving camp.',
        ),
        item(
            'rdr2-i-2',
            'Missables',
            'Companion Activity — Chapter 3 (Clemens Point)',
            'Complete at least one white-icon camp activity before moving camp.',
        ),
        item(
            'rdr2-i-3',
            'Missables',
            'Companion Activity — Chapter 4 (Shady Belle)',
            'Complete at least one white-icon camp activity before the end of Chapter 4.',
        ),
        item(
            'rdr2-i-4',
            'Missables',
            '5 Camp Companion Item Requests',
            'Deliver 5 personal items requested by gang members across Chapters 2–4 (trophy Errand Boy).',
        ),
        item(
            'rdr2-i-5',
            'Missables',
            '$250 Donated to Camp Tithing Box',
            'Contribute $250 total in cash or valuables before the end of Chapter 4 (trophy Give to the Poor).',
        ),
        item(
            'rdr2-i-6',
            'Missables',
            'All Optional Honor Story Missions',
            'Complete every optional Honor mission across Chapters 2–6 (trophy Lending a Hand).',
        ),

        // Collectibles & 100% Completion
        item(
            'rdr2-i-7',
            'Collectibles',
            '20 Dreamcatchers',
            'Find all 20 Dreamcatchers hanging from trees across the map.',
        ),
        item(
            'rdr2-i-8',
            'Collectibles',
            '10 Rock Carvings',
            'Locate all 10 Rock Carvings for Francis Sinclair.',
        ),
        item(
            'rdr2-i-9',
            'Collectibles',
            '30 Dinosaur Bones',
            'Find all 30 Dinosaur Bones across the map (including New Austin in the Epilogue).',
        ),
        item(
            'rdr2-i-10',
            'Collectibles',
            'Cigarette Card Set (12 Cards)',
            'Complete at least one full 12-card set of Cigarette Cards.',
        ),
        item(
            'rdr2-i-11',
            'Collectibles',
            'Exotics Questline (Algernon Wasp)',
            'Collect all plumes, orchids, and gator eggs across all 5 requests in Saint Denis.',
        ),
        item(
            'rdr2-i-12',
            'Collectibles',
            '5 Hunting Requests & Squirrel Statue',
            "Mail all perfect carcasses to Ms. Hobbs and retrieve the squirrel statue 6 times until it lands on Mount Shann (trophy It's Art).",
        ),
        item(
            'rdr2-i-13',
            'Collectibles',
            "9 Fallen Comrades' Graves",
            'Visit and inspect all 9 graves across the map after completing the Epilogue (trophy Paying Respects).',
        ),
        item(
            'rdr2-i-14',
            'Collectibles',
            'All 90 Challenges (9 Categories x Rank 10)',
            'Max out Bandit, Explorer, Gambler, Herbalist, Horseman, Master Hunter, Sharpshooter, Survivalist, and Weapons Expert.',
        ),

        // Compendium & Misc Story Mode
        item(
            'rdr2-i-15',
            'Story Mode',
            'All Required Animals Studied (Zoologist)',
            'Study every non-Guarma animal species with binoculars or up close.',
        ),
        item(
            'rdr2-i-16',
            'Story Mode',
            'All Required Animals Skinned (Skin Deep)',
            'Skin every skinnable non-Guarma animal species in the Compendium.',
        ),
        item(
            'rdr2-i-17',
            'Story Mode',
            '18 Grizzly Bear Attacks Survived',
            'Break free from 18 tackling grizzly bears and kill them each time (trophy Grin and Bear it).',
        ),
        item(
            'rdr2-i-18',
            'Story Mode',
            '4 Homestead Stashes Recovered',
            'Loot the hidden stashes at 4 homesteads (trophy Breaking and Entering).',
        ),
        item(
            'rdr2-i-19',
            'Story Mode',
            '70 Gold Medals in Story Missions',
            'Earn Gold Medal requirements on 70 Story missions (trophy Gold Rush).',
        ),
        item(
            'rdr2-i-20',
            'Story Mode',
            '100% Total Completion',
            'Complete all Story, Stranger, Collectible, Challenge, and Misc tasks (trophy Best in the West).',
        ),

        // Red Dead Online
        item(
            'rdr2-i-21',
            'Red Dead Online',
            'Rank 50 Reached',
            'Level up to Rank 50 in Red Dead Online (trophy Notorious).',
        ),
        item(
            'rdr2-i-22',
            'Red Dead Online',
            'MVP 3 Times (4+ Players)',
            'Finish 1st place / MVP three times in Showdown Series or Races (trophy The Real Deal).',
        ),
        item(
            'rdr2-i-23',
            'Red Dead Online',
            "Counter a Rival Posse's Free Roam Mission",
            "Intercept and stop a nearby rival Posse's Free Roam mission (trophy All's Fair).",
        ),
        item(
            'rdr2-i-24',
            'Red Dead Online',
            '5 Horses Concurrently Owned',
            'Own 5 stable stalls and fill all 5 slots simultaneously (trophy Horses for Courses).',
        ),
        item(
            'rdr2-i-25',
            'Red Dead Online',
            '3 Ability Cards Upgraded to Tier 3',
            'Level up and upgrade 3 Ability Cards to Tier III (trophy Character Development).',
        ),
        item(
            'rdr2-i-26',
            'Red Dead Online',
            '5 Gold Belt Buckles & 5 Camp Improvements',
            'Max out 5 progress awards and buy 5 camp upgrades from Wilderness Outfitters.',
        ),
    ],
};

export const SEED_ITEMS = {};

export function itemsFor(gameId) {
    return ITEMS[gameId] ?? [];
}

export function toggleItem(state, gameId, itemId) {
    const current = state[gameId] ?? [];
    const next = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
    return { ...state, [gameId]: next };
}

export function itemStats(items, collectedIds = []) {
    const set = new Set(collectedIds);
    const done = items.filter((i) => set.has(i.id)).length;
    const total = items.length;
    return {
        done,
        total,
        percent: total ? Math.round((done / total) * 100) : 0,
    };
}

export function groupByCategory(items) {
    const map = new Map();
    for (const it of items) {
        if (!map.has(it.category)) map.set(it.category, []);
        map.get(it.category).push(it);
    }
    return [...map.entries()].map(([category, list]) => ({
        category,
        items: list,
    }));
}
