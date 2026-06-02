// ╔══════════════════════════════════════════════════════╗
// ║  MODULE SUPABASE — Auth + Sync Cloud                 ║
// ╚══════════════════════════════════════════════════════╝
 
import { createClient } from "https://esm.sh/@supabase/supabase-js";
 


const SUPABASE_URL = "https://lpkeriizmmtporzmdbvg.supabase.co";
const SUPABASE_KEY = "sb_publishable_S0ib1l7Te2WhHMq5joyFSA_BggU9Tgp";
 
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
window._supabase = supabase;
window.currentUser = null;

setTimeout(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session && !window.currentUser) {
        window.currentUser = session.user;
        await chargerDepuisCloud();
        updateUIAuth();
    }
}, 800);

// ── AUTH ──
async function loginGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: location.origin + location.pathname,
        }
    });
    if (error) console.error("Login failed", error);
}
window.loginGoogle = loginGoogle;
 
window.logoutFirebase = async function() {
    // Sauvegarde immédiate avant déco
    if (window.currentUser) {
        const payload = {
            ...state,
            pseudo: state.pseudoPerso ? state.pseudo : (window.currentUser.user_metadata?.full_name || ''),
            avatar: window.currentUser.user_metadata?.avatar_url || '',
            derniereSynchro: Date.now()
        };
        await supabase.from('joueurs').upsert({ id: window.currentUser.id, data: payload });
    }
    await supabase.auth.signOut();
    window.currentUser = null;
    localStorage.removeItem('soloLevelingUltra_v14');
    location.reload();
}
 
// ── SAUVEGARDE CLOUD (throttle 10s) ──
let _cloudSaveTimer = null;
window.sauvegarderCloud = function() {
    if (!window.currentUser) return;
    if (_cloudSaveTimer) return;
    _cloudSaveTimer = setTimeout(async () => {
        _cloudSaveTimer = null;
        const payload = {
            ...state,
            pseudo: state.pseudoPerso ? state.pseudo : (window.currentUser.user_metadata?.full_name || ''),
            avatar: window.currentUser.user_metadata?.avatar_url || '',
            derniereSynchro: Date.now()
        };
        await supabase.from('joueurs').upsert({ id: window.currentUser.id, data: payload });
    }, 10000);
}
 
async function chargerDepuisCloud() {
    if (!window.currentUser) return;
    const forceAsk = sessionStorage.getItem('forceAskPseudo') === '1';
    sessionStorage.removeItem('forceAskPseudo');
    const { data, error } = await supabase.from('joueurs').select('data').eq('id', window.currentUser.id).single();
    if (data?.data) {
        if (typeof state !== 'undefined') {
            Object.assign(state, data.data);
            localStorage.setItem('soloLevelingUltra_v14', JSON.stringify(state));
        }
        updateUI();
    } else {
        localStorage.removeItem('soloLevelingUltra_v14');
        window.sauvegarderCloud();
        updateUI();
    }
    const mustAsk = forceAsk || (typeof state !== 'undefined' && (!state.pseudoPerso || !state.pseudo || state.pseudo.trim() === ''));
    if (mustAsk && !document.getElementById('popupPseudo')) {
        setTimeout(() => window.afficherPopupPseudo(), 500);
    }
}
 
supabase.auth.onAuthStateChange(async (event, session) => {
    window.currentUser = session?.user || null;
    if (event === 'SIGNED_IN') {
        setTimeout(async () => {
            await chargerDepuisCloud();
            updateUIAuth();
        }, 500);
    } else if (event === 'SIGNED_OUT') {
        updateUIAuth();
    }
});
 
