// leagueManager.js

import { getRandomInt } from './biometrics.js';
import { calculatePlayerRatings } from './playerGenerator.js';

function clamp(val, min = 20, max = 99) {
    return Math.max(min, Math.min(max, val));
}

// ============================================================================
// 1. INJURY & DURABILITY ENGINE
// ============================================================================

export function getRequiredRestDays(injuryDurationDays) {
    return injuryDurationDays > 90 ? 7 : 1;
}

export function processGameInjuries(player, isRushedBack = false) {
    if (isRushedBack) {
        player.durability = Math.max(1, player.durability - 1);
        recalculatePlayerRatings(player);
    }

    const incidentOccurred = getRandomInt(1, 100) <= 4;
    
    if (incidentOccurred) {
        const injuryRoll = getRandomInt(50, 100);

        if (player.durability < injuryRoll) {
            const daysOut = getRandomInt(5, 120);
            player.isInjured = true;
            player.injuryDaysRemaining = daysOut;
            player.lastInjuryDurationDays = daysOut;
            player.daysRestedSinceCleared = 0;

            // Severe injuries take a toll on raw athleticism
            if (daysOut > 90) {
                player.physique = clamp(player.physique - getRandomInt(1, 2));
                recalculatePlayerRatings(player);
            }

            return {
                injured: true,
                player: player.fullName,
                daysOut: daysOut,
                requiredRestDays: getRequiredRestDays(daysOut)
            };
        }
    }

    return { injured: false };
}

// ============================================================================
// 2. PROGRESSION ENGINE (RANDOM POINT-POOL DISTRIBUTION)
// ============================================================================

/**
 * Distributes a pool of points (e.g., 5-10) randomly among category attributes
 */
function distributeAttributePoints(player, pointPool) {
    const offAttributes = ['insideScoring', 'outsideScoring', 'freeThrow', 'passing', 'physique'];
    const defAttributes = ['steals', 'blocks', 'rebound', 'physique'];
    const allAttributes = ['insideScoring', 'outsideScoring', 'freeThrow', 'passing', 'physique', 'steals', 'blocks', 'rebound'];

    for (let i = 0; i < pointPool; i++) {
        let chosenStat;

        if (player.playstyle === 'Offensive') {
            chosenStat = offAttributes[getRandomInt(0, offAttributes.length - 1)];
        } else if (player.playstyle === 'Defensive') {
            chosenStat = defAttributes[getRandomInt(0, defAttributes.length - 1)];
        } else {
            // Balanced
            chosenStat = allAttributes[getRandomInt(0, allAttributes.length - 1)];
        }

        player[chosenStat] = clamp(player[chosenStat] + 1);
    }

    recalculatePlayerRatings(player);

    // Hard ceiling: never surpass peak potential
    if (player.overall > player.peakPotential) {
        player.overall = player.peakPotential;
    }
}

/**
 * Checks player development:
 * - Regular Season: Every 20 games + End of Season
 * - Playoffs: Every 5 playoff games (continuous across seasons)
 * 
 * @param {object} player - The player object
 * @param {number} gameNumber - Current regular season game (e.g., 20, 40, 60, 80, 82)
 * @param {boolean} isSeasonEnd - True if checking at the end of regular season
 * @param {boolean} isPlayoffs - True if currently simulating a playoff game
 */
export function checkPlayerProgression(player, gameNumber = 20, isSeasonEnd = false, isPlayoffs = false) {
    if (player.seasonOvrGained === undefined) player.seasonOvrGained = 0;
    if (player.playoffGamesSinceLastCheck === undefined) player.playoffGamesSinceLastCheck = 0;
    if (player.overall >= player.peakPotential) return;

    // ----------------------------------------------------
    // 1. PLAYOFF 5-GAME CONTINUOUS TRIGGER
    // ----------------------------------------------------
    if (isPlayoffs) {
        player.playoffGamesSinceLastCheck += 1;

        // If less than 5 continuous playoff games have been played, do not roll yet
        if (player.playoffGamesSinceLastCheck < 5) {
            return;
        }

        // 5 games reached: consume 5 games and proceed to progression roll
        player.playoffGamesSinceLastCheck -= 5;
    } 
    // ----------------------------------------------------
    // 2. REGULAR SEASON TRIGGER (Every 20 games or Season End)
    // ----------------------------------------------------
    else if (!isSeasonEnd && gameNumber % 20 !== 0) {
        return;
    }

    // ----------------------------------------------------
    // BRACKET A: YOUNG PLAYERS (Age < 27) - Max +7 OVR / Season
    // ----------------------------------------------------
    if (player.age < 27) {
        if (player.seasonOvrGained >= 7) return;

        let rollChance = 0;
        if (player.age <= 20)      rollChance = getRandomInt(70, 75);
        else if (player.age <= 24) rollChance = getRandomInt(50, 70);
        else                       rollChance = getRandomInt(30, 50);

        if (getRandomInt(1, 100) <= rollChance) {
            const startOvr = player.overall;
            // Distribute 6-10 points across category stats
            distributeAttributePoints(player, getRandomInt(6, 10));
            const ovrGained = Math.max(0, player.overall - startOvr);

            player.seasonOvrGained += ovrGained;
        }
    }

    // ----------------------------------------------------
    // BRACKET B: THE PRIME (27 <= Age <= 33) - Max +2 OVR / Season
    // Evaluated during playoffs, game 60+, or end of season
    // ----------------------------------------------------
    else if (player.age >= 27 && player.age <= 33) {
        if (!isPlayoffs && gameNumber < 60 && !isSeasonEnd) return;
        if (player.seasonOvrGained >= 2) return;

        if (getRandomInt(1, 100) <= getRandomInt(20, 30)) {
            const startOvr = player.overall;
            // Distribute small 3-5 point refinement pool
            distributeAttributePoints(player, getRandomInt(3, 5));
            const ovrGained = Math.max(0, player.overall - startOvr);

            player.seasonOvrGained += ovrGained;
        }
    }
}

