// ╔══════════════════════════════════════════════════════╗
// ║  MODULE MARCHÉ AUX ENCHÈRES — Prix Fluctuants        ║
// ╚══════════════════════════════════════════════════════╝

// Vendeurs NPC fictifs (style Solo Leveling)
const VENDEURS_NPC = [
    { id:"jin_woo",    nom:"Jin-Woo",        rang:"S",   emoji:"👑", specialite:"arme" },
    { id:"cha_hae",    nom:"Cha Hae-In",     rang:"S",   emoji:"⚔️", specialite:"armure" },
    { id:"go_gunhee",  nom:"Go Gun-Hee",     rang:"A",   emoji:"🏛️", specialite:"potion" },
    { id:"thomas",     nom:"Thomas Andre",   rang:"SS",  emoji:"💪", specialite:"arme" },
    { id:"yoo_jinho",  nom:"Yoo Jin-Ho",     rang:"E",   emoji:"😅", specialite:"potion" },
    { id:"baek_yoon",  nom:"Baek Yoonho",    rang:"A",   emoji:"🐻", specialite:"armure" },
    { id:"liu_zhong",  nom:"Liu Zhong-Hui",  rang:"SS",  emoji:"🐉", specialite:"arme" },
    { id:"akari",      nom:"Akari Shimizu",  rang:"A",   emoji:"🌸", specialite:"armure" },
    { id:"meilin",     nom:"Meilin Fischer", rang:"SSS", emoji:"⚡", specialite:"arme" },
    { id:"igris",      nom:"Igris",          rang:"S",   emoji:"🗡️", specialite:"arme" },
    { id:"bellion",    nom:"Bellion",        rang:"SSS", emoji:"👿", specialite:"armure" },
    { id:"sung_il",    nom:"Sung Il-Hwan",   rang:"SS",  emoji:"🌪️", specialite:"arme" },
    { id:"norma",      nom:"Norma Selner",   rang:"B",   emoji:"🔬", specialite:"potion" },
    { id:"christopher",nom:"Christopher",   rang:"A",   emoji:"🗺️", specialite:"anneau" },
    { id:"emma",       nom:"Emma Laurent",   rang:"S",   emoji:"💎", specialite:"cape" },
    { id:"rakan",      nom:"Rakan",          rang:"SSS", emoji:"🔥", specialite:"arme" },
];

// Items exclusifs marché (jamais en boutique)
const MARCHE_EXCLUSIFS = [
    { id:"mx_anneau_sang",  nom:"Anneau de Sang",      tier:"A",  type:"anneau",  slots:"anneau",  prix:32000, buff:{force:45,vitesse:20},        maxDurability:30, svg:SVG_DB.anneau, desc:"+45 FOR, +20 VIT. Exclusif marché." },
    { id:"mx_cape_vide",    nom:"Cape du Vide",        tier:"S",  type:"cape",    slots:"cape",    prix:85000, buff:{vitesse:55,perception:30},   maxDurability:38, svg:SVG_DB.cape,   desc:"+55 VIT, +30 PER. Exclusif marché." },
    { id:"mx_elixir_rang",  nom:"Élixir de Rang",      tier:"SS", type:"potion",  prix:120000, effect:{xp:2000},                                          svg:SVG_DB.potion, desc:"+2000 XP instantané. Rare." },
    { id:"mx_parchemin_ss", nom:"Parchemin Légendaire",tier:"SS", type:"potion",  prix:200000, effect:{gold:20000},                                        svg:SVG_DB.parchemin, desc:"+20 000 Or. Très rare." },
    { id:"mx_armure_spectre",nom:"Armure Spectre",     tier:"A",  type:"armure",  slots:"armure",  prix:28000, buff:{maxHp:300,vitesse:25,endurance:20}, maxDurability:30, svg:SVG_DB.armure, desc:"+300 HP, +25 VIT, +20 END. Exclusif marché." },
];

// Prix de référence par item (base marché = ~80% prix boutique)
const PRIX_MARCHE_BASE = {};
// Rempli dynamiquement depuis boutiqueItems

// État du marché
let marcheListings = []; // Offres actives
let marcheTickInterval = null;
let marcheOngletActif = 'acheter'; // 'acheter' | 'vendre' | 'historique'

// Initialiser le marché
function initialiserMarche() {
    if (!state.marcheHistorique) state.marcheHistorique = [];
    if (!state.marchePrixCache) state.marchePrixCache = {};
    genererListingsNPC();
}