// ── UI AUTH ──
function updateUIAuth() {
    const btn = document.getElementById('btnAuth');
    const btnMenu = document.getElementById('btnAuthMenu');
    if (!btn && !btnMenu) return;
    if (window.currentUser) {
        const pseudo = state.pseudoPerso && state.pseudo ? state.pseudo : (window.currentUser.user_metadata?.full_name?.split(' ')[0] || 'Chasseur');
        const avatar = state.avatarCustom || window.currentUser.user_metadata?.avatar_url || '';
        const content = `<img src="${avatar}" onerror="this.style.display='none'" style="width:22px;height:22px;border-radius:50%;vertical-align:middle;margin-right:5px;object-fit:cover;">${pseudo}`;
        if (btn) { btn.innerHTML = content; btn.onclick = ouvrirPopupProfil; }
        if (btnMenu) { btnMenu.innerHTML = content; btnMenu.onclick = ouvrirPopupProfil; }
    } else {
        if (btn) { btn.innerHTML = `🔑 Connexion`; btn.onclick = loginGoogle; }
        if (btnMenu) { btnMenu.innerHTML = `🔑 Connexion`; btnMenu.onclick = loginGoogle; }
    }
}
 
// ── PROFIL ──
const AVATARS_LP = [
    { id:'lp1', label:'Guerrier', url:'https://api.dicebear.com/7.x/shapes/svg?seed=warrior&backgroundColor=0f172a' },
    { id:'lp2', label:'Mage',     url:'https://api.dicebear.com/7.x/shapes/svg?seed=mage&backgroundColor=1e1b4b' },
    { id:'lp3', label:'Assassin', url:'https://api.dicebear.com/7.x/shapes/svg?seed=shadow&backgroundColor=1a0030' },
    { id:'lp4', label:'Archer',   url:'https://api.dicebear.com/7.x/shapes/svg?seed=archer&backgroundColor=0c2a1a' },
    { id:'lp5', label:'Monarque', url:'https://api.dicebear.com/7.x/shapes/svg?seed=monarch&backgroundColor=2a1200' },
];
 
function ouvrirPopupProfil() {
    const pseudo = state.pseudoPerso && state.pseudo ? state.pseudo : (window.currentUser?.user_metadata?.full_name || '');
    const avatarActuel = state.avatarCustom || window.currentUser?.user_metadata?.avatar_url || '';
    const overlay = document.createElement('div');
    overlay.id = 'popupProfil';
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
    overlay.innerHTML = `
    <div style="background:#0a0d18;border:1px solid #3b82f6;border-radius:16px;padding:24px;max-width:320px;width:100%;box-shadow:0 0 40px rgba(59,130,246,0.3);">
        <h2 style="font-size:0.85em;color:#3b82f6;text-transform:uppercase;letter-spacing:2px;margin:0 0 16px 0;">[ PROFIL DU CHASSEUR ]</h2>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
            <img id="ppAvatarPreview" src="${avatarActuel}" style="width:52px;height:52px;border-radius:50%;border:2px solid #3b82f6;object-fit:cover;">
            <div>
                <div style="font-weight:bold;font-size:0.9em;color:#f1f5f9;">${pseudo}</div>
                <div style="font-size:0.7em;color:#6b7280;">Rang ${RANKS[state.rankIndex]} · Nv. ${state.lvl}</div>
            </div>
        </div>
        <div style="font-size:0.72em;color:#6b7280;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px;">Choisir un avatar</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
            ${AVATARS_LP.map(a => `
            <div onclick="selectionnerAvatar('${a.url}',this)" data-url="${a.url}"
                style="cursor:pointer;border-radius:50%;border:2px solid ${avatarActuel===a.url?'#3b82f6':'#374151'};overflow:hidden;width:48px;height:48px;flex-shrink:0;transition:border-color 0.2s;">
                <img src="${a.url}" style="width:100%;height:100%;object-fit:cover;" title="${a.label}">
            </div>`).join('')}
        </div>
        <div style="display:flex;gap:8px;">
            <button onclick="this.closest('div').parentElement.parentElement.remove()"
                style="flex:1;padding:10px;background:#1f2937;border:1px solid #374151;border-radius:8px;color:#9ca3af;font-size:0.8em;cursor:pointer;">Fermer</button>
            <button onclick="changerPseudo()"
                style="flex:1;padding:10px;background:#1f2937;border:1px solid #f59e0b;border-radius:8px;color:#f59e0b;font-size:0.8em;cursor:pointer;">✏️ Pseudo</button>
            <button onclick="logoutFirebase()"
                style="flex:1;padding:10px;background:#1f2937;border:1px solid #ef4444;border-radius:8px;color:#ef4444;font-size:0.8em;cursor:pointer;">Déco</button>
        </div>
    </div>`;
    overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
    document.body.appendChild(overlay);
}
 
