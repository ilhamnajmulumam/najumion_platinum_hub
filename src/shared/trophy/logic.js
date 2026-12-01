import { GAMES, PROFILES, SEED_PROGRESS, TIERS } from './data';

/**
- PSN-style point weights: completion % is weighted by tier, not by count.
- The platinum is a result of the rest, so it carries no points of its own here.
 */
export const TIER_POINTS = { platinum: 300, gold: 90, silver: 30, bronze: 15 };

export function gameStats(game, unlocked = []) {
    const set = new Set(unlocked);
    const counts = Object.fromEntries(
        TIERS.map((tier) => [tier, { earned: 0, total: 0 }]),
    );
    let points = 0;
    let earnedPoints = 0;
    let hoursLeft = 0;
    for (const trophy of game.trophies) {
        const has = set.has(trophy.id);
        const weight =
            trophy.tier === 'platinum' ? 0 : TIER_POINTS[trophy.tier];
        counts[trophy.tier].total += 1;
        points += weight;
        if (has) {
            counts[trophy.tier].earned += 1;
            earnedPoints += weight;
        } else {
            hoursLeft += trophy.hours;
        }
    }
    const earned = game.trophies.filter((t) => set.has(t.id)).length;
    return {
        counts,
        earned,
        total: game.trophies.length,
        percent: Math.round((earnedPoints / points) * 100),
        hoursLeft: Math.round(hoursLeft * 10) / 10,
        platinum: counts.platinum.earned > 0,
    };
}

export function libraryStats(progress) {
    const per = GAMES.map((game) => ({
        game,
        ...gameStats(game, progress[game.id]),
    }));
    const platinums = per.filter((g) => g.platinum).length;
    const average = Math.round(
        per.reduce((sum, g) => sum + g.percent, 0) / per.length,
    );
    const inProgress = per
        .filter((g) => !g.platinum)
        .sort((a, b) => b.percent - a.percent);
    const totals = Object.fromEntries(
        TIERS.map((tier) => [
            tier,
            per.reduce((sum, g) => sum + g.counts[tier].earned, 0),
        ]),
    );
    return { per, platinums, average, next: inProgress[0], totals };
}

/** Toggle one trophy. The platinum follows the rest: earned when all others are, lost when any is. */
export function toggleTrophy(progress, gameId, trophyId) {
    const game = GAMES.find((g) => g.id === gameId);
    if (!game) return progress;
    const plat = game.trophies.find((t) => t.tier === 'platinum');
    if (plat && trophyId === plat.id) return progress;
    const current = new Set(progress[gameId] ?? []);
    if (current.has(trophyId)) current.delete(trophyId);
    else current.add(trophyId);
    if (plat) {
        const rest = game.trophies.filter((t) => t.tier !== 'platinum');
        if (rest.every((t) => current.has(t.id))) current.add(plat.id);
        else current.delete(plat.id);
    }
    return { ...progress, [gameId]: [...current] };
}

/** A local profile's progress. "me" is the live progress; others derive from their depth per game. */
export function profileProgress(profileId, mine = SEED_PROGRESS) {
    const profile = PROFILES.find((p) => p.id === profileId);
    if (!profile || !profile.depth) return mine;
    const result = {};
    for (const game of GAMES) {
        const rest = game.trophies
            .filter((t) => t.tier !== 'platinum')
            .sort((a, b) => b.rarity - a.rarity);
        const n = profile.depth[game.id] ?? 0;
        const ids = rest.slice(0, n).map((t) => t.id);
        if (n >= rest.length) {
            const plat = game.trophies.find((t) => t.tier === 'platinum');
            if (plat) ids.push(plat.id);
        }
        result[game.id] = ids;
    }
    return result;
}

export const TIER_LABEL = {
    platinum: 'Platinum',
    gold: 'Gold',
    silver: 'Silver',
    bronze: 'Bronze',
};
