// ui.js - HoopSim Complete UI Logic (Fixed & Cleaned)

// ============================================================
// 1. STATE VARIABLES
// ============================================================
let currentDraftClass = [];
let activeLeagueData = null; 
let leagueSchedule = null;
let newsFeedItems = [];
let currentSelectedMode = null;
let currentSelectedTeam = null;
let currentDraftPick = null;
let currentSeasonNumber = 1;
let currentSeasonDay = 1;
let playoffSeries = [];
let playoffBracketData = { 1: [], 2: [], 3: [], 4: [] };
let freeAgents = []; 
let inspectedPlayer = null; 
let inspectedSlotContext = null; 
let currentSaveSlot = null;
let currentFaExpFilter = 'ALL';
let currentFaViewMode = 'ratings';
let currentFaSortMode = 'ovr';

// ============================================================
// 2. DOM ELEMENTS CONNECTION
// ============================================================
const welcomeTitle = document.getElementById('welcome-title');
const modalMode = document.getElementById('modal-mode-select');
const btnNewSave = document.getElementById('btn-new-save'); 
const btnCloseModal = document.getElementById('btn-close-modal');
const navTeamBadge = document.getElementById('nav-team-badge');
const navTeamName = document.getElementById('nav-team-name');
const navSeasonYear = document.getElementById('nav-season-year');
const navSeasonDay = document.getElementById('nav-season-day');
const viewTeamSelect = document.getElementById('view-team-select');
const selectedModeBadge = document.getElementById('selected-mode-badge');
const teamSelectTitle = document.getElementById('team-select-title');
const teamSelectDesc = document.getElementById('team-select-desc');
const confFilterContainer = document.getElementById('conference-filter-container');
const filterTabs = document.querySelectorAll('.filter-tab');
const teamGrid = document.getElementById('team-grid');
const selectedTeamName = document.getElementById('selected-team-name');
const btnConfirmTeam = document.getElementById('btn-confirm-team');
const btnBackToModes = document.getElementById('btn-back-to-modes');
const rosterDrawer = document.getElementById('roster-preview-drawer');
const drawerTeamName = document.getElementById('drawer-team-name');
const drawerRosterBody = document.getElementById('drawer-roster-body');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const viewDraftSetup = document.getElementById('view-draft-setup');
const btnBackToTeam = document.getElementById('btn-back-to-team');
const draftMyTeamName = document.getElementById('draft-my-team-name');
const pickSlotsGrid = document.getElementById('pick-slots-grid');
const btnRandomOrder = document.getElementById('btn-random-order');
const btnStartDraftSim = document.getElementById('btn-start-draft-sim');
const previewR1 = document.getElementById('preview-r1');
const previewR2 = document.getElementById('preview-r2');
const previewR3 = document.getElementById('preview-r3');
const previewR4 = document.getElementById('preview-r4');
const viewDashboard = document.getElementById('view-dashboard');
const navMenuItems = document.querySelectorAll('.nav-menu-item');
const tabHome = document.getElementById('tab-content-home');
const tabStandings = document.getElementById('tab-content-standings');
const standingsEastBody = document.getElementById('standings-east-body');
const standingsWestBody = document.getElementById('standings-west-body');
const tabTeam = document.getElementById('tab-content-team');
const tabFinances = document.getElementById('tab-content-finances');
const tabPlayers = document.getElementById('tab-content-players');
const tabCalendar = document.getElementById('tab-content-calendar');
const tabFreeAgent = document.getElementById('tab-content-free-agent');
const tabGeneric = document.getElementById('tab-content-generic');
const homeTeamMarket = document.getElementById('home-team-market');
const homeTeamName = document.getElementById('home-team-name');
const homeTeamMeta = document.getElementById('home-team-meta');
const statRecord = document.getElementById('stat-record');
const statTeamOvr = document.getElementById('stat-team-ovr');
const statTeamPayroll = document.getElementById('stat-team-payroll');
const statSeasonPhase = document.getElementById('stat-season-phase');
const statNextMatch = document.getElementById('stat-next-match');
const newsFeedList = document.getElementById('news-feed-list');
const startersSlotsContainer = document.getElementById('starters-slots-container');
const benchSlotsContainer = document.getElementById('bench-slots-container');
const reservesContainer = document.getElementById('reserves-container');
const reservesCountLabel = document.getElementById('reserves-count-label');
const starPreviewsContainer = document.getElementById('star-previews-container');
const selectOffenseScheme = document.getElementById('select-offense-scheme');
const selectTeamGameplan = document.getElementById('select-team-gameplan');
const selectDefenseScheme = document.getElementById('select-defense-scheme');
const btnRecomTeam = document.getElementById('btn-recom-team');
const btnEmptyTeam = document.getElementById('btn-empty-team');
const finCapDisplay = document.getElementById('fin-cap-display');
const finCapSpaceDisplay = document.getElementById('fin-cap-space-display');
const financeTeamTotalRow = document.getElementById('finance-team-total-row');
const financeRosterBody = document.getElementById('finance-roster-body');
const genericTabTitle = document.getElementById('generic-tab-title');
const genericTabDesc = document.getElementById('generic-tab-desc');
const modalStarPower = document.getElementById('modal-star-power');
const btnOpenStarModal = document.getElementById('btn-open-star-modal');
const btnCloseStarModal = document.getElementById('btn-close-star-modal');
const starPickerList = document.getElementById('star-picker-list');
const btnSaveStars = document.getElementById('btn-save-stars');
const modalDraftPicks = document.getElementById('modal-draft-picks');
const btnOpenDraftPicks = document.getElementById('btn-open-draft-picks');
const btnCloseDraftPicksModal = document.getElementById('btn-close-draft-picks-modal');
const draftPicksList = document.getElementById('draft-picks-list');
const modalSlotPicker = document.getElementById('modal-slot-picker');
const slotPickerTitle = document.getElementById('slot-picker-title');
const btnCloseSlotPicker = document.getElementById('btn-close-slot-picker');
const slotCandidatesList = document.getElementById('slot-candidates-list');
const modalPositionPicker = document.getElementById('modal-position-picker');
const posPickerPlayerName = document.getElementById('pos-picker-player-name');
const btnClosePosPicker = document.getElementById('btn-close-pos-picker');
const positionSelectGrid = document.getElementById('position-select-grid');
const modalMatchBoxscore = document.getElementById('modal-match-boxscore');
const boxscoreModalHeaderTitle = document.getElementById('boxscore-modal-header-title');
const boxscoreQuartersBody = document.getElementById('boxscore-quarters-body');
const boxscoreHomeTitle = document.getElementById('boxscore-home-title');
const boxscoreHomePlayersBody = document.getElementById('boxscore-home-players-body');
const boxscoreAwayTitle = document.getElementById('boxscore-away-title');
const boxscoreAwayPlayersBody = document.getElementById('boxscore-away-players-body');
const btnCloseBoxscore = document.getElementById('btn-close-boxscore');
const modalPlayerDetail = document.getElementById('modal-player-detail');
const modalPTitle = document.getElementById('modal-p-title');
const modalPOvr = document.getElementById('modal-p-ovr');
const modalPPos1 = document.getElementById('modal-p-pos1');
const modalPPos2 = document.getElementById('modal-p-pos2');
const modalPHeight = document.getElementById('modal-p-height');
const modalPWeight = document.getElementById('modal-p-weight');
const modalPDurability = document.getElementById('modal-p-durability');
const modalPStamina = document.getElementById('modal-p-stamina');
const modalPAge = document.getElementById('modal-p-age');
const modalPYears = document.getElementById('modal-p-years');
const modalPSalary = document.getElementById('modal-p-salary');
const modalPStyle = document.getElementById('modal-p-style');
const modalPInjuryBanner = document.getElementById('modal-p-injury-banner');
const modalPInjuryText = document.getElementById('modal-p-injury-text');
const modalPInside = document.getElementById('modal-p-inside');
const modalPOutside = document.getElementById('modal-p-outside');
const modalPFt = document.getElementById('modal-p-ft');
const modalPPass = document.getElementById('modal-p-pass');
const modalPAttRating = document.getElementById('modal-p-att-rating');
const modalPPhysique = document.getElementById('modal-p-physique');
const modalPBlock = document.getElementById('modal-p-block');
const modalPRebound = document.getElementById('modal-p-rebound');
const modalPSteal = document.getElementById('modal-p-steal');
const modalPDefRating = document.getElementById('modal-p-def-rating');
const modalPPotentialBadge = document.getElementById('modal-p-potential-badge');
const evolutionChartContainer = document.getElementById('evolution-chart-container');
const btnPlayerActionRemove = document.getElementById('btn-player-action-remove');
const btnPlayerActionSwap = document.getElementById('btn-player-action-swap');
const btnPlayerActionCancel = document.getElementById('btn-player-action-cancel');
const tabBtnPInfo = document.getElementById('tab-btn-p-info');
const tabBtnPStats = document.getElementById('tab-btn-p-stats');
const pViewInfo = document.getElementById('p-view-info');
const pViewStats = document.getElementById('p-view-stats');
const menuTrade = document.getElementById('menu-trade');
const iconTrade = document.getElementById('icon-trade');
const labelTrade = document.getElementById('label-trade');
const menuRenewal = document.getElementById('menu-renewal');
const mainFabContainer = document.getElementById('main-fab-container');
const fabPlayBtn = document.getElementById('fab-play-btn');
const fabSimMenu = document.getElementById('fab-sim-menu');
const playerListViewSelect = document.getElementById('player-list-view-select');
const playerListSortSelect = document.getElementById('player-list-sort-select');
const playerListThead = document.getElementById('player-list-thead');
const playerListTbody = document.getElementById('player-list-tbody');
const playerListExpFilter = document.getElementById('player-list-exp-filter');

// ============================================================
// 3. UI HELPERS & MISSING NAVIGATION FUNCTIONS
// ============================================================
function switchScreen(screenId) {
    document.querySelectorAll('.view-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const activeScreen = document.getElementById(screenId);
    if (activeScreen) {
        activeScreen.classList.add('active');
    }
}

// --- MESIN AI FREE AGENCY ---
function aiFreeAgencyTurn(maxSignings = 2) {
    if (!freeAgents || freeAgents.length === 0) return;
    
    // Acak urutan tim agar adil siapa yang menawar duluan
    let aiTeams = activeLeagueData.filter(t => t.id !== currentSelectedTeam.id);
    aiTeams.sort(() => Math.random() - 0.5); 
    
    let signedCount = 0;
    
    for (let team of aiTeams) {
        if (signedCount >= maxSignings) break; // Batasi jumlah pemain yang diambil per giliran
        
        if (team.roster.length >= 15) continue; // Tim AI hanya mau merekrut jika rosternya < 15
        
        let payroll = calculateTeamTotalPayroll(team);
        let capSpace = team.salaryCap - payroll;
        
        // AI mencari FA terbaik (OVR tertinggi) yang harganya masuk di dalam sisa Cap Space mereka
        freeAgents.sort((a,b) => b.overall - a.overall);
        let targetIdx = freeAgents.findIndex(p => {
            let askSal = p.contract ? p.contract.currentSalary : 5.0;
            return capSpace >= askSal && p.overall >= 65; // Hanya ambil pemain OVR lumayan
        });
        
        if (targetIdx > -1) {
            let p = freeAgents[targetIdx];
            freeAgents.splice(targetIdx, 1); // Cabut pemain dari pasar
            
            // Buat Kontrak untuk AI
            let yrs = p.age >= 34 ? 1 : Math.floor(Math.random() * 3) + 2;
            let sal = p.contract ? p.contract.currentSalary : 5.0;
            let annuals = [];
            for(let i=0; i<yrs; i++) annuals.push(parseFloat(sal.toFixed(2)));
            
            p.contract = { isRookieScale: false, type: "FLAT", totalYears: yrs, yearsLeft: yrs, baseSalary: sal, currentSalary: sal, annualSalaries: annuals };
            
            // Masukkan ke tim AI
            team.roster.push(p);
            team.roster.sort((a,b) => b.overall - a.overall);
            team.ovr = Math.round(team.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);
            
            // Kirim berita ke News Feed
            newsFeedItems.push({ 
                type: 'allstar', day: currentSeasonDay, 
                title: 'Free Agent Signed', 
                description: `<strong>${p.fullName}</strong> (${p.overall} OVR) has signed a ${yrs}-year, $${(sal * yrs).toFixed(1)}M contract with the ${team.name}.` 
            });
            
            signedCount++;
        }
    }
}

// 1. MEMBUKA KUNCI TRADE LEBIH AWAL (Diperbolehkan saat Offseason Day 241 - 255)
function updateSidebarDynamicState() {
    if (menuTrade) {
        // Trade hanya dikunci Day 84 sampai 240. Saat Day 241 (Renewal/Draft) sudah bisa Trade!
        if (currentSeasonDay >= 84 && currentSeasonDay < 241) {
            menuTrade.classList.add('locked');
            if(iconTrade) iconTrade.textContent = '🔒';
        } else {
            menuTrade.classList.remove('locked');
            if(iconTrade) iconTrade.textContent = '🔄';
        }
    }
    
    if (menuRenewal) {
        if (currentSeasonDay >= 241 && currentSeasonDay < 244 && currentSelectedTeam?.expiringContracts?.length > 0) menuRenewal.style.display = 'flex';
        else menuRenewal.style.display = 'none';
    }

    const menuFa = document.querySelector('.nav-menu-item[data-tab="free-agent"]');
    if (menuFa) {
        const isFaOpen = (currentSeasonDay >= 1 && currentSeasonDay <= 81) || (currentSeasonDay >= 244 && currentSeasonDay <= 255);
        if (!isFaOpen) { menuFa.style.opacity = '0.4'; menuFa.title = "Free Agency is closed"; } 
        else { menuFa.style.opacity = '1'; menuFa.title = ""; }
    }
}

function getEffectiveOvr(ovr, team) {
    if (!team) return ovr;
    let modifier = 0;
    if (team.gameplan === 'Contender') modifier = 2;
    else if (team.gameplan === 'Rebuilding') modifier = -3;
    return Math.max(40, Math.min(99, ovr + modifier));
}

function applyPlayoffCapBonus(team, stage) {
    if (!team) return;
    if (stage === 'PLAYOFFS') team.salaryCap += 2.0;
    else if (stage === 'CONF_SEMIS') team.salaryCap += 3.0;
    else if (stage === 'CONF_FINALS') team.salaryCap += 5.0;
    else if (stage === 'CHAMPION') team.salaryCap += 10.0;
}

function recommendLineup(team) {
    if (typeof autoFixLineup === 'function') {
        autoFixLineup(team);
    } else {
        const positions = ["PG", "SG", "SF", "PF", "C"];
        let assigned = new Set();
        ['starters', 'bench'].forEach(unit => {
            positions.forEach(pos => {
                let available = team.roster.filter(p => !assigned.has(p.id) && p.primaryPosition === pos);
                if (available.length === 0) available = team.roster.filter(p => !assigned.has(p.id) && p.secondaryPosition === pos);
                if (available.length === 0) available = team.roster.filter(p => !assigned.has(p.id));
                if (available.length > 0) {
                    available.sort((a,b) => b.overall - a.overall);
                    team.lineup[unit][pos] = available[0].id;
                    assigned.add(available[0].id);
                }
            });
        });
    }
    if (currentSelectedTeam && team.id === currentSelectedTeam.id) renderTeamTab();
}

function signFreeAgent(playerId) {
    if (!currentSelectedTeam) return;
    if (currentSelectedTeam.roster.length >= 18) {
        alert("Your roster is full! (Max 18 players)");
        return;
    }
    const pIndex = freeAgents.findIndex(p => p.id === playerId);
    if (pIndex > -1) {
        const p = freeAgents[pIndex];
        const payroll = calculateTeamTotalPayroll(currentSelectedTeam);
        if (currentSelectedTeam.salaryCap - payroll < p.contract.currentSalary) {
            alert("Not enough cap space to sign this player!");
            return;
        }
        freeAgents.splice(pIndex, 1);
        currentSelectedTeam.roster.push(p);
        currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
        currentSelectedTeam.ovr = Math.round(currentSelectedTeam.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);
        renderFreeAgentsTab();
        saveGame();
    }
}

function calculateTeamTotalPayroll(team) { 
    return parseFloat(team.roster.reduce((sum, p) => sum + (p.contract?.currentSalary || 0), 0).toFixed(2)); 
}

// Tombol Rekomendasi Lineup
if (btnRecomTeam) {
    btnRecomTeam.addEventListener('click', () => {
        if (currentSelectedTeam) {
            recommendLineup(currentSelectedTeam);
            saveGame();
            alert("Lineup successfully auto-arranged!");
        }
    });
}

// Tombol Kosongkan Lineup
if (btnEmptyTeam) {
    btnEmptyTeam.addEventListener('click', () => {
        if (!currentSelectedTeam) return;
        if(confirm("Are you sure you want to empty your entire lineup?")) {
            currentSelectedTeam.lineup.starters = { PG: null, SG: null, SF: null, PF: null, C: null };
            currentSelectedTeam.lineup.bench = { PG: null, SG: null, SF: null, PF: null, C: null };
            renderTeamTab();
        }
    });
}


// ============================================================
// 4. SAVE & LOAD LOGIC
// ============================================================
function renderSaveSlots() {
    const container = document.getElementById('save-slots-container');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 1; i <= 3; i++) {
        const raw = localStorage.getItem('hoopsim_save_slot_' + i);
        const slotCard = document.createElement('div');
        slotCard.style.padding = '16px'; slotCard.style.display = 'flex'; slotCard.style.justifyContent = 'space-between'; slotCard.style.alignItems = 'center';
        slotCard.style.background = 'rgba(255,255,255,0.05)'; slotCard.style.borderRadius = '8px'; slotCard.style.border = '1px solid rgba(255,255,255,0.1)';

        if (raw) {
            try {
                const data = JSON.parse(raw); const teamInfo = data.activeLeagueData.find(t => String(t.id) === String(data.currentSelectedTeamId));
                slotCard.innerHTML = `<div style="flex-grow: 1; text-align: left;"><span class="mode-badge tag-blue" style="margin-bottom: 6px;">Slot ${i}</span><h4 style="margin: 0; font-size: 1.1rem; color: #fff;">${teamInfo ? teamInfo.name : 'Unknown'}</h4><p style="margin: 4px 0 0 0; font-size: 0.8rem; color: var(--text-secondary);">Season ${data.currentSeasonNumber} • Day ${data.currentSeasonDay} • <strong>${(data.currentSelectedMode || 'Manager').toUpperCase()} MODE</strong></p></div><div style="display: flex; gap: 8px; flex-direction: column; min-width: 110px;"><button class="btn-success btn-block-sm btn-load-save" data-slot="${i}">▶ Load Game</button><button class="btn-secondary btn-block-sm btn-danger-text btn-delete-save" data-slot="${i}">🗑️ Delete</button></div>`;
            } catch(e) {
                slotCard.innerHTML = `<div style="flex-grow: 1; text-align: left;"><span class="mode-badge tag-purple">Slot ${i}</span><h4 style="margin-top:6px;">Corrupted Data</h4></div><div style="min-width: 110px;"><button class="btn-secondary btn-block-sm btn-danger-text btn-delete-save" data-slot="${i}">🗑️ Delete</button></div>`;
            }
        } else {
            slotCard.innerHTML = `<div style="flex-grow: 1; opacity: 0.5; text-align: left;"><span class="mode-badge" style="background: rgba(255,255,255,0.1); color: #fff;">Slot ${i}</span><h4 style="margin: 6px 0 0 0; color: #aaa;">Empty Slot</h4></div><div style="min-width: 110px;"><button class="btn-primary btn-block-sm btn-new-save-slot" data-slot="${i}">+ New Game</button></div>`;
        }
        container.appendChild(slotCard);
    }

    document.querySelectorAll('.btn-load-save').forEach(btn => {
        btn.addEventListener('click', (e) => { 
            e.stopPropagation(); 
            const slotId = parseInt(btn.getAttribute('data-slot'));
            if (loadGame(slotId)) launchInGameDashboard(true); 
            else alert("Error loading save file. Data may be corrupted."); 
        });
    });
    document.querySelectorAll('.btn-delete-save').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); const slot = parseInt(btn.getAttribute('data-slot')); if (confirm(`Delete Save Slot ${slot}?`)) { localStorage.removeItem('hoopsim_save_slot_' + slot); renderSaveSlots(); } });
    });
    document.querySelectorAll('.btn-new-save-slot').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); currentSaveSlot = parseInt(btn.getAttribute('data-slot')); openModal(); });
    });
}

function saveGame() {
    if (!activeLeagueData || !currentSelectedTeam || !currentSaveSlot) return;
    if (newsFeedItems.length > 100) newsFeedItems = newsFeedItems.slice(-100);
    try {
        localStorage.setItem('hoopsim_save_slot_' + currentSaveSlot, JSON.stringify({
                activeLeagueData, leagueSchedule, newsFeedItems, currentSelectedMode,
                currentSelectedTeamId: currentSelectedTeam.id, currentSeasonNumber, currentSeasonDay, 
                playoffSeries, playoffBracketData, freeAgents, currentDraftClass
            }));
    } catch(e) { console.error("Storage limit reached", e); alert("Warning: Could not save the game. Browser memory limit is full."); }
}

function loadGame(slot) {
    const raw = localStorage.getItem('hoopsim_save_slot_' + slot);
    if (!raw) return false;
    try {
        const data = JSON.parse(raw);
        activeLeagueData = data.activeLeagueData; leagueSchedule = data.leagueSchedule; newsFeedItems = data.newsFeedItems || [];
        currentSelectedMode = data.currentSelectedMode || 'Manager'; currentSeasonNumber = data.currentSeasonNumber; currentSeasonDay = data.currentSeasonDay;
        playoffSeries = data.playoffSeries || []; playoffBracketData = data.playoffBracketData || { 1: [], 2: [], 3: [], 4: [] };
        
        freeAgents = data.freeAgents || [];
        currentDraftClass = data.currentDraftClass || [];
        if (freeAgents.length === 0 && typeof generateInitialFreeAgents === 'function') { freeAgents = generateInitialFreeAgents(); } 

        currentSelectedTeam = activeLeagueData.find(t => String(t.id) === String(data.currentSelectedTeamId));
        if (!currentSelectedTeam && activeLeagueData.length > 0) currentSelectedTeam = activeLeagueData[0];

        currentSaveSlot = slot; 
        
        if (currentSeasonDay > 180 && currentSeasonDay <= 240) {
            const currentRound = Math.floor((currentSeasonDay - 181) / 15) + 1;
            if (playoffBracketData[currentRound] && playoffBracketData[currentRound].length > 0) playoffSeries = playoffBracketData[currentRound];
            else playoffBracketData[currentRound] = playoffSeries; 
        }
        return true;
    } catch(e) { console.error("Save file corrupted", e); return false; }
}

// ============================================================
// 5. MAIN MENU & INITIALIZATION
// ============================================================
if (btnNewSave) { btnNewSave.addEventListener('click', () => { if (navTeamBadge) navTeamBadge.style.display = 'none'; currentSelectedTeam = null; switchScreen('view-welcome'); renderSaveSlots(); }); }
function openModal() { if (modalMode) modalMode.classList.add('open'); }
function closeModal() { if (modalMode) modalMode.classList.remove('open'); }
if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);

const modeGrid = document.querySelector('.mode-grid');
if (modeGrid) {
    const newModeGrid = modeGrid.cloneNode(true); modeGrid.parentNode.replaceChild(newModeGrid, modeGrid);
    newModeGrid.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('disabled')) return;
            currentSelectedMode = card.getAttribute('data-mode');
            closeModal();
            activeLeagueData = generateFullLeague(BASE_TEAMS); 
            leagueSchedule = generate82GameSchedule(activeLeagueData);
            freeAgents = generateInitialFreeAgents(); 

            newsFeedItems = []; playoffSeries = []; playoffBracketData = { 1: [], 2: [], 3: [], 4: [] };
            initTeamSelectionScreen(currentSelectedMode);
        });
    });
}

if (btnBackToModes) btnBackToModes.addEventListener('click', openModal);