// Générer des offres NPC aléatoires
function genererListingsNPC() {
    marcheListings = [];
    const itemsVendables = boutiqueItems.filter(i =>
        i.type === 'arme' || i.type === 'armure' || i.type === 'bouclier' || i.type === 'potion'
    );

    // 12-18 offres NPC
    const nbOffres = 12 + Math.floor(Math.random() * 7);
    for (let i = 0; i < nbOffres; i++) {
        const item = itemsVendables[Math.floor(Math.random() * itemsVendables.length)];
        const vendeur = VENDEURS_NPC[Math.floor(Math.random() * VENDEURS_NPC.length)];
        const prixBase = item.prix || 100;
        // Variation initiale aléatoire ±25%
        const variation = 0.75 + Math.random() * 0.5;
        const prix = Math.floor(prixBase * variation);
        const qte = item.type === 'potion' ? 1 + Math.floor(Math.random() * 3) : 1;
        marcheListings.push({
            id: Math.random().toString(36).substr(2, 8),
            itemId: item.id,
            vendeur: vendeur.id,
            prix,
            prixBase,
            qte,
            variation, // stockée pour les fluctuations futures
            trend: Math.random() > 0.5 ? 1 : -1, // tendance haussière ou baissière
            trendForce: 0.002 + Math.random() * 0.008,
        });
    }
    // Cacher les prix initiaux
    marcheListings.forEach(l => {
        state.marchePrixCache[l.id] = l.prix;
    });
    // Injecter 2-3 items exclusifs marché
    const nbExclu = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < nbExclu; i++) {
        const item = MARCHE_EXCLUSIFS[Math.floor(Math.random() * MARCHE_EXCLUSIFS.length)];
        const vendeur = VENDEURS_NPC[Math.floor(Math.random() * VENDEURS_NPC.length)];
        const variation = 0.85 + Math.random() * 0.3;
        marcheListings.push({
            id: "exclu_" + Math.random().toString(36).substr(2, 6),
            itemId: item.id,
            vendeur: vendeur.id,
            prix: Math.floor(item.prix * variation),
            prixBase: item.prix,
            qte: 1,
            variation,
            trend: Math.random() > 0.5 ? 1 : -1,
            trendForce: 0.001 + Math.random() * 0.004,
            exclusif: true,
        });
    }
}

// Fluctuation des prix toutes les 5-10 secondes
function demarrerFluctuationMarche() {
    if (marcheTickInterval) clearInterval(marcheTickInterval);
    const interval = 5000 + Math.random() * 5000; // 5-10s
    marcheTickInterval = setInterval(() => {
        fluctuerPrix();
        // Ré-interval aléatoire
        clearInterval(marcheTickInterval);
        demarrerFluctuationMarche();
    }, interval);
}

function stopperFluctuationMarche() {
    if (marcheTickInterval) { clearInterval(marcheTickInterval); marcheTickInterval = null; }
}

function fluctuerPrix() {
    let changed = false;
    marcheListings.forEach(l => {
        const ancien = l.prix;
        // Mouvement brownien avec tendance
        const bruit = (Math.random() - 0.5) * 0.06; // ±3% bruit
        l.variation = Math.max(0.5, Math.min(2.5, l.variation + l.trend * l.trendForce + bruit));
        l.prix = Math.max(1, Math.floor(l.prixBase * l.variation));
        // Inverser tendance aléatoirement
        if (Math.random() < 0.08) l.trend *= -1;
        if (l.prix !== ancien) changed = true;
    });
    // Re-render si l'onglet marché est actif
    const panel = document.getElementById('panel-marche');
    if (panel && panel.classList.contains('active') && changed) {
        renderMarcheContent();
    }
}

