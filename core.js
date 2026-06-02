// ╔══════════════════════════════════════════════════════╗
// ║  MODULE CORE — State, Données, Utilitaires           ║
// ╚══════════════════════════════════════════════════════╝

const SVG_DB = {
    epee1: `<img src="images/epee1.png" style="width:72px;height:72px;object-fit:contain;animation:item3dSpin 4s linear infinite;"/>`,
    epee2: `<img src="images/epee2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    epee3: `<img src="images/epee3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    epee4: `<img src="images/epee4.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    dague1: `<img src="images/dague1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    dague2: `<img src="images/dague2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    dague3: `<img src="images/dague3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    dague4: `<img src="images/dague4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    dague5: `<img src="images/dague5.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    baton1: `<img src="images/baton1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    baton2: `<img src="images/baton2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    baton3: `<img src="images/baton3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    baton4: `<img src="images/baton4.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    bouclier1: `<img src="images/bouclier1.png" style="width:62px;height:62px;object-fit:contain;"/>`,
    bouclier2: `<img src="images/bouclier2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    bouclier3: `<img src="images/bouclier3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    bouclier4: `<img src="images/bouclier4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    bouclier5: `<img src="images/bouclier5.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    fiole_fatigue1: `<img src="images/fiole_fatigue1.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_fatigue2: `<img src="images/fiole_fatigue2.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_fatigue3: `<img src="images/fiole_fatigue3.png" style="width:140px;height:140px;object-fit:contain;"/>`,

    fiole_soin1: `<img src="images/fiole_soin1.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin2: `<img src="images/fiole_soin2.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin3: `<img src="images/fiole_soin3.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin4: `<img src="images/fiole_soin4.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin5: `<img src="images/fiole_soin5.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin6: `<img src="images/fiole_soin6.png" style="width:140px;height:140px;object-fit:contain;"/>`,
    fiole_soin7: `<img src="images/fiole_soin7.png" style="width:140px;height:140px;object-fit:contain;"/>`,

    armure_mage1: `<img src="images/armure_mage1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_mage2: `<img src="images/armure_mage2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_mage3: `<img src="images/armure_mage3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_mage4: `<img src="images/armure_mage4.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    armure_assassin1: `<img src="images/armure_assassin1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_assassin2: `<img src="images/armure_assassin2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_assassin3: `<img src="images/armure_assassin3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_assassin4: `<img src="images/armure_assassin4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_guerrier1: `<img src="images/armure_guerrier1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_guerrier2: `<img src="images/armure_guerrier2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_guerrier4: `<img src="images/armure_guerrier4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    armure_guerrier5: `<img src="images/armure_guerrier5.png" style="width:72px;height:72px;object-fit:contain;"/>`,

    anneau1: `<img src="images/anneau1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau2: `<img src="images/anneau2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau3: `<img src="images/anneau3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau4: `<img src="images/anneau4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau5: `<img src="images/anneau5.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau6: `<img src="images/anneau6.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau7: `<img src="images/anneau7.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    anneau8: `<img src="images/anneau8.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    
    amulette1: `<img src="images/amulette1.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette2: `<img src="images/amulette2.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette3: `<img src="images/amulette3.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette4: `<img src="images/amulette4.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette5: `<img src="images/amulette5.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette6: `<img src="images/amulette6.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette7: `<img src="images/amulette7.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    amulette8: `<img src="images/amulette8.png" style="width:72px;height:72px;object-fit:contain;"/>`,
    
    
    
};

const ENEMY_SPRITES = {
    gobelin:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="18" rx="10" ry="11" fill="currentColor"/><polygon points="14,14 9,6 13,13" fill="currentColor"/><polygon points="34,14 39,6 35,13" fill="currentColor"/><ellipse cx="20" cy="16" rx="3" ry="3.5" fill="#1a1a2e"/><ellipse cx="28" cy="16" rx="3" ry="3.5" fill="#1a1a2e"/><circle cx="21" cy="15" r="1.2" fill="white"/><circle cx="29" cy="15" r="1.2" fill="white"/><path d="M20 22 L22 24 L24 22 L26 24 L28 22" stroke="#1a1a2e" stroke-width="1.2" fill="none" stroke-linecap="round"/><rect x="15" y="29" width="18" height="14" rx="3" fill="currentColor" opacity="0.8"/><line x1="14" y1="22" x2="10" y2="30" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="34" y1="22" x2="38" y2="30" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    slime:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="30" rx="17" ry="13" fill="currentColor" opacity="0.35"/><ellipse cx="24" cy="29" rx="14" ry="11" fill="currentColor" opacity="0.6"/><path d="M7 29 Q10 20 14 17 Q18 14 24 14 Q30 14 34 17 Q38 20 41 29" fill="currentColor" opacity="0.5"/><path d="M16 13 Q17 7 20 5 Q21 10 22 13" fill="currentColor" opacity="0.7"/><ellipse cx="19" cy="27" rx="3.5" ry="4" fill="#0d1117" opacity="0.7"/><ellipse cx="29" cy="27" rx="3.5" ry="4" fill="#0d1117" opacity="0.7"/><circle cx="20" cy="26" r="1.5" fill="white" opacity="0.6"/><circle cx="30" cy="26" r="1.5" fill="white" opacity="0.6"/><path d="M20 33 Q24 37 28 33" stroke="#0d1117" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
    loup:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="26" rx="15" ry="12" fill="currentColor"/><polygon points="15,18 10,8 17,16" fill="currentColor"/><polygon points="33,18 38,8 31,16" fill="currentColor"/><ellipse cx="24" cy="21" rx="10" ry="7" fill="currentColor" opacity="0.8"/><ellipse cx="18" cy="20" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="30" cy="20" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="18" cy="20" rx="2" ry="2.5" fill="#ff6600" opacity="0.8"/><ellipse cx="30" cy="20" rx="2" ry="2.5" fill="#ff6600" opacity="0.8"/><path d="M21 26 L22 29 L24 27 L26 29 L27 26" stroke="#0d1117" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>`,
    araignee:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="30" rx="9" ry="8" fill="currentColor"/><ellipse cx="24" cy="19" rx="7" ry="6" fill="currentColor" opacity="0.9"/><circle cx="20" cy="17" r="1.5" fill="#ff2200" opacity="0.9"/><circle cx="24" cy="16" r="1.5" fill="#ff2200" opacity="0.9"/><circle cx="28" cy="17" r="1.5" fill="#ff2200" opacity="0.9"/><path d="M15 22 Q10 16 5 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M15 26 Q8 22 3 20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M15 30 Q8 28 4 30" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M15 34 Q10 36 6 40" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M33 22 Q38 16 43 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M33 26 Q40 22 45 20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M33 30 Q40 28 44 30" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M33 34 Q38 36 42 40" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    squelette:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="10" r="8" fill="currentColor" opacity="0.9"/><ellipse cx="24" cy="14" rx="5" ry="3" fill="currentColor"/><ellipse cx="19.5" cy="9" rx="3" ry="3.5" fill="#0d1117"/><ellipse cx="28.5" cy="9" rx="3" ry="3.5" fill="#0d1117"/><rect x="20" y="18" width="8" height="1.5" rx="0.7" fill="currentColor" opacity="0.7"/><rect x="19" y="21" width="10" height="1.5" rx="0.7" fill="currentColor" opacity="0.7"/><rect x="20" y="24" width="8" height="1.5" rx="0.7" fill="currentColor" opacity="0.7"/><line x1="24" y1="17" x2="24" y2="27" stroke="currentColor" stroke-width="2"/><path d="M20 18 L14 24 L12 32 L16 30 L18 27" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M28 18 L34 24 L36 32 L32 30 L30 27" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><line x1="24" y1="27" x2="20" y2="38" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="24" y1="27" x2="28" y2="38" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    ours:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="28" rx="16" ry="15" fill="currentColor"/><circle cx="14" cy="12" r="7" fill="currentColor"/><circle cx="34" cy="12" r="7" fill="currentColor"/><ellipse cx="24" cy="22" rx="11" ry="8" fill="currentColor" opacity="0.7"/><ellipse cx="19" cy="21" rx="3.5" ry="3.5" fill="#0d1117"/><ellipse cx="29" cy="21" rx="3.5" ry="3.5" fill="#0d1117"/><circle cx="19.8" cy="20.2" r="1.3" fill="white" opacity="0.5"/><circle cx="29.8" cy="20.2" r="1.3" fill="white" opacity="0.5"/><path d="M21 27 Q24 30 27 27" stroke="#0d1117" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M5 36 L3 37 M6 39 L4 40" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M43 36 L45 37 M42 39 L44 40" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    demon:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 28 Q6 18 12 8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M38 28 Q42 18 36 8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M14 10 Q16 4 18 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 10 Q32 4 30 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="20" rx="11" ry="12" fill="currentColor"/><ellipse cx="18.5" cy="18" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="29.5" cy="18" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="18.5" cy="18" rx="2" ry="2.5" fill="#ff0000" opacity="0.9"/><ellipse cx="29.5" cy="18" rx="2" ry="2.5" fill="#ff0000" opacity="0.9"/><path d="M20 25 L22 28 L24 25 L26 28 L28 25" stroke="#0d1117" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M13 32 L8 40 L13 37 L14 42 L18 38 L20 43 L24 38" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M35 32 L40 40 L35 37 L34 42 L30 38 L28 43 L24 38" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    dragon:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 20 Q6 12 12 14 L18 16" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M44 20 Q42 12 36 14 L30 16" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M6 14 L4 8 L9 13" fill="currentColor" opacity="0.7"/><path d="M42 14 L44 8 L39 13" fill="currentColor" opacity="0.7"/><ellipse cx="24" cy="22" rx="13" ry="11" fill="currentColor"/><path d="M16 14 L14 9 L17 13 M20 12 L19 7 L22 12 M28 12 L29 7 L26 12 M32 14 L34 9 L31 13" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="19" cy="20" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="29" cy="20" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="19" cy="20" rx="2" ry="2.8" fill="#ffaa00" opacity="0.9"/><ellipse cx="29" cy="20" rx="2" ry="2.8" fill="#ffaa00" opacity="0.9"/><path d="M30 24 L36 26 L40 22 L38 28 L44 26" stroke="#ff6600" stroke-width="1.5" fill="none" opacity="0.8" stroke-linecap="round"/></svg>`,
    liche:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 8 L18 4 L21 7 L24 3 L27 7 L30 4 L33 8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="24" cy="14" r="9" fill="currentColor" opacity="0.9"/><ellipse cx="19.5" cy="13" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="28.5" cy="13" rx="3.5" ry="4" fill="#0d1117"/><ellipse cx="19.5" cy="13" rx="2" ry="2.5" fill="#9900ff" opacity="0.9"/><ellipse cx="28.5" cy="13" rx="2" ry="2.5" fill="#9900ff" opacity="0.9"/><path d="M14 22 Q10 28 10 36 L14 42 L18 38 L24 44 L30 38 L34 42 L38 36 Q38 28 34 22 Z" fill="currentColor" opacity="0.3" stroke="currentColor" stroke-width="1.5"/><path d="M14 22 L10 18 L12 26 M34 22 L38 18 L36 26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    golem:`<svg viewBox="0 0 48 48" width="70" height="70" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="5" width="18" height="16" rx="3" fill="currentColor"/><rect x="17" y="9" width="5" height="5" rx="1" fill="#0d1117"/><rect x="26" y="9" width="5" height="5" rx="1" fill="#0d1117"/><rect x="17.5" y="9.5" width="4" height="4" rx="0.5" fill="currentColor" opacity="0.4"/><rect x="26.5" y="9.5" width="4" height="4" rx="0.5" fill="currentColor" opacity="0.4"/><rect x="12" y="21" width="24" height="16" rx="3" fill="currentColor"/><path d="M16 25 Q24 22 32 25" stroke="currentColor" stroke-width="1" fill="none" opacity="0.4"/><rect x="5" y="20" width="8" height="14" rx="3" fill="currentColor" opacity="0.9"/><rect x="35" y="20" width="8" height="14" rx="3" fill="currentColor" opacity="0.9"/><rect x="14" y="37" width="7" height="8" rx="2" fill="currentColor" opacity="0.9"/><rect x="27" y="37" width="7" height="8" rx="2" fill="currentColor" opacity="0.9"/><path d="M19 28 L22 24 L25 28 L22 32 Z" fill="currentColor" opacity="0.6"/></svg>`
};