function initTeamSelectionScreen(mode) {
    switchScreen('view-team-select');
    if (selectedModeBadge) selectedModeBadge.textContent = `MODE: ${mode.toUpperCase()}`;
    currentSelectedTeam = null; if (selectedTeamName) selectedTeamName.textContent = "Click any team to inspect roster";
    if (btnConfirmTeam) btnConfirmTeam.setAttribute('disabled', 'true'); closeRosterDrawer();

    if (mode === 'Manager') {
        if (teamSelectTitle) teamSelectTitle.textContent = "Available Job Offers (8 Teams)";
        if (teamSelectDesc) teamSelectDesc.textContent = "Select a franchise to rebuild. Lower OVR teams are offering contracts first.";
        if (confFilterContainer) confFilterContainer.style.display = 'none'; renderManagerOffers();
    } else if (mode === 'Draft') {
        if (teamSelectTitle) teamSelectTitle.textContent = "Select Team For Fantasy Draft";
        if (teamSelectDesc) teamSelectDesc.textContent = "Choose your franchise branding before configuring draft pick order.";
        if (confFilterContainer) confFilterContainer.style.display = 'flex'; renderTeams('ALL', false);
    } else {
        if (teamSelectTitle) teamSelectTitle.textContent = "Select Your Team";
        if (teamSelectDesc) teamSelectDesc.textContent = "Click any team to view its full 15-man roster & player payroll.";
        if (confFilterContainer) confFilterContainer.style.display = 'flex'; renderTeams('ALL', true);
    }
}

function renderTeams(conf, showOvr = true) {
    if (!teamGrid) return; teamGrid.innerHTML = '';
    const list = conf === 'ALL' ? activeLeagueData : activeLeagueData.filter(t => t.conf === conf);
    list.forEach(team => { teamGrid.appendChild(createTeamCard(team, showOvr)); });
}

function renderManagerOffers() {
    if (!teamGrid) return; teamGrid.innerHTML = '';
    const lowTier = activeLeagueData.filter(t => t.ovr <= 76); const midTier = activeLeagueData.filter(t => t.ovr >= 77 && t.ovr <= 81); const highTier = activeLeagueData.filter(t => t.ovr >= 82);
    let selectedOffers = []; const usedIds = new Set();
    while (selectedOffers.length < 8) {
        const roll = Math.floor(Math.random() * 100) + 1; let pool = lowTier.length > 0 ? lowTier : activeLeagueData;
        if (roll <= 5 && highTier.length > 0) pool = highTier; else if (roll <= 30 && midTier.length > 0) pool = midTier;
        const candidate = pool[Math.floor(Math.random() * pool.length)];
        if (!usedIds.has(candidate.id)) { usedIds.add(candidate.id); selectedOffers.push(candidate); }
    }
    selectedOffers.sort((a, b) => a.ovr - b.ovr).forEach(team => { teamGrid.appendChild(createTeamCard(team, true)); });
}

function createTeamCard(team, showOvr) {
    const card = document.createElement('div'); card.className = `team-card ${currentSelectedTeam?.id === team.id ? 'selected' : ''}`;
    card.innerHTML = `<h4>${team.name}</h4><div class="team-meta"><span>${team.conf === 'EAST' ? 'Eastern Conf' : 'Western Conf'} • <strong style="color:var(--accent-orange);">${team.marketSize}</strong></span>${showOvr ? `<span class="ovr-pill">OVR: <strong>${team.ovr}</strong> ($${team.salaryCap}M Cap)</span>` : '<span class="ovr-pill" style="color:var(--text-muted)">Empty Roster</span>'}</div>`;
    card.addEventListener('click', () => {
        document.querySelectorAll('.team-card').forEach(c => c.classList.remove('selected')); card.classList.add('selected'); currentSelectedTeam = team;
        if (selectedTeamName) selectedTeamName.textContent = `${team.name} (${team.ovr} OVR - Cap: $${team.salaryCap}M)`;
        if (btnConfirmTeam) btnConfirmTeam.removeAttribute('disabled'); if (currentSelectedMode !== 'Draft') openRosterDrawer(team);
    });
    return card;
}

function openRosterDrawer(team) {
    if (drawerTeamName) drawerTeamName.textContent = `${team.name} — ${team.ovr} OVR (Salary Cap: $${team.salaryCap}M)`;
    if (!drawerRosterBody) return; drawerRosterBody.innerHTML = '';
    team.roster.forEach(player => {
        let ovrClass = 'ovr-low'; if (player.overall >= 88) ovrClass = 'ovr-high'; else if (player.overall >= 80) ovrClass = 'ovr-mid';
        const isStarProspect = Number(player.age) <= 23 && Number(player.overall) >= 80;
        const row = document.createElement('tr');
        row.innerHTML = `<td><span class="pos-tag">${player.position}</span></td><td><strong>${player.fullName}</strong> ${getExpTag(player.experience || 'Normal')} ${isStarProspect ? '<span title="Young Star / High Potential" style="margin-left:4px;">⭐</span>' : ''}</td><td>${player.age} yrs</td><td>${player.height}</td><td>${player.weight}</td><td>${player.playstyle}</td><td><span class="player-ovr-badge ${ovrClass}">${player.overall}</span></td>`;
        drawerRosterBody.appendChild(row);
    });
    if (rosterDrawer) { rosterDrawer.classList.add('open'); rosterDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}

function closeRosterDrawer() { if (rosterDrawer) rosterDrawer.classList.remove('open'); }
if (btnCloseDrawer) btnCloseDrawer.addEventListener('click', closeRosterDrawer);
filterTabs.forEach(tab => { tab.addEventListener('click', () => { filterTabs.forEach(t => t.classList.remove('active')); tab.classList.add('active'); renderTeams(tab.getAttribute('data-conf'), currentSelectedMode !== 'Draft'); }); });

if (btnConfirmTeam) { btnConfirmTeam.addEventListener('click', () => { if (currentSelectedMode === 'Draft') initDraftSetupScreen(); else launchInGameDashboard(false); }); }

function launchInGameDashboard(isLoaded = false) {
    if (!isLoaded) {
        currentSeasonDay = 1;
        newsFeedItems = [{ type: 'newseason', day: 1, title: 'New season', text: `Welcome to Season ${currentSeasonNumber}. Good luck this year!` }];
        saveGame();
    }
    
    if (!currentSelectedTeam && activeLeagueData && activeLeagueData.length > 0) currentSelectedTeam = activeLeagueData[0];
    if (!currentSelectedTeam) { alert("Fatal Error: Team not found."); return; }

    if (navTeamBadge) navTeamBadge.style.display = 'flex'; if (navTeamName) navTeamName.textContent = currentSelectedTeam.name;
    if (navSeasonYear) navSeasonYear.textContent = `S${currentSeasonNumber}`; if (navSeasonDay) navSeasonDay.textContent = `Day ${currentSeasonDay}`;
    if (homeTeamMarket) homeTeamMarket.textContent = `${currentSelectedTeam.marketSize} MARKET`; if (homeTeamName) homeTeamName.textContent = currentSelectedTeam.name;
    if (homeTeamMeta) homeTeamMeta.textContent = `${currentSelectedTeam.conf === 'EAST' ? 'Eastern' : 'Western'} Conference • Base Cap: $${currentSelectedTeam.baseSalaryCap}M`;
    if (statTeamOvr) statTeamOvr.textContent = `${currentSelectedTeam.ovr} OVR`;
    if (statTeamPayroll) statTeamPayroll.textContent = `$${calculateTeamTotalPayroll(currentSelectedTeam)}M`;
    if (statSeasonPhase) statSeasonPhase.textContent = "Regular Season";
    
    if (mainFabContainer) mainFabContainer.style.display = 'flex'; // Munculkan FAB tombol play

    switchScreen('view-dashboard'); setActiveSidebarTab('home'); updateSidebarDynamicState(); renderNewsFeed();
}

// ============================================================
// 6. SIDEBAR NAVIGATION & TABS
// ============================================================
navMenuItems.forEach(item => {
    item.addEventListener('click', () => {
        const tabKey = item.getAttribute('data-tab');
        if (tabKey === 'exit') {
            if (confirm("Are you sure you want to exit to the Main Menu?\nProgress is saved automatically.")) {
                if (navTeamBadge) navTeamBadge.style.display = 'none'; 
                if (mainFabContainer) mainFabContainer.style.display = 'none';
                currentSelectedTeam = null; switchScreen('view-welcome'); renderSaveSlots(); 
            }
            return;
        }
        if (tabKey === 'save-game') { saveGame(); alert(`💾 Progress Saved Successfully to Slot ${currentSaveSlot}!`); return; }
        if (tabKey === 'trade') { if (currentSeasonDay >= 84 && currentSeasonDay < 241) { alert("🔒 Trade market is closed!\nThe trade deadline has passed and will re-open on Day 244 of the offseason."); return; } }
        setActiveSidebarTab(tabKey);
    });
});

function setActiveSidebarTab(tabKey) {
    navMenuItems.forEach(i => i.classList.remove('active'));
    const activeItem = document.querySelector(`.nav-menu-item[data-tab="${tabKey}"]`);
    if (activeItem) activeItem.classList.add('active');

    if (tabHome) tabHome.classList.remove('active'); 
    if (tabTeam) tabTeam.classList.remove('active');
    if (tabFinances) tabFinances.classList.remove('active'); 
    if (tabGeneric) tabGeneric.classList.remove('active');
    if (tabStandings) tabStandings.classList.remove('active'); 
    if (tabPlayers) tabPlayers.classList.remove('active');
    if (tabCalendar) tabCalendar.classList.remove('active'); 
    if (tabFreeAgent) tabFreeAgent.classList.remove('active');
    
    const tabDraft = document.getElementById('tab-content-draft');
    if (tabDraft) tabDraft.classList.remove('active');
    const tabRenewal = document.getElementById('tab-content-renewal');
    if (tabRenewal) tabRenewal.classList.remove('active');

    if (tabKey === 'home') { if (tabHome) tabHome.classList.add('active'); renderNewsFeed(); } 
    else if (tabKey === 'team') { if (tabTeam) tabTeam.classList.add('active'); renderTeamTab(); } 
    else if (tabKey === 'finances') { if (tabFinances) tabFinances.classList.add('active'); renderFinancesTab(); } 
    else if (tabKey === 'standings') { if (tabStandings) tabStandings.classList.add('active'); renderStandingsTab(); } 
    else if (tabKey === 'players') { if (tabPlayers) tabPlayers.classList.add('active'); renderPlayersTab(); }
    else if (tabKey === 'calendar' || tabKey === 'calender') { if (tabCalendar) tabCalendar.classList.add('active'); renderCalendarTab(); }
    else if (tabKey === 'draft') { 
        if (tabDraft) tabDraft.classList.add('active'); else if (tabGeneric) tabGeneric.classList.add('active');
        renderDraftTab(); 
    }
    else if (tabKey === 'renewal') { 
        if (tabRenewal) tabRenewal.classList.add('active'); else if (tabGeneric) tabGeneric.classList.add('active');
        renderRenewalTab(); 
    }
    else if (tabKey === 'free-agent' || tabKey === 'freeagent') { 
        if (!((currentSeasonDay >= 1 && currentSeasonDay <= 81) || (currentSeasonDay >= 244 && currentSeasonDay <= 255))) {
            alert("🔒 Free Agency is currently closed!\n\nFree Agency is only open during the Regular Season (Day 1-81) and Offseason (Day 244-255).");
            return; 
        }
        if (tabFreeAgent) tabFreeAgent.classList.add('active'); else if (tabGeneric) tabGeneric.classList.add('active'); 
        renderFreeAgentsTab(); 
    }
    else if (tabKey === 'trade') {
        // REVISI: Ubah angka 244 menjadi 241 agar bisa Trade saat Draft / Renewal Day!
        if (currentSeasonDay >= 84 && currentSeasonDay < 241) { 
            alert("🔒 Trade market is closed!\nThe trade deadline has passed and will re-open on Day 241 of the offseason."); 
            return; 
        }
        if (tabGeneric) tabGeneric.classList.add('active'); 
        renderTradeTab(); 
    }
    else {
        if (tabGeneric) {
            tabGeneric.classList.add('active'); 
            if (genericTabTitle) genericTabTitle.textContent = `${tabKey.replace('-', ' ').toUpperCase()} MANAGEMENT`;
        }
    }
}

// ============================================================
// 7. TAB RENDERERS (Players, Feed, Team, Finances, dll)
// ============================================================
// Daftarkan event listener secara terpisah agar langsung aktif saat halaman dimuat
function getPotentialGrade(pot) {
    if (pot >= 95) return 'A+';
    if (pot >= 92) return 'A';
    if (pot >= 88) return 'A-';
    if (pot >= 85) return 'B+';
    if (pot >= 81) return 'B';
    if (pot >= 78) return 'B-';
    if (pot >= 75) return 'C+';
    if (pot >= 71) return 'C';
    return 'C-';
}
function renderDraftTab() {
    const tabDraftPane = document.getElementById('tab-content-draft');
    if (!tabDraftPane) return;

    if (!currentDraftClass || currentDraftClass.length === 0) {
        tabDraftPane.innerHTML = `
            <div class="finance-header-bar"><h3>NBA Draft Pool</h3></div>
            <div class="empty-state" style="margin-top: 20px; background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-color); text-align: center; padding: 40px;">
                <div class="empty-icon" style="font-size: 3rem; margin-bottom: 12px;">🎓</div>
                <h3 style="margin-bottom: 8px;">No Active Draft Class</h3>
                <p class="text-secondary">Prospects will declare for the draft during the Offseason (Day 241-243).</p>
            </div>
        `;
        return;
    }

    let html = `
        <div class="finance-header-bar" style="margin-bottom: 16px;">
            <div>
                <h3>2026 NBA Draft Prospect Board</h3>
                <p class="text-secondary" style="font-size: 0.85rem;">Available rookie prospects ranked by overall ratings and scouted potential.</p>
            </div>
        </div>
        <div class="roster-table-container">
            <table class="finance-table" style="width: 100%;">
                <thead>
                    <tr class="header-row">
                        <th>OVR</th><th style="text-align:left;">PROSPECT NAME</th><th>POS</th><th>AGE</th><th>SCOUTED POT</th><th>PLAYSTYLE</th><th>ACTION</th>
                    </tr>
                </thead>
                <tbody id="draft-prospects-tbody"></tbody>
            </table>
        </div>
    `;
    tabDraftPane.innerHTML = html;

    const tbody = document.getElementById('draft-prospects-tbody');
    currentDraftClass.forEach(p => {
        let ovrClass = 'ovr-low'; if (p.overall >= 75) ovrClass = 'ovr-high'; else if (p.overall >= 70) ovrClass = 'ovr-mid';
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        
        let potGrade = getPotentialGrade(p.peakPotential);
        
        tr.innerHTML = `
            <td><span class="player-ovr-badge ${ovrClass}">${p.overall}</span></td>
            <td style="text-align:left;"><strong>${p.fullName}</strong></td>
            <td><span class="pos-tag">${p.primaryPosition}</span></td>
            <td>${p.age} yrs</td>
            <td><strong class="text-orange" style="font-size:1.1rem;">${potGrade}</strong></td>
            <td style="color: var(--text-muted); font-style: italic;">Unknown</td>
            <td><button class="btn-success btn-block-sm btn-manual-draft" data-id="${p.id}" style="padding:4px 12px; font-size:0.75rem; font-weight:800;">DRAFT</button></td>
        `;
        
        tr.addEventListener('click', (e) => { 
            if (e.target.classList.contains('btn-manual-draft')) {
                manualDraftPlayer(p.id);
            } else {
                openPlayerDetailModal(p, 'draft', null); 
            }
        });
        tbody.appendChild(tr);
    });
}
// --- SISTEM PERPANJANGAN KONTRAK (RENEWAL) ---
function renderRenewalTab() {
    const tabPane = document.getElementById('tab-content-renewal') || document.getElementById('tab-content-generic');
    if (!tabPane) return;

    const expiring = currentSelectedTeam.expiringContracts || [];
    
    if (expiring.length === 0) {
        tabPane.innerHTML = `
            <div class="finance-header-bar"><h3>Contract Renewals</h3></div>
            <div class="empty-state" style="margin-top: 20px; background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-color); text-align: center; padding: 40px;">
                <div class="empty-icon" style="font-size: 3rem; margin-bottom: 12px;">📑</div>
                <h3 style="margin-bottom: 8px;">No Pending Renewals</h3>
                <p class="text-secondary">You have no players with expiring contracts at this time.</p>
            </div>
        `;
        return;
    }

    const payroll = calculateTeamTotalPayroll(currentSelectedTeam);
    const capSpace = currentSelectedTeam.salaryCap - payroll;

    let html = `
        <div class="finance-header-bar" style="margin-bottom: 16px; display: flex; justify-content: space-between;">
            <div>
                <h3>Pending Contract Renewals</h3>
                <p class="text-secondary" style="font-size: 0.85rem;">Players with expired contracts. Unsigned players will leave for Free Agency on Day 244.</p>
            </div>
            <div style="text-align: right; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border-color);">
                <div style="font-size:0.85rem;">Cap Space: <strong class="${capSpace >= 0 ? 'text-green' : 'text-red'}">$${capSpace.toFixed(2)}M</strong></div>
            </div>
        </div>
        <div class="roster-table-container">
            <table class="finance-table" style="width: 100%;">
                <thead>
                    <tr class="header-row">
                        <th>OVR</th><th style="text-align:left;">PLAYER</th><th>POS</th><th>AGE</th><th>NEW CONTRACT DEMAND</th><th>ACTION</th>
                    </tr>
                </thead>
                <tbody id="renewal-tbody"></tbody>
            </table>
        </div>
    `;
    tabPane.innerHTML = html;

    const tbody = document.getElementById('renewal-tbody');
    expiring.forEach(p => {
        let ovrClass = 'ovr-low'; if (p.overall >= 80) ovrClass = 'ovr-mid'; if (p.overall >= 88) ovrClass = 'ovr-high';
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="player-ovr-badge ${ovrClass}">${p.overall}</span></td>
            <td style="text-align:left;"><strong>${p.fullName}</strong></td>
            <td>${p.position}</td><td>${p.age}</td>
            <td><strong class="text-orange">$${p.contract.currentSalary.toFixed(1)}M</strong> <span class="text-muted" style="font-size:0.75rem;">/ ${p.contract.yearsLeft}yr</span></td>
            <td><button class="btn-primary btn-block-sm btn-renew-player" data-id="${p.id}" style="padding:4px 12px; font-size:0.75rem; font-weight:800;">RENEW</button></td>
        `;
        tbody.appendChild(tr);
    });

    document.querySelectorAll('.btn-renew-player').forEach(btn => {
        btn.addEventListener('click', (e) => { renewPlayer(parseInt(e.target.getAttribute('data-id'))); });
    });
}

function renewPlayer(playerId) {
    if (!currentSelectedTeam) return;
    if (currentSelectedTeam.roster.length >= 18) { alert("❌ Roster Full! You must cut a player from the Finances tab first."); return; }

    const pIndex = currentSelectedTeam.expiringContracts.findIndex(p => p.id === playerId);
    if (pIndex > -1) {
        const p = currentSelectedTeam.expiringContracts[pIndex];
        // BUKA MODAL NEGOSIASI UNTUK RENEWAL
        openNegotiationModal(p, true);
    }
}

function signFreeAgent(playerId) {
    if (!currentSelectedTeam) return;
    if (currentSelectedTeam.roster.length >= 18) { alert("Your roster is full! (Max 18 players)"); return; }
    
    const pIndex = freeAgents.findIndex(p => p.id === playerId);
    if (pIndex > -1) {
        const p = freeAgents[pIndex];
        // BUKA MODAL NEGOSIASI UNTUK FREE AGENT
        openNegotiationModal(p, false);
    }
}
// 3. LOGIKA DRAFT MANUAL (BISA MULTIPLE PICK)
function manualDraftPlayer(playerId) {
    if (!currentSelectedTeam) return;
    if (currentSeasonDay !== 242 && currentSeasonDay !== 243) { alert("❌ You can only draft players during Draft Day 1 and Draft Day 2!"); return; }
    if (currentSelectedTeam.roster.length >= 18) { alert("❌ Roster Full! You must cut a player from the Finances tab first."); return; }

    const round = currentSeasonDay === 242 ? 1 : 2;
    const userPicks = currentSelectedTeam.draftPicks.filter(p => p.year === currentSeasonNumber && p.round === round);
    currentSelectedTeam.manualPicksMade = currentSelectedTeam.manualPicksMade || 0;

    if (currentSelectedTeam.manualPicksMade >= userPicks.length) {
        alert("❌ You have already used all your picks for this round!\nTrade for more picks, or simulate to the next round.");
        return;
    }

    const pIndex = currentDraftClass.findIndex(p => p.id === playerId);
    if (pIndex > -1) {
        const player = currentDraftClass[pIndex];
        if (confirm(`Are you sure you want to draft ${player.fullName}?\n\nScouted Potential: ${getPotentialGrade(player.peakPotential)}`)) {
            currentDraftClass.splice(pIndex, 1);
            currentSelectedTeam.roster.push(player);
            currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
            currentSelectedTeam.ovr = Math.round(currentSelectedTeam.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);
            
            currentSelectedTeam.manualPicksMade++;
            
            if (currentSelectedTeam.manualPicksMade < userPicks.length) {
                alert(`✅ Drafted!\nYou still have ${userPicks.length - currentSelectedTeam.manualPicksMade} pick(s) remaining for this round.`);
            } else {
                alert(`✅ Drafted successfully!\nYou have used all your picks for Round ${round}. Please open the Simulation Menu to execute the rest of the draft.`);
            }
            
            renderDraftTab();
            saveGame();
        }
    }
}
if (playerListExpFilter) {
    playerListExpFilter.addEventListener('change', renderPlayersTab);
}

if (playerListViewSelect) {
    playerListViewSelect.addEventListener('change', () => {
        if (playerListSortSelect) {
            const viewMode = playerListViewSelect.value;
            if (viewMode === 'ratings') {
                playerListSortSelect.innerHTML = `<option value="ovr">Sort by: Overall</option><option value="off">Sort by: Off. Rating</option><option value="def">Sort by: Def. Rating</option>`;
            } else {
                playerListSortSelect.innerHTML = `<option value="pts">Sort by: Points</option><option value="reb">Sort by: Rebounds</option><option value="ast">Sort by: Assists</option><option value="per">Sort by: PER</option>`;
            }
        }
        renderPlayersTab();
    });
}

if (playerListSortSelect) {
    playerListSortSelect.addEventListener('change', renderPlayersTab);
}

function renderPlayersTab() {
    if (!activeLeagueData || !playerListTbody || !playerListThead) return;
    let allPlayers = []; 
    activeLeagueData.forEach(team => { 
        team.roster.forEach(p => { allPlayers.push({ player: p, team: team }); }); 
    });

    // 1. Logika Filter Berdasarkan Experience
    const expFilter = playerListExpFilter ? playerListExpFilter.value : 'ALL';
    if (expFilter !== 'ALL') {
        allPlayers = allPlayers.filter(item => (item.player.experience || 'Normal') === expFilter);
    }

    const viewMode = playerListViewSelect ? playerListViewSelect.value : 'ratings';
    const activeSort = playerListSortSelect ? playerListSortSelect.value : (viewMode === 'ratings' ? 'ovr' : 'pts');

    // 2. Logika Sort (Pengurutan)
    allPlayers.sort((a, b) => {
        const pA = a.player; const pB = b.player;
        if (viewMode === 'ratings') {
            if (activeSort === 'ovr') return pB.overall - pA.overall;
            if (activeSort === 'off') return pB.offensiveRating - pA.offensiveRating;
            if (activeSort === 'def') return pB.defensiveRating - pA.defensiveRating;
        } else {
            const sA = pA.seasonStats || { pts: 0, reb: 0, ast: 0, perTotal: 0, gp: 1 };
            const sB = pB.seasonStats || { pts: 0, reb: 0, ast: 0, perTotal: 0, gp: 1 };
            const gpA = Math.max(1, sA.gp); const gpB = Math.max(1, sB.gp);
            if (activeSort === 'pts') return (sB.pts / gpB) - (sA.pts / gpA);
            if (activeSort === 'reb') return (sB.reb / gpB) - (sA.reb / gpA);
            if (activeSort === 'ast') return (sB.ast / gpB) - (sA.ast / gpA);
            if (activeSort === 'per') return (sB.perTotal / gpB) - (sA.perTotal / gpA);
        }
        return 0;
    });

    // 3. Render Header Table
    if (viewMode === 'ratings') playerListThead.innerHTML = `<tr class="header-row"><th>OVR</th><th style="text-align:left;">PLAYER</th><th>TEAM</th><th>POS</th><th>AGE</th><th>OFF</th><th>DEF</th><th>DUR</th></tr>`;
    else playerListThead.innerHTML = `<tr class="header-row"><th>OVR</th><th style="text-align:left;">PLAYER</th><th>TEAM</th><th>GP</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>PER</th></tr>`;

    // 4. Render Body Table
    playerListTbody.innerHTML = '';
    
    // Pesan jika hasil filter kosong (misal tidak ada rookie)
    if (allPlayers.length === 0) {
        playerListTbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 20px;" class="text-muted">No players match the selected filter.</td></tr>`;
        return;
    }

    allPlayers.forEach(item => {
        const p = item.player; const t = item.team; const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        if (currentSelectedTeam && t.id === currentSelectedTeam.id) tr.style.background = 'rgba(59, 130, 246, 0.1)';
        tr.addEventListener('click', () => { openPlayerDetailModal(p, 'league', null); });

        let ovrClass = 'ovr-low'; if (p.overall >= 88) ovrClass = 'ovr-high'; else if (p.overall >= 80) ovrClass = 'ovr-mid';

        if (viewMode === 'ratings') {
            tr.innerHTML = `<td><span class="player-ovr-badge ${ovrClass}">${p.overall}</span></td><td style="text-align:left;"><strong>${p.fullName}</strong> ${getExpTag(p.experience || 'Normal')}<div style="font-size:0.7rem; color:var(--text-secondary);">${p.playstyle}</div></td><td><span class="pos-tag" style="background:var(--bg-app); border: 1px solid var(--border-color);">${t.short}</span></td><td>${p.position}</td><td>${p.age}</td><td><strong class="text-green">${p.offensiveRating}</strong></td><td><strong class="text-blue">${p.defensiveRating}</strong></td><td>${p.durability}</td>`;
        } else {
            const s = p.seasonStats || { gp: 0, min: 0, pts: 0, reb: 0, ast: 0, perTotal: 0 }; const gp = Math.max(1, s.gp);
            tr.innerHTML = `<td><span class="player-ovr-badge ${ovrClass}">${p.overall}</span></td><td style="text-align:left;"><strong>${p.fullName}</strong> ${getExpTag(p.experience || 'Normal')}<div style="font-size:0.7rem; color:var(--text-secondary);">${p.position}</div></td><td><span class="pos-tag" style="background:var(--bg-app); border: 1px solid var(--border-color);">${t.short}</span></td><td>${s.gp}</td><td>${(s.min / gp).toFixed(1)}</td><td><strong class="text-orange">${(s.pts / gp).toFixed(1)}</strong></td><td>${(s.reb / gp).toFixed(1)}</td><td>${(s.ast / gp).toFixed(1)}</td><td><strong>${(s.perTotal / gp).toFixed(1)}</strong></td>`;
        }
        playerListTbody.appendChild(tr);
    });
}

function renderNewsFeed() {
    if (!newsFeedList || !currentSelectedTeam) return;
    if (statRecord) statRecord.textContent = `${currentSelectedTeam.wins} - ${currentSelectedTeam.losses}`;

    if (statNextMatch && leagueSchedule) {
        let nextGame = null;
        for (let d = currentSeasonDay; d <= 180; d++) {
            const found = (leagueSchedule[d] || []).find(g => !g.isPlayed && (g.homeTeamId === currentSelectedTeam.id || g.awayTeamId === currentSelectedTeam.id));
            if (found) {
                const oppId = found.homeTeamId === currentSelectedTeam.id ? found.awayTeamId : found.homeTeamId;
                nextGame = `${found.homeTeamId === currentSelectedTeam.id ? 'vs' : '@'} ${activeLeagueData.find(t => t.id === oppId)?.short || 'TBD'} (Day ${d})`;
                break;
            }
        }
        if (currentSeasonDay === 82 || currentSeasonDay === 83) nextGame = "All-Star Weekend";
        statNextMatch.textContent = nextGame || "No upcoming game";
    }

    newsFeedList.innerHTML = '';
    if (newsFeedItems.length === 0) { newsFeedList.innerHTML = `<div class="text-muted" style="text-align:center; padding: 20px; font-size: 0.85rem;">No games or news events yet. Press <strong>▶ Play</strong> to simulate games.</div>`; return; }

    [...newsFeedItems].reverse().forEach(item => {
        const card = document.createElement('div');
        if (item.type === 'match') {
            const res = item.matchResult; const isUserWin = res.winner.id === currentSelectedTeam.id;
            card.className = `news-card ${isUserWin ? 'news-card-win' : 'news-card-loss'}`;
            const homeScoreFormatted = res.winner.id === res.homeTeam.id ? `<strong>${res.homeScore} ${res.homeTeam.short}</strong>` : `${res.homeScore} ${res.homeTeam.short}`;
            const awayScoreFormatted = res.winner.id === res.awayTeam.id ? `<strong>${res.awayScore} ${res.awayTeam.short}</strong>` : `${res.awayScore} ${res.awayTeam.short}`;

            card.innerHTML = `
                <div class="news-card-icon">🏀</div>
                <div class="news-card-body">
                    <div class="news-card-top-row"><h4>Match Result</h4><span class="news-day-badge">DAY ${item.day}</span></div>
                    <div class="news-match-score">${awayScoreFormatted} @ ${homeScoreFormatted}</div>
                    <div class="news-stat-summary-collapsed">MVP: ${res.mvp.player.fullName} of ${res.mvp.team.short} with a PER of ${res.mvp.per}.<br>Points: ${res.leaderPts.player.fullName} of ${res.leaderPts.team.short} with ${res.leaderPts.pts}</div>
                    <div class="news-stat-summary-expanded">MVP: ${res.mvp.player.fullName} of ${res.mvp.team.short} with a PER of ${res.mvp.per}.<br>Points: ${res.leaderPts.player.fullName} of ${res.leaderPts.team.short} with ${res.leaderPts.pts}<br>Rebounds: ${res.leaderReb.player.fullName} of ${res.leaderReb.team.short} with ${res.leaderReb.reb}<br>Assists: ${res.leaderAst.player.fullName} of ${res.leaderAst.team.short} with ${res.leaderAst.ast}<br>Steals: ${res.leaderStl.player.fullName} of ${res.leaderStl.team.short} with ${res.leaderStl.stl}<br>Blocks: ${res.leaderBlk.player.fullName} of ${res.leaderBlk.team.short} with ${res.leaderBlk.blk}</div>
                    <div class="news-card-footer"><span class="news-click-show">Click to show / Open Box Score</span></div>
                </div>
            `;
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('news-click-show') || !card.classList.contains('expanded')) {
                    card.classList.toggle('expanded'); const label = card.querySelector('.news-click-show');
                    if (label) label.textContent = card.classList.contains('expanded') ? 'Click to hide' : 'Click to show / Open Box Score';
                } else openMatchBoxScoreModal(res);
            });
        } else if (item.type === 'allstar' || item.type === 'newseason' || item.type === 'injury') {
            card.className = `news-card ${item.type === 'injury' ? 'news-card-injury' : (item.type === 'allstar' ? 'news-card-win' : 'news-card-newseason')}`;
            card.innerHTML = `
                <div class="news-card-icon">${item.type === 'injury' ? '💥' : (item.type === 'allstar' ? '⭐' : '✉️')}</div>
                <div class="news-card-body">
                    <div class="news-card-top-row"><h4 style="color:var(--accent-${item.type === 'injury' ? 'red' : (item.type === 'allstar' ? 'yellow' : 'blue')});">${item.type === 'injury' ? 'Player injured' : item.title}</h4><span class="news-day-badge">DAY ${item.day}</span></div>
                    ${item.scoreLine ? `<div class="news-match-score">${item.scoreLine}</div>` : ''}
                    <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">${item.type === 'injury' ? `The player <strong>${item.playerName}</strong> is injured and will be out for <strong>${item.duration} days</strong>.` : (item.description || item.text)}</p>
                </div>
            `;
        }
        newsFeedList.appendChild(card);
    });
}

