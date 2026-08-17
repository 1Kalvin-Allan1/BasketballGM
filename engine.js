// engine.js - Data, Formulas, and Simulation Engine

const FIRST_NAMES = ["LeBrawn", "Stephon", "Kevan", "Gianis", "Luko", "Nicola", "Joell", "Jaysen", "Kawahe", "Damien", "Rossell", "Jaymes", "Antwan", "Kyree", "Donoven", "Devan", "Zyon", "Jah", "Trey", "Jimmi", "Bamm", "DaMar", "Shay", "Koby", "Mychal", "Majic", "Larri", "Shakil", "Tym", "Dyrk", "Dwain", "Karmelo", "Cris", "Pall", "Klayton", "Draymen", "Jordon", "Skottie", "Dennys", "Hakeam", "Patrik", "Vins", "Traci", "Alen", "Mahnu", "Toni", "Rajan", "Pao", "DeMarko", "Bradli", "Tyreese", "Jaylin", "Kade", "Antony", "D-Wade", "Shaq", "Derk", "Zack", "Julias", "Benn", "Chett", "Viktor", "Rudi", "Kahl", "Lamelo"];
const LAST_NAMES = ["James", "Curry", "Durant", "Antetokounmpo", "Doncic", "Jokic", "Embiid", "Tatum", "Leonard", "Lillard", "Westbrook", "Harden", "Davis", "Irving", "Mitchell", "Booker", "Williamson", "Morant", "Young", "Butler", "Adebayo", "DeRozan", "Alexander", "Bryant", "Jordan", "Johnson", "Bird", "O'Neal", "Duncan", "Nowitzki", "Wade", "Anthony", "Paul", "Bosh", "Pippen", "Rodman", "Olajuwon", "Ewing", "Carter", "McGrady", "Iverson", "Garnett", "Ginobili", "Parker", "Gasol", "Cousins", "Beal", "Haliburton", "Brunson", "Maxey", "Edwards", "Banchero", "Holmgren", "Wembanyama", "Gobert", "Towns", "Thompson", "Green", "LaVine", "Randle", "Simmons", "Ball", "Siakam", "Fox", "Sabonis"];

const BASE_TEAMS = [
    { id: 1, name: "Celtics", short: "BOS", conf: "EAST", marketSize: "BIG" }, { id: 2, name: "Bucks", short: "MIL", conf: "EAST", marketSize: "SMALL" },
    { id: 3, name: "Knicks", short: "NYK", conf: "EAST", marketSize: "BIG" }, { id: 4, name: "76ers", short: "PHI", conf: "EAST", marketSize: "BIG" },
    { id: 5, name: "Cavaliers", short: "CLE", conf: "EAST", marketSize: "SMALL" }, { id: 6, name: "Heat", short: "MIA", conf: "EAST", marketSize: "BIG" },
    { id: 7, name: "Pacers", short: "IND", conf: "EAST", marketSize: "SMALL" }, { id: 8, name: "Magic", short: "ORL", conf: "EAST", marketSize: "SMALL" },
    { id: 9, name: "Bulls", short: "CHI", conf: "EAST", marketSize: "BIG" }, { id: 10, name: "Hawks", short: "ATL", conf: "EAST", marketSize: "SMALL" },
    { id: 11, name: "Nets", short: "BKN", conf: "EAST", marketSize: "BIG" }, { id: 12, name: "Raptors", short: "TOR", conf: "EAST", marketSize: "BIG" },
    { id: 13, name: "Hornets", short: "CHA", conf: "EAST", marketSize: "SMALL" }, { id: 14, name: "Wizards", short: "WAS", conf: "EAST", marketSize: "SMALL" },
    { id: 15, name: "Pistons", short: "DET", conf: "EAST", marketSize: "SMALL" }, { id: 16, name: "Nuggets", short: "DEN", conf: "WEST", marketSize: "SMALL" },
    { id: 17, name: "Thunder", short: "OKC", conf: "WEST", marketSize: "SMALL" }, { id: 18, name: "Mavericks", short: "DAL", conf: "WEST", marketSize: "BIG" },
    { id: 19, name: "Timberwolves", short: "MIN", conf: "WEST", marketSize: "SMALL" }, { id: 20, name: "Clippers", short: "LAC", conf: "WEST", marketSize: "BIG" },
    { id: 21, name: "Suns", short: "PHX", conf: "WEST", marketSize: "SMALL" }, { id: 22, name: "Lakers", short: "LAL", conf: "WEST", marketSize: "BIG" },
    { id: 23, name: "Pelicans", short: "NOP", conf: "WEST", marketSize: "SMALL" }, { id: 24, name: "Warriors", short: "GSW", conf: "WEST", marketSize: "BIG" },
    { id: 25, name: "Kings", short: "SAC", conf: "WEST", marketSize: "SMALL" }, { id: 26, name: "Rockets", short: "HOU", conf: "WEST", marketSize: "BIG" },
    { id: 27, name: "Grizzlies", short: "MEM", conf: "WEST", marketSize: "SMALL" }, { id: 28, name: "Jazz", short: "UTA", conf: "WEST", marketSize: "SMALL" },
    { id: 29, name: "Spurs", short: "SAS", conf: "WEST", marketSize: "SMALL" }, { id: 30, name: "Trail Blazers", short: "POR", conf: "WEST", marketSize: "SMALL" }
];