const RANKS = ["G","F","E","D","C","B","A","S","SS","SSS","INC"];

// ── RÉPUTATION PAR RANG ──
const REPUTATION_DATA = {
    0: { label:"Inconnu",      couleur:"#9ca3af", desc:"Personne ne vous connaît. Vous êtes un fantôme parmi les chasseurs." },
    1: { label:"Recrue",       couleur:"#ffffff", desc:"Vous avez été enregistré dans le Système. Le voyage commence." },
    2: { label:"Chasseur",     couleur:"#10b981", desc:"Vos exploits commencent à circuler dans les guildes locales." },
    3: { label:"Vétéran",      couleur:"#3b82f6", desc:"Les autres chasseurs s'écartent sur votre passage." },
    4: { label:"Élite",        couleur:"#a855f7", desc:"Votre nom est connu des commandants de guilde. On vous craint." },
    5: { label:"Maître",       couleur:"#ec4899", desc:"Vous êtes invoqué pour les portails que les autres refusent." },
    6: { label:"Seigneur",     couleur:"#ef4444", desc:"Les gouvernements vous surveillent. Votre puissance dépasse les normes." },
    7: { label:"Légende",      couleur:"#f59e0b", desc:"Des statues seront érigées en votre honneur. Les monstres vous fuient." },
    8: { label:"Transcendant", couleur:"#f97316", desc:"Vous n'êtes plus humain aux yeux du monde." },
    9: { label:"Apex",         couleur:"#ccff00", desc:"Sommet absolu. Le Système lui-même vous reconnaît comme égal." },
   10: { label:"MONARQUE",     couleur:"#e11d48", desc:"Il n'existe qu'un seul Monarque. C'est vous." },
};

