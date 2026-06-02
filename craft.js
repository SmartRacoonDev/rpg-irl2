// ╔══════════════════════════════════════════════════════╗
// ║  MODULE CRAFT — Forge & Recettes                     ║
// ╚══════════════════════════════════════════════════════╝

// ── ITEMS CRAFTABLES ──
// Toujours meilleurs que leurs équivalents en boutique
const CRAFT_ITEMS = [

    // ══ RANG E+ ══
    {
        id: "lame_aceree",
        nom: "Lame Acérée",
        tier: "E", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+18 FOR, +4 VIT. Tranchant supérieur à l'épée basique.",
        buff: { force: 18, vitesse: 4 },
        maxDurability: 14,
        svg: SVG_DB.epee,
        ingredients: [
            { id: "lame_emousse", nom: "Lame Émoussée", qte: 1 },
            { id: "fiole_force_10h", nom: "Fiole de Force", qte: 2 },
        ],
        debloque: "defaut",
    },
    {
        id: "potion_soin_e_plus",
        nom: "Élixir de Vitalité",
        tier: "E", tierPlus: true,
        type: "potion",
        desc: "+80 PV. Plus puissant que la Fiole de Soin II.",
        effect: { hp: 80, fatigue: 0 },
        svg: SVG_DB.potion,
        ingredients: [
            { id: "fiole_pv_g", nom: "Fiole de Soin I", qte: 2 },
            { id: "fiole_pv_e", nom: "Fiole de Soin II", qte: 1 },
        ],
        debloque: "defaut",
    },
    {
        id: "armure_forgee_e",
        nom: "Armure Forgée",
        tier: "E", tierPlus: true,
        type: "armure", slots: "armure",
        desc: "+65 Max HP, +6 END. Solidité renforcée.",
        buff: { maxHp: 65, endurance: 6 },
        maxDurability: 16,
        svg: SVG_DB.armure,
        ingredients: [
            { id: "armure_guerrier_e", nom: "Armure du Guerrier", qte: 1 },
            { id: "lame_emousse", nom: "Lame Émoussée", qte: 1 },
        ],
        debloque: "defaut",
    },

    // ══ RANG D+ ══
    {
        id: "dagues_venin",
        nom: "Dagues du Venin",
        tier: "D", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+28 FOR, +10 VIT, +5 PER. Empoisonnement garanti.",
        buff: { force: 28, vitesse: 10, perception: 5 },
        maxDurability: 18,
        svg: SVG_DB.dagues,
        ingredients: [
            { id: "dagues_combattant", nom: "Dagues du Combattant", qte: 1 },
            { id: "fiole_pv_e", nom: "Fiole de Soin II", qte: 1 },
        ],
        debloque: "rang_D",
    },
    {
        id: "bouclier_renforce_d",
        nom: "Bouclier Renforcé",
        tier: "D", tierPlus: true,
        type: "bouclier", slots: "bouclier",
        desc: "Blocage 28%. +18 END, +50 Max HP.",
        buff: { endurance: 18, maxHp: 50 },
        blockRate: 28,
        maxDurability: 18,
        svg: SVG_DB.bouclier,
        ingredients: [
            { id: "bouclier_bois_f", nom: "Bouclier de Bois", qte: 1 },
            { id: "bouclier_fer_d", nom: "Bouclier de Fer", qte: 1 },
        ],
        debloque: "rang_D",
    },
    {
        id: "elixir_fatigue_d",
        nom: "Élixir de Récupération",
        tier: "D", tierPlus: true,
        type: "potion",
        desc: "-60 Fatigue + +30 PV. Combo unique.",
        effect: { hp: 30, fatigue: -60 },
        svg: SVG_DB.potion,
        ingredients: [
            { id: "fiole_fat_g", nom: "Fiole Fatigue I", qte: 1 },
            { id: "fiole_fat_d", nom: "Fiole Fatigue II", qte: 1 },
            { id: "fiole_pv_g", nom: "Fiole de Soin I", qte: 1 },
        ],
        debloque: "rang_D",
    },

    // ══ RANG C+ ══
    {
        id: "armure_ombre_c",
        nom: "Armure de l'Ombre",
        tier: "C", tierPlus: true,
        type: "armure", slots: "armure",
        desc: "+160 Max HP, +15 VIT, +8 END. Fusion assassin+guerrier.",
        buff: { maxHp: 160, vitesse: 15, endurance: 8 },
        maxDurability: 20,
        svg: SVG_DB.armure,
        ingredients: [
            { id: "armure_guerrier_e", nom: "Armure du Guerrier", qte: 1 },
            { id: "armure_assassin_c", nom: "Armure de l'Assassin", qte: 1 },
        ],
        debloque: "rang_C",
    },
    {
        id: "sceptre_arcane_c",
        nom: "Sceptre Arcane",
        tier: "C", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+35 INT, +8 PER. Amplifie les sorts.",
        buff: { intelligence: 35, perception: 8 },
        maxDurability: 16,
        svg: SVG_DB.sceptre,
        ingredients: [
            { id: "sceptre_mage", nom: "Sceptre du Mage", qte: 1 },
            { id: "fiole_int_10h", nom: "Essence Mentale", qte: 2 },
        ],
        debloque: "rang_C",
    },
    {
        id: "elixir_grand_soin",
        nom: "Grand Élixir de Soin",
        tier: "C", tierPlus: true,
        type: "potion",
        desc: "+150 PV. Soin massif pour les grandes batailles.",
        effect: { hp: 150, fatigue: 0 },
        svg: SVG_DB.potion,
        ingredients: [
            { id: "fiole_pv_e", nom: "Fiole de Soin II", qte: 3 },
        ],
        debloque: "rang_C",
    },

    // ══ RANG B+ ══
    {
        id: "lame_sang_b",
        nom: "Lame de Sang",
        tier: "B", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+100 FOR, +20 END, +10 VIT. Drain de vie passif.",
        buff: { force: 100, endurance: 20, vitesse: 10 },
        maxDurability: 28,
        svg: SVG_DB.epee,
        ingredients: [
            { id: "epee_basique", nom: "Épée Basique", qte: 1 },
            { id: "marteau_guerre_b", nom: "Marteau de Guerre", qte: 1 },
            { id: "dagues_combattant", nom: "Dagues du Combattant", qte: 1 },
        ],
        debloque: "rang_B",
    },
    {
        id: "sceptre_sang_b",
        nom: "Sceptre de Sang",
        tier: "B", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+120 INT, +20 FOR, +10 PER. Fusion physique/magique.",
        buff: { intelligence: 120, force: 20, perception: 10 },
        maxDurability: 26,
        svg: SVG_DB.sceptre,
        ingredients: [
            { id: "sceptre_mage", nom: "Sceptre du Mage", qte: 1 },
            { id: "dagues_combattant", nom: "Dagues du Combattant", qte: 1 },
            { id: "fiole_int_10h", nom: "Essence Mentale", qte: 3 },
        ],
        debloque: "rang_B",
    },
    {
        id: "bouclier_abyssal_b",
        nom: "Bouclier Abyssal",
        tier: "B", tierPlus: true,
        type: "bouclier", slots: "bouclier",
        desc: "Blocage 35%. +40 END, +30 INT, +100 Max HP.",
        buff: { endurance: 40, intelligence: 30, maxHp: 100 },
        blockRate: 35,
        maxDurability: 26,
        svg: SVG_DB.bouclier,
        ingredients: [
            { id: "bouclier_fer_d", nom: "Bouclier de Fer", qte: 1 },
            { id: "bouclier_mana_b", nom: "Bouclier de Mana", qte: 1 },
        ],
        debloque: "rang_B",
    },

    // ══ RANG A+ ══
    {
        id: "epee_abyssale_a",
        nom: "Épée Abyssale",
        tier: "A", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+280 FOR, +30 END. La lame qui brise les mondes.",
        buff: { force: 280, endurance: 30 },
        maxDurability: 35,
        svg: SVG_DB.epee,
        ingredients: [
            { id: "epee_monarque_a", nom: "Épée du Monarque", qte: 1 },
            { id: "marteau_guerre_b", nom: "Marteau de Guerre", qte: 1 },
        ],
        debloque: "rang_A",
    },
    {
        id: "armure_monarque_a",
        nom: "Armure du Monarque Suprême",
        tier: "A", tierPlus: true,
        type: "armure", slots: "armure",
        desc: "+900 Max HP, +20 END. Résistance absolue.",
        buff: { maxHp: 900, endurance: 20 },
        maxDurability: 40,
        svg: SVG_DB.armure,
        ingredients: [
            { id: "armure_divine_s", nom: "Armure Divine S", qte: 1 },
            { id: "armure_assassin_c", nom: "Armure de l'Assassin", qte: 1 },
        ],
        debloque: "rang_A",
    },

    // ══ RANG S+ ══
    {
        id: "sceptre_ultime_s",
        nom: "Sceptre de l'Infini",
        tier: "S", tierPlus: true,
        type: "arme", slots: "arme",
        desc: "+400 INT, +50 PER. Puissance magique absolue.",
        buff: { intelligence: 400, perception: 50 },
        maxDurability: 50,
        svg: SVG_DB.sceptre,
        ingredients: [
            { id: "sceptre_aug_ss", nom: "Sceptre Augmenté SS", qte: 1 },
            { id: "fiole_int_10h", nom: "Essence Mentale", qte: 5 },
        ],
        debloque: "rang_S",
    },
    {
        id: "elixir_transcendance",
        nom: "Élixir de Transcendance",
        tier: "S", tierPlus: true,
        type: "potion",
        desc: "+300 PV, -80 Fatigue. Réservé aux élites.",
        effect: { hp: 300, fatigue: -80 },
        svg: SVG_DB.potion,
        ingredients: [
            { id: "fiole_pv_e", nom: "Fiole de Soin II", qte: 3 },
            { id: "fiole_fat_d", nom: "Fiole Fatigue II", qte: 3 },
        ],
        debloque: "rang_S",
    },

 // ══ RECETTES DE FUSION SS ══
    {
        id: "lame_chaos_ss",
        nom: "Lame du Chaos",
        tier: "SS", tierPlus: false,
        type: "arme", slots: "arme",
        desc: "+350 FOR, +50 VIT. Fusion de deux épées légendaires. Instable et dévastateur.",
        buff: { force: 350, vitesse: 50 },
        maxDurability: 50,
        svg: SVG_DB.epee,
        ingredients: [
            { id: "b_epee_roi", nom: "Épée du Roi Déchu", qte: 1 },
            { id: "b_epee_crepuscule", nom: "Épée du Crépuscule", qte: 1 },
        ],
        debloque: "rang_S",
    },
    {
        id: "sceptre_infini_ss",
        nom: "Sceptre de l'Infini",
        tier: "SS", tierPlus: false,
        type: "arme", slots: "arme",
        desc: "+420 INT, +60 PER. Canalise l'énergie de deux sceptres maîtres.",
        buff: { intelligence: 420, perception: 60 },
        maxDurability: 48,
        svg: SVG_DB.sceptre,
        ingredients: [
            { id: "b_sceptre_etoile", nom: "Sceptre de l'Étoile", qte: 1 },
            { id: "b_sceptre_abyssal", nom: "Sceptre Abyssal", qte: 1 },
            { id: "b_parchemin_xp", nom: "Parchemin d'Expérience", qte: 2 },
        ],
        debloque: "rang_S",
    },
    {
        id: "armure_neant_ss",
        nom: "Armure du Néant",
        tier: "SS", tierPlus: false,
        type: "armure", slots: "armure",
        desc: "+2000 HP, +80 END, +40 VIT. Fusion d'abysse et d'ombre.",
        buff: { maxHp: 2000, endurance: 80, vitesse: 40 },
        maxDurability: 60,
        svg: SVG_DB.armure,
        ingredients: [
            { id: "b_armure_abysse", nom: "Armure de l'Abysse", qte: 1 },
            { id: "armure_ombre_c", nom: "Armure de l'Ombre", qte: 1 },
            { id: "b_fiole_end_s", nom: "Fiole d'Endurance Suprême", qte: 2 },
        ],
        debloque: "rang_S",
    },
    {
        id: "elixir_transcendance",
        nom: "Élixir de Transcendance",
        tier: "SS", tierPlus: false,
        type: "potion",
        desc: "+5 à TOUTES les stats permanentes. Utilisation unique.",
        effect: { force:5, intelligence:5, endurance:5, vitesse:5, perception:5 },
        svg: SVG_DB.potion,
        ingredients: [
            { id: "b_fiole_for_s", nom: "Fiole de Force Suprême", qte: 1 },
            { id: "b_fiole_int_s", nom: "Fiole d'Intelligence Suprême", qte: 1 },
            { id: "b_fiole_vit_s", nom: "Fiole de Vitesse Suprême", qte: 1 },
            { id: "b_fiole_end_s", nom: "Fiole d'Endurance Suprême", qte: 1 },
        ],
        debloque: "rang_S",
    },
    {
        id: "arc_cosmos_ss",
        nom: "Arc du Cosmos",
        tier: "SS", tierPlus: false,
        type: "arme", slots: "arme",
        desc: "+260 FOR, +90 PER. Fusion des deux arcs ultimes.",
        buff: { force: 260, perception: 90 },
        maxDurability: 52,
        svg: SVG_DB.arc,
        ingredients: [
            { id: "b_arc_eternite", nom: "Arc de l'Éternité", qte: 1 },
            { id: "b_arc_ombre", nom: "Arc des Ombres", qte: 1 },
            { id: "b_fiole_per_s", nom: "Fiole de Perception Suprême", qte: 2 },
        ],
        debloque: "rang_S",
    },

];