const POSITION_BIOMETRICS = { PG: { minInches: 71, maxInches: 77, minWeight: 175, maxWeight: 215 }, SG: { minInches: 74, maxInches: 80, minWeight: 190, maxWeight: 230 }, SF: { minInches: 78, maxInches: 82, minWeight: 210, maxWeight: 245 }, PF: { minInches: 80, maxInches: 84, minWeight: 225, maxWeight: 260 }, C: { minInches: 82, maxInches: 87, minWeight: 240, maxWeight: 285 } };
const SECONDARY_POSITIONS = { PG: ["SG"], SG: ["PG", "SF"], SF: ["SG", "PF"], PF: ["SF", "C"], C: ["PF"] };
const POSITION_WEIGHTS = {
    PG: { off: { inside: 20, outside: 20, ft: 10, passing: 30, physique: 20 }, def: { physique: 30, blocks: 10, steals: 40, rebound: 20 } },
    SG: { off: { inside: 30, outside: 30, ft: 10, passing: 20, physique: 20 }, def: { physique: 30, blocks: 10, steals: 40, rebound: 20 } },
    SF: { off: { inside: 25, outside: 25, ft: 15, passing: 15, physique: 30 }, def: { physique: 30, blocks: 25, steals: 25, rebound: 20 } },
    PF: { off: { inside: 30, outside: 20, ft: 10, passing: 10, physique: 30 }, def: { physique: 40, blocks: 20, steals: 10, rebound: 30 } },
    C:  { off: { inside: 30, outside: 10, ft: 10, passing: 5, physique: 35 },  def: { physique: 35, blocks: 20, steals: 5, rebound: 40 } }
};

// --- ENGINE HELPERS ---
function getRandomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function getRandomFloat(min, max, decimals = 1) { return parseFloat(((Math.random() * (max - min)) + min).toFixed(decimals)); }
function clamp(v, min = 20, max = 99) { return Math.max(min, Math.min(max, v)); }
function formatHeight(inches) { const feet = Math.floor(inches / 12); const rem = inches % 12; return `${feet}'${rem}"`; }
function getExpTag(exp) {
    if (exp === 'Rookie') return `<span style="font-size:0.6rem; background:rgba(34,197,94,0.15); border:1px solid #22c55e; color:#22c55e; padding:1px 4px; border-radius:4px; margin-left:4px; font-weight:700; vertical-align:middle;">ROOKIE</span>`;
    if (exp === 'Sophomore') return `<span style="font-size:0.6rem; background:rgba(59,130,246,0.15); border:1px solid #3b82f6; color:#3b82f6; padding:1px 4px; border-radius:4px; margin-left:4px; font-weight:700; vertical-align:middle;">SOPH</span>`;
    return '';
}
function generateBiometrics(pos) {
    const cfg = POSITION_BIOMETRICS[pos] || POSITION_BIOMETRICS.SF;
    const heightInches = getRandomInt(cfg.minInches, cfg.maxInches);
    const weightLbs = cfg.minWeight + Math.round(((heightInches - cfg.minInches) / (cfg.maxInches - cfg.minInches || 1)) * (cfg.maxWeight - cfg.minWeight)) + getRandomInt(-6, 6);
    return { heightInches, heightFormatted: formatHeight(heightInches), weightLbs, weightFormatted: `${weightLbs} lbs` };
}
function getStaminaCostForMinutes(minutes) { return minutes <= 32 ? 6 : (minutes <= 40 ? 9 : 12); }

function calculatePlayerRatings(player, pos = player.primaryPosition, playstyle = player.playstyle) {
    const config = POSITION_WEIGHTS[pos] || POSITION_WEIGHTS.SF;
    const { off: offW, def: defW } = config;
    const offScore = (player.insideScoring * offW.inside) + (player.outsideScoring * offW.outside) + (player.freeThrow * offW.ft) + (player.passing * offW.passing) + (player.physique * offW.physique);
    const offensiveRating = Math.round(offScore / (offW.inside + offW.outside + offW.ft + offW.passing + offW.physique));
    const defScore = (player.physique * defW.physique) + (player.blocks * defW.blocks) + (player.steals * defW.steals) + (player.rebound * defW.rebound);
    const defensiveRating = Math.round(defScore / (defW.physique + defW.blocks + defW.steals + defW.rebound));
    let overall = playstyle === "Offensive" ? (offensiveRating * 0.70) + (defensiveRating * 0.29) : (playstyle === "Defensive" ? (offensiveRating * 0.29) + (defensiveRating * 0.70) : (offensiveRating * 0.50) + (defensiveRating * 0.49));
    overall += (player.durability || 75) * 0.01;
    return { offensiveRating, defensiveRating, overall: Math.round(overall) };
}

function generateContract(ovr, age, isRookieScale = false) {
    let baseSalary = 2.0;
    const isStar = ovr >= 83; // Batas penentuan Star Player (OVR 83 ke atas)

    // --- DISTRIBUSI GAJI SESUAI MATRIKS ANDA ---
    if (age < 23 || ovr < 65) {
        // Pemain muda (<23) ATAU pemain ampas (<65 OVR) di semua umur
        baseSalary = getRandomFloat(0.3, 7.0, 2);
    } else if (age >= 23 && age <= 27) {
        // Masa Prima Awal (23-27)
        if (isStar) baseSalary = getRandomFloat(15.0, 30.0, 2);
        else baseSalary = getRandomFloat(1.0, 10.0, 2); // Role Player
    } else if (age >= 28 && age <= 33) {
        // Masa Emas / Peak (28-33)
        if (isStar) baseSalary = getRandomFloat(25.0, 55.0, 2);
        else baseSalary = getRandomFloat(3.0, 12.0, 2); // Role Player
    } else if (age >= 34) {
        // Veteran (34++)
        if (isStar) baseSalary = getRandomFloat(0.3, 25.0, 2); // Star Veteran (Bisa ring chasing bayaran murah)
        else baseSalary = getRandomFloat(1.0, 8.0, 2); // Role Player Veteran
    }

    // --- DURASI KONTRAK LOGIS ---
    let totalYears;
    if (isRookieScale) {
        totalYears = getRandomInt(3, 4);
    } else {
        if (age < 28) totalYears = getRandomInt(2, 4); // Pemain muda cari kontrak panjang
        else if (age <= 33) totalYears = getRandomInt(2, 4); 
        else totalYears = getRandomInt(1, 2); // Pemain 34++ sadar diri tidak minta 4 tahun
    }

    const typeRoll = getRandomInt(1, 3);
    let type = typeRoll === 1 ? "INCREASING" : (typeRoll === 2 ? "DECREASING" : "FLAT");
    let annualSalaries = []; let cur = baseSalary;
    
    for (let yr = 0; yr < totalYears; yr++) {
        annualSalaries.push(parseFloat(cur.toFixed(2)));
        if (type === "INCREASING") cur *= 1.10; else if (type === "DECREASING") cur *= 0.90;
    }
    
    return { isRookieScale, type, totalYears, yearsLeft: totalYears, baseSalary, currentSalary: annualSalaries[0], annualSalaries };
}