const ENEMY_DATABASE = {
    "G": [
        { nom:"Gobelin des Crevasses",    sprite:"gobelin",   hp:40,   maxHp:40,   type:"physique", color:"#9ca3af", degats:5,  xpVal:8,   abilities:[] },
        { nom:"Slime Verdâtre",           sprite:"slime",     hp:55,   maxHp:55,   type:"magique",  color:"#6ee7b7", degats:4,  xpVal:7,   abilities:["poison_faible"] }
    ],
    "F": [
        { nom:"Gobelin Éclaireur",        sprite:"gobelin",   hp:80,   maxHp:80,   type:"physique", color:"#d1d5db", degats:11, xpVal:15,  abilities:["fuite_rapide"] },
        { nom:"Slime Acide",              sprite:"slime",     hp:100,  maxHp:100,  type:"magique",  color:"#34d399", degats:9,  xpVal:14,  abilities:["poison"] },
        { nom:"Araignée Vénimeuse",       sprite:"araignee",  hp:90,   maxHp:90,   type:"physique", color:"#c084fc", degats:13, xpVal:16,  abilities:["poison","vitesse_bonus"] }
    ],
    "E": [
        { nom:"Loup des Cendres",         sprite:"loup",      hp:180,  maxHp:180,  type:"physique", color:"#10b981", degats:24, xpVal:28,  abilities:["morsure_feroce"] },
        { nom:"Gobelin Champion",         sprite:"gobelin",   hp:160,  maxHp:160,  type:"physique", color:"#9ca3af", degats:22, xpVal:25,  abilities:["rage"] },
        { nom:"Slime Géant",              sprite:"slime",     hp:220,  maxHp:220,  type:"magique",  color:"#6ee7b7", degats:18, xpVal:22,  abilities:["poison","division"] },
        { nom:"Araignée des Tombeaux",    sprite:"araignee",  hp:170,  maxHp:170,  type:"physique", color:"#a78bfa", degats:26, xpVal:27,  abilities:["toile","poison"] }
    ],
    "D": [
        { nom:"Squelette Guerrier",       sprite:"squelette", hp:380,  maxHp:380,  type:"physique", color:"#93c5fd", degats:46, xpVal:55,  abilities:["os_dur"] },
        { nom:"Loup Alpha des Ténèbres",  sprite:"loup",      hp:420,  maxHp:420,  type:"physique", color:"#3b82f6", degats:52, xpVal:60,  abilities:["hurlement","morsure_feroce"] },
        { nom:"Slime de Lave",            sprite:"slime",     hp:350,  maxHp:350,  type:"magique",  color:"#f97316", degats:44, xpVal:50,  abilities:["poison","combustion"] }
    ],
    "C": [
        { nom:"Ours des Forêts Maudites", sprite:"ours",      hp:900,  maxHp:900,  type:"physique", color:"#c084fc", degats:110,xpVal:120, abilities:["charge","rage"] },
        { nom:"Squelette Archimage",      sprite:"squelette", hp:820,  maxHp:820,  type:"magique",  color:"#a855f7", degats:120,xpVal:130, abilities:["sort_maudit","drain_vie"] },
        { nom:"Loup Spectral",            sprite:"loup",      hp:780,  maxHp:780,  type:"magique",  color:"#818cf8", degats:105,xpVal:115, abilities:["phase","morsure_feroce"] }
    ],
    "B": [
        { nom:"Ours Primordial de Sang",  sprite:"ours",      hp:2200, maxHp:2200, type:"physique", color:"#f472b6", degats:300,xpVal:320, abilities:["charge","rage","rugissement"] },
        { nom:"Démon Inférieur",          sprite:"demon",     hp:2000, maxHp:2000, type:"magique",  color:"#ec4899", degats:320,xpVal:340, abilities:["feu_infernal","drain_vie"] },
        { nom:"Golem de Sang",            sprite:"golem",     hp:2800, maxHp:2800, type:"physique", color:"#fb7185", degats:280,xpVal:310, abilities:["armure_pierre","ecrasement"] }
    ],
    "A": [
        { nom:"Archidémon des Abysses",   sprite:"demon",     hp:7000, maxHp:7000, type:"magique",  color:"#f87171", degats:680,xpVal:750, abilities:["explosion_sombre","drain_vie","feu_infernal"] },
        { nom:"Dragon de Pierre Ancien",  sprite:"dragon",    hp:8000, maxHp:8000, type:"physique", color:"#ef4444", degats:700,xpVal:800, abilities:["souffle","charge","rage"] },
        { nom:"Golem des Étoiles",        sprite:"golem",     hp:7500, maxHp:7500, type:"physique", color:"#fca5a5", degats:650,xpVal:720, abilities:["armure_pierre","ecrasement","regeneration"] }
    ],
    "S": [
        { nom:"Dragon Ancestral de Feu",  sprite:"dragon",    hp:28000,maxHp:28000,type:"physique", color:"#fbbf24", degats:2500,xpVal:2800,abilities:["souffle","charge","rage","rugissement"] },
        { nom:"Liche Suprême",            sprite:"liche",     hp:25000,maxHp:25000,type:"magique",  color:"#f59e0b", degats:2700,xpVal:3000,abilities:["sort_maudit","drain_vie","explosion_sombre","regeneration"] }
    ],
    "SS": [
        { nom:"Wyrm des Abysses Éternels",sprite:"dragon",    hp:58000,maxHp:58000,type:"physique", color:"#fb923c", degats:5200,xpVal:6000,abilities:["souffle","charge","rugissement","explosion_sombre"] },
        { nom:"Archimage des Ténèbres",   sprite:"liche",     hp:52000,maxHp:52000,type:"magique",  color:"#f97316", degats:5500,xpVal:6500,abilities:["sort_maudit","drain_vie","explosion_sombre","sort_domination"] }
    ],
    "SSS": [
        { nom:"Monarque Abyssal Primordial",sprite:"demon",   hp:100000,maxHp:100000,type:"magique",color:"#ccff00",degats:9500,xpVal:12000,abilities:["explosion_sombre","drain_vie","sort_domination","sort_maudit","feu_infernal"] }
    ]
};