// ── CONDITIONS DE DÉBLOCAGE ──
function obtenirRecettesDebloquees() {
    const ri = state.rankIndex || 0;
    const RANG_IDX = { G:0, F:1, E:2, D:3, C:4, B:5, A:6, S:7, SS:8, SSS:9 };
    return CRAFT_ITEMS.filter(r => {
        if (r.debloque === "defaut") return true;
        if (r.debloque === "rang_D") return ri >= RANG_IDX["D"];
        if (r.debloque === "rang_C") return ri >= RANG_IDX["C"];
        if (r.debloque === "rang_B") return ri >= RANG_IDX["B"];
        if (r.debloque === "rang_A") return ri >= RANG_IDX["A"];
        if (r.debloque === "rang_S") return ri >= RANG_IDX["S"];
        return false;
    });
}

function obtenirRecettesVerrouillees() {
    const debloquees = obtenirRecettesDebloquees().map(r => r.id);
    return CRAFT_ITEMS.filter(r => !debloquees.includes(r.id));
}

// ── VÉRIFIER SI CRAFTABLE ──
function peutCrafter(recette) {
    return recette.ingredients.every(ing => {
        const inv = state.inventaire[ing.id];
        if (Array.isArray(inv)) return inv.length >= ing.qte;
        if (typeof inv === 'number') return inv >= ing.qte;
        return false;
    });
}

