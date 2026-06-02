// ╔══════════════════════════════════════════════════════╗
// ║  MODULE BOUTIQUE — Shop de base + Bourse (50 items)  ║
// ╚══════════════════════════════════════════════════════╝

const boutiqueItems = [

    // ── TIER G ──
    {id:"epee1",       nom:"Lame Usée",          tier:"G",  type:"arme",  desc:"+4 FOR", element:'physique', prix:70, slots:"arme", armeType:"epee", vitesseBase:2.0, degatsBase:8, buff:{force:4}, svg:SVG_DB.epee1},
    {id:"dague1",       nom:"Dague en Bois",          tier:"G",  type:"arme",  desc:"+4 FOR", element:'physique', prix:70, slots:"arme", armeType:"dague", vitesseBase:1.2, degatsBase:5, buff:{force:4}, svg:SVG_DB.dague1},
    {id:"anneau1",       nom:"Anneau Bambou",          tier:"G",  type:"anneau",  desc:"+2 FOR, +2 VIT", element:'physique', prix:70, slots:"anneau", buff:{force:2, vitesse:2}, svg:SVG_DB.anneau1},

    // ── TIER F ──
    {id:"sceptre_mage",   nom:"Sceptre du Mage",      tier:"F",  type:"arme",  desc:"+8 INT", element:'feu', prix:160, slots:"arme", armeType:"sceptre", vitesseBase:2.2, degatsBase:12, buff:{intelligence:8}, svg:SVG_DB.sceptre},

    // ── TIER E ──
    {id:"epee2",       nom:"Lame de Pierre",             tier:"E",  type:"arme",  desc:"+19 FOR, -7 VIT", element:'physique', prix:310, slots:"arme", armeType:"epee", vitesseBase:2.0, degatsBase:35, buff:{force:19,vitesse:-7}, svg:SVG_DB.epee2},
    {id:"lames_doubles1", nom:"Dagues Basiques",      tier:"E",  type:"arme",  desc:"+10 FOR, +5 VIT", element:'physique', prix:280, slots:"arme", armeType:"dague", vitesseBase:1.2, degatsBase:18, buff:{force:10,vitesse:5,perception:4}, svg:SVG_DB.lames_doubles1},

    // ── TIER D ──
    {id:"lames_doubles2", nom:"Dagues du Combattant", tier:"D",  type:"arme",  desc:"+22 FOR, +12 VIT", element:'physique', prix:750, slots:"arme", armeType:"dague", vitesseBase:1.2, degatsBase:40, buff:{force:22,vitesse:12,perception:13}, svg:SVG_DB.lames_doubles2},
    {id:"arc_chasseur_d", nom:"Arc du Chasseur",      tier:"D",  type:"arme",  desc:"+20 FOR, +10 PER", prix:820, slots:"arme", armeType:"shuriken", vitesseBase:1.8, degatsBase:38, buff:{force:20,perception:10}, svg:SVG_DB.arc},

    // ── TIER C ──
    {id:"b_lame_sang",    nom:"Lame de Sang Noir",    tier:"C",  type:"arme",  desc:"+35 FOR, +8 VIT", prix:4200, slots:"arme", armeType:"dague", vitesseBase:1.1, degatsBase:55, buff:{force:35,vitesse:8}, maxDurability:16, svg:SVG_DB.dagues},
    {id:"b_arc_ombre",    nom:"Arc des Ombres",       tier:"C",  type:"arme",  desc:"+30 FOR, +18 PER", prix:3800, slots:"arme", armeType:"shuriken", vitesseBase:1.8, degatsBase:48, buff:{force:30,perception:18}, maxDurability:14, svg:SVG_DB.arc},

    // ── TIER B ──
    {id:"epee3",       nom:"Epée de Jade",             tier:"B",  type:"arme",  desc:"+75 FOR, +15 END, -8 VIT", element:'glace', prix:4600, slots:"arme", armeType:"epee", vitesseBase:2.2, degatsBase:120, buff:{force:75,endurance:15,vitesse:-2}, svg:SVG_DB.epee3},
    {id:"b_sceptre_abyssal", nom:"Sceptre Abyssal",   tier:"B",  type:"arme",  desc:"+95 INT, +12 PER", prix:9500, slots:"arme", armeType:"sceptre", vitesseBase:2.2, degatsBase:130, buff:{intelligence:95,perception:12}, maxDurability:22, svg:SVG_DB.sceptre},
    {id:"b_marteau_titan",   nom:"Marteau du Titan",  tier:"B",  type:"arme",  desc:"+110 FOR, +20 END", prix:12000, slots:"arme", armeType:"hache", vitesseBase:3.2, degatsBase:190, buff:{force:110,endurance:20}, maxDurability:24, svg:SVG_DB.marteau},

    // ── TIER A ──
    {id:"epee4",       nom:"Épée du Monarque",        tier:"A",  type:"arme",  desc:"+150 FOR, -12 VIT", element:'abyssal', prix:14000, slots:"arme", armeType:"epee", vitesseBase:2.3, degatsBase:220, buff:{force:150,intelligence:-5,vitesse:-12,perception:+3}, svg:SVG_DB.epee4},
    {id:"b_dagues_spectre",  nom:"Dagues du Spectre", tier:"A",  type:"arme",  desc:"+45 FOR, +30 VIT", prix:18000, slots:"arme", armeType:"dague", vitesseBase:1.0, degatsBase:85, buff:{force:45,vitesse:30}, maxDurability:26, svg:SVG_DB.dagues},
    {id:"b_epee_crepuscule", nom:"Épée du Crépuscule",tier:"A",  type:"arme",  desc:"+180 FOR", prix:22000, slots:"arme", armeType:"epee", vitesseBase:2.1, degatsBase:260, buff:{force:180}, maxDurability:28, svg:SVG_DB.epee},
    {id:"b_sceptre_etoile",  nom:"Sceptre de l'Étoile",tier:"A", type:"arme", desc:"+200 INT, +20 PER", prix:28000, slots:"arme", armeType:"sceptre", vitesseBase:2.2, degatsBase:290, buff:{intelligence:200,perception:20}, maxDurability:28, svg:SVG_DB.sceptre},

    // ── TIER S ──
    {id:"b_epee_roi",        nom:"Épée du Roi Déchu", tier:"S",  type:"arme",  desc:"+280 FOR, +15 END", prix:65000, slots:"arme", armeType:"epee", vitesseBase:2.2, degatsBase:420, buff:{force:280,endurance:15}, maxDurability:38, svg:SVG_DB.epee},
    {id:"b_arc_eternite",    nom:"Arc de l'Éternité", tier:"S",  type:"arme",  desc:"+180 FOR, +60 PER", prix:72000, slots:"arme", armeType:"shuriken", vitesseBase:1.7, degatsBase:280, buff:{force:180,perception:60}, maxDurability:36, svg:SVG_DB.arc},

    // ── TIER SS ──
    {id:"sceptre_aug_ss", nom:"Sceptre Augmenté SS",  tier:"SS", type:"arme",  desc:"+250 INT", prix:55000, slots:"arme", armeType:"sceptre", vitesseBase:2.2, degatsBase:320, buff:{intelligence:250}, svg:SVG_DB.sceptre},
    {id:"b_sceptre_chaos",   nom:"Sceptre du Chaos",  tier:"SS", type:"arme",  desc:"+320 INT, +40 PER", prix:180000, slots:"arme", armeType:"sceptre", vitesseBase:2.0, degatsBase:480, buff:{intelligence:320,perception:40}, maxDurability:40, svg:SVG_DB.sceptre},
    {id:"b_marteau_monde",   nom:"Marteau du Jugement",tier:"SS", type:"arme", desc:"+400 FOR, +50 END", prix:220000, slots:"arme", armeType:"hache", vitesseBase:3.0, degatsBase:620, buff:{force:400,endurance:50}, maxDurability:45, svg:SVG_DB.marteau},

    // ── TIER SSS ──
    {id:"epee5",       nom:"Lame Ancienne",        tier:"SSS",type:"arme",  element:'energie_noire', desc:"+472 FOR, -122 VIT", prix:14000, slots:"arme", armeType:"epee", vitesseBase:2.5, degatsBase:580, buff:{force:472,intelligence:-15,vitesse:-122,perception:+30}, svg:SVG_DB.epee5},
    {id:"b_dagues_neant",    nom:"Dagues du Néant",   tier:"SSS",type:"arme",  desc:"+200 FOR, +100 VIT", prix:500000, slots:"arme", armeType:"dague", vitesseBase:0.9, degatsBase:350, buff:{force:200,vitesse:100}, maxDurability:55, svg:SVG_DB.dagues},
]