const LOOT_TABLES = {
    "G":   { goldMin:80,   goldMax:220,   xpBonus:10,  dropChance:0.15, possibleDrops:["fiole_pv_g","fiole_fat_g","lame_emousse"] },
    "F":   { goldMin:200,  goldMax:500,   xpBonus:25,  dropChance:0.20, possibleDrops:["fiole_pv_g","fiole_fat_g","fiole_vit_f","sceptre_mage","lame_emousse"] },
    "E":   { goldMin:500,  goldMax:1100,  xpBonus:50,  dropChance:0.25, possibleDrops:["fiole_pv_e","fiole_fat_g","epee_basique","armure_guerrier_e"] },
    "D":   { goldMin:1200, goldMax:2500,  xpBonus:80,  dropChance:0.28, possibleDrops:["fiole_pv_e","fiole_fat_d","dagues_combattant","armure_guerrier_e","fiole_vit_f"] },
    "C":   { goldMin:3000, goldMax:6000,  xpBonus:150, dropChance:0.30, possibleDrops:["fiole_fat_d","armure_assassin_c","dagues_combattant","fiole_pv_e"] },
    "B":   { goldMin:7000, goldMax:15000, xpBonus:280, dropChance:0.32, possibleDrops:["marteau_guerre_b","armure_assassin_c","fiole_fat_d"] },
    "A":   { goldMin:16000,goldMax:35000, xpBonus:500, dropChance:0.35, possibleDrops:["epee_monarque_a","marteau_guerre_b","fiole_fat_d"] },
    "S":   { goldMin:40000,goldMax:80000, xpBonus:900, dropChance:0.40, possibleDrops:["armure_guerrier_s","epee_monarque_a"] },
    "SS":  { goldMin:90000,goldMax:180000,xpBonus:1600,dropChance:0.45, possibleDrops:["sceptre_aug_ss","armure_guerrier_s"] },
    "SSS": { goldMin:200000,goldMax:500000,xpBonus:3000,dropChance:0.50,possibleDrops:["armure_divine_sss","sceptre_aug_ss"] }
};

// ── STATE ──
let state;
try {
    state = JSON.parse(localStorage.getItem('soloLevelingUltra_v14'));
    if (!state || !state.inventaire || !state.purchasedUniqueItems) throw new Error();
    if (!state.historiqueAchats) state.historiqueAchats = {};
    if (!state.equipped.bouclier) state.equipped.bouclier = null;
    if (state.mana === undefined) state.mana = 80;
    if (!state.competencesDebloquees) state.competencesDebloquees = [];
    if (!state.competenceEquipee) state.competenceEquipee = "frappe_precise";
    if (!state.titresObtenus) state.titresObtenus = [];
    if (state.titreEquipe === undefined) state.titreEquipe = null;
    if (!state.statsJeu) state.statsJeu = {};
    if (!state.evenementsActifs) state.evenementsActifs = [];
    if (state.reputation === undefined) state.reputation = 0;
    if (!state.voieChoisie) state.voieChoisie = null;
    if (!state.voiePoints) state.voiePoints = { guerrier:0, mage:0, assassin:0 };
    if (!state.voieNoeudActif) state.voieNoeudActif = { guerrier:0, mage:0, assassin:0 };
    if (!state.portailRoiLastDate) state.portailRoiLastDate = 0;
    if (state.subQuestSlot === undefined) state.subQuestSlot = 0;
    if (state.equipped.pierre === undefined) state.equipped.pierre = null;
    if (!state.slotsPotion) state.slotsPotion = [null, null, null, null]; // 4 slots potions
    if (!state.familierEquipe) state.familierEquipe = null;
    if (!state.competencesEquipees) state.competencesEquipees = [null, null, null];
    if (!state.classe) state.classe = 'guerrier';
    if (!state.equipped.gants) state.equipped.gants = null;
    if (!state.equipped.boucles) state.equipped.boucles = null;
    if (!state.equipped.amulette) state.equipped.amulette = null;
    if (state.specialToken === undefined) state.specialToken = 0;
    if (state.swordToken === undefined) state.swordToken = 0;
} catch(e) {
    state = {
        hp:100, maxHp:100, mana:80, gold:600, lvl:1, xp:0, fatigue:0, rankIndex:1,
        force:10, intelligence:10, vitesse:10, endurance:10, perception:10,
        freePoints:0, currentQuests:null, lastQuestDate:"", activeSubQuests:[],
        currentSubCleared:[], inventaire:{}, unlockedAchievements:[], portails:[],
        equipped:{ arme:null, armure:null, bouclier:null, anneau:null, pierre:null, gants:null, boucles:null, amulette:null },
        classe:'guerrier',
        purchasedUniqueItems:[], radarCharges:3, radarLastReset:Date.now(),
        historiqueAchats:{}, competencesDebloquees:[], competenceEquipee:"frappe_precise",
        titresObtenus:[], titreEquipe:null, statsJeu:{}, evenementsActifs:[],
        reputation:0, voieChoisie:null, voiePoints:{guerrier:0,mage:0,assassin:0},
        voieNoeudActif:{guerrier:0,mage:0,assassin:0}, portailRoiLastDate:0, subQuestSlot:0,
         reputation:0, silver:0, specialToken:0, swordToken:0, voieChoisie:null, guildeId:null, pseudoPerso: false,
        slotsPotion:[null,null,null,null], familierEquipe:null, competencesEquipees:[null,null,null],
    };
}

function sauvegarder() {
    if (typeof obtenirStatTotale === 'function' && typeof boutiqueItems !== 'undefined') {
        state.statsTotales = {
            force: obtenirStatTotale('force'),
            vitesse: obtenirStatTotale('vitesse'),
            intelligence: obtenirStatTotale('intelligence'),
            perception: obtenirStatTotale('perception'),
            endurance: obtenirStatTotale('endurance'),
        };
    }
    localStorage.setItem('soloLevelingUltra_v14', JSON.stringify(state));
    if (typeof sauvegarderCloud === 'function') sauvegarderCloud();
}

// ── DEBUFFS FATIGUE ──
// Tous les 20 pts de fatigue à partir de 40 : -5% FOR, VIT, INT, PER cumulés
// À 40 → -10%, à 60 → -15%, à 80 → -20%, à 100 → -25%
function obtenirMultiplicateurFatigue() {
    if (state.fatigue < 40) return 1;
    const paliers = Math.floor((state.fatigue - 40) / 20) + 1;
    return Math.max(0.5, 1 - (paliers * 0.05));
}

function obtenirEsquiveEndurance() {
    const end = obtenirStatTotale('endurance');
    return Math.min(0.40, end / 100 * 0.20);
}

function obtenirReductionPhysiqueEndurance() {
    const end = obtenirStatTotale('endurance');
    return Math.min(0.35, end / 100 * 0.10);
}