function compterIngredient(id) {
    const inv = state.inventaire[id];
    if (Array.isArray(inv)) return inv.length;
    if (typeof inv === 'number') return inv;
    return 0;
}

// ── ACTION CRAFT ──
function crafterItem(recetteId) {
    const recette = CRAFT_ITEMS.find(r => r.id === recetteId);
    if (!recette) return;
    if (!peutCrafter(recette)) { alert("Matériaux insuffisants !"); return; }

    // Consommer les ingrédients
    recette.ingredients.forEach(ing => {
        const inv = state.inventaire[ing.id];
        if (Array.isArray(inv)) {
            state.inventaire[ing.id].splice(0, ing.qte);
        } else {
            state.inventaire[ing.id] -= ing.qte;
        }
    });

    // Ajouter l'item crafté
    if (recette.type === "potion") {
        // Élixirs à effets multi-stats (transcendance)
        if (recette.effect && typeof recette.effect === 'object' && recette.effect.force !== undefined && !recette.effect.hp) {
            Object.entries(recette.effect).forEach(([k,v]) => { if(state[k]!==undefined) state[k]+=v; });
            afficherNotifCraft(recette); updateUI(); renderPanelCraft(); return;
        }
        state.inventaire[recette.id] = (state.inventaire[recette.id] || 0) + 1;
    } else {
        if (!state.inventaire[recette.id]) state.inventaire[recette.id] = [];
        state.inventaire[recette.id].push({ durabilité: recette.maxDurability });
    }

    // Stats craft
    if (!state.statsJeu) state.statsJeu = {};
    state.statsJeu.craftTotal = (state.statsJeu.craftTotal || 0) + 1;

    // Notif
    showForgeMsg('⚒️ ' + recette.nom + ' forgé avec succès !', '#f97316')
    updateUI();
    renderPanelCraft();
}

