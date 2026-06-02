// ╔══════════════════════════════════════════════════════╗
// ║  MODULE PIERRES MAGIQUES                             ║
// ║  Stats aléatoires à l'obtention selon le rang        ║
// ╚══════════════════════════════════════════════════════╝

const STATS_POSSIBLES = ['force','intelligence','vitesse','endurance','perception','maxHp'];

// ── TABLE DES PROBABILITÉS PAR RANG ──
// Chaque entrée : { points: X, chances: [ {prob:1.0}, {prob:0.1}, ... ] }
// points = total de points à répartir sur les stats garanties
// chances = tableau de rolls supplémentaires avec leur probabilité
const PIERRE_RANG_CONFIG = {
    "C":  { points:1, bonusRolls:[ {prob:0.10, pts:1}, {prob:0.03, pts:1} ] },
    "B":  { points:2, bonusRolls:[ {prob:0.25, pts:1}, {prob:0.08, pts:1}, {prob:0.02, pts:1} ] },
    "A":  { points:3, bonusRolls:[ {prob:0.40, pts:1}, {prob:0.15, pts:1}, {prob:0.05, pts:1} ] },
    "S":  { points:4, bonusRolls:[ {prob:0.60, pts:2}, {prob:0.25, pts:1}, {prob:0.10, pts:1} ] },
    "SS": { points:5, bonusRolls:[ {prob:0.75, pts:2}, {prob:0.40, pts:2}, {prob:0.15, pts:1} ] },
    "SSS":{ points:7, bonusRolls:[ {prob:1.00, pts:3}, {prob:0.50, pts:3}, {prob:0.20, pts:2}, {prob:0.10, pts:1} ] },
};

// ── CATALOGUE DES 10 PIERRES ──
function getPierresCatalogue() { return [
    { id:"pierre_c1",   nom:"Pierre d'Éveil",        tier:"C",   svg:SVG_DB.parchemin },
    { id:"pierre_c2",   nom:"Pierre de l'Ombre",      tier:"C",   svg:SVG_DB.parchemin },
    { id:"pierre_b1",   nom:"Pierre de Feu",          tier:"B",   svg:SVG_DB.parchemin },
    { id:"pierre_b2",   nom:"Pierre de Glace",        tier:"B",   svg:SVG_DB.parchemin },
    { id:"pierre_a1",   nom:"Pierre du Vide",         tier:"A",   svg:SVG_DB.parchemin },
    { id:"pierre_a2",   nom:"Pierre de Sang",         tier:"A",   svg:SVG_DB.parchemin },
    { id:"pierre_s1",   nom:"Pierre Céleste",         tier:"S",   svg:SVG_DB.parchemin },
    { id:"pierre_s2",   nom:"Pierre Abyssale",        tier:"S",   svg:SVG_DB.parchemin },
    { id:"pierre_ss1",  nom:"Pierre du Monarque",     tier:"SS",  svg:SVG_DB.parchemin },
    { id:"pierre_sss1", nom:"Pierre de l'Éternité",   tier:"SSS", svg:SVG_DB.parchemin },
];}

// ── GÉNÉRATION DES STATS ALÉATOIRES ──
function genererStatsPierre(tier) {
    const config = PIERRE_RANG_CONFIG[tier];
    if (!config) return {};

    let totalPoints = config.points;

    // Rolls bonus
    for (const roll of config.bonusRolls) {
        if (Math.random() < roll.prob) totalPoints += roll.pts;
    }

    // Répartir les points sur des stats aléatoires
    const stats = {};
    const statsDispos = [...STATS_POSSIBLES];

    for (let i = 0; i < totalPoints; i++) {
        // Choisir une stat aléatoire parmi celles disponibles
        const idx = Math.floor(Math.random() * statsDispos.length);
        const stat = statsDispos[idx];
        stats[stat] = (stats[stat] || 0) + 1;
        // Retirer la stat si elle a déjà trop de points (max 5 par stat)
        if (stats[stat] >= 5) statsDispos.splice(idx, 1);
        if (statsDispos.length === 0) break;
    }

    return stats;
}