// ── VIT : réduction dégâts lors d'une esquive — cap dur à 50%
function obtenirReductionEsquive() {
    return Math.min(0.50, 0.20 + obtenirStatTotale('vitesse') * 0.004);
}

// ── VIT : chance de contre-attaque (1 fois sur 2 max)
function obtenirBonusInitiative() {
    const vit = obtenirStatTotale('vitesse');
    if (vit >= 80) return 0.50;
    if (vit >= 50) return 0.35;
    if (vit >= 30) return 0.20;
    return 0;
}

// ── PER : rayon du brouillard de guerre
function obtenirRayonBrouillard() {
    const ri = state.rankIndex || 0;
    const per = obtenirStatTotale('perception');
    const base = [320,480,640,820,1020,1240,1460,1680,1950,2300,2800][Math.min(ri,10)];
    return base + Math.floor(per * 8); // +8px par point de PER
}

// ── PER : chance de détecter l'effet d'un portail avant d'entrer
function obtenirChanceDetectionPortail() {
    return Math.min(0.80, obtenirStatTotale('perception') * 0.015);
}

function obtenirStatTotale(nomStat) {
    let base = state[nomStat] || 0;
    // Bonus équipements
     for (let slot in state.equipped) {
        if (state.equipped[slot]) {
            const eqSlot = state.equipped[slot];
            const item = [...boutiqueItems, ...CRAFT_ITEMS].find(i => i.id === eqSlot.id);
            if (item && item.buff && item.buff[nomStat]) {
                const niveau = eqSlot.niveau || 0;
                const bonus = item.buff[nomStat] * (1 + niveau * 0.10);
                base += Math.floor(bonus);
            }
        }
    }
    // Bonus titre
    if (typeof obtenirBuffTitre === 'function') base += obtenirBuffTitre(nomStat);
    // Bonus arbre de talents
    if (typeof obtenirBuffVoie === 'function') base += obtenirBuffVoie(nomStat);
    if (typeof obtenirBuffSpec === 'function') base += obtenirBuffSpec(nomStat);
    // Bonus classe
    const classeBonus = { guerrier:{force:0.10,maxHp:0.10}, assassin:{vitesse:0.10,perception:0.10}, mage:{intelligence:0.20} };
    const cb = classeBonus[state.classe||'guerrier'];
    if (cb && cb[nomStat]) base = Math.floor(base * (1 + cb[nomStat]));
    // Debuff fatigue (stats offensives/utilitaires seulement, pas maxHp)
    const statsAffectees = ['force','intelligence','vitesse','perception','endurance'];
    if (statsAffectees.includes(nomStat)) {
        base = Math.floor(base * obtenirMultiplicateurFatigue());
    }
    if (typeof obtenirBuffPierre === 'function') base += obtenirBuffPierre(nomStat);
    return Math.max(1, Math.floor(base));
}

function obtenirTauxBlocage() {
    if (!state.equipped.bouclier) return 0;
    const eq = state.equipped.bouclier;
    const item = boutiqueItems.find(i => i.id === eq.id);
    if (!item || !item.blockRate) return 0;
    const niveau = eq.niveau || 0;
    return Math.min(75, Math.floor(item.blockRate * (1 + niveau * 0.10)));
}
function calculerXpRequis(niveau) { return Math.floor(100 * Math.pow(niveau, 0.85)); }

function verifierNiveauEtRang() {
    let seuil = 1, idx = 0;
    for (let i = 0; i < RANKS.length; i++) {
        if (state.lvl >= seuil) idx = i;
        seuil += 5;
    }
    const ancienRang = state.rankIndex;
    state.rankIndex = idx;
    // Montée de rang : animation + réputation
    if (idx > ancienRang) {
        setTimeout(() => afficherNotifMonteeRang(idx), 300);
        state.reputation = Math.min(10, state.reputation + 1);
    }
}

