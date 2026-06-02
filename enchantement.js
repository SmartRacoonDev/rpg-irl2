// ╔══════════════════════════════════════════════════════╗
// ║  MODULE ENCHANTEMENT — Pierres de Mana               ║
// ╚══════════════════════════════════════════════════════╝

// 3 types de Pierres de Mana
const PIERRES_MANA = {
    feu: {
        id: "pierre_feu",
        nom: "Pierre de Mana Enflammée",
        emoji: "🔴",
        couleur: "#ef4444",
        tier: "D",
        desc: "Enchante une arme : +15% FOR, chance de brûlure (5% dégâts bonus).",
        bonusType: "arme",
        buff: { force: 0 }, // Calculé dynamiquement
        dropChanceParRang: { G:0, F:0, E:0.05, D:0.08, C:0.10, B:0.12, A:0.15, S:0.18, SS:0.20, SSS:0.25 },
    },
    glace: {
        id: "pierre_glace",
        nom: "Pierre de Mana Glacée",
        emoji: "🔵",
        couleur: "#3b82f6",
        tier: "D",
        desc: "Enchante une armure : +15% Max HP, régénération lente entre les vagues.",
        bonusType: "armure",
        buff: { maxHp: 0 },
        dropChanceParRang: { G:0, F:0, E:0.04, D:0.07, C:0.09, B:0.11, A:0.14, S:0.17, SS:0.19, SSS:0.24 },
    },
    foudre: {
        id: "pierre_foudre",
        nom: "Pierre de Mana Foudroyante",
        emoji: "⚡",
        couleur: "#fbbf24",
        tier: "C",
        desc: "Enchante n'importe quel équipement : +10% à toutes les stats, +5% chance de critique.",
        bonusType: "tous",
        buff: {},
        dropChanceParRang: { G:0, F:0, E:0, D:0.03, C:0.06, B:0.09, A:0.12, S:0.15, SS:0.18, SSS:0.22 },
    },
};

// Obtenir les drops de pierres selon le rang du donjon
function calculerDropPierres(rang) {
    const pierresDrop = [];
    for (const type in PIERRES_MANA) {
        const p = PIERRES_MANA[type];
        const chance = p.dropChanceParRang[rang] || 0;
        if (Math.random() < chance) {
            pierresDrop.push(type);
        }
    }
    return pierresDrop;
}

// Ajouter des pierres à l'inventaire
function ajouterPierres(pierresToDrop) {
    if (!state.pierresMana) state.pierresMana = { feu: 0, glace: 0, foudre: 0 };
    pierresToDrop.forEach(type => {
        state.pierresMana[type] = (state.pierresMana[type] || 0) + 1;
    });
    return pierresToDrop;
}

// Enchanter un item crafté
function enchanterItem(itemId, typepierre) {
    if (!state.pierresMana || (state.pierresMana[typepierre] || 0) <= 0) {
        alert("Aucune pierre disponible !");
        return false;
    }
    if (!state.enchantements) state.enchantements = {};
    const enchActuel = state.enchantements[itemId];
    if (enchActuel && enchActuel.type === typepierre) {
        alert("Cet item est déjà enchanté avec cette pierre !");
        return false;
    }

    const item = [...boutiqueItems, ...(typeof CRAFT_ITEMS !== 'undefined' ? CRAFT_ITEMS : [])].find(i => i.id === itemId);
    if (!item) return false;

    const pierre = PIERRES_MANA[typepierre];
    // Vérif compatibilité
    if (pierre.bonusType !== 'tous' && item.slots !== pierre.bonusType) {
        alert(`Cette pierre n'est compatible qu'avec les ${pierre.bonusType}s !`);
        return false;
    }

    state.pierresMana[typepierre]--;
    state.enchantements[itemId] = { type: typepierre, appliquéLe: new Date().toLocaleDateString('fr-FR') };
    if (typeof ajouterEntreeJournal === 'function') {
        ajouterEntreeJournal("craft", `Enchantement ${pierre.emoji} ${pierre.nom} appliqué sur "${item.nom}"`);
    }
    afficherNotifEnchantement(pierre, item);
    updateUI();
    return true;
}

// Bonus apporté par un enchantement à un item équipé
function obtenirBonusEnchantement(itemId, stat) {
    if (!state.enchantements || !state.enchantements[itemId]) return 0;
    const type = state.enchantements[itemId].type;
    const item = [...boutiqueItems, ...(typeof CRAFT_ITEMS !== 'undefined' ? CRAFT_ITEMS : [])].find(i => i.id === itemId);
    if (!item || !item.buff) return 0;

    let bonus = 0;
    if (type === 'feu' && item.buff[stat]) {
        bonus = Math.floor(item.buff[stat] * 0.15); // +15%
    } else if (type === 'glace' && stat === 'maxHp' && item.buff[stat]) {
        bonus = Math.floor(item.buff[stat] * 0.15); // +15% HP
    } else if (type === 'foudre' && item.buff[stat]) {
        bonus = Math.floor(item.buff[stat] * 0.10); // +10% tout
    }
    return bonus;
}

// Intégration dans obtenirStatTotale (à appeler depuis core.js)
function obtenirBonusEnchantementsTotaux(stat) {
    if (!state.enchantements) return 0;
    let total = 0;
    for (let slot in state.equipped) {
        const eq = state.equipped[slot];
        if (eq) total += obtenirBonusEnchantement(eq.id, stat);
    }
    return total;
}