// ╔══════════════════════════════════════════════════════════════════╗
// ║  CATALOGUE BOURSE — 50 items exclusifs                           ║
// ║  Bien meilleurs que la boutique, prix élevés                     ║
// ║  20 affichés simultanément, 5 rotationnent toutes les 4h         ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  👉 AJOUTE TES PROPRES ITEMS ICI — format identique boutiqueItems║
// ║  { id, nom, tier, type, desc, prix, slots?, buff?,               ║
// ║    blockRate?, maxDurability?, effect?, svg }                     ║
// ╚══════════════════════════════════════════════════════════════════╝
const BOURSE_CATALOGUE = [
    // ── ARMES ──
    {id:"b_lame_sang",        nom:"Lame de Sang Noir",         tier:"C",  type:"arme",     desc:"+35 FOR, +8 VIT. Tranche les âmes.",               prix:4200,  slots:"arme",    buff:{force:35,vitesse:8},                    maxDurability:16, svg:SVG_DB.dagues},
    {id:"b_arc_ombre",        nom:"Arc des Ombres",             tier:"C",  type:"arme",     desc:"+30 FOR, +18 PER. Frappe depuis les ténèbres.",    prix:3800,  slots:"arme",    buff:{force:30,perception:18},                maxDurability:14, svg:SVG_DB.arc},
    {id:"b_sceptre_abyssal",  nom:"Sceptre Abyssal",            tier:"B",  type:"arme",     desc:"+95 INT, +12 PER.",                                prix:9500,  slots:"arme",    buff:{intelligence:95,perception:12},         maxDurability:22, svg:SVG_DB.sceptre},
    {id:"b_marteau_titan",    nom:"Marteau du Titan",           tier:"B",  type:"arme",     desc:"+110 FOR, +20 END. Écrase tout sur son passage.",  prix:12000, slots:"arme",    buff:{force:110,endurance:20},                maxDurability:24, svg:SVG_DB.marteau},
    {id:"b_dagues_spectre",   nom:"Dagues du Spectre",          tier:"A",  type:"arme",     desc:"+45 FOR, +30 VIT. Rapides comme l'éclair.",        prix:18000, slots:"arme",    buff:{force:45,vitesse:30},                   maxDurability:26, svg:SVG_DB.dagues},
    {id:"b_epee_crepuscule",  nom:"Épée du Crépuscule",         tier:"A",  type:"arme",     desc:"+180 FOR. Forgée dans les limbes.",                prix:22000, slots:"arme",    buff:{force:180},                             maxDurability:28, svg:SVG_DB.epee},
    {id:"b_sceptre_etoile",   nom:"Sceptre de l'Étoile",        tier:"A",  type:"arme",     desc:"+200 INT, +20 PER. Énergie stellaire pure.",       prix:28000, slots:"arme",    buff:{intelligence:200,perception:20},        maxDurability:28, svg:SVG_DB.sceptre},
    {id:"b_epee_roi",         nom:"Épée du Roi Déchu",          tier:"S",  type:"arme",     desc:"+280 FOR, +15 END. Vestige d'une royauté perdue.", prix:65000, slots:"arme",    buff:{force:280,endurance:15},                maxDurability:38, svg:SVG_DB.epee},
    {id:"b_arc_eternite",     nom:"Arc de l'Éternité",          tier:"S",  type:"arme",     desc:"+180 FOR, +60 PER. Portée infinie.",               prix:72000, slots:"arme",    buff:{force:180,perception:60},               maxDurability:36, svg:SVG_DB.arc},
    {id:"b_sceptre_chaos",    nom:"Sceptre du Chaos",           tier:"SS", type:"arme",     desc:"+320 INT, +40 PER. Instable mais dévastateur.",    prix:180000,slots:"arme",    buff:{intelligence:320,perception:40},        maxDurability:40, svg:SVG_DB.sceptre},
    {id:"b_marteau_monde",    nom:"Marteau du Jugement",        tier:"SS", type:"arme",     desc:"+400 FOR, +50 END. Peut briser la réalité.",       prix:220000,slots:"arme",    buff:{force:400,endurance:50},                maxDurability:45, svg:SVG_DB.marteau},
    {id:"b_dagues_neant",     nom:"Dagues du Néant",            tier:"SSS",type:"arme",     desc:"+200 FOR, +100 VIT. Vitesse transcendante.",       prix:500000,slots:"arme",    buff:{force:200,vitesse:100},                 maxDurability:55, svg:SVG_DB.dagues},
    // ── ARMURES ──
    {id:"b_armure_ombre",     nom:"Armure des Ombres",          tier:"C",  type:"armure",   desc:"+120 Max HP, +18 VIT. Furtive.",                   prix:3500,  slots:"armure",  buff:{maxHp:120,vitesse:18},                  maxDurability:14, svg:SVG_DB.armure},
    {id:"b_armure_titan",     nom:"Cuirasse du Titan",          tier:"B",  type:"armure",   desc:"+200 Max HP, +25 END.",                            prix:8500,  slots:"armure",  buff:{maxHp:200,endurance:25},                maxDurability:22, svg:SVG_DB.armure},
    {id:"b_armure_lich",      nom:"Robe de la Liche",           tier:"A",  type:"armure",   desc:"+150 Max HP, +40 INT. Nécromantique.",             prix:20000, slots:"armure",  buff:{maxHp:150,intelligence:40},             maxDurability:24, svg:SVG_DB.armure},
    {id:"b_armure_dragons",   nom:"Écailles de Dragon",         tier:"S",  type:"armure",   desc:"+800 Max HP, +30 END. Résistance absolue.",        prix:58000, slots:"armure",  buff:{maxHp:800,endurance:30},                maxDurability:36, svg:SVG_DB.armure},
    {id:"b_armure_abysse",    nom:"Armure de l'Abysse",         tier:"SS", type:"armure",   desc:"+1500 Max HP, +60 END.",                           prix:160000,slots:"armure",  buff:{maxHp:1500,endurance:60},               maxDurability:48, svg:SVG_DB.armure},
    {id:"b_armure_cosmos",    nom:"Armure du Cosmos",           tier:"SSS",type:"armure",   desc:"+5000 Max HP, +100 END. Au-delà de la mort.",      prix:600000,slots:"armure",  buff:{maxHp:5000,endurance:100},              maxDurability:70, svg:SVG_DB.armure},
    // ── BOUCLIERS ──
    {id:"b_bouclier_rune",    nom:"Bouclier Runique",           tier:"C",  type:"bouclier", desc:"Blocage 32%. +25 END, +20 INT.",                   prix:4000,  slots:"bouclier",buff:{endurance:25,intelligence:20},blockRate:32,maxDurability:16, svg:SVG_DB.bouclier},
    {id:"b_bouclier_ange",    nom:"Égide de l'Ange",            tier:"A",  type:"bouclier", desc:"Blocage 40%. +60 END, +300 Max HP.",               prix:25000, slots:"bouclier",buff:{endurance:60,maxHp:300},      blockRate:40,maxDurability:30, svg:SVG_DB.bouclier},
    {id:"b_bouclier_neant",   nom:"Bouclier du Néant",          tier:"SS", type:"bouclier", desc:"Blocage 45%. +200 END, +500 Max HP.",              prix:140000,slots:"bouclier",buff:{endurance:200,maxHp:500},     blockRate:45,maxDurability:50, svg:SVG_DB.bouclier},
    // ── CAPES ──
    {id:"b_cape_chasseur",    nom:"Cape du Chasseur d'Élite",   tier:"D",  type:"cape",     desc:"+15 VIT, +12 PER. Invisibilité partielle.",        prix:2200,  slots:"cape",    buff:{vitesse:15,perception:12},              maxDurability:12, svg:SVG_DB.cape},
    {id:"b_cape_vent",        nom:"Cape du Vent Éternel",       tier:"C",  type:"cape",     desc:"+25 VIT, +10 END.",                                prix:3600,  slots:"cape",    buff:{vitesse:25,endurance:10},               maxDurability:14, svg:SVG_DB.cape},
    {id:"b_cape_roi",         nom:"Manteau du Souverain",       tier:"A",  type:"cape",     desc:"+40 VIT, +30 PER, +20 INT.",                       prix:19000, slots:"cape",    buff:{vitesse:40,perception:30,intelligence:20},maxDurability:26,svg:SVG_DB.cape},
    {id:"b_cape_abysse",      nom:"Manteau de l'Abysse",        tier:"S",  type:"cape",     desc:"+80 VIT, +50 INT. Tissé de ténèbres.",             prix:50000, slots:"cape",    buff:{vitesse:80,intelligence:50},            maxDurability:34, svg:SVG_DB.cape},
    {id:"b_cape_cosmos",      nom:"Manteau du Cosmos",          tier:"SSS",type:"cape",     desc:"+200 VIT, +100 PER. Transcende le temps.",         prix:450000,slots:"cape",    buff:{vitesse:200,perception:100},            maxDurability:60, svg:SVG_DB.cape},
    // ── ANNEAUX ──
    {id:"b_anneau_mana",      nom:"Anneau de Mana Pur",         tier:"E",  type:"anneau",   desc:"+15 INT, +8 PER. Améliore le flux de mana.",       prix:900,   slots:"anneau",  buff:{intelligence:15,perception:8},          maxDurability:10, svg:SVG_DB.anneau},
    {id:"b_anneau_force",     nom:"Anneau de Puissance",        tier:"D",  type:"anneau",   desc:"+20 FOR, +10 END.",                                prix:1800,  slots:"anneau",  buff:{force:20,endurance:10},                 maxDurability:12, svg:SVG_DB.anneau},
    {id:"b_anneau_ombre",     nom:"Anneau des Ombres",          tier:"C",  type:"anneau",   desc:"+20 VIT, +15 PER. Furtivité améliorée.",           prix:3200,  slots:"anneau",  buff:{vitesse:20,perception:15},              maxDurability:14, svg:SVG_DB.anneau},
    {id:"b_anneau_dragon",    nom:"Anneau du Dragon",           tier:"B",  type:"anneau",   desc:"+50 FOR, +30 INT. Énergie draconique.",            prix:8000,  slots:"anneau",  buff:{force:50,intelligence:30},              maxDurability:20, svg:SVG_DB.anneau},
    {id:"b_anneau_roi",       nom:"Sceau du Roi",               tier:"A",  type:"anneau",   desc:"+80 FOR, +40 INT, +20 END.",                       prix:24000, slots:"anneau",  buff:{force:80,intelligence:40,endurance:20}, maxDurability:28, svg:SVG_DB.anneau},
    {id:"b_anneau_dieu",      nom:"Anneau du Dieu Déchu",       tier:"SSS",type:"anneau",   desc:"+200 FOR, +200 INT, +50 VIT.",                     prix:480000,slots:"anneau",  buff:{force:200,intelligence:200,vitesse:50}, maxDurability:65, svg:SVG_DB.anneau},
    // ── FIOLES AUX PROPRIÉTÉS ÉNORMES ──
    {id:"b_fiole_titan",      nom:"Élixir du Titan",            tier:"B",  type:"potion",   desc:"+200 PV. Réserve de vitalité immense.",            prix:3500,               effect:{hp:200,fatigue:0},                        svg:SVG_DB.potion},
    {id:"b_fiole_neant",      nom:"Essence du Néant",           tier:"A",  type:"potion",   desc:"+400 PV, -50 Fatigue. Double régénération.",       prix:9000,               effect:{hp:400,fatigue:-50},                      svg:SVG_DB.potion},
    {id:"b_fiole_roi",        nom:"Élixir Royal",               tier:"S",  type:"potion",   desc:"+600 PV, -80 Fatigue. Réservé aux élites.",        prix:25000,              effect:{hp:600,fatigue:-80},                      svg:SVG_DB.potion},
    {id:"b_fiole_cosmos",     nom:"Élixir du Cosmos",           tier:"SS", type:"potion",   desc:"+1000 PV. Restauration absolue.",                  prix:80000,              effect:{hp:1000,fatigue:0},                       svg:SVG_DB.potion},
    {id:"b_fiole_force_s",    nom:"Fiole de Force Suprême",     tier:"S",  type:"stat_boost",desc:"+15 FOR permanent.",                              prix:45000,              effect:{force:15},                                svg:SVG_DB.potion},
    {id:"b_fiole_int_s",      nom:"Fiole d'Intelligence Suprême",tier:"S", type:"stat_boost",desc:"+15 INT permanent.",                              prix:45000,              effect:{intelligence:15},                         svg:SVG_DB.potion},
    {id:"b_fiole_vit_s",      nom:"Fiole de Vitesse Suprême",   tier:"S",  type:"stat_boost",desc:"+15 VIT permanent.",                              prix:45000,              effect:{vitesse:15},                              svg:SVG_DB.potion},
    {id:"b_fiole_per_s",      nom:"Fiole de Perception Suprême",tier:"S",  type:"stat_boost",desc:"+12 PER permanent.",                              prix:40000,              effect:{perception:12},                           svg:SVG_DB.potion},
    {id:"b_fiole_end_s",      nom:"Fiole d'Endurance Suprême",  tier:"S",  type:"stat_boost",desc:"+12 END permanent.",                              prix:40000,              effect:{endurance:12},                            svg:SVG_DB.potion},
    {id:"b_fatigue_total",    nom:"Élixir de Récupération Totale",tier:"A",type:"potion",   desc:"-100 Fatigue. Réinitialisation complète.",         prix:12000,              effect:{hp:0,fatigue:-100},                       svg:SVG_DB.potion},
    {id:"b_fiole_berserker",  nom:"Sérum du Berserker",         tier:"B",  type:"potion",   desc:"+100 PV, -30 Fatigue.",                            prix:5500,               effect:{hp:100,fatigue:-30},                      svg:SVG_DB.potion},
    {id:"b_parchemin_xp",     nom:"Parchemin d'Expérience",     tier:"A",  type:"potion",   desc:"+500 XP instantané.",                              prix:15000,              effect:{xp:500},                                  svg:SVG_DB.parchemin},
    {id:"b_parchemin_or",     nom:"Parchemin de Fortune",       tier:"S",  type:"potion",   desc:"+5000 Or instantané.",                             prix:20000,              effect:{gold:5000},                               svg:SVG_DB.parchemin},
    {id:"b_fiole_max_s",      nom:"Grande Fiole de Soin",       tier:"S",  type:"potion",   desc:"+800 PV, -60 Fatigue.",                            prix:35000,              effect:{hp:800,fatigue:-60},                      svg:SVG_DB.potion},
    {id:"b_fiole_vit_c",      nom:"Élixir de Célérité",         tier:"C",  type:"potion",   desc:"+50 PV, -30 Fatigue.",                             prix:1200,               effect:{hp:50,fatigue:-30},                       svg:SVG_DB.potion},
    {id:"b_anneau_equilibre",  nom:"Anneau de l'Équilibre",     tier:"S",  type:"anneau",   desc:"+60 FOR, +60 INT, +60 VIT.",                       prix:90000, slots:"anneau",  buff:{force:60,intelligence:60,vitesse:60},    maxDurability:40, svg:SVG_DB.anneau},
    {id:"b_cape_sang",        nom:"Cape de Sang",               tier:"B",  type:"cape",     desc:"+30 FOR, +20 VIT. Imbibée de sang de boss.",       prix:11000, slots:"cape",    buff:{force:30,vitesse:20},                   maxDurability:20, svg:SVG_DB.cape},
    {id: "pierre_amelio"},
];