function afficherNotifMonteeRang(idx) {
    const rang = RANKS[idx];
    const rep = REPUTATION_DATA[idx] || REPUTATION_DATA[0];
    const overlay = document.createElement('div');
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0);z-index:9000;display:flex;align-items:center;justify-content:center;transition:background 0.3s;`;
    overlay.innerHTML = `<div style="text-align:center;transform:scale(0.5);opacity:0;transition:all 0.5s cubic-bezier(0.34,1.56,0.64,1);padding:30px;background:#030508;border:3px solid ${rep.couleur};border-radius:20px;box-shadow:0 0 60px ${rep.couleur}66;max-width:320px;">
        <div style="font-size:0.7em;color:${rep.couleur};font-weight:bold;text-transform:uppercase;letter-spacing:4px;margin-bottom:8px;">✨ PROGRESSION DE RANG</div>
        <div style="font-size:3.5em;font-weight:bold;color:${rep.couleur};text-shadow:0 0 20px ${rep.couleur};margin:10px 0;">RANG ${rang}</div>
        <div style="font-size:1.1em;color:white;font-weight:bold;margin-bottom:8px;">${rep.label}</div>
        <div style="font-size:0.8em;color:#9ca3af;font-style:italic;">"${rep.desc}"</div>
    </div>`;
    document.body.appendChild(overlay);
    setTimeout(() => {
        overlay.style.background = 'rgba(0,0,0,0.85)';
        overlay.querySelector('div').style.transform = 'scale(1)';
        overlay.querySelector('div').style.opacity = '1';
    }, 50);
    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s';
    }, 3500);
    setTimeout(() => overlay.remove(), 4000);
}

function forcerResetComplet() {
    if (!confirm("Réinitialiser complètement la partie ?")) return;
    localStorage.clear(); window.location.reload();
}

function switchTab(panelId, button) {
    document.querySelectorAll('.app-panel').forEach(p => p.classList.remove('active'));
    ['boutique','exclu','inventaire','familiers'].forEach(t => {
        const p = document.getElementById('bourse-'+t); if(p) p.style.display='none';
    });
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const realId = panelId === 'bourse' ? 'bourse' : panelId;
    const panel = document.getElementById('panel-' + realId);
    if (panel) panel.classList.add('active');
    if (button) button.classList.add('active');
    const isDonjon = panelId === 'donjons';
    
    if (panelId === 'guilde') { if (typeof renderGuilde === 'function') renderGuilde(); }
    if (panelId === 'classement') { if (typeof switchClassementTab === 'function') switchClassementTab('rang'); }
    if (panelId === 'donjons') { if (typeof renderBestiaire === 'function') renderBestiaire(); }
    if (panelId === 'bourse') {
        const dernierTab = window._dernierOngletBourse || 'boutique';
        const p = document.getElementById('bourse-'+dernierTab); 
        if(p) p.style.display='block';
    }
    if (isDonjon) {
        if (typeof renderBiomeSelector === 'function') renderBiomeSelector();
        if (!biomeActif) initMapCentering();
    }
}

// ── BOX EFFETS ACTIFS ──
function renderEffetsActifs() {
    const box = document.getElementById('effetsActifsBox');
    if (!box) return;
    const effets = [];
    const fatigue = state.fatigue;
    const mult = obtenirMultiplicateurFatigue();

    // Debuffs fatigue
    if (fatigue >= 40) {
        const pct = Math.round((1 - mult) * 100);
        effets.push({ emoji:"😓", label:`Fatigue (${fatigue})`, valeur:`-${pct}% stats offensives`, couleur: fatigue>=80?"#ef4444":fatigue>=60?"#f97316":"#f59e0b", type:"debuff" });
    }
    if (fatigue >= 100) {
        effets.push({ emoji:"💀", label:"Épuisement Total", valeur:"Impossible d'entrer en donjon", couleur:"#ef4444", type:"debuff" });
    }

    // Buffs titre
    if (state.titreEquipe && typeof TITRES_DB !== 'undefined') {
        const t = TITRES_DB.find(x => x.id === state.titreEquipe);
        if (t) {
            const buffStr = Object.entries(t.buff).map(([k,v]) => `+${v} ${k.toUpperCase().slice(0,3)}`).join(' ');
            effets.push({ emoji:t.emoji, label:t.nom, valeur:buffStr, couleur:"#f59e0b", type:"buff" });
        }
    }

    // Buffs équipements actifs
    for (let slot in state.equipped) {
        const eq = state.equipped[slot];
        if (!eq) continue;
        const item = boutiqueItems.find(i => i.id === eq.id);
        if (!item) continue;
        if (item.buff) {
            const buffStr = Object.entries(item.buff).map(([k,v]) => `+${v} ${k.toUpperCase().slice(0,3)}`).join(' ');
            effets.push({ emoji:"⚔️", label:item.nom, valeur:buffStr, couleur:`var(--color-${item.tier.toLowerCase()})`, type:"buff" });
        }
    }

    // Buff voie active
    if (state.voieChoisie && typeof VOIES_DATA !== 'undefined') {
        const voie = VOIES_DATA[state.voieChoisie];
        if (voie) {
            effets.push({ emoji:voie.emoji, label:`Voie ${voie.nom}`, valeur:`Niveau ${state.voieNoeudActif[state.voieChoisie] || 0}`, couleur:voie.couleur, type:"buff" });
        }
    }

    // Réputation
    const rep = REPUTATION_DATA[state.reputation] || REPUTATION_DATA[0];
    effets.push({ emoji:"🏅", label:"Réputation", valeur:rep.label, couleur:rep.couleur, type:"info" });

    // Render
    if (effets.length === 0) {
        box.innerHTML = `<div style="color:#6b7280;font-size:0.8em;text-align:center;padding:8px;">Aucun effet actif.</div>`;
        return;
    }
    box.innerHTML = effets.map(e => `
        <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.02);border-left:3px solid ${e.couleur};margin-bottom:4px;">
            <span style="font-size:1.1em;">${e.emoji}</span>
            <div style="flex:1;min-width:0;">
                <div style="font-size:0.72em;font-weight:bold;color:${e.couleur};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${e.label}</div>
                <div style="font-size:0.65em;color:#9ca3af;">${e.valeur}</div>
            </div>
            <div style="font-size:0.6em;padding:1px 5px;border-radius:3px;background:${e.type==='debuff'?'rgba(239,68,68,0.15)':e.type==='warning'?'rgba(245,158,11,0.15)':'rgba(16,185,129,0.1)'};color:${e.type==='debuff'?'#ef4444':e.type==='warning'?'#f59e0b':'#10b981'};">${e.type==='debuff'?'DEBUFF':e.type==='warning'?'⚠️':'BUFF'}</div>
        </div>`).join('');
}

// ── ÉVÉNEMENT HEBDOMADAIRE : PORTAIL DU ROI ──
function verifierPortailDuRoi() {
    const UNE_SEMAINE = 7 * 24 * 60 * 60 * 1000;
    const maintenant = Date.now();
    if (maintenant - state.portailRoiLastDate >= UNE_SEMAINE) {
        state.portailRoiLastDate = maintenant;
        // Créer le portail du Roi SSS+ sur la carte
        const portailRoi = {
            id: "portail_du_roi",
            rang: "SSS",
            mana: 999999,
            manaMax: 999999,
            nbEnnemis: 5,
            instab: 0.99,
            instabLabel: "CRITIQUE",
            zone: "sanctuaire",
            x: 1400, y: 2200,
            isRoi: true,
            expireAt: maintenant + 24 * 60 * 60 * 1000
        };
        // Retirer l'ancien s'il existe
        state.portails = state.portails.filter(p => p.id !== "portail_du_roi");
        state.portails.push(portailRoi);
        sauvegarder();
        // Notif spectaculaire
        setTimeout(() => {
            const notif = document.createElement('div');
            notif.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9000;display:flex;align-items:center;justify-content:center;`;
            notif.innerHTML = `<div style="text-align:center;animation:divineGlow 1s ease-in-out infinite alternate;padding:30px;max-width:320px;">
                <div style="font-size:3em;margin-bottom:10px;">👑</div>
                <div style="font-size:0.7em;color:#e11d48;font-weight:bold;text-transform:uppercase;letter-spacing:4px;margin-bottom:8px;">ALERTE SYSTÈME</div>
                <div style="font-size:1.6em;font-weight:bold;color:#e11d48;text-shadow:0 0 20px #e11d48;margin-bottom:10px;">PORTAIL DU ROI DÉTECTÉ</div>
                <div style="font-size:0.82em;color:#9ca3af;margin-bottom:20px;">Un portail d'une puissance inouïe est apparu dans le Sanctuaire du Néant. Il disparaîtra dans 24 heures.</div>
                <button onclick="this.parentElement.parentElement.remove();" style="background:linear-gradient(135deg,#7f1d1d,#e11d48);border:none;color:white;padding:12px 28px;border-radius:8px;font-weight:bold;font-size:0.85em;cursor:pointer;text-transform:uppercase;">Compris</button>
            </div>`;
            document.body.appendChild(notif);
        }, 2000);
    }
    // Nettoyer portail expiré
    state.portails = state.portails.filter(p => {
        if (p.id === "portail_du_roi" && p.expireAt && Date.now() > p.expireAt) return false;
        return true;
    });
}