function renderTeamTab() {
    if (!currentSelectedTeam) return;
    const team = currentSelectedTeam; const positions = ["PG", "SG", "SF", "PF", "C"];

    if (!team.minutes) team.minutes = { starters: { PG: 32, SG: 32, SF: 32, PF: 32, C: 32 }, bench: { PG: 16, SG: 16, SF: 16, PF: 16, C: 16 } };

    if (startersSlotsContainer) { startersSlotsContainer.innerHTML = ''; positions.forEach(pos => startersSlotsContainer.appendChild(createSlotCard(pos, team.lineup.starters[pos] ? team.roster.find(p => p.id === team.lineup.starters[pos]) : null, 'starters'))); }
    if (benchSlotsContainer) { benchSlotsContainer.innerHTML = ''; positions.forEach(pos => benchSlotsContainer.appendChild(createSlotCard(pos, team.lineup.bench[pos] ? team.roster.find(p => p.id === team.lineup.bench[pos]) : null, 'bench'))); }

    if (reservesContainer) {
        reservesContainer.innerHTML = '';
        const activeIds = new Set([...Object.values(team.lineup.starters).filter(Boolean), ...Object.values(team.lineup.bench).filter(Boolean)]);
        const reserves = team.roster.filter(p => !activeIds.has(p.id));
        if (reservesCountLabel) reservesCountLabel.textContent = `${reserves.length} Depth Players Available`;

        if (reserves.length === 0) {
            reservesContainer.innerHTML = `<div class="text-muted" style="font-size:0.8rem; padding:6px;">No players in reserves.</div>`;
        } else {
            reserves.forEach(p => {
                const div = document.createElement('div'); div.className = 'reserve-item';
                let statusBadge = p.injuryDays > 0 ? `<span class="badge-injured">🏥 ${p.injuryDays}D</span>` : (p.extraRestDays > 0 ? `<span class="badge-rest-warning">⚠️ Rest: ${p.extraRestDays}D</span>` : '');
                const effOvr = getEffectiveOvr(p.overall, team);
                div.innerHTML = `<div><strong>${p.fullName}</strong> ${statusBadge} ${getExpTag(p.experience || 'Normal')}<br><span class="reserve-meta-text">${p.primaryPosition}/${p.secondaryPosition} • ${p.height} • ${p.weight} • ⚡ <strong class="${p.stamina >= 70 ? 'text-green' : (p.stamina >= 20 ? 'text-orange' : 'text-red')}">${p.stamina}%</strong></span></div><div style="display:flex; align-items:center; gap:8px;"><button class="btn-info-icon" title="View Attributes">ℹ️</button><span class="player-ovr-badge ${effOvr >= 88 ? 'ovr-high' : (effOvr >= 80 ? 'ovr-mid' : 'ovr-low')}">${effOvr}</span></div>`;
                const btnInfo = div.querySelector('.btn-info-icon'); if (btnInfo) btnInfo.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openPlayerDetailModal(p, 'reserves', p.primaryPosition); });
                attachLongHoldListener(div, () => { openPlayerDetailModal(p, 'reserves', p.primaryPosition); }, () => { assignReserveToFirstEmptySlot(p.id); });
                reservesContainer.appendChild(div);
            });
        }
    }

    if (starPreviewsContainer) {
        starPreviewsContainer.innerHTML = '';
        [team.roster.find(p => p.id === team.starPower[0]), team.roster.find(p => p.id === team.starPower[1])].forEach((star, idx) => {
            const box = document.createElement('div'); box.className = 'star-preview-box';
            box.innerHTML = star ? `<span class="sub-label">STAR #${idx + 1}</span><strong>${star.fullName}</strong><span class="text-orange" style="font-size:0.75rem;">${star.overall} OVR</span>` : `<span class="text-muted">No Star Selected</span>`;
            starPreviewsContainer.appendChild(box);
        });
    }

    if (selectOffenseScheme) selectOffenseScheme.value = team.gameplay.offense;
    if (selectDefenseScheme) selectDefenseScheme.value = team.gameplay.defense;
    if (selectTeamGameplan) {
        selectTeamGameplan.value = team.gameplan || 'Normal';
        selectTeamGameplan.onchange = (e) => { team.gameplan = e.target.value; renderTeamTab(); if (statTeamOvr) statTeamOvr.textContent = `${getEffectiveOvr(team.ovr, team)} OVR ${team.gameplan !== 'Normal' ? '*' : ''}`; };
    }
}

function assignReserveToFirstEmptySlot(playerId) {
    const team = currentSelectedTeam;
    if (!team) return;
    const p = team.roster.find(player => player.id === playerId);
    if (!p) return;
    if (p.injuryDays > 0) { alert(`Cannot assign: ${p.fullName} is injured.`); return; }
    
    let assigned = false;
    ["PG", "SG", "SF", "PF", "C"].forEach(pos => {
        if (!assigned && !team.lineup.bench[pos]) {
            team.lineup.bench[pos] = p.id;
            assigned = true;
        }
    });
    if (assigned) renderTeamTab();
}

function createSlotCard(pos, player, unit) {
    const card = document.createElement('div');
    const minutesVal = currentSelectedTeam.minutes[unit][pos] || (unit === 'starters' ? 32 : 16);

    if (!player) {
        card.className = 'lineup-slot-card empty-slot';
        card.innerHTML = `<div class="slot-left-info"><span class="slot-pos-badge">${pos}</span><div class="slot-player-desc"><strong class="text-muted">Empty Slot</strong><span>Tap to assign a player</span></div></div><div class="slot-right-actions"><div class="minute-control-widget"><button class="btn-min-step" data-action="dec">-</button><span class="min-display">${minutesVal}m</span><button class="btn-min-step" data-action="inc">+</button></div><span class="btn-assign-tag">+ Assign</span></div>`;
        attachMinuteListeners(card, unit, pos); card.addEventListener('click', (e) => { if (!e.target.closest('.minute-control-widget')) openSlotPicker(pos, unit, null); });
        return card;
    }

    card.className = 'lineup-slot-card';
    const slotRatings = typeof calculatePlayerRatings === 'function' ? calculatePlayerRatings(player, pos, player.playstyle) : { overall: player.overall };
    const slotOverall = getEffectiveOvr(slotRatings.overall, currentSelectedTeam);
    const isOutOfPosition = pos !== player.primaryPosition && pos !== player.secondaryPosition;

    let statusTags = player.injuryDays > 0 ? `<span class="badge-injured" style="margin-left:4px;">🏥 ${player.injuryDays}D</span>` : (player.extraRestDays > 0 ? `<span class="badge-rest-warning" style="margin-left:4px;">⚠️ Rest Required</span>` : '');
    card.innerHTML = `
        <div class="slot-left-info">
            <span class="slot-pos-badge">${pos}</span>
            <div class="slot-player-desc"><strong>${player.fullName} ${currentSelectedTeam.starPower.includes(player.id) ? '⭐' : ''} ${statusTags} ${getExpTag(player.experience || 'Normal')}</strong><span>${player.primaryPosition}/${player.secondaryPosition} • ⚡ <strong class="${player.stamina >= 70 ? 'text-green' : (player.stamina >= 20 ? 'text-orange' : 'text-red')}">${player.stamina}%</strong> • $${player.contract.currentSalary.toFixed(1)}M</span></div>
        </div>
        <div class="slot-right-actions">
            <div class="minute-control-widget"><button class="btn-min-step" data-action="dec">-</button><span class="min-display">${minutesVal}m</span><button class="btn-min-step" data-action="inc">+</button></div>
            <button class="btn-info-icon" title="View Attributes">ℹ️</button>
            <div style="text-align:right;"><span class="player-ovr-badge ${isOutOfPosition ? 'ovr-penalty' : (slotOverall >= 88 ? 'ovr-high' : (slotOverall >= 80 ? 'ovr-mid' : 'ovr-low'))}">${slotOverall}</span>${isOutOfPosition ? `<div style="font-size:0.65rem; color:var(--accent-red); font-weight:700;">Base: ${player.overall}</div>` : ''}</div>
            <button class="btn-unassign-slot" title="Unassign Player">✕</button>
        </div>
    `;

    attachMinuteListeners(card, unit, pos);
    const btnInfo = card.querySelector('.btn-info-icon'); if (btnInfo) btnInfo.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openPlayerDetailModal(player, unit, pos); });
    const btnUnassign = card.querySelector('.btn-unassign-slot'); if (btnUnassign) btnUnassign.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); currentSelectedTeam.lineup[unit][pos] = null; renderTeamTab(); });
    attachLongHoldListener(card, () => { openPlayerDetailModal(player, unit, pos); }, () => { openSlotPicker(pos, unit, player); });
    return card;
}

function renderFinancesTab() {
    if (!currentSelectedTeam || !financeTeamTotalRow || !financeRosterBody) return;
    const team = currentSelectedTeam; let yearTotals = [0, 0, 0, 0, 0];
    team.roster.forEach(player => { const salaries = player.contract?.annualSalaries || []; for (let yr = 0; yr < 5; yr++) { if (yr < salaries.length) yearTotals[yr] += salaries[yr]; } });
    const currentPayroll = yearTotals[0]; const capSpace = parseFloat((team.salaryCap - currentPayroll).toFixed(2));

    if (finCapDisplay) finCapDisplay.textContent = `$${team.salaryCap.toFixed(1)}M`;
    if (finCapSpaceDisplay) {
        if (capSpace >= 0) { finCapSpaceDisplay.textContent = `+$${capSpace.toFixed(2)}M Under Cap`; finCapSpaceDisplay.className = "badge-cap-safe"; } 
        else { finCapSpaceDisplay.textContent = `-$${Math.abs(capSpace).toFixed(2)}M Over Cap`; finCapSpaceDisplay.className = "badge-cap-over"; }
    }

    // Hitung sisa kuota Cut (Limit: 1 per musim)
    team.cutsThisSeason = team.cutsThisSeason || 0;
    const cutsLeft = Math.max(0, 1 - team.cutsThisSeason);

    financeTeamTotalRow.innerHTML = `
        <td class="col-ovr"><span class="pos-tag" style="background:var(--accent-orange); color:#000;">${team.ovr}</span></td><td class="col-player"><strong>${team.name.toUpperCase()} TOTAL</strong><br><span style="font-size:0.7rem; font-weight:normal; color: ${cutsLeft > 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">Cuts Left: ${cutsLeft}/1</span></td><td class="col-age">${team.roster.length} PLR</td>
        <td class="col-sal"><strong class="text-orange">$${yearTotals[0].toFixed(2)}M</strong></td><td class="col-sal"><strong>$${yearTotals[1] > 0 ? yearTotals[1].toFixed(2) + 'M' : '-'}</strong></td><td class="col-sal"><strong>$${yearTotals[2] > 0 ? yearTotals[2].toFixed(2) + 'M' : '-'}</strong></td><td class="col-sal"><strong>$${yearTotals[3] > 0 ? yearTotals[3].toFixed(2) + 'M' : '-'}</strong></td><td class="col-sal"><strong>$${yearTotals[4] > 0 ? yearTotals[4].toFixed(2) + 'M' : '-'}</strong></td><td></td>
    `;

    financeRosterBody.innerHTML = '';
    team.roster.forEach(player => {
        const row = document.createElement('tr'); const salaries = player.contract?.annualSalaries || [];
        let ovrClass = 'ovr-low'; if (player.overall >= 88) ovrClass = 'ovr-high'; else if (player.overall >= 80) ovrClass = 'ovr-mid';
        const isStarProspect = Number(player.age) <= 23 && Number(player.overall) >= 80;

        let salaryCells = '';
        for (let yr = 0; yr < 5; yr++) {
            if (yr < salaries.length) { const isCurrent = yr === 0; salaryCells += `<td class="col-sal"><span class="${isCurrent ? 'text-orange' : ''}">$${salaries[yr].toFixed(2)}M</span></td>`; } 
            else { salaryCells += `<td class="col-sal text-secondary">-</td>`; }
        }

        // Tombol Cut
        const btnCutHtml = `<button class="btn-secondary btn-danger-text btn-block-sm btn-cut-player" data-id="${player.id}" style="padding:4px 8px; font-size:0.7rem; font-weight:800; border-color:var(--border-color); background:transparent;">✕ CUT</button>`;

        row.innerHTML = `<td class="col-ovr"><span class="player-ovr-badge ${ovrClass}">${player.overall}</span></td><td class="col-player"><div class="player-name-cell"><strong>${player.fullName} ${isStarProspect ? '⭐' : ''}</strong> ${getExpTag(player.experience || 'Normal')}<br><span class="sub-pos">${player.primaryPosition}/${player.secondaryPosition} • ${player.playstyle}</span></div></td><td class="col-age"><span class="age-badge">${player.age} yrs</span></td>${salaryCells}<td>${btnCutHtml}</td>`;
        financeRosterBody.appendChild(row);
    });

    // Pasang Event Listener Tombol Cut
    document.querySelectorAll('.btn-cut-player').forEach(btn => {
        btn.addEventListener('click', (e) => {
            cutPlayer(parseInt(e.target.getAttribute('data-id')));
        });
    });
}

function renderStandingsTab() {
    if (!activeLeagueData || !standingsEastBody || !standingsWestBody) return;

    const eastTeams = activeLeagueData.filter(t => t.conf === 'EAST'); const westTeams = activeLeagueData.filter(t => t.conf === 'WEST');
    const sortTeams = (a, b) => { if (b.wins !== a.wins) return b.wins - a.wins; if (a.losses !== b.losses) return a.losses - b.losses; return b.ovr - a.ovr; };
    eastTeams.sort(sortTeams); westTeams.sort(sortTeams);

    const renderTable = (teams, tbodyElem) => {
        tbodyElem.innerHTML = ''; const topWins = teams[0].wins; const topLosses = teams[0].losses;
        teams.forEach((team, index) => {
            const totalGames = team.wins + team.losses; const pct = totalGames === 0 ? ".000" : (team.wins / totalGames).toFixed(3).replace('0.', '.');
            const gb = index === 0 ? "-" : ((topWins - team.wins) + (team.losses - topLosses)) / 2;
            const row = document.createElement('tr');
            if (currentSelectedTeam && team.id === currentSelectedTeam.id) { row.style.background = 'rgba(234, 179, 8, 0.15)'; row.style.fontWeight = 'bold'; row.style.color = '#eab308'; }
            if (index === 7) row.style.borderBottom = '2px dashed var(--border-color)';
            row.innerHTML = `<td style="text-align: left; color: var(--text-secondary); font-weight: 800;">${index + 1}</td><td style="text-align: left;"><span class="pos-tag" style="background:var(--bg-app); border: 1px solid var(--border-color); padding: 2px 6px;">${team.short}</span><span style="margin-left: 6px;">${team.name}</span></td><td>${team.wins}</td><td>${team.losses}</td><td>${pct}</td><td>${gb}</td>`;
            tbodyElem.appendChild(row);
        });
    };
    renderTable(eastTeams, standingsEastBody); renderTable(westTeams, standingsWestBody);

    const bracketSection = document.getElementById('playoff-bracket-section');
    if (bracketSection) {
        if (currentSeasonDay > 180) {
            bracketSection.style.display = 'block';
            const renderBox = (series) => {
                if (!series) return `<div class="bracket-match" style="opacity:0.3;"><div class="bracket-team"><span>TBD</span></div><div class="bracket-team"><span>TBD</span></div></div>`;
                const tH = activeLeagueData.find(t => t.id === series.homeId); const tA = activeLeagueData.find(t => t.id === series.awayId);
                const hW = series.homeWins; const aW = series.awayWins;
                const hClass = hW === 4 ? 'winner' : (series.isFinished ? 'loser' : ''); const aClass = aW === 4 ? 'winner' : (series.isFinished ? 'loser' : '');
                return `<div class="bracket-match"><div class="bracket-team ${hClass}"><span>${tH ? tH.short : 'TBD'}</span><span class="bracket-score">${hW}</span></div><div class="bracket-team ${aClass}"><span>${tA ? tA.short : 'TBD'}</span><span class="bracket-score">${aW}</span></div></div>`;
            };
            const currentRound = Math.floor((currentSeasonDay - 181) / 15) + 1;
            const r1 = playoffBracketData[1] || []; const r2 = playoffBracketData[2] || []; const r3 = playoffBracketData[3] || []; const r4 = playoffBracketData[4] || [];

            document.getElementById('bracket-east-r1').innerHTML = [0,1,2,3].map(i => renderBox(r1[i])).join('');
            document.getElementById('bracket-east-r2').innerHTML = [0,1].map(i => renderBox(r2[i])).join('');
            document.getElementById('bracket-east-r3').innerHTML = [0].map(i => renderBox(r3[i])).join('');
            document.getElementById('bracket-west-r1').innerHTML = [4,5,6,7].map(i => renderBox(r1[i])).join('');
            document.getElementById('bracket-west-r2').innerHTML = [2,3].map(i => renderBox(r2[i])).join('');
            document.getElementById('bracket-west-r3').innerHTML = [1].map(i => renderBox(r3[i])).join('');
            document.getElementById('bracket-nba-finals').innerHTML = `<div style="text-align:center; font-size:0.75rem; font-weight:800; color:var(--accent-yellow); margin-bottom:8px;">NBA FINALS</div>${renderBox(r4[0])}`;
        } else { bracketSection.style.display = 'none'; }
    }
}

