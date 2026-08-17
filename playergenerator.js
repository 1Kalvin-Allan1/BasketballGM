// playerGenerator.js

import { getRandomInt, generateBiometrics } from './biometrics.js';

export const FIRST_NAMES = [
    "LeBrawn", "Stephon", "Kevan", "Gianis", "Luko", "Nicola", "Joell", 
    "Jaysen", "Kawahe", "Damien", "Rossell", "Jaymes", "Antwan", "Kyree", 
    "Donoven", "Devan", "Zyon", "Jah", "Trey", "Jimmi", "Bamm", "DaMar", 
    "Shay", "Koby", "Mychal", "Majic", "Larri", "Shakil", "Tym", "Dyrk", 
    "Dwain", "Karmelo", "Cris", "Pall", "Klayton", "Draymen", "Jordon", 
    "Skottie", "Dennys", "Hakeam", "Patrik", "Vins", "Traci", "Alen", 
    "Mahnu", "Toni", "Rajan", "Pao", "DeMarko", "Bradli", "Tyreese", 
    "Jaylin", "Kade", "Antony", "D-Wade", "Shaq", "Derk", "Zack", 
    "Julias", "Benn", "Chett", "Viktor", "Rudi", "Kahl", "Lamelo"
];

export const LAST_NAMES = [
    "James", "Curry", "Durant", "Antetokounmpo", "Doncic", "Jokic", "Embiid", 
    "Tatum", "Leonard", "Lillard", "Westbrook", "Harden", "Davis", "Irving", 
    "Mitchell", "Booker", "Williamson", "Morant", "Young", "Butler", "Adebayo", 
    "DeRozan", "Alexander", "Bryant", "Jordan", "Johnson", "Bird", "O'Neal", 
    "Duncan", "Nowitzki", "Wade", "Anthony", "Paul", "Bosh", "Pippen", 
    "Rodman", "Olajuwon", "Ewing", "Carter", "McGrady", "Iverson", "Garnett", 
    "Ginobili", "Parker", "Gasol", "Cousins", "Beal", "Haliburton", "Brunson", 
    "Maxey", "Edwards", "Banchero", "Holmgren", "Wembanyama", "Gobert", 
    "Towns", "Thompson", "Green", "LaVine", "Randle", "Simmons", "Ball", 
    "Siakam", "Fox", "Sabonis"
];

export const BASE_POSITIONS = ["PG", "SG", "SF", "PF", "C"];
export const PLAYSTYLES = ["Offensive", "Defensive", "Balanced"];

export const POSITION_WEIGHTS = {
    PG: {
        off: { inside: 20, outside: 20, ft: 10, passing: 30, physique: 20 },
        def: { physique: 30, blocks: 10, steals: 40, rebound: 20 }
    },
    SG: {
        off: { inside: 30, outside: 30, ft: 10, passing: 20, physique: 20 },
        def: { physique: 30, blocks: 10, steals: 40, rebound: 20 }
    },
    SF: {
        off: { inside: 25, outside: 25, ft: 15, passing: 15, physique: 30 },
        def: { physique: 30, blocks: 25, steals: 25, rebound: 20 }
    },
    PF: {
        off: { inside: 30, outside: 20, ft: 10, passing: 10, physique: 30 },
        def: { physique: 40, blocks: 20, steals: 10, rebound: 30 }
    },
    C: {
        off: { inside: 30, outside: 10, ft: 10, passing: 5, physique: 35 },
        def: { physique: 35, blocks: 20, steals: 5, rebound: 40 }
    }
};

function clamp(val, min = 20, max = 99) {
    return Math.max(min, Math.min(max, val));
}

function getSecondaryPosition(primary) {
    switch (primary) {
        case "PG": return "SG"; 
        case "SG": return getRandomInt(1, 2) === 1 ? "PG" : "SF"; 
        case "SF": return getRandomInt(1, 2) === 1 ? "SG" : "PF"; 
        case "PF": return getRandomInt(1, 2) === 1 ? "SF" : "C";  
        case "C":  return "PF";  
        default:   return "";
    }
}

/**
 * Calculates ratings with the exact 70/29/1 Playstyle splits
 */