// ============================================================================
// 3. VETERAN DECLINE & RETIREMENT ENGINE (Age >= 34)
// ============================================================================

/**
 * Checks if a player decides to retire:
 * - Age 45+: Mandatory retirement regardless of overall rating.
 * - Overall > 85: Will NEVER retire before age 45 (superstar longevity).
 * - Age 36–44 with Overall <= 85: Gradual yearly retirement dice roll.
 * 
 * @param {object} player - The player object
 * @returns {boolean} True if the player retired
 */
export function checkRetirement(player) {
    // 1. Mandatory hard cap: Anyone age 45 or older retires automatically (even if 99 OVR)
    if (player.age >= 45) {
        player.isRetired = true;
        return true;
    }

    // 2. Superstar Immunity: If still performing at an elite level (> 85 OVR), refuse to retire
    if (player.overall > 85) {
        return false;
    }

    // 3. Normal retirement dice roll for players aged 36 to 44
    if (player.age >= 36) {
        // Formula: 
        // Age 36 -> threshold 90 (10% chance)
        // Age 37 -> threshold 80 (20% chance)
        // ...
        // Age 44 -> threshold 10 (90% chance)
        const threshold = 100 - ((player.age - 35) * 10);
        const roll = getRandomInt(1, 100);

        if (roll > threshold) {
            player.isRetired = true;
            return true;
        }
    }

    return false;
}

function applyVeteranRegression(player) {
    if (player.age <= 33) return;

    let dropsOvr = 0;

    if (player.overall >= 80) {
        // 30% stay same, 70% regress (-1 to -5 OVR drop)
        if (getRandomInt(1, 100) <= 70) dropsOvr = getRandomInt(1, 5);
    } else {
        // 50% stay same, 50% regress (-1 to -3 OVR drop)
        if (getRandomInt(1, 100) <= 50) dropsOvr = getRandomInt(1, 3);
    }

    if (dropsOvr > 0) {
        const totalPointsToDeduct = dropsOvr * 3;
        const physicals = ['physique', 'steals', 'blocks', 'rebound'];
        const skills = ['outsideScoring', 'passing', 'freeThrow', 'insideScoring'];

        for (let i = 0; i < totalPointsToDeduct; i++) {
            const isPhysical = getRandomInt(1, 100) <= 80;
            const targetPool = isPhysical ? physicals : skills;
            const attr = targetPool[getRandomInt(0, targetPool.length - 1)];
            player[attr] = clamp(player[attr] - 1);
        }

        recalculatePlayerRatings(player);
    }
}

export function recalculatePlayerRatings(player) {
    const ratings = calculatePlayerRatings(player, player.primaryPosition, player.playstyle);
    player.offensiveRating = ratings.offensiveRating;
    player.defensiveRating = ratings.defensiveRating;
    player.overall         = ratings.overall;
}

// ============================================================================
// 4. SEASON SIMULATION LOOP
// ============================================================================

export function simulateGameForRoster(roster, currentGameNumber) {
    roster.forEach(player => {
        if (player.isRetired) return;

        // Advance injury days
        if (player.isInjured) {
            player.injuryDaysRemaining -= 1;
            if (player.injuryDaysRemaining <= 0) {
                player.isInjured = false;
                player.injuryDaysRemaining = 0;
            }
            return;
        }

        if (player.lastInjuryDurationDays > 0) {
            player.daysRestedSinceCleared = (player.daysRestedSinceCleared || 0) + 1;
        }

        // 30-Game check
        if (currentGameNumber % 30 === 0 || currentGameNumber === 82) {
            checkPlayerProgression(player, currentGameNumber, currentGameNumber === 82);
        }
    });
}

/**
 * Runs end-of-season operations and returns a list of newly retired players
 */
export function endSeason(roster) {
    let newlyRetired = [];

    roster.forEach(player => {
        if (player.isRetired) return;

        // 1. Veteran regression
        if (player.age > 33) {
            applyVeteranRegression(player);
        }

        // 2. Age the player
        player.age += 1;

        // 3. Retirement check
        const retired = checkRetirement(player);
        if (retired) {
            newlyRetired.push(player);
        }

        // 4. Reset season trackers
        player.seasonOvrGained = 0;
        player.lastInjuryDurationDays = 0;
        player.daysRestedSinceCleared = 0;
    });

    return {
        activePlayers: roster.filter(p => !p.isRetired),
        retiredPlayers: newlyRetired
    };
}