function renderFreeAgentsTab() {
    if (!tabFreeAgent || !currentSelectedTeam) return;

    const payroll = calculateTeamTotalPayroll(currentSelectedTeam);
    const capSpace = currentSelectedTeam.salaryCap - payroll;
    const rosterCount = currentSelectedTeam.roster.length;

    // --- HTML HEADER & DROPDOWN FILTER ---
    let html = `
        <div class="finance-header-bar" style="margin-bottom: 16px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;">
            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                <select id="fa-exp-filter" class="strategy-dropdown" style="width: auto; min-width: 110px; border-color: var(--accent-green);">
                    <option value="ALL" ${currentFaExpFilter === 'ALL' ? 'selected' : ''}>Filter: All</option>
                    <option value="Rookie" ${currentFaExpFilter === 'Rookie' ? 'selected' : ''}>Filter: Rookie</option>
                    <option value="Sophomore" ${currentFaExpFilter === 'Sophomore' ? 'selected' : ''}>Filter: Soph</option>
                    <option value="Normal" ${currentFaExpFilter === 'Normal' ? 'selected' : ''}>Filter: Veteran</option>
                </select>
                <select id="fa-view-select" class="strategy-dropdown" style="width: auto; min-width: 140px; border-color: var(--accent-orange);">
                    <option value="ratings" ${currentFaViewMode === 'ratings' ? 'selected' : ''}>View: Player Ratings</option>
                    <option value="stats" ${currentFaViewMode === 'stats' ? 'selected' : ''}>View: Season Statistics</option>
                </select>
                <select id="fa-sort-select" class="strategy-dropdown" style="width: auto; min-width: 140px; border-color: var(--accent-blue);">
                    ${currentFaViewMode === 'ratings' ? 
                        `<option value="ovr" ${currentFaSortMode === 'ovr' ? 'selected' : ''}>Sort by: Overall</option>
                         <option value="off" ${currentFaSortMode === 'off' ? 'selected' : ''}>Sort by: Offense</option>
                         <option value="def" ${currentFaSortMode === 'def' ? 'selected' : ''}>Sort by: Defense</option>
                         <option value="sal" ${currentFaSortMode === 'sal' ? 'selected' : ''}>Sort by: Salary</option>` :
                        `<option value="pts" ${currentFaSortMode === 'pts' ? 'selected' : ''}>Sort by: Points</option>
                         <option value="reb" ${currentFaSortMode === 'reb' ? 'selected' : ''}>Sort by: Rebounds</option>
                         <option value="ast" ${currentFaSortMode === 'ast' ? 'selected' : ''}>Sort by: Assists</option>
                         <option value="per" ${currentFaSortMode === 'per' ? 'selected' : ''}>Sort by: PER</option>`
                    }
                </select>
            </div>
            <div style="text-align: right; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border-color);">
                <div style="font-size:0.85rem;">Cap Space: <strong class="${capSpace >= 0 ? 'text-green' : 'text-red'}">$${capSpace.toFixed(2)}M</strong></div>
                <div style="font-size:0.85rem; margin-top:2px;">Roster: <strong class="${rosterCount >= 18 ? 'text-red' : 'text-blue'}">${rosterCount}/18</strong></div>
            </div>
        </div>
        <div class="roster-table-container">
            <table class="finance-table" style="width: 100%;">
                <thead id="fa-list-thead"></thead>
                <tbody id="fa-list-tbody"></tbody>
            </table>
        </div>
    `;
    tabFreeAgent.innerHTML = html;

    // --- MENGHUBUNGKAN KLIK PADA DROPDOWN FILTER ---
    document.getElementById('fa-exp-filter').addEventListener('change', (e) => { currentFaExpFilter = e.target.value; renderFreeAgentsTab(); });
    document.getElementById('fa-view-select').addEventListener('change', (e) => {
        currentFaViewMode = e.target.value;
        currentFaSortMode = currentFaViewMode === 'ratings' ? 'ovr' : 'pts'; // Reset urutan saat pindah tab (Ratings/Stats)
        renderFreeAgentsTab();
    });
    document.getElementById('fa-sort-select').addEventListener('change', (e) => { currentFaSortMode = e.target.value; renderFreeAgentsTab(); });

    const thead = document.getElementById('fa-list-thead');
    const tbody = document.getElementById('fa-list-tbody');

    // --- UBAH KOLOM TABEL BERDASARKAN MODE (RATINGS vs STATS) ---
    if (currentFaViewMode === 'ratings') {
        thead.innerHTML = `<tr class="header-row"><th>OVR</th><th style="text-align:left;">PLAYER</th><th>POS</th><th>AGE</th><th>OFF</th><th>DEF</th><th>ASKING CONTRACT</th><th>ACTION</th></tr>`;
    } else {
        thead.innerHTML = `<tr class="header-row"><th>OVR</th><th style="text-align:left;">PLAYER</th><th>POS</th><th>GP</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>ACTION</th></tr>`;
    }

    if (!freeAgents || freeAgents.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 30px;" class="text-muted">No Free Agents available right now.</td></tr>`;
        return;
    }

    // --- PROSES PENYARINGAN (FILTERING) ---
    let filteredFA = [...freeAgents];
    if (currentFaExpFilter !== 'ALL') {
        filteredFA = filteredFA.filter(p => (p.experience || 'Normal') === currentFaExpFilter);
    }

    // --- PROSES PENGURUTAN (SORTING) ---
    filteredFA.sort((a, b) => {
        if (currentFaViewMode === 'ratings') {
            if (currentFaSortMode === 'ovr') return b.overall - a.overall;
            if (currentFaSortMode === 'off') return b.offensiveRating - a.offensiveRating;
            if (currentFaSortMode === 'def') return b.defensiveRating - a.defensiveRating;
            if (currentFaSortMode === 'sal') return (b.contract?.currentSalary || 0) - (a.contract?.currentSalary || 0);
        } else {
            const sA = a.seasonStats || { pts: 0, reb: 0, ast: 0, perTotal: 0, gp: 1 };
            const sB = b.seasonStats || { pts: 0, reb: 0, ast: 0, perTotal: 0, gp: 1 };
            const gpA = Math.max(1, sA.gp); const gpB = Math.max(1, sB.gp);
            if (currentFaSortMode === 'pts') return (sB.pts / gpB) - (sA.pts / gpA);
            if (currentFaSortMode === 'reb') return (sB.reb / gpB) - (sA.reb / gpA);
            if (currentFaSortMode === 'ast') return (sB.ast / gpB) - (sA.ast / gpA);
            if (currentFaSortMode === 'per') return (sB.perTotal / gpB) - (sA.perTotal / gpA);
        }
        return 0;
    });

    if (filteredFA.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 30px;" class="text-muted">No Free Agents match the selected filter.</td></tr>`;
        return;
    }

    // --- MENGGAMBAR BARIS PEMAIN ---
    filteredFA.forEach(p => {
        let ovrClass = 'ovr-low'; if (p.overall >= 88) ovrClass = 'ovr-high'; else if (p.overall >= 80) ovrClass = 'ovr-mid';
        const tr = document.createElement('tr');
        
        let btnHtml = `<td><button class="btn-primary btn-block-sm btn-sign-fa" data-id="${p.id}" style="padding:4px 10px; font-size:0.75rem;">SIGN</button></td>`;
        let commonHtml = `
            <td><span class="player-ovr-badge ${ovrClass}">${p.overall}</span></td>
            <td style="text-align:left; cursor:pointer;" class="fa-name-cell"><strong>${p.fullName}</strong> ${getExpTag(p.experience || 'Normal')}</td>
            <td><span class="pos-tag" style="background:var(--bg-app); border:1px solid var(--border-color);">${p.position}</span></td>`;

        if (currentFaViewMode === 'ratings') {
            tr.innerHTML = `${commonHtml}
                <td>${p.age}</td>
                <td><strong class="text-green">${p.offensiveRating}</strong></td>
                <td><strong class="text-blue">${p.defensiveRating}</strong></td>
                <td><strong class="text-orange">$${p.contract.currentSalary.toFixed(1)}M</strong> <span class="text-muted" style="font-size:0.75rem;">/ ${p.contract.yearsLeft}yr</span></td>
                ${btnHtml}`;
        } else {
            const s = p.seasonStats || { gp: 0, min: 0, pts: 0, reb: 0, ast: 0, perTotal: 0 }; const gp = Math.max(1, s.gp);
            tr.innerHTML = `${commonHtml}
                <td>${s.gp}</td>
                <td>${(s.min / gp).toFixed(1)}</td>
                <td><strong class="text-orange">${(s.pts / gp).toFixed(1)}</strong></td>
                <td>${(s.reb / gp).toFixed(1)}</td>
                <td>${(s.ast / gp).toFixed(1)}</td>
                ${btnHtml}`;
        }

        const nameCell = tr.querySelector('.fa-name-cell'); 
        nameCell.addEventListener('click', () => { openPlayerDetailModal(p, 'freeagent', null); });
        tbody.appendChild(tr);
    });

    document.querySelectorAll('.btn-sign-fa').forEach(btn => {
        btn.addEventListener('click', (e) => { signFreeAgent(parseInt(e.target.getAttribute('data-id'))); });
    });
}

function renderCalendarTab() {
    const grid = document.getElementById('calendar-grid');
    if (!grid || !currentSelectedTeam || !leagueSchedule) return;
    grid.innerHTML = '';

    const isTradeLocked = (day) => day >= 84 && day < 244;

    for (let day = 1; day <= 180; day++) {
        const card = document.createElement('div');
        
        if (day === 82 || day === 83) {
            card.className = `cal-card ${day < currentSeasonDay ? 'win' : 'upcoming'}`;
            card.style.background = day < currentSeasonDay ? '#ca8a04' : '#fef08a';
            card.style.color = '#000'; card.style.borderColor = '#a16207';
            if (day === currentSeasonDay) card.style.border = '3px solid #000';

            card.innerHTML = `<div class="cal-top"><span class="cal-day-badge" style="background:#000;">${day}</span><span class="cal-icon">⭐</span></div><div class="cal-mid">ALL-STAR<br>WEEKEND</div><div class="cal-bot" style="font-size:0.85rem; padding-top:4px;">${day === 82 ? 'Rising Stars' : 'All-Star Game'}</div>`;
            attachLongHoldListener(card, () => {
                if (day < currentSeasonDay) alert("This event has already passed."); else alert("Please use the Simulate menu (▶ button) to play All-Star events.");
            }, () => {});
            grid.appendChild(card); continue;
        }

        const gamesToday = leagueSchedule[day] || [];
        const myGame = gamesToday.find(g => g.homeTeamId === currentSelectedTeam.id || g.awayTeamId === currentSelectedTeam.id);

        let statusClass = 'off-day'; let iconHtml = ''; let matchText = '';

        if (myGame) {
            const isHome = myGame.homeTeamId === currentSelectedTeam.id;
            const oppId = isHome ? myGame.awayTeamId : myGame.homeTeamId;
            const oppTeam = activeLeagueData.find(t => t.id === oppId);
            iconHtml = isHome ? '🏠' : '✈️'; matchText = isHome ? `${oppTeam.short} @ ${currentSelectedTeam.short}` : `${currentSelectedTeam.short} @ ${oppTeam.short}`;
            if (myGame.isPlayed) {
                const myScore = isHome ? myGame.homeScore : myGame.awayScore; const oppScore = isHome ? myGame.awayScore : myGame.homeScore;
                if (myScore > oppScore) statusClass = 'win'; else statusClass = 'loss';
            } else { statusClass = 'upcoming'; }
        }

        card.className = `cal-card ${statusClass}`;
        if (day === currentSeasonDay) card.style.border = '3px solid var(--accent-orange)';
        if (day < currentSeasonDay && !myGame) card.style.opacity = '0.4';

        const tradeStatus = isTradeLocked(day) ? "TRADE<br>CLOSED" : "TRADES<br>FREE AGENCY";
        card.innerHTML = `<div class="cal-top"><span class="cal-day-badge">${day}</span><span class="cal-icon">${iconHtml}</span></div><div class="cal-mid">${tradeStatus}</div>${myGame ? `<div class="cal-bot">${matchText}</div>` : ''}`;

        attachLongHoldListener(card, () => {
            if (day <= currentSeasonDay) { alert("This day has already passed."); return; }
            if (currentSeasonDay <= 81 && day > 81) { alert("Please simulate up to the All-Star Break (Day 81) first!"); return; }
            if (confirm(`Simulate games until Day ${day}?`)) { simulateGamesAcrossDays(currentSeasonDay, day - 1); currentSeasonDay = day; advanceSimulation(); renderCalendarTab(); }
        }, () => {
            if (myGame && myGame.isPlayed) {
                const newsItem = newsFeedItems.find(n => n.type === 'match' && n.day === day && (n.matchResult.homeTeam.id === currentSelectedTeam.id || n.matchResult.awayTeam.id === currentSelectedTeam.id));
                if (newsItem) openMatchBoxScoreModal(newsItem.matchResult); else alert("Box score data is no longer available in the recent news feed.");
            }
        });
        grid.appendChild(card);
    }
}

// ============================================================
// 8. ACTIONS & MODALS (PLAYER INSPECT, SWAP, ETC)
// ============================================================
function openMatchBoxScoreModal(res) {
    if (!modalMatchBoxscore) return;
    if (boxscoreModalHeaderTitle) boxscoreModalHeaderTitle.innerHTML = `<h3>DAY ${res.day}: ${res.awayTeam.short} @ ${res.homeTeam.short}</h3>`;
    if (boxscoreQuartersBody) boxscoreQuartersBody.innerHTML = `<tr><td>${res.awayTeam.short} (VISITOR)</td><td>${res.awayQuarters[0]}</td><td>${res.awayQuarters[1]}</td><td>${res.awayQuarters[2]}</td><td>${res.awayQuarters[3]}</td><td><strong>${res.awayScore}</strong></td></tr><tr><td>${res.homeTeam.short} (LOCAL)</td><td>${res.homeQuarters[0]}</td><td>${res.homeQuarters[1]}</td><td>${res.homeQuarters[2]}</td><td>${res.homeQuarters[3]}</td><td><strong>${res.homeScore}</strong></td></tr>`;
    
    const renderTable = (titleElem, bodyElem, titleText, stats) => {
        if (titleElem) titleElem.textContent = titleText;
        if (bodyElem) {
            bodyElem.innerHTML = ''; let sums = { min:0, fou:0, pts:0, reb:0, ast:0, blk:0, stl:0 };
            stats.forEach(s => {
                sums.min += s.min; sums.fou += s.fou; sums.pts += s.pts; sums.reb += s.reb; sums.ast += s.ast; sums.blk += s.blk; sums.stl += s.stl;
                const row = document.createElement('tr');
                row.innerHTML = `<td>${s.pos}: ${s.player.fullName}</td><td>${s.min.toFixed(1)}</td><td>${s.fou}</td><td>${s.pts.toFixed(1)}</td><td>${s.reb.toFixed(1)}</td><td>${s.ast.toFixed(1)}</td><td>${s.blk.toFixed(1)}</td><td>${s.stl.toFixed(1)}</td><td>${s.per}</td>`;
                bodyElem.appendChild(row);
            });
            const tot = document.createElement('tr'); tot.style.fontWeight = '800'; tot.style.background = 'var(--bg-card)';
            tot.innerHTML = `<td>TOTAL</td><td>${sums.min.toFixed(1)}</td><td>${sums.fou}</td><td>${sums.pts.toFixed(1)}</td><td>${sums.reb.toFixed(1)}</td><td>${sums.ast.toFixed(1)}</td><td>${sums.blk.toFixed(1)}</td><td>${sums.stl.toFixed(1)}</td><td>-</td>`;
            bodyElem.appendChild(tot);
        }
    };
    renderTable(boxscoreHomeTitle, boxscoreHomePlayersBody, `${res.homeTeam.name.toUpperCase()} (LOCAL)`, res.homePlayerStats);
    renderTable(boxscoreAwayTitle, boxscoreAwayPlayersBody, `${res.awayTeam.name.toUpperCase()} (VISITOR)`, res.awayPlayerStats);
    modalMatchBoxscore.classList.add('open');
}

if (btnCloseBoxscore) btnCloseBoxscore.addEventListener('click', () => { if (modalMatchBoxscore) modalMatchBoxscore.classList.remove('open'); });
if (modalMatchBoxscore) modalMatchBoxscore.addEventListener('click', (e) => { if (e.target === modalMatchBoxscore) modalMatchBoxscore.classList.remove('open'); });

function openPlayerDetailModal(player, unit, slotPos) {
    if (!player) return; inspectedPlayer = player; inspectedSlotContext = { unit, slotPos };
    
    // Safety check fallback functions if engine.js generated old structure
    if (!player.ratingHistory && typeof generateRatingHistory === 'function') player.ratingHistory = generateRatingHistory(player);
    if (!player.peakPotential) player.peakPotential = Math.max(player.overall, Math.min(99, player.overall + 8));

    // --- PERBAIKAN BUG TIM ---
    // Cari tim asli pemain di seluruh liga
    let actualTeamShort = 'FA'; // Default Free Agent
    if (unit === 'draft') {
        actualTeamShort = 'DRF'; // Label untuk Draft Prospect
    } else {
        let foundTeam = activeLeagueData.find(t => t.roster.some(p => p.id === player.id));
        if (foundTeam) actualTeamShort = foundTeam.short;
    }

    // Terapkan lencana nama tim yang benar
    if (modalPTitle) modalPTitle.textContent = `${player.fullName.toUpperCase()} (${actualTeamShort})`;
    // ---------------------------

    if (modalPOvr) modalPOvr.textContent = player.overall || 75;
    if (modalPPos1) modalPPos1.textContent = player.primaryPosition || "SF";
    if (modalPPos2) modalPPos2.textContent = player.secondaryPosition || "PF";
    if (modalPHeight) modalPHeight.textContent = player.height || "6'6\"";
    if (modalPWeight) modalPWeight.textContent = player.weight || "215 lbs";
    if (modalPDurability) modalPDurability.textContent = player.durability || 80;
    if (modalPStamina) { modalPStamina.textContent = `${player.stamina}%`; modalPStamina.className = player.stamina >= 70 ? 'text-green' : (player.stamina >= 20 ? 'text-orange' : 'text-red'); }
    if (modalPAge) modalPAge.textContent = `${player.age} (${player.experience || 'Normal'})`;
    if (modalPYears) modalPYears.textContent = player.contract ? player.contract.yearsLeft : 1;
    if (modalPSalary) modalPSalary.textContent = `${player.contract ? player.contract.currentSalary.toFixed(1) : '5.0'}M $`;
    
    // Jika pemain berasal dari papan Draft, samarkan nilainya
    if (unit === 'draft') {
        if (modalPStyle) modalPStyle.textContent = "UNKNOWN";
        if (modalPPotentialBadge) modalPPotentialBadge.textContent = `SCOUTED POTENTIAL: ${getPotentialGrade(player.peakPotential)}`;
    } else {
        // Jika pemain sudah ter-draft (pemain reguler), tampilkan semua atribut asli
        if (modalPStyle) modalPStyle.textContent = player.playstyle ? player.playstyle.toUpperCase() : "BALANCED";
        if (modalPPotentialBadge) modalPPotentialBadge.textContent = `MAX POTENTIAL: ${player.peakPotential} ⭐`;
    }

    if (modalPInjuryBanner && modalPInjuryText) {
        if (player.injuryDays > 0) { modalPInjuryBanner.style.display = 'block'; modalPInjuryText.textContent = `🏥 Injured: ${player.injuryDays} Day(s) remaining (Max Range: ${player.originalInjuryDays}D)`; } 
        else if (player.extraRestDays > 0) { modalPInjuryBanner.style.display = 'block'; modalPInjuryText.textContent = `⚠️ Extra Rest Required: ${player.extraRestDays} Day(s). Playing now causes Durability penalty!`; } 
        else { modalPInjuryBanner.style.display = 'none'; }
    }

    if (modalPInside) modalPInside.textContent = player.insideScoring || 70; if (modalPOutside) modalPOutside.textContent = player.outsideScoring || 70;
    if (modalPFt) modalPFt.textContent = player.freeThrow || 70; if (modalPPass) modalPPass.textContent = player.passing || 70;
    if (modalPAttRating) modalPAttRating.textContent = player.offensiveRating || 70; if (modalPPhysique) modalPPhysique.textContent = player.physique || 70;
    if (modalPBlock) modalPBlock.textContent = player.blocks || 70; if (modalPRebound) modalPRebound.textContent = player.rebound || 70;
    if (modalPSteal) modalPSteal.textContent = player.steals || 70; if (modalPDefRating) modalPDefRating.textContent = player.defensiveRating || 70;

    renderRatingEvolutionChart(player);
    
    if (tabBtnPInfo) tabBtnPInfo.classList.add('active'); if (tabBtnPStats) tabBtnPStats.classList.remove('active');
    if (pViewInfo) pViewInfo.classList.add('active'); if (pViewStats) pViewStats.classList.remove('active');
    if (modalPlayerDetail) modalPlayerDetail.classList.add('open');
}

function renderRatingEvolutionChart(player) {
    if (!evolutionChartContainer) return; evolutionChartContainer.innerHTML = '';
    const history = (player.ratingHistory && player.ratingHistory.length > 0) ? player.ratingHistory : [{ age: player.age, ovr: player.overall }];
    const width = 460, height = 110, padding = 25, minOvr = 65, maxOvr = 99;
    let fullTrend = [...history]; const peakAge = Math.max(player.age, 28);

    if (player.age < peakAge) {
        const remainingYears = peakAge - player.age; const ovrGap = Math.max(0, (player.peakPotential || player.overall) - player.overall);
        for (let i = 1; i <= remainingYears; i++) {
            const projAge = player.age + i; const projOvr = Math.min(player.peakPotential || 99, Math.round(player.overall + (ovrGap * (i / remainingYears))));
            fullTrend.push({ age: projAge, ovr: projOvr, isProjected: true });
        }
    }

    const points = fullTrend.map((item, idx) => {
        const x = padding + (idx / Math.max(1, fullTrend.length - 1)) * (width - padding * 2);
        const y = height - padding - ((item.ovr - minOvr) / (maxOvr - minOvr)) * (height - padding * 2);
        return { ...item, x, y };
    });

    const historyPoints = points.filter(p => !p.isProjected);
    let histPathD = historyPoints.length > 0 ? `M ${historyPoints[0].x} ${historyPoints[0].y}` : '';
    for (let i = 1; i < historyPoints.length; i++) histPathD += ` L ${historyPoints[i].x} ${historyPoints[i].y}`;

    let projPathD = ''; const projPoints = points.filter(p => p.isProjected);
    if (projPoints.length > 0 && historyPoints.length > 0) {
        const lastHist = historyPoints[historyPoints.length - 1]; projPathD = `M ${lastHist.x} ${lastHist.y}`;
        projPoints.forEach(p => { projPathD += ` L ${p.x} ${p.y}`; });
    }

    let circlesSvg = points.map(pt => {
        const isFuture = pt.isProjected; const strokeColor = isFuture ? '#eab308' : '#3b82f6'; const boxBg = isFuture ? '#2c2411' : '#1e293b';
        return `<circle cx="${pt.x}" cy="${pt.y}" r="4" fill="${strokeColor}" stroke="#fff" stroke-width="1.5" /><rect x="${pt.x - 12}" y="${pt.y - 20}" width="24" height="14" rx="3" fill="${boxBg}" stroke="${strokeColor}" stroke-width="1" /><text x="${pt.x}" y="${pt.y - 10}" fill="#fff" font-size="9" font-weight="800" text-anchor="middle">${pt.ovr}</text><text x="${pt.x}" y="${height - 6}" fill="${isFuture ? '#eab308' : '#64748b'}" font-size="9" text-anchor="middle">${pt.age}${isFuture ? '*' : ''}</text>`;
    }).join('');

    evolutionChartContainer.innerHTML = `<svg viewBox="0 0 ${width} ${height}"><line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#334155" stroke-dasharray="3,3" /><line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="#334155" stroke-dasharray="3,3" />${histPathD ? `<path d="${histPathD}" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" />` : ''}${projPathD ? `<path d="${projPathD}" fill="none" stroke="#eab308" stroke-width="2.5" stroke-dasharray="4,4" stroke-linecap="round" />` : ''}${circlesSvg}</svg>`;
}

if (btnPlayerActionCancel) btnPlayerActionCancel.addEventListener('click', () => { if (modalPlayerDetail) modalPlayerDetail.classList.remove('open'); });
if (modalPlayerDetail) modalPlayerDetail.addEventListener('click', (e) => { if (e.target === modalPlayerDetail) modalPlayerDetail.classList.remove('open'); });

