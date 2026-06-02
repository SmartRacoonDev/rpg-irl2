// ╔══════════════════════════════════════════════════════╗
// ║  MODULE COMPÉTENCES — Mana, Skills, Titres           ║
// ╚══════════════════════════════════════════════════════╝
 
// ── CATALOGUE DES COMPÉTENCES ──
const COMPETENCES_DB = {
    // Rang G — débloquées dès le départ
    frappe_precise: {
        id: "frappe_precise", nom: "Frappe Précise", emoji: "🎯",
        rang: "G", type: "physique", manaCost: 0, apCost : 3,
        desc: "Attaque de base améliorée. Chance de critique +10%.",
        couleur: "#9ca3af",element: "physique",
        debloquee_defaut: true,
        effet: (ennemi) => {
            const critChance = 0.15 + obtenirStatTotale('perception') * 0.004;
            const isCrit = Math.random() < critChance;
            const critMult = 1.5 + 1.5 * Math.sqrt(obtenirStatTotale('perception') / 200);
            const dmg = Math.floor(obtenirStatTotale('force') * (1 + obtenirStatTotale('vitesse') * 0.02) * (isCrit ? critMult : 1))
            logCombat(isCrit ? `<span class="log-crit">🎯 FRAPPE PRÉCISE CRITIQUE ! ${dmg} dégâts !</span>` : `<span class="log-dmg">🎯 Frappe précise — ${dmg} dégâts.</span>`);
            return { dmg, isCrit };
        }
    },

    
 
    // Rang F
    empoisonnement_lame: {
        id: "empoisonnement_lame", nom: "Empoisonnement de Lame", emoji: "☠️",
        rang: "F", type: "physique", manaCost: 15,apCost : 50,
        desc: "Empoisonne l'ennemi (8 dégâts/tour, 4 tours).",
        couleur: "#a855f7", element: "sombre",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const dmg = Math.floor(obtenirStatTotale('force') * 0.8);
            ennemi.statusEffects.poison = 4;
            ennemi.poisonDmg = 8 + Math.floor(obtenirStatTotale('intelligence') * 0.2);
            logCombat(`<span class="log-block">☠️ Lame empoisonnée ! ${dmg} dégâts + poison actif (${ennemi.poisonDmg}/tour × 4).</span>`);
            return { dmg };
        }
    },
 
    bouclier_mana: {
        id: "bouclier_mana", nom: "Bouclier de Mana", emoji: "🔵",
        rang: "F", type: "defensif", manaCost: 20,apCost : 40,
        desc: "Absorbe les dégâts du prochain tour (basé sur INT).",
        couleur: "#3b82f6",
        debloquee_defaut: false,
        effet: (ennemi) => {
            combatActuel.manaShield = 30 + Math.floor(obten,rStatTotale('intelligence') * 1.2);
            logCombat(`<span style="color:#3b82f6;">🔵 Bouclier de Mana activé ! Absorbe ${combatActuel.manaShield} dégâts.</span>`);
            return { dmg: 0, skipEnnemi: false };
        }
    },
 
    // Rang E
    eclair: {
        id: "eclair", nom: "Éclair Foudroyant", emoji: "⚡",
        rang: "E", type: "magique", manaCost: 25,apCost : 30,
        desc: "Frappe l'ennemi + 30% de chance d'étourdissement (1 tour).",
        couleur: "#fbbf24", element: "foudre",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const dmg = Math.floor(obtenirStatTotale('intelligence') * 2.2);
            const stun = Math.random() < 0.30;
            if (stun) { ennemi.statusEffects.stun = 1; logCombat(`<span class="log-crit">⚡ ÉCLAIR ! ${dmg} dégâts magiques + ÉTOURDISSEMENT !</span>`); }
            else { logCombat(`<span style="color:#fbbf24;">⚡ Éclair — ${dmg} dégâts magiques.</span>`); }
            return { dmg, stun };
        }
    },
 
    soin_rapide: {
        id: "soin_rapide", nom: "Soin Rapide", emoji: "💚",
        rang: "E", type: "soin", manaCost: 30,apCost : 30,
        desc: "Restaure des PV (basé sur INT × 3).",
        couleur: "#10b981",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const heal = Math.floor(obtenirStatTotale('intelligence') * 3 + 20);
            const maxHp = obtenirStatTotale('maxHp');
            state.hp = Math.min(maxHp, state.hp + heal);
            actualiserCombatPlayerHp();
            showHealFloat(heal);
            logCombat(`<span class="log-heal">💚 Soin rapide — +${heal} PV restaurés.</span>`);
            return { dmg: 0, heal };
        }
    },
 
    // Rang D
    nova_obscure: {
        id: "nova_obscure", nom: "Nova Obscure", emoji: "🌑",
        rang: "D", type: "magique", manaCost: 40,apCost : 30,
        desc: "Explosion de mana sombre. Dégâts massifs basés sur INT.",
        couleur: "#6366f1",element: "sombre",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const dmg = Math.floor(obtenirStatTotale('intelligence') * 3.5 + obtenirStatTotale('force') * 0.5);
            logCombat(`<span class="log-boss">🌑 NOVA OBSCURE ! ${dmg} dégâts de mana pur !</span>`);
            // Petite animation boss
            document.getElementById('enemySvgWrapper').classList.add('hit-flash');
            setTimeout(() => document.getElementById('enemySvgWrapper').classList.remove('hit-flash'), 500);
            return { dmg };
        }
    },
 
    lame_spectre: {
        id: "lame_spectre", nom: "Lame Spectre", emoji: "👻",
        rang: "D", type: "physique", manaCost: 35,apCost : 30,
        desc: "Attaque qui ignore 40% de l'armure ennemie.",
        couleur: "#818cf8",element: "sombre",
        debloquee_defaut: false,
        effet: (ennemi) => {
            let dmg = Math.floor(obtenirStatTotale('force') * 1.5);
            // Ignore armure_pierre et os_dur
            logCombat(`<span style="color:#818cf8;">👻 Lame Spectre — ${dmg} dégâts (armure ignorée).</span>`);
            return { dmg, ignoreArmure: true };
        }
    },
 
    // Rang C
    tempete_de_lames: {
        id: "tempete_de_lames", nom: "Tempête de Lames", emoji: "🌪️",
        rang: "C", type: "physique", manaCost: 50,apCost : 30,
        desc: "Frappe 3 fois de suite (dégâts réduits par coup).",
        couleur: "#ec4899",element: "physique",
        debloquee_defaut: false,
        effet: (ennemi) => {
            let totalDmg = 0;
            const hits = [1.0, 0.7, 0.5];
            hits.forEach((mult, i) => {
                const d = Math.floor(obtenirStatTotale('force') * mult);
                totalDmg += d;
                setTimeout(() => {
                    showDamageFloat(d, "#ec4899", false);
                    document.getElementById('enemySvgWrapper').classList.add('hit-flash');
                    setTimeout(() => document.getElementById('enemySvgWrapper').classList.remove('hit-flash'), 200);
                }, i * 250);
            });
            logCombat(`<span class="log-crit">🌪️ TEMPÊTE DE LAMES ! 3 coups — ${totalDmg} dégâts totaux !</span>`);
            return { dmg: totalDmg };
        }
    },
 
    drain_ame: {
        id: "drain_ame", nom: "Drain d'Âme", emoji: "🩸",
        rang: "C", type: "magique", manaCost: 55,apCost : 30,
        desc: "Vole de la vie à l'ennemi (50% des dégâts récupérés).",
        couleur: "#f43f5e",element: "abyssal",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const dmg = Math.floor(obtenirStatTotale('intelligence') * 2.8);
            const heal = Math.floor(dmg * 0.5);
            state.hp = Math.min(obtenirStatTotale('maxHp'), state.hp + heal);
            actualiserCombatPlayerHp();
            showHealFloat(heal);
            logCombat(`<span style="color:#f43f5e;">🩸 Drain d'âme — ${dmg} dégâts, +${heal} PV volés.</span>`);
            return { dmg };
        }
    },
 
    // Rang B
    jugement_divin: {
        id: "jugement_divin", nom: "Jugement Divin", emoji: "✨",
        rang: "B", type: "magique", manaCost: 70,apCost : 30,
        desc: "Dégâts sacrés massifs. Double contre les morts-vivants.",
        couleur: "#f59e0b",element: "sacré",
        debloquee_defaut: false,
        effet: (ennemi) => {
            let dmg = Math.floor((obtenirStatTotale('intelligence') + obtenirStatTotale('force')) * 2.5);
            if (ennemi.sprite === 'squelette' || ennemi.sprite === 'liche') { dmg *= 2; logCombat(`<span class="log-boss">✨ JUGEMENT DIVIN × MORT-VIVANT ! ${dmg} dégâts sacrés !</span>`); }
            else { logCombat(`<span class="log-crit">✨ JUGEMENT DIVIN ! ${dmg} dégâts sacrés !</span>`); }
            return { dmg };
        }
    },
 
    // Rang A
    fracture_dimensionnelle: {
        id: "fracture_dimensionnelle", nom: "Fracture Dimensionnelle", emoji: "💠",
        rang: "A", type: "magique", manaCost: 90,apCost : 30,
        desc: "Ouvre une faille dans l'espace. Dégâts extrêmes.",
        couleur: "#ccff00",element: "magique",
        debloquee_defaut: false,
        effet: (ennemi) => {
            const dmg = Math.floor(obtenirStatTotale('intelligence') * 5 + obtenirStatTotale('force') * 2);
            logCombat(`<span class="log-boss">💠 FRACTURE DIMENSIONNELLE ! ${dmg} dégâts cosmiques !</span>`);
            document.getElementById('combatScene').style.animation = "dungeonPulse 0.3s ease 3";
            setTimeout(() => document.getElementById('combatScene').style.animation = "", 1000);
            return { dmg };
        }
    }
};
const NODES_LAYOUT_REF = {
    eveil:{r:26,parent:null},guerrier:{r:21,parent:'eveil'},mage:{r:21,parent:'eveil'},rodeur:{r:21,parent:'eveil'},
    berserker:{r:18,parent:'guerrier'},paladin:{r:18,parent:'guerrier'},archimage:{r:18,parent:'mage'},
    invocateur:{r:15,parent:'mage'},ombre:{r:18,parent:'rodeur'},executeur:{r:18,parent:'rodeur'},
    lame_de_sang:{r:15,parent:'berserker'},titan:{r:15,parent:'paladin'},
    seigneur_mana:{r:15,parent:'archimage'},necromancien:{r:15,parent:'invocateur'},
    fantome:{r:15,parent:'ombre'},chasseur_roi:{r:15,parent:'executeur'},
    test1:{r:12,parent:'lame_de_sang'},test2:{r:12,parent:'test1'},test3:{r:10,parent:'test2'},
    test4:{r:12,parent:'titan'},test5:{r:12,parent:'test4'},test6:{r:10,parent:'test5'},
    test7:{r:12,parent:'fantome'},test8:{r:12,parent:'test7'},test9:{r:10,parent:'test8'},
    test10:{r:12,parent:'chasseur_roi'},test11:{r:12,parent:'test10'},test12:{r:10,parent:'test11'},
    test13:{r:12,parent:'seigneur_mana'},test14:{r:12,parent:'necromancien'},
    test15:{r:10,parent:['test6','test9','test13','test14']},
};
 