// ── SYSTÈME D'AMÉLIORATION D'ARMES ──
const UPGRADE_CHANCES = [0, 95, 90, 80, 70, 60, 50, 40, 30, 20, 15];
// Coût en "Pierre d'Amélioration" (id: pierre_amelio) par palier
const UPGRADE_COSTS = [0, 1, 1, 2, 2, 3, 3, 4, 5, 6, 8];

function getUpgradableItems() {
    const items = [];
    Object.entries(state.inventaire).forEach(([id, val]) => {
        if (!Array.isArray(val)) return;
        val.forEach((item, idx) => {
            const def = [...CRAFT_ITEMS, ...(typeof boutiqueItems !== 'undefined' ? boutiqueItems : [])].find(x => x.id === id);
            if (def && (def.type === "arme" || def.type === "armure" || def.type === "bouclier")) {
                items.push({ id, idx, def, item, level: item.niveau || 0 });
            }
        });
    });
    return items;
}

function ameliorerItem(itemId, itemIdx) {
    const inv = state.inventaire[itemId];
    if (!Array.isArray(inv) || !inv[itemIdx]) return;
    const item = inv[itemIdx];
    const level = item.niveau || 0;
    if (level >= 10) { showForgeMsg("⚠️ Niveau maximum atteint !","#f59e0b"); return; }

    const cout = UPGRADE_COSTS[level + 1];
    const pierres = state.inventaire["pierre_amelio"] || 0;
    if (pierres < cout) { showForgeMsg(`❌ Il faut ${cout} Pierre(s) d'Amélioration !`, "#ef4444"); return; }

    // Consommer les pierres
    state.inventaire["pierre_amelio"] = pierres - cout;

    const chance = UPGRADE_CHANCES[level + 1];
    const roll = Math.random() * 100;
    if (roll < chance) {
        inv[itemIdx].niveau = level + 1;
        // Boost les stats de 10% par niveau
        const def = CRAFT_ITEMS.find(x => x.id === itemId) || {};
        showForgeMsg(`✨ Amélioration réussie ! ${def.nom || itemId} est maintenant +${level+1}`, "#10b981");
        if (!state.statsJeu) state.statsJeu = {};
        state.statsJeu.amelioTotal = (state.statsJeu.amelioTotal || 0) + 1;
    } else {
        showForgeMsg(`💥 Échec ! La pierre est perdue... (chance était ${chance}%)`, "#ef4444");
    }
    updateUI();
    renderPanelCraft();
}