function afficherNotifEnchantement(pierre, item) {
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid ${pierre.couleur};border-radius:14px;padding:16px 22px;z-index:5000;text-align:center;box-shadow:0 0 40px ${pierre.couleur}55;opacity:0;transition:all 0.4s ease;min-width:270px;`;
    notif.innerHTML = `
        <div style="font-size:0.65em;color:${pierre.couleur};font-weight:bold;text-transform:uppercase;letter-spacing:3px;">⚒️ ENCHANTEMENT RÉUSSI</div>
        <div style="font-size:1.4em;margin:6px 0;">${pierre.emoji} ${pierre.nom}</div>
        <div style="font-size:0.78em;color:white;">appliqué sur <span style="font-weight:bold;">${item.nom}</span></div>
        <div style="font-size:0.7em;color:#9ca3af;margin-top:4px;">${pierre.desc}</div>`;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity='1'; notif.style.transform='translateX(-50%) translateY(0)'; }, 50);
    setTimeout(() => { notif.style.opacity='0'; notif.style.transform='translateX(-50%) translateY(-20px)'; }, 3500);
    setTimeout(() => notif.remove(), 4000);
}

// Render panel enchantement (dans la Forge)
function renderPanelEnchantement(container) {
    if (!container) return;
    const pierres = state.pierresMana || { feu:0, glace:0, foudre:0 };
    const enchants = state.enchantements || {};

    let html = `<div class="window" style="border-color:#fbbf24;margin-top:15px;">
        <h1 style="color:#fbbf24;">[ ENCHANTEMENT DE MANA ]</h1>
        <p style="font-size:0.75em;color:#9ca3af;margin-bottom:12px;">Appliquez des Pierres de Mana sur vos équipements craftés pour les surpasser encore davantage. Droppées dans les donjons rang E+.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:15px;">`;

    for (const type in PIERRES_MANA) {
        const p = PIERRES_MANA[type];
        const qte = pierres[type] || 0;
        html += `<div style="background:#080c14;border:2px solid ${qte>0?p.couleur:'#1f2937'};border-radius:8px;padding:10px;text-align:center;">
            <div style="font-size:1.6em;">${p.emoji}</div>
            <div style="font-size:0.7em;font-weight:bold;color:${qte>0?p.couleur:'#374151'};margin-top:4px;">${qte > 0 ? `×${qte}` : 'Aucune'}</div>
            <div style="font-size:0.6em;color:#6b7280;margin-top:2px;">${type.charAt(0).toUpperCase()+type.slice(1)}</div>
        </div>`;
    }
    html += `</div>`;

    // Équipements enchantables
    const equippedItems = Object.values(state.equipped).filter(Boolean);
    // Items craftés en inventaire
    const craftItems = typeof CRAFT_ITEMS !== 'undefined'
        ? CRAFT_ITEMS.filter(ci => {
            const inv = state.inventaire[ci.id];
            return (Array.isArray(inv) && inv.length > 0);
        }) : [];

    const itemsEnchan = [...equippedItems.map(eq => {
        const item = boutiqueItems.find(i => i.id === eq.id);
        return item ? { ...item, source: 'equip' } : null;
    }).filter(Boolean), ...craftItems.map(i => ({ ...i, source: 'craft' }))];

    if (itemsEnchan.length === 0) {
        html += `<p style="color:#6b7280;font-size:0.82em;text-align:center;">Équipez ou craftez des items pour les enchanter.</p>`;
    } else {
        html += `<div style="display:flex;flex-direction:column;gap:8px;">`;
        itemsEnchan.forEach(item => {
            const enchant = enchants[item.id];
            const pierre = enchant ? PIERRES_MANA[enchant.type] : null;
            html += `<div style="background:#080c14;border:1px solid ${pierre?pierre.couleur:'#1f2937'};border-radius:8px;padding:10px;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="tier-${item.tier}" style="font-size:0.7em;font-weight:bold;">[${item.tier}]</span>
                    <span style="font-size:0.82em;font-weight:bold;flex:1;">${item.nom}</span>
                    ${pierre ? `<span style="font-size:1.2em;">${pierre.emoji}</span>` : ''}
                </div>
                ${pierre ? `<div style="font-size:0.68em;color:${pierre.couleur};margin-bottom:6px;">✨ Enchanté : ${pierre.nom} (${pierre.desc})</div>` : ''}
                <div style="display:flex;gap:6px;">
                    ${Object.keys(PIERRES_MANA).map(type => {
                        const p = PIERRES_MANA[type];
                        const qte = pierres[type] || 0;
                        const alreadyThis = enchant && enchant.type === type;
                        return `<button onclick="enchanterItem('${item.id}','${type}')" ${(qte<=0||alreadyThis)?'disabled':''}
                            style="flex:1;padding:5px;border:none;border-radius:5px;font-size:0.65em;font-weight:bold;cursor:${(qte>0&&!alreadyThis)?'pointer':'not-allowed'};
                            background:${alreadyThis?p.couleur+'44':(qte>0?`linear-gradient(135deg,${p.couleur}99,${p.couleur})`:'#1f2937')};
                            color:${(qte>0||alreadyThis)?'white':'#6b7280'};">
                            ${p.emoji}${alreadyThis?' ✓':''}
                        </button>`;
                    }).join('')}
                </div>
            </div>`;
        });
        html += `</div>`;
    }
    html += `</div>`;
    container.innerHTML += html;
}