// ── TITRES ──
const TITRES_DB = [
    { id: "debutant",       nom: "Débutant",           emoji: "🌱", desc: "Le voyage commence.",              condition: "lvl_5",    buff: { force: 1, endurance: 1 } },
    { id: "gobelin_slayer", nom: "Tueur de Gobelins",  emoji: "⚔️", desc: "+3 FOR, +2 PER.",                  condition: "donjon_G", buff: { force: 3, perception: 2 } },
    { id: "surfaceur",      nom: "Surfaceur",          emoji: "🗺️", desc: "+5 Vitesse.",                      condition: "donjon_10",buff: { vitesse: 5 } },
    { id: "necromancien",   nom: "Nécromancien",       emoji: "💀", desc: "+5 INT, +2 PER.",                  condition: "donjon_C", buff: { intelligence: 5, perception: 2 } },
    { id: "chasseur_elite", nom: "Chasseur Élite",     emoji: "🏆", desc: "+5 FOR, +5 END.",                  condition: "donjon_B", buff: { force: 5, endurance: 5 } },
    { id: "seigneur_mana",  nom: "Seigneur du Mana",   emoji: "🔮", desc: "+10 INT, +2 VIT.",                 condition: "sort_50",  buff: { intelligence: 10, vitesse: 2 } },
    { id: "ironwall",       nom: "Mur de Fer",         emoji: "🛡️", desc: "+10 END, +50 Max HP.",             condition: "bloc_20",  buff: { endurance: 10, maxHp: 50 } },
    { id: "shadow_monarch", nom: "Monarque des Ombres",emoji: "👑", desc: "+10 FOR, +10 INT, +5 PER.",        condition: "donjon_S", buff: { force: 10, intelligence: 10, perception: 5 } },
    { id: "survivant",      nom: "Survivant",          emoji: "💪", desc: "+8 END, +3 FOR.",                  condition: "defaite_5",buff: { endurance: 8, force: 3 } },
    { id: "alchimiste",     nom: "Alchimiste",         emoji: "⚗️", desc: "+6 INT, potions +20% efficaces.",  condition: "potion_20",buff: { intelligence: 6 } },
    { id: "velocite",       nom: "Véloci-Chasseur",    emoji: "💨", desc: "+8 VIT, +3 PER.",                  condition: "quete_20", buff: { vitesse: 8, perception: 3 } },
    { id: "predateur",      nom: "Prédateur",          emoji: "🐺", desc: "+6 FOR, +4 VIT.",                  condition: "crit_30",  buff: { force: 6, vitesse: 4 } },
];
 