window.selectionnerAvatar = function(url, el) {
    document.querySelectorAll('[data-url]').forEach(e => e.style.borderColor = '#374151');
    el.style.borderColor = '#3b82f6';
    document.getElementById('ppAvatarPreview').src = url;
    state.avatarCustom = url;
    sauvegarder();
    updateUIAuth();
};
 
window.changerPseudo = function() {
    document.getElementById('popupProfil')?.remove();
    window.afficherPopupPseudo();
}
 
// ── CLASSEMENT ──
window.switchClassementTab = function(tab) {
    ['rang','niveau','silver','statistiques'].forEach(t => {
        const btn = document.getElementById('cl-tab-'+t);
        if (!btn) return;
        const active = t === tab;
        btn.style.borderColor = active ? '#f59e0b' : '#374151';
        btn.style.background  = active ? '#1a1200' : '#0a0d18';
        btn.style.color       = active ? '#f59e0b' : '#6b7280';
    });
    const sousOnglets = document.getElementById('cl-sous-onglets-stats');
    if (sousOnglets) sousOnglets.style.display = tab === 'statistiques' ? 'flex' : 'none';
    if (tab === 'statistiques') { switchStatTab('force'); return; }
    chargerClassement(tab);
}

window.switchStatTab = function(stat) {
    const configs = {
        force:        { label:'⚔️ FOR', couleur:'#ef4444' },
        vitesse:      { label:'💨 VIT', couleur:'#38bdf8' },
        intelligence: { label:'🔮 INT', couleur:'#818cf8' },
        perception:   { label:'👁️ PER', couleur:'#34d399' },
        endurance:    { label:'🛡️ END', couleur:'#f97316' },
    };
    ['force','vitesse','intelligence','perception','endurance'].forEach(s => {
        const btn = document.getElementById('cl-stat-'+s);
        if (!btn) return;
        const active = s === stat;
        btn.style.borderColor = active ? configs[s].couleur : '#374151';
        btn.style.background  = active ? configs[s].couleur+'22' : '#0a0d18';
        btn.style.color       = active ? configs[s].couleur : '#6b7280';
    });
    chargerClassement('stat_'+stat);
}

window.chargerClassement = async function(tri) {
    const liste = document.getElementById('classementListe');
    if (!liste) return;
    if (!window.currentUser) {
        liste.innerHTML = `<div style="text-align:center;color:#475569;padding:20px;">Connecte-toi pour voir le classement</div>`;
        return;
    }
    liste.innerHTML = `<div style="text-align:center;color:#475569;padding:20px;">Chargement...</div>`;

    const isStat = tri.startsWith('stat_');
    const statKey = isStat ? tri.replace('stat_','') : null;
    const champTri = isStat ? statKey : (tri === 'rang' ? 'rankIndex' : tri === 'niveau' ? 'lvl' : 'silver');

    const configs = {
        force:        { label:'FOR', emoji:'⚔️', couleur:'#ef4444' },
        vitesse:      { label:'VIT', emoji:'💨', couleur:'#38bdf8' },
        intelligence: { label:'INT', emoji:'🔮', couleur:'#818cf8' },
        perception:   { label:'PER', emoji:'👁️', couleur:'#34d399' },
        endurance:    { label:'END', emoji:'🛡️', couleur:'#f97316' },
    };

    const { data: rows } = await supabase.from('joueurs').select('id, data').limit(50);
    if (!rows) { liste.innerHTML = `<div style="text-align:center;color:#475569;padding:20px;">Erreur chargement</div>`; return; }

    const RANKS_LIST = ['G','F','E','D','C','B','A','S','SS','SSS','MONARQUE'];
    const sorted = rows
        .map(r => ({ ...r.data, _id: r.id }))
        .sort((a, b) => (b[champTri] || 0) - (a[champTri] || 0))
        .slice(0, 50);

    let html = '';
    sorted.forEach((data, i) => {
        const isMe = data._id === window.currentUser.id;
        const pseudo = data.pseudo || 'Chasseur Anonyme';
        const rang = RANKS_LIST[Math.min(data.rankIndex||0, RANKS_LIST.length-1)];
        let valeur;
        if (isStat) {
            const cfg = configs[statKey];
            const baseVal = data[statKey] || 0;
            const totalVal = (data.statsTotales && data.statsTotales[statKey]) || baseVal;
          valeur = `<span style="color:${cfg.couleur};">${cfg.emoji} ${totalVal !== baseVal ? `${totalVal} <span style="color:#6b7280;font-size:0.85em;">(${baseVal})</span>` : baseVal} ${cfg.label}</span>`;        } else {
            valeur = tri === 'rang' ? `Rang ${rang}` : tri === 'niveau' ? `Nv. ${data.lvl||1}` : `${data.silver||0} 🥈`;
        }
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
        html += `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:${isMe?'rgba(245,158,11,0.1)':'rgba(255,255,255,0.03)'};border:1px solid ${isMe?'#f59e0b':'rgba(255,255,255,0.07)'};">
            <span style="font-size:1.2em;min-width:30px;text-align:center;">${medal}</span>
            <img src="${data.avatar||''}" onerror="this.style.display='none'" style="width:32px;height:32px;border-radius:50%;object-fit:cover;">
            <div style="flex:1;">
                <div style="font-weight:bold;font-size:0.85em;color:${isMe?'#f59e0b':'#f1f5f9'};">${pseudo}${isMe?' (Toi)':''}</div>
                <div style="font-size:0.72em;color:#6b7280;">${valeur}</div>
            </div>
        </div>`;
    });
    liste.innerHTML = html || `<div style="text-align:center;color:#475569;padding:20px;">Aucun joueur trouvé</div>`;
}
 
