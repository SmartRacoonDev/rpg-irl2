// ╔══════════════════════════════════════════════════════╗
// ║  MODULE GUILDE                                       ║
// ╚══════════════════════════════════════════════════════╝

const GUILDES_PNJ = [
    {
        id: "ombre_ecarlate",
        nom: "L'Ombre Écarlate",
        emoji: "🩸",
        couleur: "#ef4444",
        description: "Guilde d'élite spécialisée dans les donjons de haut rang. Membres triés sur le volet.",
        niveau: 42,
        membres: [
            { pseudo:"Kael Dawnbringer", rang:"S", lvl:87, avatar:"⚔️" },
            { pseudo:"Seraphine Voss",   rang:"A", lvl:64, avatar:"🔮" },
            { pseudo:"Drak'tor",         rang:"A", lvl:61, avatar:"🗡️" },
            { pseudo:"Lyra Nightfall",   rang:"B", lvl:43, avatar:"🏹" },
            { pseudo:"Vorn the Unyielding", rang:"B", lvl:38, avatar:"🛡️" },
        ]
    },
    {
        id: "sentinelles_aube",
        nom: "Les Sentinelles de l'Aube",
        emoji: "🌅",
        couleur: "#f59e0b",
        description: "Guilde ouverte à tous les chasseurs. Ambiance bienveillante, progression garantie.",
        niveau: 28,
        membres: [
            { pseudo:"Aldric Sunforge",  rang:"C", lvl:28, avatar:"🔨" },
            { pseudo:"Mira Coldstream",  rang:"D", lvl:19, avatar:"❄️" },
            { pseudo:"Thorn",            rang:"E", lvl:12, avatar:"🌿" },
            { pseudo:"Zephyr Ashveil",   rang:"E", lvl:10, avatar:"💨" },
        ]
    },
    {
        id: "pacte_abyssal",
        nom: "Le Pacte Abyssal",
        emoji: "🌀",
        couleur: "#a855f7",
        description: "Guilde mystérieuse aux méthodes obscures. Puissance inégalée, loyauté absolue exigée.",
        niveau: 55,
        membres: [
            { pseudo:"Void Sovereign",   rang:"SS", lvl:112, avatar:"👑" },
            { pseudo:"Nyx Shadowweave",  rang:"S",  lvl:94,  avatar:"🌑" },
            { pseudo:"Erebus",           rang:"S",  lvl:89,  avatar:"💀" },
            { pseudo:"Malcor the Fallen",rang:"A",  lvl:72,  avatar:"⛓️" },
            { pseudo:"Shade",            rang:"A",  lvl:68,  avatar:"🗡️" },
        ]
    }
];