// ── MANA ──
function obtenirManaMax() {
    return 50 + Math.floor(obtenirStatTotale('intelligence') * 3);
}
 
function regenMana(amount) {
    state.mana = Math.min(obtenirManaMax(), (state.mana || 0) + amount);
}
 
function depenseMana(cost) {
    const reduction = typeof obtenirReductionManaCost === 'function' ? obtenirReductionManaCost() : 1;
    const costFinal = Math.floor(cost * reduction);
    if ((state.mana || 0) < costFinal) return false;
    state.mana -= costFinal;
    return true;
}
 
function actualiserBarreMana() {
    const manaMax = obtenirManaMax();
    const mana = state.mana || 0;
    const bar = document.getElementById('manaBar');
    const txt = document.getElementById('manaText');
    const row = document.getElementById('manaBarRow');
    if (bar) bar.style.width = `${Math.max(0, (mana / manaMax) * 100)}%`;
    if (txt) txt.innerText = `${mana}/${manaMax} MP`;
    if (row) row.style.display = "flex";
}
 
const ARBRE_COMP = {
    // ── RACINE ──
    eveil: {
        id:"eveil", nom:"Éveil du Chasseur", emoji:"✨",
        desc:"Capacité de base débloquée. +5 à toutes les stats.",
        bonus:{force:5,intelligence:5,endurance:5,vitesse:5,perception:5},
        reqPoints:10, couleur:"#f59e0b", x:250, y:300
    },
    // ── TIER 1 ──
    guerrier: {
        id:"guerrier", nom:"Guerrier", emoji:"⚔️",
        desc:"+15 FOR, +10 END.",
        bonus:{force:15,endurance:10},
        reqParent:"eveil", couleur:"#ef4444", x:80, y:190
    },
    mage: {
        id:"mage", nom:"Mage", emoji:"🔮",
        desc:"+15 INT, +10 MP max.",
        bonus:{intelligence:15,manaBonus:10},
        reqParent:"eveil", couleur:"#818cf8", x:250, y:145
    },
    rodeur: {
        id:"rodeur", nom:"Rôdeur", emoji:"🏹",
        desc:"+12 PER, +8 VIT.",
        bonus:{perception:12,vitesse:8},
        reqParent:"eveil", couleur:"#34d399", x:420, y:190
    },
    // ── TIER 2 Guerrier ──
    berserker: {
        id:"berserker", nom:"Berserker", emoji:"💢",
        desc:"Rage pure. +10 FOR, crit +15%.",
        bonus:{force:10,critBonus:15},
        reqParent:"guerrier", couleur:"#dc2626", x:30, y:100
    },
    paladin: {
        id:"paladin", nom:"Paladin", emoji:"🛡️",
        desc:"Défense sacrée. +10 END, +100 HP.",
        bonus:{endurance:10,maxHp:100},
        reqParent:"guerrier", couleur:"#f97316", x:130, y:100
    },
    // ── TIER 2 Mage ──
    archimage: {
        id:"archimage", nom:"Archimage", emoji:"💠",
        desc:"Coût mana -20%, +10 INT.",
        bonus:{intelligence:10,manaCostReduction:20},
        reqParent:"mage", couleur:"#6366f1", x:190, y:55
    },
    invocateur: {
        id:"invocateur", nom:"Invocateur", emoji:"🌀",
        desc:"Sorts de zone. +8 INT, dégâts sort +10%.",
        bonus:{intelligence:8,dmgSortBonus:10},
        reqParent:"mage", couleur:"#a855f7", x:310, y:55
    },
    // ── TIER 2 Rôdeur ──
    ombre: {
        id:"ombre", nom:"Maître de l'Ombre", emoji:"🌑",
        desc:"+8 VIT, esquive +15%.",
        bonus:{vitesse:8,esquiveBonus:15},
        reqParent:"rodeur", couleur:"#059669", x:370, y:100
    },
    executeur: {
        id:"executeur", nom:"Exécuteur", emoji:"☠️",
        desc:"+8 PER, dégâts crit ×2.5.",
        bonus:{perception:8,critMultBonus:0.5},
        reqParent:"rodeur", couleur:"#065f46", x:470, y:100
    },
    // ── TIER 3 (sous-noeuds profonds) ──
    titan: {
        id:"titan", nom:"Titan de Guerre", emoji:"🗿",
        desc:"Inébranlable. +20 END, +200 HP max.",
        bonus:{endurance:20,maxHp:200},
        reqParent:"paladin", couleur:"#b45309", x:100, y:20
    },
    lame_de_sang: {
        id:"lame_de_sang", nom:"Lame de Sang", emoji:"🩸",
        desc:"Drain de vie passif +15%. +15 FOR.",
        bonus:{force:15,drainBonus:15},
        reqParent:"berserker", couleur:"#991b1b", x:20, y:20
    },
    seigneur_mana: {
        id:"seigneur_mana", nom:"Seigneur du Mana", emoji:"🌌",
        desc:"Regen mana +3/tour, +15 INT.",
        bonus:{intelligence:15,manaRegenBonus:3},
        reqParent:"archimage", couleur:"#4338ca", x:160, y:0
    },
    necromancien: {
        id:"necromancien", nom:"Nécromancien", emoji:"💀",
        desc:"Sorts obscurs ×1.3. +12 INT, +5 PER.",
        bonus:{intelligence:12,perception:5,dmgSortBonus:13},
        reqParent:"invocateur", couleur:"#7c3aed", x:310, y:0
    },
    fantome: {
        id:"fantome", nom:"Spectre", emoji:"👻",
        desc:"Immunité aux effets de stun. +12 VIT.",
        bonus:{vitesse:12,stunImmune:1},
        reqParent:"ombre", couleur:"#047857", x:360, y:20
    },
    chasseur_roi: {
        id:"chasseur_roi", nom:"Chasseur du Roi", emoji:"👑",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"executeur", couleur:"#064e3b", x:460, y:20
    },
    test1: {
        id:"test1", nom:"test1", emoji:"A",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"lame_de_sang", couleur:"#991b1b", x:460, y:20
    },
    test2: {
        id:"test2", nom:"test2", emoji:"B",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test1", couleur:"#991b1b", x:460, y:20
    },
    test4: {
        id:"test4", nom:"test4", emoji:"D",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"paladin", couleur:"#b45309", x:460, y:20
    },
    test5: {
        id:"test5", nom:"test5", emoji:"E",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test4", couleur:"#b45309", x:460, y:20
    },
    test6: {
        id:"test6", nom:"test6", emoji:"F",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test5", couleur:"#b45309", x:460, y:20
    },
    test7: {
        id:"test7", nom:"test7", emoji:"X",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"fantom", couleur:"#064e3b", x:460, y:20
    },
    test8: {
        id:"test8", nom:"test8", emoji:"B",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test7", couleur:"#064e3b", x:460, y:20
    },
    test9: {
        id:"test9", nom:"test9", emoji:"X",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test8", couleur:"#064e3b", x:460, y:20
    },
    test10: {
        id:"test10", nom:"test10", emoji:"X",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"chasseur_roi", couleur:"#064e3b", x:460, y:20
    },
    test11: {
        id:"test11", nom:"test11", emoji:"E",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test10", couleur:"#064e3b", x:460, y:20
    },
    test13: {
        id:"test13", nom:"test13", emoji:"F",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"seigneur_mana", couleur:"#7c3aed", x:460, y:20
    },
    test14: {
        id:"test14", nom:"test14", emoji:"F",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"necromancien", couleur:"#7c3aed", x:460, y:20
    },
    test15: {
        id:"test15", nom:"test15", emoji:"F",
        desc:"Dégâts boss +20%. +10 FOR, +10 PER.",
        bonus:{force:10,perception:10,dmgBossBonus:20},
        reqParent:"test6", couleur:"#064e3b", x:460, y:20
    },
};

