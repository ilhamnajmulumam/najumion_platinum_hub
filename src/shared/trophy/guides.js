export const GUIDES = [
    {
        gameId: 'astro',
        difficulty: 6,
        hours: 30,
        playthroughs: 1,
        stages: [
            {
                id: 'astro-s1',
                title: 'Play the story, grab the easy extras',
                summary:
                    'Finish every galaxy once. Pick up the story-adjacent trophies while you pass through so you never revisit these levels.',
                steps: [
                    {
                        id: 'astro-g1',
                        text: 'Clear the opening level',
                        trophies: ['astro-6'],
                    },
                    {
                        id: 'astro-g2',
                        text: 'Pet the dog on the Tropical Tropic beach',
                        detail: 'Left of the first checkpoint — press Square next to it.',
                        trophies: ['astro-8'],
                    },
                    {
                        id: 'astro-g3',
                        text: 'Take the hidden route behind the Sky Garden waterfall',
                        detail: 'After the second ring of clouds, steer hard right.',
                        trophies: ['astro-10'],
                    },
                    {
                        id: 'astro-g4',
                        text: 'Defeat all five galaxy bosses',
                        trophies: ['astro-4'],
                    },
                    {
                        id: 'astro-g5',
                        text: 'Beat the first boss without taking a hit',
                        detail: 'Three slams, then a charge — it never varies.',
                        trophies: ['astro-11'],
                    },
                ],
            },
            {
                id: 'astro-s2',
                title: 'Crash Site cleanup',
                summary:
                    'Back in the hub. Order matters here: bank coins before you spend any.',
                steps: [
                    {
                        id: 'astro-g6',
                        text: 'Hug 10 rescued bots in the hub',
                        trophies: ['astro-7'],
                    },
                    {
                        id: 'astro-g7',
                        text: 'Hold 5,000 coins before visiting the Gatcha',
                        detail: 'Counts coins held, not earned — spending resets your progress toward it.',
                        trophies: ['astro-9'],
                        missable: true,
                    },
                    {
                        id: 'astro-g8',
                        text: 'Buy the bot radar upgrade from the Gatcha Lab',
                        detail: 'Makes the collectible sweep in the next stage far quicker.',
                    },
                    {
                        id: 'astro-g9',
                        text: 'Unlock 20 outfits from the Gatcha machine',
                        detail: 'Farm coins in Sky Garden; it pays out fastest.',
                        trophies: ['astro-5'],
                    },
                ],
            },
            {
                id: 'astro-s3',
                title: 'Collectible sweep',
                summary:
                    'Replay levels with the radar on. The map shows a per-level counter, so work through the gaps one level at a time.',
                steps: [
                    {
                        id: 'astro-g10',
                        text: 'Rescue all 300 bots',
                        trophies: ['astro-1'],
                    },
                    {
                        id: 'astro-g11',
                        text: 'Find every puzzle piece',
                        detail: 'Tap the touchpad in a cleared level to see which piece is still out.',
                        trophies: ['astro-3'],
                    },
                ],
            },
            {
                id: 'astro-s4',
                title: 'Speedrun gold times',
                summary:
                    'The skill wall. Leave it for last so every movement upgrade is unlocked.',
                steps: [
                    {
                        id: 'astro-g12',
                        text: 'Practise dash-jump cancels in an early speedrun level',
                        detail: 'Saves about a second per section.',
                    },
                    {
                        id: 'astro-g13',
                        text: 'Gold every speedrun level, Hyper Rush last',
                        detail: 'Drill the last third of Hyper Rush on its own first.',
                        trophies: ['astro-2'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'elden',
        difficulty: 7,
        hours: 110,
        playthroughs: 2,
        stages: [
            {
                id: 'elden-s1',
                title: 'Limgrave and Stormveil',
                summary:
                    'Get your footing, then take Godrick’s rune to the Divine Tower before moving north.',
                steps: [
                    {
                        id: 'elden-g1',
                        text: 'Rest at a Site of Grace in Stormhill',
                        detail: 'You are summoned to Roundtable Hold.',
                        trophies: ['elden-7'],
                    },
                    {
                        id: 'elden-g2',
                        text: 'Buy Margit’s Shackle from Patches in Murkwater Cave',
                    },
                    {
                        id: 'elden-g3',
                        text: 'Defeat Margit, the Fell Omen',
                        trophies: ['elden-6'],
                    },
                    {
                        id: 'elden-g4',
                        text: 'Defeat Godrick in Stormveil Castle',
                        detail: 'Summon Nepheli Loux outside the fog gate.',
                        trophies: ['elden-4'],
                    },
                    {
                        id: 'elden-g5',
                        text: 'Restore the Great Rune at the Divine Tower of Limgrave',
                        trophies: ['elden-8'],
                    },
                ],
            },
            {
                id: 'elden-s2',
                title: 'Liurnia and Ranni’s quest',
                summary:
                    'Start Ranni’s questline early — parts of it close off as the story advances.',
                steps: [
                    {
                        id: 'elden-g6',
                        text: 'Defeat Rennala, Queen of the Full Moon',
                        trophies: ['elden-9'],
                    },
                    {
                        id: 'elden-g7',
                        text: 'Speak to Ranni at Ranni’s Rise and accept her service',
                        missable: true,
                    },
                    {
                        id: 'elden-g8',
                        text: 'Take the Grafted Blade Greatsword from Castle Morne',
                        detail: 'Behind the Leonine Misbegotten — the easiest armament to miss.',
                    },
                ],
            },
            {
                id: 'elden-s3',
                title: 'Caelid and the festival',
                summary:
                    'Radahn’s festival triggers once you reach the Altus Plateau or talk to Jerren.',
                steps: [
                    {
                        id: 'elden-g9',
                        text: 'Defeat Starscourge Radahn',
                        detail: 'Ride Torrent through the arrow rain and keep the NPC summons up.',
                        trophies: ['elden-5'],
                    },
                    {
                        id: 'elden-g10',
                        text: 'Collect the remaining legendary armaments',
                        trophies: ['elden-3'],
                    },
                ],
            },
            {
                id: 'elden-s4',
                title: 'Endings',
                summary:
                    'Two endings, one save. Back up before the final boss and reload for the second.',
                steps: [
                    {
                        id: 'elden-g11',
                        text: 'Upload your save to cloud storage before the final boss',
                        missable: true,
                    },
                    {
                        id: 'elden-g12',
                        text: 'Achieve the Elden Lord ending',
                        trophies: ['elden-1'],
                    },
                    {
                        id: 'elden-g13',
                        text: 'Reload, finish Ranni’s quest and choose her ending',
                        trophies: ['elden-2'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'spider',
        difficulty: 3,
        hours: 35,
        playthroughs: 1,
        stages: [
            {
                id: 'spider-s1',
                title: 'Story',
                summary: 'Nothing is missable, so play it straight.',
                steps: [
                    {
                        id: 'spider-g1',
                        text: 'Complete the main story',
                        trophies: ['spider-1'],
                    },
                    {
                        id: 'spider-g2',
                        text: 'Pet the cat in the Harlem bodega',
                        trophies: ['spider-6'],
                    },
                ],
            },
            {
                id: 'spider-s2',
                title: 'Districts and upgrades',
                summary:
                    'Buy the district tracker suit tech, then clear the map borough by borough.',
                steps: [
                    {
                        id: 'spider-g3',
                        text: 'Complete every district activity',
                        trophies: ['spider-2'],
                    },
                    {
                        id: 'spider-g4',
                        text: 'Find all Brooklyn Visions',
                        trophies: ['spider-5'],
                    },
                    {
                        id: 'spider-g5',
                        text: 'Max out the Web Grabber',
                        trophies: ['spider-7'],
                    },
                ],
            },
            {
                id: 'spider-s3',
                title: 'Combat and traversal',
                summary: 'Mop up what is left.',
                steps: [
                    {
                        id: 'spider-g6',
                        text: 'Gold a Spider-Bot race',
                        trophies: ['spider-3'],
                    },
                    {
                        id: 'spider-g7',
                        text: 'Defeat 50 enemies with symbiote abilities',
                        trophies: ['spider-4'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'gow',
        difficulty: 6,
        hours: 50,
        playthroughs: 1,
        stages: [
            {
                id: 'gow-s1',
                title: 'Story',
                summary:
                    'Play through on any difficulty and pick up what you pass.',
                steps: [
                    {
                        id: 'gow-g1',
                        text: 'Parry a projectile back at an enemy',
                        trophies: ['gow-6'],
                    },
                    {
                        id: 'gow-g2',
                        text: 'Feed every animal in Svartalfheim',
                        detail: 'Carry raven bread from the Lyngbakr shop.',
                        trophies: ['gow-7'],
                    },
                    {
                        id: 'gow-g3',
                        text: 'Complete the story',
                        trophies: ['gow-1'],
                    },
                ],
            },
            {
                id: 'gow-s2',
                title: 'Post-game gear and collectibles',
                summary: 'Gear up before the optional bosses.',
                steps: [
                    {
                        id: 'gow-g4',
                        text: 'Craft every Leviathan Axe attachment',
                        detail: 'Frozen Flames drop from Draugr Holes.',
                        trophies: ['gow-5'],
                    },
                    {
                        id: 'gow-g5',
                        text: 'Find every Lore marker',
                        detail: 'Realm Status lists what is left per region.',
                        trophies: ['gow-4'],
                    },
                    {
                        id: 'gow-g6',
                        text: 'Defeat all Berserker gravestones',
                        trophies: ['gow-3'],
                    },
                ],
            },
            {
                id: 'gow-s3',
                title: 'The Valkyrie Queen',
                summary: 'Save the hardest fight for max gear.',
                steps: [
                    {
                        id: 'gow-g7',
                        text: 'Defeat Gná',
                        detail: 'Parry yellow rings, dodge red.',
                        trophies: ['gow-2'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'ghost',
        difficulty: 3,
        hours: 45,
        playthroughs: 1,
        stages: [
            {
                id: 'ghost-s1',
                title: 'Story',
                summary: 'Every missable comes back after the credits.',
                steps: [
                    {
                        id: 'ghost-g1',
                        text: 'Unlock Ghost Stance',
                        trophies: ['ghost-6'],
                    },
                    {
                        id: 'ghost-g2',
                        text: 'Complete the story',
                        trophies: ['ghost-1'],
                    },
                ],
            },
            {
                id: 'ghost-s2',
                title: 'Exploration',
                summary:
                    'Follow golden birds and smoke columns across the island.',
                steps: [
                    {
                        id: 'ghost-g3',
                        text: 'Compose every haiku',
                        trophies: ['ghost-3'],
                    },
                    {
                        id: 'ghost-g4',
                        text: 'Follow every fox to its den',
                        trophies: ['ghost-4'],
                    },
                    {
                        id: 'ghost-g5',
                        text: 'Complete every bamboo strike',
                        trophies: ['ghost-5'],
                    },
                ],
            },
            {
                id: 'ghost-s3',
                title: 'Vanity gear',
                summary: 'Merchants and Mythic Tales.',
                steps: [
                    {
                        id: 'ghost-g6',
                        text: 'Acquire all vanity gear',
                        trophies: ['ghost-2'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'blood',
        difficulty: 8,
        hours: 60,
        playthroughs: 3,
        stages: [
            {
                id: 'blood-s1',
                title: 'Central Yharnam',
                summary: 'Learn the rally system here; it is the whole game.',
                steps: [
                    {
                        id: 'blood-g1',
                        text: 'Reach the Hunter’s Dream',
                        trophies: ['blood-6'],
                    },
                    {
                        id: 'blood-g2',
                        text: 'Get the Music Box from the girl in the window',
                        missable: true,
                    },
                    {
                        id: 'blood-g3',
                        text: 'Defeat Father Gascoigne',
                        detail: 'Play the Music Box to stun him.',
                        trophies: ['blood-5'],
                    },
                ],
            },
            {
                id: 'blood-s2',
                title: 'Midgame and chalices',
                summary:
                    'Collect cord pieces as you go — you need three for the secret ending.',
                steps: [
                    {
                        id: 'blood-g4',
                        text: 'Defeat Rom, the Vacuous Spider',
                        trophies: ['blood-3'],
                    },
                    {
                        id: 'blood-g5',
                        text: 'Consume three One Third of Umbilical Cord',
                        missable: true,
                    },
                    {
                        id: 'blood-g6',
                        text: 'Complete a Root Chalice dungeon',
                        trophies: ['blood-4'],
                    },
                ],
            },
            {
                id: 'blood-s3',
                title: 'Endings',
                summary:
                    'Back up to USB before Gehrman, then reload for each ending.',
                steps: [
                    {
                        id: 'blood-g7',
                        text: 'Back up your save to a USB drive',
                    },
                    {
                        id: 'blood-g8',
                        text: 'Attain Yharnam Sunrise',
                        trophies: ['blood-1'],
                    },
                    {
                        id: 'blood-g9',
                        text: 'Reload and attain Childhood’s Beginning',
                        trophies: ['blood-2'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'syndicate',
        difficulty: 4,
        hours: 45,
        playthroughs: 1,
        stages: [
            {
                id: 'syndicate-s1',
                title: 'Main Campaign (Sequences 1–9)',
                summary:
                    'Play through the story in London while picking up story memories, basic combat/stealth milestones, and early side activities. Replay any sequence anytime if you miss optional sync constraints.',
                steps: [
                    {
                        id: 'syndicate-g1',
                        text: 'Complete Memory Sequence 1: A Spanner in the Works',
                        detail: 'Story-related; introduces Jacob and Evie Frye in London.',
                        trophies: ['syndicate-14'],
                    },
                    {
                        id: 'syndicate-g2',
                        text: 'Complete Memory Sequence 2: A Simple Plan',
                        detail: 'Story-related; unlocks the train hideout and basic stealth/combat loops.',
                        trophies: ['syndicate-15'],
                    },
                    {
                        id: 'syndicate-g3',
                        text: 'Complete Memory Sequence 3: A Modern Babylon',
                        detail: 'Story-related; expands access to London boroughs and associates.',
                        trophies: ['syndicate-16'],
                    },
                    {
                        id: 'syndicate-g4',
                        text: 'Complete Memory Sequence 4: A Quick and Reliable Remedy',
                        detail: 'Story-related; cannot be missed.',
                        trophies: ['syndicate-17'],
                    },
                    {
                        id: 'syndicate-g5',
                        text: 'Complete Memory Sequence 5: The Perils of Business',
                        detail: 'Story-related; cannot be missed.',
                        trophies: ['syndicate-18'],
                    },
                    {
                        id: 'syndicate-g6',
                        text: 'Complete Memory Sequence 6: A Run on the Bank',
                        detail: 'Story-related; cannot be missed.',
                        trophies: ['syndicate-19'],
                    },
                    {
                        id: 'syndicate-g7',
                        text: 'Complete Memory Sequence 7: All Is Fair in Politics',
                        detail: 'Story-related; cannot be missed.',
                        trophies: ['syndicate-20'],
                    },
                    {
                        id: 'syndicate-g8',
                        text: 'Complete Memory Sequence 8: The Joys of Freedom',
                        detail: 'Story-related; cannot be missed.',
                        trophies: ['syndicate-21'],
                    },
                    {
                        id: 'syndicate-g9',
                        text: 'Complete Memory Sequence 9: Shall We Dance?',
                        detail: 'Story-related; concludes the main campaign.',
                        trophies: ['syndicate-22'],
                    },
                    {
                        id: 'syndicate-g10',
                        text: 'Reach 100% Sync across all Main Memories',
                        detail: 'Complete every optional objective across Sequences 1–9; replay individual memories via the Progress Tracker if needed.',
                        trophies: ['syndicate-2'],
                    },
                ],
            },
            {
                id: 'syndicate-s2',
                title: 'Borough Liberation & Associates',
                summary:
                    'Take control of all seven London boroughs by clearing activities, winning Gang Wars, and building loyalty with your underground associates.',
                steps: [
                    {
                        id: 'syndicate-g11',
                        text: 'Liberate 20 children from factories',
                        detail: 'Complete Child Liberation missions across London; each mission typically frees multiple children.',
                        trophies: ['syndicate-10'],
                    },
                    {
                        id: 'syndicate-g12',
                        text: 'Complete 10 Bounty Hunts for Frederick Abberline',
                        detail: 'Subdue and deliver 10 targets (delivering them alive grants higher payouts).',
                        trophies: ['syndicate-47'],
                    },
                    {
                        id: 'syndicate-g13',
                        text: 'Complete 10 Templar Hunts for Henry Green',
                        detail: 'Eliminate 10 Templar targets across the boroughs.',
                        trophies: ['syndicate-48'],
                    },
                    {
                        id: 'syndicate-g14',
                        text: 'Secure 3 Gang Strongholds while fulfilling optional constraints',
                        detail: 'Check the optional objective before assaulting each stronghold and complete it in three separate strongholds.',
                        trophies: ['syndicate-6'],
                    },
                    {
                        id: 'syndicate-g15',
                        text: 'Conquer every borough in London',
                        detail: 'Clear required borough activities and win every Gang War across all seven boroughs.',
                        trophies: ['syndicate-11'],
                    },
                    {
                        id: 'syndicate-g16',
                        text: 'Reach Loyalty Level 1 with all Associates',
                        detail: 'Do side activities for Ned Wynert, Robert Topping, Clara O’Dea, Henry Green, and Frederick Abberline.',
                        trophies: ['syndicate-3'],
                    },
                    {
                        id: 'syndicate-g17',
                        text: 'Reach maximum Loyalty (Level 5) with any Associate',
                        detail: 'Keep doing side activities for one associate; Robert Topping’s Fight Clubs and Street Races are fast to grind.',
                        trophies: ['syndicate-4'],
                    },
                    {
                        id: 'syndicate-g18',
                        text: 'Win 3 different Fight Clubs',
                        detail: 'Complete all rounds in three distinct Fight Club locations.',
                        trophies: ['syndicate-7'],
                    },
                    {
                        id: 'syndicate-g19',
                        text: 'Finish 1st in 3 different Street Races',
                        detail: 'Win three separate carriage races for Robert Topping.',
                        trophies: ['syndicate-8'],
                    },
                    {
                        id: 'syndicate-g20',
                        text: 'Complete 10 Raids of any type',
                        detail: 'Complete Cargo Hijacks, Smuggler’s Boats, or Train Raids for Ned Wynert.',
                        trophies: ['syndicate-9'],
                    },
                ],
            },
            {
                id: 'syndicate-s3',
                title: 'Combat, Stealth & Gang Upgrades',
                summary:
                    'Level up Jacob and Evie to Level 10, unlock key perks and gang upgrades, and knock out specific combat and stealth trophies.',
                steps: [
                    {
                        id: 'syndicate-g21',
                        text: 'Reach Level 10 with both Jacob and Evie',
                        detail: 'Earn XP through missions, borough liberations, and collectibles to unlock skill points for both twins.',
                        trophies: ['syndicate-42'],
                    },
                    {
                        id: 'syndicate-g22',
                        text: 'Unlock every Fight Skill for Jacob',
                        detail: 'Buy all combat skills on Jacob’s skill tree, including his exclusive skills.',
                        trophies: ['syndicate-43'],
                    },
                    {
                        id: 'syndicate-g23',
                        text: 'Unlock every Stealth Skill for Evie',
                        detail: 'Buy all stealth skills on Evie’s skill tree, including Chameleon and Knife Master II.',
                        trophies: ['syndicate-44'],
                    },
                    {
                        id: 'syndicate-g24',
                        text: 'Reach Level 1 in all Gang Upgrades',
                        detail: 'Purchase at least the first tier across all categories in the Gang Upgrades menu.',
                        trophies: ['syndicate-45'],
                    },
                    {
                        id: 'syndicate-g25',
                        text: 'Recruit a gang of 5 allies',
                        detail: 'Unlock Ringleader upgrades, then recruit 5 green-highlighted Rooks on the street to follow you.',
                        trophies: ['syndicate-1'],
                    },
                    {
                        id: 'syndicate-g26',
                        text: 'Acquire 10 Perks',
                        detail: 'Complete combat, stealth, and traversal milestones tracked in the Perks tab.',
                        trophies: ['syndicate-12'],
                    },
                    {
                        id: 'syndicate-g27',
                        text: 'Craft a Level 10 item',
                        detail: 'Requires Level 10, a Level 10 blueprint/schematic, and high-tier materials from chests or raids.',
                        trophies: ['syndicate-13'],
                    },
                    {
                        id: 'syndicate-g28',
                        text: 'Assassinate 50 enemies',
                        detail: 'Perform 50 Hidden Blade assassinations across stealth encounters.',
                        trophies: ['syndicate-34'],
                    },
                    {
                        id: 'syndicate-g29',
                        text: 'Kill 5 enemies from the same haystack',
                        detail: 'Hide in a haystack, whistle to lure guards one by one, and assassinate five from it.',
                        trophies: ['syndicate-30'],
                    },
                    {
                        id: 'syndicate-g30',
                        text: 'Reach a 40-hit combo',
                        detail: 'Fight in a Fight Club, dodge/counter cleanly, and build up to 40 consecutive hits.',
                        trophies: ['syndicate-32'],
                    },
                    {
                        id: 'syndicate-g31',
                        text: 'Perform 50 Multi-Finishers',
                        detail: 'Stagger multiple enemies to low health in melee, then trigger a multi-target finisher.',
                        trophies: ['syndicate-33'],
                    },
                    {
                        id: 'syndicate-g32',
                        text: 'Affect at least 4 enemies at once with a Hallucinogenic Dart',
                        detail: 'Upgrade dart area/spread and shoot a dart near a group of 4+ enemies (or into a fire/brazier near them).',
                        trophies: ['syndicate-35'],
                    },
                    {
                        id: 'syndicate-g33',
                        text: 'Air assassinate 20 enemies from a zipline',
                        detail: 'Anchor a Rope Launcher line above patrolling enemies, hang on the line, and air assassinate 20 targets.',
                        trophies: ['syndicate-36'],
                    },
                    {
                        id: 'syndicate-g34',
                        text: 'Shoot 50 enemies before they shoot you',
                        detail: 'Counter-shoot enemies aiming firearms when the prompt appears.',
                        trophies: ['syndicate-37'],
                    },
                    {
                        id: 'syndicate-g35',
                        text: 'Kick 50 enemies off trains',
                        detail: 'Replay Sequence 2 Memory 1 (A Simple Plan) and kick/knock enemies off the train.',
                        trophies: ['syndicate-5'],
                    },
                ],
            },
            {
                id: 'syndicate-s4',
                title: 'Carriages, Escorts & Traversal',
                summary:
                    'Handle street chases, cargo escorts, crowd events, and Rope Launcher travel across London.',
                steps: [
                    {
                        id: 'syndicate-g36',
                        text: 'Zipline a total of 4,000 meters',
                        detail: 'Use the Rope Launcher frequently between rooftops while exploring and chasing targets.',
                        trophies: ['syndicate-31'],
                    },
                    {
                        id: 'syndicate-g37',
                        text: 'Destroy 5,000 destructibles with a carriage',
                        detail: 'Drive heavy carriages along pavements and smash posts, stalls, and bollards whenever moving around town.',
                        trophies: ['syndicate-38'],
                    },
                    {
                        id: 'syndicate-g38',
                        text: 'Flip 5 vehicles by shooting their horses',
                        detail: 'Shoot the horses pulling enemy carriages during chases until the vehicle overturns.',
                        trophies: ['syndicate-39'],
                    },
                    {
                        id: 'syndicate-g39',
                        text: 'Kill 3 enemies with a single stack of hanging barrels',
                        detail: 'Lure 3 enemies under suspended cargo/barrels in a Gang Stronghold and cut/shoot the release.',
                        trophies: ['syndicate-40'],
                    },
                    {
                        id: 'syndicate-g40',
                        text: 'Hijack 20 police vehicles',
                        detail: 'Board moving police carriages and hijack the driver 20 times.',
                        trophies: ['syndicate-41'],
                    },
                    {
                        id: 'syndicate-g41',
                        text: 'Complete 20 Crowd Events',
                        detail: 'Respond to street mini-events (muggings, kidnappings, brawls) as they appear.',
                        trophies: ['syndicate-46'],
                    },
                    {
                        id: 'syndicate-g42',
                        text: 'Escort 10 friendly cargo shipments successfully',
                        detail: 'Protect Rook cargo carriages from Blighter attacks until they arrive safely.',
                        trophies: ['syndicate-49'],
                    },
                ],
            },
            {
                id: 'syndicate-s5',
                title: 'Collectibles, Anomalies & Platinum',
                summary:
                    'Buy collectible maps from general merchants to reveal icons on the map, complete the WWI anomaly, and wrap up the Platinum.',
                steps: [
                    {
                        id: 'syndicate-g43',
                        text: 'Synchronize every Viewpoint in London',
                        detail: 'Climb and synchronize all viewpoints across all seven boroughs.',
                        trophies: ['syndicate-25'],
                    },
                    {
                        id: 'syndicate-g44',
                        text: 'Collect all Historic Beer Bottles',
                        detail: 'Buy the Beer map from a merchant and collect every bottle.',
                        trophies: ['syndicate-24'],
                    },
                    {
                        id: 'syndicate-g45',
                        text: 'Collect all Pressed Flowers',
                        detail: 'Buy the Pressed Flowers map from a merchant and collect all of them.',
                        trophies: ['syndicate-26'],
                    },
                    {
                        id: 'syndicate-g46',
                        text: 'Collect all Historical Posters',
                        detail: 'Buy the Historical Posters map from a merchant and collect all posters.',
                        trophies: ['syndicate-27'],
                    },
                    {
                        id: 'syndicate-g47',
                        text: 'Collect all Royal Correspondence in Westminster',
                        detail: 'Gather all Royal Correspondence letters located inside Westminster.',
                        trophies: ['syndicate-28'],
                    },
                    {
                        id: 'syndicate-g48',
                        text: 'Unlock all Secrets of London',
                        detail: 'Collect all Music Boxes and open the vault to unlock the Aegis outfit.',
                        trophies: ['syndicate-29'],
                    },
                    {
                        id: 'syndicate-g49',
                        text: 'Complete the World War I simulation',
                        detail: 'Enter the WWI anomaly rift in London and finish Lydia Frye’s sequence.',
                        trophies: ['syndicate-23'],
                    },
                    {
                        id: 'syndicate-g50',
                        text: 'Unlock Master Assassin (Platinum)',
                        detail: 'Automatically unlocks once all 49 other base-game trophies are earned.',
                        trophies: ['syndicate-plat'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 're2remake',
        difficulty: 6,
        hours: 30,
        playthroughs: 6,
        stages: [
            {
                id: 're2r-s1',
                title: 'Leon [1st Run] — Standard Story & Misc Trophies',
                summary:
                    'Complete Leon’s main story on Standard while learning puzzle solutions, collecting files/Mr. Raccoons, and knocking out combat and character-specific trophies.',
                steps: [
                    {
                        id: 're2r-g1',
                        text: 'Reach the Raccoon City Police Department',
                        detail: 'Story-related; make it through the opening gas station and streets into the R.P.D. Main Hall.',
                        trophies: ['re2r-14'],
                    },
                    {
                        id: 're2r-g2',
                        text: 'Combine two items and customize a weapon',
                        detail: 'Combine two herbs or gunpowders, and attach a custom part to any firearm.',
                        trophies: ['re2r-24', 're2r-23'],
                    },
                    {
                        id: 're2r-g3',
                        text: 'Board up a window and expand your inventory',
                        detail: 'Use Wooden Boards on a broken R.P.D. window and pick up your first Hip Pouch.',
                        trophies: ['re2r-28', 're2r-25'],
                    },
                    {
                        id: 're2r-g4',
                        text: 'Solve the Goddess Statue puzzle',
                        detail: 'Collect the Lion, Unicorn, and Maiden medallions to unlock the secret underground passage.',
                        trophies: ['re2r-15'],
                    },
                    {
                        id: 're2r-g5',
                        text: 'Complete combat & enemy-specific trophies in the R.P.D.',
                        detail: 'Knife a downed zombie, counter a grab with a sub-weapon, shoot a fed grenade, kill 3 enemies with one grenade, stun a Licker with a Flash Grenade, shoot a dog/Licker mid-air, and shoot Mr. X’s hat off.',
                        trophies: [
                            're2r-26',
                            're2r-27',
                            're2r-31',
                            're2r-32',
                            're2r-34',
                            're2r-33',
                            're2r-35',
                        ],
                    },
                    {
                        id: 're2r-g6',
                        text: 'Open a portable safe and find 2 hidden photo items',
                        detail: 'Solve a Portable Safe light sequence and develop the "Hiding Place" film roll in the Darkroom to loot the S.T.A.R.S. Office and Press Room desks.',
                        trophies: ['re2r-30', 're2r-37'],
                    },
                    {
                        id: 're2r-g7',
                        text: 'Escape the Police Station and complete Ada’s segment using only the EMF Visualizer',
                        detail: 'Unlock the Parking Garage shutter, then complete Ada’s section without firing her pistol.',
                        trophies: ['re2r-16', 're2r-39', 're2r-17'],
                    },
                    {
                        id: 're2r-g8',
                        text: 'Defeat Stage 2 G with one crane hit and escape the Sewers',
                        detail: 'Weaken G (Stage 2) heavily before hitting the crane switch once, then take the cable car to NEST.',
                        trophies: ['re2r-36', 're2r-19'],
                    },
                    {
                        id: 're2r-g9',
                        text: 'Defeat Super Tyrant with 5+ minutes remaining and finish Leon’s story',
                        detail: 'Stun Super Tyrant with Flash/Hand Grenades during his charge and fire the Anti-Tank Rocket immediately when Ada drops it.',
                        trophies: ['re2r-42', 're2r-20'],
                    },
                ],
            },
            {
                id: 're2r-s2',
                title: 'Claire [2nd Run] — True Ending & Campaign Exclusives',
                summary:
                    'Play Claire’s [2nd Run] to experience the true ending, unlock The 4th Survivor, and grab Claire-exclusive files, Mr. Raccoons, and weapons.',
                steps: [
                    {
                        id: 're2r-g10',
                        text: 'Escape the bedroom within 60 seconds during Sherry’s segment',
                        detail: 'Quickly inspect the stuffed doll’s back for the missing block and solve the puzzle under a minute.',
                        trophies: ['re2r-40', 're2r-18'],
                    },
                    {
                        id: 're2r-g11',
                        text: 'Collect all 6 Hip Pouches in one playthrough',
                        detail: 'Gather every Hip Pouch across the R.P.D., Sewers, and NEST to max out inventory slots.',
                        trophies: ['re2r-38'],
                    },
                    {
                        id: 're2r-g12',
                        text: 'Defeat Stage 4 G with 4+ minutes left and witness the True Ending',
                        detail: 'Focus fire on G (Stage 4)’s chest eyes with the Minigun, Grenade Launcher, and grenades, then finish the train finale.',
                        trophies: ['re2r-41', 're2r-21', 're2r-11', 're2r-22'],
                    },
                ],
            },
            {
                id: 're2r-s3',
                title: 'Collectibles & Arsenal Cleanup (Leon [2nd Run] & Claire [1st Run])',
                summary:
                    'Clean up remaining scenario-specific files, Mr. Raccoons, safes/locks, and weapons across the remaining campaign routes.',
                steps: [
                    {
                        id: 're2r-g13',
                        text: 'Destroy all 15 Mr. Raccoons',
                        detail: 'Shoot or knife every Mr. Raccoon across Leon, Claire, and Ada’s segments to unlock the Infinite Combat Knife.',
                        trophies: ['re2r-29', 're2r-6'],
                    },
                    {
                        id: 're2r-g14',
                        text: 'Read all 58 Files across all scenarios',
                        detail: 'Collect scenario-exclusive notes in Leon A/B and Claire A/B (tracked globally in Records).',
                        trophies: ['re2r-5'],
                    },
                    {
                        id: 're2r-g15',
                        text: 'Open all safes and locks in the game',
                        detail: 'Unlock all 8 dial locks, portable safes, and combination safes in the R.P.D. and Sewers.',
                        trophies: ['re2r-7'],
                    },
                    {
                        id: 're2r-g16',
                        text: 'Obtain all weapons across Leon and Claire',
                        detail: 'Acquire every standard and optional weapon (including the Lightning Hawk, MQ 11, and Spark Shot).',
                        trophies: ['re2r-13'],
                    },
                ],
            },
            {
                id: 're2r-s4',
                title: 'Hardcore S-Rank Runs (Leon & Claire)',
                summary:
                    'Complete both Leon’s and Claire’s campaigns on Hardcore difficulty within the S-Rank time limits (under 2:30:00 on 1st Run or 2:00:00 on 2nd Run).',
                steps: [
                    {
                        id: 're2r-g17',
                        text: 'Complete Leon’s story on Hardcore with an S Rank',
                        detail: 'Manage Ink Ribbons carefully, avoid unnecessary zombie fights, and clear Leon [1st Run] in under 2:30:00.',
                        trophies: ['re2r-3', 're2r-1'],
                    },
                    {
                        id: 're2r-g18',
                        text: 'Complete Claire’s story on Hardcore with an S Rank',
                        detail: 'Use Flame Rounds for G-Adults and Ivies, and clear Claire [1st Run] in under 2:30:00.',
                        trophies: ['re2r-4', 're2r-2'],
                    },
                ],
            },
            {
                id: 're2r-s5',
                title: 'Challenge Run (No Item Box, No Heals, Under 14,000 Steps)',
                summary:
                    'Combine the three restriction trophies into a single efficient Assisted-mode playthrough using the Infinite Combat Knife.',
                steps: [
                    {
                        id: 're2r-g19',
                        text: 'Clear the game without using any recovery items',
                        detail: 'Play on Assisted mode (which auto-regenerates health from Danger back to Caution) and never use Herbs or First Aid Sprays.',
                        trophies: ['re2r-8'],
                    },
                    {
                        id: 're2r-g20',
                        text: 'Clear the game without opening the Item Box',
                        detail: 'Grab every Hip Pouch and skip optional weapons/items so you never need to store anything.',
                        trophies: ['re2r-9'],
                    },
                    {
                        id: 're2r-g21',
                        text: 'Finish the playthrough in 14,000 steps or fewer',
                        detail: 'Plan routes ahead, avoid backtracking, and monitor your step count in the Records menu.',
                        trophies: ['re2r-10'],
                    },
                ],
            },
            {
                id: 're2r-s6',
                title: 'The 4th Survivor & Platinum',
                summary:
                    'Complete HUNK’s gauntlet from the Sewers to the R.P.D. front courtyard to unlock the Platinum trophy.',
                steps: [
                    {
                        id: 're2r-g22',
                        text: 'Complete "The 4th Survivor" extra mode',
                        detail: 'Conserve sub-weapons and shotgun shells to push past G-Adults, Lickers, and Mr. X without dying.',
                        trophies: ['re2r-12'],
                    },
                    {
                        id: 're2r-g23',
                        text: 'Unlock Raccoon City Native (Platinum)',
                        detail: 'Automatically unlocks once all 41 other base-game trophies are earned.',
                        trophies: ['re2r-plat'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'dmc5',
        difficulty: 9,
        hours: 70,
        playthroughs: 6,
        stages: [
            {
                id: 'dmc5-s1',
                title: 'Devil Hunter Playthrough — Story, Collectibles & Mission Challenges',
                summary:
                    'Complete the main story on Devil Hunter difficulty while clearing Secret Missions, collecting Blue/Purple Orb fragments, and knocking out mission-specific trophies.',
                steps: [
                    {
                        id: 'dmc5-g1',
                        text: 'Clear the Prologue and early Nero missions (Missions 01–03)',
                        detail: 'Complete the Prologue and Missions 01–03, making sure to defeat every enemy in Mission 01 and grab the hidden Red Orb cache on the Mission 02 rooftop.',
                        trophies: [
                            'dmc5-33',
                            'dmc5-13',
                            'dmc5-35',
                            'dmc5-14',
                            'dmc5-36',
                            'dmc5-15',
                        ],
                    },
                    {
                        id: 'dmc5-g2',
                        text: 'Complete V’s early chapters and Gilgamesh boss fight (Missions 04–06)',
                        detail: 'Use Nightmare to smash the mural wall in Mission 04, prevent Hell Judeca from teleporting away in Mission 05, and parry Gilgamesh in Mission 06.',
                        trophies: [
                            'dmc5-16',
                            'dmc5-37',
                            'dmc5-17',
                            'dmc5-38',
                            'dmc5-18',
                            'dmc5-39',
                        ],
                    },
                    {
                        id: 'dmc5-g3',
                        text: 'Clear Missions 07–09 and blast through the Mission 09 tunnel untouched',
                        detail: 'Complete Missions 07–09 and navigate the falling-rock/ambush tunnel in Mission 09 with V without taking damage.',
                        trophies: ['dmc5-19', 'dmc5-20', 'dmc5-21', 'dmc5-40'],
                    },
                    {
                        id: 'dmc5-g4',
                        text: 'Complete Dante’s awakening and Qliphoth descent (Missions 10–13)',
                        detail: 'Defeat all cathedral enemies before the gate closes in Mission 10 and clear Missions 11–13 to unlock Sin Devil Trigger.',
                        trophies: [
                            'dmc5-22',
                            'dmc5-41',
                            'dmc5-23',
                            'dmc5-24',
                            'dmc5-25',
                        ],
                    },
                    {
                        id: 'dmc5-g5',
                        text: 'Clear the Diverging Point chapters without losing V’s familiars (Missions 14–16)',
                        detail: 'Complete Missions 14–16 and ensure neither Shadow nor Griffon enters stalemate orb form during Mission 14’s boss rematches.',
                        trophies: ['dmc5-26', 'dmc5-44', 'dmc5-27', 'dmc5-28'],
                    },
                    {
                        id: 'dmc5-g6',
                        text: 'Defeat Urizen and Vergil to finish Devil Hunter & Human trophies (Missions 17–20)',
                        detail: 'Beat Missions 17–20 and defeat at least 30 enemies during the playable end credits sequence. Clearing Devil Hunter automatically unlocks Human completion.',
                        trophies: [
                            'dmc5-29',
                            'dmc5-30',
                            'dmc5-31',
                            'dmc5-32',
                            'dmc5-10',
                            'dmc5-12',
                            'dmc5-11',
                        ],
                    },
                ],
            },
            {
                id: 'dmc5-s2',
                title: 'Secret Missions, Orb Upgrades & Restriction Cleanup',
                summary:
                    'Use mission select on Human/Devil Hunter to finish all 12 Secret Missions, max out Vitality and Devil Trigger gauges, defeat Urizen early, and clear weaponless mission challenges.',
                steps: [
                    {
                        id: 'dmc5-g7',
                        text: 'Find and complete all 12 Secret Missions',
                        detail: 'Locate every hidden Secret Mission glyph across Missions 02–16 and complete their combat/platforming trials.',
                        trophies: ['dmc5-7'],
                    },
                    {
                        id: 'dmc5-g8',
                        text: 'Max out Vitality and Devil Trigger gauges',
                        detail: 'Gather all hidden Blue and Purple Orb fragments and purchase the remaining upgrades from Nico’s shop.',
                        trophies: ['dmc5-8', 'dmc5-9'],
                    },
                    {
                        id: 'dmc5-g9',
                        text: 'Defeat Urizen in the Prologue or Mission 08',
                        detail: 'Replay the Prologue on Human or Devil Hunter with end-game upgrades (or Dante’s Sin Devil Trigger) to shatter Urizen’s shield and defeat him.',
                        trophies: ['dmc5-34'],
                    },
                    {
                        id: 'dmc5-g10',
                        text: 'Clear Mission 07 without Devil Breakers and Mission 11 without weapons',
                        detail: 'Unequip all Devil Breakers for Nero in Mission 07, and unequip all melee/ranged weapons for Dante in Mission 11 (relying on Royalguard and Sin Devil Trigger).',
                        trophies: ['dmc5-43', 'dmc5-42'],
                    },
                    {
                        id: 'dmc5-g11',
                        text: 'Farm Red Orbs, Devil Breakers, and Dr. Faust spend totals',
                        detail: 'Use Dante’s Dr. Faust Hat in Mission 13 to accumulate 1,000,000 Red Orbs, spend 500,000 Red Orbs with Dr. Faust, and reach 1,000 enemy kills and 100 Devil Breakers collected.',
                        trophies: ['dmc5-45', 'dmc5-48', 'dmc5-46', 'dmc5-47'],
                    },
                ],
            },
            {
                id: 'dmc5-s3',
                title: 'Son of Sparda Playthrough',
                summary:
                    'Complete all 20 missions on Son of Sparda difficulty, featuring remixed enemy layouts and stronger late-game demons early in the campaign.',
                steps: [
                    {
                        id: 'dmc5-g12',
                        text: 'Clear all missions on Son of Sparda mode',
                        detail: 'Adapt to aggressive remixed waves and build high style rankings to prepare for Dante Must Die.',
                        trophies: ['dmc5-3'],
                    },
                ],
            },
            {
                id: 'dmc5-s4',
                title: 'Dante Must Die Playthrough',
                summary:
                    'Conquer Dante Must Die difficulty where enemies gain massive health pools, deal heavy damage, and activate Devil Trigger mid-fight.',
                steps: [
                    {
                        id: 'dmc5-g13',
                        text: 'Clear all missions on Dante Must Die mode',
                        detail: 'Focus on aerial combos, enemy step canceling, and Sin Devil Trigger burst damage to eliminate enemies before they enter Devil Trigger.',
                        trophies: ['dmc5-4'],
                    },
                ],
            },
            {
                id: 'dmc5-s5',
                title: 'Heaven or Hell & Hell and Hell Playthroughs',
                summary:
                    'Clear both one-hit-kill difficulties unlocked after Dante Must Die—first the fast Heaven or Hell mode, followed by the grueling Hell and Hell mode.',
                steps: [
                    {
                        id: 'dmc5-g14',
                        text: 'Clear all missions on Heaven or Hell mode',
                        detail: 'Both you and all enemies (including bosses) die in one hit. Rely on long-range firearms and summoned swords to clear rooms safely.',
                        trophies: ['dmc5-5'],
                    },
                    {
                        id: 'dmc5-g15',
                        text: 'Clear all missions on Hell and Hell mode',
                        detail: 'Enemies have Son of Sparda health while you die in a single hit with a maximum of 3 Gold Orbs per mission. Abuse camera manipulation and Dr. Faust’s Red Hot Night.',
                        trophies: ['dmc5-6', 'dmc5-2'],
                    },
                ],
            },
            {
                id: 'dmc5-s6',
                title: 'All-Difficulty S-Rank Cleanup & Platinum',
                summary:
                    'Achieve an S Rank on every mission across Human, Devil Hunter, Son of Sparda, Dante Must Die, and Hell and Hell to unlock the Platinum trophy.',
                steps: [
                    {
                        id: 'dmc5-g16',
                        text: 'Earn S Ranks on all missions across all required difficulties',
                        detail: 'Maintain high stylish combat averages without using continues (aim for the 1.2x No Damage bonus on difficult missions like Mission 08, 10, 12, and 18).',
                        trophies: ['dmc5-1'],
                    },
                    {
                        id: 'dmc5-g17',
                        text: 'Unlock Devil May Cry (Platinum)',
                        detail: 'Automatically unlocks once all 48 other base-game trophies are earned.',
                        trophies: ['dmc5-plat'],
                    },
                ],
            },
            {
                id: 'dmc5-s7',
                title: 'Vergil DLC — Story Difficulties, Motivation & Bloody Palace',
                summary:
                    'Complete all 6 trophies from the Playable Character: Vergil DLC across Devil Hunter, Son of Sparda, Dante Must Die, and Bloody Palace.',
                steps: [
                    {
                        id: 'dmc5-g18',
                        text: 'Clear Vergil’s campaign on Devil Hunter, unlock all skills, and defeat Dante without continues',
                        detail: 'Complete all 20 missions as Vergil on Devil Hunter, defeat Dante in Mission 19 or 20 without using Gold Orbs/continues, and purchase all of Vergil’s skills.',
                        trophies: ['dmc5-v4', 'dmc5-v5', 'dmc5-v6'],
                    },
                    {
                        id: 'dmc5-g19',
                        text: 'Clear Son of Sparda and Dante Must Die modes as Vergil',
                        detail: 'Play through all 20 missions as Vergil on Son of Sparda and Dante Must Die difficulties.',
                        trophies: ['dmc5-v2', 'dmc5-v1'],
                    },
                    {
                        id: 'dmc5-g20',
                        text: 'Clear all 101 stages of Bloody Palace as Vergil',
                        detail: 'Complete Bloody Palace with Vergil using World of V for emergency healing and Sin Devil Trigger super moves on the final boss floors.',
                        trophies: ['dmc5-v3'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'fc27',
        difficulty: 6,
        hours: 120,
        playthroughs: 1,
        stages: [
            {
                id: 'fc27-s1',
                title: 'Quick wins',
                summary:
                    'Short one-off trophies. Most can be cleared in your first few sessions.',
                steps: [
                    {
                        id: 'fc27-g1',
                        text: 'Play a match with the Authentic gameplay type',
                        detail: 'Kick Off or Career Mode. Switch it in the match settings.',
                        trophies: ['fc27-36'],
                    },
                    {
                        id: 'fc27-g2',
                        text: 'Create, name and save a custom tactic',
                        detail: 'Do it once from the main tactics menu, then again inside Ultimate Team.',
                        trophies: ['fc27-35', 'fc27-39'],
                    },
                    {
                        id: 'fc27-g3',
                        text: 'Score a goal with a Power Shot',
                        detail: 'Check the controls screen for the input.',
                        trophies: ['fc27-30'],
                    },
                    {
                        id: 'fc27-g4',
                        text: 'Score a goal with precision shooting',
                        trophies: ['fc27-33'],
                    },
                    {
                        id: 'fc27-g5',
                        text: 'Score a goal with an active PlayStyle+',
                        trophies: ['fc27-34'],
                    },
                    {
                        id: 'fc27-g6',
                        text: 'Score a goal from a free kick',
                        trophies: ['fc27-28'],
                    },
                    {
                        id: 'fc27-g7',
                        text: 'Use any in-world emote',
                        detail: 'Likely in The Grounds.',
                        trophies: ['fc27-27'],
                    },
                ],
            },
            {
                id: 'fc27-s2',
                title: 'Match challenges',
                summary:
                    'Trophies that need specific results, special inputs or a second player.',
                steps: [
                    {
                        id: 'fc27-g8',
                        text: 'Complete 25 precision passes',
                        detail: 'Use the precision-pass input as often as you can.',
                        trophies: ['fc27-32'],
                    },
                    {
                        id: 'fc27-g9',
                        text: 'Win a penalty shootout without missing',
                        detail: 'Aim for the corners and keep your shots controlled.',
                        trophies: ['fc27-29'],
                    },
                    {
                        id: 'fc27-g10',
                        text: 'Win a match on Legendary with Competitor Mode on',
                        detail: 'Any offline mode. A strong team against a weak opponent in Kick Off improves your odds.',
                        trophies: ['fc27-31'],
                    },
                    {
                        id: 'fc27-g11',
                        text: 'Play 5 head-to-head matches with a friend in Kick Off',
                        detail: 'Needs a second player. Shorter matches speed this up.',
                        trophies: ['fc27-44'],
                    },
                    {
                        id: 'fc27-g12',
                        text: "Play a women's international match",
                        detail: "Try Kick Off with two women's national teams.",
                        trophies: ['fc27-45'],
                    },
                ],
            },
            {
                id: 'fc27-s3',
                title: 'The Grounds',
                summary:
                    'Work through each character’s milestones in order. Earn rates are very low (mostly 0.1–0.7%), so check which objectives are currently available.',
                steps: [
                    {
                        id: 'fc27-g13',
                        text: 'Alex Hunter — Milestone 1',
                        trophies: ['fc27-19'],
                    },
                    {
                        id: 'fc27-g14',
                        text: 'Alex Hunter — Milestone 2',
                        detail: 'No trophy is tied to this one. Tick it manually.',
                    },
                    {
                        id: 'fc27-g15',
                        text: 'Alex Hunter — Milestone 3',
                        trophies: ['fc27-7'],
                    },
                    {
                        id: 'fc27-g16',
                        text: 'Chloe Kelly — Milestone 1',
                        trophies: ['fc27-20'],
                    },
                    {
                        id: 'fc27-g17',
                        text: 'Chloe Kelly — Milestone 2',
                        trophies: ['fc27-25'],
                    },
                    {
                        id: 'fc27-g18',
                        text: 'Chloe Kelly — Milestone 3',
                        trophies: ['fc27-23'],
                    },
                    {
                        id: 'fc27-g19',
                        text: 'Paulo Dybala — Milestone 1',
                        trophies: ['fc27-21'],
                    },
                    {
                        id: 'fc27-g20',
                        text: 'Paulo Dybala — Milestone 2',
                        detail: 'No trophy is tied to this one. Tick it manually.',
                    },
                    {
                        id: 'fc27-g21',
                        text: 'Paulo Dybala — Milestone 3',
                        trophies: ['fc27-8'],
                    },
                    {
                        id: 'fc27-g22',
                        text: 'Kylian Mbappé — Milestone 1',
                        trophies: ['fc27-22'],
                    },
                    {
                        id: 'fc27-g23',
                        text: 'Kylian Mbappé — Milestone 2',
                        trophies: ['fc27-26'],
                    },
                    {
                        id: 'fc27-g24',
                        text: 'Kylian Mbappé — Milestone 3',
                        trophies: ['fc27-24'],
                    },
                ],
            },
            {
                id: 'fc27-s4',
                title: 'Ultimate Team',
                summary:
                    'Events, squad building and long-running counters in Football Ultimate Team.',
                steps: [
                    {
                        id: 'fc27-g25',
                        text: 'Play in a PvP or PvE event',
                        trophies: ['fc27-42'],
                    },
                    {
                        id: 'fc27-g26',
                        text: 'Complete a bounty in Division Rivals',
                        detail: 'Bounties are optional side goals. Pick one before the match.',
                        trophies: ['fc27-37'],
                    },
                    {
                        id: 'fc27-g27',
                        text: 'Build a squad with 33 chemistry',
                        detail: 'Concept players and SBC squads do not count.',
                        trophies: ['fc27-38'],
                    },
                    {
                        id: 'fc27-g28',
                        text: 'Complete an Evolution and claim its upgrades',
                        detail: 'A free Evolution is the easiest.',
                        trophies: ['fc27-11'],
                    },
                    {
                        id: 'fc27-g29',
                        text: 'Complete 10 SBCs',
                        detail: 'Start with the cheapest, lowest-rated ones.',
                        trophies: ['fc27-43'],
                    },
                    {
                        id: 'fc27-g30',
                        text: 'Play in a Champions Event',
                        detail: 'Events run on a schedule, so join one while it is live.',
                        trophies: ['fc27-40'],
                        missable: true,
                    },
                    {
                        id: 'fc27-g31',
                        text: 'Get an S grade on a Gallery subset',
                        detail: 'Start with a small subset.',
                        trophies: ['fc27-41'],
                    },
                    {
                        id: 'fc27-g32',
                        text: 'Keep 10 clean sheets in Squad Battles',
                        trophies: ['fc27-10'],
                    },
                    {
                        id: 'fc27-g33',
                        text: 'Field 3 ICONs or Heroes in the same match',
                        detail: 'Check objectives and SBC rewards for a cheaper way to get the cards.',
                        trophies: ['fc27-4'],
                    },
                    {
                        id: 'fc27-g34',
                        text: 'Reach 200 appearances with one player',
                        detail: 'Pick one player and use him in every match.',
                        trophies: ['fc27-2'],
                    },
                ],
            },
            {
                id: 'fc27-s5',
                title: 'Career Mode',
                summary:
                    'Long-term goals. Plan your save so several of these overlap.',
                steps: [
                    {
                        id: 'fc27-g35',
                        text: 'Take part in 15 press conferences',
                        detail: 'They appear naturally as you play through seasons.',
                        trophies: ['fc27-17'],
                    },
                    {
                        id: 'fc27-g36',
                        text: 'Complete 5 Official Manager Live Challenges',
                        detail: 'Live content can rotate, so start early.',
                        trophies: ['fc27-15'],
                        missable: true,
                    },
                    {
                        id: 'fc27-g37',
                        text: 'Win 3 Rivalries',
                        detail: 'Check what is currently active in-game.',
                        trophies: ['fc27-16'],
                        missable: true,
                    },
                    {
                        id: 'fc27-g38',
                        text: 'Keep a clean sheet as a goalkeeper',
                        detail: 'Career Mode or Clubs.',
                        trophies: ['fc27-9'],
                    },
                    {
                        id: 'fc27-g39',
                        text: 'Pay over $100,000,000 in transfer instalments',
                        detail: 'Sign expensive players on instalment plans.',
                        trophies: ['fc27-18'],
                    },
                    {
                        id: 'fc27-g40',
                        text: 'Win the treble in one season',
                        detail: 'League, main domestic cup and Champions League.',
                        trophies: ['fc27-13'],
                    },
                    {
                        id: 'fc27-g41',
                        text: 'Win the Champions League in Player or Manager Career',
                        trophies: ['fc27-14'],
                    },
                    {
                        id: 'fc27-g42',
                        text: 'Win the Champions League final',
                        trophies: ['fc27-3'],
                    },
                    {
                        id: 'fc27-g43',
                        text: 'Stay at the same club for 5 or more seasons',
                        trophies: ['fc27-6'],
                    },
                    {
                        id: 'fc27-g44',
                        text: 'Develop a Youth Academy player by +20 OVR and reach Team of the Season',
                        trophies: ['fc27-1'],
                    },
                    {
                        id: 'fc27-g45',
                        text: 'Win a trophy in 3 different countries',
                        detail: 'Likely needs clubs in three different nations. The slowest trophy, so plan for it early.',
                        trophies: ['fc27-5'],
                    },
                ],
            },
            {
                id: 'fc27-s6',
                title: 'Season passes',
                summary:
                    'Season-long grinds. Passes end when the season ends, so start early.',
                steps: [
                    {
                        id: 'fc27-g46',
                        text: 'Fully complete a Season Pass',
                        detail: 'Earn XP in any mode.',
                        trophies: ['fc27-46'],
                        missable: true,
                    },
                    {
                        id: 'fc27-g47',
                        text: 'Fully complete the Premium Pass',
                        detail: 'The premium track may need a purchase. Check the in-game store first.',
                        trophies: ['fc27-12'],
                        missable: true,
                    },
                ],
            },
            {
                id: 'fc27-s7',
                title: 'Platinum',
                summary:
                    'Unlocks automatically once every other trophy is earned.',
                steps: [
                    {
                        id: 'fc27-g48',
                        text: 'Earn The Collector',
                        trophies: ['fc27-plat'],
                    },
                ],
            },
        ],
    },
    {
        gameId: 'rdr2',
        difficulty: 6,
        hours: 200,
        playthroughs: 1,
        stages: [
            {
                id: 'rdr2-s1',
                title: 'Story Mode — Chapters 1 to 6 (Watch Missables)',
                summary:
                    'Play through the main campaign while keeping a close eye on missable camp activities, item requests, donations, and optional Honor missions.',
                steps: [
                    {
                        id: 'rdr2-g1',
                        text: 'Rescue John Marston and complete Chapter 1',
                        detail: 'Story-related; finish the opening snow prologue in Colter.',
                        trophies: ['rdr2-9', 'rdr2-8'],
                    },
                    {
                        id: 'rdr2-g2',
                        text: 'Complete companion activities in Chapters 2, 3, and 4',
                        detail: 'Play at least one white-icon companion activity in each of the three camps before moving on.',
                        trophies: ['rdr2-17'],
                        missable: true,
                    },
                    {
                        id: 'rdr2-g3',
                        text: 'Fulfill 5 camp companion item requests',
                        detail: 'Accept and deliver 5 personal item requests from gang members between Chapters 2 and 4.',
                        trophies: ['rdr2-29'],
                        missable: true,
                    },
                    {
                        id: 'rdr2-g4',
                        text: 'Donate $250 to the gang tithing box',
                        detail: 'Contribute $250 total in cash or valuables to the camp box before the end of Chapter 4.',
                        trophies: ['rdr2-22'],
                        missable: true,
                    },
                    {
                        id: 'rdr2-g5',
                        text: 'Complete all optional Honor story missions',
                        detail: 'Clear every optional Honor mission across Chapters 2–6 before passing each chapter’s point of no return.',
                        trophies: ['rdr2-5'],
                        missable: true,
                    },
                    {
                        id: 'rdr2-g6',
                        text: 'Complete Chapters 2 through 6',
                        detail: 'Progress through Horseshoe Overlook, Clemens Point, Saint Denis, Guarma, and Beaver Hollow to finish Arthur’s story.',
                        trophies: [
                            'rdr2-10',
                            'rdr2-11',
                            'rdr2-12',
                            'rdr2-13',
                            'rdr2-14',
                            'rdr2-15',
                        ],
                    },
                ],
            },
            {
                id: 'rdr2-s2',
                title: 'Epilogue — Parts 1 & 2',
                summary:
                    'Complete John Marston’s epilogue chapters to unlock the full open world, remaining Stranger missions, and post-game collectibles.',
                steps: [
                    {
                        id: 'rdr2-g7',
                        text: 'Build the house at Beecher’s Hope and finish the Epilogue',
                        detail: 'Complete Epilogue Part 1 and Epilogue Part 2.',
                        trophies: ['rdr2-16', 'rdr2-4'],
                    },
                    {
                        id: 'rdr2-g8',
                        text: 'Pay respects at all 9 fallen comrades’ graves',
                        detail: 'Visit and inspect every fallen gang member’s grave across the map after finishing the Epilogue.',
                        trophies: ['rdr2-28'],
                    },
                ],
            },
            {
                id: 'rdr2-s3',
                title: 'Story Mode — Open-World, Combat & Misc Trophies',
                summary:
                    'Knock out standalone open-world activities, mini-games, robberies, Honor, and wildlife survival trophies.',
                steps: [
                    {
                        id: 'rdr2-g9',
                        text: 'Reach maximum or minimum Honor and spend $5,000 in shops',
                        detail: 'Max out Honor (+8 or -8) and spend $5,000 across gunsmiths, stables, tailors, and general stores.',
                        trophies: ['rdr2-24', 'rdr2-23'],
                    },
                    {
                        id: 'rdr2-g10',
                        text: 'Rob $250, loot 4 homestead stashes, and survive a $250 bounty for 3 days',
                        detail: 'Hold a $250+ bounty in all four main states simultaneously and sleep/camp for 3 in-game days.',
                        trophies: ['rdr2-21', 'rdr2-19', 'rdr2-26'],
                    },
                    {
                        id: 'rdr2-g11',
                        text: 'Play all 4 mini-games, craft 30 items, and fully upgrade one weapon',
                        detail: 'Play Poker, Blackjack, Dominoes, and Five Finger Fillet; craft 30 unique recipes; buy all components for one gun.',
                        trophies: ['rdr2-18', 'rdr2-31', 'rdr2-32'],
                    },
                    {
                        id: 'rdr2-g12',
                        text: 'Reach max horse bonding and survive 18 grizzly bear attacks',
                        detail: 'Reach Bonding Level 4 with one horse, and break free to kill 18 tackling grizzly bears.',
                        trophies: ['rdr2-34', 'rdr2-33'],
                    },
                    {
                        id: 'rdr2-g13',
                        text: 'Complete 10 Stranger strands and discover Marko Dragic’s fate',
                        detail: 'Finish 10 Stranger questlines, including Marko Dragic’s missions and revisiting his lab afterward.',
                        trophies: ['rdr2-25', 'rdr2-20'],
                    },
                ],
            },
            {
                id: 'rdr2-s4',
                title: 'Story Mode — Compendium, Collectibles & 100% Completion',
                summary:
                    'Complete all 90 Challenges, collectible strands, animal Compendium entries, and remaining requirements for 100% total completion.',
                steps: [
                    {
                        id: 'rdr2-g14',
                        text: 'Complete a collectible strand and place the squirrel statue permanently',
                        detail: 'Finish a full collectible set (Dreamcatchers, Rock Carvings, or Cigarette Cards) and complete all 5 Hunting Requests plus the 6 statue retrievals.',
                        trophies: ['rdr2-27', 'rdr2-30'],
                    },
                    {
                        id: 'rdr2-g15',
                        text: 'Study and skin every required animal species',
                        detail: 'Use binoculars to study and skin every non-Guarma animal species in the Compendium.',
                        trophies: ['rdr2-7', 'rdr2-6'],
                    },
                    {
                        id: 'rdr2-g16',
                        text: 'Attain 100% Total Completion',
                        detail: 'Clear all 90 Challenges, Exotics, Legendary Animals/Fish, gang hideouts, and misc checklist items.',
                        trophies: ['rdr2-1'],
                    },
                ],
            },
            {
                id: 'rdr2-s5',
                title: 'Story Mode — 70 Gold Medals',
                summary:
                    'Replay missions with your upgraded stats, weapons, and tonics to earn 70 Gold Medals.',
                steps: [
                    {
                        id: 'rdr2-g17',
                        text: 'Earn 70 Gold Medals in Story missions',
                        detail: 'Focus on short Chapter 1, Chapter 2, and Epilogue missions with straightforward accuracy or time objectives.',
                        trophies: ['rdr2-2'],
                    },
                ],
            },
            {
                id: 'rdr2-s6',
                title: 'Red Dead Online — Rank 50 & Multiplayer Trophies',
                summary:
                    'Complete all 17 Red Dead Online trophies, focusing on Collector/Trader roles for fast Rank 50 XP.',
                steps: [
                    {
                        id: 'rdr2-g18',
                        text: 'Complete the Online Intro and join a Series',
                        detail: 'Finish the opening tutorial missions and complete one Showdown or Race Series match.',
                        trophies: ['rdr2-35', 'rdr2-36'],
                    },
                    {
                        id: 'rdr2-g19',
                        text: 'Complete Posse and Free Roam competitive trophies',
                        detail: 'Form a Persistent Posse, finish a Posse Free Roam mission, counter a rival Posse’s mission, and earn MVP 3 times in 4+ player rounds.',
                        trophies: ['rdr2-43', 'rdr2-47', 'rdr2-48', 'rdr2-40'],
                    },
                    {
                        id: 'rdr2-g20',
                        text: 'Complete Free Roam missions, Events, and camp upgrades',
                        detail: 'Finish 10 Free Roam Stranger missions, play 5 Free Roam Events, buy 5 camp improvements, and upgrade 3 Ability Cards to Tier 3.',
                        trophies: ['rdr2-37', 'rdr2-38', 'rdr2-49', 'rdr2-51'],
                    },
                    {
                        id: 'rdr2-g21',
                        text: 'Complete crafting, foraging, butcher, stable, and award trophies',
                        detail: 'Craft 20 items and 25 ammo rounds, pick 25 herbs, sell 20 items to the Butcher, own 5 horses simultaneously, and earn 5 gold belt buckles.',
                        trophies: [
                            'rdr2-44',
                            'rdr2-50',
                            'rdr2-46',
                            'rdr2-45',
                            'rdr2-41',
                            'rdr2-39',
                        ],
                    },
                    {
                        id: 'rdr2-g22',
                        text: 'Reach Rank 10 and Rank 50 in Red Dead Online',
                        detail: 'Turn in full Collector sets and run Trader deliveries to reach Rank 50 efficiently.',
                        trophies: ['rdr2-42', 'rdr2-3'],
                    },
                ],
            },
            {
                id: 'rdr2-s7',
                title: 'Platinum',
                summary:
                    'Unlocks automatically once every other trophy in Story Mode and Red Dead Online is earned.',
                steps: [
                    {
                        id: 'rdr2-g23',
                        text: 'Earn Legend of the West',
                        trophies: ['rdr2-plat'],
                    },
                ],
            },
        ],
    },
];

export const SEED_GUIDE = {};

export function guideFor(gameId) {
    return GUIDES.find((g) => g.gameId === gameId) ?? GUIDES[0];
}

export function stepDone(step, checked, unlocked) {
    if (checked.has(step.id)) return true;
    return (
        !!step.trophies?.length && step.trophies.every((id) => unlocked.has(id))
    );
}

/** Roadmap progress: steps done, the stage you're on and the next step to do. */
export function guideStats(guide, checked = [], unlocked = []) {
    const c = new Set(checked);
    const u = new Set(unlocked);
    const steps = guide.stages.flatMap((s) => s.steps);
    const done = steps.filter((s) => stepDone(s, c, u)).length;
    const next = steps.find((s) => !stepDone(s, c, u)) ?? null;
    const currentStage = next
        ? (guide.stages.find((s) => s.steps.includes(next)) ?? null)
        : null;
    const missablesLeft = steps.filter(
        (s) => s.missable && !stepDone(s, c, u),
    ).length;
    return {
        done,
        total: steps.length,
        percent: Math.round((done / steps.length) * 100),
        next,
        currentStage,
        missablesLeft,
    };
}

export function toggleStep(guide, gameId, stepId) {
    const current = new Set(guide[gameId] ?? []);
    if (current.has(stepId)) current.delete(stepId);
    else current.add(stepId);
    return { ...guide, [gameId]: [...current] };
}