// ── OBTENIR UNE PIERRE (drop ou don) ──
function obtenirPierre(pierreId) {
    const pierre = getPierresCatalogue().find(p => p.id === pierreId);
    if (!pierre) return;

    const stats = genererStatsPierre(pierre.tier);
    const instance = { id: pierreId, stats };

    if (!state.inventaire[pierreId]) state.inventaire[pierreId] = [];
    state.inventaire[pierreId].push(instance);

    // Afficher les stats obtenues
    const statsTexte = Object.entries(stats)
        .map(([k,v]) => `+${v} ${k.toUpperCase()}`)
        .join(', ');
    alert(`💎 Pierre obtenue : ${pierre.nom} [${pierre.tier}]\n${statsTexte}`);

    sauvegarder();
    updateUI();
}

// ── ÉQUIPER UNE PIERRE ──
function equiperPierre(pierreId, index) {
    const pierre = getPierresCatalogue().find(p => p.id === pierreId);
    if (!pierre) return;
    const instance = state.inventaire[pierreId]?.[index];
    if (!instance) return;

    // Déséquiper la pierre actuelle si présente
    if (state.equipped.pierre) {
        const ancienne = state.equipped.pierre;
        if (!state.inventaire[ancienne.id]) state.inventaire[ancienne.id] = [];
        state.inventaire[ancienne.id].push({ id: ancienne.id, stats: ancienne.stats });
    }

    state.equipped.pierre = { id: pierreId, stats: instance.stats };
    state.inventaire[pierreId].splice(index, 1);
    sauvegarder();
    updateUI();
}

// ── DÉSÉQUIPER LA PIERRE ──
function desequiperPierre() {
    if (!state.equipped.pierre) return;
    const eq = state.equipped.pierre;
    if (!state.inventaire[eq.id]) state.inventaire[eq.id] = [];
    state.inventaire[eq.id].push({ id: eq.id, stats: eq.stats });
    state.equipped.pierre = null;
    sauvegarder();
    updateUI();
}

// ── BONUS STATS DE LA PIERRE ÉQUIPÉE ──
// À appeler dans obtenirStatTotale() dans core.js
function obtenirBuffPierre(nomStat) {
    if (!state.equipped?.pierre?.stats) return 0;
    return state.equipped.pierre.stats[nomStat] || 0;
}

// ── RENDER PIERRES DANS L'INVENTAIRE ──
function renderPierresInventaire(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    for (const pierre of getPierresCatalogue()) {
        const instances = state.inventaire[pierre.id] || [];
        instances.forEach((inst, idx) => {
            const statsTexte = Object.entries(inst.stats)
                .map(([k,v]) => `+${v} ${k.toUpperCase()}`)
                .join(' · ');
            html += `<div class="item-card tier-${pierre.tier}" style="padding:10px;display:flex;flex-direction:column;min-height:180px;">
                <div class="item-svg-container" style="flex:1;">${pierre.svg}</div>
                <strong style="font-size:0.78em;display:block;text-align:center;">${pierre.nom}</strong>
                <span style="font-size:0.65em;color:#a78bfa;display:block;margin:3px 0;text-align:center;">${statsTexte}</span>
                <button class="btn" style="font-size:0.68em;padding:5px;width:100%;margin-top:auto;" onclick="equiperPierre('${pierre.id}',${idx})">Équiper</button>
            </div>`;
        });
    }

    // Pierre équipée
    if (state.equipped?.pierre) {
        const eq = state.equipped.pierre;
        const pierre = getPierresCatalogue().find(p => p.id === eq.id);
        if (pierre) {
            const statsTexte = Object.entries(eq.stats)
                .map(([k,v]) => `+${v} ${k.toUpperCase()}`)
                .join(' · ');
            html += `<div class="item-card tier-${pierre.tier}" style="padding:10px;border-color:#f59e0b;display:flex;flex-direction:column;min-height:180px;">
                <div class="item-svg-container" style="flex:1;">${pierre.svg}</div>
                <strong style="font-size:0.78em;display:block;text-align:center;">${pierre.nom}</strong>
                <span style="font-size:0.65em;color:#a78bfa;display:block;margin:3px 0;text-align:center;">${statsTexte}</span>
                <span style="font-size:0.65em;color:#f59e0b;display:block;text-align:center;">💎 Équipée</span>
                <button class="btn btn-danger" style="font-size:0.68em;padding:5px;width:100%;margin-top:auto;" onclick="desequiperPierre()">Déséquiper</button>
            </div>`;
        }
    }

    container.innerHTML = html || `<p style="color:#6b7280;font-size:0.85em;grid-column:1/-1;text-align:center;">Aucune pierre.</p>`;
}