function showForgeMsg(txt, color) {
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid ${color};border-radius:12px;padding:14px 22px;z-index:5000;text-align:center;box-shadow:0 0 30px ${color}44;opacity:0;transition:all 0.4s ease;min-width:260px;font-size:0.9em;color:${color};font-weight:bold;`;
    notif.textContent = txt;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity="1"; notif.style.transform="translateX(-50%) translateY(0)"; }, 50);
    setTimeout(() => { notif.style.opacity="0"; notif.style.transform="translateX(-50%) translateY(-20px)"; }, 3200);
    setTimeout(() => notif.remove(), 3700);
}

// ── RENDER PANEL CRAFT ──
function renderPanelCraft() {
    const container = document.getElementById('craftContainer');
    if (!container) return;

    const debloquees = obtenirRecettesDebloquees();
    const verrouilees = obtenirRecettesVerrouillees();
    const craftTotal = state.statsJeu?.craftTotal || 0;
    const amelioTotal = state.statsJeu?.amelioTotal || 0;
    const activeTab = window._forgeTab || "forge";

    const ICONE = r => r.svg?.includes('epee') ? '⚔️' : r.svg?.includes('armure') ? '🛡' : r.svg?.includes('bouclier') ? '🛡️' : r.svg?.includes('sceptre') ? '🔮' : r.svg?.includes('arc') ? '🏹' : r.svg?.includes('potion') ? '🧪' : '⚒️';

    container.innerHTML = `
    <div class="window" style="border-color:#f97316;margin-bottom:15px;padding:14px;">
        <h1 style="color:#f97316;margin-bottom:4px;">[ FORGE DU SYSTÈME ]</h1>
        <p style="font-size:0.75em;color:#9ca3af;margin:0 0 10px;">Créez et améliorez vos équipements.</p>
        <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
            <button onclick="window._forgeTab='forge';renderPanelCraft();" style="flex:1;min-width:100px;padding:8px;border:2px solid ${activeTab==='forge'?'#f97316':'#374151'};background:${activeTab==='forge'?'#1a0a00':'#0b0f19'};color:${activeTab==='forge'?'#f97316':'#6b7280'};border-radius:8px;font-weight:bold;font-size:0.78em;cursor:pointer;">⚒️ Forge (${debloquees.length})</button>
            <button onclick="window._forgeTab='amelio';renderPanelCraft();" style="flex:1;min-width:100px;padding:8px;border:2px solid ${activeTab==='amelio'?'#a855f7':'#374151'};background:${activeTab==='amelio'?'#0f0a1a':'#0b0f19'};color:${activeTab==='amelio'?'#a855f7':'#6b7280'};border-radius:8px;font-weight:bold;font-size:0.78em;cursor:pointer;">✨ Amélioration</button>
            <button onclick="window._forgeTab='locked';renderPanelCraft();" style="flex:1;min-width:100px;padding:8px;border:2px solid ${activeTab==='locked'?'#6b7280':'#374151'};background:#0b0f19;color:${activeTab==='locked'?'#9ca3af':'#4b5563'};border-radius:8px;font-weight:bold;font-size:0.78em;cursor:pointer;">🔒 Verrou. (${verrouilees.length})</button>
        </div>
        <div style="font-size:0.72em;color:#6b7280;">⚒️ Forgés : <span style="color:#f97316;">${craftTotal}</span> &nbsp;|&nbsp; ✨ Améliorés : <span style="color:#a855f7;">${amelioTotal}</span></div>
    </div>`;

    // ── TAB FORGE ──
    if (activeTab === 'forge') {
        if (debloquees.length === 0) {
            container.innerHTML += `<div class="window"><p style="color:#6b7280;text-align:center;padding:20px;">Aucune recette disponible.</p></div>`;
            return;
        }
        // Filtres par type
        const types = [...new Set(debloquees.map(r => r.type))];
        const activeType = window._forgeTypeFilter || "tous";
        let filterHtml = `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px;">`;
        filterHtml += `<button onclick="window._forgeTypeFilter='tous';renderPanelCraft();" style="padding:5px 10px;border:1px solid ${activeType==='tous'?'#f97316':'#374151'};background:${activeType==='tous'?'#1a0a00':'#0b0f19'};color:${activeType==='tous'?'#f97316':'#6b7280'};border-radius:6px;font-size:0.72em;cursor:pointer;">Tous</button>`;
        const typeLabels = {arme:'⚔️ Armes', armure:'🛡 Armures', bouclier:'🛡️ Boucliers', potion:'🧪 Potions'};
        types.forEach(t => {
            filterHtml += `<button onclick="window._forgeTypeFilter='${t}';renderPanelCraft();" style="padding:5px 10px;border:1px solid ${activeType===t?'#f97316':'#374151'};background:${activeType===t?'#1a0a00':'#0b0f19'};color:${activeType===t?'#f97316':'#6b7280'};border-radius:6px;font-size:0.72em;cursor:pointer;">${typeLabels[t]||t}</button>`;
        });
        filterHtml += `</div>`;

        const filtered = activeType === 'tous' ? debloquees : debloquees.filter(r => r.type === activeType);
        let recipesHtml = `<div class="window" style="padding-top:10px;">${filterHtml}`;

        filtered.forEach(recette => {
            const craftable = peutCrafter(recette);
            const tierLabel = recette.tierPlus ? `${recette.tier}+` : recette.tier;
            const cardBorder = craftable ? "#f97316" : "#374151";
            const btnStyle = craftable ? `background:linear-gradient(135deg,#c2410c,#f97316);color:white;cursor:pointer;` : `background:#1f2937;color:#6b7280;cursor:not-allowed;`;

            let ingHtml = '';
            recette.ingredients.forEach(ing => {
                const dispo = compterIngredient(ing.id);
                const ok = dispo >= ing.qte;
                ingHtml += `<span style="color:${ok?'#10b981':'#ef4444'};font-size:0.68em;margin-right:8px;">${ok?'✅':'❌'} ${ing.nom}×${ing.qte} <span style="opacity:0.5;">(${dispo})</span></span>`;
            });

            recipesHtml += `
            <div style="background:#0b0f19;border:2px solid ${cardBorder};border-radius:10px;padding:12px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <div>
                        <span style="font-weight:bold;font-size:0.88em;">${recette.nom}</span>
                        <span style="font-size:0.62em;color:#f97316;font-weight:bold;margin-left:8px;">RANG ${tierLabel}</span>
                    </div>
                    <span style="font-size:1.6em;">${ICONE(recette)}</span>
                </div>
                <div style="font-size:0.7em;color:#9ca3af;margin-bottom:6px;">${recette.desc}</div>
                <div style="margin-bottom:8px;flex-wrap:wrap;display:flex;gap:2px;">${ingHtml}</div>
                <button onclick="crafterItem('${recette.id}')" ${craftable?'':'disabled'} style="width:100%;border:none;padding:9px;border-radius:6px;font-weight:bold;font-size:0.78em;text-transform:uppercase;${btnStyle}">
                    ${craftable ? "⚒️ Forger" : "🔒 Matériaux manquants"}
                </button>
            </div>`;
        });
        recipesHtml += `</div>`;
        container.innerHTML += recipesHtml;
    }

    // ── TAB AMÉLIORATION ──
    else if (activeTab === 'amelio') {
        const upgradables = getUpgradableItems();
        const pierres = state.inventaire["pierre_amelio"] || 0;

        let html = `<div class="window">
        <div style="background:#0f0a1a;border:1px solid #a855f7;border-radius:8px;padding:10px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;">
            <div>
                <div style="font-size:0.75em;color:#a855f7;font-weight:bold;">💎 Pierres d'Amélioration</div>
                <div style="font-size:1.1em;font-weight:bold;">${pierres}</div>
            </div>
            <div style="font-size:0.65em;color:#6b7280;text-align:right;">Taux : +1=95% +3=80%<br>+5=60% +7=40% +10=15%</div>
        </div>`;

        if (upgradables.length === 0) {
            html += `<p style="color:#6b7280;text-align:center;padding:20px;">Aucun équipement améliorable en inventaire.</p>`;
        } else {
            upgradables.forEach(({id, idx, def, item}) => {
                const level = item.niveau || 0;
                const maxed = level >= 10;
                const nextChance = maxed ? 0 : UPGRADE_CHANCES[level+1];
                const nextCost = maxed ? 0 : UPGRADE_COSTS[level+1];
                const canUpgrade = !maxed && pierres >= nextCost;
                const barW = (level/10)*100;
                const barColor = level>=8?'#ef4444':level>=5?'#f59e0b':'#a855f7';

                html += `
                <div style="background:#0b0f19;border:2px solid ${maxed?'#f59e0b':canUpgrade?'#a855f7':'#374151'};border-radius:10px;padding:12px;margin-bottom:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <div>
                            <span style="font-weight:bold;font-size:0.88em;">${def.nom}</span>
                            <span style="font-size:0.75em;color:#a855f7;font-weight:bold;margin-left:8px;">+${level}</span>
                            ${maxed?'<span style="font-size:0.6em;color:#f59e0b;margin-left:6px;">MAX</span>':''}
                        </div>
                        <span style="font-size:1.5em;">${ICONE(def)}</span>
                    </div>
                    <div style="background:#1f2937;border-radius:4px;height:6px;margin-bottom:8px;">
                        <div style="background:${barColor};width:${barW}%;height:6px;border-radius:4px;transition:width 0.3s;"></div>
                    </div>
                    ${maxed ? `<div style="text-align:center;color:#f59e0b;font-size:0.75em;font-weight:bold;padding:6px;">★ Niveau Maximum Atteint ★</div>` : `
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.68em;color:#9ca3af;margin-bottom:8px;">
                        <span>Coût : <strong style="color:#a855f7;">${nextCost} 💎</strong></span>
                        <span>Chance : <strong style="color:${nextChance>=70?'#10b981':nextChance>=40?'#f59e0b':'#ef4444'}">${nextChance}%</strong></span>
                        <span>→ +${level+1}</span>
                    </div>
                    <button onclick="ameliorerItem('${id}',${idx})" ${canUpgrade?'':'disabled'} style="width:100%;border:none;padding:9px;border-radius:6px;font-weight:bold;font-size:0.78em;text-transform:uppercase;${canUpgrade?'background:linear-gradient(135deg,#7c3aed,#a855f7);color:white;cursor:pointer;':'background:#1f2937;color:#6b7280;cursor:not-allowed;'}">
                        ${canUpgrade ? `✨ Améliorer vers +${level+1}` : pierres < nextCost ? `💎 ${nextCost} pierres requises` : '🔒 Impossible'}
                    </button>`}
                </div>`;
            });
        }
        html += `</div>`;
        container.innerHTML += html;
    }

    // ── TAB VERROUILLÉES ──
    else if (activeTab === 'locked') {
        const DEBLOQUE_LABELS = { rang_D:"Rang D", rang_C:"Rang C", rang_B:"Rang B", rang_A:"Rang A", rang_S:"Rang S" };
        let html = `<div class="window">`;
        verrouilees.forEach(recette => {
            const tierLabel = recette.tierPlus ? `${recette.tier}+` : recette.tier;
            html += `
            <div style="background:#080c14;border:1px solid #1f2937;border-radius:8px;padding:10px;margin-bottom:8px;opacity:0.55;display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <div style="font-weight:bold;font-size:0.82em;">🔒 ${recette.nom} <span style="color:#374151;font-size:0.8em;">[${tierLabel}]</span></div>
                    <div style="font-size:0.66em;color:#374151;margin-top:3px;">${recette.desc}</div>
                </div>
                <div style="font-size:0.65em;color:#f59e0b;font-weight:bold;white-space:nowrap;margin-left:10px;">${DEBLOQUE_LABELS[recette.debloque]||'?'}</div>
            </div>`;
        });
        html += `</div>`;
        container.innerHTML += html;
    }
}