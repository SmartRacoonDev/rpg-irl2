// ╔══════════════════════════════════════════════════════╗
// ║  MODULE QUÊTES — Journalières + Requêtes Secondaires ║
// ╚══════════════════════════════════════════════════════╝
function Random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const dailyGoalsPool = {
    force:      ["100 Flexions de combat (+2 FOR)","Soulever des rochers de mana (+4 FOR)","Sprint avec poids lestés (+3 FOR)"],
    vitesse:    ["10km de sprint en forêt (+2 VIT)","Esquive d'obstacles magiques (+3 VIT)","Traversée de portails instables (+4 VIT)"],
    intelligence:["Méditation sous la cascade de mana (+2 INT)","Canalisation d'énergie psychique (+4 INT)","Étude des runes du Système (+3 INT)"],
    endurance:  ["Gainage de guerre 20 min (+2 END)","Marche en armure lestée (+3 END)","Survie en zone de mana dense (+4 END)"],
    perception: ["Traque sensorielle 20 min (+2 PER)","Lecture des flux de mana (+3 PER)"]
};

// ╔══════════════════════════════════════════════════════════════════════╗
// ║  REQUÊTES SECONDAIRES — PERSONNALISE CE POOL ICI                     ║
// ║  Rotation automatique toutes les 4h parmi cette liste                ║
// ║  5 requêtes affichées en même temps                                   ║
// ║  Format : { text, stat, val, xp, gold }                              ║
// ║  stat = "force" | "vitesse" | "intelligence" | "endurance" | "perception" ║
// ╚══════════════════════════════════════════════════════════════════════╝
SUB_QUESTS_POOL_COMPLET = [
    // ── RANG G ──
    {rang:"G", text:"Effectuer 1 pompe",                    stat:"force",       val:0, xp:5,   gold:10},
    {rang:"G", text:"Effectuer 3 abdos",                    stat:"force",       val:0, xp:5,   gold:10},
    {rang:"G", text:"Tenir 10 sec de gainage",              stat:"endurance",   val:0, xp:5,   gold:10},
    {rang:"G", text:"Faire 5 squats",                       stat:"endurance",   val:0, xp:5,   gold:10},
    {rang:"G", text:"Marcher 500m",                         stat:"vitesse",     val:0, xp:5,   gold:10},
    {rang:"G", text:"Sprinter 10m",                         stat:"vitesse",     val:0, xp:5,   gold:10},

    // ── RANG F ──
    {rang:"F", text:"Effectuer 5 pompes",                   stat:"force",       val:0, xp:15,  gold:25},
    {rang:"F", text:"Effectuer 10 abdos",                   stat:"force",       val:0, xp:15,  gold:25},
    {rang:"F", text:"Tenir 20 sec de gainage",              stat:"endurance",   val:0, xp:15,  gold:25},
    {rang:"F", text:"Effectuer 10 squats",                  stat:"endurance",   val:0, xp:15,  gold:25},
    {rang:"F", text:"Marcher 1km",                          stat:"vitesse",     val:0, xp:15,  gold:25},
    {rang:"F", text:"Sprinter 20m",                         stat:"vitesse",     val:0, xp:15,  gold:25},

    // ── RANG E ──
    {rang:"E", text:"Effectuer 10 pompes",                  stat:"force",       val:0, xp:30,  gold:50},
    {rang:"E", text:"Effectuer 20 abdos",                   stat:"force",       val:0, xp:30,  gold:50},
    {rang:"E", text:"Tenir 40 sec de gainage",              stat:"endurance",   val:0, xp:30,  gold:50},
    {rang:"E", text:"Effectuer 20 squats",                  stat:"endurance",   val:0, xp:30,  gold:50},
    {rang:"E", text:"Courir 1km",                           stat:"vitesse",     val:0, xp:30,  gold:50},
    {rang:"E", text:"Sprinter 50m",                         stat:"vitesse",     val:0, xp:30,  gold:50},

    // ── RANG D ──
    {rang:"D", text:"Effectuer 20 pompes en 1 série",       stat:"force",       val:1, xp:50,  gold:80},
    {rang:"D", text:"Effectuer 30 abdos",                   stat:"force",       val:0, xp:50,  gold:80},
    {rang:"D", text:"Tenir 1 min de gainage",               stat:"endurance",   val:1, xp:50,  gold:80},
    {rang:"D", text:"Effectuer 30 squats",                  stat:"endurance",   val:0, xp:50,  gold:80},
    {rang:"D", text:"Courir 2km",                           stat:"vitesse",     val:1, xp:50,  gold:80},
    {rang:"D", text:"Sprinter 100m",                        stat:"vitesse",     val:0, xp:50,  gold:80},

    // ── RANG C ──
    {rang:"C", text:"Effectuer 30 pompes en 1 série",       stat:"force",       val:1, xp:80,  gold:120},
    {rang:"C", text:"Effectuer 5 tractions",                stat:"force",       val:1, xp:80,  gold:120},
    {rang:"C", text:"Effectuer 50 abdos",                   stat:"force",       val:1, xp:80,  gold:120},
    {rang:"C", text:"Tenir 2 min de gainage",               stat:"endurance",   val:1, xp:80,  gold:120},
    {rang:"C", text:"Courir 5km",                           stat:"endurance",   val:1, xp:80,  gold:120},
    {rang:"C", text:"Sprinter 200m",                        stat:"vitesse",     val:1, xp:80,  gold:120},

    // ── RANG B ──
    {rang:"B", text:"Effectuer 40 pompes en 1 série",       stat:"force",       val:1, xp:120, gold:180},
    {rang:"B", text:"Effectuer 10 tractions en 1 série",    stat:"force",       val:1, xp:120, gold:180},
    {rang:"B", text:"Effectuer 80 abdos",                   stat:"force",       val:1, xp:120, gold:180},
    {rang:"B", text:"Tenir 3 min de gainage",               stat:"endurance",   val:1, xp:120, gold:180},
    {rang:"B", text:"Courir 10km",                          stat:"endurance",   val:2, xp:120, gold:180},
    {rang:"B", text:"Sprinter 400m",                        stat:"vitesse",     val:1, xp:120, gold:180},

    // ── RANG A ──
    {rang:"A", text:"Effectuer 50 pompes en 1 série",       stat:"force",       val:2, xp:180, gold:260},
    {rang:"A", text:"Effectuer 15 tractions en 1 série",    stat:"force",       val:2, xp:180, gold:260},
    {rang:"A", text:"Effectuer 100 abdos",                  stat:"force",       val:2, xp:180, gold:260},
    {rang:"A", text:"Tenir 4 min de gainage",               stat:"endurance",   val:2, xp:180, gold:260},
    {rang:"A", text:"Courir 15km",                          stat:"endurance",   val:2, xp:180, gold:260},
    {rang:"A", text:"Sprinter 600m",                        stat:"vitesse",     val:2, xp:180, gold:260},

    // ── RANG S ──
    {rang:"S", text:"Effectuer 40 pompes en 1 série",       stat:"force",       val:2, xp:260, gold:380},
    {rang:"S", text:"Effectuer 20 tractions en 1 série",    stat:"force",       val:2, xp:260, gold:380},
    {rang:"S", text:"Effectuer 5 min de gainage",           stat:"endurance",   val:2, xp:260, gold:380},
    {rang:"S", text:"Courir 20km",                          stat:"endurance",   val:3, xp:260, gold:380},
    {rang:"S", text:"Sprinter 800m",                        stat:"vitesse",     val:2, xp:260, gold:380},
    {rang:"S", text:"Effectuer 120 abdos",                  stat:"force",       val:2, xp:260, gold:380},

    // ── RANG SS ──
    {rang:"SS", text:"Effectuer 50 pompes en 1 série",      stat:"force",       val:3, xp:380, gold:550},
    {rang:"SS", text:"Effectuer 30 tractions en 1 série",   stat:"force",       val:3, xp:380, gold:550},
    {rang:"SS", text:"Tenir 7 min de gainage",              stat:"endurance",   val:3, xp:380, gold:550},
    {rang:"SS", text:"Courir 25km",                         stat:"endurance",   val:3, xp:380, gold:550},
    {rang:"SS", text:"Sprinter 1km",                        stat:"vitesse",     val:3, xp:380, gold:550},
    {rang:"SS", text:"Effectuer 150 abdos",                 stat:"force",       val:3, xp:380, gold:550},

    // ── RANG SSS ──
    {rang:"SSS", text:"Effectuer 60 pompes en 1 série",     stat:"force",       val:4, xp:550, gold:800},
    {rang:"SSS", text:"Effectuer 50 tractions en 1 série",  stat:"force",       val:4, xp:550, gold:800},
    {rang:"SSS", text:"Tenir 10 min de gainage",            stat:"endurance",   val:4, xp:550, gold:800},
    {rang:"SSS", text:"Courir 30km",                        stat:"endurance",   val:4, xp:550, gold:800},
    {rang:"SSS", text:"Sprinter sur 800m × 3 séries",       stat:"vitesse",     val:4, xp:550, gold:800},
    {rang:"SSS", text:"Effectuer 200 abdos",                stat:"force",       val:4, xp:550, gold:800},
];