// Acheter un listing NPC
function acheterListing(listingId) {
    const listing = marcheListings.find(l => l.id === listingId);
    if (!listing) { alert("Offre expirée !"); renderMarcheContent(); return; }
    const item = boutiqueItems.find(i => i.id === listing.itemId) 
              || MARCHE_EXCLUSIFS.find(i => i.id === listing.itemId);
    if (!item) return;
    if (state.gold < listing.prix) { alert(`Or insuffisant ! (${listing.prix.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> requis)`); return; }

    state.gold -= listing.prix;
    // Ajouter à l'inventaire
    if (item.type === 'potion' || item.type === 'buff') {
        state.inventaire[item.id] = (state.inventaire[item.id] || 0) + listing.qte;
    } else {
        if (!state.inventaire[item.id]) state.inventaire[item.id] = [];
        state.inventaire[item.id].push({ durabilité: item.maxDurability });
    }
    // Historique
    const vendeur = VENDEURS_NPC.find(v => v.id === listing.vendeur);
    const entree = {
        date: new Date().toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),
        type: 'achat',
        itemNom: item.nom,
        itemTier: item.tier,
        prix: listing.prix,
        vendeurNom: vendeur?.nom || '?',
        prixRef: item.prix,
    };
    if (!state.marcheHistorique) state.marcheHistorique = [];
    state.marcheHistorique.unshift(entree);
    if (state.marcheHistorique.length > 30) state.marcheHistorique = state.marcheHistorique.slice(0, 30);

    if (typeof ajouterEntreeJournal === 'function') {
        ajouterEntreeJournal("event", `Marché : Acheté "${item.nom}" [${item.tier}] pour ${listing.prix.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`);
    }
    // Retirer ou réduire le listing
    if (listing.qte > 1) { listing.qte--; } else { marcheListings = marcheListings.filter(l => l.id !== listingId); }
    updateUI();
    renderMarcheContent();
}

// Mettre en vente un item de l'inventaire
function mettreEnVente(itemId, isArray, idx) {
    const item = boutiqueItems.find(i => i.id === itemId);
    if (!item) return;
    // Prix de vente = 60% du prix boutique (marché = légèrement mieux que la boutique classique)
    const prixVente = Math.floor((item.prix || 100) * 0.60);
    if (!confirm(`Vendre "${item.nom}" pour ${prixVente.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> ?`)) return;

    // Retirer de l'inventaire
    if (isArray) {
        if (state.inventaire[itemId]) state.inventaire[itemId].splice(idx, 1);
    } else {
        if (state.inventaire[itemId] > 0) state.inventaire[itemId]--;
    }
    state.gold += prixVente;

    const entree = {
        date: new Date().toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),
        type: 'vente',
        itemNom: item.nom,
        itemTier: item.tier,
        prix: prixVente,
        vendeurNom: 'Vous',
        prixRef: item.prix,
    };
    if (!state.marcheHistorique) state.marcheHistorique = [];
    state.marcheHistorique.unshift(entree);
    if (state.marcheHistorique.length > 30) state.marcheHistorique = state.marcheHistorique.slice(0, 30);

    if (typeof ajouterEntreeJournal === 'function') {
        ajouterEntreeJournal("event", `Marché : Vendu "${item.nom}" [${item.tier}] pour ${prixVente.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`);
    }
    updateUI();
    renderMarcheContent();
}

// Render principal du marché
function renderMarcheNPC() {
    const container = document.getElementById('marcheContainer');
    if (!container) return;
    initialiserMarche();
    if (!marcheTickInterval) demarrerFluctuationMarche();
    renderMarcheContent();
}

function renderMarcheContent() {
    const container = document.getElementById('marcheContainer');
    if (!container) return;

    // Tabs
    container.innerHTML = `
    <div class="window" style="border-color:#eab308;padding:15px 20px;">
        <h1 style="color:#eab308;">[ MARCHÉ DES CHASSEURS ]</h1>
        <p style="font-size:0.72em;color:#9ca3af;margin:0 0 12px 0;">Les prix fluctuent en temps réel selon l'offre et la demande.</p>
        <div style="display:flex;gap:8px;margin-bottom:0;">
            <button onclick="marcheOngletActif='acheter';renderMarcheContent();"
                style="flex:1;padding:8px;border:none;border-radius:8px;font-size:0.78em;font-weight:bold;cursor:pointer;background:${marcheOngletActif==='acheter'?'linear-gradient(135deg,#92400e,#f59e0b)':'#1f2937'};color:${marcheOngletActif==='acheter'?'#000':'#9ca3af'};">
                📈 Acheter
            </button>
            <button onclick="marcheOngletActif='vendre';renderMarcheContent();"
                style="flex:1;padding:8px;border:none;border-radius:8px;font-size:0.78em;font-weight:bold;cursor:pointer;background:${marcheOngletActif==='vendre'?'linear-gradient(135deg,#064e3b,#10b981)':'#1f2937'};color:${marcheOngletActif==='vendre'?'white':'#9ca3af'};">
                💰 Vendre
            </button>
            <button onclick="marcheOngletActif='historique';renderMarcheContent();"
                style="flex:1;padding:8px;border:none;border-radius:8px;font-size:0.78em;font-weight:bold;cursor:pointer;background:${marcheOngletActif==='historique'?'linear-gradient(135deg,#1e1b4b,#818cf8)':'#1f2937'};color:${marcheOngletActif==='historique'?'white':'#9ca3af'};">
                📋 Historique
            </button>
        </div>
    </div>`;

    if (marcheOngletActif === 'acheter') renderMarcheAcheter(container);
    else if (marcheOngletActif === 'vendre') renderMarcheVendre(container);
    else renderMarcheHistorique(container);
}