if (tabBtnPInfo && tabBtnPStats) {
    tabBtnPInfo.addEventListener('click', () => { 
        tabBtnPInfo.classList.add('active'); tabBtnPStats.classList.remove('active'); 
        if (pViewInfo) pViewInfo.classList.add('active'); if (pViewStats) pViewStats.classList.remove('active');
    });
    tabBtnPStats.addEventListener('click', () => {
        tabBtnPStats.classList.add('active'); tabBtnPInfo.classList.remove('active');
        if (pViewStats) pViewStats.classList.add('active'); if (pViewInfo) pViewInfo.classList.remove('active');
        renderPlayerStatisticsView(inspectedPlayer);
    });
}

function renderPlayerStatisticsView(p) {
    if (!p) return;
    const s = p.seasonStats || { gp:0, min:0, pts:0, reb:0, ast:0, blk:0, stl:0, fgm:0, fga:0, tpm:0, tpa:0, ftm:0, fta:0, perTotal:0 };
    const gp = Math.max(1, s.gp);
    
    document.getElementById('modal-s-pts').textContent = (s.pts / gp).toFixed(1);
    document.getElementById('modal-s-reb').textContent = (s.reb / gp).toFixed(1);
    document.getElementById('modal-s-ast').textContent = (s.ast / gp).toFixed(1);
    document.getElementById('modal-s-blk').textContent = (s.blk / gp).toFixed(1);
    document.getElementById('modal-s-stl').textContent = (s.stl / gp).toFixed(1);
    document.getElementById('modal-s-per').textContent = (s.perTotal / gp).toFixed(1);
    
    const fg2m = s.fgm - s.tpm; const fg2a = s.fga - s.tpa;
    document.getElementById('modal-s-2pt').textContent = fg2a > 0 ? ((fg2m / fg2a) * 100).toFixed(1) + '%' : '0.0%';
    document.getElementById('modal-s-3pt').textContent = s.tpa > 0 ? ((s.tpm / s.tpa) * 100).toFixed(1) + '%' : '0.0%';
    document.getElementById('modal-s-1pt').textContent = s.fta > 0 ? ((s.ftm / s.fta) * 100).toFixed(1) + '%' : '0.0%';
    document.getElementById('modal-s-min').textContent = (s.min / gp).toFixed(1);
    document.getElementById('modal-s-gp').textContent = s.gp;
    
    const tbody = document.getElementById('modal-s-history-body');
    if (!tbody) return; tbody.innerHTML = '';
    if (p.historyStats && p.historyStats.length > 0) {
        p.historyStats.forEach(h => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${h.team}</td><td>${h.year}</td><td>${h.gp}</td><td>${h.min.toFixed(1)}</td><td>${h.pts.toFixed(1)}</td><td>${h.reb.toFixed(1)}</td><td>${h.ast.toFixed(1)}</td><td>${h.blk.toFixed(1)}</td><td>${h.stl.toFixed(1)}</td><td>${h.per.toFixed(1)}</td>`;
            tbody.appendChild(tr);
        });
    } else { tbody.innerHTML = `<tr><td colspan="10" class="text-muted">No historical data available.</td></tr>`; }
}

if (btnPlayerActionSwap) btnPlayerActionSwap.addEventListener('click', () => { 
    if (!inspectedPlayer) return;
    if (inspectedSlotContext && (inspectedSlotContext.unit === 'league' || inspectedSlotContext.unit === 'freeagent')) {
        alert("You can only swap positions of players in your own team roster.");
        return;
    }
    openPositionChoiceModal(inspectedPlayer); 
});

function openPositionChoiceModal(player) {
    if (posPickerPlayerName) posPickerPlayerName.textContent = `Change Position: ${player.fullName}`;
    if (!positionSelectGrid) return; positionSelectGrid.innerHTML = '';
    const allPositions = ["PG", "SG", "SF", "PF", "C"];

    allPositions.forEach(pos => {
        const card = document.createElement('div'); const isCurrent = player.primaryPosition === pos;
        card.className = `pos-choice-card ${isCurrent ? 'active-pos' : ''}`;
        const simRatings = typeof calculatePlayerRatings === 'function' ? calculatePlayerRatings(player, pos, player.playstyle) : {overall: player.overall};
        card.innerHTML = `<div><strong>${pos}</strong><span class="text-secondary" style="font-size:0.8rem; margin-left: 8px;">${isCurrent ? '(Current Primary)' : (player.secondaryPosition === pos ? '(Secondary Pos)' : '')}</span></div><div><span class="player-ovr-badge ${simRatings.overall >= 88 ? 'ovr-high' : (simRatings.overall >= 80 ? 'ovr-mid' : 'ovr-low')}">${simRatings.overall} OVR</span></div>`;
        card.addEventListener('click', () => {
            player.primaryPosition = pos; player.position = pos;
            if (typeof calculatePlayerRatings === 'function') {
                const updatedRatings = calculatePlayerRatings(player, pos, player.playstyle);
                player.offensiveRating = updatedRatings.offensiveRating; player.defensiveRating = updatedRatings.defensiveRating; player.overall = updatedRatings.overall;
            }
            if (modalPositionPicker) modalPositionPicker.classList.remove('open'); if (modalPlayerDetail) modalPlayerDetail.classList.remove('open');
            renderTeamTab();
        });
        positionSelectGrid.appendChild(card);
    });
    if (modalPositionPicker) modalPositionPicker.classList.add('open');
}

if (btnClosePosPicker) btnClosePosPicker.addEventListener('click', () => modalPositionPicker && modalPositionPicker.classList.remove('open'));
if (btnPlayerActionRemove) btnPlayerActionRemove.addEventListener('click', () => {
    if (!inspectedPlayer || !inspectedSlotContext || inspectedSlotContext.unit === 'reserves' || inspectedSlotContext.unit === 'league' || inspectedSlotContext.unit === 'freeagent') { if (modalPlayerDetail) modalPlayerDetail.classList.remove('open'); return; }
    currentSelectedTeam.lineup[inspectedSlotContext.unit][inspectedSlotContext.slotPos] = null;
    if (modalPlayerDetail) modalPlayerDetail.classList.remove('open'); renderTeamTab();
});

function attachMinuteListeners(card, unit, pos) {
    const btnDec = card.querySelector('.btn-min-step[data-action="dec"]'); const btnInc = card.querySelector('.btn-min-step[data-action="inc"]');
    if (btnDec) btnDec.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); adjustPositionMinutes(unit, pos, -1); });
    if (btnInc) btnInc.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); adjustPositionMinutes(unit, pos, 1); });
}

function clampHelper(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function adjustPositionMinutes(unit, pos, delta) {
    const team = currentSelectedTeam; if (!team) return;
    if (unit === 'starters') {
        const newStarter = clampHelper((team.minutes.starters[pos] || 32) + delta, 20, 47);
        team.minutes.starters[pos] = newStarter; team.minutes.bench[pos] = 48 - newStarter;
    } else {
        const newBench = clampHelper((team.minutes.bench[pos] || 16) + delta, 1, 28);
        team.minutes.bench[pos] = newBench; team.minutes.starters[pos] = 48 - newBench;
    }
    renderTeamTab();
}

function attachLongHoldListener(element, onLongHold, onShortClick) {
    let timer = null; let isLongHold = false; let startX = 0, startY = 0;
    element.oncontextmenu = (e) => { e.preventDefault(); };
    element.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || e.target.closest('.btn-unassign-slot') || e.target.closest('.btn-info-icon') || e.target.closest('.minute-control-widget')) return;
        isLongHold = false; startX = e.clientX; startY = e.clientY; timer = setTimeout(() => { isLongHold = true; onLongHold(); }, 400);
    });
    element.addEventListener('mousemove', (e) => { if (timer && (Math.abs(e.clientX - startX) > 12 || Math.abs(e.clientY - startY) > 12)) { clearTimeout(timer); timer = null; } });
    element.addEventListener('mouseup', () => { if (timer) { clearTimeout(timer); timer = null; } });
    element.addEventListener('mouseleave', () => { if (timer) { clearTimeout(timer); timer = null; } });
    element.addEventListener('touchstart', (e) => {
        if (e.target.closest('.btn-unassign-slot') || e.target.closest('.btn-info-icon') || e.target.closest('.minute-control-widget')) return;
        isLongHold = false; const touch = e.touches[0]; startX = touch.clientX; startY = touch.clientY;
        timer = setTimeout(() => { isLongHold = true; if (navigator.vibrate) navigator.vibrate(40); onLongHold(); }, 400);
    }, { passive: true });
    element.addEventListener('touchmove', (e) => {
        if (timer && e.touches.length > 0) { const touch = e.touches[0]; if (Math.abs(touch.clientX - startX) > 12 || Math.abs(touch.clientY - startY) > 12) { clearTimeout(timer); timer = null; } }
    }, { passive: true });
    element.addEventListener('touchend', () => { if (timer) { clearTimeout(timer); timer = null; } });
    element.addEventListener('click', (e) => {
        if (e.target.closest('.btn-unassign-slot') || e.target.closest('.btn-info-icon') || e.target.closest('.minute-control-widget')) return;
        if (isLongHold) { e.preventDefault(); e.stopPropagation(); isLongHold = false; return; }
        if (onShortClick) onShortClick();
    });
}

function openSlotPicker(targetPos, targetUnit, currentPlayer) {
    if (!slotPickerTitle || !slotCandidatesList) return;
    slotPickerTitle.textContent = `Assign ${targetUnit === 'starters' ? 'Starter' : 'Bench'} ${targetPos}`;
    slotCandidatesList.innerHTML = '';

    const activeIds = new Set([...Object.values(currentSelectedTeam.lineup.starters).filter(Boolean), ...Object.values(currentSelectedTeam.lineup.bench).filter(Boolean)]);
    const availableCandidates = currentSelectedTeam.roster.filter(p => !activeIds.has(p.id));

    if (availableCandidates.length === 0) {
        slotCandidatesList.innerHTML = `<div class="text-muted" style="text-align:center; padding: 24px; font-size: 0.85rem;">No unassigned players in reserves.<br>Click <strong>✕</strong> on an existing slot to free up a player first.</div>`;
        if (modalSlotPicker) modalSlotPicker.classList.add('open'); return;
    }

    availableCandidates.sort((a, b) => {
        const aFit = (a.primaryPosition === targetPos ? 2 : (a.secondaryPosition === targetPos ? 1 : 0));
        const bFit = (b.primaryPosition === targetPos ? 2 : (b.secondaryPosition === targetPos ? 1 : 0));
        return (bFit - aFit) || (b.overall - a.overall);
    });

    availableCandidates.forEach(p => {
        const row = document.createElement('div'); row.className = 'candidate-row';
        const candidateRatings = typeof calculatePlayerRatings === 'function' ? calculatePlayerRatings(p, targetPos, p.playstyle) : {overall: p.overall};
        const isFit = p.primaryPosition === targetPos || p.secondaryPosition === targetPos;
        let statusTags = p.injuryDays > 0 ? `<span class="badge-injured" style="margin-left:6px;">🏥 ${p.injuryDays}D</span>` : (p.stamina < 20 && targetUnit === 'starters' ? `<span class="badge-injured" style="margin-left:6px;">Tired (<20%)</span>` : '');
        const staminaClass = p.stamina >= 70 ? 'text-green' : (p.stamina >= 20 ? 'text-orange' : 'text-red');

        row.innerHTML = `<div><strong>${p.fullName}</strong> ${statusTags} ${getExpTag(p.experience || 'Normal')}<br><span class="text-muted" style="font-size:0.75rem;">${p.primaryPosition}/${p.secondaryPosition} • ⚡ <strong class="${staminaClass}">${p.stamina}%</strong></span>${isFit ? '<span class="badge-market" style="margin-left:6px; font-size:0.65rem;">Pos Match</span>' : ''}</div><span class="player-ovr-badge ${candidateRatings.overall >= 88 ? 'ovr-high' : (candidateRatings.overall >= 80 ? 'ovr-mid' : 'ovr-low')}">${candidateRatings.overall}</span>`;
        row.addEventListener('click', () => {
            if (targetUnit === 'starters' && p.stamina < 20) { alert(`⚠️ Cannot Assign Starter: ${p.fullName} has ${p.stamina}% stamina. Players with stamina below 20% cannot be starters!`); return; }
            if (p.injuryDays > 0) { alert(`⚠️ Cannot Assign: ${p.fullName} is injured for ${p.injuryDays} more days!`); return; }
            currentSelectedTeam.lineup[targetUnit][targetPos] = p.id;
            if (modalSlotPicker) modalSlotPicker.classList.remove('open'); renderTeamTab();
        });
        slotCandidatesList.appendChild(row);
    });

    if (modalSlotPicker) modalSlotPicker.classList.add('open');
}

if (btnCloseSlotPicker) btnCloseSlotPicker.addEventListener('click', () => modalSlotPicker && modalSlotPicker.classList.remove('open'));

if (btnOpenStarModal) btnOpenStarModal.addEventListener('click', () => { if (!currentSelectedTeam) return; renderStarPickerList(); if (modalStarPower) modalStarPower.classList.add('open'); });
if (btnCloseStarModal) btnCloseStarModal.addEventListener('click', () => modalStarPower && modalStarPower.classList.remove('open'));

let tempSelectedStarIds = [];
function renderStarPickerList() {
    if (!starPickerList) return; starPickerList.innerHTML = '';
    tempSelectedStarIds = [...currentSelectedTeam.starPower];

    currentSelectedTeam.roster.forEach(player => {
        const row = document.createElement('div'); const isChecked = tempSelectedStarIds.includes(player.id);
        row.className = `star-select-row ${isChecked ? 'selected' : ''}`;
        row.innerHTML = `<div><strong>${player.fullName}</strong> (${player.primaryPosition} - ${player.overall} OVR)</div><input type="checkbox" ${isChecked ? 'checked' : ''} data-id="${player.id}">`;
        const checkbox = row.querySelector('input');
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                if (tempSelectedStarIds.length >= 2) { alert("You can only select exactly 2 Star Players!"); checkbox.checked = false; return; }
                tempSelectedStarIds.push(player.id); row.classList.add('selected');
            } else {
                tempSelectedStarIds = tempSelectedStarIds.filter(id => id !== player.id); row.classList.remove('selected');
            }
        });
        starPickerList.appendChild(row);
    });
}

if (btnSaveStars) btnSaveStars.addEventListener('click', () => {
    if (tempSelectedStarIds.length !== 2) { alert("Please select exactly 2 players to be your franchise Star Power!"); return; }
    currentSelectedTeam.starPower = [...tempSelectedStarIds]; if (modalStarPower) modalStarPower.classList.remove('open'); renderTeamTab();
});

// ============================================================
// 9. SIMULATION MENU & DAY LOOP ENGINE
// ============================================================
// Buka tutup menu simulate
if (fabPlayBtn) {
    fabPlayBtn.addEventListener('click', () => {
        if (fabSimMenu) {
            if (fabSimMenu.classList.contains('open')) fabSimMenu.classList.remove('open');
            else { renderSimulationMenu(); fabSimMenu.classList.add('open'); }
        }
    });
}
document.addEventListener('click', (e) => {
    if (fabSimMenu && fabSimMenu.classList.contains('open') && !e.target.closest('#main-fab-container')) {
        fabSimMenu.classList.remove('open');
    }
});

// --- SISTEM NBA DRAFT LOTTERY & AUTO-PICK ---
function executeDraftRound(round) {
    if (!currentDraftClass || currentDraftClass.length === 0) currentDraftClass = generateDraftClass();
    
    let sortedTeams = [...activeLeagueData].sort((a, b) => {
        if (a.wins !== b.wins) return a.wins - b.wins;
        return a.ovr - b.ovr; 
    });

    let baseOrder = [];
    if (round === 1) {
        let lotteryTeams = sortedTeams.slice(0, 14); let playoffTeams = sortedTeams.slice(14);
        let weights = [140, 140, 140, 125, 105, 90, 75, 60, 45, 30, 20, 15, 10, 5];
        let top4 = [];
        for (let i = 0; i < 4; i++) {
            let totalWeight = weights.reduce((a, b) => a + b, 0); let roll = Math.random() * totalWeight; let sum = 0;
            for (let j = 0; j < lotteryTeams.length; j++) {
                sum += weights[j];
                if (roll <= sum) { top4.push(lotteryTeams[j]); lotteryTeams.splice(j, 1); weights.splice(j, 1); break; }
            }
        }
        baseOrder = [...top4, ...lotteryTeams, ...playoffTeams];
    } else {
        baseOrder = [...sortedTeams];
    }

    let pickSummary = [];
    let actualPickNumber = 1;

    baseOrder.forEach(originalTeam => {
        let currentOwner = null; let pickAsset = null;
        for (let team of activeLeagueData) {
            let foundPick = team.draftPicks.find(p => p.year === currentSeasonNumber && p.round === round && p.originalTeam === originalTeam.name);
            if (foundPick) { currentOwner = team; pickAsset = foundPick; break; }
        }

        if (!currentOwner || currentDraftClass.length === 0) return;

        // Cek jika tim User sudah mengambil pick-nya secara manual
        if (currentOwner.id === currentSelectedTeam?.id && currentOwner.manualPicksMade > 0) {
            currentOwner.manualPicksMade--;
            pickSummary.push(`Pick #${actualPickNumber}: ${currentOwner.short} (via ${originalTeam.short}) - User Manual Pick`);
        } else {
            // Logika Draft AI
            currentDraftClass.sort((a, b) => (b.overall + b.peakPotential) - (a.overall + a.peakPotential));
            let draftedPlayer = currentDraftClass.shift();
            
            currentOwner.roster.push(draftedPlayer);
            pickSummary.push(`Pick #${actualPickNumber}: ${currentOwner.short} ${currentOwner.id !== originalTeam.id ? `(via ${originalTeam.short}) ` : ''}selects ${draftedPlayer.fullName} (${draftedPlayer.overall} OVR)`);
            
            if (currentOwner.roster.length > 15 && currentOwner.id !== currentSelectedTeam?.id) {
                currentOwner.roster.sort((a, b) => a.overall - b.overall); 
                let cutIdx = 0; while (currentOwner.starPower.includes(currentOwner.roster[cutIdx].id) && cutIdx < currentOwner.roster.length - 1) cutIdx++;
                freeAgents.push(currentOwner.roster.splice(cutIdx, 1)[0]);
            }
            currentOwner.roster.sort((a, b) => b.overall - a.overall);
        }
        
        // KONSUMSI PICK (Hapus selamanya dari inventaris karena sudah dipakai)
        currentOwner.draftPicks = currentOwner.draftPicks.filter(p => p.id !== pickAsset.id);
        actualPickNumber++;
    });

    newsFeedItems.push({ type: 'allstar', day: currentSeasonDay, title: `NBA Draft - Round ${round} Completed`, scoreLine: `${actualPickNumber - 1} Prospects Drafted`, description: `<strong>Top Picks:</strong><br>${pickSummary.slice(0, 5).join('<br>')}` });
}