function obtenirPointsSpec() {
    return (state.statsJeu?.donjonTotal || 0) + Math.floor((state.lvl || 1) / 2);
}

function renderPanelCompetences() {
    const container = document.getElementById('competencesContainer');
    if (!container) return;
    container.innerHTML = "";

    // Barre mana
    const manaMax = obtenirManaMax();
    const mana = state.mana || 0;
    container.innerHTML += `
        <div class="window" style="border-color:#818cf8;margin-bottom:15px;">
            <h1 style="color:#818cf8;">[ RÉSERVE DE MANA ]</h1>
            <div style="display:flex;justify-content:space-between;font-size:0.85em;color:#818cf8;font-weight:bold;margin-bottom:6px;">
                <span>MANA</span><span>${mana} / ${manaMax} MP</span>
            </div>
            <div style="background:#0d0a1f;border:1px solid #818cf8;height:14px;border-radius:6px;overflow:hidden;">
                <div style="background:linear-gradient(90deg,#4f46e5,#818cf8);height:100%;width:${(mana/manaMax)*100}%;transition:width 0.3s;"></div>
            </div>
        </div>`;

    const points = obtenirPointsSpec();
    const debloquees = state.specialisations || [];
    const CX = 190;

    const NODES_LAYOUT = {
        eveil:        {r:24, x:CX,    y:32,  parent:null},
        guerrier:     {r:20, x:100,    y:50, parent:'eveil'},
        mage:         {r:20, x:CX,    y:110, parent:'eveil'},
        rodeur:       {r:20, x:280,   y:50, parent:'eveil'},
        berserker:    {r:18, x:30,    y:120, parent:'guerrier'},
        paladin:      {r:18, x:100,   y:120, parent:'guerrier'},
        archimage:    {r:15, x:160,   y:180, parent:'mage'},
        invocateur:   {r:15, x:220,   y:180, parent:'mage'},
        ombre:        {r:18, x:280,   y:120, parent:'rodeur'},
        executeur:    {r:18, x:350,   y:120, parent:'rodeur'},
        lame_de_sang: {r:15, x:30,    y:180, parent:'berserker'},
        titan:        {r:15, x:100,   y:180, parent:'paladin'},
        seigneur_mana:{r:15, x:160,   y:240, parent:'archimage'},
        necromancien: {r:15, x:220,   y:240, parent:'invocateur'},
        fantome:      {r:15, x:280,   y:180, parent:'ombre'},
        chasseur_roi: {r:15, x:350,   y:180, parent:'executeur'},
        test1:    {r:12, x:30,    y:240, parent:'lame_de_sang'},
        test2:    {r:12, x:30,    y:300, parent:'test1'},

        test4:    {r:12, x:100,    y:240, parent:'titan'},
        test5:    {r:12, x:100,    y:300, parent:'test4'},
        test6:    {r:10, x:100,    y:360, parent:'test5'},
        test7:    {r:12, x:280,    y:240, parent:'fantom'},
        test8:    {r:12, x:280,    y:300, parent:'test7'},
        test9:    {r:10, x:280,    y:360, parent:'test8'},
        test10:    {r:12, x:350,    y:240, parent:'chasseur_roi'},
        test11:    {r:12, x:350,    y:300, parent:'test10'},
        test13:    {r:12, x:160,    y:300, parent:'seigneur_mana'},
        test14:    {r:12, x:220,    y:300, parent:'necromancien'},
        test15:    {r:26, x:CX,    y:390, parent:['test6','test9','test13','test14']},
     
    };

    const LINKS=[
        ['eveil','guerrier'],['eveil','mage'],['eveil','rodeur'],
        ['guerrier','berserker'],['guerrier','paladin'],
        ['mage','archimage'],['mage','invocateur'],
        ['rodeur','ombre'],['rodeur','executeur'],
        ['berserker','lame_de_sang'],['paladin','titan'],
        ['archimage','seigneur_mana'],['invocateur','necromancien'],
        ['ombre','fantome'],['executeur','chasseur_roi'],['lame_de_sang','test1'],
        ['test1','test2'],['titan','test4'],['test4','test5'],
        ['test5','test6'],['fantome','test7'],['test7','test8'],['test8','test9'],
        ['chasseur_roi','test10'],['test10','test11'],
        ['seigneur_mana','test13'],['necromancien','test14'],['test2','test6'],
        ['test11','test9'],['test6','test15'],['test9','test15'],
        ['test13','test15'],['test14','test15'],
    ];

     function peutDebloquer(id) {
        const n = ARBRE_COMP[id]; const nl = NODES_LAYOUT[id];
        if (debloquees.includes(id)) return false;
        if (id === "eveil") return points >= n.reqPoints;
        const parents = Array.isArray(nl.parent) ? nl.parent : [nl.parent];
        if (!parents.some(p => debloquees.includes(p))) return false;
        return true;
    }

    let svgLines = '', svgNodes = '';

    LINKS.forEach(([a,b]) => {
        const na=NODES_LAYOUT[a], nb=NODES_LAYOUT[b], ca=ARBRE_COMP[a];
        const unlA=debloquees.includes(a), unlB=debloquees.includes(b);
        const avB=peutDebloquer(b);
        const dx=nb.x-na.x,dy=nb.y-na.y,len=Math.sqrt(dx*dx+dy*dy);
        const ux=dx/len,uy=dy/len;
        const x1=na.x+ux*na.r,y1=na.y+uy*na.r,x2=nb.x-ux*nb.r,y2=nb.y-uy*nb.r;
        const lineId=`ln-${a}-${b}`;
        if(unlA&&unlB){
            svgLines+=`<line id="${lineId}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ca.couleur}" stroke-width="2.5"/>`;
        } else if(unlA&&avB){
            svgLines+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ca.couleur}66" stroke-width="1.5" stroke-dasharray="5 3"/>`;
        } else {
            svgLines+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 4"/>`;
        }
    });

    Object.values(ARBRE_COMP).forEach(n => {
        const nl=NODES_LAYOUT[n.id]; if(!nl) return;
        const unl=debloquees.includes(n.id), avail=peutDebloquer(n.id);
        const op=(!unl&&!avail)?'0.3':'1';
        svgNodes+=`<g onclick="clickNoeudSpec('${n.id}')" style="cursor:pointer;opacity:${op};transition:opacity 0.2s;">`;
        if(unl) svgNodes+=`<circle cx="${nl.x}" cy="${nl.y}" r="${nl.r+5}" fill="${n.couleur}18" stroke="${n.couleur}44" stroke-width="1"/>`;
        if(avail&&!unl) svgNodes+=`<circle cx="${nl.x}" cy="${nl.y}" r="${nl.r+4}" fill="none" stroke="${n.couleur}" stroke-width="1" stroke-dasharray="3 2" opacity="0.6"><animateTransform attributeName="transform" type="rotate" from="0 ${nl.x} ${nl.y}" to="360 ${nl.x} ${nl.y}" dur="6s" repeatCount="indefinite"/></circle>`;
        svgNodes+=`<circle cx="${nl.x}" cy="${nl.y}" r="${nl.r}" fill="${unl?n.couleur+'33':'#080f1a'}" stroke="${n.couleur}" stroke-width="${unl?'2.5':'1.5'}"/>`;
        svgNodes+=`<text x="${nl.x}" y="${nl.y}" text-anchor="middle" dominant-baseline="central" font-size="${nl.r>20?'15':'12'}">${n.emoji}</text>`;
        if(unl) svgNodes+=`<circle cx="${nl.x+nl.r-3}" cy="${nl.y-nl.r+3}" r="5" fill="#10b981" stroke="#080f1a" stroke-width="1"/><text x="${nl.x+nl.r-3}" y="${nl.y-nl.r+3}" text-anchor="middle" dominant-baseline="central" font-size="6" fill="white">✓</text>`;
        svgNodes+=`</g>`;
    });

    container.innerHTML += `
        <div class="window" style="border-color:#374151;background:#050810;">
            <h1>[ ARBRE DE SPÉCIALISATIONS ]</h1>
            <div style="font-size:0.78em;color:#6b7280;margin-bottom:8px;text-align:center;">
                Points : <span style="color:#f59e0b;font-weight:bold;">${points}</span> — Éveil requis : ${ARBRE_COMP.eveil.reqPoints} pts &nbsp;·&nbsp; Débloqués : <span style="color:#10b981;">${debloquees.length}/${Object.keys(ARBRE_COMP).length}</span>
            </div>
            <div style="border-radius:8px;background:#080f1a;overflow:hidden;">
                <svg viewBox="0 0 380 420" width="100%" style="display:block;">${svgLines}${svgNodes}</svg>
            </div>
            <div id="specTooltip" style="margin-top:10px;min-height:60px;background:#0b1120;border:1px solid #1e3a5f;border-radius:8px;padding:10px;font-size:0.8em;color:#9ca3af;text-align:center;">
                <span style="color:#4b5563;">← Clique sur un nœud pour voir sa description</span>
            </div>
            <div style="text-align:center;margin-top:8px;">
    <button onclick="resetArbreComp()" style="background:#0f172a;border:1px solid #ef4444;color:#ef4444;padding:4px 12px;border-radius:6px;cursor:pointer;font-size:0.75em;">🔄 Réinitialiser l'arbre</button>
</div>
        </div>`;

    const actives = state.synergiesActives || [];
    const statsBase = { force:state.force||0, vitesse:state.vitesse||0, intelligence:state.intelligence||0, endurance:state.endurance||0, perception:state.perception||0 };

    let synHTML = '';
    SYNERGIES_DB.forEach(syn => {
        const active = actives.includes(syn.id);
        const conditions = syn.cond.toString().match(/s\.([\w]+)>=([\d]+)/g) || [];
        const noms = {force:'FOR',vitesse:'VIT',intelligence:'INT',endurance:'END',perception:'PER'};
        let totalPct = 0;
        const condRendus = conditions.map(c => {
            const [,stat,val] = c.match(/s\.([\w]+)>=([\d]+)/);
            const actuelle = statsBase[stat]||0;
            const requis = parseInt(val);
            const pct = Math.min(100, Math.floor(actuelle/requis*100));
            totalPct += pct;
            return { stat, actuelle, requis, ok: actuelle >= requis, pct };
        });
        const progGlobal = conditions.length ? Math.floor(totalPct/conditions.length) : 100;
        const dispo = progGlobal === 100;
        const proche = !dispo && progGlobal >= 60;
        const borderColor = active ? '#10b981' : dispo ? '#818cf8' : proche ? '#f59e0b' : '#1e293b';
        const bgColor = active ? 'rgba(16,185,129,0.07)' : dispo ? 'rgba(129,140,248,0.07)' : proche ? 'rgba(245,158,11,0.05)' : 'rgba(255,255,255,0.02)';
        const badge = active ? `<span style="background:#064e3b;color:#10b981;border:1px solid #10b981;padding:2px 7px;border-radius:10px;font-size:0.65em;font-weight:bold;">✅ ACTIF</span>`
            : dispo ? `<span style="background:rgba(129,140,248,0.15);color:#818cf8;border:1px solid #818cf8;padding:2px 7px;border-radius:10px;font-size:0.65em;font-weight:bold;">DISPONIBLE</span>`
            : proche ? `<span style="background:rgba(245,158,11,0.15);color:#f59e0b;border:1px solid #f59e0b;padding:2px 7px;border-radius:10px;font-size:0.65em;font-weight:bold;">⚡ ${progGlobal}%</span>`
            : `<span style="color:#374151;font-size:0.65em;">🔒 ${progGlobal}%</span>`;
        const condRendu = condRendus.map(c =>
            `<span style="color:${c.ok?'#10b981':'#6b7280'};font-size:0.68em;">${noms[c.stat]} ${c.actuelle}/${c.requis}${c.ok?' ✓':''}</span>`
        ).join('<span style="color:#374151;"> · </span>');
        const btnAction = active
            ? `<button onclick="desactiverSynergie('${syn.id}')" style="font-size:0.68em;padding:4px 9px;border-radius:6px;background:#0f172a;border:1px solid #374151;color:#6b7280;cursor:pointer;">Désactiver</button>`
            : dispo
            ? `<button onclick="activerSynergie('${syn.id}')" style="font-size:0.68em;padding:4px 9px;border-radius:6px;background:rgba(129,140,248,0.15);border:1px solid #818cf8;color:#818cf8;cursor:pointer;font-weight:bold;">Activer</button>`
            : '';
        const barreHTML = !dispo ? `<div style="margin-top:5px;background:#0d1117;border-radius:4px;height:3px;overflow:hidden;"><div style="height:100%;width:${progGlobal}%;background:${proche?'#f59e0b':'#374151'};border-radius:4px;"></div></div>` : '';
        synHTML += `<div style="border:1px solid ${borderColor};border-radius:10px;padding:10px 12px;background:${bgColor};margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="flex:1;">
                    <div style="font-size:0.8em;color:${active?'#10b981':dispo?'#e2e8f0':proche?'#f59e0b':'#4b5563'};font-weight:bold;margin-bottom:3px;">${syn.label}</div>
                    <div style="font-size:0.7em;color:#6b7280;margin-bottom:4px;">${syn.desc}</div>
                    <div style="display:flex;flex-wrap:wrap;gap:4px;">${condRendu}</div>
                    ${barreHTML}
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;">${badge}${btnAction}</div>
            </div>
        </div>`;
    });
    const nbActives = actives.length;
    const nbDispos = SYNERGIES_DB.filter(s => !actives.includes(s.id) && s.cond(statsBase)).length;
    container.innerHTML += `
        <div class="window" style="border-color:#818cf8;margin-top:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <h1 style="color:#818cf8;margin:0;">[ ⚡ SYNERGIES ]</h1>
                <div style="display:flex;gap:6px;">
                    ${nbActives>0?`<span style="background:#064e3b;color:#10b981;border:1px solid #10b981;padding:3px 9px;border-radius:10px;font-size:0.7em;font-weight:bold;">${nbActives} actives</span>`:''}
                    ${nbDispos>0?`<span style="background:rgba(129,140,248,0.15);color:#818cf8;border:1px solid #818cf8;padding:3px 9px;border-radius:10px;font-size:0.7em;font-weight:bold;">${nbDispos} dispo</span>`:''}
                </div>
            </div>
            <div style="font-size:0.68em;color:#4b5563;margin-bottom:10px;">Basé sur vos stats de base (sans équipement).</div>
            ${synHTML}
        </div>`;

    renderTitres(container);
    if (typeof renderPanelVoies === 'function') renderPanelVoies();

}