function renderGuilde() {
    const container = document.getElementById('guildeContenu');
    if (!container) return;
    const guildeJoueur = state.guildeId || null;

    // Vue liste des guildes
    if (!state._guildeVue) {
        let html = `<div class="window" style="margin-top:10px;">
            <h1>[ GUILDES ]</h1>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
                <input id="guildeSearch" oninput="filterGuildes()" placeholder="🔍 Rechercher une guilde..." style="flex:1;background:#0a0d18;border:1px solid #374151;color:white;padding:8px 12px;border-radius:8px;font-size:0.78em;outline:none;">
                <button onclick="ouvrirCreationGuilde()" style="background:linear-gradient(135deg,#1e3a5f,#2563eb);border:1px solid #3b82f6;color:#93c5fd;padding:8px 12px;border-radius:8px;font-size:0.75em;font-weight:bold;cursor:pointer;white-space:nowrap;">+ Créer</button>
            </div>`;

        if (guildeJoueur) {
            const g = GUILDES_PNJ.find(x => x.id === guildeJoueur);
            html += `<div style="padding:8px 12px;border-radius:8px;background:rgba(255,255,255,0.04);border:1px solid #374151;margin-bottom:10px;font-size:0.78em;color:#f59e0b;">
                ${g ? g.emoji : '🏰'} Membre de <strong>${g ? g.nom : guildeJoueur}</strong> · 
                <span onclick="quitterGuilde()" style="color:#ef4444;cursor:pointer;text-decoration:underline;">Quitter</span>
            </div>`;
        }

        html += `<div id="guildesListe">`;
        GUILDES_PNJ.forEach(g => {
            const estMembre = guildeJoueur === g.id;
            html += `
            <div class="guilde-row" data-nom="${g.nom.toLowerCase()}" onclick="ouvrirGuilde('${g.id}')" style="cursor:pointer;margin-bottom:6px;padding:8px 12px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid ${estMembre ? g.couleur : 'rgba(255,255,255,0.07)'};display:flex;justify-content:space-between;align-items:center;">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:1.3em;">${g.emoji}</span>
                    <div>
                        <div style="font-weight:bold;color:${g.couleur};font-size:0.82em;">${g.nom}</div>
                        <div style="font-size:0.65em;color:#6b7280;">Nv.${g.niveau} · ${g.membres.length} membres · ${g.description.slice(0,35)}…</div>
                    </div>
                </div>
                ${estMembre ? `<span style="font-size:0.62em;color:${g.couleur};border:1px solid ${g.couleur};padding:2px 6px;border-radius:20px;white-space:nowrap;">✓ Membre</span>` : `<span style="color:#475569;">›</span>`}
            </div>`;
        });
        html += `</div></div>`;
        container.innerHTML = html;
    } else {
        // Vue détail d'une guilde
        const g = GUILDES_PNJ.find(x => x.id === state._guildeVue);
        if (!g) { state._guildeVue = null; renderGuilde(); return; }
        const estMembre = guildeJoueur === g.id;

        let html = `<div class="window" style="margin-top:10px;border-color:${g.couleur}44;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                <button onclick="state._guildeVue=null;renderGuilde();" style="background:none;border:none;color:#6b7280;cursor:pointer;font-size:1.2em;">←</button>
                <h1 style="color:${g.couleur};">${g.emoji} ${g.nom}</h1>
            </div>
            <div style="font-size:0.75em;color:#6b7280;margin-bottom:12px;">${g.description}</div>
            <div style="display:flex;gap:10px;margin-bottom:16px;">
                <div style="flex:1;background:rgba(255,255,255,0.04);border-radius:8px;padding:10px;text-align:center;">
                    <div style="font-size:1.4em;font-weight:bold;color:${g.couleur};">${g.niveau}</div>
                    <div style="font-size:0.65em;color:#6b7280;">Niveau Guilde</div>
                </div>
                <div style="flex:1;background:rgba(255,255,255,0.04);border-radius:8px;padding:10px;text-align:center;">
                    <div style="font-size:1.4em;font-weight:bold;color:${g.couleur};">${g.membres.length}</div>
                    <div style="font-size:0.65em;color:#6b7280;">Membres</div>
                </div>
            </div>
            <h1>[ MEMBRES ]</h1>`;

        // Joueur en premier si membre
        if (estMembre) {
            html += `<div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;background:rgba(245,158,11,0.08);border:1px solid #f59e0b;margin-bottom:6px;">
                <span style="font-size:1.4em;">👤</span>
                <div style="flex:1;">
                    <div style="font-weight:bold;font-size:0.85em;color:#f59e0b;">${window.currentUser ? window.currentUser.displayName : 'Toi'} <span style="font-size:0.7em;">(Toi)</span></div>
                    <div style="font-size:0.7em;color:#6b7280;">Rang ${RANKS[state.rankIndex]} · Nv. ${state.lvl}</div>
                </div>
            </div>`;
        }

        g.membres.forEach((m, i) => {
            html += `<div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);margin-bottom:6px;">
                <span style="font-size:1.4em;">${m.avatar}</span>
                <div style="flex:1;">
                    <div style="font-weight:bold;font-size:0.85em;">${m.pseudo}</div>
                    <div style="font-size:0.7em;color:#6b7280;">Rang ${m.rang} · Nv. ${m.lvl}</div>
                </div>
                <span style="font-size:0.65em;color:${g.couleur};border:1px solid ${g.couleur}44;padding:2px 6px;border-radius:10px;">#${i+1}</span>
            </div>`;
        });

        // Vrais joueurs
if (window._membresReels && window._membresReels.length > 0) {
    html += `<div style="font-size:0.7em;color:#6b7280;margin:10px 0 6px 0;text-transform:uppercase;letter-spacing:1px;">👤 Joueurs réels</div>`;
    window._membresReels.forEach(m => {
        const rang = RANKS[Math.min(m.rang, RANKS.length-1)];
        html += `<div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);margin-bottom:6px;">
            ${m.avatar ? `<img src="${m.avatar}" style="width:28px;height:28px;border-radius:50%;">` : `<span style="font-size:1.4em;">👤</span>`}
            <div style="flex:1;">
                <div style="font-weight:bold;font-size:0.85em;">${m.pseudo}</div>
                <div style="font-size:0.7em;color:#6b7280;">Rang ${rang} · Nv. ${m.lvl}</div>
            </div>
            <span style="font-size:0.65em;color:#10b981;border:1px solid #10b98144;padding:2px 6px;border-radius:10px;">Réel</span>
        </div>`;
    });
}

        if (!estMembre) {
            html += `<button onclick="rejoindreGuilde('${g.id}')" style="width:100%;margin-top:12px;padding:12px;background:linear-gradient(135deg,${g.couleur}88,${g.couleur});border:none;border-radius:10px;color:white;font-weight:bold;font-size:0.85em;cursor:pointer;">⚔️ Rejoindre ${g.nom}</button>`;
        } else {
            html += `<button onclick="quitterGuilde()" style="width:100%;margin-top:12px;padding:12px;background:#1f2937;border:1px solid #ef4444;border-radius:10px;color:#ef4444;font-weight:bold;font-size:0.85em;cursor:pointer;">Quitter la guilde</button>`;
        }

        html += `</div>`;
        container.innerHTML = html;
    }
}