function renderSimulationMenu() {
    if (!fabSimMenu) return; fabSimMenu.innerHTML = '';
    let headerText = 'Simulate Games'; let options = [];

    if (currentSeasonDay <= 81) {
        headerText = `Reg. Season (Day ${currentSeasonDay}/81)`;
        options = [{ label: '🏆 Play Until All-Star Break (Day 81)', days: 82 - currentSeasonDay }, { label: '📅 Play 1 Month (30 Days)', days: 30 }, { label: '🗓️ Play 1 Week (7 Days)', days: 7 }, { label: '⚡ Play 1 Day', days: 1 }];
    } else if (currentSeasonDay === 82) {
        headerText = `⭐ All-Star: Rising Stars Challenge`; options = [{ label: '⭐ Play Rising Stars', days: 1, isRisingStars: true }];
    } else if (currentSeasonDay === 83) {
        headerText = `⭐ All-Star: NBA All-Star Game`; options = [{ label: '⭐ Play NBA All-Star Game', days: 1, isAllStarGame: true }];
    } else if (currentSeasonDay >= 84 && currentSeasonDay <= 180) {
        headerText = `Reg. Season (Day ${currentSeasonDay}/180)`;
        options = [{ label: '🏀 Play Until Playoffs (Day 180)', days: 181 - currentSeasonDay }, { label: '📅 Play 1 Month (30 Days)', days: 30 }, { label: '🗓️ Play 1 Week (7 Days)', days: 7 }, { label: '⚡ Play 1 Day', days: 1 }];
    } else if (currentSeasonDay >= 180 && currentSeasonDay < 240) {
        const playoffDaysElapsed = currentSeasonDay - 180; const currentRoundNumber = Math.floor(playoffDaysElapsed / 15) + 1;
        const roundNames = ['Play 1st Round', 'Play Conference Semifinals', 'Play Conference Finals', 'Play NBA Finals'];
        headerText = `🔥 Playoffs (Day ${currentSeasonDay}/240)`; const daysRemainingInRound = 15 - (playoffDaysElapsed % 15);
        options = [{ label: `🏆 ${roundNames[currentRoundNumber - 1] || `Playoff Round ${currentRoundNumber}`}`, days: daysRemainingInRound, roundIndex: currentRoundNumber }, { label: '🗓️ Play 1 Week (7 Days)', days: Math.min(7, daysRemainingInRound) }, { label: '⚡ Play 1 Day', days: 1 }];
    } else if (currentSeasonDay === 240) {
        headerText = `Offseason: End of Season`; 
        options = [ { label: '⚡ Advance to Renewal Phase (1 Day)', days: 1, isEndSeason: true } ];
    } else if (currentSeasonDay === 241) {
        headerText = `Offseason: Contract Renewals`; 
        options = [ { label: '⚡ Advance to Draft Day 1 (1 Day)', days: 1, isDraftPrep: true } ];
    } else if (currentSeasonDay === 242) {
        headerText = `Offseason: Draft Day 1 (1st Pick)`; 
        options = [ { label: '⚡ Execute Draft Round 1 (Required)', days: 1, isDraftR1: true }, { label: '🔒 Cannot Skip Draft Day 1', days: 0, isLockedUntilDraft: true } ];
    } else if (currentSeasonDay === 243) {
        headerText = `Offseason: Draft Day 2 (2nd Pick)`; 
        options = [ { label: '⚡ Execute Draft Round 2', days: 1, isDraftR2: true } ];
    } else if (currentSeasonDay === 244) {
        headerText = `Offseason: Free Agency Opens`; 
        options = [ { label: '⚡ Start Free Agency', days: 1, isFaOpen: true } ];
    } else if (currentSeasonDay >= 245 && currentSeasonDay < 255) {
        headerText = `Offseason: Free Agency (Day ${currentSeasonDay}/255)`; 
        options = [ 
            { label: '⚡ Advance 1 Day', days: 1, isFaDay: true },
            { label: '⏩ Skip to Final Day (Day 255)', days: 255 - currentSeasonDay, isFaDaySkip: true }
        ];
    } else if (currentSeasonDay === 255) {
        headerText = `Offseason Complete! Ready for Season ${currentSeasonNumber + 1}`; 
        options = [{ label: `🚀 Simulate Next Season (Season ${currentSeasonNumber + 1})`, isSimulateNextSeason: true }];
    } else {
        headerText = `Offseason Complete! Ready for Season ${currentSeasonNumber + 1}`; 
        options = [{ label: `🚀 Simulate Next Season (Season ${currentSeasonNumber + 1})`, isSimulateNextSeason: true }];
    }

    const headerDiv = document.createElement('div'); headerDiv.className = 'sim-menu-header'; headerDiv.innerHTML = `<span>${headerText}</span>`; fabSimMenu.appendChild(headerDiv);

    options.forEach(opt => {
        const btn = document.createElement('button'); btn.className = 'btn-sim-opt'; btn.innerHTML = opt.label;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // --- PROTEKSI WAJIB DRAFT RONDE 1 ---
            if (opt.isLockedUntilDraft) {
                alert("⚠️ You must execute Draft Round 1 before you can advance to the next day!");
                return;
            }
            // --- JADWAL OFFSEASON ---
            if (opt.isEndSeason) {
                let retiredPlayers = [];

                // HELPER: Logika Pensiun (OVR vs Umur) - TANPA MENGGANGGU STATS
                const processRetirement = (playerList, teamShortName) => {
                    let activePlayers = [];
                    playerList.forEach(p => {
                        let willRetire = false;
                        let roll = Math.random();

                        if (p.age >= 45) {
                            willRetire = true; 
                        } else if (p.overall >= 80) {
                            if (p.age === 44 && roll < 0.90) willRetire = true;
                            else if (p.age === 43 && roll < 0.80) willRetire = true;
                            else if (p.age === 42 && roll < 0.70) willRetire = true;
                            else if (p.age === 41 && roll < 0.60) willRetire = true;
                            else if (p.age >= 37 && p.age <= 40 && roll < 0.50) willRetire = true;
                        } else if (p.overall >= 75) {
                            if (p.age === 44 && roll < 0.95) willRetire = true;
                            else if (p.age === 43 && roll < 0.90) willRetire = true;
                            else if (p.age === 42 && roll < 0.80) willRetire = true;
                            else if (p.age === 41 && roll < 0.70) willRetire = true;
                            else if (p.age >= 37 && p.age <= 40 && roll < 0.60) willRetire = true;
                            else if (p.age >= 34 && p.age <= 36 && roll < 0.50) willRetire = true;
                        } else {
                            if (p.age >= 42 && roll < 0.95) willRetire = true;
                            else if (p.age >= 39 && p.age <= 41 && roll < 0.80) willRetire = true;
                            else if (p.age >= 34 && p.age <= 38 && roll < 0.60) willRetire = true;
                        }

                        if (willRetire) retiredPlayers.push({ name: p.fullName, age: p.age, ovr: p.overall, team: teamShortName });
                        else activePlayers.push(p);
                    });
                    return activePlayers;
                };

                // Proses Eksekusi Pensiun & Kontrak Tim
                activeLeagueData.forEach(t => {
                    // Cek siapa yang menyerah dan Pensiun
                    t.roster = processRetirement(t.roster, t.short);
                    
                    // Potong sisa tahun kontrak
                    let retained = [];
                    t.expiringContracts = t.expiringContracts || [];
                    t.roster.forEach(p => {
                        if (p.contract && p.contract.yearsLeft > 0) p.contract.yearsLeft -= 1;
                        
                        if (!p.contract || p.contract.yearsLeft <= 0) {
                            p.contract = typeof generateContract === 'function' ? generateContract(p.overall, p.age + 1, false) : { currentSalary: 5.0, yearsLeft: 1, annualSalaries: [5.0] };
                            if (t.id === currentSelectedTeam.id) {
                                t.expiringContracts.push(p); 
                            } else {
                                if (p.overall >= 75) retained.push(p); 
                                else freeAgents.push(p); 
                            }
                        } else {
                            const nextYrIdx = p.contract.totalYears - p.contract.yearsLeft;
                            if (p.contract.annualSalaries && nextYrIdx < p.contract.annualSalaries.length) p.contract.currentSalary = p.contract.annualSalaries[nextYrIdx];
                            retained.push(p);
                        }
                    });
                    t.roster = retained;
                    t.roster.sort((a, b) => b.overall - a.overall); 
                    t.ovr = Math.round(t.roster.slice(0, 8).reduce((acc, p) => acc + p.overall, 0) / 8); 
                });

                // Bersihkan pemain yang pensiun di dalam Free Agency
                freeAgents = processRetirement(freeAgents, "Free Agent");

                // Render Kartu Berita (News Feed) untuk Pemain Pensiun
                if (retiredPlayers.length > 0) {
                    retiredPlayers.sort((a, b) => b.ovr - a.ovr); 
                    let retText = `<strong>${retiredPlayers.length} players have announced their retirement:</strong><br><br>`;
                    let limit = Math.min(10, retiredPlayers.length);
                    for (let i = 0; i < limit; i++) {
                        let rp = retiredPlayers[i];
                        retText += `• ${rp.name} (${rp.team}) - ${rp.age} yrs, ${rp.ovr} OVR<br>`;
                    }
                    if (retiredPlayers.length > 10) retText += `<em>...and ${retiredPlayers.length - 10} other players.</em>`;
                    
                    newsFeedItems.push({ type: 'allstar', day: currentSeasonDay, title: 'Hall of Fame & Retirements', text: retText });
                }

                // Peringatan Renewal
                if (currentSelectedTeam.expiringContracts && currentSelectedTeam.expiringContracts.length > 0) {
                    alert(`⚠️ ACTION REQUIRED!\nYou have ${currentSelectedTeam.expiringContracts.length} player(s) whose contracts have expired.\nPlease visit the 'Renewal' tab on the left to re-sign them before Free Agency opens!`);
                }
                currentSeasonDay += opt.days; 
            } else if (opt.isDraftPrep) {
                // Hari ke-241: Munculkan anak-anak Draft Class
                currentDraftClass = generateDraftClass();
                newsFeedItems.push({ type: 'newseason', day: currentSeasonDay, title: 'Draft Class Declared', text: '100 new prospects have declared for the NBA Draft!' });
                currentSeasonDay += opt.days; // Maju ke Hari 242

            } else if (opt.isDraftR1 || opt.isDraftR2) {
                const round = opt.isDraftR1 ? 1 : 2;
                const userPicks = currentSelectedTeam.draftPicks.filter(p => p.year === currentSeasonNumber && p.round === round);
                let manualPicks = currentSelectedTeam.manualPicksMade || 0;
                
                // Jika punya pick, TAPI belum dipakai semua, paksa user untuk aksi
                if (userPicks.length > 0 && manualPicks < userPicks.length) {
                    alert(`⚠️ ACTION REQUIRED:\nYou own ${userPicks.length} pick(s) for Round ${round}, but only used ${manualPicks}.\n\nPlease manually pick a player in the 'Draft' tab, or 'Trade' the pick away before advancing!`);
                    return;
                }
                
                executeDraftRound(round);
                currentSelectedTeam.manualPicksMade = 0; // Reset memori klik untuk ronde selanjutnya
                currentSeasonDay += opt.days;

            } else if (opt.isFaOpen) {
                // Hari 244: Pemain yang batal di-renew kabur ke Free Agency
                if (currentSelectedTeam.expiringContracts && currentSelectedTeam.expiringContracts.length > 0) {
                    freeAgents.push(...currentSelectedTeam.expiringContracts);
                    currentSelectedTeam.expiringContracts = [];
                    alert("Players you didn't renew have walked away and entered Free Agency.");
                }

                if (currentDraftClass && currentDraftClass.length > 0) {
                    freeAgents.push(...currentDraftClass);
                    currentDraftClass = [];
                }
                newsFeedItems.push({ type: 'newseason', day: currentSeasonDay, title: 'Free Agency Opens', text: 'Undrafted rookies and expired contracts have entered Free Agency!' });
                currentSeasonDay += opt.days;

            } else if (opt.isFaDay || opt.isFaDaySkip) {
                const daysToSim = opt.days;
                for (let i = 0; i < daysToSim; i++) {
                    aiFreeAgencyTurn(4); // AI mengambil total 4 pemain per 1 HARI yang berlalu
                }
                currentSeasonDay += daysToSim;
            // ----------------------------

            } 
            
            // --- LOGIKA PERGANTIAN MUSIM (SEASON ROLLOVER) ---
            else if (opt.isSimulateNextSeason) {
                if (currentSelectedTeam && currentSelectedTeam.roster.length < 12) { alert(`❌ Roster Incomplete!\nYour team currently has ${currentSelectedTeam.roster.length} players. You must sign free agents to have at least 12 players before starting the new season.`); return; }
                currentSeasonNumber += 1; currentSeasonDay = 1; 
                
                let maxPickId = Date.now();
                activeLeagueData.forEach(t => {
                    t.draftPicks.push({ id: maxPickId++, year: currentSeasonNumber + 2, round: 1, originalTeam: t.name });
                    t.draftPicks.push({ id: maxPickId++, year: currentSeasonNumber + 2, round: 2, originalTeam: t.name });
                });

                if (typeof generate82GameSchedule === 'function') leagueSchedule = generate82GameSchedule(activeLeagueData);
                playoffSeries = []; playoffBracketData = { 1: [], 2: [], 3: [], 4: [] }; 

                activeLeagueData.forEach(t => {
                    t.wins = 0; t.losses = 0; t.cutsThisSeason = 0; let retainedPlayers = [];
                    t.roster.forEach(p => {
                        if (p.injuryDays > 0) { p.injuryDays = Math.max(0, p.injuryDays - 120); if (p.injuryDays === 0) { p.needsExtraRest = false; p.extraRestDays = 0; } }
                        p.stamina = 100; p.age += 1;
                        if (p.experience === 'Rookie') p.experience = 'Sophomore'; else if (p.experience === 'Sophomore') p.experience = 'Normal'; else if (!p.experience) p.experience = 'Normal';
                        p.regGamesPlayed = 0; p.poGamesPlayed = 0; p.finalsGamesPlayed = 0; p.seasonOvrIncrease = 0;

                        if (!p.ratingHistory) p.ratingHistory = []; p.ratingHistory = p.ratingHistory.filter(h => !h.isProjected); p.ratingHistory.push({ age: p.age, ovr: p.overall });

                        if (p.seasonStats && p.seasonStats.gp > 0) {
                            if (!p.historyStats) p.historyStats = [];
                            p.historyStats.unshift({ year: `S${currentSeasonNumber - 1}`, team: t.short, gp: p.seasonStats.gp, min: p.seasonStats.min / p.seasonStats.gp, pts: p.seasonStats.pts / p.seasonStats.gp, reb: p.seasonStats.reb / p.seasonStats.gp, ast: p.seasonStats.ast / p.seasonStats.gp, blk: p.seasonStats.blk / p.seasonStats.gp, stl: p.seasonStats.stl / p.seasonStats.gp, per: p.seasonStats.perTotal / p.seasonStats.gp });
                        }
                        p.seasonStats = { gp:0, min:0, pts:0, reb:0, ast:0, blk:0, stl:0, fgm:0, fga:0, tpm:0, tpa:0, ftm:0, fta:0, perTotal:0 };

                        retainedPlayers.push(p);
                    });
                    t.roster = retainedPlayers; t.roster.sort((a, b) => b.overall - a.overall); 
                    t.ovr = Math.round(t.roster.slice(0, 8).reduce((acc, p) => acc + p.overall, 0) / 8); 
                });

                freeAgents.forEach(p => {
                    p.age += 1;
                    if (p.experience === 'Rookie') p.experience = 'Sophomore'; else if (p.experience === 'Sophomore') p.experience = 'Normal'; else if (!p.experience) p.experience = 'Normal';
                    if (typeof generateContract === 'function' && (!p.contract || p.contract.yearsLeft <= 0)) p.contract = generateContract(p.overall, p.age, false); 
                });

                activeLeagueData.forEach(t => {
                    if (currentSelectedTeam && t.id === currentSelectedTeam.id) { recommendLineup(t); return; }
                    while(t.roster.length < 14 && freeAgents.length > 0) { freeAgents.sort((a, b) => b.overall - a.overall); t.roster.push(freeAgents.shift()); }
                    t.roster.sort((a, b) => b.overall - a.overall); t.ovr = Math.round(t.roster.slice(0, 8).reduce((acc, p) => acc + p.overall, 0) / 8); 
                    recommendLineup(t);
                });

                newsFeedItems.push({ type: 'newseason', day: 1, title: 'New season', text: `Welcome to season ${currentSeasonNumber}, good luck this year.` });
                alert(`🎉 Welcome to Season ${currentSeasonNumber}!\n\n• New 82-game schedule generated.\n• AI Teams have filled their empty rosters.`);
            } 
            
            // --- LOGIKA NORMAL SEASON & PLAYOFF ---
            else if (opt.isRisingStars) {
                newsFeedItems.push({ type: 'allstar', day: 82, title: 'Rising Stars Challenge (Rookies vs Sophomores)', scoreLine: 'Team Rookies 134 - 138 Team Sophomores', description: 'The premier young talent put on an offensive showcase in the annual Rising Stars game!' }); currentSeasonDay += 1; activeLeagueData.forEach(t => { t.roster.forEach(p => { p.stamina = Math.min(100, p.stamina + 8); }); });
            } else if (opt.isAllStarGame) {
                newsFeedItems.push({ type: 'allstar', day: 83, title: 'NBA All-Star Game (East vs West)', scoreLine: 'Eastern All-Stars 172 - 168 Western All-Stars', description: 'The league superstars put on an explosive showcase in the 2026 NBA All-Star Game!' }); currentSeasonDay += 1; activeLeagueData.forEach(t => { t.roster.forEach(p => { p.stamina = Math.min(100, p.stamina + 8); }); });
            } else {
                const daysToAdvance = opt.days || 1;
                simulateGamesAcrossDays(currentSeasonDay, currentSeasonDay + daysToAdvance - 1);
                currentSeasonDay += daysToAdvance;
                
                if (opt.roundIndex && currentSelectedTeam) {
                    if (typeof applyPlayoffCapBonus === 'function') {
                        if (opt.roundIndex === 1) applyPlayoffCapBonus(currentSelectedTeam, 'PLAYOFFS');
                        else if (opt.roundIndex === 2) applyPlayoffCapBonus(currentSelectedTeam, 'CONF_SEMIS');
                        else if (opt.roundIndex === 3) applyPlayoffCapBonus(currentSelectedTeam, 'CONF_FINALS');
                        else if (opt.roundIndex === 4) applyPlayoffCapBonus(currentSelectedTeam, 'CHAMPION');
                    }
                }
            }
            advanceSimulation();
        });
        fabSimMenu.appendChild(btn);
    });
}

function simulateGamesAcrossDays(startDay, endDay) {
    if (!leagueSchedule || !activeLeagueData) return;
    if (currentSelectedTeam && currentSelectedTeam.roster.length < 12) { alert("Your roster has less than 12 players! You must sign Free Agents to fill your roster before simulating matches."); return; }

    for (let day = startDay; day <= endDay; day++) {
        // PERBAIKAN: Tangkap nilai array yang dikembalikan agar playoffSeries terupdate di setiap fase
        if (typeof setupPlayoffRound === 'function') {
            if (day === 180) playoffSeries = setupPlayoffRound(1, activeLeagueData, playoffSeries, playoffBracketData, leagueSchedule);
            if (day === 195) playoffSeries = setupPlayoffRound(2, activeLeagueData, playoffSeries, playoffBracketData, leagueSchedule);
            if (day === 210) playoffSeries = setupPlayoffRound(3, activeLeagueData, playoffSeries, playoffBracketData, leagueSchedule);
            if (day === 225) playoffSeries = setupPlayoffRound(4, activeLeagueData, playoffSeries, playoffBracketData, leagueSchedule);
        }

        const matchesToday = leagueSchedule[day] || [];
        let teamsPlayingToday = new Set();
        matchesToday.forEach(match => {
            if (!match.isPlayed) {
                if (match.isPlayoff) {
                    let series = playoffSeries[match.seriesId];
                    if (series && series.isFinished) { match.isPlayed = true; return; }
                }

                const home = activeLeagueData.find(t => t.id === match.homeTeamId); const away = activeLeagueData.find(t => t.id === match.awayTeamId);
                
                if (home && away) {
                    teamsPlayingToday.add(home.id); teamsPlayingToday.add(away.id);
                    let result = null;
                    if (typeof simulateSingleMatch === 'function') {
                        result = simulateSingleMatch(home, away, day);
                    }
                    if (result) {
                        match.isPlayed = true; match.homeScore = result.homeScore; match.awayScore = result.awayScore;
                        
                        if (home.id === currentSelectedTeam?.id || away.id === currentSelectedTeam?.id) { 
                            if(typeof minifyMatchResult === 'function') {
                                newsFeedItems.push({ type: 'match', day: day, matchResult: minifyMatchResult(result) }); 
                            }
                        }

                        if (match.isPlayoff) {
                            let series = playoffSeries[match.seriesId];
                            if (result.winner.id === series.homeId) series.homeWins++; else series.awayWins++;
                            
                            const currentRound = Math.floor((day - 181) / 15) + 1;
                            if (playoffBracketData[currentRound]) playoffBracketData[currentRound][match.seriesId] = series;
                            
                            if (series.homeWins === 4 || series.awayWins === 4) {
                                series.isFinished = true;
                                let winnerTeam = activeLeagueData.find(t => t.id === result.winner.id); let loserTeam = activeLeagueData.find(t => t.id === (result.winner.id === home.id ? away.id : home.id));
                                let roundName = day >= 225 ? "NBA FINALS" : (day >= 210 ? "Conference Finals" : "Playoff Series");

                                newsFeedItems.push({ type: 'newseason', day: day, title: `${roundName} Over!`, text: `${winnerTeam.name} defeat ${loserTeam.name} (${Math.max(series.homeWins, series.awayWins)} - ${Math.min(series.homeWins, series.awayWins)}) to advance!` });
                                if (day >= 225) { newsFeedItems.push({ type: 'allstar', day: day, title: `🏆 NBA CHAMPIONS 🏆`, scoreLine: `${winnerTeam.name} are the Season ${currentSeasonNumber} Champions!`, description: `Congratulations to the ${winnerTeam.name} organization for securing the NBA Finals victory!` }); }
                            }
                        }
                    }
                }
            }
        });

        activeLeagueData.forEach(t => {
            const isPlayingToday = teamsPlayingToday.has(t.id); const positions = ["PG", "SG", "SF", "PF", "C"];
            if (isPlayingToday) {
                const starterIds = new Set(positions.map(pos => t.lineup.starters[pos]).filter(Boolean)); const benchIds = new Set(positions.map(pos => t.lineup.bench[pos]).filter(Boolean));
                t.roster.forEach(p => {
                    if (p.injuryDays > 0) { p.injuryDays = Math.max(0, p.injuryDays - 1); if (p.injuryDays > 10) p.stamina = 100; if (p.injuryDays === 0 && p.originalInjuryDays > 90) { p.needsExtraRest = true; p.extraRestDays = 7; } return; }
                    
                    let playedMatch = false;
                    let staminaCostFn = typeof getStaminaCostForMinutes === 'function' ? getStaminaCostForMinutes : (m => m/2);

                    if (starterIds.has(p.id)) { let minPlayed = 32; for (let pos of positions) { if (t.lineup.starters[pos] === p.id) minPlayed = t.minutes.starters[pos] || 32; } p.stamina = Math.max(0, p.stamina - staminaCostFn(minPlayed)); playedMatch = true; } 
                    else if (benchIds.has(p.id)) { let minPlayed = 16; for (let pos of positions) { if (t.lineup.bench[pos] === p.id) minPlayed = t.minutes.bench[pos] || 16; } p.stamina = Math.max(0, p.stamina - staminaCostFn(minPlayed)); playedMatch = true; } 
                    else { p.stamina = Math.min(100, p.stamina + 8); }

                    if (playedMatch) {
                        p.regGamesPlayed = p.regGamesPlayed || 0; p.poGamesPlayed = p.poGamesPlayed || 0; p.finalsGamesPlayed = p.finalsGamesPlayed || 0; p.seasonOvrIncrease = p.seasonOvrIncrease || 0;
                        let isFinals = day >= 225; let isPlayoff = day > 180 && !isFinals; let triggerProgression = false;

                        if (isFinals) { p.finalsGamesPlayed++; if (p.finalsGamesPlayed >= 2) { p.finalsGamesPlayed = 0; triggerProgression = true; }
                        } else if (isPlayoff) { p.poGamesPlayed++; if (p.poGamesPlayed >= 5) { p.poGamesPlayed = 0; triggerProgression = true; }
                        } else { p.regGamesPlayed++; let targetGames = 30; if (t.gameplan === 'Rebuilding') targetGames = 27; else if (t.gameplan === 'Contender') targetGames = 33; if (p.regGamesPlayed >= targetGames) { p.regGamesPlayed = 0; triggerProgression = true; } }

                        if (triggerProgression) {
                            let growth = 0; let rng = Math.random() * 100;
                            if (p.age < 27) { if (rng <= 50 && p.seasonOvrIncrease < 7 && p.overall < (p.peakPotential || 99)) { growth = 1; p.seasonOvrIncrease++; } } 
                            else if (p.age === 27) { if (rng <= 30 && p.seasonOvrIncrease < 3 && p.overall < (p.peakPotential || 99)) { growth = 1; p.seasonOvrIncrease++; } } 
                            else if (p.age >= 33) { let declineChance = (p.age - 32) * 5; if (rng <= declineChance) { growth = -1; p.seasonOvrIncrease--; } }

                            if (growth !== 0) {
                                p.insideScoring = clampHelper(p.insideScoring + growth, 20, 99); 
                                p.outsideScoring = clampHelper(p.outsideScoring + growth, 20, 99); 
                                p.freeThrow = clampHelper(p.freeThrow + growth, 20, 99); 
                                p.passing = clampHelper(p.passing + growth, 20, 99); 
                                p.physique = clampHelper(p.physique + growth, 20, 99); 
                                p.blocks = clampHelper(p.blocks + growth, 20, 99); 
                                p.steals = clampHelper(p.steals + growth, 20, 99); 
                                p.rebound = clampHelper(p.rebound + growth, 20, 99);
                                
                                if (typeof calculatePlayerRatings === 'function') {
                                    const updatedRatings = calculatePlayerRatings(p, p.primaryPosition, p.playstyle);
                                    p.offensiveRating = updatedRatings.offensiveRating; p.defensiveRating = updatedRatings.defensiveRating; p.overall = updatedRatings.overall;
                                }
                            }
                        }
                    }
                });
            } else {
                t.roster.forEach(p => {
                    if (p.injuryDays > 0) { p.injuryDays = Math.max(0, p.injuryDays - 1); if (p.injuryDays > 10) p.stamina = 100; if (p.injuryDays === 0 && p.originalInjuryDays > 90) { p.needsExtraRest = true; p.extraRestDays = 7; } } 
                    else { p.stamina = Math.min(100, p.stamina + 8); }
                });
            }
        });
    }
}

function advanceSimulation() {
    if (navSeasonYear) navSeasonYear.textContent = `S${currentSeasonNumber}`;
    if (currentSeasonDay <= 180) {
        if (currentSeasonDay === 82) navSeasonDay.textContent = `Rising Stars (Day 82)`; 
        else if (currentSeasonDay === 83) navSeasonDay.textContent = `All-Star (Day 83)`; 
        else navSeasonDay.textContent = `Day ${currentSeasonDay}`;
    } else if (currentSeasonDay <= 240) {
        const round = Math.floor((currentSeasonDay - 180) / 15) + 1; navSeasonDay.textContent = `Playoffs R${Math.min(4, round)} (Day ${currentSeasonDay})`;
    } else if (currentSeasonDay <= 255) { navSeasonDay.textContent = `Offseason (Day ${currentSeasonDay})`; } 
    else { navSeasonDay.textContent = `Pre-Season ${currentSeasonNumber + 1}`; }

    updateSidebarDynamicState(); setActiveSidebarTab('home'); if (fabSimMenu) fabSimMenu.classList.remove('open'); saveGame();
}

// --- SISTEM PEMUTUSAN KONTRAK (CUT PLAYER) ---
function cutPlayer(playerId) {
    if (!currentSelectedTeam) return;
    const team = currentSelectedTeam;
    
    // Inisialisasi hitungan cut jika belum ada
    team.cutsThisSeason = team.cutsThisSeason || 0;
    
    if (team.cutsThisSeason >= 1) {
        alert("❌ You have already used your 1 permitted cut for this season!");
        return;
    }
    
    if (team.roster.length <= 12) {
        alert("❌ Cannot cut player! Your roster must maintain a minimum of 12 players.");
        return;
    }
    
    const playerIndex = team.roster.findIndex(p => p.id === playerId);
    if (playerIndex === -1) return;
    const player = team.roster[playerIndex];
    
    if (confirm(`Are you sure you want to CUT ${player.fullName}?\n\nThey will be removed from your team and become a Free Agent.\nWARNING: You can only do this ONCE per season.`)) {
        // 1. Hapus dari Roster
        team.roster.splice(playerIndex, 1);
        
        // 2. Kosongkan dari Lineup dan Star Power jika terpasang
        ['PG', 'SG', 'SF', 'PF', 'C'].forEach(pos => {
            if (team.lineup.starters[pos] === playerId) team.lineup.starters[pos] = null;
            if (team.lineup.bench[pos] === playerId) team.lineup.bench[pos] = null;
        });
        if (team.starPower[0] === playerId) team.starPower[0] = team.roster[0]?.id || null;
        if (team.starPower[1] === playerId) team.starPower[1] = team.roster[1]?.id || null;
        
        // 3. Kalkulasi ulang Overal Tim (OVR)
        team.roster.sort((a,b) => b.overall - a.overall);
        team.ovr = Math.round(team.roster.slice(0, 8).reduce((acc, p) => acc + p.overall, 0) / 8);
        
        // 4. Masukkan pemain ke Free Agent
        freeAgents.push(player);
        
        // 5. Catat Pemakaian Kuota
        team.cutsThisSeason += 1;
        
        // 6. Refresh Layar dan Simpan
        renderFinancesTab();
        renderTeamTab();
        saveGame();
    }
}
// ============================================================
// 10. CONTRACT NEGOTIATION SYSTEM
// ============================================================
let currentNegoContext = null;