let globalPlayerIdCounter = Date.now(); // Mencegah ID kembar di Free Agent
function generatePlayerWithTargetOvr(targetOvr, options = {}) {
    let player = { id: globalPlayerIdCounter++ };
    player.firstName = options.firstName || FIRST_NAMES[getRandomInt(0, FIRST_NAMES.length - 1)];
    player.lastName = options.lastName || LAST_NAMES[getRandomInt(0, LAST_NAMES.length - 1)];
    player.fullName = `${player.firstName} ${player.lastName}`;
    
    player.experience = options.experience || 'Normal';
    
    if (options.age) {
        player.age = options.age;
    } else if (player.experience === 'Rookie') {
        player.age = getRandomInt(19, 21);
    } else if (player.experience === 'Sophomore') {
        player.age = getRandomInt(20, 22);
    } else {
        // Logika Realistis: Batasan Umur vs OVR untuk Season 1
        if (targetOvr > 90) {
            // OVR 91-99: Hanya pemain di masa puncak/Prime
            player.age = getRandomInt(29, 33);
        } else if (targetOvr > 85) {
            // OVR 86-90: Usia emas awal (26-28) atau ujung masa prime (34-36)
            player.age = Math.random() < 0.5 ? getRandomInt(26, 28) : getRandomInt(34, 36);
        } else {
            // OVR <= 85: Role player bisa tersebar merata di semua umur
            const roll = Math.random();
            if (roll < 0.25) player.age = getRandomInt(23, 25);       // Young player
            else if (roll < 0.45) player.age = getRandomInt(26, 28);  // Masuk masa emas
            else if (roll < 0.75) player.age = getRandomInt(29, 33);  // Role player prime
            else if (roll < 0.90) player.age = getRandomInt(34, 36);  // Veteran
            else player.age = getRandomInt(37, 39);                   // Orang tua (Maks OVR 85)
        }
    }

    player.primaryPosition = options.primaryPosition || ["PG", "SG", "SF", "PF", "C"][getRandomInt(0, 4)];
    const secondCandidates = SECONDARY_POSITIONS[player.primaryPosition] || ["SF"];
    player.secondaryPosition = secondCandidates[getRandomInt(0, secondCandidates.length - 1)];
    player.position = player.primaryPosition;

    const bio = generateBiometrics(player.primaryPosition);
    player.height = bio.heightFormatted; player.weight = bio.weightFormatted;

    const styles = ["Offensive", "Defensive", "Balanced"];
    player.playstyle = options.playstyle || styles[getRandomInt(0, styles.length - 1)];
    player.durability = options.durability || getRandomInt(70, 95);
    player.stamina = 100;
    player.peakPotential = options.peakPotential || Math.max(targetOvr, targetOvr >= 90 ? 99 : getRandomInt(targetOvr, Math.min(99, targetOvr + 10)));

    player.injuryDays = 0; player.originalInjuryDays = 0; player.needsExtraRest = false; player.extraRestDays = 0;

    const isBig = player.primaryPosition === "PF" || player.primaryPosition === "C";
    const isUnicorn = isBig && (getRandomInt(1, 100) <= 15);
    const biasOff = player.playstyle === 'Offensive' ? 6 : (player.playstyle === 'Defensive' ? -6 : 0);
    const biasDef = player.playstyle === 'Defensive' ? 6 : (player.playstyle === 'Offensive' ? -6 : 0);

    player.insideScoring  = clamp(targetOvr + biasOff + getRandomInt(-4, 4));
    player.outsideScoring = isUnicorn ? clamp(getRandomInt(78, 92) + biasOff) : (isBig ? clamp(targetOvr - 16 + biasOff + getRandomInt(-4, 4)) : clamp(targetOvr + biasOff + getRandomInt(-4, 4)));
    player.freeThrow      = clamp(targetOvr + getRandomInt(-6, 6));
    player.passing        = clamp(targetOvr + (isBig ? -8 : 4) + getRandomInt(-4, 4));
    player.physique       = clamp(targetOvr + (isBig ? 5 : 0) + getRandomInt(-4, 4));
    player.blocks         = clamp(targetOvr + (isBig ? 8 : -8) + biasDef + getRandomInt(-4, 4));
    player.steals         = clamp(targetOvr + (isBig ? -8 : 6) + biasDef + getRandomInt(-4, 4));
    player.rebound        = clamp(targetOvr + (isBig ? 8 : -8) + biasDef + getRandomInt(-4, 4));

    let ratings = calculatePlayerRatings(player, player.primaryPosition, player.playstyle);
    let attempts = 0;
    while (ratings.overall !== targetOvr && attempts < 15) {
        const diff = targetOvr - ratings.overall;
        player.insideScoring = clamp(player.insideScoring + diff);
        player.outsideScoring = clamp(player.outsideScoring + diff);
        player.physique = clamp(player.physique + diff);
        ratings = calculatePlayerRatings(player, player.primaryPosition, player.playstyle);
        attempts++;
    }

    player.offensiveRating = ratings.offensiveRating; player.defensiveRating = ratings.defensiveRating; player.overall = ratings.overall;
    let history = []; let baseOvr = clamp(player.overall - (player.age - 19) * 2, 68, player.overall);
    for (let a = 19; a <= player.age; a++) { history.push({ age: a, ovr: Math.min(player.overall, Math.round(baseOvr + (a - 19) * 2.2)) }); }
    player.ratingHistory = history;
    
    player.contract = generateContract(player.overall, player.age, options.isRookieScale || (player.age <= 23));
    player.seasonStats = { gp:0, min:0, pts:0, reb:0, ast:0, blk:0, stl:0, fgm:0, fga:0, tpm:0, tpa:0, ftm:0, fta:0, perTotal:0 };
    player.historyStats = [];
    player.regGamesPlayed = 0; player.poGamesPlayed = 0; player.finalsGamesPlayed = 0; player.seasonOvrIncrease = 0;

    return player;
}

