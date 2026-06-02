// ╔══════════════════════════════════════════════════════╗
// ║  MODULE JOURNAL — Journal du Chasseur                ║
// ╚══════════════════════════════════════════════════════╝
 
// Ajouter une entrée au journal
function ajouterEntreeJournal(type, message) {
    if (!state.journal) state.journal = [];
    state.journal.unshift({
        date: new Date().toLocaleString('fr-FR', {day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),
        type, // "donjon", "quete", "titre", "niveau", "defaite", "craft", "event"
        msg: message
    });
    // Garder max 50 entrées
    if (state.journal.length > 50) state.journal = state.journal.slice(0, 50);
}
 
// ── RENDER JOURNAL ──
function renderJournal() {
    const container = document.getElementById('journalContainer');
    if (!container) return;
    container.innerHTML = "";
 
    const sj = state.statsJeu || {};
    const rep = REPUTATION_DATA[state.reputation] || REPUTATION_DATA[0];
 
    // ── Carte identité chasseur ──
    container.innerHTML += `
    <div class="window" style="border-color:${rep.couleur};background:linear-gradient(135deg,rgba(5,7,15,0.95),rgba(10,15,30,0.95));">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
                <h1 style="color:${rep.couleur};margin-bottom:4px;">[ IDENTITÉ DU CHASSEUR ]</h1>
                <div style="font-size:2em;font-weight:bold;color:${rep.couleur};text-shadow:0 0 15px ${rep.couleur}88;">RANG ${RANKS[state.rankIndex]}</div>
                <div style="font-size:1em;color:white;font-weight:bold;margin-top:4px;">${rep.label}</div>
                <div style="font-size:0.75em;color:#6b7280;font-style:italic;margin-top:4px;">"${rep.desc}"</div>
            </div>
            <div style="text-align:right;">
                <div style="font-size:2.5em;">🗡️</div>
                <div style="font-size:0.7em;color:#6b7280;">Nv. ${state.lvl}</div>
            </div>
        </div>
    </div>`;
 
    // ── Statistiques globales ──
    container.innerHTML += `
    <div class="window">
        <h1>[ STATISTIQUES DE COMBAT ]</h1>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${statCard("🏆","Donjons complétés", sj.donjonTotal||0, "#10b981")}
            ${statCard("💀","Défaites subies",    sj.defaites||0,    "#ef4444")}
            ${statCard("⚔️","Coups critiques",    sj.critsInfliges||0,"#f97316")}
            ${statCard("🔮","Sorts lancés",       sj.sortsLances||0,  "#818cf8")}
            ${statCard("🛡️","Blocages réussis",   sj.blocsReussis||0, "#f59e0b")}
            ${statCard("🧪","Potions bues",       sj.potionsUtilisees||0,"#a855f7")}
            ${statCard("⚒️","Objets forgés",      sj.craftTotal||0,   "#f97316")}
            ${statCard("📋","Quêtes complétées",  sj.quetesCompletees||0,"#3b82f6")}
        </div>
    </div>`;
 
    // ── Donjons par rang ──
    const rangsDonjon = ["G","F","E","D","C","B","A","S","SS","SSS"];
    const donjonData = rangsDonjon.map(r => ({ rang:r, count:sj[`donjon${r}`]||0 })).filter(d => d.count > 0);
    if (donjonData.length > 0) {
        let html = `<div class="window"><h1>[ DONJONS PAR RANG ]</h1><div style="display:flex;flex-direction:column;gap:6px;">`;
        donjonData.forEach(d => {
            const maxBar = Math.max(...donjonData.map(x=>x.count));
            const pct = (d.count / maxBar) * 100;
            html += `<div style="display:flex;align-items:center;gap:8px;">
                <span class="tier-${d.rang}" style="font-weight:bold;font-size:0.8em;width:28px;">RANG ${d.rang}</span>
                <div style="flex:1;background:#111827;border-radius:4px;height:10px;overflow:hidden;">
                    <div style="width:${pct}%;height:100%;background:var(--color-${d.rang.toLowerCase()});transition:width 0.5s;"></div>
                </div>
                <span style="font-size:0.75em;color:#9ca3af;width:24px;text-align:right;">${d.count}</span>
            </div>`;
        });
        html += `</div></div>`;
        container.innerHTML += html;
    }
 
    // ── Meilleur équipement actuel ──
    const equips = Object.values(state.equipped).filter(Boolean);
    if (equips.length > 0) {
        let html = `<div class="window" style="border-color:#374151;"><h1>[ ÉQUIPEMENT ACTUEL ]</h1>`;
        equips.forEach(eq => {
            const item = boutiqueItems.find(i => i.id === eq.id);
            if (!item) return;
            const pct = item.maxDurability ? Math.round((eq.durabilité/item.maxDurability)*100) : 100;
            const durColor = pct < 25 ? "#ef4444" : pct < 50 ? "#f97316" : "#10b981";
            html += `<div style="display:flex;align-items:center;gap:10px;padding:8px;border-bottom:1px solid #1f2937;">
                <span class="tier-${item.tier}" style="font-size:0.8em;font-weight:bold;min-width:40px;">[${item.tier}]</span>
                <span style="flex:1;font-size:0.82em;">${item.nom}</span>
                ${item.maxDurability ? `<span style="font-size:0.7em;color:${durColor};">🔧 ${pct}%</span>` : ''}
            </div>`;
        });
        html += `</div>`;
        container.innerHTML += html;
    }
 
    // ── Titres obtenus ──
    const titres = state.titresObtenus || [];
    if (titres.length > 0 && typeof TITRES_DB !== 'undefined') {
        let html = `<div class="window" style="border-color:#f59e0b;"><h1 style="color:#f59e0b;">[ TITRES OBTENUS (${titres.length}) ]</h1><div style="display:flex;flex-wrap:wrap;gap:6px;">`;
        titres.forEach(tid => {
            const t = TITRES_DB.find(x=>x.id===tid);
            if (!t) return;
            const isEquipped = state.titreEquipe === tid;
            html += `<div style="padding:4px 8px;border-radius:6px;font-size:0.75em;font-weight:bold;background:${isEquipped?'rgba(245,158,11,0.2)':'rgba(255,255,255,0.05)'};border:1px solid ${isEquipped?'#f59e0b':'#374151'};color:${isEquipped?'#f59e0b':'#9ca3af'};">${t.emoji} ${t.nom}${isEquipped?' 👑':''}</div>`;
        });
        html += `</div></div>`;
        container.innerHTML += html;
    }
 
    // ── Historique ──
    const journal = state.journal || [];
    if (journal.length > 0) {
        const typeColors = { donjon:"#10b981", quete:"#3b82f6", titre:"#f59e0b", niveau:"#818cf8", defaite:"#ef4444", craft:"#f97316", event:"#a855f7" };
        let html = `<div class="window" style="border-color:#1f2937;"><h1 style="color:#374151;">[ HISTORIQUE RÉCENT ]</h1>`;
        journal.slice(0, 20).forEach(e => {
            const c = typeColors[e.type] || "#6b7280";
            html += `<div style="display:flex;gap:8px;padding:5px 0;border-bottom:1px solid #0d1117;font-size:0.75em;">
                <span style="color:#374151;white-space:nowrap;">${e.date}</span>
                <span style="width:6px;height:6px;border-radius:50%;background:${c};flex-shrink:0;margin-top:4px;"></span>
                <span style="color:#9ca3af;">${e.msg}</span>
            </div>`;
        });
        html += `</div>`;
        container.innerHTML += html;
    } else {
        container.innerHTML += `<div class="window" style="border-color:#1f2937;"><h1 style="color:#374151;">[ HISTORIQUE ]</h1><p style="color:#6b7280;text-align:center;font-size:0.85em;">Aucune activité enregistrée.</p></div>`;
    }
}
 
function statCard(emoji, label, val, couleur) {
    return `<div style="background:#080c14;border:1px solid #1f2937;border-radius:8px;padding:10px;text-align:center;">
        <div style="font-size:1.4em;">${emoji}</div>
        <div style="font-size:1.3em;font-weight:bold;color:${couleur};">${val.toLocaleString()}</div>
        <div style="font-size:0.65em;color:#6b7280;margin-top:2px;">${label}</div>
    </div>`;
}