function clickNoeudSpec(id) {
    const n = ARBRE_COMP[id];
    const nl = NODES_LAYOUT_REF[id];    const debl = (state.specialisations||[]).includes(id);
    const cost = id==='eveil' ? n.reqPoints : 1;
    const peut = !debl && (() => {
        if(id==='eveil') return obtenirPointsSpec()>=n.reqPoints;
        const parents = Array.isArray(nl?.parent) ? nl.parent : [nl?.parent];
        return parents.some(p => (state.specialisations||[]).includes(p));
    })();
    const bonusStr = Object.entries(n.bonus).map(([k,v])=>`<span style="color:#10b981;">+${v} ${k.toUpperCase()}</span>`).join('  ');
    const btn = debl ? `<span style="color:#10b981;">✅ Débloqué</span>`
        : peut ? `<button onclick="debloquerSpec('${id}')" style="margin-top:8px;background:#0f172a;border:1px solid ${n.couleur};color:${n.couleur};padding:5px 16px;border-radius:6px;cursor:pointer;font-size:0.85em;">✨ Débloquer (${cost} pt${cost>1?'s':''})</button>`
        : `<span style="color:#374151;">🔒 Prérequis manquants</span>`;
    document.getElementById('specTooltip').innerHTML=`
        <div style="font-size:1.1em;color:${n.couleur};font-weight:bold;">${n.emoji} ${n.nom}</div>
        <div style="margin:4px 0;color:#d1d5db;">${n.desc}</div>
        <div style="margin:4px 0;">${bonusStr}</div>${btn}`;
}