function renderMarcheAcheter(container) {
    // Trier par tier puis par prix
    const tierOrder = {G:0,F:1,E:2,D:3,C:4,B:5,A:6,S:7,SS:8,SSS:9};
    const sorted = [...marcheListings].sort((a,b) => {
        const ia = boutiqueItems.find(i=>i.id===a.itemId);
        const ib = boutiqueItems.find(i=>i.id===b.itemId);
        if (!ia||!ib) return 0;
        return (tierOrder[ia.tier]||0) - (tierOrder[ib.tier]||0);
    });

    let html = `<div class="window" style="border-color:#1f2937;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h1 style="margin:0;font-size:0.9em;">OFFRES DU MARCHÉ (${sorted.length})</h1><div style="font-size:0.65em;color:#10b981;animation:pulse 2s infinite;">● Prices live</div></div><div style="display:flex;flex-direction:column;gap:8px;">`;

    sorted.forEach(listing => {
        const item = boutiqueItems.find(i => i.id === listing.itemId) || MARCHE_EXCLUSIFS.find(i => i.id === listing.itemId);
        const vendeur = VENDEURS_NPC.find(v => v.id === listing.vendeur);
        if (!item || !vendeur) return;

        const delta = listing.prix - item.prix;
        const deltaPct = Math.round((listing.prix / item.prix - 1) * 100);
        const isDown = listing.prix < item.prix;
        const prixColor = isDown ? '#10b981' : listing.prix > item.prix * 1.1 ? '#ef4444' : '#eab308';
        const arrow = isDown ? '▼' : '▲';
        const canBuy = state.gold >= listing.prix;

        html += `<div style="background:#080c14;border:1px solid ${canBuy?'#374151':'#1f2937'};border-radius:8px;padding:10px;opacity:${canBuy?1:0.6};">
            <div style="display:flex;align-items:center;gap:8px;">
                <div class="tier-${item.tier}" style="font-size:0.65em;font-weight:bold;min-width:28px;">[${item.tier}]</div>
                <div style="flex:1;min-width:0;">
                    <div style="font-size:0.82em;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.nom}${listing.qte>1?` ×${listing.qte}`:''}</div>
                    <div style="font-size:0.65em;color:#6b7280;">${vendeur.emoji} ${vendeur.nom} [${vendeur.rang}]</div>
                </div>
                <div style="text-align:right;flex-shrink:0;">
                    <div style="font-size:0.9em;font-weight:bold;color:${prixColor};">${listing.prix.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/></div>
                    <div style="font-size:0.6em;color:${prixColor};">${arrow} ${Math.abs(deltaPct)}% ref</div>
                </div>
            </div>
            <button onclick="acheterListing('${listing.id}')" ${canBuy?'':'disabled'}
                style="width:100%;margin-top:8px;border:none;padding:7px;border-radius:6px;font-size:0.75em;font-weight:bold;cursor:${canBuy?'pointer':'not-allowed'};
                background:${canBuy?'linear-gradient(135deg,#92400e,#f59e0b)':'#1f2937'};color:${canBuy?'#000':'#6b7280'};">
                ${canBuy?'Acheter':'Or insuffisant'}
            </button>
        </div>`;
    });
    html += `</div></div>`;
    container.innerHTML += html;
}

