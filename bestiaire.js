// ╔══════════════════════════════════════════════════════╗
// ║  MODULE BESTIAIRE — Encyclopédie des Monstres        ║
// ╚══════════════════════════════════════════════════════╝

// Faiblesses par type de monstre
const FAIBLESSES_DB = {
    gobelin:   { type:"air",      faible:"glace",   resistant:"physique", emoji:"🌪️", note:"Vulnérable au froid. Fuit si isolé." },
    slime:     { type:"physique", faible:"abyssal",  resistant:"glace",   emoji:"⚔️", note:"Résiste au froid. Sensible à l'abyssal." },
    loup:      { type:"physique", faible:"abyssal",  resistant:"glace",   emoji:"⚔️", note:"Immunisé au froid. Vulnérable à l'abyssal." },
    araignee:  { type:"abyssal",  faible:"physique", resistant:"feu",     emoji:"🌀", note:"Toile ralentit. Sensible au physique." },
    squelette: { type:"abyssal",  faible:"physique", resistant:"feu",     emoji:"🌀", note:"Immunisé poison. Physique efficace." },
    ours:      { type:"physique", faible:"abyssal",  resistant:"glace",   emoji:"⚔️", note:"Résiste au froid. Rage à 30% HP." },
    demon:     { type:"feu",      faible:"glace",    resistant:"air",     emoji:"🔥", note:"Immunisé à l'air. Glace fatale." },
    dragon:    { type:"feu",      faible:"glace",    resistant:"air",     emoji:"🔥", note:"Immunisé au feu. Souffle glaçant recommandé." },
    liche:     { type:"abyssal",  faible:"physique", resistant:"feu",     emoji:"🌀", note:"Nécromancien — se régénère si non interrompu." },
    golem:     { type:"physique", faible:"abyssal",  resistant:"glace",   emoji:"⚔️", note:"Armure naturelle. Abyssal efficace." },
};

const ELEMENT_COLORS = {
    feu:"#f97316", glace:"#38bdf8", physique:"#94a3b8",
    air:"#86efac", abyssal:"#7c3aed", energie_noire:"#ccff00"
};
const ELEMENT_EMOJIS = {
    feu:"🔥", glace:"❄️", physique:"⚔️",
    air:"🌪️", abyssal:"🌀", energie_noire:"🌑"
};
const TYPE_FAIBLESSES = {
    feu:           "vent",
    glace:         "physique",
    physique:      "abyssal",
    vent:          "glace",
    abyssal:       "glace",
    energie_noire: null
};
const TYPE_AVANTAGES = {
    feu:           "glace",
    glace:         "abyssal",
    physique:      "vent",
    vent:          "feu",
    abyssal:       "physique",
    energie_noire: "all"
};

// Enregistrer un kill dans le bestiaire
function enregistrerKillBestiaire(ennemi) {
    if (!state.bestiaire) state.bestiaire = {};
    const sprite = ennemi.sprite || 'gobelin';
    if (!state.bestiaire[sprite]) {
        state.bestiaire[sprite] = {
            nom: ennemi.nom.replace(/👑 \[BOSS\] |⚡ \[MINI-BOSS\] /,''),
            sprite,
            kills: 0,
            maxDegats: 0,
            premierRencontreRang: ennemi.rang || '?',
            premierRencontreDate: new Date().toLocaleDateString('fr-FR'),
            bossKills: 0,
        };
    }
    const entry = state.bestiaire[sprite];
    entry.kills++;
    if (ennemi.isBoss || ennemi.isMiniBoss) entry.bossKills++;
    // Màj stats
    if (!state.statsJeu) state.statsJeu = {};
    state.statsJeu.monstresTotal = (state.statsJeu.monstresTotal || 0) + 1;
}