function debloquerSpec(id) {
    if (!state.specialisations) state.specialisations = [];
    if (state.specialisations.includes(id)) return;
    state.specialisations.push(id);
    // Appliquer bonus
    const bonus = ARBRE_COMP[id].bonus;
    Object.entries(bonus).forEach(([k,v]) => {
        if (k === "manaBonus") state.mana = (state.mana||0) + v;
        else if (k === "maxHp") state.hp = Math.min((state.hp||1) + v, obtenirStatTotale('maxHp') + v);
        // Les autres bonus stat sont passifs, lus via obtenirBuffSpec()
    });
    sauvegarder();
    renderPanelCompetences();
    updateUI && updateUI();
}

function obtenirBuffSpec(stat) {
    if (!state.specialisations) return 0;
    let total = 0;
    state.specialisations.forEach(id => {
        const b = ARBRE_COMP[id]?.bonus;
        if (b && b[stat]) total += b[stat];
    });
    return total;
}
 
function equiperCompetence(id) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:99999;display:flex;align-items:center;justify-content:center;`;
    const c = COMPETENCES_DB[id];
    const slots = state.competencesEquipees || [null, null, null];
    const slotLabels = slots.map((s,i) => {
        const nom = s && COMPETENCES_DB[s] ? `${COMPETENCES_DB[s].emoji} ${COMPETENCES_DB[s].nom}` : 'Vide';
        return `<button onclick="confirmerEquiperComp('${id}',${i})" style="width:100%;padding:10px;margin-bottom:8px;background:#0f172a;border:1px solid #818cf8;color:#e2e8f0;border-radius:8px;cursor:pointer;font-size:0.82em;text-align:left;">
            <span style="color:#818cf8;font-weight:bold;">Slot ${i+1}</span> — ${nom}
        </button>`;
    }).join('');
    overlay.id = 'slotChoisirOverlay';
    overlay.innerHTML = `<div style="background:#0a0f1e;border:1px solid #818cf8;border-radius:14px;padding:20px;max-width:300px;width:100%;">
        <div style="color:#818cf8;font-weight:bold;margin-bottom:12px;">⚡ Équiper ${c.emoji} ${c.nom} dans quel slot ?</div>
        ${slotLabels}
        <button onclick="document.getElementById('slotChoisirOverlay').remove()" style="width:100%;padding:8px;background:none;border:1px solid #374151;color:#6b7280;border-radius:8px;cursor:pointer;font-size:0.8em;">Annuler</button>
    </div>`;
    document.body.appendChild(overlay);
}

function confirmerEquiperComp(id, slotIndex) {
    if (!state.competencesEquipees) state.competencesEquipees = [null, null, null];
    state.competencesEquipees[slotIndex] = id;
    // Compat ancien système
    state.competenceEquipee = state.competencesEquipees[0];
    sauvegarder();
    document.getElementById('slotChoisirOverlay')?.remove();
    renderPanelCompetences();
    actualiserBoutonCompetence();
}

 
// ── TITRES ──
function renderTitres(container) {
    const titresObtenus = state.titresObtenus || [];
    const titreEquipe = state.titreEquipe || null;
 
    let html = `<div class="window" style="border-color:#f59e0b;"><h1 style="color:#f59e0b;">[ TITRES DU CHASSEUR ]</h1>`;
    if (titresObtenus.length === 0) {
        html += `<p style="color:#6b7280;text-align:center;font-size:0.85em;">Accomplissez des exploits pour obtenir des titres.</p>`;
    } else {
        html += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">`;
        titresObtenus.forEach(tid => {
            const t = TITRES_DB.find(x => x.id === tid);
            if (!t) return;
            const equipped = titreEquipe === tid;
            const buffStr = Object.entries(t.buff).map(([k,v]) => `+${v} ${k.toUpperCase().slice(0,3)}`).join(', ');
            html += `<div class="item-card tier-S" style="padding:10px;cursor:pointer;" onclick="equiperTitre('${tid}')">
                <div style="font-size:1.6em;text-align:center;">${t.emoji}</div>
                <h3 style="font-size:0.75em;">${t.nom}</h3>
                <div class="item-desc" style="font-size:0.68em;">${buffStr}</div>
                <div style="font-size:0.65em;padding:3px 6px;border-radius:4px;text-align:center;background:${equipped?'rgba(245,158,11,0.2)':'rgba(255,255,255,0.05)'};border:1px solid ${equipped?'#f59e0b':'#374151'};color:${equipped?'#f59e0b':'#6b7280'};">${equipped?'👑 ÉQUIPÉ':'Équiper'}</div>
            </div>`;
        });
        html += `</div>`;
    }
    html += `</div>`;
    container.innerHTML += html;
}
 