// ── ROTATION AUTOMATIQUE DES REQUÊTES SECONDAIRES (toutes les 4h) ──
const SUBQUESTS_NB_AFFICHES  = 6;
const SUBQUESTS_ROTATION_MS  = 4 * 60 * 60 * 1000; // 4h

function obtenirSubQuestsActuelles() {
    const slot = Math.floor(Date.now() / SUBQUESTS_ROTATION_MS);
    function seededRnd(seed) { const x = Math.sin(seed) * 10000; return x - Math.floor(x); }
    
    const RANGS = ["G","F","E","D","C","B","A","S","SS","SSS"];
    const rankIndex = RANGS.indexOf(RANKS[state.rankIndex] || "G");
    const rangsVisibles = [
        RANGS[Math.max(0, rankIndex - 1)],
        RANGS[rankIndex],
        RANGS[Math.min(RANGS.length - 1, rankIndex + 1)]
    ].filter(Boolean);

    const pool = SUB_QUESTS_POOL_COMPLET.filter(q => rangsVisibles.includes(q.rang));
    const indices = Array.from({length: pool.length}, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(seededRnd(slot * 777 + i) * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices.slice(0, SUBQUESTS_NB_AFFICHES).map(i => pool[i]);
}

function tempsAvantRotationQuetes() {
    const slot = Math.floor(Date.now() / SUBQUESTS_ROTATION_MS);
    const restant = ((slot + 1) * SUBQUESTS_ROTATION_MS) - Date.now();
    const h = Math.floor(restant / 3600000);
    const m = Math.floor((restant % 3600000) / 60000);
    return `${h}h ${m}m`;
}

// Nettoyer les completions si le slot a changé
function verifierRotationSubQuests() {
    const slot = Math.floor(Date.now() / SUBQUESTS_ROTATION_MS);
    if (state.subQuestSlot !== slot) {
        state.subQuestSlot = slot;
        state.currentSubCleared = [];
    }
}

function renderQuetes() {
    verifierRotationSubQuests();
    const qBox = document.getElementById('dailyQuestDisplay');
    const today = new Date().toISOString().split('T')[0];
    if (state.lastQuestDate === today) {
        document.getElementById('btnRoulette').style.display = "none";
        document.getElementById('btnValider').style.display  = "none";
        qBox.innerHTML = `<p style="color:var(--text-primary);text-align:center;font-weight:bold;margin:0;">✨ Quête journalière complétée !</p>`;
    } else {
        document.getElementById('btnRoulette').style.display = state.currentQuests ? "none"  : "block";
        document.getElementById('btnValider').style.display  = state.currentQuests ? "block" : "none";
        if (state.currentQuests) {
            qBox.innerHTML = `
                <div class="quest-item"><span class="category-tag">FOR</span>${state.currentQuests.forText}</div>
                <div class="quest-item"><span class="category-tag">VIT</span>${state.currentQuests.vitText}</div>
                <div class="quest-item"><span class="category-tag">INT</span>${state.currentQuests.intText}</div>
                <div class="quest-item"><span class="category-tag">END</span>${state.currentQuests.endText}</div>`;
        } else {
            qBox.innerHTML = `<p style="color:#6b7280;text-align:center;margin:0;">Aucun objectif actif.</p>`;
        }
    }

    const subBox = document.getElementById('subQuestsContainer');
    if (!subBox) return;
    const quetes = obtenirSubQuestsActuelles();
    subBox.innerHTML = `<div style="font-size:0.65em;color:#6b7280;text-align:right;margin-bottom:8px;">🔄 Rotation dans : ${tempsAvantRotationQuetes()}</div>`;
    quetes.forEach((q, i) => {
        const cleared = state.currentSubCleared.includes(i);
        const statLabel = {force:"FOR",vitesse:"VIT",intelligence:"INT",endurance:"END",perception:"PER"}[q.stat]||q.stat;
        const rangColors = {G:"#9ca3af",F:"#ffffff",E:"#10b981",D:"#3b82f6",C:"#a855f7",B:"#f59e0b",A:"#ef4444",S:"#f97316",SS:"#ec4899",SSS:"#ccff00"};
const rc = rangColors[q.rang] || "#9ca3af";
subBox.innerHTML += `<div class="sub-quest-item" style="position:relative;">
    <input type="checkbox" onchange="toggleSubQuest(${i})" ${cleared?'checked disabled':''}>
    <div style="flex:1;">
        <div><span style="color:${rc};font-weight:bold;font-size:0.75em;margin-right:6px;">[${q.rang}]</span>${q.text}</div>
        ${(()=>{
            const RANGS=["G","F","E","D","C","B","A","S","SS","SSS"];
            const diff=RANGS.indexOf(q.rang)-RANGS.indexOf(RANGS[state.rankIndex]||"G");
            const mult=diff>0?2:diff<0?0.5:1;
            const xpF=Math.floor(q.xp*mult), goldF=Math.floor(q.gold*mult);
            const couleur=diff>0?"#10b981":diff<0?"#ef4444":"#6b7280";
            const bonus=diff>0?' ×2⬆️':diff<0?' ×0.5⬇️':'';
            return `<div style="font-size:0.72em;color:${couleur};margin-top:3px;">${q.val>0?`+${q.val} ${statLabel} · `:''} +${xpF} XP · +${goldF} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>${bonus}</div>`;
        })()}
    </div>
    <span onclick="toggleQuestDesc('qdesc_${i}', event)" style="cursor:pointer;min-width:20px;height:20px;border-radius:50%;border:2px solid #6b7280;color:#6b7280;font-size:0.7em;display:flex;align-items:center;justify-content:center;margin-left:8px;flex-shrink:0;">?</span>
    <div id="qdesc_${i}" style="display:none;position:absolute;right:0;top:-10px;transform:translateY(-100%);background:linear-gradient(135deg,#1e293b,#0f172a);border:1px solid #374151;border-radius:10px;padding:12px 14px;font-size:0.72em;color:#9ca3af;z-index:10;max-width:240px;line-height:1.6;box-shadow:0 4px 20px rgba(0,0,0,0.5);">
        <div style="font-weight:bold;color:#e2e8f0;margin-bottom:6px;font-size:1.1em;">${q.text}</div>
        <div style="border-top:1px solid #374151;margin-bottom:8px;"></div>
        ${q.desc || "Complétez cet exercice en une seule session. Reposez-vous si nécessaire entre les répétitions."}
        <div style="position:absolute;bottom:-6px;right:14px;width:10px;height:10px;background:#1e293b;border-right:1px solid #374151;border-bottom:1px solid #374151;transform:rotate(45deg);"></div>
    </div>
</div>`;
    });
}

function lancerRoulette3Choix() {
    const rnd = pool => pool[Math.floor(Math.random()*pool.length)];
    state.currentQuests = {
        forText:rnd(dailyGoalsPool.force), vitText:rnd(dailyGoalsPool.vitesse),
        intText:rnd(dailyGoalsPool.intelligence), endText:rnd(dailyGoalsPool.endurance),
        gainFor:2, gainEnd:2, gainPer:1
    };
    updateUI();
}

function validerQueteQuotidienne() {
    if (!state.currentQuests) return;
    state.xp+=60; state.gold+=150;
    state.endurance+=state.currentQuests.gainEnd;
    state.force+=state.currentQuests.gainFor;
    state.perception+=state.currentQuests.gainPer;
    state.fatigue=Math.min(100,state.fatigue+15);
    state.lastQuestDate=new Date().toISOString().split('T')[0];
    state.currentQuests=null;
    if(!state.statsJeu) state.statsJeu={};
    state.statsJeu.quetesCompletees=(state.statsJeu.quetesCompletees||0)+1;
    if (typeof ajouterEntreeJournal==='function') ajouterEntreeJournal("quete","Quête journalière complétée — +150 <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> +60 XP");
    if (typeof verifierTitres==='function') verifierTitres();
    updateUI();
}

function toggleSubQuest(index) {
    verifierRotationSubQuests();
    if (state.fatigue>=100) return;
    const quetes = obtenirSubQuestsActuelles();
    const q = quetes[index];
    if (!state.currentSubCleared.includes(index)) {
        state.currentSubCleared.push(index);

        const RANGS = ["G","F","E","D","C","B","A","S","SS","SSS"];
        const playerRank = RANGS[state.rankIndex] || "G";
        const questRankIdx = RANGS.indexOf(q.rang);
        const playerRankIdx = RANGS.indexOf(playerRank);
        const diff = questRankIdx - playerRankIdx;

        const mult = diff > 0 ? 2 : diff < 0 ? 0.5 : 1;
        const xpFinal = Math.floor(q.xp * mult);
        const goldFinal = Math.floor(q.gold * mult);

        state.xp += xpFinal;
        state.gold += goldFinal;
        state.fatigue = Math.min(100, state.fatigue + 5);
        state[q.stat] += q.val;
    }
    updateUI();
}

function attribuerPoint(s) {
    if (state.freePoints<=0) return;
    state.freePoints--;
    if (s==='maxHp') { state.maxHp+=10; state.hp+=10; } else { state[s]++; }
    updateUI();
}

function toggleQuestDesc(id, event) {
    event.stopPropagation();
    document.querySelectorAll('[id^="qdesc_"]').forEach(el => {
        if (el.id !== id) el.style.display = 'none';
    });
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = el.style.display === 'none' ? 'block' : 'none';

    if (el.style.display === 'block') {
        setTimeout(() => {
            document.addEventListener('click', function handler() {
                el.style.display = 'none';
                document.removeEventListener('click', handler);
            });
        }, 0);
    }
}