export function calculatePlayerRatings(player, targetPosition = player.primaryPosition, playstyle = player.playstyle) {
    const config = POSITION_WEIGHTS[targetPosition] || POSITION_WEIGHTS.SF;
    const { off: offWeights, def: defWeights } = config;

    const offTotalWeight = offWeights.inside + offWeights.outside + offWeights.ft + offWeights.passing + offWeights.physique;
    const offScore = (player.insideScoring * offWeights.inside) + 
                     (player.outsideScoring * offWeights.outside) + 
                     (player.freeThrow * offWeights.ft) + 
                     (player.passing * offWeights.passing) + 
                     (player.physique * offWeights.physique);
    const offensiveRating = Math.round(offScore / offTotalWeight);

    const defTotalWeight = defWeights.physique + defWeights.blocks + defWeights.steals + defWeights.rebound;
    const defScore = (player.physique * defWeights.physique) + 
                     (player.blocks * defWeights.blocks) + 
                     (player.steals * defWeights.steals) + 
                     (player.rebound * defWeights.rebound);
    const defensiveRating = Math.round(defScore / defTotalWeight);

    const durability = player.durability || 75;
    let overall = 0;

    if (playstyle === "Offensive") {
        overall = (offensiveRating * 0.70) + (defensiveRating * 0.29) + (durability * 0.01);
    } else if (playstyle === "Defensive") {
        overall = (offensiveRating * 0.29) + (defensiveRating * 0.70) + (durability * 0.01);
    } else {
        // Balanced
        overall = (offensiveRating * 0.50) + (defensiveRating * 0.49) + (durability * 0.01);
    }

    return {
        offensiveRating,
        defensiveRating,
        overall: Math.round(overall)
    };
}

/**
 * Generates a full random player
 */
export function generatePlayer(tier = 'LOTTERY', forcedAge = null) {
    let player = {};

    // 1. Identity & Age
    player.firstName = FIRST_NAMES[getRandomInt(0, FIRST_NAMES.length - 1)];
    player.lastName = LAST_NAMES[getRandomInt(0, LAST_NAMES.length - 1)];
    player.fullName = `${player.firstName} ${player.lastName}`;
    player.age = forcedAge ? forcedAge : (tier === 'UNDRAFTED' ? getRandomInt(19, 23) : getRandomInt(18, 21));

    // 2. Position & Biometrics
    player.primaryPosition = BASE_POSITIONS[getRandomInt(0, BASE_POSITIONS.length - 1)];
    player.position = player.primaryPosition;

    if (getRandomInt(1, 100) <= 30) {
        player.position = `${player.primaryPosition}/${getSecondaryPosition(player.primaryPosition)}`;
    }

    const bio = generateBiometrics(player.primaryPosition);
    player.heightInches = bio.heightInches;
    player.height = bio.heightFormatted;
    player.weightLbs = bio.weightLbs;
    player.weight = bio.weightFormatted;

    // 3. Playstyle & Durability
    player.playstyle = PLAYSTYLES[getRandomInt(0, PLAYSTYLES.length - 1)];
    player.durability = getRandomInt(65, 95);

    // 4. Draft Tier Setup
    let targetMinOvr, targetMaxOvr, peakPotential;

    switch (tier) {
        case 'TOP_5':
            targetMinOvr = 72; targetMaxOvr = 80;
            peakPotential = getRandomInt(84, 99);
            break;
        case 'LOTTERY': // Picks 6-15
            targetMinOvr = 70; targetMaxOvr = 76;
            peakPotential = getRandomInt(80, 93);
            break;
        case 'LATE_ROUND':
            targetMinOvr = 68; targetMaxOvr = 74;
            // 20% Sleeper chance
            peakPotential = getRandomInt(1, 100) <= 20 ? getRandomInt(90, 99) : getRandomInt(76, 84);
            break;
        case 'UNDRAFTED':
        default:
            targetMinOvr = 65; targetMaxOvr = 72;
            // 10% Sleeper chance
            peakPotential = getRandomInt(1, 100) <= 10 ? getRandomInt(88, 99) : getRandomInt(65, 75);
            break;
    }

    const baseTarget = getRandomInt(targetMinOvr, targetMaxOvr);
    player.peakPotential = Math.max(peakPotential, baseTarget);

    // 5. Unicorn Big System (15% chance for PF/C to be elite 3PT shooters)
    const isBig = player.primaryPosition === "PF" || player.primaryPosition === "C";
    const isUnicorn = isBig && (getRandomInt(1, 100) <= 15);
    player.isUnicorn = isUnicorn;

    const biasOff = player.playstyle === 'Offensive' ? 6 : (player.playstyle === 'Defensive' ? -6 : 0);
    const biasDef = player.playstyle === 'Defensive' ? 6 : (player.playstyle === 'Offensive' ? -6 : 0);

    // Generate Base Attributes
    player.insideScoring = clamp(baseTarget + biasOff + getRandomInt(-6, 6));
    
    // Outside Scoring: Unicorn bigs get guard-like shooting
    if (isUnicorn) {
        player.outsideScoring = clamp(getRandomInt(75, 92) + biasOff);
    } else if (isBig) {
        player.outsideScoring = clamp(baseTarget - 15 + biasOff + getRandomInt(-6, 6));
    } else {
        player.outsideScoring = clamp(baseTarget + biasOff + getRandomInt(-6, 6));
    }

    player.freeThrow = clamp(baseTarget + getRandomInt(-8, 8));
    player.passing   = clamp(baseTarget + (isBig ? -8 : 4) + getRandomInt(-6, 6));
    player.physique  = clamp(baseTarget + (isBig ? 6 : 0) + getRandomInt(-6, 6));
    player.blocks    = clamp(baseTarget + (isBig ? 8 : -8) + biasDef + getRandomInt(-6, 6));
    player.steals    = clamp(baseTarget + (isBig ? -8 : 6) + biasDef + getRandomInt(-6, 6));
    player.rebound   = clamp(baseTarget + (isBig ? 8 : -8) + biasDef + getRandomInt(-6, 6));

    // 6. Calculate Overall
    const ratings = calculatePlayerRatings(player, player.primaryPosition, player.playstyle);
    player.offensiveRating = ratings.offensiveRating;
    player.defensiveRating = ratings.defensiveRating;
    player.overall         = ratings.overall;

    // 7. Tracking Flags
    player.seasonOvrGained = 0;
    player.isInjured = false;
    player.injuryDaysRemaining = 0;
    player.lastInjuryDurationDays = 0;
    player.daysRestedSinceCleared = 0;
    player.isRetired = false;

    return player;
}