// ── RESET ──
window.resetCompletCloud = async function() {
    if (!await showConfirm("Remettre le jeu à zéro ?")) return;
    if (window.currentUser) {
        await supabase.from('joueurs').delete().eq('id', window.currentUser.id);
    }
    localStorage.removeItem('soloLevelingUltra_v14');
    sessionStorage.setItem('forceAskPseudo', '1');
    await supabase.auth.signOut();
    location.reload();
}
 
// ── POPUP PSEUDO ──
window.afficherPopupPseudo = function() {
    const overlay = document.createElement('div');
    overlay.id = 'popupPseudo';
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
 
    const box = document.createElement('div');
    box.style.cssText = `background:#0a0d18;border:1px solid #3b82f6;border-radius:16px;padding:24px;max-width:320px;width:100%;text-align:center;box-shadow:0 0 40px rgba(59,130,246,0.3);`;
 
    const titre = document.createElement('div');
    titre.innerHTML = `<div style="font-size:2em;margin-bottom:8px;">⚔️</div>
        <div style="font-size:0.7em;color:#3b82f6;text-transform:uppercase;letter-spacing:2px;margin-bottom:6px;">Bienvenue Chasseur</div>
        <div style="font-size:0.88em;color:#f1f5f9;margin-bottom:16px;">Choisis ton nom de chasseur.<br><span style="color:#6b7280;font-size:0.85em;">Il sera visible dans le classement et les guildes.</span></div>`;
 
    const input = document.createElement('input');
    input.id = 'inputPseudo';
    input.maxLength = 20;
    input.placeholder = 'Ton pseudo...';
    input.style.cssText = `width:100%;background:#0f1220;border:1px solid #374151;color:white;padding:10px;border-radius:8px;font-size:0.85em;outline:none;box-sizing:border-box;text-align:center;margin-bottom:12px;`;
 
    const erreur = document.createElement('div');
    erreur.id = 'pseudoErreur';
    erreur.style.cssText = `font-size:0.72em;color:#ef4444;margin-bottom:8px;display:none;`;
    erreur.innerText = 'Minimum 3 caractères !';
 
    const btn = document.createElement('button');
    btn.innerText = 'Confirmer';
    btn.style.cssText = `width:100%;padding:11px;background:linear-gradient(135deg,#1e3a5f,#2563eb);border:1px solid #3b82f6;border-radius:8px;color:white;font-weight:bold;font-size:0.85em;cursor:pointer;`;
 
    btn.addEventListener('click', async () => {
        const val = input.value.trim();
        if (val.length < 3) { erreur.style.display = 'block'; erreur.innerText = 'Minimum 3 caractères !'; return; }
        btn.innerText = 'Vérification...';
        btn.disabled = true;
        // Vérifier pseudo unique
        const { data: existing } = await supabase.from('joueurs').select('id').eq('data->>pseudo', val).limit(1);
        if (existing && existing.length > 0) {
            erreur.innerText = 'Ce pseudo est déjà pris !';
            erreur.style.display = 'block';
            btn.innerText = 'Confirmer';
            btn.disabled = false;
            return;
        }
        state.pseudo = val;
        state.pseudoPerso = true;
        overlay.remove();
        window.sauvegarderCloud();
        updateUI();
        updateUIAuth();
    });
 
    input.addEventListener('keydown', e => { if (e.key === 'Enter') btn.click(); });
    box.appendChild(titre);
    box.appendChild(input);
    box.appendChild(erreur);
    box.appendChild(btn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    setTimeout(() => input.focus(), 100);
}
 
window.validerPseudo = async function() {
    const input = document.getElementById('inputPseudo');
    const val = input.value.trim();
    if (val.length < 3) { document.getElementById('pseudoErreur').style.display = 'block'; return; }
    state.pseudo = val;
    state.pseudoPerso = true;
    document.getElementById('popupPseudo').remove();
    window.sauvegarderCloud();
    updateUI();
    updateUIAuth();
}
 
// ── BOSS DE GUILDE PARTAGÉ ──
let _bossGuildeUnsub = null;
 
window.initBossGuildeListener = function() {
    if (_bossGuildeUnsub) { _bossGuildeUnsub.unsubscribe(); _bossGuildeUnsub = null; }
    const guildeId = state.guildeId;
    if (!guildeId || !window.currentUser) return;
    const channel = supabase.channel('boss_' + guildeId)
        .on('postgres_changes', {
            event: '*', schema: 'public', table: 'bosses_guilde', filter: `id=eq.${guildeId}`
        }, payload => {
            window._bossGuildeData = payload.new?.data || null;
            if (typeof renderBossGuildeUI === 'function') renderBossGuildeUI();
        })
        .subscribe();
    _bossGuildeUnsub = channel;
}
 
window.getBossGuildeId = function() { return state.guildeId || null; }
 
// Throttle sync dégâts boss (2s)
let _bossSyncTimer = null;
let _bossSyncPending = {};
window.syncBossGuildeDegats = function(etage, indexEnnemi, hpRestant, mort) {
    const key = `e${etage}_i${indexEnnemi}`;
    _bossSyncPending[key] = { hp: hpRestant, mort: !!mort };
    if (_bossSyncTimer) return;
    _bossSyncTimer = setTimeout(async () => {
        _bossSyncTimer = null;
        const guildeId = window.getBossGuildeId();
        if (!guildeId) return;
        const payload = _bossSyncPending;
        _bossSyncPending = {};
        const { data: row } = await supabase.from('bosses_guilde').select('data').eq('id', guildeId).single();
        if (!row) return;
        const ennemis = { ...(row.data?.ennemis || {}), ...payload };
        const newData = { ...row.data, ennemis, dernierAttaquant: state.pseudo || 'Inconnu', derniereMaj: Date.now() };
        await supabase.from('bosses_guilde').update({ data: newData }).eq('id', guildeId);
    }, 2000);
}
 
window.creerOuChargerBossGuilde = async function(etagesData) {
    const guildeId = window.getBossGuildeId();
    if (!guildeId) return null;
    const { data: row } = await supabase.from('bosses_guilde').select('data').eq('id', guildeId).single();
    if (row?.data) {
        const d = row.data;
        if (Date.now() - (d.createdAt||0) > 7*24*60*60*1000) {
            const fresh = { ennemis:{}, createdAt:Date.now(), dernierAttaquant:null, derniereMaj:Date.now(), etagesData };
            await supabase.from('bosses_guilde').upsert({ id: guildeId, data: fresh });
            return null;
        }
        return d;
    } else {
        const fresh = { ennemis:{}, createdAt:Date.now(), dernierAttaquant:null, derniereMaj:Date.now(), etagesData };
        await supabase.from('bosses_guilde').upsert({ id: guildeId, data: fresh });
        return null;
    }
}