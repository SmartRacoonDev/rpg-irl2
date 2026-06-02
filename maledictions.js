// ╔══════════════════════════════════════════════════════╗
// ║  MODULE MALÉDICTIONS & BÉNÉDICTIONS                  ║
// ╚══════════════════════════════════════════════════════╝
 
const MALEDICTIONS_DB = [
    { id:"fatigue_mana",    type:"malediction", emoji:"💧", nom:"Brûlure de Mana",     desc:"Mana max -30% pendant 3 donjons.",  duree:3, effet:{manaMaxMult:0.7} },
    { id:"force_reduite",   type:"malediction", emoji:"⚔️", nom:"Bras de Pierre",      desc:"Force -20% pendant 2 donjons.",     duree:2, effet:{forceMult:0.8} },
    { id:"armure_rongee",   type:"malediction", emoji:"🔧", nom:"Corrosion Abyssale",  desc:"Durabilité -2 par donjon.",         duree:3, effet:{corrosion:2} },
    { id:"fatigue_lourde",  type:"malediction", emoji:"😓", nom:"Pesanteur Maudite",   desc:"Fatigue +20 à l'entrée de chaque donjon.", duree:2, effet:{fatigueBonus:20} },
    { id:"xp_maudit",       type:"malediction", emoji:"💀", nom:"Sceau des Morts",     desc:"XP gagné -40% pendant 4 donjons.", duree:4, effet:{xpMult:0.6} },
    { id:"vision_trouble",  type:"malediction", emoji:"👁️", nom:"Voile des Ombres",    desc:"Perception -15% pendant 3 donjons.",duree:3, effet:{perceptionMult:0.85} },
];
 
const BENEDICTIONS_DB = [
    { id:"berserker",       type:"benediction", emoji:"🔥", nom:"Fureur du Berserker", desc:"Force +30% pendant 2 donjons.",     duree:2, effet:{forceMult:1.3} },
    { id:"mana_infini",     type:"benediction", emoji:"🔮", nom:"Flux de Mana Pur",    desc:"Mana max +50% pendant 3 donjons.", duree:3, effet:{manaMaxMult:1.5} },
    { id:"benediction_xp",  type:"benediction", emoji:"⭐", nom:"Grâce du Système",    desc:"XP gagné +60% pendant 3 donjons.", duree:3, effet:{xpMult:1.6} },
    { id:"peau_acier",      type:"benediction", emoji:"🛡️", nom:"Peau d'Acier",        desc:"Max HP +25% pendant 2 donjons.",   duree:2, effet:{maxHpMult:1.25} },
    { id:"chasseur_etoile", type:"benediction", emoji:"✨", nom:"Étoile du Chasseur",  desc:"Or gagné +80% pendant 3 donjons.", duree:3, effet:{goldMult:1.8} },
    { id:"vitesse_divine",  type:"benediction", emoji:"💨", nom:"Grâce Divine",        desc:"Vitesse +40% et esquive améliorée.",duree:2, effet:{vitesseMult:1.4} },
];
 
// Déclencher une malédiction ou bénédiction selon l'instabilité du portail
function tirerEffetPortail(instab) {
    // < 0.3 stable → 5% bénédiction, 0% malédiction
    // 0.3–0.6 fluctuant → 10% bénédiction, 5% malédiction
    // 0.6–0.85 instable → 15% bénédiction, 20% malédiction
    // > 0.85 critique → 10% bénédiction, 50% malédiction
    let pBened, pMal;
    if      (instab < 0.3)  { pBened=0.05; pMal=0.00; }
    else if (instab < 0.6)  { pBened=0.10; pMal=0.05; }
    else if (instab < 0.85) { pBened=0.15; pMal=0.20; }
    else                    { pBened=0.10; pMal=0.50; }
 
    const r = Math.random();
    if (r < pBened) {
        const b = BENEDICTIONS_DB[Math.floor(Math.random()*BENEDICTIONS_DB.length)];
        appliquerEffet(b);
        return b;
    } else if (r < pBened + pMal) {
        const m = MALEDICTIONS_DB[Math.floor(Math.random()*MALEDICTIONS_DB.length)];
        appliquerEffet(m);
        return m;
    }
    return null;
}
 