// Render panel bestiaire
function renderBestiaire() {
    const container = document.getElementById('bestiaireContainer');
    if (!container) return;
    container.innerHTML = '';

    const bestiaire = state.bestiaire || {};
    const total = Object.keys(bestiaire).length;
    const totalPossible = Object.keys(FAIBLESSES_DB).length;
    const pct = Math.round((total / totalPossible) * 100);

    // En-tête
    container.innerHTML += `
    <div class="window" style="border-color:#10b981;">
        <h1 style="color:#10b981;">[ BESTIAIRE DU CHASSEUR ]</h1>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div style="font-size:0.82em;color:#9ca3af;">${total}/${totalPossible} créatures découvertes</div>
            <div style="font-size:0.82em;color:#10b981;font-weight:bold;">${pct}% complété</div>
        </div>
        <div style="background:#111827;border-radius:6px;height:8px;overflow:hidden;border:1px solid #1f2937;">
            <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#059669,#10b981);transition:width 0.5s;"></div>
        </div>
        <div style="font-size:0.72em;color:#6b7280;margin-top:8px;">🗡️ ${(state.statsJeu?.monstresTotal||0).toLocaleString()} monstres éliminés au total</div>
    </div>`;

    if (total === 0) {
        container.innerHTML += `<div class="window" style="border-color:#1f2937;text-align:center;">
            <p style="color:#6b7280;font-size:0.85em;">Aucune créature rencontrée.<br>Explorez les donjons pour remplir le bestiaire.</p>
        </div>`;
        return;
    }

    // Entrées découvertes
    container.innerHTML += `<div class="window"><h1>[ CRÉATURES DÉCOUVERTES ]</h1>`;
    const grid = document.createElement('div');
    grid.style.cssText = 'display:flex;flex-direction:column;gap:10px;';

    Object.values(bestiaire).forEach(entry => {
        const fw = FAIBLESSES_DB[entry.sprite] || {};
        const spriteSvg = ENEMY_SPRITES[entry.sprite] || ENEMY_SPRITES.gobelin;
        const smallSvg = spriteSvg.replace('width="70"','width="44"').replace('height="70"','height="44"');
        const tierColor = entry.premierRencontreRang ? `var(--color-${entry.premierRencontreRang.toLowerCase()},#9ca3af)` : '#9ca3af';

        grid.innerHTML += `
        <div style="background:#080c14;border:1px solid #1f2937;border-radius:10px;padding:12px;display:flex;gap:12px;align-items:flex-start;">
            <div style="flex-shrink:0;width:50px;height:50px;display:flex;align-items:center;justify-content:center;background:#0d1117;border-radius:8px;color:${tierColor};">
                ${smallSvg}
            </div>
            <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <div style="font-weight:bold;font-size:0.88em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${entry.nom}</div>
                    <div style="font-size:0.65em;color:#6b7280;flex-shrink:0;margin-left:8px;">×${entry.kills.toLocaleString()}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                    ${fw.faible ? `<span style="font-size:0.62em;padding:2px 6px;border-radius:4px;background:rgba(16,185,129,0.15);border:1px solid #10b981;color:#10b981;">✅ ${fw.faible}</span>` : ''}
                    ${fw.resistant ? `<span style="font-size:0.62em;padding:2px 6px;border-radius:4px;background:rgba(239,68,68,0.1);border:1px solid #ef4444;color:#ef4444;">🛡 ${fw.resistant}</span>` : ''}
                    ${entry.bossKills > 0 ? `<span style="font-size:0.62em;padding:2px 6px;border-radius:4px;background:rgba(245,158,11,0.15);border:1px solid #f59e0b;color:#f59e0b;">👑 Boss ×${entry.bossKills}</span>` : ''}
                </div>
                ${fw.note ? `<div style="font-size:0.68em;color:#6b7280;font-style:italic;">"${fw.note}"</div>` : ''}
                <div style="font-size:0.62em;color:#374151;margin-top:3px;">1ère rencontre : Rang ${entry.premierRencontreRang} — ${entry.premierRencontreDate}</div>
            </div>
        </div>`;
    });
    container.querySelector('.window').appendChild(grid);
    container.querySelector('.window').innerHTML += '</div>';

    // Créatures non découvertes
    const inconnus = Object.keys(FAIBLESSES_DB).filter(k => !bestiaire[k]);
    if (inconnus.length > 0) {
        let html = `<div class="window" style="border-color:#1f2937;"><h1 style="color:#374151;">[ CRÉATURES INCONNUES ]</h1><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">`;
        inconnus.forEach(k => {
            html += `<div style="background:#050810;border:1px solid #1f2937;border-radius:8px;padding:10px;text-align:center;opacity:0.4;">
                <div style="font-size:1.5em;filter:grayscale(1);">❓</div>
                <div style="font-size:0.72em;color:#374151;margin-top:4px;">Créature inconnue</div>
            </div>`;
        });
        html += `</div></div>`;
        container.innerHTML += html;
    }
}