// ── MINI-ÉVÉNEMENTS CARTE ──
const MINI_EVENTS_DB = [
    { id:"coffre_or",    emoji:"📦", label:"Coffre Abandonné",  couleur:"#f59e0b", desc:"Un coffre traîne ici.",       recompense:() => { const g=500+Math.floor(Math.random()*1500); state.gold+=g; return `+${g} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`; } },
    { id:"marchand_rare",emoji:"🧙", label:"Marchand Errant",   couleur:"#818cf8", desc:"Vend une potion rare.",        recompense:() => { if(state.gold>=500){ state.gold-=500; state.inventaire["b_fatigue_total"]=(state.inventaire["b_fatigue_total"]||0)+1; return "-500<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> / +Élixir de Récup."; } return "Pas assez d'or."; } },
    { id:"fragment_xp",  emoji:"💎", label:"Fragment de Mana",  couleur:"#34d399", desc:"Un cristal flotte en l'air.", recompense:() => { const x=200+Math.floor(Math.random()*400); state.xp+=x; return `+${x} XP`; } },
    { id:"embuscade",    emoji:"⚠️", label:"Trace de Monstre",  couleur:"#ef4444", desc:"Des traces fraîches...",      recompense:() => { state.fatigue=Math.min(100,state.fatigue+8); return "+8 Fatigue (passage éclair)"; } },
    { id:"sanctuaire",   emoji:"🕯️", label:"Sanctuaire Oublié", couleur:"#a855f7", desc:"Un lieu de repos mystique.",  recompense:() => { const h=Math.floor(obtenirStatTotale('maxHp')*0.3); state.hp=Math.min(obtenirStatTotale('maxHp'),state.hp+h); state.fatigue=Math.max(0,state.fatigue-20); return `+${h} PV, -20 Fatigue`; } },
];

let miniEvents = [];

function genererMiniEvents() {
    miniEvents = [];
    const zones = [
        {x:400,y:600},{x:900,y:400},{x:1500,y:800},{x:700,y:1200},
        {x:1200,y:1500},{x:300,y:1800},{x:1800,y:600},{x:600,y:2000},
    ];
    const nb = 3 + Math.floor(Math.random() * 3);
    const shuffled = zones.sort(() => Math.random()-0.5).slice(0, nb);
    shuffled.forEach(pos => {
        const ev = MINI_EVENTS_DB[Math.floor(Math.random()*MINI_EVENTS_DB.length)];
        miniEvents.push({ ...ev, id: ev.id+"_"+Date.now()+Math.random(), x:pos.x, y:pos.y, collecte:false });
    });
}

function collecterMiniEvent(evId) {
    const ev = miniEvents.find(e => e.id === evId);
    if (!ev || ev.collecte) return;
    ev.collecte = true;
    const resultat = ev.recompense();
    // Notif légère
    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:100px;left:50%;transform:translateX(-50%);background:#0a0f1e;border:1px solid ${ev.couleur};border-radius:10px;padding:10px 18px;z-index:5000;text-align:center;font-size:0.82em;box-shadow:0 0 20px ${ev.couleur}44;opacity:0;transition:opacity 0.3s;min-width:200px;`;
    notif.innerHTML = `<div style="color:${ev.couleur};font-weight:bold;">${ev.emoji} ${ev.label}</div><div style="color:#d1d5db;margin-top:4px;">${resultat}</div>`;
    document.body.appendChild(notif);
    setTimeout(()=>notif.style.opacity="1",50);
    setTimeout(()=>notif.style.opacity="0",2500);
    setTimeout(()=>notif.remove(),3000);
    if(typeof ajouterEntreeJournal==='function') ajouterEntreeJournal("event",`${ev.emoji} ${ev.label} — ${resultat}`);
    updateUI();
    renderPortailsCarte();
}

// Régénérer les events toutes les 10 min
let miniEventsTimer = null;
function demarrerRotationMiniEvents() {
    if(miniEventsTimer) clearInterval(miniEventsTimer);
    if(miniEvents.length === 0) genererMiniEvents();
    miniEventsTimer = setInterval(() => { genererMiniEvents(); renderPortailsCarte(); }, 10 * 60 * 1000);
}