function equiperTitre(id) {
    state.titreEquipe = (state.titreEquipe === id) ? null : id;
    sauvegarder();
    renderPanelCompetences();
    updateUI();
}
 
// Buff passif du titre équipé
function obtenirBuffTitre(stat) {
    if (!state.titreEquipe) return 0;
    const t = TITRES_DB.find(x => x.id === state.titreEquipe);
    return (t && t.buff[stat]) ? t.buff[stat] : 0;
}
 
// Vérification et attribution automatique des titres
function verifierTitres() {
    const obtenus = state.titresObtenus || [];
    const stats = state.statsJeu || {};
    const nouveaux = [];
 
    const check = (id, condition) => {
        if (!obtenus.includes(id) && condition) { obtenus.push(id); nouveaux.push(id); }
    };
 
    check("debutant",       state.lvl >= 5);
    check("gobelin_slayer", (stats.donjonG || 0) >= 1);
    check("surfaceur",      (stats.donjonTotal || 0) >= 10);
    check("necromancien",   (stats.donjonC || 0) >= 1);
    check("chasseur_elite", (stats.donjonB || 0) >= 1);
    check("seigneur_mana",  (stats.sortsLances || 0) >= 50);
    check("ironwall",       (stats.blocsReussis || 0) >= 20);
    check("shadow_monarch", (stats.donjonS || 0) >= 1);
    check("survivant",      (stats.defaites || 0) >= 5);
    check("alchimiste",     (stats.potionsUtilisees || 0) >= 20);
    check("velocite",       (stats.quetesCompletees || 0) >= 20);
    check("predateur",      (stats.critsInfliges || 0) >= 30);
 
    state.titresObtenus = obtenus;
 
    if (nouveaux.length > 0) {
        nouveaux.forEach(id => {
            const t = TITRES_DB.find(x => x.id === id);
            if (t) setTimeout(() => afficherNotifTitre(t), 500);
        });
        sauvegarder();
    }
}
 
function afficherNotifTitre(t) {
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid #f59e0b;border-radius:12px;padding:12px 20px;z-index:5000;text-align:center;box-shadow:0 0 30px rgba(245,158,11,0.4);opacity:0;transition:all 0.4s ease;min-width:240px;`;
    notif.innerHTML = `<div style="font-size:0.7em;color:#f59e0b;font-weight:bold;text-transform:uppercase;letter-spacing:2px;">✨ Nouveau Titre Obtenu</div><div style="font-size:1.4em;margin:6px 0;">${t.emoji} ${t.nom}</div><div style="font-size:0.72em;color:#9ca3af;">${t.desc}</div>`;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity = "1"; notif.style.transform = "translateX(-50%) translateY(0)"; }, 50);
    setTimeout(() => { notif.style.opacity = "0"; notif.style.transform = "translateX(-50%) translateY(-20px)"; }, 3500);
    setTimeout(() => notif.remove(), 4000);
}
 
// Déblocage de compétences via rang de donjon
function debloquerCompetencesParRang(rang) {
    const debloquees = state.competencesDebloquees || [];
    const map = {
        "F": ["empoisonnement_lame", "bouclier_mana"],
        "E": ["eclair", "soin_rapide"],
        "D": ["nova_obscure", "lame_spectre"],
        "C": ["tempete_de_lames", "drain_ame"],
        "B": ["jugement_divin"],
        "A": ["fracture_dimensionnelle"],
    };
    const nouvelles = (map[rang] || []).filter(id => !debloquees.includes(id));
    if (nouvelles.length > 0) {
        state.competencesDebloquees = [...debloquees, ...nouvelles];
        nouvelles.forEach(id => {
            const c = COMPETENCES_DB[id];
            if (c) setTimeout(() => afficherNotifCompetence(c), 1200);
        });
    }
}
 