function initNegotiationModal() {
    if (document.getElementById('modal-negotiation')) return;
    const modalHtml = `
        <div id="modal-negotiation" class="modal-overlay">
            <div class="modal-content" style="max-width: 450px;">
                <div class="modal-header">
                    <h3 id="nego-title">Contract Negotiation</h3>
                    <button class="btn-close" id="btn-close-nego">✕</button>
                </div>
                <div class="modal-body" style="text-align:left;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <div>
                            <h4 id="nego-player-name" style="margin:0; color:var(--accent-blue);">Player Name</h4>
                            <div id="nego-player-meta" class="text-secondary" style="font-size:0.8rem;">OVR 85 | Age 25 | Star</div>
                        </div>
                        <div style="text-align:right;">
                            <div style="font-size:0.7rem; color:var(--text-muted);">Asking Terms</div>
                            <div id="nego-ask-terms" style="font-weight:bold; color:var(--accent-orange);">$15.0M / 3 Yrs</div>
                        </div>
                    </div>

                    <div style="background:var(--bg-app); padding:16px; border-radius:8px; margin-bottom:16px;">
                        <label style="font-size:0.8rem; font-weight:bold; display:flex; justify-content:space-between;">
                            <span>Offered Salary ($M/yr)</span>
                            <span id="nego-salary-display" style="color:var(--accent-green); font-size:1rem;">$15.0M</span>
                        </label>
                        <input type="range" id="nego-offer-salary" min="0.3" max="50.0" step="0.1" value="15.0" style="width:100%; margin:12px 0;">

                        <label style="font-size:0.8rem; font-weight:bold; margin-top:16px; display:flex; justify-content:space-between;">
                            <span>Offered Duration</span>
                            <span id="nego-years-display" style="font-size:1rem;">3 Years</span>
                        </label>
                        <input type="range" id="nego-offer-years" min="1" max="4" step="1" value="3" style="width:100%; margin:12px 0;">
                    </div>

                    <div style="text-align:center; padding:12px; border: 1px dashed var(--border-color); border-radius:8px; margin-bottom:16px;">
                        <div style="font-size:0.8rem; color:var(--text-secondary);">Acceptance Probability</div>
                        <div id="nego-prob-display" style="font-size:2.5rem; font-weight:900; color:var(--accent-green);">85%</div>
                    </div>

                    <button id="btn-submit-nego" class="btn-primary" style="width:100%; padding:14px; font-size:1rem; font-weight:800;">SUBMIT OFFER</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('btn-close-nego').addEventListener('click', () => { document.getElementById('modal-negotiation').classList.remove('open'); });
    
    document.getElementById('nego-offer-salary').addEventListener('input', (e) => {
        document.getElementById('nego-salary-display').textContent = `$${parseFloat(e.target.value).toFixed(1)}M`;
        updateNegotiationProb();
    });
    
    document.getElementById('nego-offer-years').addEventListener('input', (e) => {
        document.getElementById('nego-years-display').textContent = `${e.target.value} Years`;
        updateNegotiationProb();
    });

    document.getElementById('btn-submit-nego').addEventListener('click', executeNegotiation);
}

function updateNegotiationProb() {
    if (!currentNegoContext) return;
    const offerSal = parseFloat(document.getElementById('nego-offer-salary').value);
    const offerYrs = parseInt(document.getElementById('nego-offer-years').value);
    const prob = calculateNegoProb(currentNegoContext.player, offerSal, offerYrs, currentNegoContext.isRenewal);
    
    const probDisplay = document.getElementById('nego-prob-display');
    probDisplay.textContent = `${prob}%`;
    if (prob >= 80) probDisplay.style.color = 'var(--accent-green)';
    else if (prob >= 50) probDisplay.style.color = 'var(--accent-orange)';
    else probDisplay.style.color = 'var(--accent-red)';
}

function calculateNegoProb(player, offerSal, offerYrs, isRenewal) {
    const age = player.age; const isStar = player.overall >= 83;
    let moneyWt, sucWt, durWt;

    // MATRIKS RASIO NORMAL
    if (age < 23) { moneyWt = 0.40; sucWt = 0.10; durWt = 0.50; } 
    else if (age >= 23 && age <= 27) { if (isStar) { moneyWt = 0.40; sucWt = 0.30; durWt = 0.30; } else { moneyWt = 0.50; sucWt = 0.20; durWt = 0.30; } } 
    else if (age >= 28 && age <= 33) { if (isStar) { moneyWt = 0.30; sucWt = 0.50; durWt = 0.20; } else { moneyWt = 0.40; sucWt = 0.30; durWt = 0.30; } } 
    else { if (isStar) { moneyWt = 0.20; sucWt = 0.50; durWt = 0.30; } else { moneyWt = 0.20; sucWt = 0.60; durWt = 0.20; } }

    const askSal = player.contract.currentSalary * (player.frustrationModifier || 1.0);
    const askYrs = Math.max(1, player.contract.yearsLeft || player.contract.totalYears || 2);

    // 🔥 THE GODFATHER OFFER: Jika ditawar >20% lebih mahal, pemain jadi serakah!
    if (offerSal >= askSal * 1.20) {
        // Ambil 70% dari hasrat Juara (sucWt) dan ubah menjadi hasrat Uang (moneyWt)
        let greedShift = sucWt * 0.70; 
        moneyWt += greedShift;
        sucWt -= greedShift;
    }

    // 1. Nilai Uang
    let moneyScore = (offerSal / askSal) * 100;

    // 2. Nilai Durasi (Revisi: Kontrak lebih lama dari yang diminta = Bonus!)
    let durScore = 100;
    if (offerYrs < askYrs) {
        durScore = 100 - ((askYrs - offerYrs) * 35); // Penalti berat jika durasi kependekan
    } else if (offerYrs > askYrs) {
        durScore = 100 + ((offerYrs - askYrs) * 15); // Bonus poin jika durasi dipanjangkan
    }

    // 3. Nilai Posisi Akhir / Status Tim
    let teamOvr = currentSelectedTeam.ovr;
    let sucScore = Math.max(0, Math.min(100, (teamOvr - 70) * 5)); // OVR 70 = 0, OVR 90 = 100
    if (currentSelectedTeam.gameplan === 'Contender') sucScore += 15;
    else if (currentSelectedTeam.gameplan === 'Rebuilding') sucScore -= 10;
    sucScore = Math.max(0, Math.min(100, sucScore));

    // KALKULASI TOTAL
    let totalProb = (moneyScore * moneyWt) + (sucScore * sucWt) + (durScore * durWt);
    if (isRenewal) totalProb += 15; // Bonus Loyalitas (Bird Rights)
    
    return Math.max(0, Math.min(100, Math.round(totalProb)));
}

function openNegotiationModal(player, isRenewal) {
    initNegotiationModal();
    const payroll = calculateTeamTotalPayroll(currentSelectedTeam);
    const maxCap = Math.max(0, currentSelectedTeam.salaryCap - payroll);
    
    let tierMin = 0.3; let tierMax = 50.0;
    const age = player.age; const ovr = player.overall; const isStar = ovr >= 83; 

    if (age < 23 || ovr < 65) { tierMin = 0.3; tierMax = 7.0; } 
    else if (age >= 23 && age <= 27) { if (isStar) { tierMin = 15.0; tierMax = 30.0; } else { tierMin = 1.0; tierMax = 10.0; } } 
    else if (age >= 28 && age <= 33) { if (isStar) { tierMin = 25.0; tierMax = 55.0; } else { tierMin = 3.0; tierMax = 12.0; } } 
    else if (age >= 34) { if (isStar) { tierMin = 0.3; tierMax = 25.0; } else { tierMin = 1.0; tierMax = 8.0; } }

    if (!isRenewal && maxCap < tierMin) { 
        alert(`❌ Not enough Cap Space!\n\nThis player's market value starts at a minimum of $${tierMin.toFixed(1)}M, but your team only has $${maxCap.toFixed(2)}M available.`); 
        return; 
    }

    currentNegoContext = { player, isRenewal, maxCap };
    
    const askSal = player.contract.currentSalary * (player.frustrationModifier || 1.0);
    const askYrs = Math.max(1, player.contract.yearsLeft || player.contract.totalYears || 2);
    
    document.getElementById('nego-player-name').textContent = player.fullName;
    document.getElementById('nego-player-meta').textContent = `OVR ${player.overall} | Age ${player.age} | ${isStar ? 'Star Player' : 'Role Player'}`;
    document.getElementById('nego-ask-terms').textContent = `$${askSal.toFixed(1)}M / ${askYrs} Yrs`;
    
    const salSlider = document.getElementById('nego-offer-salary');
    salSlider.min = tierMin; 

    // REVISI: Izinkan Overpay! Batas maksimal slider dinaikkan ke 150% dari harga minta pemain (asal Cap Space cukup)
    let absoluteMax = Math.max(tierMax, askSal * 1.5);
    
    if (isRenewal) {
        salSlider.max = absoluteMax.toFixed(1); 
    } else {
        salSlider.max = Math.min(absoluteMax, maxCap).toFixed(1); 
    }
    
    salSlider.value = Math.max(tierMin, Math.min(askSal, salSlider.max)).toFixed(1);
    
    const yrsSlider = document.getElementById('nego-offer-years');
    yrsSlider.min = 1;
    yrsSlider.max = 4; // Buka kunci durasi ke 4 tahun untuk semua pemain
    yrsSlider.value = Math.min(askYrs, 4);

    document.getElementById('nego-salary-display').textContent = `$${parseFloat(salSlider.value).toFixed(1)}M`;
    document.getElementById('nego-years-display').textContent = `${yrsSlider.value} Years`;
    
    updateNegotiationProb();
    document.getElementById('modal-negotiation').classList.add('open');
}

function executeNegotiation() {
    if (!currentNegoContext) return;
    const { player, isRenewal, maxCap } = currentNegoContext;
    
    const offerSal = parseFloat(document.getElementById('nego-offer-salary').value);
    const offerYrs = parseInt(document.getElementById('nego-offer-years').value);
    const prob = calculateNegoProb(player, offerSal, offerYrs, isRenewal);
    
    if (!isRenewal && offerSal > maxCap) {
        alert("❌ Your offer exceeds your available salary cap space!");
        return;
    }

    const roll = Math.random() * 100;
    document.getElementById('modal-negotiation').classList.remove('open');

    if (roll <= prob) {
        // --- DITERIMA (ACCEPTED) ---
        alert(`🤝 AGREEMENT REACHED!\n\n${player.fullName} has accepted your offer of $${offerSal.toFixed(1)}M for ${offerYrs} years.`);
        
        // Buat data kontrak baru
        let annualSalaries = []; let cur = offerSal;
        for (let yr = 0; yr < offerYrs; yr++) { annualSalaries.push(parseFloat(cur.toFixed(2))); }
        player.contract = { isRookieScale: false, type: "FLAT", totalYears: offerYrs, yearsLeft: offerYrs, baseSalary: offerSal, currentSalary: offerSal, annualSalaries };
        
        // Reset memori buruk pemain
        player.frustrationModifier = 1.0; 
        player.negoAttempts = 0; 
        
        // Pindahkan pemain ke Roster Utama Anda
        if (isRenewal) {
            const idx = currentSelectedTeam.expiringContracts.findIndex(p => p.id === player.id);
            if (idx > -1) currentSelectedTeam.expiringContracts.splice(idx, 1);
        } else {
            const idx = freeAgents.findIndex(p => p.id === player.id);
            if (idx > -1) freeAgents.splice(idx, 1);
        }

        // PANGGIL AI TURN HANYA 1 KALI SETELAH PEMAIN ANDA DIAMANKAN DARI PASAR!
        aiFreeAgencyTurn(2);

        currentSelectedTeam.roster.push(player);
        currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
        currentSelectedTeam.ovr = Math.round(currentSelectedTeam.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);
        
        if (isRenewal) renderRenewalTab(); else renderFreeAgentsTab();
        updateSidebarDynamicState();
        saveGame();

    } else {
        // --- DITOLAK (REJECTED) ---
        // Catat kegagalan dan tingkatkan batas frustrasi
        player.negoAttempts = (player.negoAttempts || 0) + 1;
        player.frustrationModifier = (player.frustrationModifier || 1.0) + 0.10; // Harga tuntutan naik 10%
        
        if (player.negoAttempts >= 4) {
            // BATAS KESABARAN HABIS (4 KALI GAGAL)
            if (isRenewal) {
                alert(`🚨 NEGOTIATIONS BROKE DOWN!\n\nAfter 4 failed attempts, ${player.fullName} felt completely disrespected. He has left the building and entered Free Agency!`);
                // Keluarkan dari antrean Renewal dan buang ke Free Agents
                const idx = currentSelectedTeam.expiringContracts.findIndex(p => p.id === player.id);
                if (idx > -1) {
                    currentSelectedTeam.expiringContracts.splice(idx, 1);
                    freeAgents.push(player);
                }
            } else {
                alert(`🚨 NEGOTIATIONS BROKE DOWN!\n\nAfter 4 failed attempts, ${player.fullName} cut off all talks with your franchise and signed with a rival team!`);
                // Keluarkan dari daftar Free Agents (Simulasi direkrut tim lain / hilang)
                const idx = freeAgents.findIndex(p => p.id === player.id);
                if (idx > -1) {
                    freeAgents.splice(idx, 1);
                }
            }
        } else {
            // MASIH ADA SISA KESEMPATAN
            const attemptsLeft = 4 - player.negoAttempts;
            alert(`❌ OFFER REJECTED!\n\n${player.fullName} felt the offer was disrespectful.\nHis asking price has increased!\n\n⚠️ CHANCES REMAINING: ${attemptsLeft}`);
        }
        
        // Render ulang layar dan simpan kondisi terkini
        if (isRenewal) renderRenewalTab(); else renderFreeAgentsTab();
        saveGame();
    }
}

// ============================================================
// 11. TRADE MACHINE UI & EXECUTION
// ============================================================
let tradeCartUser = [];
let tradeCartAI = [];
let currentAITeam = null;

function renderTradeTab() {
    const tabPane = document.getElementById('tab-content-generic');
    if (!tabPane || !currentSelectedTeam) return;
    
    if (genericTabTitle) genericTabTitle.textContent = "TRADE MACHINE";
    if (genericTabDesc) genericTabDesc.textContent = "Propose blockbusters. Max 5 items per side. Remember the 3-pick per season rule!";

    if (!currentAITeam) currentAITeam = activeLeagueData.find(t => t.id !== currentSelectedTeam.id);

    let userOutgoingSal = tradeCartUser.reduce((sum, item) => sum + (item.type === 'player' ? item.player.contract.currentSalary : 0), 0);
    let aiOutgoingSal = tradeCartAI.reduce((sum, item) => sum + (item.type === 'player' ? item.player.contract.currentSalary : 0), 0);

    let userCartValue = tradeCartUser.reduce((sum, item) => sum + calculateTradeValue(item, currentAITeam, currentSelectedTeam, currentSeasonNumber, activeLeagueData), 0);
    let aiCartValue = tradeCartAI.reduce((sum, item) => sum + calculateTradeValue(item, currentSelectedTeam, currentAITeam, currentSeasonNumber, activeLeagueData), 0);

    let html = `
        <div style="display:flex; gap:16px; margin-bottom:16px;">
            <!-- KOLOM KIRI (USER) -->
            <div style="flex:1; background:var(--bg-card); border-radius:8px; padding:16px; border:1px solid var(--accent-blue);">
                <h3 style="color:var(--accent-blue); margin-bottom:8px;">${currentSelectedTeam.name} (You)</h3>
                <div style="font-size:0.85rem; margin-bottom:16px;">Cap Space: $${Math.max(0, currentSelectedTeam.salaryCap - calculateTeamTotalPayroll(currentSelectedTeam)).toFixed(2)}M</div>
                
                <div style="min-height:100px; background:rgba(0,0,0,0.2); padding:8px; border-radius:6px; margin-bottom:16px; border:1px dashed var(--border-color);">
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:8px;">YOUR ASSETS TO TRADE (${tradeCartUser.length}/5)</div>
                    ${tradeCartUser.length === 0 ? '<div class="text-muted" style="text-align:center; font-size:0.8rem;">Cart is empty</div>' : tradeCartUser.map(item => `
                        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:6px; margin-bottom:4px; border-radius:4px; font-size:0.8rem;">
                            <span>${item.type === 'player' ? `<strong>${item.player.fullName}</strong> (${item.player.overall} OVR)` : `<strong>S${item.year} Round ${item.round} Pick</strong> (${item.originalTeam})`}</span>
                            <button class="btn-danger-text btn-remove-cart" data-side="user" data-id="${item.id}" style="border:none; background:none; cursor:pointer;">✕</button>
                        </div>
                    `).join('')}
                    <div style="margin-top:8px; font-size:0.8rem; text-align:right;">Total Outgoing Salary: <strong class="text-orange">$${userOutgoingSal.toFixed(1)}M</strong></div>
                </div>

                <div style="max-height: 300px; overflow-y: auto;">
                    ${renderAssetList(currentSelectedTeam, 'user', currentAITeam)}
                </div>
            </div>

            <!-- KOLOM KANAN (AI TARGET) -->
            <div style="flex:1; background:var(--bg-card); border-radius:8px; padding:16px; border:1px solid var(--accent-red);">
                
                <!-- PERBAIKAN DROPDOWN DI SINI -->
                <select id="trade-team-select" style="width:100%; padding:8px; background:var(--bg-surface); color:var(--text-primary); border:1px solid var(--border-color); border-radius:4px; margin-bottom:8px; cursor:pointer;">
                    ${activeLeagueData.filter(t => t.id !== currentSelectedTeam.id).map(t => `<option value="${t.id}" ${t.id === currentAITeam.id ? 'selected' : ''} style="background:var(--bg-card); color:#ffffff;">${t.name} (${t.gameplan})</option>`).join('')}
                </select>

                <div style="font-size:0.85rem; margin-bottom:16px;">Cap Space: $${Math.max(0, currentAITeam.salaryCap - calculateTeamTotalPayroll(currentAITeam)).toFixed(2)}M</div>

                <div style="min-height:100px; background:rgba(0,0,0,0.2); padding:8px; border-radius:6px; margin-bottom:16px; border:1px dashed var(--border-color);">
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:8px;">TARGET ASSETS (${tradeCartAI.length}/5)</div>
                    ${tradeCartAI.length === 0 ? '<div class="text-muted" style="text-align:center; font-size:0.8rem;">Cart is empty</div>' : tradeCartAI.map(item => `
                        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:6px; margin-bottom:4px; border-radius:4px; font-size:0.8rem;">
                            <span>${item.type === 'player' ? `<strong>${item.player.fullName}</strong> (${item.player.overall} OVR)` : `<strong>${item.year} Round ${item.round} Pick</strong> (${item.originalTeam})`}</span>
                            <button class="btn-danger-text btn-remove-cart" data-side="ai" data-id="${item.id}" style="border:none; background:none; cursor:pointer;">✕</button>
                        </div>
                    `).join('')}
                    <div style="margin-top:8px; font-size:0.8rem; text-align:right;">Total Incoming Salary: <strong class="text-orange">$${aiOutgoingSal.toFixed(1)}M</strong></div>
                </div>

                <div style="max-height: 300px; overflow-y: auto;">
                    ${renderAssetList(currentAITeam, 'ai', currentSelectedTeam)}
                </div>
            </div>
        </div>

        <!-- TRADE STATUS BAR -->
        <div style="background:var(--bg-card); padding:16px; border-radius:8px; text-align:center;">
            <div style="display:flex; justify-content:space-between; margin-bottom:16px;">
                <div>Your Offer Value: <strong style="font-size:1.2rem; color:var(--accent-blue);">${userCartValue}</strong></div>
                <div>Target Value: <strong style="font-size:1.2rem; color:var(--accent-red);">${aiCartValue}</strong></div>
            </div>
            <button id="btn-propose-trade" class="btn-primary" style="padding:14px 32px; font-size:1.1rem; font-weight:800;" ${(tradeCartUser.length === 0 && tradeCartAI.length === 0) ? 'disabled' : ''}>PROPOSE TRADE</button>
        </div>
    `;

    tabPane.innerHTML = html;

    document.getElementById('trade-team-select').addEventListener('change', (e) => {
        currentAITeam = activeLeagueData.find(t => t.id === parseInt(e.target.value));
        tradeCartAI = []; tradeCartUser = []; renderTradeTab();
    });

    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => { handleAddToCart(e.target.dataset.side, e.target.dataset.type, e.target.dataset.id); });
    });

    document.querySelectorAll('.btn-remove-cart').forEach(btn => {
        btn.addEventListener('click', (e) => { handleRemoveFromCart(e.target.dataset.side, e.target.dataset.id); });
    });

    document.getElementById('btn-propose-trade').addEventListener('click', executeTradeProposal);
}

function renderAssetList(team, side, evaluatingTeam) {
    let html = `<div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px; font-weight:bold;">PLAYERS</div>`;
    let players = [...team.roster].sort((a,b) => b.overall - a.overall);
    
    players.forEach(p => {
        const inCart = (side === 'user' ? tradeCartUser : tradeCartAI).some(item => item.id === p.id && item.type === 'player');
        if (inCart) return;

        p.peakPotential = p.peakPotential || Math.max(p.overall, Math.min(99, p.overall + 8));
        let liveValue = calculateTradeValue({type: 'player', player: p}, evaluatingTeam, team, currentSeasonNumber, activeLeagueData);
        
        let isUntouchable = p.age < 24 && p.peakPotential >= 95;
        let nameTag = `<strong>${p.fullName}</strong>`;
        if (isUntouchable) nameTag += ` <span title="Untouchable Player (Needs 90+ OVR or Top 3 Pick)" style="font-size:0.85rem; cursor:help;">🔒</span>`;

        html += `
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.02); padding:8px; margin-bottom:4px; border-radius:4px; border-left:3px solid ${p.overall >= 83 ? 'var(--accent-yellow)' : 'var(--text-muted)'};">
                <div>
                    <div style="font-size:0.85rem;">${nameTag} <span style="font-size:0.7rem; color:var(--text-muted);">${p.age}yrs | $${p.contract.currentSalary.toFixed(1)}M</span></div>
                    <div style="font-size:0.7rem; color:var(--accent-green);">Val: ${liveValue} ⚡</div>
                </div>
                <button class="btn-success btn-add-cart" data-side="${side}" data-type="player" data-id="${p.id}" style="padding:4px 8px; font-size:0.7rem;">+ ADD</button>
            </div>
        `;
    });

    html += `<div style="font-size:0.75rem; color:var(--text-secondary); margin-top:12px; margin-bottom:4px; font-weight:bold;">DRAFT PICKS</div>`;
    if (team.draftPicks) {
        team.draftPicks.forEach(pick => {
            const inCart = (side === 'user' ? tradeCartUser : tradeCartAI).some(item => item.id === pick.id && item.type === 'pick');
            if (inCart) return;

            let liveValue = calculateTradeValue({type: 'pick', ...pick}, evaluatingTeam, team, currentSeasonNumber, activeLeagueData);
            
            // LOGIKA PROYEKSI PICK (Pick 1 sampai 30)
            let rank = getTeamRank(pick.originalTeam, activeLeagueData);
            let projPick = pick.round === 1 ? (31 - rank) : (61 - rank); 
            let estText = pick.year === currentSeasonNumber ? `Proj: Pick #${projPick}` : `Est: Pick #${projPick}`;

            html += `
                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.02); padding:8px; margin-bottom:4px; border-radius:4px; border-left:3px solid var(--accent-blue);">
                    <div>
                        <div style="font-size:0.85rem;"><strong>Season ${pick.year} Round ${pick.round} Pick</strong></div>
                        <div style="font-size:0.7rem; color:var(--text-muted);">From ${pick.originalTeam} <span style="color:var(--accent-orange); font-weight:bold; margin-left:4px;">(${estText})</span></div>
                        <div style="font-size:0.7rem; color:var(--accent-green);">Val: ${liveValue} ⚡</div>
                    </div>
                    <button class="btn-success btn-add-cart" data-side="${side}" data-type="pick" data-id="${pick.id}" style="padding:4px 8px; font-size:0.7rem;">+ ADD</button>
                </div>
            `;
        });
    }
    return html;
}