async function ouvrirGuilde(id) {
    state._guildeVue = id;
    renderGuilde();
    // Charge les vrais joueurs de cette guilde
    if (window.currentUser) {
        try {
            const { collection, query, where, getDocs } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
            const db = window._firebaseDb; if (!db) return;
            const q = query(collection(db, "joueurs"), where("guildeId", "==", id));
            const snap = await getDocs(q);
            window._membresReels = [];
            snap.forEach(d => {
                const data = d.data();
                if (d.id !== window.currentUser.uid) {
                    window._membresReels.push({ pseudo: data.pseudo || 'Chasseur Anonyme', rang: data.rankIndex || 0, lvl: data.lvl || 1, avatar: data.avatar || null, reel: true });
                }
            });
            renderGuilde();
        } catch(e) { console.error(e); }
    }
}

async function rejoindreGuilde(id) {
    if (state.guildeId && state.guildeId !== id) {
        if (!await showConfirm("Tu vas quitter ta guilde actuelle. Confirmer ?")) return;
    }
    state.guildeId = id;
    state._guildeVue = id;
    sauvegarder();
    renderGuilde();
}

async function quitterGuilde() {
    if (!await showConfirm("Quitter la guilde ?")) return;
    state.guildeId = null;
    state._guildeVue = null;
    sauvegarder();
    renderGuilde();
}

function filterGuildes() {
    const val = document.getElementById('guildeSearch').value.toLowerCase();
    document.querySelectorAll('.guilde-row').forEach(row => {
        row.style.display = row.dataset.nom.includes(val) ? 'flex' : 'none';
    });
}

function ouvrirCreationGuilde() {
    const container = document.getElementById('guildeContenu');
    container.innerHTML = `<div class="window" style="margin-top:10px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <button onclick="state._guildeVue=null;renderGuilde();" style="background:none;border:none;color:#6b7280;cursor:pointer;font-size:1.2em;">←</button>
            <h1>[ CRÉER UNE GUILDE ]</h1>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
            <div>
                <div style="font-size:0.72em;color:#6b7280;margin-bottom:4px;">Nom de la guilde</div>
                <input id="newGuildeNom" maxlength="30" placeholder="Ex: Les Chasseurs du Crépuscule" style="width:100%;background:#0a0d18;border:1px solid #374151;color:white;padding:10px;border-radius:8px;font-size:0.82em;outline:none;box-sizing:border-box;">
            </div>
            <div>
                <div style="font-size:0.72em;color:#6b7280;margin-bottom:4px;">Description</div>
                <textarea id="newGuildeDesc" maxlength="100" placeholder="Décris ta guilde en quelques mots..." style="width:100%;background:#0a0d18;border:1px solid #374151;color:white;padding:10px;border-radius:8px;font-size:0.82em;outline:none;resize:none;height:70px;box-sizing:border-box;"></textarea>
            </div>
            <div>
                <div style="font-size:0.72em;color:#6b7280;margin-bottom:6px;">Emoji</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${['⚔️','🛡️','🔮','🏹','💀','🌟','🔥','❄️','⚡','🌀','🩸','👑'].map(e => 
                        `<span onclick="selectEmoji(this,'${e}')" data-emoji="${e}" style="font-size:1.5em;cursor:pointer;padding:4px;border-radius:6px;border:2px solid transparent;">${e}</span>`
                    ).join('')}
                </div>
            </div>
            <div id="newGuildeEmojiChoisi" style="font-size:0.72em;color:#6b7280;">Emoji choisi : <span id="emojiLabel">aucun</span></div>
            <button onclick="confirmerCreationGuilde()" style="width:100%;padding:12px;background:linear-gradient(135deg,#1e3a5f,#2563eb);border:1px solid #3b82f6;border-radius:10px;color:white;font-weight:bold;font-size:0.85em;cursor:pointer;margin-top:4px;">⚔️ Créer la guilde</button>
        </div>
    </div>`;
    window._emojiChoisi = '⚔️';
    selectEmoji(document.querySelector(`[data-emoji="⚔️"]`), '⚔️');
}

function selectEmoji(el, emoji) {
    document.querySelectorAll('[data-emoji]').forEach(e => e.style.borderColor = 'transparent');
    if (el) el.style.borderColor = '#3b82f6';
    window._emojiChoisi = emoji;
    const label = document.getElementById('emojiLabel');
    if (label) label.innerText = emoji;
}

function confirmerCreationGuilde() {
    const nom = document.getElementById('newGuildeNom').value.trim();
    const desc = document.getElementById('newGuildeDesc').value.trim();
    if (!nom) { showAlert("Donne un nom à ta guilde !"); return; }
    const nouvelleGuilde = {
        id: 'custom_' + Date.now(),
        nom, description: desc || "Guilde personnalisée.",
        emoji: window._emojiChoisi || '⚔️',
        couleur: "#3b82f6",
        niveau: 1,
        membres: []
    };
    GUILDES_PNJ.push(nouvelleGuilde);
    state.guildeId = nouvelleGuilde.id;
    state._guildeVue = nouvelleGuilde.id;
    sauvegarder();
    renderGuilde();
}