// Tambahkan di baris paling bawah playerGenerator.js

/**
 * Membuat 1 roster tim (10 pemain: 5 Starter + 5 Bench)
 * @param {string} teamTier - 'CONTENDER', 'PLAYOFF', atau 'REBUILD'
 */
export function generateTeamRoster(teamTier = 'PLAYOFF') {
    const positions = ["PG", "SG", "SF", "PF", "C"];
    let roster = [];

    // 1. Generate 5 Starter
    positions.forEach(pos => {
        let tier = 'LOTTERY';
        let age = getRandomInt(23, 29);

        if (teamTier === 'CONTENDER') {
            tier = getRandomInt(1, 100) <= 60 ? 'TOP_5' : 'LOTTERY';
            age = getRandomInt(25, 31);
        } else if (teamTier === 'REBUILD') {
            tier = getRandomInt(1, 100) <= 40 ? 'LOTTERY' : 'LATE_ROUND';
            age = getRandomInt(19, 24);
        }

        let player = generatePlayer(tier, age);
        player.primaryPosition = pos;
        player.position = pos;
        roster.push(player);
    });

    // 2. Generate 5 Cadangan (Bench)
    positions.forEach(pos => {
        let tier = teamTier === 'CONTENDER' ? 'LOTTERY' : 'LATE_ROUND';
        let age = getRandomInt(20, 33);
        let benchPlayer = generatePlayer(tier, age);
        benchPlayer.primaryPosition = pos;
        benchPlayer.position = pos;
        roster.push(benchPlayer);
    });

    // Urutkan roster: OVR tertinggi di atas
    roster.sort((a, b) => b.overall - a.overall);

    return roster;
}

/**
 * Menghitung OVR Tim berdasarkan rata-rata rating 8 pemain terbaik
 */
export function calculateTeamOvr(roster) {
    const top8 = roster.slice(0, 8);
    const sum = top8.reduce((acc, p) => acc + p.overall, 0);
    return Math.round(sum / top8.length);
}

/**
 * Men-generate seluruh 30 Tim beserta roster lengkapnya
 */
export function generateFullLeague(teamsTemplate) {
    return teamsTemplate.map((team, index) => {
        // Bagi liga jadi 8 Tim Juara/Contender, 14 Tim Playoff, 8 Tim Rebuild
        let tier = 'PLAYOFF';
        if (index % 4 === 0) tier = 'CONTENDER';
        else if (index % 4 === 3) tier = 'REBUILD';

        const roster = generateTeamRoster(tier);
        const teamOvr = calculateTeamOvr(roster);

        return {
            ...team,
            tier: tier,
            ovr: teamOvr,
            roster: roster
        };
    });
}