function generate82GameSchedule(teams) {
    let schedule = {}; for (let d = 1; d <= 180; d++) { schedule[d] = []; }
    let gameId = 1;
    function generatePhaseSchedule(phaseDays, targetGamesPerTeam) {
        let teamList = [...teams]; let n = teamList.length; let baseRounds = [];
        for (let r = 0; r < n - 1; r++) {
            let roundMatches = [];
            for (let i = 0; i < n / 2; i++) {
                let t1 = teamList[i]; let t2 = teamList[n - 1 - i];
                if (r % 2 === 0) roundMatches.push({ home: t1, away: t2 }); else roundMatches.push({ home: t2, away: t1 });
            }
            baseRounds.push(roundMatches); teamList.splice(1, 0, teamList.pop());
        }
        let selectedRounds = [];
        for (let i = 0; i < targetGamesPerTeam; i++) {
            let roundIndex = i % baseRounds.length; let flip = Math.floor(i / baseRounds.length) % 2 === 1;
            selectedRounds.push(baseRounds[roundIndex].map(m => ({ home: flip ? m.away : m.home, away: flip ? m.home : m.away })));
        }
        let totalDays = phaseDays.length;
        for (let rIdx = 0; rIdx < selectedRounds.length; rIdx++) {
            let dayIndex = Math.floor((rIdx / selectedRounds.length) * totalDays);
            selectedRounds[rIdx].forEach(m => { schedule[phaseDays[dayIndex]].push({ id: gameId++, day: phaseDays[dayIndex], homeTeamId: m.home.id, awayTeamId: m.away.id, isPlayed: false, result: null }); });
        }
    }
    let phase1Days = []; for (let d = 1; d <= 81; d++) phase1Days.push(d); generatePhaseSchedule(phase1Days, 40);
    let phase2Days = []; for (let d = 84; d <= 180; d++) phase2Days.push(d); generatePhaseSchedule(phase2Days, 42);
    return schedule;
}

function generateDraftClass() {
    let draftClass = [];
    
    // Peluang 10% (1 dari 10 draft class) untuk mendapat "Jokic" hidden gem di pick 31-100
    let hasJokicGem = Math.random() <= 0.10; 
    let jokicIndex = hasJokicGem ? getRandomInt(30, 99) : -1;

    // LOOP DIUBAH MENJADI 100
    for (let i = 0; i < 100; i++) {
        let pick = i + 1;
        let targetOvr, targetPot;

        if (pick <= 5) {
            targetOvr = getRandomInt(75, 80);
            let isFlop = Math.random() <= 0.20; 
            targetPot = isFlop ? getRandomInt(78, 84) : getRandomInt(84, 99);
        } else if (pick <= 15) {
            targetOvr = getRandomInt(70, 75);
            let isHiddenGem = Math.random() <= 0.15; 
            targetPot = isHiddenGem ? getRandomInt(90, 99) : getRandomInt(80, 90);
        } else if (pick <= 30) {
            targetOvr = getRandomInt(60, 72);
            targetPot = getRandomInt(targetOvr + 2, 83); 
        } else {
            // Sisa pemain (Pick 31 - 100)
            targetOvr = getRandomInt(55, 65);
            if (i === jokicIndex) {
                targetPot = getRandomInt(88, 99); 
            } else {
                targetPot = Math.min(80, getRandomInt(targetOvr + 2, 80)); 
            }
        }

        targetPot = Math.max(targetPot, targetOvr); 

        draftClass.push(generatePlayerWithTargetOvr(targetOvr, {
            experience: 'Rookie',
            age: getRandomInt(19, 22),
            peakPotential: targetPot,
            isRookieScale: true
        }));
    }

    draftClass.sort((a, b) => b.overall - a.overall);
    return draftClass;
}