function appliquerEffet(effet) {
    if (!state.effetsActifsTemps) state.effetsActifsTemps = [];
    // Retirer doublon du même id
    state.effetsActifsTemps = state.effetsActifsTemps.filter(e => e.id !== effet.id);
    state.effetsActifsTemps.push({ ...effet, donjonRestants: effet.duree });
    // Appliquer effets immédiats
    if (effet.effet.fatigueBonus) {
        state.fatigue = Math.min(100, state.fatigue + effet.effet.fatigueBonus);
    }
}
 
// Décrémenter les durées après un donjon
function tickEffetsPortail() {
    if (!state.effetsActifsTemps) return;
    state.effetsActifsTemps = state.effetsActifsTemps
        .map(e => ({ ...e, donjonRestants: e.donjonRestants - 1 }))
        .filter(e => e.donjonRestants > 0);
}
 
// Obtenir multiplicateur d'un effet pour une propriété donnée
function obtenirMultEffet(prop) {
    if (!state.effetsActifsTemps) return 1;
    let mult = 1;
    state.effetsActifsTemps.forEach(e => {
        if (e.effet[prop]) mult *= e.effet[prop];
    });
    return mult;
}
 
// Notification popup effet portail
function afficherNotifEffetPortail(effet) {
    const isMal = effet.type === 'malediction';
    const couleur = isMal ? '#ef4444' : '#10b981';
    const titre = isMal ? '💀 MALÉDICTION ACTIVÉE' : '✨ BÉNÉDICTION ACCORDÉE';
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid ${couleur};border-radius:14px;padding:16px 22px;z-index:5000;text-align:center;box-shadow:0 0 40px ${couleur}55;opacity:0;transition:all 0.4s ease;min-width:270px;max-width:320px;`;
    notif.innerHTML = `
        <div style="font-size:0.65em;color:${couleur};font-weight:bold;text-transform:uppercase;letter-spacing:3px;margin-bottom:6px;">${titre}</div>
        <div style="font-size:1.5em;margin-bottom:4px;">${effet.emoji} ${effet.nom}</div>
        <div style="font-size:0.75em;color:#9ca3af;">${effet.desc}</div>
        <div style="font-size:0.65em;color:#6b7280;margin-top:6px;">Durée : ${effet.duree} donjon${effet.duree>1?'s':''}</div>`;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity='1'; notif.style.transform='translateX(-50%) translateY(0)'; }, 50);
    setTimeout(() => { notif.style.opacity='0'; notif.style.transform='translateX(-50%) translateY(-20px)'; }, 3800);
    setTimeout(() => notif.remove(), 4300);
}
 
// Render effets actifs dans la box effets (appelé depuis core.js renderEffetsActifs)
function getEffetsTempsHtml() {
    if (!state.effetsActifsTemps || !state.effetsActifsTemps.length) return '';
    return state.effetsActifsTemps.map(e => {
        const isMal = e.type === 'malediction';
        const c = isMal ? '#ef4444' : '#10b981';
        return `<div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.02);border-left:3px solid ${c};margin-bottom:4px;">
            <span style="font-size:1.1em;">${e.emoji}</span>
            <div style="flex:1;">
                <div style="font-size:0.72em;font-weight:bold;color:${c};">${e.nom}</div>
                <div style="font-size:0.62em;color:#6b7280;">${e.donjonRestants} donjon${e.donjonRestants>1?'s':''} restant${e.donjonRestants>1?'s':''}</div>
            </div>
            <div style="font-size:0.6em;padding:1px 5px;border-radius:3px;background:${isMal?'rgba(239,68,68,0.15)':'rgba(16,185,129,0.1)'};color:${c};">${isMal?'MALÉDICTION':'BÉNÉDICTION'}</div>
        </div>`;
    }).join('');
}