function afficherNotifCompetence(c) {
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid #818cf8;border-radius:12px;padding:12px 20px;z-index:5000;text-align:center;box-shadow:0 0 30px rgba(129,140,248,0.4);opacity:0;transition:all 0.4s ease;min-width:240px;`;
    notif.innerHTML = `<div style="font-size:0.7em;color:#818cf8;font-weight:bold;text-transform:uppercase;letter-spacing:2px;">🔓 Nouvelle Compétence</div><div style="font-size:1.4em;margin:6px 0;">${c.emoji} ${c.nom}</div><div style="font-size:0.72em;color:#9ca3af;">${c.desc}</div>`;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity = "1"; notif.style.transform = "translateX(-50%) translateY(0)"; }, 50);
    setTimeout(() => { notif.style.opacity = "0"; notif.style.transform = "translateX(-50%) translateY(-20px)"; }, 3500);
    setTimeout(() => notif.remove(), 4000);
}

function resetArbreComp() {
    if (!confirm("Réinitialiser l'arbre ? Tous les noeuds seront perdus.")) return;
    state.specialisations = [];
    state.mana = (state.mana || 0) + 10;
    sauvegarder();
    renderPanelCompetences();
    updateUI && updateUI();
}

const SYNERGIES_DB = [
    { id:"assassin",      label:'⚔️ FOR + VIT — "Assassin"',       desc:"Contre-attaques à 75% des dégâts au lieu de 50%.",          cond: s => s.force>=100 && s.vitesse>=50 },
    { id:"predateur",     label:'⚔️ FOR + PER — "Prédateur"',      desc:"Critiques appliquent un saignement (X dégâts sur 3 tours).", cond: s => s.force>=100 && s.perception>=80 },
    { id:"sentinelle",    label:'🛡️ END + PER — "Sentinelle"',     desc:"Après esquive réussie, prochain coup automatiquement critique.", cond: s => s.endurance>=80 && s.perception>=60 },
    { id:"fantome",       label:'💨 VIT + PER — "Fantôme"',        desc:"Les contre-attaques peuvent déclencher un critique.",        cond: s => s.vitesse>=80 && s.perception>=80 },
    { id:"mur_mana",      label:'🔮 INT + END — "Mur de Mana"',    desc:"Réduction dégâts magiques : INT×0.5 au lieu de ×0.3.",      cond: s => s.intelligence>=100 && s.endurance>=60 },
    { id:"anguille",      label:'💨 VIT + END — "Anguille"',       desc:"Esquive réussie = chance de contre-attaquer immédiatement.", cond: s => s.vitesse>=60 && s.endurance>=60 },
    { id:"monarque_sang", label:'👑 FOR + VIT + PER — "Monarque du Sang"', desc:"Critiques après contre-attaque font ×2 du multiplicateur.", cond: s => s.force>=150 && s.vitesse>=100 && s.perception>=100 },
    { id:"oeil_sage",     label:'🧿 END + INT + PER — "Œil du Sage"',     desc:"Chaque esquive régénère 15 MP.",                        cond: s => s.endurance>=100 && s.intelligence>=100 && s.perception>=80 },
];

function ouvrirSynergies() {
    const existing = document.getElementById('synergiesOverlay');
    if(existing) { existing.remove(); return; }

    const actives = state.synergiesActives || [];
    const stats = { force: state.force||0, vitesse: state.vitesse||0, intelligence: state.intelligence||0, endurance: state.endurance||0, perception: state.perception||0 };

    let rows = '';
    SYNERGIES_DB.forEach(syn => {
        const dispo = syn.cond(stats);
        const active = actives.includes(syn.id);
        const btnStyle = active
            ? `background:#064e3b;border:1px solid #10b981;color:#10b981;`
            : dispo
                ? `background:#0f172a;border:1px solid #818cf8;color:#818cf8;`
                : `background:#0f172a;border:1px solid #374151;color:#374151;`;
        const condTxt = syn.cond.toString().match(/s\.([\w]+)>=([\d]+)/g)?.map(c => {
            const [,stat,val] = c.match(/s\.([\w]+)>=([\d]+)/);
            const noms = {force:'FOR',vitesse:'VIT',intelligence:'INT',endurance:'END',perception:'PER'};
            const actuelle = state[stat]||0;
            const ok = actuelle >= parseInt(val);
            return `<span style="color:${ok?'#10b981':'#ef4444'};">${noms[stat]||stat} ${actuelle}/${val}</span>`;
        }).join(' + ') || '';
        const btnTxt = active ? '✅ Actif' : dispo ? 'Activer' : '🔒';
        const btnClick = dispo && !active ? `onclick="activerSynergie('${syn.id}')"` : active ? `onclick="desactiverSynergie('${syn.id}')"` : '';
        rows += `<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #1e293b;">
            <div style="flex:1;">
                <div style="font-size:0.82em;color:${dispo?'#e2e8f0':'#4b5563'};font-weight:bold;">${syn.label}</div>
                <div style="font-size:0.72em;color:#6b7280;margin-top:2px;">${syn.desc}</div>
                <div style="font-size:0.7em;margin-top:3px;">${condTxt}</div>
            </div>
            <button ${btnClick} style="white-space:nowrap;padding:5px 10px;border-radius:6px;cursor:${dispo||active?'pointer':'default'};font-size:0.72em;font-weight:bold;${btnStyle}">${btnTxt}</button>
        </div>`;
    });

    const overlay = document.createElement('div');
    overlay.id = 'synergiesOverlay';
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;`;
    overlay.innerHTML = `
        <div style="background:#0a0f1e;border:1px solid #818cf8;border-radius:16px;padding:20px;max-width:480px;width:100%;max-height:80vh;overflow-y:auto;box-shadow:0 0 40px rgba(129,140,248,0.3);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <span style="color:#818cf8;font-weight:bold;font-size:0.95em;">⚡ SYNERGIES</span>
                <button onclick="document.getElementById('synergiesOverlay').remove()" style="background:none;border:1px solid #374151;color:#9ca3af;width:28px;height:28px;border-radius:6px;cursor:pointer;font-size:1em;">✕</button>
            </div>
            <div style="font-size:0.7em;color:#4b5563;margin-bottom:12px;">Stats de base (sans équipement) — Actives : <span style="color:#10b981;">${actives.length}</span></div>
            ${rows}
        </div>`;
    document.body.appendChild(overlay);
}

function activerSynergie(id) {
    if(!state.synergiesActives) state.synergiesActives = [];
    if(!state.synergiesActives.includes(id)) state.synergiesActives.push(id);
    sauvegarder();
    ouvrirSynergies(); ouvrirSynergies(); // refresh
}

function desactiverSynergie(id) {
    state.synergiesActives = (state.synergiesActives||[]).filter(x => x !== id);
    sauvegarder();
    ouvrirSynergies(); ouvrirSynergies();
}