function handleAddToCart(side, type, id) {
    let cart = side === 'user' ? tradeCartUser : tradeCartAI;
    let team = side === 'user' ? currentSelectedTeam : currentAITeam;
    
    if (cart.length >= 5) { alert("❌ Trade limit reached! Max 5 items per side."); return; }

    if (type === 'player') {
        let player = team.roster.find(p => p.id === parseInt(id));
        cart.push({ id: player.id, type: 'player', player: player });
    } else if (type === 'pick') {
        let pick = team.draftPicks.find(p => p.id === parseInt(id));
        let sameYearPicksCount = cart.filter(item => item.type === 'pick' && item.year === pick.year).length;
        if (sameYearPicksCount >= 3) {
            alert(`❌ The League blocks this move!\nYou cannot trade more than 3 draft picks from the same season (${pick.year}) in a single transaction.`);
            return;
        }
        cart.push({ id: pick.id, type: 'pick', ...pick });
    }
    renderTradeTab();
}

function handleRemoveFromCart(side, id) {
    if (side === 'user') tradeCartUser = tradeCartUser.filter(item => item.id !== parseInt(id));
    else tradeCartAI = tradeCartAI.filter(item => item.id !== parseInt(id));
    renderTradeTab();
}

// // --- EKSEKUSI TRADE & KEPUTUSAN AI ---
// function executeTradeProposal() {
//     try {
//         if (tradeCartUser.length === 0 && tradeCartAI.length === 0) return; 

//         let userCartValue = tradeCartUser.reduce((sum, item) => sum + calculateTradeValue(item, currentAITeam, currentSelectedTeam, currentSeasonNumber, activeLeagueData), 0);
//         let aiCartValue = tradeCartAI.reduce((sum, item) => sum + calculateTradeValue(item, currentSelectedTeam, currentAITeam, currentSeasonNumber, activeLeagueData), 0);

//         let userIncomingPlayers = tradeCartAI.filter(i => i.type === 'player').length;
//         let userOutgoingPlayers = tradeCartUser.filter(i => i.type === 'player').length;

//         if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers > 18) { alert("❌ This trade makes your roster exceed 18 players!"); return; }
//         if (currentAITeam.roster.length + userOutgoingPlayers - userIncomingPlayers > 18) { alert(`❌ AI Refuses: This trade makes the ${currentAITeam.name} roster exceed 18 players.`); return; }

//         if (currentSeasonDay < 241) {
//             if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers < 12) { alert("❌ This trade drops your roster below the 12 player minimum!"); return; }
//             if (currentAITeam.roster.length + userOutgoingPlayers - userIncomingPlayers < 12) { alert(`❌ AI Refuses: This trade drops the ${currentAITeam.name} roster below the 12 player minimum.`); return; }
//         }

//         // 2. ATURAN THE UNTOUCHABLES (POT 95++, Umur <24)
//         let aiHasUntouchable = tradeCartAI.some(i => i.type === 'player' && i.player.age < 24 && (i.player.peakPotential || i.player.overall) >= 95);
//         if (aiHasUntouchable) {
//             let userHasMvp = tradeCartUser.some(i => i.type === 'player' && i.player.overall >= 88);
            
//             let userHasTopPick = false;
//             let bestPickRank = 0;
            
//             tradeCartUser.forEach(i => {
//                 if (i.type === 'pick' && parseInt(i.round) === 1) {
//                     let rank = getTeamRank(i.originalTeam, activeLeagueData);
//                     let projPickNo = 31 - rank; 
//                     if (projPickNo <= 5) userHasTopPick = true;
                    
//                     if (bestPickRank === 0 || projPickNo < bestPickRank) {
//                         bestPickRank = projPickNo;
//                     }
//                 }
//             });
            
//             if (!userHasMvp && !userHasTopPick) {
//                 let msg = `🚨 BLOCKBUSTER REJECTED!\n\nAI GM: "Pemain ini (🔒) adalah calon legenda franchise kami. Kami TIDAK AKAN melepasnya!"\n\nSyarat menembus gembok Untouchable:\n1. Pemain Bintang (Minimal 88 OVR)\nATAU\n2. Draft Pick Top 5 (Urutan 1 sampai 5)\n\n`;
//                 if (bestPickRank > 0) {
//                     msg += `❌ Pick terbaik Anda diproyeksikan jatuh di urutan #${bestPickRank}. Masih kurang tinggi!`;
//                 } else {
//                     msg += `❌ Anda tidak menawarkan Pick Ronde 1 sama sekali!`;
//                 }
//                 alert(msg);
//                 return;
//             }
//         }

//         // 3. AI DECISION & COUNTER OFFER LOGIC
//         let deficit = aiCartValue - userCartValue;

//         if (deficit <= 1500) {
//             alert(`🤝 TRADE ACCEPTED!\n\nThe ${currentAITeam.name} have agreed to your proposal!`);
//             finalizeTrade();
//         } else {
//             if (deficit <= 3000) alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "Tawaran Anda nyaris sempurna. Tambahkan aset kecil (kurang ${deficit} Poin) dan kita sepakat."`);
//             else if (deficit <= 5500) alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "Kami suka beberapa pemain Anda, tapi nilainya masih kurang. Tambahkan Pick atau pemain lumayan (kurang ${deficit} Poin)."`);
//             else alert(`❌ TRADE REJECTED!\n\n${currentAITeam.name} GM: "Tawaran ini sangat merugikan kami. Jangan buang-buang waktu saya (kurang ${deficit} Poin)."`);
//         }
//     } catch (error) {
//         console.error("Trade Execution Error:", error);
//         alert("⚠️ System Error: Unable to process the trade. Please check the browser console for details.");
//     }
// }

// // Fungsi Pemindahan Aset sesungguhnya (Dipanggil jika Trade Gol)
// function finalizeTrade() {
//     try {
//         tradeCartUser.filter(i => i.type === 'player').forEach(item => {
//             let pIndex = currentSelectedTeam.roster.findIndex(p => p.id === item.id);
//             if (pIndex > -1) {
//                 let player = currentSelectedTeam.roster.splice(pIndex, 1)[0];
//                 ['PG', 'SG', 'SF', 'PF', 'C'].forEach(pos => {
//                     if (currentSelectedTeam.lineup.starters[pos] === player.id) currentSelectedTeam.lineup.starters[pos] = null;
//                     if (currentSelectedTeam.lineup.bench[pos] === player.id) currentSelectedTeam.lineup.bench[pos] = null;
//                 });
//                 if (currentSelectedTeam.starPower[0] === player.id) currentSelectedTeam.starPower[0] = null;
//                 if (currentSelectedTeam.starPower[1] === player.id) currentSelectedTeam.starPower[1] = null;
//                 currentAITeam.roster.push(player);
//             }
//         });

//         tradeCartAI.filter(i => i.type === 'player').forEach(item => {
//             let pIndex = currentAITeam.roster.findIndex(p => p.id === item.id);
//             if (pIndex > -1) {
//                 let player = currentAITeam.roster.splice(pIndex, 1)[0];
//                 ['PG', 'SG', 'SF', 'PF', 'C'].forEach(pos => {
//                     if (currentAITeam.lineup.starters[pos] === player.id) currentAITeam.lineup.starters[pos] = null;
//                     if (currentAITeam.lineup.bench[pos] === player.id) currentAITeam.lineup.bench[pos] = null;
//                 });
//                 if (currentAITeam.starPower[0] === player.id) currentAITeam.starPower[0] = null;
//                 if (currentAITeam.starPower[1] === player.id) currentAITeam.starPower[1] = null;
//                 currentSelectedTeam.roster.push(player);
//             }
//         });

//         tradeCartUser.filter(i => i.type === 'pick').forEach(item => {
//             let pIndex = currentSelectedTeam.draftPicks.findIndex(p => p.id === item.id);
//             if (pIndex > -1) currentAITeam.draftPicks.push(currentSelectedTeam.draftPicks.splice(pIndex, 1)[0]);
//         });

//         tradeCartAI.filter(i => i.type === 'pick').forEach(item => {
//             let pIndex = currentAITeam.draftPicks.findIndex(p => p.id === item.id);
//             if (pIndex > -1) currentSelectedTeam.draftPicks.push(currentAITeam.draftPicks.splice(pIndex, 1)[0]);
//         });

//         currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
//         currentAITeam.roster.sort((a,b) => b.overall - a.overall);
        
//         let userTop8 = currentSelectedTeam.roster.slice(0, 8);
//         currentSelectedTeam.ovr = userTop8.length > 0 ? Math.round(userTop8.reduce((acc, pl) => acc + pl.overall, 0) / userTop8.length) : 40;
        
//         let aiTop8 = currentAITeam.roster.slice(0, 8);
//         currentAITeam.ovr = aiTop8.length > 0 ? Math.round(aiTop8.reduce((acc, pl) => acc + pl.overall, 0) / aiTop8.length) : 40;

//         tradeCartUser = [];
//         tradeCartAI = [];
        
//         saveGame();
//         renderTradeTab(); 
//     } catch (e) {
//         console.error("Finalize Trade Error:", e);
//         alert("⚠️ Pemindahan pemain gagal! Hubungi tim developer.");
//     }
// }

// // --- MANAJEMEN KERANJANG TRADE ---
// function handleAddToCart(side, type, id) {
//     let cart = side === 'user' ? tradeCartUser : tradeCartAI;
//     let team = side === 'user' ? currentSelectedTeam : currentAITeam;
    
//     if (cart.length >= 5) { alert("❌ Trade limit reached! Max 5 items per side."); return; }

//     if (type === 'player') {
//         let player = team.roster.find(p => p.id === parseInt(id));
//         cart.push({ id: player.id, type: 'player', player: player });
//     } else if (type === 'pick') {
//         let pick = team.draftPicks.find(p => p.id === parseInt(id));
//         let sameYearPicksCount = cart.filter(item => item.type === 'pick' && item.year === pick.year).length;
//         if (sameYearPicksCount >= 3) {
//             alert(`❌ The League blocks this move!\nYou cannot trade more than 3 draft picks from the same season (${pick.year}) in a single transaction.`);
//             return;
//         }
//         cart.push({ id: pick.id, type: 'pick', ...pick });
//     }
//     renderTradeTab();
// }

// function handleRemoveFromCart(side, id) {
//     if (side === 'user') tradeCartUser = tradeCartUser.filter(item => item.id !== parseInt(id));
//     else tradeCartAI = tradeCartAI.filter(item => item.id !== parseInt(id));
//     renderTradeTab();
// }

// Helper: Ambil Peringkat Tim (Berdasarkan Win/Loss & OVR)
function getTeamRank(teamName, leagueData) {
    let sorted = [...leagueData].sort((a,b) => (b.wins - a.wins) || (a.losses - b.losses) || (b.ovr - a.ovr));
    // REVISI: Cocokkan dengan t.name karena originalTeam menggunakan nama lengkap (misal: "Warriors")
    return sorted.findIndex(t => t.name === teamName) + 1;
}
// --- EKSEKUSI TRADE & KEPUTUSAN AI ---
function executeTradeProposal() {
    let userOutgoingSal = tradeCartUser.reduce((sum, item) => sum + (item.type === 'player' ? item.player.contract.currentSalary : 0), 0);
    let aiOutgoingSal = tradeCartAI.reduce((sum, item) => sum + (item.type === 'player' ? item.player.contract.currentSalary : 0), 0);
    
    let userCartValue = tradeCartUser.reduce((sum, item) => sum + calculateTradeValue(item, currentAITeam, currentSelectedTeam), 0);
    let aiCartValue = tradeCartAI.reduce((sum, item) => sum + calculateTradeValue(item, currentSelectedTeam, currentAITeam), 0);

    // 1. VALIDASI ROSTER SIZE
    let userIncomingPlayers = tradeCartAI.filter(i => i.type === 'player').length;
    let userOutgoingPlayers = tradeCartUser.filter(i => i.type === 'player').length;
    let aiIncomingPlayers = userOutgoingPlayers;
    let aiOutgoingPlayers = userIncomingPlayers;

    if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers > 18) { alert("❌ This trade makes your roster exceed 18 players!"); return; }
    if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers < 12) { alert("❌ This trade drops your roster below the 12 player minimum!"); return; }
    if (currentAITeam.roster.length + aiIncomingPlayers - aiOutgoingPlayers > 18) { alert(`❌ AI Refuses: This trade makes the ${currentAITeam.name} roster exceed 18 players.`); return; }

    // 2. ATURAN THE UNTOUCHABLES (POT 95++, Umur <24)
    let aiHasUntouchable = tradeCartAI.some(i => i.type === 'player' && i.player.age < 24 && i.player.peakPotential >= 95);
    if (aiHasUntouchable) {
        let userHasMvp = tradeCartUser.some(i => i.type === 'player' && i.player.overall >= 90);
        let userHasTop3Pick = tradeCartUser.some(i => i.type === 'pick' && getTeamRank(i.originalTeam) >= 28);
        
        if (!userHasMvp && !userHasTop3Pick) {
            alert(`🚨 BLOCKBUSTER REJECTED!\n\n${currentAITeam.name} GM: "You are asking for our franchise cornerstone.\nWe will NOT trade him unless you include an MVP-caliber player (90+ OVR) or a projected Top 3 Draft Pick!"`);
            return;
        }
    }

    // 3. AI DECISION & COUNTER OFFER LOGIC
    let valueDiff = userCartValue - aiCartValue;

    if (valueDiff >= 0) {
        // AI SETUJU! Lakukan pemindahan Aset
        alert(`🤝 TRADE ACCEPTED!\n\nThe ${currentAITeam.name} have agreed to your proposal!`);
        finalizeTrade();
    } else {
        // AI MENOLAK
        let deficit = Math.abs(valueDiff);
        
        // Counter Offer Logic
        if (deficit <= 1000) {
            alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "We are very close to a deal. If you throw in a 2nd Round Draft Pick, we have an agreement."`);
        } else if (deficit <= 3000) {
            alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "We like some pieces here, but you need to sweeten the deal. Add a 1st Round Pick or a solid Role Player to make it happen."`);
        } else {
            alert(`❌ TRADE REJECTED!\n\n${currentAITeam.name} GM: "This offer is completely insulting. We are hanging up the phone."`);
        }
    }
}

// Fungsi Pemindahan Aset sesungguhnya (Dipanggil jika Trade Gol)
function finalizeTrade() {
    // A. Pindahkan Pemain dari User ke AI
    tradeCartUser.filter(i => i.type === 'player').forEach(item => {
        let pIndex = currentSelectedTeam.roster.findIndex(p => p.id === item.id);
        let player = currentSelectedTeam.roster.splice(pIndex, 1)[0];
        currentAITeam.roster.push(player);
    });

    // B. Pindahkan Pemain dari AI ke User
    tradeCartAI.filter(i => i.type === 'player').forEach(item => {
        let pIndex = currentAITeam.roster.findIndex(p => p.id === item.id);
        let player = currentAITeam.roster.splice(pIndex, 1)[0];
        currentSelectedTeam.roster.push(player);
    });

    // C. Pindahkan Pick dari User ke AI
    tradeCartUser.filter(i => i.type === 'pick').forEach(item => {
        let pIndex = currentSelectedTeam.draftPicks.findIndex(p => p.id === item.id);
        let pick = currentSelectedTeam.draftPicks.splice(pIndex, 1)[0];
        currentAITeam.draftPicks.push(pick);
    });

    // D. Pindahkan Pick dari AI ke User
    tradeCartAI.filter(i => i.type === 'pick').forEach(item => {
        let pIndex = currentAITeam.draftPicks.findIndex(p => p.id === item.id);
        let pick = currentAITeam.draftPicks.splice(pIndex, 1)[0];
        currentSelectedTeam.draftPicks.push(pick);
    });

    // Rapikan Roster & Reset
    currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
    currentAITeam.roster.sort((a,b) => b.overall - a.overall);
    currentSelectedTeam.ovr = Math.round(currentSelectedTeam.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);
    currentAITeam.ovr = Math.round(currentAITeam.roster.slice(0, 8).reduce((acc, pl) => acc + pl.overall, 0) / 8);

    tradeCartUser = [];
    tradeCartAI = [];
    
    saveGame();
    renderTradeTab(); // Render ulang dengan roster baru
}

function handleAddToCart(side, type, id) {
    let cart = side === 'user' ? tradeCartUser : tradeCartAI;
    let team = side === 'user' ? currentSelectedTeam : currentAITeam;
    
    if (cart.length >= 5) { alert("❌ Trade limit reached! Max 5 items per side."); return; }

    if (type === 'player') {
        let player = team.roster.find(p => p.id === parseInt(id));
        cart.push({ id: player.id, type: 'player', player: player });
    } else if (type === 'pick') {
        let pick = team.draftPicks.find(p => p.id === parseInt(id));
        let sameYearPicksCount = cart.filter(item => item.type === 'pick' && item.year === pick.year).length;
        if (sameYearPicksCount >= 3) {
            alert(`❌ The League blocks this move!\nYou cannot trade more than 3 draft picks from the same season (${pick.year}) in a single transaction.`);
            return;
        }
        cart.push({ id: pick.id, type: 'pick', ...pick });
    }
    renderTradeTab();
}

function handleRemoveFromCart(side, id) {
    if (side === 'user') tradeCartUser = tradeCartUser.filter(item => item.id !== parseInt(id));
    else tradeCartAI = tradeCartAI.filter(item => item.id !== parseInt(id));
    renderTradeTab();
}

// --- EKSEKUSI TRADE & KEPUTUSAN AI ---
function executeTradeProposal() {
    try {
        if (tradeCartUser.length === 0 && tradeCartAI.length === 0) return; 

        let userCartValue = tradeCartUser.reduce((sum, item) => sum + calculateTradeValue(item, currentAITeam, currentSelectedTeam, currentSeasonNumber, activeLeagueData), 0);
        let aiCartValue = tradeCartAI.reduce((sum, item) => sum + calculateTradeValue(item, currentSelectedTeam, currentAITeam, currentSeasonNumber, activeLeagueData), 0);

        let userIncomingPlayers = tradeCartAI.filter(i => i.type === 'player').length;
        let userOutgoingPlayers = tradeCartUser.filter(i => i.type === 'player').length;

        if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers > 18) { alert("❌ This trade makes your roster exceed 18 players!"); return; }
        if (currentAITeam.roster.length + userOutgoingPlayers - userIncomingPlayers > 18) { alert(`❌ AI Refuses: This trade makes the ${currentAITeam.name} roster exceed 18 players.`); return; }

        if (currentSeasonDay < 241) {
            if (currentSelectedTeam.roster.length + userIncomingPlayers - userOutgoingPlayers < 12) { alert("❌ This trade drops your roster below the 12 player minimum!"); return; }
            if (currentAITeam.roster.length + userOutgoingPlayers - userIncomingPlayers < 12) { alert(`❌ AI Refuses: This trade drops the ${currentAITeam.name} roster below the 12 player minimum.`); return; }
        }

        // 2. ATURAN THE UNTOUCHABLES (POT 95++, Umur <24)
        let aiHasUntouchable = tradeCartAI.some(i => i.type === 'player' && i.player.age < 24 && (i.player.peakPotential || i.player.overall) >= 95);
        if (aiHasUntouchable) {
            let userHasMvp = tradeCartUser.some(i => i.type === 'player' && i.player.overall >= 88);
            
            let userHasTopPick = false;
            let bestPickRank = 0;
            
            tradeCartUser.forEach(i => {
                if (i.type === 'pick' && parseInt(i.round) === 1) {
                    let rank = getTeamRank(i.originalTeam, activeLeagueData);
                    let projPickNo = 31 - rank; 
                    if (projPickNo <= 5) userHasTopPick = true;
                    
                    if (bestPickRank === 0 || projPickNo < bestPickRank) {
                        bestPickRank = projPickNo;
                    }
                }
            });
            
            if (!userHasMvp && !userHasTopPick) {
                let msg = `🚨 BLOCKBUSTER REJECTED!\n\nAI GM: "Pemain ini (🔒) adalah calon legenda franchise kami. Kami TIDAK AKAN melepasnya!"\n\nSyarat menembus gembok Untouchable:\n1. Pemain Bintang (Minimal 88 OVR)\nATAU\n2. Draft Pick Top 5 (Urutan 1 sampai 5)\n\n`;
                if (bestPickRank > 0) {
                    msg += `❌ Pick terbaik Anda diproyeksikan jatuh di urutan #${bestPickRank}. Masih kurang tinggi!`;
                } else {
                    msg += `❌ Anda tidak menawarkan Pick Ronde 1 sama sekali!`;
                }
                alert(msg);
                return;
            }
        }

        // 3. AI DECISION & COUNTER OFFER LOGIC
        let deficit = aiCartValue - userCartValue;

        if (deficit <= 1500) {
            alert(`🤝 TRADE ACCEPTED!\n\nThe ${currentAITeam.name} have agreed to your proposal!`);
            finalizeTrade();
        } else {
            if (deficit <= 3000) alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "Tawaran Anda nyaris sempurna. Tambahkan aset kecil (kurang ${deficit} Poin) dan kita sepakat."`);
            else if (deficit <= 5500) alert(`💬 COUNTER OFFER!\n\n${currentAITeam.name} GM: "Kami suka beberapa pemain Anda, tapi nilainya masih kurang. Tambahkan Pick atau pemain lumayan (kurang ${deficit} Poin)."`);
            else alert(`❌ TRADE REJECTED!\n\n${currentAITeam.name} GM: "Tawaran ini sangat merugikan kami. Jangan buang-buang waktu saya (kurang ${deficit} Poin)."`);
        }
    } catch (error) {
        console.error("Trade Execution Error:", error);
        alert("⚠️ System Error: Unable to process the trade. Please check the browser console for details.");
    }
}

function finalizeTrade() {
    try {
        tradeCartUser.filter(i => i.type === 'player').forEach(item => {
            let pIndex = currentSelectedTeam.roster.findIndex(p => p.id === item.id);
            if (pIndex > -1) {
                let player = currentSelectedTeam.roster.splice(pIndex, 1)[0];
                ['PG', 'SG', 'SF', 'PF', 'C'].forEach(pos => {
                    if (currentSelectedTeam.lineup.starters[pos] === player.id) currentSelectedTeam.lineup.starters[pos] = null;
                    if (currentSelectedTeam.lineup.bench[pos] === player.id) currentSelectedTeam.lineup.bench[pos] = null;
                });
                if (currentSelectedTeam.starPower[0] === player.id) currentSelectedTeam.starPower[0] = null;
                if (currentSelectedTeam.starPower[1] === player.id) currentSelectedTeam.starPower[1] = null;
                currentAITeam.roster.push(player);
            }
        });

        tradeCartAI.filter(i => i.type === 'player').forEach(item => {
            let pIndex = currentAITeam.roster.findIndex(p => p.id === item.id);
            if (pIndex > -1) {
                let player = currentAITeam.roster.splice(pIndex, 1)[0];
                ['PG', 'SG', 'SF', 'PF', 'C'].forEach(pos => {
                    if (currentAITeam.lineup.starters[pos] === player.id) currentAITeam.lineup.starters[pos] = null;
                    if (currentAITeam.lineup.bench[pos] === player.id) currentAITeam.lineup.bench[pos] = null;
                });
                if (currentAITeam.starPower[0] === player.id) currentAITeam.starPower[0] = null;
                if (currentAITeam.starPower[1] === player.id) currentAITeam.starPower[1] = null;
                currentSelectedTeam.roster.push(player);
            }
        });

        tradeCartUser.filter(i => i.type === 'pick').forEach(item => {
            let pIndex = currentSelectedTeam.draftPicks.findIndex(p => p.id === item.id);
            if (pIndex > -1) currentAITeam.draftPicks.push(currentSelectedTeam.draftPicks.splice(pIndex, 1)[0]);
        });

        tradeCartAI.filter(i => i.type === 'pick').forEach(item => {
            let pIndex = currentAITeam.draftPicks.findIndex(p => p.id === item.id);
            if (pIndex > -1) currentSelectedTeam.draftPicks.push(currentAITeam.draftPicks.splice(pIndex, 1)[0]);
        });

        currentSelectedTeam.roster.sort((a,b) => b.overall - a.overall);
        currentAITeam.roster.sort((a,b) => b.overall - a.overall);
        
        let userTop8 = currentSelectedTeam.roster.slice(0, 8);
        currentSelectedTeam.ovr = userTop8.length > 0 ? Math.round(userTop8.reduce((acc, pl) => acc + pl.overall, 0) / userTop8.length) : 40;
        
        let aiTop8 = currentAITeam.roster.slice(0, 8);
        currentAITeam.ovr = aiTop8.length > 0 ? Math.round(aiTop8.reduce((acc, pl) => acc + pl.overall, 0) / aiTop8.length) : 40;

        tradeCartUser = [];
        tradeCartAI = [];
        
        saveGame();
        renderTradeTab(); 
    } catch (e) {
        console.error("Finalize Trade Error:", e);
        alert("⚠️ Pemindahan pemain gagal! Hubungi tim developer.");
    }
}

// ============================================================
// SYSTEM BOOT (Memulai Aplikasi)
// ============================================================
renderSaveSlots();