// ── UPDATE UI ──
function updateUI() {
    if(typeof mettreAJourChargesRadar==='function') mettreAJourChargesRadar();
    verifierNiveauEtRang();
    verifierPortailDuRoi();
    const maxHp = obtenirStatTotale('maxHp');
document.getElementById('goldDisplay').innerHTML = `<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> ${state.gold.toLocaleString()}`;
if (document.getElementById('tokenDisplay')) document.getElementById('tokenDisplay').innerHTML = `<img src='images/coin3.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> ${(state.specialToken||0).toLocaleString()}`;
if (document.getElementById('swordTokenDisplay')) document.getElementById('swordTokenDisplay').innerHTML = `<img src='images/coin2.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> ${(state.swordToken||0).toLocaleString()}`;
const pm = state.pierresMana || {};
if (document.getElementById('pierresFeu')) document.getElementById('pierresFeu').innerText = `🔥 ${pm.feu||0}`;
if (document.getElementById('pierresGlace')) document.getElementById('pierresGlace').innerText = `❄️ ${pm.glace||0}`;
if (document.getElementById('pierresFoudre')) document.getElementById('pierresFoudre').innerText = `⚡ ${pm.foudre||0}`;
if (document.getElementById('pierresAmelio')) document.getElementById('pierresAmelio').innerText = `✨ ${state.inventaire?.pierre_amelio||0}`;
if (document.getElementById('pierresFeuForge')) document.getElementById('pierresFeuForge').innerText = `🔥 ${pm.feu||0}`;
if (document.getElementById('pierresGlaceForge')) document.getElementById('pierresGlaceForge').innerText = `❄️ ${pm.glace||0}`;
if (document.getElementById('pierresFoudreForge')) document.getElementById('pierresFoudreForge').innerText = `⚡ ${pm.foudre||0}`;
if (document.getElementById('pierresAmelioForge')) document.getElementById('pierresAmelioForge').innerText = `✨ ${state.inventaire?.pierre_amelio||0}`;

    const rep = REPUTATION_DATA[state.reputation] || REPUTATION_DATA[0];
    const rankEl = document.getElementById('rankDisplay');
    rankEl.style.color = rep.couleur;
    rankEl.style.textShadow = `0 0 18px ${rep.couleur}66`;
    document.querySelectorAll('.window-main').forEach(el => {
    el.style.borderColor = `${rep.couleur}55`;
    el.style.boxShadow   = `0 0 18px ${rep.couleur}55, 0 0 40px ${rep.couleur}22, inset 0 0 20px ${rep.couleur}08`;
});
const panelPrincipal = document.getElementById('panel-principal');
if (panelPrincipal) {
    panelPrincipal.querySelectorAll('.window').forEach(el => {
        el.style.borderColor = `${rep.couleur}44`;
        el.style.boxShadow   = `0 0 14px ${rep.couleur}44, 0 0 30px ${rep.couleur}18, inset 0 0 16px ${rep.couleur}06`;
    });
    if (typeof renderSlotsEquip === 'function') renderSlotsEquip();
}
if (typeof renderInventaireSplit === 'function' && document.getElementById('bourse-inventaire')?.style.display !== 'none') {
        renderInventaireSplit();
    }

    const repEl = document.getElementById('reputationDisplay');
    if (repEl) { repEl.innerText = `${rep.emoji||'🏅'} ${rep.label}`; repEl.style.color = rep.couleur; }

    // ── BARRE DE RANG ──
    // Progression = (lvl - seuilRang) / (5 niveaux par rang) en %
    const rangPct = Math.min(100, ((state.lvl - 1) % 5) / 5 * 100);
    const rangBar = document.getElementById('rangBar');
    const rangSuffix = document.getElementById('rangSuffixDisplay');
    const rangPctLabel = document.getElementById('rangPctLabel');
    if (rangBar) {
        rangBar.style.width = `${rangPct}%`;
        rangBar.style.background = rep.couleur;
        // Suffixe X- / X / X+
        const rang = RANKS[state.rankIndex];
        let suffix = '', suffixColor = rep.couleur;
        if (rangPct < 25)      { suffix = `—`; suffixColor = rep.couleur; }
        else if (rangPct >= 75) { suffix = `+`; suffixColor = rep.couleur; }
        else                    { suffix = ''; }
        if (rangSuffix) { rangSuffix.innerText = suffix; rangSuffix.style.color = suffixColor; }
        if (rangPctLabel) rangPctLabel.innerText = `${Math.round(rangPct)}%`;
    }
    // Mettre à jour rankDisplay après calcul suffix
    rankEl.innerText = `RANG ${RANKS[state.rankIndex]}`;

    document.getElementById('lvlDisplay').innerText = state.lvl;
    // Couleur fatigue
    const fatEl = document.getElementById('fatigueDisplay');
    fatEl.innerText = state.fatigue;
    fatEl.style.color = state.fatigue>=80?"#ef4444":state.fatigue>=60?"#f97316":state.fatigue>=40?"#f59e0b":"#10b981";

    const reqXp = calculerXpRequis(state.lvl);
    document.getElementById('xpBar').style.width = `${Math.min(100,(state.xp/reqXp)*100)}%`;
    document.getElementById('xpLabel').innerText = `${state.xp} / ${reqXp} XP`;
    if (state.xp >= reqXp) {
        state.xp -= reqXp; state.lvl++; state.freePoints += 5;
        afficherNotifNiveau();
        updateUI(); return;
    }
    document.getElementById('stat_points').innerText = state.freePoints;
    ['max_hp','force','intelligence','vitesse','endurance','perception'].forEach(s => {
    const key = s === 'max_hp' ? 'maxHp' : s;
    const total = obtenirStatTotale(key);
    const base = state[key] || 0;
    const el = document.getElementById(`stat_${s}`);
    if (key !== 'maxHp' && total !== base) {
        el.innerHTML = `${total} <span style="color:#6b7280;font-size:0.85em;">(${base})</span>`;
    } else {
        el.innerText = total;
    }
});
    document.querySelectorAll('.btn-plus').forEach(b => b.style.display = state.freePoints > 0 ? 'block' : 'none');

    renderEffetsActifs();
    renderQuetes();
    renderBoutique();
    renderInventaire();
    renderEquipementSlots();
    renderPortailsCarte();
    if (typeof renderPanelCompetences === 'function') renderPanelCompetences();
    if (typeof renderPanelCraft === 'function') renderPanelCraft();
    sauvegarder();
}

function afficherNotifNiveau() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,255,0.04);z-index:8000;pointer-events:none;animation:levelFlash 0.6s ease forwards;`;
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 700);

    const notif = document.createElement('div');
    notif.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(0.5);background:#030508;border:2px solid #0066ff;border-radius:16px;padding:20px 30px;z-index:8001;text-align:center;box-shadow:0 0 50px rgba(0,102,255,0.5);opacity:0;transition:all 0.4s cubic-bezier(0.34,1.56,0.64,1);`;
    notif.innerHTML = `<div style="font-size:0.7em;color:#0066ff;font-weight:bold;letter-spacing:3px;">NIVEAU SUPÉRIEUR</div><div style="font-size:2.5em;font-weight:bold;color:white;margin:6px 0;">Nv. ${state.lvl}</div><div style="font-size:0.8em;color:#6b7280;">+5 Points disponibles</div>`;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.opacity="1"; notif.style.transform="translate(-50%,-50%) scale(1)"; }, 50);
    setTimeout(() => { notif.style.opacity="0"; notif.style.transform="translate(-50%,-50%) scale(0.8)"; }, 2000);
    setTimeout(() => notif.remove(), 2500);
}

window.onload = function() {
    genererDecorsForet();
    if (state.portails.length === 0) genererPortailsInitiaux();
    genererMiniEvents();
    demarrerRotationMiniEvents();
    updateUI();
};

const STAT_DESC = {
    maxHp:        { emoji:'❤️', titre:'PV Maximaux',      desc:'Vos points de vie maximum. À 0, vous êtes expulsé du donjon.' },
    force:        { emoji:'⚔️', titre:'Force',            desc:'Augmente les dégâts physiques. Chaque point de FOR booste votre attaque de base.' },
    intelligence: { emoji:'🧠', titre:'Intelligence',     desc:'Réduit les dégâts magiques reçus. Augmente la collecte de MP par attaque.' },
    vitesse:      { emoji:'⚡', titre:'Vitesse',          desc:'Accélère la barre d\'attaque. À haute VIT, chance de contre-attaque à 50% des dégâts.' },
    endurance:    { emoji:'🏃', titre:'Endurance',        desc:'Augmente la chance d\'esquive et réduit les dégâts physiques reçus en permanence.' },
    perception:   { emoji:'👁️', titre:'Perception',      desc:'Augmente la chance de coup critique et leur multiplicateur (courbe racine carrée).' },
};

function afficherDescStat(stat) {
    const box = document.getElementById('statDescBox');
    if(!box) return;
    const s = STAT_DESC[stat];
    if(!s) return;
    if(box.dataset.current === stat && box.style.display !== 'none') { box.style.display='none'; box.dataset.current=''; return; }
    box.dataset.current = stat;
    box.style.display = 'block';
    box.innerHTML = `<span style="color:#e2e8f0;font-weight:bold;">${s.emoji} ${s.titre}</span><br><span style="color:#9ca3af;">${s.desc}</span>`;
}

function toggleStatDesc(id, event) {
    event.stopPropagation();
    document.querySelectorAll('[id^="desc_"]').forEach(el => {
        if (el.id !== id) el.style.display = 'none';
    });
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
    if (el.style.display === 'block') {
        setTimeout(() => {
            document.addEventListener('click', function handler() {
                el.style.display = 'none';
                document.removeEventListener('click', handler);
            });
        }, 0);
    }
}