function renderMarcheVendre(container) {
    let html = `<div class="window"><h1>[ VOS ITEMS À VENDRE ]</h1><p style="font-size:0.72em;color:#6b7280;margin-bottom:12px;">Prix de vente = 60% du prix boutique. Mieux que les potions de recyclage.</p><div style="display:flex;flex-direction:column;gap:8px;">`;
    let hasItems = false;

    for (let id in state.inventaire) {
        const item = boutiqueItems.find(i => i.id === id) || (typeof BOURSE_CATALOGUE !== 'undefined' ? BOURSE_CATALOGUE.find(i => i.id === id) : null);
        if (!item) continue;
        const inv = state.inventaire[id];
        const prixVente = Math.floor((item.prix || 100) * 0.60);

        if ((item.type === 'potion' || item.type === 'buff') && inv > 0) {
            hasItems = true;
            html += `<div style="background:#080c14;border:1px solid #374151;border-radius:8px;padding:10px;display:flex;align-items:center;gap:10px;">
                <div class="tier-${item.tier||''}" style="font-size:0.65em;font-weight:bold;min-width:28px;">[${item.tier||'?'}]${false ? `<span style="font-size:0.55em;background:#7c3aed;color:white;padding:1px 4px;border-radius:3px;margin-left:3px;">✦ EXCLU</span>` : ''}</div>
                <div style="flex:1;font-size:0.82em;">${item.nom} ×${inv}</div>
                <div style="text-align:right;">
                    <div style="font-size:0.82em;font-weight:bold;color:#10b981;">${prixVente.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/></div>
                    <button onclick="mettreEnVente('${id}',false,0)" style="font-size:0.65em;padding:3px 8px;border:none;border-radius:4px;background:linear-gradient(135deg,#064e3b,#10b981);color:white;cursor:pointer;margin-top:4px;">Vendre ×1</button>
                </div>
            </div>`;
        } else if (Array.isArray(inv) && inv.length > 0) {
            hasItems = true;
            inv.forEach((inst, idx) => {
                const durabPct = item.maxDurability ? Math.round((inst.durabilité/item.maxDurability)*100) : 100;
                const prixAjuste = Math.floor(prixVente * (durabPct/100));
                html += `<div style="background:#080c14;border:1px solid #374151;border-radius:8px;padding:10px;display:flex;align-items:center;gap:10px;">
                    <div class="tier-${item.tier}" style="font-size:0.65em;font-weight:bold;min-width:28px;">[${item.tier}]${inst.exclusif ? `<span style="font-size:0.55em;background:#7c3aed;color:white;padding:1px 4px;border-radius:3px;margin-left:3px;">✦ EXCLU</span>` : ''}</div>
                    <div style="flex:1;">
                        <div style="font-size:0.82em;">${item.nom}</div>
                        <div style="font-size:0.62em;color:#6b7280;">🔧 Durabilité ${durabPct}%</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:0.82em;font-weight:bold;color:#10b981;">${prixAjuste.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/></div>
                        <button onclick="mettreEnVente('${id}',true,${idx})" style="font-size:0.65em;padding:3px 8px;border:none;border-radius:4px;background:linear-gradient(135deg,#064e3b,#10b981);color:white;cursor:pointer;margin-top:4px;">Vendre</button>
                    </div>
                </div>`;
            });
        }
    }
    if (!hasItems) html += `<p style="color:#6b7280;text-align:center;font-size:0.85em;padding:20px 0;">Votre inventaire est vide.</p>`;
    html += `</div></div>`;
    container.innerHTML = html;
}

function renderMarcheHistorique(container) {
    const hist = state.marcheHistorique || [];
    let html = `<div class="window" style="border-color:#818cf8;"><h1 style="color:#818cf8;">[ HISTORIQUE DES TRANSACTIONS ]</h1>`;
    if (!hist.length) {
        html += `<p style="color:#6b7280;text-align:center;font-size:0.85em;">Aucune transaction effectuée.</p>`;
    } else {
        hist.forEach(h => {
            const isAchat = h.type === 'achat';
            const c = isAchat ? '#ef4444' : '#10b981';
            const sign = isAchat ? '-' : '+';
            html += `<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #0d1117;font-size:0.75em;">
                <span style="color:#374151;white-space:nowrap;flex-shrink:0;">${h.date}</span>
                <span style="width:6px;height:6px;border-radius:50%;background:${c};flex-shrink:0;"></span>
                <div style="flex:1;min-width:0;">
                    <span class="tier-${h.itemTier}" style="font-size:0.85em;">[${h.itemTier}]</span>
                    <span style="margin-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h.itemNom}</span>
                    <span style="color:#6b7280;font-size:0.85em;"> — ${isAchat?h.vendeurNom:'Vendu'}</span>
                </div>
                <span style="font-weight:bold;color:${c};flex-shrink:0;">${sign}${h.prix.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/></span>
            </div>`;
        });
    }
    html += `</div>`;
    container.innerHTML += html;
}