function generateFullLeague(teams) {
    const totalTeams = teams.length; 
    const rosterSize = 15; 

    // 1. Membatasi Roswell & Gianis Max di 88 OVR (2 Rookie Spesial)
    const roswellWestbrook = generatePlayerWithTargetOvr(getRandomInt(79, 85), { firstName: "Roswell", lastName: "Westbrook", primaryPosition: "PG", age: 16, playstyle: "Offensive", peakPotential: 99, isRookieScale: true, experience: 'Rookie',durability: getRandomInt(85, 99) });
    const gianisAntetokounmpo = generatePlayerWithTargetOvr(getRandomInt(79, 85), { firstName: "Gianis", lastName: "Antetokounmpo", primaryPosition: "PF", age: 16, playstyle: "Balanced", peakPotential: 99, isRookieScale: true, experience: 'Rookie',durability: getRandomInt(85, 99) });

    let pool90Plus = []; let pool87to89 = []; let pool83to86 = []; let pool80to82 = []; let poolDepth = [];
    
    [roswellWestbrook, gianisAntetokounmpo].forEach(p => {
        if (p.overall >= 90) pool90Plus.push(p); else if (p.overall >= 87) pool87to89.push(p); else if (p.overall >= 83) pool83to86.push(p); else pool80to82.push(p);
    });

    // 2. Masukkan 58 Rookie dari Draft Class pertama ke dalam Liga
    const initialDraftClass = generateDraftClass();
    initialDraftClass.slice(0, 58).forEach(p => {
        if (p.overall >= 83) pool83to86.push(p);
        else if (p.overall >= 80) pool80to82.push(p);
        else poolDepth.push(p);
    });

    // 3. CETAK TEPAT 60 SOPHOMORE SECARA KHUSUS (Maksimal OVR 85)
    for (let i = 0; i < 60; i++) {
        let roll = Math.random();
        let targetOvr;
        // 5% jadi Bintang Muda (81-85), 20% Starter (76-80), 75% Role Player/Cadangan (65-75)
        if (roll < 0.05) targetOvr = getRandomInt(81, 85);
        else if (roll < 0.25) targetOvr = getRandomInt(76, 80);
        else targetOvr = getRandomInt(65, 75);
        
        let p = generatePlayerWithTargetOvr(targetOvr, { experience: 'Sophomore', isRookieScale: true });
        
        // Masukkan ke kolam distribusi yang sesuai
        if (p.overall >= 83) pool83to86.push(p); 
        else if (p.overall >= 80) pool80to82.push(p);
        else poolDepth.push(p);
    }

    // 4. Penuhi sisa slot liga dengan pemain 'Normal' (Veteran/Biasa)
    while (pool90Plus.length < 5) pool90Plus.push(generatePlayerWithTargetOvr(getRandomInt(90, 96), { experience: 'Normal' }));
    while (pool87to89.length < 15) pool87to89.push(generatePlayerWithTargetOvr(getRandomInt(87, 89), { experience: 'Normal' }));
    while (pool83to86.length < 20) pool83to86.push(generatePlayerWithTargetOvr(getRandomInt(83, 86), { experience: 'Normal' }));
    while (pool80to82.length < 30) pool80to82.push(generatePlayerWithTargetOvr(getRandomInt(80, 82), { experience: 'Normal' }));

    const remainingSlots = (totalTeams * rosterSize) - (pool90Plus.length + pool87to89.length + pool83to86.length + pool80to82.length + poolDepth.length);
    for (let i = 0; i < remainingSlots; i++) poolDepth.push(generatePlayerWithTargetOvr(getRandomInt(67, 79), { experience: 'Normal' }));

    // 5. Buat struktur Roster tiap tim
    let teamRosters = Array.from({ length: totalTeams }, () => []);
    let availableTeamIndices = Array.from({ length: totalTeams }, (_, i) => i).sort(() => Math.random() - 0.5);

    pool90Plus.forEach(player => {
        let chosenTeamIdx = (Math.random() < 0.00001 || availableTeamIndices.length === 0) ? getRandomInt(0, totalTeams - 1) : availableTeamIndices.pop();
        teamRosters[chosenTeamIdx].push(player);
    });

    function distributePoolEvenly(pool) {
        pool.sort(() => Math.random() - 0.5);
        pool.forEach(player => {
            const candidateIndices = Array.from({ length: totalTeams }, (_, i) => i).filter(i => teamRosters[i].length < rosterSize);
            candidateIndices.sort((a, b) => {
                const countA = teamRosters[a].filter(p => p.overall >= 80).length;
                const countB = teamRosters[b].filter(p => p.overall >= 80).length;
                return countA - countB || teamRosters[a].length - teamRosters[b].length;
            });
            teamRosters[candidateIndices[0]].push(player);
        });
    }

    distributePoolEvenly(pool87to89); 
    distributePoolEvenly(pool83to86); 
    distributePoolEvenly(pool80to82); 
    distributePoolEvenly(poolDepth);

    // 6. Return data Liga (sudah diinisialisasi struktur lineup, cut, dll)
    let globalPickId = Date.now(); // ID Unik agar Pick tidak bentrok saat di-trade
    return teams.map((team, idx) => {
        const roster = teamRosters[idx]; roster.sort((a, b) => b.overall - a.overall);
        const top8 = roster.slice(0, 8); const teamOvr = Math.round(top8.reduce((acc, p) => acc + p.overall, 0) / top8.length);
        
        return {
            ...team, 
            ovr: teamOvr, 
            wins: 0, 
            losses: 0, 
            baseSalaryCap: team.marketSize === "BIG" ? 150.0 : 115.0, 
            salaryCap: team.marketSize === "BIG" ? 200.0 : 115.0, 
            capBonusPercent: 0, 
            cutsThisSeason: 0,
            roster,
            // REVISI: Menggunakan format Season 1, 2, 3 dan Global ID
            draftPicks: [ 
                { id: globalPickId++, year: 1, round: 1, originalTeam: team.name }, 
                { id: globalPickId++, year: 1, round: 2, originalTeam: team.name }, 
                { id: globalPickId++, year: 2, round: 1, originalTeam: team.name }, 
                { id: globalPickId++, year: 2, round: 2, originalTeam: team.name }, 
                { id: globalPickId++, year: 3, round: 1, originalTeam: team.name }, 
                { id: globalPickId++, year: 3, round: 2, originalTeam: team.name } 
            ],
            lineup: { 
                starters: { PG: null, SG: null, SF: null, PF: null, C: null }, 
                bench: { PG: null, SG: null, SF: null, PF: null, C: null } 
            },
            minutes: { 
                starters: { PG: 32, SG: 32, SF: 32, PF: 32, C: 32 }, 
                bench: { PG: 16, SG: 16, SF: 16, PF: 16, C: 16 } 
            },
            starPower: [roster[0].id, roster[1].id], 
            gameplay: { offense: "Mid to Out", defense: "Deep to Mid" }, 
            gameplan: "Normal", 
            focus: "Balance"
        };
    });
}

function generateInitialFreeAgents() {
    let pool = []; let expTags = [];
    for(let i=0; i<15; i++) expTags.push('Rookie');
    for(let i=0; i<15; i++) expTags.push('Sophomore');
    for(let i=0; i<70; i++) expTags.push('Normal');
    expTags.sort(() => Math.random() - 0.5);
    for (let i = 0; i < 100; i++) pool.push(generatePlayerWithTargetOvr(getRandomInt(60, 77), { experience: expTags.pop() || 'Normal' })); 
    return pool;
}

function autoFixLineup(team) {
    const positions = ["PG", "SG", "SF", "PF", "C"]; let assignedIds = new Set();
    positions.forEach(pos => {
        const sId = team.lineup.starters[pos]; if (sId) { const p = team.roster.find(r => r.id === sId); if (!p || p.injuryDays > 0 || p.stamina < 20) team.lineup.starters[pos] = null; else assignedIds.add(sId); }
        const bId = team.lineup.bench[pos]; if (bId) { const p = team.roster.find(r => r.id === bId); if (!p || p.injuryDays > 0 || p.stamina < 10) team.lineup.bench[pos] = null; else assignedIds.add(bId); }
    });
    positions.forEach(pos => {
        if (!team.lineup.starters[pos]) {
            let candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 20 && p.primaryPosition === pos);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 20 && p.secondaryPosition === pos);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 20);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id)); 
            if (candidate.length > 0) { candidate.sort((a, b) => b.overall - a.overall); team.lineup.starters[pos] = candidate[0].id; assignedIds.add(candidate[0].id); }
        }
    });
    positions.forEach(pos => {
        if (!team.lineup.bench[pos]) {
            let candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 10 && p.primaryPosition === pos);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 10 && p.secondaryPosition === pos);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id) && p.injuryDays === 0 && p.stamina >= 10);
            if (candidate.length === 0) candidate = team.roster.filter(p => !assignedIds.has(p.id)); 
            if (candidate.length > 0) { candidate.sort((a, b) => b.overall - a.overall); team.lineup.bench[pos] = candidate[0].id; assignedIds.add(candidate[0].id); }
        }
    });
}