// ── SYSTÈME DE ROTATION BOURSE (seed déterministe) ──
const BOURSE_NB_AFFICHES  = 20;
const BOURSE_ROTATION_MS  = 4 * 60 * 60 * 1000; // 4h

function _bourseSlot() { return Math.floor(Date.now() / BOURSE_ROTATION_MS); }

function _seededRnd(seed) { const x = Math.sin(seed) * 10000; return x - Math.floor(x); }

function badgeElement(item) {
    if (!item.element) return '';
    const cfg = {
        feu:           { img:'images/feu.png',     color:'#f97316', w:29, h:29, top:'50%', left:'50%' },
        glace:         { img:'images/glace.png',   color:'#38bdf8', w:29, h:29 ,top:'50%',left:'50%'},
        physique:      { img:'images/physique.png',color:'#94a3b8', w:29, h:29, top:'43%',left:'50%' },
        glace:         { img:'images/glace.png',   color:'#38bdf8', w:29, h:29, top:'50%', left:'50%' },
        vent:          { img:'images/vent.png',    color:'#86efac', w:29, h:29, top:'50%', left:'50%' },
        abyssal:       { img:'images/abysse.png',  color:'#7c3aed', w:29, h:29, top:'50%', left:'50%' },
        energie_noire: { img:'images/noire.png',   color:'#ccff00', w:29, h:29, top:'50%', left:'50%' },
    };
    const c = cfg[item.element];
    if (!c) return '';
    const animMap = {
        feu:'elemFeu 2s ease-in-out infinite',
        glace:'elemGlace 2.5s ease-in-out infinite',
        physique:'elemPhysique 3s ease-in-out infinite',
        vent:'elemVent 2.2s ease-in-out infinite',
        abyssal:'elemAbyssal 2s ease-in-out infinite',
        energie_noire:'elemNoire 1.8s ease-in-out infinite',
    };
    const anim = animMap[item.element] || 'elemFloat 2s ease-in-out infinite';
    return `<div class="elem-badge" style="position:absolute;top:3px;right:3px;width:36px;height:36px;" title="${item.element}">
    <img src="${c.img}" style="position:absolute;top:${c.top};left:${c.left};transform:translate(-50%,-50%);width:${c.w}px;height:${c.h}px;object-fit:contain;animation:${anim};" />
    </div>`;
}
function obtenirItemsBourseActuels() {
    const slot = _bourseSlot();
    const indices = Array.from({length: BOURSE_CATALOGUE.length}, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(_seededRnd(slot * 1000 + i) * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const rangsAutorises = ['A','S','SS','SSS'];
    return indices.map(i => BOURSE_CATALOGUE[i]).filter(item => rangsAutorises.includes(item.tier)).slice(0, BOURSE_NB_AFFICHES);
}

function tempsAvantRotation() {
    const restant = ((_bourseSlot() + 1) * BOURSE_ROTATION_MS) - Date.now();
    const h = Math.floor(restant / 3600000);
    const m = Math.floor((restant % 3600000) / 60000);
    const s = Math.floor((restant % 60000) / 1000);
    return `${h}h ${m}m ${s}s`;
}

setInterval(() => {
    const el = document.getElementById('bourseRotationTimer');
    if (el) el.innerText = `🔄 Rotation dans : ${tempsAvantRotation()}`;
}, 1000);

function getRankAnim(tier) {
    return 'animation:item3dSpin 4s linear infinite;';
}

function getSparkles(tier) {
    if (tier === 'SSS') {
        const c = '#ccff00';
        const pts = [[-20,-30],[-8,-35],[5,-28],[15,-32],[25,-26],[-15,-38],[0,-40],[18,-30],[-25,-25],[10,-36]];
return pts.map(([x,y],i) =>
`<div style="position:absolute;bottom:70%;left:${20+i*6}%;width:3px;height:3px;border-radius:50%;background:${c};--px:${x}px;--py:${y}px;animation:pFloat 2s ease-out infinite;animation-delay:${i*0.2}s;z-index:3;pointer-events:none;"></div>`).join('');
    }
    if (tier === 'S') {
        const c = '#f59e0b';
        const delays = [0, 0.45, 0.9, 1.35];
        const corners = [
            `top:4px;left:4px;border-top:2px solid ${c};border-left:2px solid ${c};`,
            `top:4px;right:4px;border-top:2px solid ${c};border-right:2px solid ${c};`,
            `bottom:4px;left:4px;border-bottom:2px solid ${c};border-left:2px solid ${c};`,
            `bottom:4px;right:4px;border-bottom:2px solid ${c};border-right:2px solid ${c};`,
        ];
        return corners.map((s,i) =>
`<div style="position:absolute;width:10px;height:10px;${s}animation:cornerSpark 1.8s ease-in-out infinite;animation-delay:${delays[i]}s;color:${c};z-index:3;pointer-events:none;"></div>`
        ).join('');
    }
    if (tier === 'SS') {
        const c = '#ef4444';
        const delays = [0, 0.45, 0.9, 1.35];
        const corners = [
            `top:4px;left:4px;border-top:2px solid ${c};border-left:2px solid ${c};`,
            `top:4px;right:4px;border-top:2px solid ${c};border-right:2px solid ${c};`,
            `bottom:4px;left:4px;border-bottom:2px solid ${c};border-left:2px solid ${c};`,
            `bottom:4px;right:4px;border-bottom:2px solid ${c};border-right:2px solid ${c};`,
        ];
        return corners.map((s,i) =>
`<div style="position:absolute;width:10px;height:10px;${s}animation:cornerSpark 1.8s ease-in-out infinite;animation-delay:${delays[i]}s;color:${c};z-index:3;pointer-events:none;"></div>`        ).join('');
    }
    return '';
}

function getCardShimmer(tier) {
    const colors = { G:'rgba(156,163,175,0.18)', F:'rgba(226,232,240,0.18)', E:'rgba(16,185,129,0.18)',
        D:'rgba(59,130,246,0.18)', C:'rgba(168,85,247,0.18)', B:'rgba(236,72,153,0.18)',
        A:'rgba(239,68,68,0.18)', S:'rgba(249,158,11,0.22)', SS:'rgba(239,68,68,0.22)', SSS:'rgba(204,255,0,0.25)' };
    const c = colors[tier]; if (!c) return '';
    const dur = ['SSS','SS','S'].includes(tier) ? '1.8s' : '3s';
    return `<div style="position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:1;">
        <div style="position:absolute;top:-50%;left:-50%;width:40px;height:300%;background:linear-gradient(90deg,transparent,${c},transparent);animation:shimmerDiag ${dur} ease-in-out infinite;"></div>
    </div>`;
}

function initBoutiqueObserver() {
    if (window._boutiqueObserver) window._boutiqueObserver.disconnect();
    window._boutiqueObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const imgs = entry.target.querySelectorAll('img');
            imgs.forEach(img => {
                if (entry.isIntersecting) {
                    img.classList.remove('anim-paused');
                } else {
                    img.classList.add('anim-paused');
                }
            });
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('#sortedShopContainer .item-card, #bourseExclusifContainer .item-card').forEach(card => {
        window._boutiqueObserver.observe(card);
    });
}

// ── RENDER BOUTIQUE (shop de base) ──
function renderBoutique() {
    const container = document.getElementById('sortedShopContainer');
    if (!container) return; container.innerHTML = "";
    ["G","F","E","D","C","B","A","S","SS","SSS"].forEach(t => {
        const items = boutiqueItems.filter(i=>i.tier===t);
        if (!items.length) return;
        const section = document.createElement('div'); section.className="shop-tier-section";
        const title   = document.createElement('div'); title.className=`shop-tier-title tier-${t}`; title.innerText=`Niveau Rang : [ ${t} ]`;
        section.appendChild(title);
        const grid = document.createElement('div'); grid.className="shop-grid";
        items.forEach(item => {
            if (item.uniqueInShop && state.purchasedUniqueItems.includes(item.id)) return;
            const prixFinal2 = item.prix;
const dejAchetePermanent = (item.type !== 'potion' && item.type !== 'buff' && item.type !== 'stat_boost') && (state.historiqueAchats[item.id]||0) >= 1;
const peutAcheter = state.gold >= prixFinal2 && !dejAchetePermanent && !(item.maxAchat && (state.historiqueAchats[item.id]||0) >= item.maxAchat);            let btn = "Acheter", disabled="";
            if (item.maxAchat || (state.historiqueAchats[item.id]||0) >= 1) {
    const n = state.historiqueAchats[item.id]||0;
    btn = item.maxAchat ? `Acheter (${n}/${item.maxAchat})` : '<span style="font-size:0.85em;">Vendu</span>';
    if(dejAchetePermanent || n>=item.maxAchat) disabled="disabled style='opacity:0.4;padding:3px 4px;font-size:0.72em;'";
            }
            const blockBadge = '';
            grid.innerHTML += `<div class="item-card tier-${item.tier}" style="position:relative;display:flex;flex-direction:column;height:100%;${item.tier==='SSS'?'animation:innerGlow 2s ease-in-out infinite;':''}">
    ${getCardShimmer(item.tier)}
    ${badgeElement(item)}
<div class="item-svg-container">${(item.svg||'').replace(/style="([^"]*)"/, (m,s)=> `style="${s.replace(/animation:[^;]+;?/g,'')}${getRankAnim(item.tier)}"`)}</div>${getSparkles(item.tier)} <div style="margin-top:auto;padding-bottom:0px;">
                    <h3>${item.nom}</h3>
                    <div class="item-desc">${item.desc}</div>
                    ${blockBadge}
                    
<button class="btn" onclick="${dejAchetePermanent ? '' : peutAcheter ? `event.stopPropagation();acheterItem('${item.id}')` : 'event.stopPropagation()'}" ${disabled} style="font-size:0.62em;padding:4px 6px;width:80%;margin-top:auto;margin-bottom:0px;${dejAchetePermanent ? 'border:1px solid #374151;color:#6b7280;background:#111827;opacity:0.5;' : peutAcheter ? 'border:1px solid #22c55e;color:#22c55e;background:#0a1a0a;' : 'border:1px solid #ef4444;color:#ef4444;background:#1a0a0a;opacity:0.7;'}">${dejAchetePermanent ? '<span style="text-transform:none;font-weight:normal;">Vendu</span>' : `<img src='images/coin.png' class='no-spin' style='width:12px;height:12px;object-fit:contain;vertical-align:-2.77px;'/>`+' '+prixFinal2}</button></div></div>`;
        });
        section.appendChild(grid); container.appendChild(section);
    });
    setTimeout(initBoutiqueObserver, 50);
}

// ── RENDER BOURSE EXCLUSIVE ──
function renderBourseExclusive() {
    const container = document.getElementById('bourseExclusifContainer');
    if (!container) return;
    const items = obtenirItemsBourseActuels();
    const tierOrder = {G:0,F:1,E:2,D:3,C:4,B:5,A:6,S:7,SS:8,SSS:9};
    const sorted = [...items].sort((a,b)=>(tierOrder[a.tier]||0)-(tierOrder[b.tier]||0));

    const restant = ((_bourseSlot()+1)*BOURSE_ROTATION_MS)-Date.now();
    const h = Math.floor(restant/3600000);
    const m = Math.floor((restant%3600000)/60000);
    const s = Math.floor((restant%60000)/1000);
    const urgent = restant < 3600000;
    const timerStyle = urgent
        ? `color:#ef4444;font-weight:bold;animation:bourseUrgent 0.8s ease-in-out infinite alternate;`
        : `color:#f97316;font-weight:bold;`;

    container.innerHTML = `<div id="bourseRotationTimer" style="font-size:0.72em;${timerStyle}margin-bottom:10px;">
        ${urgent?'🚨':'🔄'} Rotation dans : ${h}h ${m}m ${s}s${urgent?' — DERNIÈRE CHANCE !':''}
    </div>`;

    if (!state.stockBourse) state.stockBourse = {};

    sorted.forEach(item => {
        if (!item.id || !item.nom) return;

        // Stock limité selon le tier
        const stockMax = item.tier==='SSS'?1 : item.tier==='SS'?1 : item.tier==='S'?2 : 3;
        if (state.stockBourse[item.id] === undefined) state.stockBourse[item.id] = stockMax;
        const stock = state.stockBourse[item.id];
        const epuise = stock <= 0;

        const canBuy = !epuise && item.prix != null && state.gold >= item.prix;
        const blockBadge = item.blockRate ? ` · 🛡️${item.blockRate}%` : '';

        // Rareté visuelle
        const tier = item.tier || 'G';
        let rareteStyle = '';
        let rareteClass = '';
        if (tier === 'SSS') {
            rareteStyle = `background:linear-gradient(135deg,rgba(204,255,0,0.08),rgba(0,0,0,0.95));border:1px solid #ccff00;box-shadow:0 0 12px rgba(204,255,0,0.25);animation:shimmerSSS 2s ease-in-out infinite;`;
        } else if (tier === 'SS') {
            rareteStyle = `background:linear-gradient(135deg,rgba(236,72,153,0.08),rgba(0,0,0,0.95));border:1px solid #ec4899;box-shadow:0 0 8px rgba(236,72,153,0.3);animation:glowSS 1.5s ease-in-out infinite alternate;`;
        } else if (tier === 'S') {
            rareteStyle = `background:rgba(249,115,22,0.05);border:1px solid #f97316;`;
        } else {
            rareteStyle = `background:rgba(255,255,255,0.03);border:1px solid var(--color-${tier.toLowerCase()},rgba(255,255,255,0.07));`;
        }

        // Badge stock
        const stockColor = stock===1?'#ef4444':stock===2?'#f59e0b':'#10b981';
        const stockBadge = epuise
            ? `<span style="font-size:0.62em;background:#1f0000;color:#ef4444;border:1px solid #ef4444;padding:2px 6px;border-radius:6px;font-weight:bold;">ÉPUISÉ</span>`
            : `<span style="font-size:0.62em;background:#0a1a0a;color:${stockColor};border:1px solid ${stockColor};padding:2px 6px;border-radius:6px;font-weight:bold;">Stock : ${stock}</span>`;

        // Badge timer urgent sur chaque item
        const urgentBadge = urgent && !epuise
            ? `<span style="font-size:0.6em;color:#ef4444;animation:bourseUrgent 0.8s ease-in-out infinite alternate;">⏰ ${h}h${m}m</span>`
            : '';

        container.innerHTML += `<div style="margin-bottom:8px;padding:10px 12px;border-radius:10px;${rareteStyle}display:flex;justify-content:space-between;align-items:center;gap:8px;opacity:${epuise?'0.45':'1'};">
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;">
                <div style="flex-shrink:0;">${item.svg||''}</div>
                <div style="min-width:0;">
                    <div style="font-weight:bold;font-size:0.82em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${tier==='SSS'?'#ccff00':tier==='SS'?'#ec4899':tier==='S'?'#f97316':'#e2e8f0'};">[${tier}] ${item.nom}</div>
                    <div style="font-size:0.68em;color:#9ca3af;margin-top:1px;">${item.desc}${blockBadge}</div>
                    <div style="display:flex;gap:4px;margin-top:3px;flex-wrap:wrap;">${stockBadge}${urgentBadge}</div>
                </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0;">
                <div style="font-weight:bold;color:#eab308;font-size:0.8em;">${(item.prix??0).toLocaleString()}<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/></div>
                <button onclick="acheterItemBourse('${item.id}')" ${canBuy?'':'disabled'} style="border:none;padding:5px 10px;border-radius:6px;font-size:0.72em;font-weight:bold;cursor:${canBuy?'pointer':'not-allowed'};background:${canBuy?'linear-gradient(135deg,#92400e,#f59e0b)':'#1f2937'};color:${canBuy?'#000':'#6b7280'};">${epuise?'Épuisé':canBuy?'Acheter':'Insuffisant'}</button>
            </div>
        </div>`;
    });

    // Timer auto-refresh chaque seconde
    clearInterval(window._bourseTimerInterval);
    window._bourseTimerInterval = setInterval(() => {
        const el = document.getElementById('bourseRotationTimer');
        if (!el) { clearInterval(window._bourseTimerInterval); return; }
        const r = ((_bourseSlot()+1)*BOURSE_ROTATION_MS)-Date.now();
        if (r <= 0) { renderBourseExclusive(); return; }
        const hh=Math.floor(r/3600000), mm=Math.floor((r%3600000)/60000), ss=Math.floor((r%60000)/1000);
        const urg = r < 3600000;
        el.style.color = urg ? '#ef4444' : '#f97316';
        el.innerHTML = `${urg?'🚨':'🔄'} Rotation dans : ${hh}h ${mm}m ${ss}s${urg?' — <span style="animation:bourseUrgent 0.8s ease-in-out infinite alternate;">DERNIÈRE CHANCE !</span>':''}`;
    }, 1000);
}

function acheterItemBourse(id) {
    const allItems = [...boutiqueItems, ...BOURSE_CATALOGUE];
    const item = BOURSE_CATALOGUE.find(i=>i.id===id); if(!item) return;
    if (state.gold < item.prix) { alert("Or insuffisant !"); return; }
    state.gold -= item.prix;
    if (!state.stockBourse) state.stockBourse = {};
    if (state.stockBourse[item.id] > 0) state.stockBourse[item.id]--;
    if (item.type === "stat_boost") {
        for (let s in item.effect) state[s] = (state[s]||0) + item.effect[s];
    } else if (item.type === "potion") {
        if (item.effect.xp)   state.xp   += item.effect.xp;
        if (item.effect.gold) state.gold += item.effect.gold;
        if (item.effect.hp !== undefined || item.effect.fatigue !== undefined) {
            state.inventaire[item.id] = (state.inventaire[item.id]||0) + 1;
            if (!allItems.find(i=>i.id===item.id)) boutiqueItems.push(item);
        }
    } else {
        if (!state.inventaire[item.id]) state.inventaire[item.id] = [];
        state.inventaire[item.id].push({ durabilité: item.maxDurability });
        if (!allItems.find(i=>i.id===item.id)) boutiqueItems.push(item);
    }
    if (typeof ajouterEntreeJournal==='function') ajouterEntreeJournal("event",`Bourse : Acheté "${item.nom}" [${item.tier}] pour ${item.prix.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`);
    alert(`⭐ Achat Bourse : ${item.nom}`);
    updateUI();
    renderBourseExclusive();
}

// ── RENDER INVENTAIRE (cherche dans les deux catalogues) ──
function _allItems() { return [...boutiqueItems, ...BOURSE_CATALOGUE]; }

function _getItemInfoLine(inst, item) {
    const niveau = inst.niveau ? `<span style="color:#f59e0b;font-weight:bold;"> +${inst.niveau}</span>` : '';
    if (item.type === "arme") {
        const dmg = item.buff ? (item.buff.force || item.buff.intelligence || 0) : 0;
        const typeArme = item.id.includes('abyssal') || item.id.includes('neant') || item.id.includes('abysse') ? '🌑 Abyssal'
            : item.id.includes('feu') || item.id.includes('flamme') ? '🔥 Feu'
            : item.id.includes('sceptre') || item.id.includes('etoile') || item.id.includes('chaos') ? '✨ Magique'
            : item.id.includes('arc') ? '🏹 Tir'
            : item.id.includes('dague') ? '🗡️ Rapide'
            : item.id.includes('marteau') ? '🪨 Lourd'
            : '⚔️ Physique';
        return `${typeArme} · ${dmg} ATQ${niveau}`;
    }
    if (item.type === "armure") return `🛡 ${item.buff?.maxHp || 0} HP${niveau}`;
    if (item.type === "bouclier") return `🛡️ Bloc ${item.blockRate||0}%${niveau}`;
    return niveau || '—';
}

function renderInventaire() {
    const ids = ['inventoryContainer','inventoryContainerDonjon'];
    ids.forEach(cid => {
        const container = document.getElementById(cid);
        if (!container) return; container.innerHTML=""; let vide=true;
        for (let id in state.inventaire) {
            const item = _allItems().find(i=>i.id===id); if(!item) continue;
            if ((item.type==="potion"||item.type==="buff") && state.inventaire[id]>0) {
                vide=false;
                container.innerHTML += `<div class="item-card tier-${item.tier}" style="padding:10px;display:flex;flex-direction:column;min-height:150px;position:relative;">
    ${badgeElement(item)}
    <div class="item-svg-container">${item.svg||''}</div>
    <strong style="font-size:0.8em;display:block;text-align:center;">${item.nom}</strong>
    <span style="font-size:0.72em;display:block;margin:4px 0;color:#9ca3af;text-align:center;">Qté : ${state.inventaire[id]}</span>
    <div style="display:flex;gap:4px;margin-top:4px;">
        <button class="btn btn-purple" style="font-size:0.65em;padding:4px;flex:1;" onclick="consommerItem('${id}')">Utiliser</button>
        <button class="btn" style="font-size:0.65em;padding:4px;flex:1;border-color:#a855f7;color:#a855f7;" onclick="ouvrirSlotPotion('${id}')">Équiper</button>
    </div>
</div>`;
            } else if (Array.isArray(state.inventaire[id]) && state.inventaire[id].length>0) {
                vide=false;
                state.inventaire[id].forEach((inst,idx)=>{
                    const blockInfo = item.blockRate ? `<br>🛡️ Blocage ${item.blockRate}%` : '';
                    container.innerHTML+=`<div class="item-card tier-${item.tier}" style="padding:10px;display:flex;flex-direction:column;min-height:150px;position:relative;">
    ${badgeElement(item)}
    <div style="display:flex;justify-content:center;align-items:center;min-height:80px;">${item.svg||''}</div>
    <strong style="font-size:0.78em;display:block;text-align:center;">${item.nom}</strong>
    <span style="font-size:0.68em;color:#9ca3af;display:block;margin:3px 0;text-align:center;">${_getItemInfoLine(inst, item)}${blockInfo}</span>
<button class="btn" style="font-size:0.68em;padding:5px;width:100%;margin-top:4px;margin-top:auto;" onclick="event.stopPropagation();equiperItem('${id}',${idx})">Équiper</button></div>`;
                });
            } else if (item.slots && state.equipped[item.slots] && state.equipped[item.slots].id === id) {
                vide=false;
                const blockInfo = item.blockRate ? `<br>🛡️ Blocage ${item.blockRate}%` : '';
                container.innerHTML+=`<div class="item-card tier-${item.tier}" style="padding:10px;display:flex;flex-direction:column;min-height:150px;position:relative;">
    ${badgeElement(item)}
    <div style="display:flex;justify-content:center;align-items:center;min-height:80px;">${item.svg||''}</div>
    <div style="flex:1;"></div>
    <strong style="font-size:0.78em;display:block;text-align:center;">${item.nom}</strong>
    <span style="font-size:0.68em;color:#f59e0b;display:block;margin:3px 0;text-align:center;">⚔️ Équipé${blockInfo}</span>
    <button class="btn btn-danger" style="font-size:0.8em;padding:4px;width:100%;margin-top:4px;" onclick="event.stopPropagation();desequiperItem('${item.slots}')"
>Déséquiper</button>
</div>`;

            }
        }
        if(vide) container.innerHTML=`<p style="color:#6b7280;font-size:0.85em;grid-column:1/-1;text-align:center;">Votre stockage est vide.</p>`;
    });
}

function renderInventaireSplit() {
    const equipContainer = document.getElementById('inv-equip');
    const utilContainer  = document.getElementById('inv-util');
    const gearContainer  = document.getElementById('gearSlotsContainer');
    const potionContainer= document.getElementById('potionSlotsContainer');
    if (!equipContainer || !utilContainer) { renderInventaire(); return; }

    // Slots équipement
    if (gearContainer) {
        gearContainer.innerHTML = '';
        const classe = state.classe || 'guerrier';
        const configClasse = {
            guerrier: { ligne1:['arme','armure','bouclier','gants'],   ligne2:['potion','potion','potion','amulette'] },
            assassin: { ligne1:['arme','armure','boucles','anneau'],   ligne2:['potion','potion','potion','amulette'] },
            mage:     { ligne1:['arme','armure','familier','anneau'],      ligne2:['potion','potion','potion','amulette'] },
        };
        const cfg = configClasse[classe];
        const icons = {arme:'⚔️',armure:'🛡️',bouclier:'🔰',anneau:'💍',cape:'🧥',gants:'🥊',boucles:'👂',amulette:'📿',familier:'🐉',potion:'🧪'};

        // Onglets classe
        let html = `<div style="display:flex;gap:6px;margin-bottom:8px;">`;
        ['guerrier','assassin','mage'].forEach(c => {
            const actif = c === classe;
            const labels = {guerrier:'⚔️ Guerrier', assassin:'🗡️ Assassin', mage:'🔮 Mage'};
            html += `<button onclick="changerClasse('${c}')" style="flex:1;padding:5px;border-radius:8px;border:1px solid ${actif?'#f59e0b':'#374151'};background:${actif?'#1c1200':'#0a0d18'};color:${actif?'#f59e0b':'#6b7280'};font-size:0.7em;font-weight:bold;cursor:pointer;">${labels[c]}</button>`;
        });
        html += `</div>`;

        // Ligne 1
        html += `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:6px;">`;
        cfg.ligne1.forEach(slot => {
            if (!slot) { html += `<div></div>`; return; }
            if (slot === 'familier') {
                const fam = state.familierActif ? _allItems().find(x=>x.id===state.familierActif) : null;
                html += `<div onclick="switchBourseTab('familiers')" style="background:#111827;border:1px solid ${fam?'#a855f744':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:64px;cursor:pointer;">
                    <div style="font-size:18px;">${fam?(fam.svg||'🐉'):'🐉'}</div>
                    <div style="font-size:9px;color:#6b7280;">${fam?fam.nom:'Familier'}</div>
                </div>`; return;
            }
            const eq = state.equipped[slot];
            const item = eq ? _allItems().find(i=>i.id===eq.id) : null;
            html += `<div onclick="${item?`showItemStatsPopup('${eq.id}')`:''}" style="background:#111827;border:1px solid ${item?'#f59e0b44':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:64px;cursor:${item?'pointer':'default'};">
                <div style="font-size:18px;">${item?(item.svg||icons[slot]):icons[slot]}</div>
                <div style="font-size:9px;color:#6b7280;">${slot}</div>
            </div>`;
        });
        html += `</div>`;

        // Ligne 2
        html += `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:4px;">`;
        let potionIdx = 0;
        cfg.ligne2.forEach(slot => {
            if (slot === 'potion') {
                const i = potionIdx++;
                if (!state.slotsPotion) state.slotsPotion = [null,null,null,null];
                const sid = state.slotsPotion[i];
                const pItem = sid ? _allItems().find(x=>x.id===sid) : null;
                html += `<div onclick="ouvrirSlotPotion(null,${i})" style="background:#111827;border:1px solid ${pItem?'#a855f744':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:64px;cursor:pointer;">
                    <div style="font-size:18px;">${pItem?(pItem.svg||'🧪'):'🧪'}</div>
                    <div style="font-size:9px;color:#6b7280;">${pItem?pItem.nom:'Vide'}</div>
                </div>`;
            } else {
                const eq = state.equipped[slot];
                const item = eq ? _allItems().find(i=>i.id===eq.id) : null;
                html += `<div onclick="${item?`showItemStatsPopup('${eq.id}')`:''}" style="background:#111827;border:1px solid ${item?'#f59e0b44':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:64px;cursor:${item?'pointer':'default'};">
                    <div style="font-size:18px;">${item?(item.svg||icons[slot]):icons[slot]}</div>
                    <div style="font-size:9px;color:#6b7280;">${slot}</div>
                </div>`;
            }
        });
        html += `</div>`;
        gearContainer.innerHTML = html;
    }

    // Slots potions (géré dans gearContainer désormais)
    if (potionContainer) potionContainer.innerHTML = '';

    // Items équipement (armes, armures, etc.)
    equipContainer.innerHTML = ''; let videEquip = true;
    for (let id in state.inventaire) {
        const item = _allItems().find(i=>i.id===id); if(!item) continue;
        if (item.type==='potion'||item.type==='buff'||item.type==='stat_boost') continue;
        if (Array.isArray(state.inventaire[id]) && state.inventaire[id].length>0) {
            videEquip = false;
            state.inventaire[id].forEach((inst,idx)=>{
                const blockInfo = item.blockRate ? `<br>🛡️ ${item.blockRate}%` : '';
equipContainer.innerHTML+=`<div class="item-card tier-${item.tier}"style="padding:10px;display:flex;flex-direction:column;position:relative;">                    ${badgeElement(item)}
                    <div class="item-svg-container">${(item.svg||'').replace(/style="([^"]*)"/, (m,s)=> `style="${s.replace(/animation:[^;]+;?/g,'')}${getRankAnim(item.tier)}"`)}</div>
                    <strong style="font-size:0.78em;display:block;text-align:center;">${item.nom}</strong>
                    <span style="font-size:0.68em;color:#9ca3af;display:block;margin:3px 0;text-align:center;">${_getItemInfoLine(inst,item)}${blockInfo}</span>
<button class="btn" style="font-size:0.68em;padding:5px;width:100%;margin-top:auto;" onclick="equiperItem('${id}',${idx})">Équiper</button>                </div>`;
            });
        } else if (item.slots && state.equipped[item.slots]?.id === id) {
            videEquip = false;
            const blockInfo = item.blockRate ? `<br>🛡️ ${item.blockRate}%` : '';
equipContainer.innerHTML+=`<div class="item-card tier-${item.tier}" style="padding:10px;display:flex;flex-direction:column;position:relative;">                ${badgeElement(item)}
                <div class="item-svg-container">${(item.svg||'').replace(/style="([^"]*)"/, (m,s)=> `style="${s.replace(/animation:[^;]+;?/g,'')}${getRankAnim(item.tier)}"`)}</div>
                <strong style="font-size:0.78em;display:block;text-align:center;">${item.nom}</strong>
                <span style="font-size:0.68em;color:#f59e0b;display:block;margin:3px 0;text-align:center;">⚔️ Équipé${blockInfo}</span>
<button class="btn btn-danger" style="font-size:0.68em;padding:4px;width:100%;margin-top:auto;" onclick="desequiperItem('${item.slots}')">Déséquiper</button>            
</div>`;
        }
    }
    if (videEquip) equipContainer.innerHTML = `<p style="color:#6b7280;font-size:0.85em;grid-column:1/-1;text-align:center;">Aucun équipement.</p>`;

    // Items utilisables (potions, buffs, stat_boost)
    utilContainer.innerHTML = ''; let videUtil = true;
    for (let id in state.inventaire) {
        const item = _allItems().find(i=>i.id===id); if(!item) continue;
        if (!(item.type==='potion'||item.type==='buff'||item.type==='stat_boost')) continue;
        if (state.inventaire[id] > 0) {
            videUtil = false;
            utilContainer.innerHTML += `<div class="item-card tier-${item.tier}" style="padding:10px;display:flex;flex-direction:column;position:relative;">
                ${badgeElement(item)}
                <div class="item-svg-container">${item.svg||''}</div>
                <strong style="font-size:0.8em;display:block;text-align:center;">${item.nom}</strong>
                <span style="font-size:0.72em;display:block;margin:4px 0;color:#9ca3af;text-align:center;">Qté : ${state.inventaire[id]}</span>
                <div style="display:flex;gap:4px;margin-top:auto;">
                    <button class="btn btn-purple" style="font-size:0.65em;padding:4px;flex:1;" onclick="consommerItem('${id}')">Utiliser</button>
                    <button class="btn" style="font-size:0.65em;padding:4px;flex:1;border-color:#a855f7;color:#a855f7;" onclick="ouvrirSlotPotion('${id}')">Équiper</button>
                </div>
            </div>`;
        }
    }
    if (videUtil) utilContainer.innerHTML = `<p style="color:#6b7280;font-size:0.85em;grid-column:1/-1;text-align:center;">Aucun utilisable.</p>`;
}

function changerClasse(nouvelleClasse) {
    const slotsParClasse = {
        guerrier: ['gants','amulette'],
        assassin: ['boucles','anneau','amulette'],
        mage:     ['amulette'],
    };
    // Déséquiper les slots exclusifs de l'ancienne classe
    const tousSlots = ['gants','boucles','anneau','amulette'];
    tousSlots.forEach(slot => {
        if (state.equipped[slot]) {
            const eq = state.equipped[slot];
            if (!state.inventaire[eq.id]) state.inventaire[eq.id] = [];
            state.inventaire[eq.id].push({ id: eq.id });
            state.equipped[slot] = null;
        }
    });
    state.classe = nouvelleClasse;
    updateUI();
}

function renderEquipementSlots() {
    for (let slot in state.equipped) {
        const eq=state.equipped[slot];
        const sd=document.getElementById(`slot-${slot}`), imgD=document.getElementById(`gear-img-${slot}`), td=document.getElementById(`gear-txt-${slot}`);
        if(!sd||!td||!imgD) continue;
        if(eq) {
            const itemData=_allItems().find(i=>i.id===eq.id);
            if(!itemData) continue;
            sd.className=`gear-slot equipped tier-${itemData.tier}`;
            sd.style.cursor='pointer';
            sd.onclick=()=>showItemStatsPopup(eq.id);
            imgD.innerHTML=`<div class="item-card item-svg-container" style="min-height:70px;height:70px;border:none;padding:0;background:none;">${itemData.svg}</div>`;
            const block = itemData.blockRate ? `<br>🛡️${itemData.blockRate}%` : '';
            td.innerHTML=`<span style="font-weight:bold;font-size:1.1em;">${itemData.nom}</span><br><span style="font-size:0.8em;">${_getItemInfoLine(eq, itemData)}${block}</span><br><button class="btn btn-danger" style="font-size:1em;padding:7px 6px;margin-top:4px;width:100%;" onclick="event.stopPropagation();desequiperItem('${slot}')">Déséquiper</button>`;
        } else { sd.className="gear-slot"; sd.style.cursor=''; sd.onclick=null; imgD.innerHTML=""; td.innerText="Vide"; }
    }
    // Buffs totaux
const buffsBox = document.getElementById('buffsEquipContent');
if (!buffsBox) return;
const totaux = {};
const slotIcons = {arme:'⚔️',armure:'🛡',bouclier:'🛡️',anneau:'💍',pierre:'💎'};
for (let slot in state.equipped) {
    const eq = state.equipped[slot]; if (!eq) continue;
    const itemData = _allItems().find(i => i.id === eq.id); if (!itemData) continue;
    if (itemData.buff) for (let s in itemData.buff) totaux[s] = (totaux[s]||0) + itemData.buff[s];
    if (itemData.blockRate) totaux['blocage'] = (totaux['blocage']||0) + itemData.blockRate;
    if (eq.stats) for (let s in eq.stats) totaux[s] = (totaux[s]||0) + eq.stats[s];
}
const labels = {force:'⚡ FOR',intelligence:'🔮 INT',vitesse:'💨 VIT',endurance:'❤️ END',perception:'👁 PER',maxHp:'❤️ HP',blocage:'🛡 BLOC'};
const pvSpan = `<span style="background:#0f172a;border:1px solid #1e3a5f;border-radius:6px;padding:2px 5px;color:#ef4444;font-weight:bold;font-size:0.75em;">❤️ ${state.hp}/${obtenirStatTotale('maxHp')} PV</span>`;
buffsBox.innerHTML = pvSpan + (Object.keys(totaux).length === 0
    ? `<span style="color:#4b5563;">Aucun équipement.</span>`
    : Object.entries(totaux).map(([k,v]) =>
        `<span style="background:#0f172a;border:1px solid #1e3a5f;border-radius:6px;padding:2px 5px;color:#f97316;font-weight:bold;font-size:0.75em;">
            ${labels[k]||k} +${v}
        </span>`).join(''));
        const buffsBoxInv = document.getElementById('buffsEquipContentInv');
if (buffsBoxInv) buffsBoxInv.innerHTML = buffsBox.innerHTML;
}

function showItemStatsPopup(itemId) {
    const item = _allItems().find(i=>i.id===itemId); if(!item||!item.buff) return;
    const STAT_LABELS={force:'FOR',intelligence:'INT',vitesse:'VIT',endurance:'END',perception:'PER',maxHp:'Max HP'};
    const buffKeys = Object.keys(item.buff);
    let rows='';
    for(let lvl=0;lvl<=10;lvl++){
        const mult=1+lvl*0.1;
        const stats=buffKeys.map(k=>`${STAT_LABELS[k]||k}: <b>${Math.round(item.buff[k]*mult)}</b>`).join(' · ');
        const blockStr=item.blockRate?` · Bloc: <b>${Math.round(item.blockRate*(1+lvl*0.05))}%</b>`:'';
        const isEquipped=(state.inventaire[itemId]?.[0]?.niveau||0)===lvl||(lvl===0&&!(state.inventaire[itemId]?.[0]?.niveau));
        rows+=`<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:6px;margin-bottom:3px;background:${lvl===0?'#0f172a':lvl<=3?'#0d1f0d':lvl<=6?'#1a1200':lvl<=8?'#1a0a00':'#1a0010'};">
            <span style="font-size:0.72em;font-weight:bold;color:${lvl===0?'#9ca3af':lvl<=3?'#10b981':lvl<=6?'#f59e0b':lvl<=8?'#f97316':'#ccff00'};min-width:28px;">${lvl===0?'Base':'+'+lvl}</span>
            <span style="font-size:0.7em;color:#d1d5db;">${stats}${blockStr}</span>
        </div>`;
    }
    const isArme = item.slots === 'arme' && item.vitesseBase;
    const sweetSpots = { dague:{min:92}, epee:{min:82}, hache:{min:70}, shuriken:{min:78}, sceptre:{min:80} };
    const ss = isArme ? (sweetSpots[item.armeType] || {min:82}) : null;
    const vitesseBarreHtml = isArme ? `
        <div style="margin:10px 0 14px;">
            <div style="font-size:0.68em;color:#6b7280;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">⚡ Vitesse d'attaque — ${item.vitesseBase}s</div>
            <div style="position:relative;height:22px;background:#111827;border-radius:6px;overflow:hidden;border:1px solid #1f2937;">
                <div style="position:absolute;left:0;top:0;height:100%;width:${ss.min}%;background:#1f2937;"></div>
                <div style="position:absolute;left:${ss.min}%;top:0;height:100%;width:${(100-ss.min)*0.66}%;background:#f59e0b44;"></div>
                <div style="position:absolute;left:${ss.min+(100-ss.min)*0.66}%;top:0;height:100%;width:${(100-ss.min)*0.34}%;background:#22d3ee44;"></div>
                <div style="position:absolute;left:${ss.min}%;top:0;width:2px;height:100%;background:#f59e0b;"></div>
                <div style="position:absolute;left:${ss.min+(100-ss.min)*0.66}%;top:0;width:2px;height:100%;background:#22d3ee;"></div>
                <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-around;font-size:0.6em;font-weight:bold;">
                    
                </div>
            </div>
             <div style="position:relative;height:14px;font-size:0.6em;color:#6b7280;margin-top:3px;">
                <span style="position:absolute;left:0;">0%</span>
                <span style="position:absolute;left:${ss.min}%;transform:translateX(-50%);color:#f59e0b;">${ss.min}%</span>
                <span style="position:absolute;left:${ss.min+(100-ss.min)*0.66}%;transform:translateX(-50%);color:#22d3ee;">${Math.round(ss.min+(100-ss.min)*0.66)}%</span>
                
            </div>
        </div>` : '';
    const overlay=document.createElement('div');
    overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;';
    overlay.innerHTML=`<div style="background:#080b16;border:2px solid var(--color-${(item.tier||'g').toLowerCase()});border-radius:14px;padding:16px;max-width:340px;width:100%;max-height:80vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
<div>${(item.svg||'').replace('width="34"','width="28"').replace('height="34"','height="28"')}</div>            <div><div style="font-weight:bold;font-size:0.95em;">${item.nom}</div>
            <div style="font-size:0.7em;color:#9ca3af;">${item.desc}</div></div>
        </div>
        ${vitesseBarreHtml}
        <div style="font-size:0.68em;color:#6b7280;margin-bottom:6px;text-transform:uppercase;letter-spacing:1px;">Statistiques par niveau</div>
        ${rows}
        <button onclick="this.closest('div[style*=fixed]').remove()" style="margin-top:10px;width:100%;padding:8px;background:#1f2937;border:none;border-radius:8px;color:#fff;font-weight:bold;cursor:pointer;">Fermer</button>
    </div>`;
    overlay.onclick=e=>{if(e.target===overlay)overlay.remove();};
    document.body.appendChild(overlay);
}

function acheterItem(id) {
    const item = boutiqueItems.find(i => i.id === id); if (!item) return;
    if (item.maxAchat && (state.historiqueAchats[item.id] || 0) >= item.maxAchat) return;
    // Limite potions : 5 par heure
    if (item.type === 'potion') {
        if (!state.potionAchats) state.potionAchats = {};
        const pa = state.potionAchats[id] || { count: 0, resetAt: 0 };
        if (Date.now() > pa.resetAt) { pa.count = 0; pa.resetAt = Date.now() + 3600000; }
        if (pa.count >= 5) { alert(`⏳ Stock épuisé — réappro dans ${Math.ceil((pa.resetAt - Date.now()) / 60000)} min.`); return; }
        pa.count++;
        state.potionAchats[id] = pa;
    }
    // Réduction réputation : -2% par point (max -20%)
    const prixFinal = item.prix;
    if (state.gold < prixFinal) { alert("Or insuffisant !"); return; }
    state.gold -= prixFinal;
    if (item.maxAchat) state.historiqueAchats[item.id] = (state.historiqueAchats[item.id] || 0) + 1;
    if (item.type === "stat_boost") { for (let s in item.effect) state[s] += item.effect[s]; if (item.uniqueInShop) state.purchasedUniqueItems.push(id); }
    else if (item.type === "buff") { appliquerBuff(item); }
    else if (item.type === "potion") { state.inventaire[id] = (state.inventaire[id] || 0) + 1; 
      } else {
        if (!state.inventaire[id]) state.inventaire[id] = [];
        state.inventaire[id].push({ id, durabilité: item.maxDurability || 10 });
        // Marquer comme acheté (masque le bouton) sans retirer du catalogue
        if (!item.maxAchat) {
            item.maxAchat = 1;
            state.historiqueAchats[id] = 1;
        }
    }
    alert(`🎒 ${item.nom} — ${prixFinal.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`);
    updateUI();
}

function consommerItem(id) {
    const item=_allItems().find(i=>i.id===id);
    if(!item||!state.inventaire[id]||state.inventaire[id]<=0) return;
    state.inventaire[id]--;
    if(item.effect&&item.effect.radarRestauration){state.radarCharges=Math.min(3,state.radarCharges+1);alert("📡 +1 charge radar !");}
    else if(item.effect){
        state.hp=Math.min(obtenirStatTotale('maxHp'),state.hp+(item.effect.hp||0));
        state.fatigue=Math.max(0,state.fatigue+(item.effect.fatigue||0));
    }
    updateUI();
}

function equiperItem(id, index) {
    const item = _allItems().find(i => i.id === id); if (!item) return;
    const slot = item.slots;
    if (state.equipped[slot]) {
        const a = state.equipped[slot];
        if (!state.inventaire[a.id]) state.inventaire[a.id] = [];
        state.inventaire[a.id].push({ id: a.id });
    }
    state.equipped[slot] = { id };
    state.inventaire[id].splice(index, 1);
    updateUI();
}

function desequiperItem(slot) {
    const eq = state.equipped[slot]; if (!eq) return;
    if (!state.inventaire[eq.id]) state.inventaire[eq.id] = [];
    state.inventaire[eq.id].push({ id: eq.id });
    state.equipped[slot] = null;
    updateUI();
}

function appliquerBuff(buff) {
    const exp=Date.now()+buff.duration;
    localStorage.setItem('activeBuff',JSON.stringify({stats:buff.effect,exp}));
}

const FAMILIERS_DB = [
    { id:"fam_g",   rang:"G",   nom:"Luciole Spectre",   emoji:"🪲", desc:"Un insecte lumineux. Faible mais fidèle.",         mp:20,  duree:15, interval:3.0, degats:3,  couleur:"#9ca3af" },
    { id:"fam_f",   rang:"F",   nom:"Loup des Brumes",   emoji:"🐺", desc:"Un loup fantôme à l'attaque rapide.",              mp:30,  duree:20, interval:2.5, degats:8,  couleur:"#ffffff" },
    { id:"fam_e",   rang:"E",   nom:"Serpent de Foudre", emoji:"🐍", desc:"Crache des éclairs à intervalles réguliers.",      mp:40,  duree:20, interval:2.0, degats:18, couleur:"#fbbf24" },
    { id:"fam_d",   rang:"D",   nom:"Golem de Pierre",   emoji:"🗿", desc:"Lent mais puissant. Frappe lourd.",                mp:50,  duree:25, interval:2.0, degats:35, couleur:"#78716c" },
    { id:"fam_c",   rang:"C",   nom:"Phénix Mineur",     emoji:"🔥", desc:"Brûle les ennemis à chaque attaque.",              mp:65,  duree:25, interval:1.8, degats:60, couleur:"#f97316" },
    { id:"fam_b",   rang:"B",   nom:"Drake des Abysses", emoji:"🐉", desc:"Un dragon juvénile aux crocs acérés.",             mp:80,  duree:30, interval:1.5, degats:100,couleur:"#818cf8" },
    { id:"fam_a",   rang:"A",   nom:"Ange Déchu",        emoji:"👼", desc:"Être céleste corrompu. Dégâts sacrés massifs.",    mp:100, duree:30, interval:1.2, degats:160,couleur:"#f59e0b" },
    { id:"fam_s",   rang:"S",   nom:"Titan d'Ombre",     emoji:"👁️", desc:"Entité de l'au-delà. Frappe sans relâche.",       mp:130, duree:35, interval:1.0, degats:250,couleur:"#a855f7" },
    { id:"fam_ss",  rang:"SS",  nom:"Léviathan",         emoji:"🌊", desc:"Créature abyssale. Dévaste tout sur son passage.", mp:160, duree:40, interval:0.8, degats:400,couleur:"#38bdf8" },
    { id:"fam_sss", rang:"SSS", nom:"Monarque Éternel",  emoji:"👑", desc:"L'invocation ultime. Destruction absolue.",       mp:200, duree:45, interval:0.5, degats:700,couleur:"#ccff00" },
];

const FAMILIERS_PRIX = { G:500, F:1500, E:4000, D:10000, C:25000, B:60000, A:150000, S:400000, SS:1000000, SSS:3000000 };

function renderFamiliers() {
    const container = document.getElementById('familiersContainer');
    if (!container) return;
    const RANKS = ["G","F","E","D","C","B","A","S","SS","SSS"];
    const rangColors = {G:"#9ca3af",F:"#ffffff",E:"#10b981",D:"#3b82f6",C:"#a855f7",B:"#f59e0b",A:"#ef4444",S:"#f97316",SS:"#ec4899",SSS:"#ccff00"};

    let html = '';
    FAMILIERS_DB.forEach(fam => {
        const prix = FAMILIERS_PRIX[fam.rang];
        const achete = (state.familiersDebloques||[]).includes(fam.id);
        const equipe = state.familierEquipe === fam.id;
        const rc = rangColors[fam.rang] || "#9ca3af";
        html += `<div style="border:1px solid ${equipe?fam.couleur:'#1e293b'};border-radius:12px;padding:12px;background:${equipe?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.02)'};margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="font-size:2em;">${fam.emoji}</div>
                <div style="flex:1;">
                    <div style="font-weight:bold;font-size:0.85em;color:#e2e8f0;">${fam.nom} <span style="color:${rc};font-size:0.75em;">[${fam.rang}]</span></div>
                    <div style="font-size:0.7em;color:#6b7280;margin:2px 0;">${fam.desc}</div>
                    <div style="font-size:0.68em;color:#9ca3af;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;">
                        <span>⚔️ ${fam.degats} dmg/frappe</span>
                        <span>⏱️ ${fam.interval}s/attaque</span>
                        <span>⏳ ${fam.duree}s</span>
                        <span style="color:#818cf8;">💧 ${fam.mp} MP</span>
                    </div>
                </div>
                <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end;">
                    ${equipe ? `<span style="color:${fam.couleur};font-size:0.7em;font-weight:bold;">✅ ÉQUIPÉ</span>` : ''}
                    ${achete
                        ? `<button onclick="equiperFamilier('${fam.id}')" style="font-size:0.7em;padding:5px 10px;border-radius:6px;background:${equipe?'#0f172a':'rgba(129,140,248,0.15)'};border:1px solid ${equipe?'#374151':'#818cf8'};color:${equipe?'#6b7280':'#818cf8'};cursor:pointer;">${equipe?'Déséquiper':'Équiper'}</button>`
                        : `<button onclick="acheterFamilier('${fam.id}')" style="font-size:0.7em;padding:5px 10px;border-radius:6px;background:#0f172a;border:1px solid #f59e0b;color:#f59e0b;cursor:pointer;"><img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> ${prix.toLocaleString()}</button>`
                    }
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html || `<p style="color:#6b7280;text-align:center;">Aucun familier disponible.</p>`;
}

function acheterFamilier(id) {
    const fam = FAMILIERS_DB.find(f => f.id === id); if (!fam) return;
    const prix = FAMILIERS_PRIX[fam.rang];
    if (state.gold < prix) { alert("Or insuffisant !"); return; }
    state.gold -= prix;
    if (!state.familiersDebloques) state.familiersDebloques = [];
    state.familiersDebloques.push(id);
    sauvegarder();
    renderFamiliers();
    updateUI();
}

function equiperFamilier(id) {
    state.familierEquipe = state.familierEquipe === id ? null : id;
    sauvegarder();
    renderFamiliers();
    actualiserBoutonFamilier();
    renderSlotsEquip();
}

function ouvrirSlotPotion(itemId, forceSlot = null) {
    const existing = document.getElementById('slotPotionOverlay');
    if (existing) existing.remove();

    // Si appelé depuis un slot vide (sans itemId), on choisit d'abord la potion
    if (!itemId) {
        const potions = Object.keys(state.inventaire).filter(id => {
            const it = _allItems().find(x => x.id === id);
            return it && (it.type === 'potion' || it.type === 'buff') && state.inventaire[id] > 0;
        });
        if (potions.length === 0) { alert("Aucune potion dans l'inventaire !"); return; }
        // Afficher liste de choix
        const overlay = document.createElement('div');
        overlay.id = 'slotPotionOverlay';
        overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
        const btns = potions.map(id => {
            const it = _allItems().find(x => x.id === id);
            return `<button onclick="ouvrirSlotPotion('${id}',${forceSlot})" style="width:100%;padding:9px;margin-bottom:6px;background:#0f172a;border:1px solid #a855f7;color:#e2e8f0;border-radius:8px;cursor:pointer;font-size:0.8em;text-align:left;">
                🧪 ${it?.nom||id} <span style="color:#10b981;">×${state.inventaire[id]}</span>
            </button>`;
        }).join('');
        overlay.innerHTML = `<div style="background:#0a0f1e;border:1px solid #a855f7;border-radius:14px;padding:20px;max-width:300px;width:100%;max-height:80vh;overflow-y:auto;">
            <div style="color:#a855f7;font-weight:bold;margin-bottom:12px;">🧪 Quelle potion équiper ?</div>
            ${btns}
            <button onclick="document.getElementById('slotPotionOverlay').remove()" style="width:100%;padding:8px;background:none;border:1px solid #374151;color:#6b7280;border-radius:8px;cursor:pointer;font-size:0.8em;">Annuler</button>
        </div>`;
        document.body.appendChild(overlay);
        return;
    }

    const item = _allItems().find(i => i.id === itemId);
    if (!item) return;
    const slots = state.slotsPotion || [null, null, null, null];
    const btns = slots.map((s, i) => {
        const nom = s ? (_allItems().find(x => x.id === s.id)?.nom || 'Vide') : 'Vide';
        const qte = s ? ` (×${typeof state.inventaire[s.id]==='number'?state.inventaire[s.id]:0})` : '';
        return `<button onclick="confirmerSlotPotion('${itemId}',${i})" style="width:100%;padding:9px;margin-bottom:6px;background:#0f172a;border:1px solid #a855f7;color:#e2e8f0;border-radius:8px;cursor:pointer;font-size:0.8em;text-align:left;">
            <span style="color:#a855f7;font-weight:bold;">Slot ${i+1}</span> — ${nom}${qte}
        </button>`;
    }).join('');
    const overlay = document.createElement('div');
    overlay.id = 'slotPotionOverlay';
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
    overlay.innerHTML = `<div style="background:#0a0f1e;border:1px solid #a855f7;border-radius:14px;padding:20px;max-width:300px;width:100%;">
        <div style="color:#a855f7;font-weight:bold;margin-bottom:12px;">🧪 Équiper ${item.nom} dans quel slot ?</div>
        ${btns}
        <button onclick="document.getElementById('slotPotionOverlay').remove()" style="width:100%;padding:8px;background:none;border:1px solid #374151;color:#6b7280;border-radius:8px;cursor:pointer;font-size:0.8em;">Annuler</button>
    </div>`;
    document.body.appendChild(overlay);
}

function confirmerSlotPotion(itemId, slotIndex) {
    if (!state.slotsPotion) state.slotsPotion = [null, null, null, null];
    const qte = typeof state.inventaire[itemId] === 'number' ? state.inventaire[itemId] : 1;
    state.slotsPotion[slotIndex] = { id: itemId, qte };
    sauvegarder();
    document.getElementById('slotPotionOverlay')?.remove();
    actualiserBoutonsPotions();
    renderInventaire();
    renderSlotsEquip();
}

function renderSlotsEquip() {
    const container = document.getElementById('slotsEquipDisplay');
    if (!container) return;
    const slots = state.slotsPotion || [null, null, null, null];
    let html = '';
    slots.forEach((s, i) => {
        const item = s ? _allItems().find(x => x.id === s.id) : null;
        const qte = item && typeof state.inventaire[s.id] === 'number' ? state.inventaire[s.id] : 0;
        html += `<div onclick="ouvrirSlotPotion(null,${i})" style="cursor:pointer;border:1px solid ${item?'#a855f7':'#1e293b'};border-radius:8px;padding:6px;text-align:center;background:${item?'rgba(168,85,247,0.07)':'rgba(255,255,255,0.02)'};min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;">
            ${item ? `<div style="font-size:0.6em;">${item.svg||'🧪'}</div><div style="font-size:0.58em;color:#e2e8f0;font-weight:bold;">${item.nom}</div><div style="font-size:0.6em;color:#10b981;">×${qte}</div>` : `<div style="font-size:1.2em;">🧪</div><div style="font-size:0.58em;color:#374151;">Vide</div>`}
        </div>`;
    });
    // Slot familier
    const fam = typeof FAMILIERS_DB !== 'undefined' ? FAMILIERS_DB.find(f => f.id === state.familierEquipe) : null;
    html += `<div onclick="switchBourseTab('familiers')" style="cursor:pointer;border:1px solid ${fam?fam.couleur:'#1e293b'};border-radius:8px;padding:6px;text-align:center;background:${fam?'rgba(168,85,247,0.07)':'rgba(255,255,255,0.02)'};min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;">
        ${fam ? `<div style="font-size:1.4em;">${fam.emoji}</div><div style="font-size:0.58em;color:${fam.couleur};font-weight:bold;">${fam.nom}</div>` : `<div style="font-size:1.2em;">👾</div><div style="font-size:0.58em;color:#374151;">Vide</div>`}
    </div>`;
    container.innerHTML = html;
}