function simulateSingleMatch(homeTeam, awayTeam, matchDay) {
    autoFixLineup(homeTeam); autoFixLineup(awayTeam);
    function getTeamBoxScoreData(team) {
        const positions = ["PG", "SG", "SF", "PF", "C"]; let list = [];
        positions.forEach(pos => {
            const sId = team.lineup.starters[pos]; const pS = team.roster.find(p => p.id === sId);
            if (pS) list.push({ player: pS, pos, unit: 'starters', min: team.minutes.starters[pos] || 32, team });
            const bId = team.lineup.bench[pos]; const pB = team.roster.find(p => p.id === bId);
            if (pB) list.push({ player: pB, pos, unit: 'bench', min: team.minutes.bench[pos] || 16, team });
        });
        return list.map(item => {
            const p = item.player; const minRatio = item.min / 36;
            const isStar = item.team.starPower.includes(p.id); const isStarter = item.unit === 'starters';
            let usage = 1.0; if (isStar) usage = 1.25; else if (!isStarter) usage = 0.80; 

            const OVR_MOD = (item.team.gameplan === 'Contender') ? 2 : (item.team.gameplan === 'Rebuilding' ? -3 : 0);
            const PERF_MOD = (item.team.gameplan === 'Contender') ? 1.10 : (item.team.gameplan === 'Rebuilding' ? 0.90 : 1.0);

            const SCR = clamp(((p.insideScoring + p.outsideScoring + p.freeThrow) / 3) + OVR_MOD);
            const PASS = clamp(p.passing + OVR_MOD); const REB_ATTR = clamp(p.rebound + OVR_MOD);
            const PHY = clamp(p.physique + OVR_MOD); const STL_ATTR = clamp(p.steals + OVR_MOD); const BLK_ATTR = clamp(p.blocks + OVR_MOD);
            const heightParts = p.height.match(/(\d+)'(\d+)"/); const heightInches = parseInt(heightParts[1]) * 12 + parseInt(heightParts[2]);
            let heightMultiplier = 1 + ((heightInches - 78) * 0.04);
            let basePts = (isStar ? 16 : 14) * Math.pow(SCR / 75, 2) * usage;
            let baseAst = (PASS / 14) + Math.max(0, (PASS - 75) * 0.15); let baseReb = ((REB_ATTR / 18) + (PHY / 25)) * heightMultiplier;;
            let baseStl = Math.max(0.2, (STL_ATTR - 45) / 28); let baseBlk = Math.max(0.1, (BLK_ATTR - 50) / 25) + Math.max(0, (heightInches - 74) * 0.05);

            let offStatus = "NORMAL", defStatus = "NORMAL"; const rollOff = Math.random(), rollDef = Math.random();
            if (p.playstyle === "Offensive") {
                if (rollOff < 0.20) offStatus = "HOT"; else if (rollOff < 0.90) offStatus = "NORMAL"; else offStatus = "COLD";
                if (rollDef < 0.05) defStatus = "HOT"; else if (rollDef < 0.85) defStatus = "NORMAL"; else defStatus = "COLD";
            } else if (p.playstyle === "Defensive") {
                if (rollOff < 0.05) offStatus = "HOT"; else if (rollOff < 0.85) offStatus = "NORMAL"; else offStatus = "COLD";
                if (rollDef < 0.20) defStatus = "HOT"; else if (rollDef < 0.90) defStatus = "NORMAL"; else defStatus = "COLD";
            } else {
                if (rollOff < 0.12) offStatus = "HOT"; else if (rollOff < 0.88) offStatus = "NORMAL"; else offStatus = "COLD";
                if (rollDef < 0.12) defStatus = "HOT"; else if (rollDef < 0.88) defStatus = "NORMAL"; else defStatus = "COLD";
            }

            let multPts = getRandomFloat(0.8, 1.2) * PERF_MOD; let multAst = getRandomFloat(0.8, 1.2) * PERF_MOD;
            let multReb = getRandomFloat(0.8, 1.2) * PERF_MOD; let multStl = getRandomFloat(0.8, 1.2) * PERF_MOD; let multBlk = getRandomFloat(0.8, 1.2) * PERF_MOD;

            if (offStatus === "HOT") { if (p.playstyle === "Balanced") { multPts = 2.0; multAst = 2.0; } else { if (PASS > SCR) { multAst = 2.0; multPts = 1.5; } else { multPts = 2.0; multAst = 1.5; } }
            } else if (offStatus === "COLD") { multPts = 0.4; multAst = 0.4; }

            if (defStatus === "HOT") { if (p.playstyle === "Balanced") { multReb = 2.0; multStl = 2.0; multBlk = 2.0; } else { multReb = 2.0; if (STL_ATTR > BLK_ATTR) { multStl = 2.0; multBlk = 1.0; } else if (BLK_ATTR > STL_ATTR) { multBlk = 2.0; multStl = 1.0; } else { multStl = 2.0; multBlk = 2.0; } }
            } else if (defStatus === "COLD") { multReb = 0.4; multStl = 0.4; multBlk = 0.4; }

            let pts = Math.max(0, Math.round(basePts * minRatio * multPts)); let ast = Math.max(0, Math.round(baseAst * minRatio * multAst));
            let reb = Math.max(0, Math.round(baseReb * minRatio * multReb)); let stl = Math.max(0, Math.round(baseStl * minRatio * multStl)); let blk = Math.max(0, Math.round(baseBlk * minRatio * multBlk));

            let fgaBase = pts / 1.15; let fga = Math.max(1, Math.round(fgaBase + getRandomFloat(-1, 2)));
            let fgPct = clamp(0.40 + ((SCR - 70) * 0.005), 0.35, 0.60); let fgm = Math.max(0, Math.min(fga, Math.round(fga * fgPct)));
            pts = Math.max(pts, fgm * 2); let missedFg = Math.max(0, fga - fgm);

            let tovBase = 1.5 + usage; let tov = Math.max(0, Math.round(tovBase * minRatio * (offStatus === "COLD" ? 1.5 : 1.0)));
            let fou = getRandomInt(1, 4);

            const positiveVal = pts + (reb * 1.2) + (ast * 1.5) + (stl * 2.0) + (blk * 2.0);
            const negativeVal = (missedFg * 1.0) + (tov * 1.5) + (fou * 0.5);
            const rawPer = ((positiveVal - negativeVal) / Math.max(1, item.min)) * 36;
            const per = parseFloat(Math.max(2.0, Math.min(45.0, rawPer * 0.75)).toFixed(1));

            if (!p.seasonStats) p.seasonStats = { gp:0, min:0, pts:0, reb:0, ast:0, blk:0, stl:0, fgm:0, fga:0, tpm:0, tpa:0, ftm:0, fta:0, perTotal:0 };
            p.seasonStats.gp += 1; p.seasonStats.min += item.min; p.seasonStats.pts += pts;
            p.seasonStats.reb += reb; p.seasonStats.ast += ast; p.seasonStats.blk += blk;
            p.seasonStats.stl += stl; p.seasonStats.fgm += fgm; p.seasonStats.fga += fga;
            p.seasonStats.perTotal += per;

            let tpPct = clamp(0.30 + ((p.outsideScoring - 70) * 0.005), 0.25, 0.45);
            let tpa = Math.max(0, Math.round(fga * 0.35)); let tpm = Math.round(tpa * tpPct);
            p.seasonStats.tpa += tpa; p.seasonStats.tpm += tpm;

            let ftPct = clamp(0.70 + ((p.freeThrow - 70) * 0.005), 0.40, 0.95);
            let fta = Math.max(0, Math.round(fga * 0.25)); let ftm = Math.round(fta * ftPct);
            p.seasonStats.fta += fta; p.seasonStats.ftm += ftm;

            return { player: p, team: item.team, pos: item.pos, min: parseFloat(item.min.toFixed(1)), fou, pts, reb: parseFloat(reb.toFixed(1)), ast: parseFloat(ast.toFixed(1)), blk: parseFloat(blk.toFixed(1)), stl: parseFloat(stl.toFixed(1)), per };
        });
    }

    const homePlayerStats = getTeamBoxScoreData(homeTeam); const awayPlayerStats = getTeamBoxScoreData(awayTeam);
    let homeScore = homePlayerStats.reduce((sum, s) => sum + s.pts, 0); let awayScore = awayPlayerStats.reduce((sum, s) => sum + s.pts, 0);
    if (homeScore === awayScore) { if (homePlayerStats.length > 0) { homePlayerStats[0].pts += 1; homeScore += 1; } }

    function splitIntoQuarters(totalPts) {
        let q1 = Math.round(totalPts * 0.25 + getRandomInt(-4, 4)); let q2 = Math.round(totalPts * 0.25 + getRandomInt(-4, 4));
        let q3 = Math.round(totalPts * 0.25 + getRandomInt(-4, 4)); let q4 = totalPts - (q1 + q2 + q3);
        return [q1, q2, q3, q4];
    }
    const homeQuarters = splitIntoQuarters(homeScore); const awayQuarters = splitIntoQuarters(awayScore);
    const winner = homeScore > awayScore ? homeTeam : awayTeam; const loser = homeScore > awayScore ? awayTeam : homeTeam;
    if (matchDay <= 180) { winner.wins++; loser.losses++; }

    const allPlayerStats = [...homePlayerStats, ...awayPlayerStats]; const winningStats = [...(homeScore > awayScore ? homePlayerStats : awayPlayerStats)];
    winningStats.sort((a, b) => b.per - a.per || b.pts - a.pts); const mvp = winningStats[0] || allPlayerStats[0];
    allPlayerStats.sort((a, b) => b.pts - a.pts); const leaderPts = allPlayerStats[0];
    allPlayerStats.sort((a, b) => b.reb - a.reb); const leaderReb = allPlayerStats[0];
    allPlayerStats.sort((a, b) => b.ast - a.ast); const leaderAst = allPlayerStats[0];
    allPlayerStats.sort((a, b) => b.stl - a.stl); const leaderStl = allPlayerStats[0];
    allPlayerStats.sort((a, b) => b.blk - a.blk); const leaderBlk = allPlayerStats[0];

    return { day: matchDay, homeTeam, awayTeam, homeScore, awayScore, homeQuarters, awayQuarters, homePlayerStats, awayPlayerStats, winner, mvp, leaderPts, leaderReb, leaderAst, leaderStl, leaderBlk };
}

function minifyMatchResult(res) {
    const minifyStat = (stat) => {
        if (!stat) return { pos: 'N/A', min: 0, fou: 0, pts: 0, reb: 0, ast: 0, blk: 0, stl: 0, per: 0, player: { fullName: "No Player", id: 0 }, team: { short: "UNK", id: 0 } };
        return { pos: stat.pos, min: stat.min, fou: stat.fou, pts: stat.pts, reb: stat.reb, ast: stat.ast, blk: stat.blk, stl: stat.stl, per: stat.per, player: { fullName: stat.player.fullName, id: stat.player.id }, team: { short: stat.team.short, id: stat.team.id } };
    };
    return { day: res.day, homeScore: res.homeScore, awayScore: res.awayScore, homeQuarters: res.homeQuarters, awayQuarters: res.awayQuarters, homeTeam: { id: res.homeTeam.id, short: res.homeTeam.short, name: res.homeTeam.name }, awayTeam: { id: res.awayTeam.id, short: res.awayTeam.short, name: res.awayTeam.name }, winner: { id: res.winner.id }, homePlayerStats: res.homePlayerStats.map(minifyStat), awayPlayerStats: res.awayPlayerStats.map(minifyStat), mvp: minifyStat(res.mvp), leaderPts: minifyStat(res.leaderPts), leaderReb: minifyStat(res.leaderReb), leaderAst: minifyStat(res.leaderAst), leaderStl: minifyStat(res.leaderStl), leaderBlk: minifyStat(res.leaderBlk) };
}

function setupPlayoffRound(roundNum, activeLeagueData, playoffSeries, playoffBracketData, leagueSchedule) {
    let startDay = 181 + (roundNum - 1) * 15; let newSeries = [];

    if (roundNum === 1) {
        const east = activeLeagueData.filter(t => t.conf === 'EAST').sort((a, b) => (b.wins - a.wins) || (a.losses - b.losses) || (b.ovr - a.ovr)).slice(0, 8);
        const west = activeLeagueData.filter(t => t.conf === 'WEST').sort((a, b) => (b.wins - a.wins) || (a.losses - b.losses) || (b.ovr - a.ovr)).slice(0, 8);
        
        [[0,7], [3,4], [1,6], [2,5]].forEach(pair => { newSeries.push({ homeId: east[pair[0]].id, awayId: east[pair[1]].id, homeWins: 0, awayWins: 0, isFinished: false }); });
        [[0,7], [3,4], [1,6], [2,5]].forEach(pair => { newSeries.push({ homeId: west[pair[0]].id, awayId: west[pair[1]].id, homeWins: 0, awayWins: 0, isFinished: false }); });
    } else {
        let winners = playoffSeries.map(s => s.homeWins === 4 ? s.homeId : s.awayId);
        for (let i = 0; i < winners.length; i += 2) { newSeries.push({ homeId: winners[i], awayId: winners[i+1], homeWins: 0, awayWins: 0, isFinished: false }); }
        
        if (roundNum === 4 && newSeries.length > 0) {
            const t1 = activeLeagueData.find(t => t.id === winners[0]); const t2 = activeLeagueData.find(t => t.id === winners[1]);
            if (t2 && t1 && t2.wins > t1.wins) { newSeries[0].homeId = t2.id; newSeries[0].awayId = t1.id; }
        }
    }
    
    // Ini mengembalikan referensi terbaru
    playoffBracketData[roundNum] = newSeries;

    for (let game = 0; game < 7; game++) {
        let day = startDay + (game * 2); if (!leagueSchedule[day]) leagueSchedule[day] = [];
        
        newSeries.forEach((series, idx) => {
            const isHomeGame = [0, 1, 4, 6].includes(game);
            leagueSchedule[day].push({ id: 10000 + (roundNum * 1000) + (idx * 10) + game, day: day, homeTeamId: isHomeGame ? series.homeId : series.awayId, awayTeamId: isHomeGame ? series.awayId : series.homeId, seriesId: idx, isPlayed: false, isPlayoff: true, result: null });
        });
    }
    
    return newSeries;
}

// ============================================================
// TRADE MACHINE LOGIC & CALCULATOR
// ============================================================

// Helper: Ambil Peringkat Tim (Berdasarkan Win/Loss & OVR)
function getTeamRank(teamName, leagueData) {
    if (!leagueData) return 15; // Pelindung jika data liga gagal dimuat
    let sorted = [...leagueData].sort((a,b) => (b.wins - a.wins) || (a.losses - b.losses) || (b.ovr - a.ovr));
    return sorted.findIndex(t => t.name === teamName) + 1;
}

// Helper: Menghitung Nilai Jual (Trade Value) dari Aset
function calculateTradeValue(item, acquiringTeam, sendingTeam, currentSeason, leagueData) {
    let value = 0;

    // 1. JIKA ASET ADALAH DRAFT PICK
    if (item.type === 'pick') {
        let rank = getTeamRank(item.originalTeam, leagueData);
        
        if (item.round === 1) {
            if (rank >= 26) value = 8500;      // Bottom 5 (Setara OVR 84-90)
            else if (rank >= 17) value = 5000; // Lottery (Setara OVR 79-85)
            else value = 2500;                 // Playoff Team (Setara OVR 74-80)
        } else {
            value = 800; // Ronde 2
        }

        // Pick masa depan nilainya sedikit lebih rendah (karena harus menunggu)
        let seasonDiff = Math.max(0, item.year - currentSeason);
        value = value * Math.pow(0.85, seasonDiff);

        // Tim Rebuilding SANGAT MENGHARGAI Draft Pick (+30%)
        if (acquiringTeam.gameplan === 'Rebuilding') value *= 1.3;
        // Tim Contender KURANG MENGHARGAI Draft Pick (-20%)
        else if (acquiringTeam.gameplan === 'Contender') value *= 0.8;

        return Math.round(value);
    } 
    
    // 2. JIKA ASET ADALAH PEMAIN
    else if (item.type === 'player') {
        let p = item.player;
        
        // Base Value eksponensial (Pemain OVR 90 jauh lebih mahal dari dua pemain OVR 80)
        value = Math.pow(p.overall, 2.5) / 10;
        let potValue = Math.pow(p.peakPotential, 2.5) / 15;
        value += potValue;

        // A. Aturan The Untouchables (Muda & Dewa)
        if (p.age < 24 && p.peakPotential >= 95) {
            value *= 2.5; // Pengali Dewa
        }

        // B. Aturan Veteran Fall-off (Umur 33+)
        if (p.age >= 33) {
            if (p.overall > 85) value *= 0.90; // Penalti kecil untuk Bintang (-10%)
            else value *= 0.40;                // Penalti hancur untuk Ampas (-60%)
        }

        // C. Aturan Kontrak Buruk (Overpaid Beban Roster)
        if (p.overall <= 80 && p.contract && p.contract.currentSalary > 20.0) {
            value -= 3000; // Nilai Minus! Harus disogok pakai Pick
        }

        // D. Contextual AI Motif (Rebuilding vs Contender)
        if (acquiringTeam.gameplan === 'Rebuilding') {
            if (p.age > 30) value *= 0.7; // Rebuilding benci pemain tua
            if (p.age <= 23) value *= 1.2; // Rebuilding suka pemain muda
        } else if (acquiringTeam.gameplan === 'Contender') {
            if (p.overall >= 83) value *= 1.2; // Contender suka Bintang siap pakai
        }

        return Math.round(value);
    }
    return 0;
}