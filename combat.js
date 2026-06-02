// ╔══════════════════════════════════════════════════════╗
// ║  MODULE COMBAT — Carte, Portails, Combat, Zones      ║
// ╚══════════════════════════════════════════════════════╝

let combatActuel = null;
let pendingLoot  = null;

// ── TIMERS TEMPS RÉEL ──
let _attackCooldownTimer = null;
let _ennemyAttackTimer  = null;
let _cooldownStart      = 0;
let _cooldownDuration   = 0;
let _cooldownRAF        = null;
let _enPenalite         = false;
let _comboCount = 0; // combo zone 80-90%
let _competenceEnCharge = false;
let _competenceChargeRAF = null;
let _competenceChargeStart = 0;
let _competenceDuree = 2200; // ms pour remplir la barre
let _chargeRAF        = null;  // animation barre de charge ennemi
let _chargeTimeout    = null;  // déclenchement attaque après charge
let _esquiveDisponible = false;
let _penaliteVitesse  = 0;     // nb de tours restants de malus vitesse

function getEnemyAttackInterval(rang) {
    const ranges = {
        G:[3000,4000], F:[2500,3500], E:[2000,3000], D:[1500,2500],
        C:[1200,2000], B:[900,1500],  A:[700,1200],  S:[500,900],
        SS:[400,700],  SSS:[300,600]
    };
    const [min,max] = ranges[rang] || [3000,4000];
    return min + Math.random()*(max-min);
}

function getPlayerAttackInterval() {
    const armeEquipee = state.equipped?.arme;
    const armeItem = armeEquipee ? [...boutiqueItems, ...(typeof CRAFT_ITEMS!=='undefined'?CRAFT_ITEMS:[])].find(i=>i.id===armeEquipee.id) : null;
    const vitesseBase = armeItem?.vitesseBase || 2.0;
    const vit = obtenirStatTotale('vitesse');
    const reduction = Math.min(0.70, vit / 1000);
    let ms = vitesseBase * 1000 * (1 - reduction);
    ms = Math.max(vitesseBase * 1000 * 0.30, ms);
    return _penaliteVitesse > 0 ? ms * 2 : ms;
}

// ── ZONES DE LA FORÊT ──
const MAP_ZONES = [
    { id:"ville",      nom:"Ville Fortifiée",       couleur:"rgba(100,120,180,0.12)", rangs:["G","G","F","F","E"],           x:500,  y:500,  r:400 },
    { id:"foret",      nom:"Forêt Abandonnée",      couleur:"rgba(5,60,10,0.10)",     rangs:["F","E","E","D","C"],           x:1200, y:800,  r:500 },
    { id:"marais",     nom:"Marais Brumeux",         couleur:"rgba(60,120,40,0.13)",   rangs:["E","D","D","C","C","B"],       x:2800, y:600,  r:450 },
    { id:"ruines",     nom:"Ruines Anciennes",       couleur:"rgba(80,60,120,0.14)",   rangs:["D","C","C","B","B","A"],       x:700,  y:2000, r:480 },
    { id:"abysses",    nom:"Abysses Corrompus",      couleur:"rgba(139,0,0,0.16)",     rangs:["C","B","A","A","S","S"],       x:2400, y:2000, r:420 },
    { id:"sanctuaire", nom:"Sanctuaire du Néant",    couleur:"rgba(200,255,0,0.07)",   rangs:["A","S","SS","SS","SSS"],       x:2000, y:3200, r:380 },
    { id:"gouffre",    nom:"Gouffre Abyssal",        couleur:"rgba(50,0,80,0.18)",     rangs:["S","SS","SS","SSS"],           x:3400, y:3000, r:350 },
    { id:"plaine",     nom:"Plaine des Éclairs",     couleur:"rgba(255,200,0,0.06)",   rangs:["G","F","E","D"],               x:1800, y:3400, r:550 },
    
];

// ── BIOMES JOUABLES ──
const BIOMES = [
    {
        id:"tutoriel", nom:"Tutoriel", emoji:"📚",
        desc:"Un espace sûr pour apprendre les mécaniques de combat. Le monstre ne peut pas mourir.",
        couleur:"#38bdf8", rangReqIndex:0,
        taux:[100,0,0,0,0,0,0,0,0,0],
        bgColor:"#000d1a"
    },
    {
        id:"foret_primaire", nom:"Forêt Primaire", emoji:"🌲",
        desc:"Une forêt ancienne imprégnée de mana brut. Les portails de bas rang y pullulent.",
        couleur:"#10b981", rangReqIndex:0,
        taux:[55,25,12,5,2,0.8,0.2,0,0,0],
        bgColor:"#020a03"
    },
    {
        id:"ville_maudite", nom:"Ville Maudite", emoji:"🏚️",
        desc:"Une cité engloutie par une malédiction ancienne. Les portails intermédiaires y abondent.",
        couleur:"#a855f7", rangReqIndex:2,
        taux:[5,15,30,28,14,6,2,0,0,0],
        bgColor:"#0a0314"
    },
    {
        id:"gouffre_volcanique", nom:"Gouffre Volcanique", emoji:"🌋",
        desc:"Des failles de lave ouvrent des brèches dimensionnelles de haut rang.",
        couleur:"#ef4444", rangReqIndex:4,
        taux:[0,0,5,15,28,30,15,6,1,0],
        bgColor:"#120200"
    },
    {
        id:"necropole_abyssale", nom:"Nécropole Abyssale", emoji:"💀",
        desc:"Là où les Monarques morts laissent leurs portails ouverts pour l'éternité.",
        couleur:"#ccff00", rangReqIndex:6,
        taux:[0,0,0,3,10,22,30,25,10,0],
        bgColor:"#07000f"
    },
];

// ── BOSS DE GUILDE ──
const BOSS_GUILDE = {
    id:"boss_guilde", nom:"Donjon du Boss de Guilde", emoji:"💀",
    desc:"Un donjon maudit à 15 étages. 2 à 5 ennemis par étage. Seuls les plus forts survivent.",
    couleur:"#ef4444", rangReqIndex:0,
    nbEtages:15, instabMult:2.0
};

let biomeActif = null;



// ── PORTAILS VIVANTS — 12 à 16 en permanence, durée de vie aléatoire ──
const PORTAIL_MIN = 30, PORTAIL_MAX = 35;
const PORTAIL_DUREE_MIN = 30 * 1000;          // 30 secondes
const PORTAIL_DUREE_MAX = 3 * 60 * 1000; // 3 min

function tickPortailsVivants() {
    if (typeof state === 'undefined') return;
    const now = Date.now();
    // Supprimer expirés (hors portail du roi)
    const avant = state.portails.length;
    state.portails = state.portails.filter(p => p.id === "portail_du_roi" || !p.expireAt || now < p.expireAt);
    const expires = avant - state.portails.filter(p => p.id !== "portail_du_roi").length;
    // Compléter jusqu'à PORTAIL_MIN~MAX
    const normaux = state.portails.filter(p => p.id !== "portail_du_roi").length;
    const cible = PORTAIL_MIN + Math.floor(Math.random() * (PORTAIL_MAX - PORTAIL_MIN + 1));
    if (normaux < cible) {
        const nouveaux = _creerPortails(cible - normaux);
        state.portails.push(...nouveaux);
        renderPortailsCarte();
    } else if (expires > 0) {
        renderPortailsCarte();
    }
    localStorage.setItem('soloLevelingUltra_v14', JSON.stringify(state));
}
setInterval(tickPortailsVivants, 10000);

// ── CARTE FORÊT VUE DU DESSUS ──
function genererDecorsForet() {
    const map = document.getElementById('mapContent'); if(!map) return;

    // ── FOND TEXTURÉ ──
    for(let i=0;i<500;i++){
        const t=document.createElement('div');
        const sz=20+Math.random()*50;
        const g=['#020d03','#031005','#041407','#031106','#020e04'];
        t.style.cssText='position:absolute;left:'+Math.random()*4000+'px;top:'+Math.random()*4000+'px;width:'+sz+'px;height:'+sz+'px;border-radius:'+Math.random()*14+'px;background:'+g[Math.floor(Math.random()*g.length)]+';opacity:'+(0.4+Math.random()*0.6)+';pointer-events:none;';
        map.appendChild(t);
    }

    // ── ZONES COLORÉES avec double halo ──
    MAP_ZONES.forEach(zone => {
        const baseColor = zone.couleur;
        const halo=document.createElement('div');
        halo.style.cssText='position:absolute;left:'+(zone.x-zone.r*1.4)+'px;top:'+(zone.y-zone.r*1.4)+'px;width:'+(zone.r*2.8)+'px;height:'+(zone.r*2.8)+'px;background:'+baseColor+';border-radius:50%;z-index:1;filter:blur(60px);pointer-events:none;opacity:0.4;';
        map.appendChild(halo);
        const zDiv=document.createElement('div');
        zDiv.style.cssText='position:absolute;left:'+(zone.x-zone.r)+'px;top:'+(zone.y-zone.r)+'px;width:'+(zone.r*2)+'px;height:'+(zone.r*2)+'px;background:'+baseColor+';border-radius:50%;z-index:1;filter:blur(25px);pointer-events:none;';
        map.appendChild(zDiv);
        const border=document.createElement('div');
        border.style.cssText='position:absolute;left:'+(zone.x-zone.r)+'px;top:'+(zone.y-zone.r)+'px;width:'+(zone.r*2)+'px;height:'+(zone.r*2)+'px;border-radius:50%;z-index:2;border:1px solid rgba(255,255,255,0.08);pointer-events:none;';
        map.appendChild(border);
        const labelBg=document.createElement('div');
        labelBg.style.cssText='position:absolute;left:'+(zone.x-90)+'px;top:'+(zone.y-16)+'px;width:180px;text-align:center;z-index:10;pointer-events:none;';
        labelBg.innerHTML='<span style="font-size:0.62em;color:rgba(255,255,255,0.55);font-weight:800;text-transform:uppercase;letter-spacing:3px;text-shadow:0 0 12px rgba(255,255,255,0.4),0 0 4px rgba(0,0,0,0.9);">'+zone.nom+'</span>';
        map.appendChild(labelBg);
    });

    // ── ROUTES PRINCIPALES ──
    const routes=[
        {x1:500,y1:500,x2:1200,y2:800},{x1:1200,y1:800,x2:2800,y2:600},
        {x1:500,y1:500,x2:700,y2:2000},{x1:700,y1:2000,x2:2400,y2:2000},
        {x1:2400,y1:2000,x2:2000,y2:3200},{x1:2000,y1:3200,x2:3400,y2:3000},
        {x1:1200,y1:800,x2:700,y2:2000},{x1:2800,y1:600,x2:2400,y2:2000},
        {x1:2000,y1:3200,x2:1800,y2:3400},{x1:700,y1:2000,x2:1800,y2:3400},
    ];
    const svgNS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(svgNS,'svg');
    svg.setAttribute('width','4000');svg.setAttribute('height','4000');
    svg.style.cssText='position:absolute;left:0;top:0;z-index:2;pointer-events:none;';
    routes.forEach(function(r){
        const shadow=document.createElementNS(svgNS,'line');
        shadow.setAttribute('x1',r.x1);shadow.setAttribute('y1',r.y1+3);
        shadow.setAttribute('x2',r.x2);shadow.setAttribute('y2',r.y2+3);
        shadow.setAttribute('stroke','rgba(0,0,0,0.5)');shadow.setAttribute('stroke-width','10');
        svg.appendChild(shadow);
        const line=document.createElementNS(svgNS,'line');
        line.setAttribute('x1',r.x1);line.setAttribute('y1',r.y1);
        line.setAttribute('x2',r.x2);line.setAttribute('y2',r.y2);
        line.setAttribute('stroke','rgba(55,35,12,0.5)');line.setAttribute('stroke-width','8');
        line.setAttribute('stroke-dasharray','20,8');
        svg.appendChild(line);
        const line2=document.createElementNS(svgNS,'line');
        line2.setAttribute('x1',r.x1);line2.setAttribute('y1',r.y1);
        line2.setAttribute('x2',r.x2);line2.setAttribute('y2',r.y2);
        line2.setAttribute('stroke','rgba(90,60,20,0.25)');line2.setAttribute('stroke-width','14');
        svg.appendChild(line2);
    });
    map.appendChild(svg);

    // ── RIVIÈRE ──
    const svgR=document.createElementNS(svgNS,'svg');
    svgR.setAttribute('width','4000');svgR.setAttribute('height','4000');
    svgR.style.cssText='position:absolute;left:0;top:0;z-index:2;pointer-events:none;';
    const riverPath=document.createElementNS(svgNS,'path');
    riverPath.setAttribute('d','M 300 200 C 600 350, 900 250, 1100 500 C 1300 750, 1500 600, 1700 900 C 1900 1200, 2200 1100, 2500 1400 C 2700 1600, 2800 1800, 2600 2100');
    riverPath.setAttribute('stroke','rgba(5,40,120,0.55)');riverPath.setAttribute('stroke-width','18');
    riverPath.setAttribute('fill','none');riverPath.setAttribute('stroke-linecap','round');
    svgR.appendChild(riverPath);
    const riverGlow=document.createElementNS(svgNS,'path');
    riverGlow.setAttribute('d','M 300 200 C 600 350, 900 250, 1100 500 C 1300 750, 1500 600, 1700 900 C 1900 1200, 2200 1100, 2500 1400 C 2700 1600, 2800 1800, 2600 2100');
    riverGlow.setAttribute('stroke','rgba(10,80,200,0.2)');riverGlow.setAttribute('stroke-width','30');
    riverGlow.setAttribute('fill','none');
    svgR.appendChild(riverGlow);
    map.appendChild(svgR);

    // ── MURAILLE DE LA VILLE ──
    var villeX=500,villeY=500,villeR=220;
    for(var a=0;a<360;a+=30){
        var rad=a*Math.PI/180;
        var wx=villeX+Math.cos(rad)*villeR, wy=villeY+Math.sin(rad)*villeR;
        var isTower=(a%90===0);
        var wsize=isTower?10:6;
        var w=document.createElement('div');
        w.style.cssText='position:absolute;left:'+(wx-wsize)+'px;top:'+(wy-wsize)+'px;width:'+(isTower?20:12)+'px;height:'+(isTower?20:12)+'px;background:'+(isTower?'rgba(130,140,180,0.7)':'rgba(100,110,150,0.5)')+';border-radius:'+(isTower?'2px':'1px')+';border:1px solid rgba(160,170,220,0.4);z-index:4;pointer-events:none;';
        map.appendChild(w);
    }
    // Bâtiments ville
    var batiments=[[440,420,40,50,'rgba(110,115,160,0.5)'],[500,450,55,35,'rgba(120,125,170,0.45)'],[470,510,35,60,'rgba(100,108,150,0.5)'],[540,490,30,45,'rgba(115,120,165,0.4)'],[415,480,28,38,'rgba(105,110,155,0.45)'],[490,420,20,30,'rgba(130,135,175,0.35)']];
    batiments.forEach(function(b){
        var el=document.createElement('div');
        el.style.cssText='position:absolute;left:'+b[0]+'px;top:'+b[1]+'px;width:'+b[2]+'px;height:'+b[3]+'px;background:'+b[4]+';border:1px solid rgba(160,165,210,0.35);border-radius:2px;z-index:5;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,0.4);';
        map.appendChild(el);
    });

    // ── MARÉCAGES ──
    for(let i=0;i<14;i++){
        const mx=2450+Math.random()*550, my=300+Math.random()*550;
        const sw=50+Math.random()*90, sh=sw*(0.25+Math.random()*0.35);
        const p=document.createElement('div');
        p.style.cssText='position:absolute;left:'+mx+'px;top:'+my+'px;width:'+sw+'px;height:'+sh+'px;background:rgba(35,75,25,0.65);border-radius:50%;z-index:3;box-shadow:0 0 15px rgba(50,110,15,0.35),inset 0 0 10px rgba(0,0,0,0.4);pointer-events:none;';
        map.appendChild(p);
        const bubble=document.createElement('div');
        const bs=4+Math.random()*6;
        bubble.style.cssText='position:absolute;left:'+(mx+sw*0.3)+'px;top:'+(my+sh*0.2)+'px;width:'+bs+'px;height:'+bs+'px;background:rgba(80,160,40,0.4);border-radius:50%;z-index:4;pointer-events:none;';
        map.appendChild(bubble);
    }
    const brumeMarais=document.createElement('div');
    brumeMarais.style.cssText='position:absolute;left:2300px;top:250px;width:700px;height:600px;background:radial-gradient(ellipse,rgba(40,100,20,0.18) 0%,transparent 70%);border-radius:50%;z-index:4;filter:blur(25px);pointer-events:none;animation:mapPulse 4s ease-in-out infinite alternate;';
    map.appendChild(brumeMarais);

    // ── RUINES / NÉCROPOLE ──
    var ruinesPos=[[600,1900],[650,1950],[700,1900],[720,1970],[580,1980],[660,2020],[630,1870],[700,2030]];
    ruinesPos.forEach(function(pos){
        var rx=pos[0],ry=pos[1];
        var isPillar=Math.random()>0.5;
        var r=document.createElement('div');
        var rs=isPillar?(6+Math.random()*8):(12+Math.random()*20);
        r.style.cssText='position:absolute;left:'+rx+'px;top:'+ry+'px;width:'+rs+'px;height:'+(isPillar?rs*3:rs*0.7)+'px;background:rgba(80,65,110,0.65);border-radius:'+(isPillar?'2px':'50%')+';transform:rotate('+(Math.random()*15-7)+'deg);z-index:4;border:1px solid rgba(120,100,160,0.3);pointer-events:none;box-shadow:0 0 6px rgba(100,50,150,0.2);';
        map.appendChild(r);
    });
    for(let i=0;i<8;i++){
        const tx2=560+Math.random()*220, ty2=1850+Math.random()*220;
        const tomb=document.createElement('div');
        tomb.style.cssText='position:absolute;left:'+tx2+'px;top:'+ty2+'px;width:8px;height:12px;background:rgba(70,55,100,0.7);border-radius:50% 50% 0 0;z-index:4;pointer-events:none;';
        map.appendChild(tomb);
    }
    const auraRuines=document.createElement('div');
    auraRuines.style.cssText='position:absolute;left:420px;top:1700px;width:560px;height:560px;background:radial-gradient(circle,rgba(80,0,120,0.12) 0%,transparent 70%);border-radius:50%;z-index:2;filter:blur(20px);pointer-events:none;animation:mapPulse 5s ease-in-out infinite alternate;';
    map.appendChild(auraRuines);

    // ── ABYSSES ──
    for(let i=0;i<10;i++){
        const ax=2200+Math.random()*400, ay=1800+Math.random()*400;
        const as2=20+Math.random()*50;
        const crack=document.createElement('div');
        crack.style.cssText='position:absolute;left:'+ax+'px;top:'+ay+'px;width:'+as2+'px;height:'+(as2*0.25)+'px;background:rgba(180,20,0,0.5);border-radius:2px;transform:rotate('+(Math.random()*60-30)+'deg);z-index:3;box-shadow:0 0 8px rgba(255,50,0,0.4);pointer-events:none;';
        map.appendChild(crack);
    }
    const brumeAbysse=document.createElement('div');
    brumeAbysse.style.cssText='position:absolute;left:2050px;top:1650px;width:700px;height:700px;background:radial-gradient(circle,rgba(120,0,0,0.2) 0%,transparent 70%);border-radius:50%;z-index:4;filter:blur(30px);pointer-events:none;animation:mapPulse 3.5s ease-in-out infinite alternate;';
    map.appendChild(brumeAbysse);

    // ── GOUFFRE ABYSSAL ──
    const gouffre=document.createElement('div');
    gouffre.style.cssText='position:absolute;left:3150px;top:2750px;width:500px;height:500px;background:radial-gradient(circle,rgba(40,0,70,0.95) 0%,rgba(25,0,45,0.7) 40%,transparent 75%);border-radius:50%;z-index:3;pointer-events:none;filter:blur(8px);';
    map.appendChild(gouffre);
    const spirale=document.createElement('div');
    spirale.style.cssText='position:absolute;left:3300px;top:2900px;width:200px;height:200px;background:radial-gradient(circle,rgba(80,0,120,0.6) 0%,transparent 60%);border-radius:50%;z-index:4;pointer-events:none;animation:mapSpin 8s linear infinite;';
    map.appendChild(spirale);

    // ── SANCTUAIRE — piliers lumineux ──
    for(let i=0;i<6;i++){
        const angle=i*(Math.PI*2/6);
        const sx=2000+Math.cos(angle)*150, sy=3200+Math.sin(angle)*150;
        const pilier=document.createElement('div');
        pilier.style.cssText='position:absolute;left:'+(sx-5)+'px;top:'+(sy-30)+'px;width:10px;height:60px;background:linear-gradient(to top,rgba(180,255,50,0.4),rgba(220,255,100,0.1));border-radius:5px;z-index:5;pointer-events:none;box-shadow:0 0 12px rgba(200,255,50,0.5);';
        map.appendChild(pilier);
    }
    const auraSanctuaire=document.createElement('div');
    auraSanctuaire.style.cssText='position:absolute;left:1700px;top:2900px;width:600px;height:600px;background:radial-gradient(circle,rgba(150,255,0,0.1) 0%,transparent 70%);border-radius:50%;z-index:2;filter:blur(20px);pointer-events:none;animation:mapPulse 4s ease-in-out infinite alternate;';
    map.appendChild(auraSanctuaire);

    // ── PLAINE DES ÉCLAIRS ──
    const plaine=document.createElement('div');
    plaine.style.cssText='position:absolute;left:1100px;top:2900px;width:1400px;height:800px;background:rgba(180,200,60,0.04);border-radius:40%;z-index:1;pointer-events:none;filter:blur(20px);';
    map.appendChild(plaine);
    for(let i=0;i<25;i++){
        const hx=1200+Math.random()*1200, hy=3000+Math.random()*600;
        const herbe=document.createElement('div');
        herbe.style.cssText='position:absolute;left:'+hx+'px;top:'+hy+'px;width:3px;height:'+(10+Math.random()*20)+'px;background:rgba(150,180,40,0.5);border-radius:2px;transform:rotate('+(Math.random()*20-10)+'deg);z-index:3;pointer-events:none;';
        map.appendChild(herbe);
    }

    // ── ARBRES variés ──
    const treePositions=[];
    for(let i=0;i<250;i++){
        const tx=Math.floor(Math.random()*3800)+50, ty=Math.floor(Math.random()*3800)+50;
        if(treePositions.some(function(p){return Math.abs(p[0]-tx)<22&&Math.abs(p[1]-ty)<22;})) continue;
        treePositions.push([tx,ty]);
        const treeType=Math.random();
        const isCorrupt=(tx>2000&&tx<2900&&ty>1500&&ty<2500&&Math.random()>0.5);
        const isConifer=treeType>0.65;
        const trunk=document.createElement('div');
        trunk.style.cssText='position:absolute;left:'+(tx-3)+'px;top:'+(ty-2)+'px;width:6px;height:12px;background:'+(isCorrupt?'#2a1010':'#3d2010')+';border-radius:2px;z-index:4;pointer-events:none;';
        map.appendChild(trunk);
        const canopy=document.createElement('div');
        const cSize=isConifer?(14+Math.random()*10):(20+Math.random()*16);
        var cColor;
        if(isCorrupt) cColor='rgba('+(50+Math.floor(Math.random()*30))+','+(Math.floor(Math.random()*20))+','+(Math.floor(Math.random()*20))+',0.9)';
        else if(isConifer) cColor='rgba('+(Math.floor(3+Math.random()*8))+','+(Math.floor(55+Math.random()*40))+','+(Math.floor(10+Math.random()*15))+',0.95)';
        else cColor='rgba('+(Math.floor(4+Math.random()*10))+','+(Math.floor(65+Math.random()*40))+','+(Math.floor(12+Math.random()*20))+',0.9)';
        canopy.style.cssText='position:absolute;left:'+(tx-cSize/2)+'px;top:'+(ty-cSize/2)+'px;width:'+cSize+'px;height:'+(isConifer?cSize*1.4:cSize)+'px;background:'+cColor+';border-radius:'+(isConifer?'50% 50% 45% 45%':'50%')+';z-index:5;box-shadow:inset -3px -3px 6px rgba(0,0,0,0.5);pointer-events:none;';
        map.appendChild(canopy);
        if(!isCorrupt){
            const hi=document.createElement('div');
            hi.style.cssText='position:absolute;left:'+(tx-cSize/2+3)+'px;top:'+(ty-cSize/2+2)+'px;width:'+(cSize*0.4)+'px;height:'+(cSize*0.3)+'px;background:rgba(40,180,60,0.18);border-radius:50%;z-index:6;pointer-events:none;';
            map.appendChild(hi);
        }
    }

    // ── ROCHERS ──
    for(let i=0;i<60;i++){
        const rx=Math.floor(Math.random()*3800)+50, ry=Math.floor(Math.random()*3800)+50;
        const rock=document.createElement('div');
        const rs=7+Math.random()*16;
        const isLarge=Math.random()>0.7;
        rock.style.cssText='position:absolute;left:'+rx+'px;top:'+ry+'px;width:'+(rs*(isLarge?1.8:1))+'px;height:'+(rs*0.7)+'px;background:rgba(75,75,88,0.75);border-radius:50%;z-index:4;box-shadow:inset -2px -2px 4px rgba(0,0,0,0.5);pointer-events:none;';
        map.appendChild(rock);
    }

    // ── BUISSONS ──
    for(let i=0;i<80;i++){
        const bx=Math.floor(Math.random()*3800)+50, by=Math.floor(Math.random()*3800)+50;
        const bush=document.createElement('div');
        const bs=8+Math.random()*16;
        const isSwamp=(bx>2200&&bx<3400&&by>300&&by<900);
        bush.style.cssText='position:absolute;left:'+bx+'px;top:'+by+'px;width:'+bs+'px;height:'+(bs*0.65)+'px;background:'+(isSwamp?'rgba(30,80,15,0.65)':'rgba(12,85,22,0.6)')+';border-radius:40%;z-index:3;pointer-events:none;';
        map.appendChild(bush);
    }

    // ── CRISTAUX DE MANA ──
    var crystalColors=['rgba(120,40,220,0.8)','rgba(30,100,240,0.75)','rgba(0,200,180,0.7)','rgba(180,255,0,0.6)'];
    for(let i=0;i<20;i++){
        const cx=Math.floor(Math.random()*3600)+100, cy=Math.floor(Math.random()*3600)+100;
        const crystal=document.createElement('div');
        const cs=8+Math.random()*12;
        const cc=crystalColors[Math.floor(Math.random()*crystalColors.length)];
        crystal.style.cssText='position:absolute;left:'+cx+'px;top:'+cy+'px;width:'+cs+'px;height:'+(cs*1.8)+'px;background:'+cc+';clip-path:polygon(50% 0%,100% 40%,80% 100%,20% 100%,0% 40%);z-index:6;box-shadow:0 0 10px '+cc+';pointer-events:none;';
        map.appendChild(crystal);
    }

    // ── CAMPS DE FEU ──
    [[1100,900],[1400,1300],[900,1500],[2000,800],[2200,2400]].forEach(function(fc){
        var fx=fc[0],fy=fc[1];
        const camp=document.createElement('div');
        camp.style.cssText='position:absolute;left:'+(fx-15)+'px;top:'+(fy-15)+'px;width:30px;height:30px;background:rgba(200,80,10,0.25);border-radius:50%;z-index:6;box-shadow:0 0 20px rgba(255,120,0,0.5),0 0 8px rgba(255,60,0,0.6);pointer-events:none;animation:mapPulse 1.5s ease-in-out infinite alternate;';
        map.appendChild(camp);
        const fire=document.createElement('div');
        fire.style.cssText='position:absolute;left:'+(fx-5)+'px;top:'+(fy-7)+'px;width:10px;height:14px;background:linear-gradient(to top,rgba(255,80,0,0.9),rgba(255,200,0,0.6),transparent);border-radius:50% 50% 30% 30%;z-index:7;pointer-events:none;';
        map.appendChild(fire);
    });

    // ── MARES ──
    for(let i=0;i<8;i++){
        const wx=100+Math.floor(Math.random()*3600), wy=100+Math.floor(Math.random()*3600);
        const pw=35+Math.random()*70, ph=pw*(0.35+Math.random()*0.35);
        const pond=document.createElement('div');
        pond.style.cssText='position:absolute;left:'+wx+'px;top:'+wy+'px;width:'+pw+'px;height:'+ph+'px;background:rgba(5,35,90,0.65);border-radius:50%;z-index:3;box-shadow:0 0 12px rgba(0,80,200,0.25),inset 0 0 8px rgba(0,0,0,0.5);pointer-events:none;';
        map.appendChild(pond);
        const reflet=document.createElement('div');
        reflet.style.cssText='position:absolute;left:'+(wx+pw*0.15)+'px;top:'+(wy+ph*0.1)+'px;width:'+(pw*0.4)+'px;height:'+(ph*0.3)+'px;background:rgba(100,150,255,0.1);border-radius:50%;z-index:4;pointer-events:none;';
        map.appendChild(reflet);
    }

    genererEvenementsCarteFixe(map);
}



// ── ÉVÉNEMENTS ──
const EVENTS_POOL = [
    { id:"marchand", emoji:"🏪", nom:"Marchand",       couleur:"#eab308" },
    { id:"coffre",   emoji:"📦", nom:"Coffre",          couleur:"#a855f7" },
    { id:"piege",    emoji:"⚠️", nom:"Piège",           couleur:"#ef4444" },
    { id:"sanctum",  emoji:"✨", nom:"Sanctuaire Mana", couleur:"#818cf8" },
    { id:"forgeron", emoji:"⚒️", nom:"Forgeron",        couleur:"#f97316" },
];

function genererEvenementsCarteFixe(map) {
    const evs = state.evenementsActifs || [];
    evs.forEach(ev => {
        const pool = EVENTS_POOL.find(e=>e.id===ev.type); if(!pool) return;
        const el = document.createElement('div');
        el.id = `event_${ev.id}`;
        el.style.cssText = `position:absolute;left:${ev.x}px;top:${ev.y}px;width:44px;height:44px;z-index:25;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;animation:portalFloat 2s ease-in-out infinite alternate;`;
        el.innerHTML = `<div style="font-size:1.5em;">${pool.emoji}</div><div style="font-size:0.45em;color:${pool.couleur};font-weight:bold;text-align:center;">${pool.nom}</div>`;
        el.onclick = (e)=>{ e.stopPropagation(); declencherEvenement(ev.type,ev.id); };
        map.appendChild(el);
    });
}

function genererNouveauxEvenements() {
    const count = 2+Math.floor(Math.random()*3);
    const evs=[];
    for(let i=0;i<count;i++){
        const type=EVENTS_POOL[Math.floor(Math.random()*EVENTS_POOL.length)].id;
        evs.push({id:Math.random().toString(36).substring(2,7),type,x:Math.floor(Math.random()*2400)+100,y:Math.floor(Math.random()*2400)+100});
    }
    state.evenementsActifs=evs;
}

function declencherEvenement(type,evId) {
    switch(type){
        case "marchand":
            afficherPopupEvenement("🏪 Marchand Ambulant","Un marchand vous propose ses services.",[
                {label:"Fiole de Soin II — 80<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>",action:()=>{if(state.gold>=80){state.gold-=80;state.inventaire['fiole_pv_e']=(state.inventaire['fiole_pv_e']||0)+1;afficherNotifEvenement("🏪 Achat","Fiole achetée !","#eab308");updateUI();}else alert("Or insuffisant !");}},
                {label:"Fiole Fatigue II — 150<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>",action:()=>{if(state.gold>=150){state.gold-=150;state.inventaire['fiole_fat_d']=(state.inventaire['fiole_fat_d']||0)+1;afficherNotifEvenement("🏪 Achat","Fiole achetée !","#eab308");updateUI();}else alert("Or insuffisant !");}},
                {label:"Ignorer",action:()=>{}}
            ]); break;
        case "coffre":
            const g=100+Math.floor(Math.random()*400); const x=20+Math.floor(Math.random()*60);
            state.gold+=g; state.xp+=x;
            supprimerEvenement(evId); updateUI();
            afficherNotifEvenement("📦 Coffre Abandonné",`+${g} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> et +${x} XP !`,"#a855f7"); break;
        case "piege":
            const d=10+Math.floor(Math.random()*25); state.hp=Math.max(1,state.hp-d);
            supprimerEvenement(evId); updateUI();
            afficherNotifEvenement("⚠️ Piège Magique !",`-${d} PV !`,"#ef4444"); break;
        case "sanctum":
            const mg=30+Math.floor(obtenirStatTotale('intelligence')*0.5);
            regenMana(mg); state.xp+=30;
            supprimerEvenement(evId); updateUI();
            afficherNotifEvenement("✨ Sanctuaire de Mana",`+${mg} MP, +30 XP.`,"#818cf8"); break;
        case "forgeron":
            afficherPopupEvenement("⚒️ Forgeron Errant","Réparez vos équipements.",[
                {label:"Réparer arme — 200<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>",action:()=>{if(state.equipped.arme&&state.gold>=200){state.gold-=200;const it=boutiqueItems.find(i=>i.id===state.equipped.arme.id);if(it)state.equipped.arme.durabilité=it.maxDurability;afficherNotifEvenement("⚒️","Arme réparée !","#f97316");updateUI();}else alert("Pas d'arme ou or insuffisant.");}},
                {label:"Réparer armure — 200<img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>",action:()=>{if(state.equipped.armure&&state.gold>=200){state.gold-=200;const it=boutiqueItems.find(i=>i.id===state.equipped.armure.id);if(it)state.equipped.armure.durabilité=it.maxDurability;afficherNotifEvenement("⚒️","Armure réparée !","#f97316");updateUI();}else alert("Pas d'armure ou or insuffisant.");}},
                {label:"Ignorer",action:()=>{}}
            ]); break;
    }
}

function supprimerEvenement(evId) {
    if(!state.evenementsActifs) return;
    state.evenementsActifs=state.evenementsActifs.filter(e=>e.id!==evId);
    const el=document.getElementById(`event_${evId}`); if(el) el.remove();
}

function afficherNotifEvenement(titre,msg,couleur) {
    const notif=document.createElement('div');
    notif.style.cssText=`position:fixed;top:80px;left:50%;transform:translateX(-50%) translateY(-20px);background:#0a0f1e;border:2px solid ${couleur};border-radius:12px;padding:12px 20px;z-index:5000;text-align:center;box-shadow:0 0 30px ${couleur}44;opacity:0;transition:all 0.4s ease;min-width:240px;max-width:300px;`;
    notif.innerHTML=`<div style="font-weight:bold;color:${couleur};margin-bottom:4px;">${titre}</div><div style="font-size:0.82em;color:#d1d5db;">${msg}</div>`;
    document.body.appendChild(notif);
    setTimeout(()=>{notif.style.opacity="1";notif.style.transform="translateX(-50%) translateY(0)";},50);
    setTimeout(()=>{notif.style.opacity="0";notif.style.transform="translateX(-50%) translateY(-20px)";},3000);
    setTimeout(()=>notif.remove(),3500);
}

function afficherPopupEvenement(titre,desc,choix) {
    const old=document.getElementById('eventPopup'); if(old) old.remove();
    const popup=document.createElement('div');
    popup.id='eventPopup';
    popup.style.cssText=`position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#0a0f1e;border:2px solid #a855f7;border-radius:16px;padding:24px 20px;z-index:4000;min-width:280px;max-width:340px;text-align:center;box-shadow:0 0 40px rgba(168,85,247,0.3);`;
    const btns=choix.map(c=>`<button onclick="(${c.action.toString()})();const p=document.getElementById('eventPopup');if(p)p.remove();" class="btn btn-block" style="margin-top:8px;font-size:0.8em;padding:10px;">${c.label}</button>`).join('');
    popup.innerHTML=`<div style="font-size:1.1em;font-weight:bold;color:#a855f7;margin-bottom:8px;">${titre}</div><div style="font-size:0.82em;color:#9ca3af;margin-bottom:12px;">${desc}</div>${btns}`;
    document.body.appendChild(popup);
}

// ── PORTAILS ──
function renderPortailsCarte() {
    const map=document.getElementById('mapContent'); if(!map) return;
    document.querySelectorAll('.portal').forEach(el=>el.remove());
    state.portails.forEach(p=>{
        const pDiv=document.createElement('div');
        pDiv.className=`portal tier-${p.rang}`;
        pDiv.style.left=p.x+"px"; pDiv.style.top=p.y+"px";
        const scale=0.8+(p.mana/p.manaMax)*0.5;
        pDiv.style.transform=`scale(${scale})`;
        pDiv.innerHTML=`<div class="portal-inner">${p.rang}</div><div class="portal-mana-label" style="color:currentColor;">${Math.round(p.mana/1000)}k</div>`;
        pDiv.onclick=e=>{e.stopPropagation();ouvrirDetailsPortail(p);};
        map.appendChild(pDiv);
    });
    // Mini-événements carte
    document.querySelectorAll('.mini-event-marker').forEach(el=>el.remove());
    if(typeof miniEvents !== 'undefined') {
        miniEvents.filter(ev=>!ev.collecte).forEach(ev=>{
            const el=document.createElement('div');
            el.className='mini-event-marker';
            el.style.cssText=`position:absolute;left:${ev.x}px;top:${ev.y}px;transform:translate(-50%,-50%);cursor:pointer;z-index:12;display:flex;flex-direction:column;align-items:center;gap:2px;`;
            el.innerHTML=`
                <div style="font-size:1.4em;animation:pulse 2s ease-in-out infinite;filter:drop-shadow(0 0 6px ${ev.couleur});">${ev.emoji}</div>
                <div style="font-size:0.55em;background:${ev.couleur}22;border:1px solid ${ev.couleur};color:${ev.couleur};padding:1px 5px;border-radius:4px;white-space:nowrap;font-weight:bold;">${ev.label}</div>`;
            el.onclick=e=>{e.stopPropagation();collecterMiniEvent(ev.id);};
            map.appendChild(el);
        });
    }
    if(state.evenementsActifs){
        document.querySelectorAll('[id^="event_"]').forEach(el=>el.remove());
        genererEvenementsCarteFixe(document.getElementById('mapContent'));
    }
}

function _creerPortails(count) {
    const MANA_BASE = {"G":120,"F":280,"E":600,"D":1400,"C":3200,"B":7500,"A":18000,"S":45000,"SS":110000,"SSS":300000};

    // ── TAUX DE SPAWN ADAPTATIFS ──
    // Tables précises par rang du joueur [G,F,E,D,C,B,A,S,SS,SSS]
    const SPAWN_TABLES = {
        0: [15,  20,  25,  18,  12,   6,   2,   1,  0.8, 0.2], // G
        1: [10,  18,  26,  20,  14,   7,   3,   1,  0.7, 0.3], // F
        2: [ 6,  13,  24,  22,  17,   9,   5,  1.5, 1.2, 1.3], // E
        3: [ 4,   9,  18,  24,  20,  12,   7,   3,  1.8, 1.2], // D
        4: [ 2,   5,  12,  20,  25,  18,  10,   5,  2,   1  ], // C
        5: [ 1,   3,   7,  14,  22,  24,  16,   8,  3,   2  ], // B
        6: [ 1,   2,   4,   12,  15,  22,  25,  11,  5,   3  ], // A
        7: [ 0.5, 1,   2,   5,  10,  16,  22,  25,  12,  6.5], // S
        8: [ 0.2, 0.5, 1,   3,   6,  10,  16,  25,  25,  13.3],// SS
        9: [ 0.1, 0.2, 0.5, 1,   3,   6,  10,  18,  26,  34.2],// SSS
    };
    const ri = Math.min(9, state.rankIndex || 0);
    const biome = BIOMES.find(b=>b.id===biomeActif);
    const taux = biome ? biome.taux : SPAWN_TABLES[ri];
    const somme = taux.reduce((a,b)=>a+b,0);
    const tauxNorm = taux.map(v => v/somme*100);
    const RANGS = ["G","F","E","D","C","B","A","S","SS","SSS"];

    // Tirage pondéré selon taux
    function tirerRang() {
        let r = Math.random()*100, cumul = 0;
        for (let i=0; i<RANGS.length; i++) {
            cumul += taux[i];
            if (r < cumul) return RANGS[i];
        }
        return RANGS[RANGS.length-1];
    }

    const liste=[];
    for(let i=0;i<count;i++){
        const rang = tirerRang();
        // Zone cohérente avec le rang tiré
        const zonesCompatibles = MAP_ZONES.filter(z => z.rangs.includes(rang));
        const zone = zonesCompatibles.length > 0
            ? zonesCompatibles[Math.floor(Math.random()*zonesCompatibles.length)]
            : MAP_ZONES[Math.floor(Math.random()*MAP_ZONES.length)];

        const nbEnnemis = 2 + Math.floor(Math.random()*4);
        const manaParEnnemi = MANA_BASE[rang] || 120;
        const mana = Math.floor(manaParEnnemi * nbEnnemis * (0.8 + Math.random()*0.4));
        const manaMax = Math.floor(manaParEnnemi * 5 * 1.2);

        const instab = Math.random();
        const instabLabel = instab<0.3?"Stable":instab<0.6?"Fluctuant":instab<0.85?"Instable":"CRITIQUE";
        const angle = Math.random()*Math.PI*2, dist = Math.random()*zone.r*0.9;
        const x = Math.max(60, Math.min(3900, zone.x+Math.cos(angle)*dist));
        const y = Math.max(60, Math.min(3900, zone.y+Math.sin(angle)*dist));
        const duree = PORTAIL_DUREE_MIN + Math.random() * (PORTAIL_DUREE_MAX - PORTAIL_DUREE_MIN);
        liste.push({id:Math.random().toString(36).substring(2,9),rang,mana,manaMax,nbEnnemis,instab,instabLabel,zone:zone.id,x:Math.floor(x),y:Math.floor(y),expireAt:Date.now()+Math.floor(duree)});
    }
    return liste;
}

function genererPortailsInitiaux() {
    const cible = PORTAIL_MIN + Math.floor(Math.random() * (PORTAIL_MAX - PORTAIL_MIN + 1));
    state.portails = _creerPortails(cible);
    genererNouveauxEvenements();
}

function ouvrirDetailsPortail(p) {
    const zoneName=MAP_ZONES.find(z=>z.id===p.zone)?.nom||"Forêt";
    document.getElementById('pDetailsRang').innerText=`RANG ${p.rang}`;
    document.getElementById('pDetailsRang').className=`stat-value tier-${p.rang}`;
    document.getElementById('pDetailsMana').innerText=`${p.mana.toLocaleString()} MP (${p.nbEnnemis||'?'} entités détectées)`;
    document.getElementById('pDetailsInstab').innerText=`${p.instabLabel} — ${zoneName}`;
    document.getElementById('pDetailsDanger').innerText=["S","SS","SSS"].includes(p.rang)?"⚠️ MORTEL":"Normal";
    const loot=LOOT_TABLES[p.rang]||LOOT_TABLES["G"];
    document.getElementById('pDetailsReward').innerText=`${loot.goldMin.toLocaleString()} – ${loot.goldMax.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/>`;
    // PER : chance de détecter l'effet du portail avant d'entrer
    const chanceDetect = typeof obtenirChanceDetectionPortail==='function' ? obtenirChanceDetectionPortail() : 0;
    const detailsBox = document.getElementById('portalDetailsBox');
    const previewDiv = document.getElementById('pDetailsPreview') || (() => {
        const d = document.createElement('div'); d.id='pDetailsPreview'; detailsBox.appendChild(d); return d;
    })();
    if (p.instab > 0.3 && typeof MALEDICTIONS_DB!=='undefined' && typeof BENEDICTIONS_DB!=='undefined') {
        if (Math.random() < chanceDetect) {
            const isBened = Math.random() < 0.35;
            const pool = isBened ? BENEDICTIONS_DB : MALEDICTIONS_DB;
            const effet = pool[Math.floor(Math.random()*pool.length)];
            const c = isBened ? '#10b981' : '#ef4444';
            previewDiv.innerHTML = `<div style="font-size:0.75em;padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.03);border-left:3px solid ${c};margin-top:8px;">
                <span style="color:${c};font-weight:bold;">👁️ Perception détecte :</span> ${effet.emoji} ${effet.nom} probable
            </div>`;
        } else {
            previewDiv.innerHTML = '';
        }
    } else {
        previewDiv.innerHTML = '';
    }
    document.getElementById('portalDetailsBox').style.display="block";
    document.getElementById('btnEnterDungeon').onclick=()=>initialiserDonjonInstance(p);
}

function initMapCentering() {
    const v=document.getElementById('mapViewport'),c=document.getElementById('mapContent'); if(!v||!c) return;
    c.style.top=`-${(2800-v.clientHeight)/2}px`; c.style.left=`-${(2800-v.clientWidth)/2}px`;
}

function setupMapDrag() {
    const v=document.getElementById('mapViewport'),c=document.getElementById('mapContent'); if(!v||!c) return;
    let drag=false,sx,sy,sl,st;
    let mapScale=1, minScale=0.3, maxScale=3;

    // Applique le zoom en gardant le contenu centré dans la viewport
    function applyZoom(newScale, originX, originY) {
        const prevScale = mapScale;
        mapScale = Math.min(maxScale, Math.max(minScale, newScale));
        const ratio = mapScale / prevScale;
        // Ajuste la position pour zoomer vers le point d'origine
        const curLeft = parseInt(c.style.left||0);
        const curTop  = parseInt(c.style.top||0);
        c.style.left = `${originX - (originX - curLeft) * ratio}px`;
        c.style.top  = `${originY - (originY - curTop)  * ratio}px`;
        c.style.transform = `scale(${mapScale})`;
        c.style.transformOrigin = '0 0';
    }

    // Drag souris
    v.addEventListener('mousedown',e=>{drag=true;sx=e.clientX;sy=e.clientY;sl=parseInt(c.style.left||0);st=parseInt(c.style.top||0);});
    window.addEventListener('mousemove',e=>{if(!drag) return;c.style.left=`${sl+(e.clientX-sx)}px`;c.style.top=`${st+(e.clientY-sy)}px`;});
    window.addEventListener('mouseup',()=>{drag=false;});

    // Zoom molette (PC)
    v.addEventListener('wheel',e=>{
        e.preventDefault();
        const rect = v.getBoundingClientRect();
        const originX = e.clientX - rect.left;
        const originY = e.clientY - rect.top;
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        applyZoom(mapScale * delta, originX, originY);
    },{passive:false});

    // Touch drag + pinch zoom (mobile)
    let lastDist = null;
    let lastMidX = 0, lastMidY = 0;

    v.addEventListener('touchstart',e=>{
        if(e.touches.length===1){
            drag=true;
            sx=e.touches[0].clientX; sy=e.touches[0].clientY;
            sl=parseInt(c.style.left||0); st=parseInt(c.style.top||0);
        } else if(e.touches.length===2){
            drag=false;
            const dx=e.touches[0].clientX-e.touches[1].clientX;
            const dy=e.touches[0].clientY-e.touches[1].clientY;
            lastDist=Math.hypot(dx,dy);
            lastMidX=(e.touches[0].clientX+e.touches[1].clientX)/2;
            lastMidY=(e.touches[0].clientY+e.touches[1].clientY)/2;
        }
    },{passive:true});

    v.addEventListener('touchmove',e=>{
        e.preventDefault();
        if(e.touches.length===1&&drag){
            c.style.left=`${sl+(e.touches[0].clientX-sx)}px`;
            c.style.top=`${st+(e.touches[0].clientY-sy)}px`;
        } else if(e.touches.length===2&&lastDist!==null){
            const dx=e.touches[0].clientX-e.touches[1].clientX;
            const dy=e.touches[0].clientY-e.touches[1].clientY;
            const newDist=Math.hypot(dx,dy);
            const midX=(e.touches[0].clientX+e.touches[1].clientX)/2;
            const midY=(e.touches[0].clientY+e.touches[1].clientY)/2;
            const rect=v.getBoundingClientRect();
            applyZoom(mapScale*(newDist/lastDist), midX-rect.left, midY-rect.top);
            lastDist=newDist; lastMidX=midX; lastMidY=midY;
        }
    },{passive:false});

    window.addEventListener('touchend',e=>{
        if(e.touches.length<2) lastDist=null;
        if(e.touches.length===0) drag=false;
    });
}
setupMapDrag();

// ── COMBAT ÉTAGES ──
// Génère les ennemis d'un étage donné
function genererEtage(rang, etage, nbEtages, instabMult) {
    if (biomeActif === 'tutoriel') {
        return [{
            nom: "Mannequin d'Entraînement",
            hp: 999999999, maxHp: 999999999,
            type: "physique", elementType: "physique",
            color: "#38bdf8", sprite: "golem",
            degats: 0, xpVal: 0,
            abilities: [], isBoss: false, isMiniBoss: false,
            statusEffects:{poison:0,stun:0,rage:0}, poisonDmg:0,
            isTutoriel: true
        }];
    }
    const pool = ENEMY_DATABASE[rang] || ENEMY_DATABASE["G"];
    const count = 2 + Math.floor(Math.random()*2); // 2-3 ennemis par étage
    const vagues = [];
    for (let i = 0; i < count; i++) {
        const base = pool[Math.floor(Math.random()*pool.length)];
        const isBoss = (i === count-1) && (etage === nbEtages); // Boss uniquement au dernier étage
        const isMiniBoss = (i === count-1) && (etage < nbEtages); // Mini-boss aux étages intermédiaires
        const hpMult = isBoss ? 2.5 : isMiniBoss ? 1.5 : 1;
        const atqMult = isBoss ? 1.8 : isMiniBoss ? 1.3 : 1;
        const scaleMult = 1 + (etage-1)*0.2; // +20% par étage
        vagues.push({
            nom: isBoss ? `👑 [BOSS] ${base.nom}` : isMiniBoss ? `⚡ [MINI-BOSS] ${base.nom}` : base.nom,
            hp: Math.floor(base.hp * scaleMult * hpMult * instabMult),
            maxHp: Math.floor(base.maxHp * scaleMult * hpMult * instabMult),
            type: base.type, elementType: (FAIBLESSES_DB[base.sprite]?.type || "physique"),
            color: base.color, sprite: base.sprite,
            degats: Math.floor(base.degats * scaleMult * atqMult * instabMult),
            xpVal: Math.floor(base.xpVal * scaleMult * (isBoss?2:isMiniBoss?1.5:1)),
            abilities: [...base.abilities], isBoss, isMiniBoss,
            statusEffects:{poison:0,stun:0,rage:0}, poisonDmg:0
        });
    }
    return vagues;
}

function initialiserDonjonInstance(portal) {
    if(state.fatigue>=100){alert("Fatigue maximale ! Reposez-vous."); return;}
    const instabMult=portal.instab<0.3?1.0:portal.instab<0.6?1.1:portal.instab<0.85?1.25:1.5;
    // Nombre d'étages selon le rang
    const etagesParRang = {G:1,F:1,E:2,D:2,C:3,B:3,A:4,S:4,SS:5,SSS:5};
    const nbEtages = etagesParRang[portal.rang] || 1;
    // Générer tous les étages
    const tousEtages = [];
    for (let e = 1; e <= nbEtages; e++) {
        tousEtages.push(genererEtage(portal.rang, e, nbEtages, instabMult));
    }
    // Aplatir en une liste d'ennemis avec marqueur d'étage
    const vagues = [];
    tousEtages.forEach((etageVagues, eIdx) => {
        if (eIdx > 0) {
            // Marqueur de transition entre étages (ennemi fictif de séparation)
            vagues.push({ _etageMarker: true, etage: eIdx+1, nbEtages });
        }
        etageVagues.forEach(v => vagues.push(v));
    });

    state.mana = obtenirManaMax();
    combatActuel = {
        portalId:portal.id, rang:portal.rang, ennemis:vagues, indexActuel:0,
        tourVerrouille:false, esquiveActive:false, playerPoison:0, manaShield:0, ap:0,
        nbEtages, etageActuel:1, hpSauvegardeEntreEtages: state.hp,
        compteurCoupsGuerrier:0  // passif Guerrier : 1 coup sur 3 = +50% dégâts
    };
    document.getElementById('combatOverlay').style.display="block";
    document.getElementById('combatDungeonTitle').innerText=`[ DONJON RANG ${portal.rang} — ÉTAGE 1/${nbEtages} ]`;
    actualiserBoutonCompetence();
    adapterBoutonsPourClasse();
    actualiserCombatPlayerHp(); actualiserBarreMana(); renderCombatInventory();
    bloquerBoutonsCombat(true);
    demarrerTimerCombat(()=>{ chargerVagueEnnemi(); });
}

function actualiserBoutonCompetence() {
    const slots = state.competencesEquipees || [null, null, null];
    [0,1,2].forEach(i => {
        const btn = document.getElementById(`btnComp${i+1}`);
        if (!btn) return;
        const id = slots[i];
        if (id && COMPETENCES_DB[id]) {
            const c = COMPETENCES_DB[id];
            const apReady = combatActuel && (combatActuel.ap||0) >= (c.apCost||100);
            btn.innerHTML = `${c.emoji} ${c.nom}<br><span style="font-size:0.72em;opacity:0.8;">${c.apCost} AP</span>`;
            btn.style.opacity = apReady ? '1' : '0.4';
            btn.style.pointerEvents = apReady ? 'auto' : 'none';
        } else {
            btn.innerHTML = `🔮 Slot ${i+1}<br><span style="font-size:0.72em;opacity:0.8;">Vide</span>`;
            btn.style.opacity = '0.4';
            btn.style.pointerEvents = 'none';
        }
    });
    actualiserBoutonsPotions();
}

function adapterBoutonsPourClasse() {
    const classe = state.classe || 'guerrier';
    const btnComp2 = document.getElementById('btnComp2');
    const btnComp3 = document.getElementById('btnComp3');
    const btnFamilier = document.getElementById('btnFamilier');
    const btnPotion2 = document.getElementById('btnSlotPotion2');

    // Slots compétences
    if (btnComp2) btnComp2.style.display = classe === 'mage' ? 'flex' : 'none';
    if (btnComp3) btnComp3.style.display = 'none'; // jamais affiché
    // Familier uniquement pour le mage
    if (btnFamilier) btnFamilier.style.display = classe === 'mage' ? 'flex' : 'none';
}

function chargerVagueEnnemi() {
    if (!combatActuel) return;
    // Gérer les marqueurs de transition d'étage
    while (combatActuel.indexActuel < combatActuel.ennemis.length &&
           combatActuel.ennemis[combatActuel.indexActuel]._etageMarker) {
        const marker = combatActuel.ennemis[combatActuel.indexActuel];
        combatActuel.etageActuel = marker.etage;
        // Flash d'étage
        afficherTransitionEtage(marker.etage, marker.nbEtages);
        // Regen HP partielle entre étages (30%)
        const heal = Math.floor(obtenirStatTotale('maxHp') * 0.3);
        state.hp = Math.min(obtenirStatTotale('maxHp'), state.hp + heal);
        logCombat(`<span class="log-heal">🌟 ÉTAGE ${marker.etage}/${marker.nbEtages} — +${heal} PV récupérés.</span>`);
        document.getElementById('combatDungeonTitle').innerText = `[ DONJON RANG ${combatActuel.rang} — ÉTAGE ${marker.etage}/${marker.nbEtages} ]`;
        combatActuel.indexActuel++;
    }
    if (combatActuel.indexActuel >= combatActuel.ennemis.length) {
        setTimeout(finaliserDonjonSucces, 500); return;
    }
    const curr = combatActuel.ennemis[combatActuel.indexActuel];
    // Compter ennemis réels (sans marqueurs)
    const ennemisReels = combatActuel.ennemis.filter(e => !e._etageMarker);
    const idxReel = ennemisReels.indexOf(curr) + 1;
    document.getElementById('enemyName').innerText = curr.nom;
   const elType = curr.elementType || "physique";
    const elColor = ELEMENT_COLORS[elType] || "#9ca3af";
    const elEmoji = ELEMENT_EMOJIS[elType] || "⚔️";
    const faiblesse = TYPE_FAIBLESSES[elType] || "?";
    const fEmoji = ELEMENT_EMOJIS[faiblesse] || "?";
    document.getElementById('enemyTypeBadge').innerHTML = `<span style="color:${elColor};font-weight:bold;">${elEmoji} ${elType.toUpperCase()}</span> <span style="color:#6b7280;">— faible : <span style="color:${ELEMENT_COLORS[faiblesse]||'#fff'}">${fEmoji} ${faiblesse}</span></span>`;
    combatActuel.elementType = elType;
    document.getElementById('combatWaveCounter').innerText = `${idxReel}/${ennemisReels.length}`;
    const wrapper = document.getElementById('enemySvgWrapper');
    wrapper.className = curr.isBoss ? "boss-sprite-anim" : "enemy-sprite-anim";
    wrapper.style.color = curr.color;
    const spriteSvg = ENEMY_SPRITES[curr.sprite] || ENEMY_SPRITES.gobelin;
    const sz = curr.isBoss ? 100 : curr.isMiniBoss ? 88 : 75;
    wrapper.innerHTML = spriteSvg.replace('width="70"',`width="${sz}"`).replace('height="70"',`height="${sz}"`);
    if (curr.isBoss) {
        logCombat(`<span class="log-boss">👑 BOSS FINAL : ${curr.nom} ! Tout ou rien !</span>`);
        // Screen shake au boss
        const scene = document.getElementById('combatScene');
        scene.classList.add('shake');
        setTimeout(() => scene.classList.remove('shake'), 500);
    } else if (curr.isMiniBoss) {
        logCombat(`<span class="log-crit">⚡ MINI-BOSS : ${curr.nom} !</span>`);
    }
    regenMana(Math.floor(obtenirManaMax()*0.3));
    actualiserBarreMana();
    setTurnPhase(true); actualiserBarreEnnemi();
    combatActuel.ap = combatActuel.ap || 0;
    actualiserBarreAP();
    demarrerBarreRechargement(getPlayerAttackInterval());
    demarrerTimerEnnemi();
    combatActuel.ap = combatActuel.ap || 0;
    actualiserBarreAP();
    demarrerBarreRechargement(getPlayerAttackInterval());
    demarrerTimerEnnemi();
}

function afficherTransitionEtage(etage, total) {
    const overlay = document.getElementById('combatScene');
    const el = document.createElement('div');
    el.style.cssText = `position:absolute;inset:0;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:100;animation:etageFlash 1.2s ease forwards;`;
    el.innerHTML = `<div style="text-align:center;">
        <div style="font-size:0.7em;color:#f59e0b;font-weight:bold;letter-spacing:4px;text-transform:uppercase;">Transition</div>
        <div style="font-size:2.2em;font-weight:bold;color:white;margin:6px 0;">ÉTAGE ${etage}/${total}</div>
        <div style="font-size:0.8em;color:#10b981;">+30% PV récupérés</div>
    </div>`;
    overlay.appendChild(el);
    setTimeout(() => el.remove(), 1200);
}

function actualiserBarreEnnemi() {
    if (!combatActuel?.ennemis?.[combatActuel.indexActuel]?.hp) return;
    const curr=combatActuel.ennemis[combatActuel.indexActuel];
    const pct = Math.max(0,(curr.hp/curr.maxHp)*100);
    document.getElementById('enemyHpText').innerText=`${curr.hp.toLocaleString()}/${curr.maxHp.toLocaleString()} HP`;
    const bar = document.getElementById('enemyHpBar');
    const topBar = document.getElementById('enemyHpBarTop');
    const w = `${pct}%`;
    if(bar){ bar.style.width=w; }
    if(topBar){ topBar.style.width=w; }
    // Pulse danger <20%
    const danger = pct <= 20;
    if(bar){ bar.classList.toggle('hp-danger', danger); bar.style.color='#ef4444'; }
    if(topBar){ topBar.classList.toggle('hp-danger', danger); topBar.style.color='#ef4444';
        topBar.style.background = danger ? 'linear-gradient(90deg,#7f1d1d,#ef4444)' : 'linear-gradient(90deg,#dc2626,#f87171)';
    }
    const fx=document.getElementById('enemyStatusEffects'); fx.innerHTML="";
    if(curr.statusEffects.poison>0) fx.innerHTML+=`<span class="status-badge status-poison">☠️ ×${curr.statusEffects.poison}</span>`;
    if(curr.statusEffects.stun>0)   fx.innerHTML+=`<span class="status-badge status-stun">⚡ Étourdi</span>`;
    if(curr.statusEffects.rage>0)   fx.innerHTML+=`<span class="status-badge status-rage">🔥 Rage</span>`;
}

function actualiserCombatPlayerHp() {
    const max=obtenirStatTotale('maxHp');
    const pct = Math.max(0,(state.hp/max)*100);
    document.getElementById('combatPlayerHpText').innerText=`${state.hp}/${max} PV`;
    const bar = document.getElementById('combatPlayerHpBar');
    if(bar){
        bar.style.width=`${pct}%`;
        const danger = pct <= 20;
        bar.classList.toggle('hp-danger', danger);
        bar.style.color = danger ? '#ef4444' : '#60a5fa';
        bar.style.background = danger
            ? 'linear-gradient(90deg,#7f1d1d,#ef4444)'
            : 'linear-gradient(90deg,#1d4ed8,#60a5fa)';
    }
    const shieldRow=document.getElementById('shieldBarRow');
    const blockRate=obtenirTauxBlocage();
    if(blockRate>0){shieldRow.style.display="flex";document.getElementById('shieldText').innerText=`Blocage ${blockRate}%`;}
    else shieldRow.style.display="none";
    const msr=document.getElementById('manaShieldRow');
    if(msr){
        if(combatActuel&&combatActuel.manaShield>0){msr.style.display="flex";document.getElementById('manaShieldText').innerText=`🔵 Bouclier Mana: ${combatActuel.manaShield}`;}
        else msr.style.display="none";
    }
}

function setTurnPhase(isPlayer) {
    // Dans le nouveau système temps réel on garde juste l'indicateur
    const ind = document.getElementById('combatTurnIndicator');
    if(ind) { ind.innerText = "⚔️ Combat en cours"; ind.className = "combat-turn-badge player-turn"; }
}

// ── AP ──
function modifierAP(delta) {
    if(!combatActuel) return;
    combatActuel.ap = Math.max(0, (combatActuel.ap||0) + delta);
    actualiserBarreAP();
    actualiserBoutonCompetence();
}

function actualiserBarreAP() {
    if(!combatActuel) return;
    const comp = COMPETENCES_DB[state.competenceEquipee];
    const cap = comp ? (comp.apCost||100) : 100;
    const pct = Math.min(100, ((combatActuel.ap||0)/cap)*100);
    const bar = document.getElementById('apBar');
    const txt = document.getElementById('apText');
    if(bar) bar.style.width = pct+'%';
    if(txt) txt.innerText = `${combatActuel.ap||0} MP`;
}

// ── BARRE DE RECHARGEMENT (RAF) ──
function demarrerBarreRechargement(duration) {
    _cooldownStart    = performance.now();
    _cooldownDuration = duration;
    _enPenalite       = false;
    const bar = document.getElementById('attackCooldownBar');
    const btn = document.getElementById('btnAttaquer');
    if(bar) { bar.style.background='linear-gradient(90deg,#1d4ed8,#60a5fa)'; }
    if(btn) { btn.disabled=false; btn.style.opacity='1'; }

    function tick() {
        if(!combatActuel) return;
        const elapsed = performance.now() - _cooldownStart;
        const pct = Math.min(100, (elapsed/_cooldownDuration)*100);
        if(bar) bar.style.width = pct+'%';
        if(pct < 100) { _cooldownRAF = requestAnimationFrame(tick); }
        else { if(bar) bar.style.width='100%'; _cooldownRAF = null; }
    }
    if(_cooldownRAF) cancelAnimationFrame(_cooldownRAF);
    _cooldownRAF = requestAnimationFrame(tick);
}

function showAPFloat(val, barEl) {
    if(!barEl) return;
    const wrapper = document.getElementById('attackBarWrapper');
    if(!wrapper) return;
    const el = document.createElement('div');
    const isPos = val > 0;
    el.style.cssText = `position:absolute;top:-22px;left:50%;transform:translateX(-50%);font-size:0.78em;font-weight:bold;color:${isPos?'#f59e0b':'#ef4444'};pointer-events:none;animation:floatUp 1s ease forwards;white-space:nowrap;z-index:50;`;
    el.innerText = isPos ? `+${val} AP` : `${val} MP`;
    wrapper.style.position = 'relative';
    wrapper.appendChild(el);
    setTimeout(()=>el.remove(), 1000);
}

function getSweetSpot() {
    const armeEquipee = state.equipped?.arme;
    const armeItem = armeEquipee ? [...boutiqueItems, ...(typeof CRAFT_ITEMS!=='undefined'?CRAFT_ITEMS:[])].find(i=>i.id===armeEquipee.id) : null;
    const type = armeItem?.armeType || 'epee';
    const spots = { dague:{min:92}, epee:{min:82}, hache:{min:70}, shuriken:{min:78}, sceptre:{min:80} };
    return spots[type] || {min:82};
}

function tenterAttaque() {
    if(combatActuel?.enCooldownMort) return;
    if(!combatActuel) return;
    const elapsed = performance.now() - _cooldownStart;
    const pct = Math.min(100, (elapsed/_cooldownDuration)*100);
    if(_enPenalite) return;
    if(_cooldownRAF){ cancelAnimationFrame(_cooldownRAF); _cooldownRAF=null; }
    const bar = document.getElementById('attackCooldownBar');
    const intGain = Math.floor(3 + Math.sqrt(obtenirStatTotale('intelligence')) * 0.8);
    const { min } = getSweetSpot();
    let apGain = 0;
    if(pct >= 100) {
        _comboCount = 0;
        apGain = intGain;
        executerAttaqueJoueur();
    } else if(pct >= (min + (100-min)*0.66)) {
        _comboCount = 0;
        apGain = Math.floor(intGain * 3);
        flashEcranNeon('blue');
        executerAttaqueJoueur(true);
    } else if(pct >= min) {
        _comboCount = Math.min(_comboCount + 1, 5);
        apGain = Math.floor(intGain * 2);
        const mult = 1 + (_comboCount - 1) * 0.1;
        afficherComboUI(_comboCount);
        flashEcranNeon('orange', _comboCount);
        executerAttaqueJoueur(false, mult);
    } else {
        _comboCount = 0;
        apGain = -(2 + Math.floor(Math.random()*4));
        flashEcranRouge(true);
        declencherPenalite(apGain);
        return;
    }
    showAPFloat(apGain, bar);
    modifierAP(apGain);
}

function declencherPenalite(apGain) {
    _enPenalite = true;
    if(_cooldownRAF) { cancelAnimationFrame(_cooldownRAF); _cooldownRAF=null; }
    const bar     = document.getElementById('attackCooldownBar');
    const wrapper = document.getElementById('attackBarWrapper');
    const btn     = document.getElementById('btnAttaquer');
    if(bar) { bar.style.width='100%'; bar.style.background='linear-gradient(90deg,#7f1d1d,#ef4444)'; }
    if(btn) { btn.disabled=true; btn.style.opacity='0.4'; }

    // Tremblement
    if(wrapper) {
        wrapper.style.animation='none';
        wrapper.style.transition='none';
        let s=0; const shake=setInterval(()=>{
            wrapper.style.transform=s%2===0?'translateX(5px)':'translateX(-5px)';
            s++; if(s>7){clearInterval(shake);wrapper.style.transform='translateX(0)';}
        },60);
    }

    // Notification "Trop fatigué!"
    if(wrapper) {
        const el = document.createElement('div');
        el.style.cssText = `position:fixed;font-size:0.85em;font-weight:bold;color:#ef4444;pointer-events:none;animation:floatUp 1.2s ease forwards;white-space:nowrap;z-index:9999;`;
        const r = wrapper.getBoundingClientRect();
        el.style.left = (r.left + r.width/2) + 'px';
        el.style.top  = (r.top - 8) + 'px';
        el.style.transform = 'translateX(-50%)';
        el.innerText = '😤 Trop fatigué!';
        document.body.appendChild(el);
        setTimeout(()=>el.remove(), 1200);
    }

    modifierAP(apGain);
    setTimeout(()=>{
        _enPenalite=false;
        if(combatActuel) demarrerBarreRechargement(getPlayerAttackInterval());
    }, 2000);
}

function logCombat(msg) {
    const log=document.getElementById('combatLog');
    log.innerHTML+=`<div style="border-bottom:1px solid #0d1117;padding:3px 0;">${msg}</div>`;
    log.scrollTop=log.scrollHeight;
}

function showDamageFloat(val, color, isPlayer, isCrit=false, isComp=false) {
    const scene=document.getElementById('combatScene'); if(!scene) return;
    const el=document.createElement('div');
    const big = val > 500 || isCrit || isComp;
    const size = isComp ? '2.2em' : isCrit ? '2em' : val > 300 ? '1.7em' : '1.3em';
    const glow = isCrit ? `0 0 20px ${color}, 0 0 40px ${color}` : isComp ? `0 0 16px ${color}, 0 0 32px ${color}` : `0 0 8px ${color}`;
    el.style.cssText = `position:absolute;font-weight:900;pointer-events:none;z-index:50;color:${color};left:${isPlayer?'55%':'15%'};top:${15+Math.random()*40}%;font-size:${size};text-shadow:${glow};letter-spacing:1px;animation:${big?'dmgBig':'floatUp'} 1.2s cubic-bezier(0.2,0.8,0.4,1) forwards;`;
    el.innerText = `-${val.toLocaleString()}`;
    if(isCrit){ const badge=document.createElement('div'); badge.style.cssText=`font-size:0.4em;color:#fbbf24;text-shadow:0 0 8px #fbbf24;letter-spacing:3px;text-align:center;margin-top:-4px;`; badge.innerText='CRITIQUE !'; el.appendChild(badge); }
    scene.appendChild(el);
    setTimeout(()=>el.remove(), 1200);
}

function showHealFloat(val) {
    const scene=document.getElementById('combatScene'); if(!scene) return;
    const el=document.createElement('div');
    el.className="dmg-float";
    el.style.cssText=`color:#10b981;left:70%;top:30%;font-size:1.2em;`;
    el.innerText=`+${val}`;
    scene.appendChild(el);
    setTimeout(()=>el.remove(),1000);
}

function showManaFloat(val) {
    const scene=document.getElementById('combatScene'); if(!scene) return;
    const el=document.createElement('div');
    el.className="dmg-float";
    el.style.cssText=`color:#818cf8;left:75%;top:55%;font-size:1em;`;
    el.innerText=`-${val}MP`;
    scene.appendChild(el);
    setTimeout(()=>el.remove(),900);
}

// ── COMPÉTENCE EN COMBAT ──
function utiliserCompetence(slotIndex = 0) {
    if(!combatActuel||combatActuel.tourVerrouille||combatActuel.enCooldownMort) return;
    const slots = state.competencesEquipees || [null, null, null];
    const id = slots[slotIndex];
    if(!id){alert("Aucune compétence dans ce slot !"); return;}
    const comp=COMPETENCES_DB[id]; if(!comp) return;
    if((combatActuel.ap||0) < (comp.apCost||100)){
        logCombat(`<span class="log-block">⚡ MP insuffisants.</span>`); return;
    }

    // Deuxième appui = libérer la compétence
    if(_competenceEnCharge) {
        libererCompetence();
        return;
    }

    // Premier appui = démarrer la charge
    _competenceEnCharge = true;
    _competenceChargeStart = performance.now();

    // Néon sur le bouton
    const btn = document.getElementById('btnComp1');
    if(btn) {
        btn.style.boxShadow = '0 0 14px rgba(167,139,250,0.9), 0 0 28px rgba(167,139,250,0.5)';
        btn.style.border = '2px solid #a78bfa';
        btn.style.animation = 'competencePulse 0.4s ease infinite alternate';
    }

    // Afficher barre
    const wrap = document.getElementById('competenceBarWrap');
    if(wrap) wrap.style.display='block';
    const bar = document.getElementById('competenceBar');
    if(bar) bar.style.width='0%';

    // Animation exponentielle douce
    function tickCompetence() {
        if(!_competenceEnCharge) return;
        const elapsed = performance.now() - _competenceChargeStart;
        // Exponentielle douce : lente au début, rapide à la fin
        const t = Math.min(elapsed / _competenceDuree, 1);
        const pct = Math.pow(t, 0.6) * 100; // exposant <1 = accélère vers la fin
        const bar = document.getElementById('competenceBar');
        if(bar) {
            bar.style.width = Math.min(pct, 99.9) + '%';
            // Couleur + glow progressif
            const glow = Math.floor((pct/100) * 80);
            const spread = Math.floor((pct/100) * 50);
            if(pct >= 90) {
                bar.style.background = 'linear-gradient(90deg,#7c3aed,#3b82f6)';
                bar.style.boxShadow = `0 0 ${glow}px rgba(59,130,246,0.9), 0 0 ${spread}px rgba(59,130,246,0.5)`;
            } else if(pct >= 80) {
                bar.style.background = 'linear-gradient(90deg,#7c3aed,#eab308)';
                bar.style.boxShadow = `0 0 ${glow}px rgba(234,179,8,0.9), 0 0 ${spread}px rgba(234,179,8,0.5)`;
            } else {
                bar.style.background = 'linear-gradient(90deg,#7c3aed,#a78bfa)';
                bar.style.boxShadow = `0 0 ${glow}px rgba(167,139,250,0.7)`;
            }
            // Glow outer
            const outer = document.getElementById('competenceBarOuter');
            if(outer) outer.style.boxShadow = `0 0 ${Math.floor(pct/5)*3}px rgba(167,139,250,${0.4+(pct/100)*0.8}), 0 0 ${Math.floor(pct/3)}px rgba(167,139,250,${(pct/100)*0.5})`;
        }
        if(pct < 99.9) {
            _competenceChargeRAF = requestAnimationFrame(tickCompetence);
        } else {
            // Auto-libération à 100% = dégâts normaux
            if(bar) bar.style.width = '100%';
            setTimeout(libererCompetence, 80);
        }
    }
    if(_competenceChargeRAF) cancelAnimationFrame(_competenceChargeRAF);
    _competenceChargeRAF = requestAnimationFrame(tickCompetence);
}

function libererCompetence() {
    if(!_competenceEnCharge || !combatActuel) return;
    _competenceEnCharge = false;
    if(_competenceChargeRAF){ cancelAnimationFrame(_competenceChargeRAF); _competenceChargeRAF=null; }

    const bar = document.getElementById('competenceBar');
    const pct = bar ? parseFloat(bar.style.width)||0 : 0;

    // Reset visuel bouton
    const btn = document.getElementById('btnComp1');
    if(btn){ btn.style.boxShadow=''; btn.style.border=''; btn.style.animation=''; }
    const wrap = document.getElementById('competenceBarWrap');
    if(wrap) setTimeout(()=>wrap.style.display='none', 400);

    // Multiplicateur selon zone
    let mult = 1.0;
    if(pct >= 90 && pct < 99) mult = 1.5;
    else if(pct >= 80 && pct < 90) mult = 2.0;

    // Flash visuel selon zone
    if(pct >= 80 && pct < 90) flashEcranNeon('orange', 3);
    else if(pct >= 90 && pct < 99) flashEcranNeon('blue', 1);

    // Appliquer la compétence
    const id = state.competenceEquipee;
    const comp = COMPETENCES_DB[id];
    combatActuel.ap -= (comp.apCost||100);
    actualiserBarreAP();
    actualiserBoutonCompetence();
    if(comp.manaCost>0&&!depenseMana(comp.manaCost)){
        logCombat(`<span class="log-block">💧 Mana insuffisant.</span>`); return;
    }
    if(comp.manaCost>0) showManaFloat(comp.manaCost);
    actualiserBarreMana();
    if(!state.statsJeu) state.statsJeu={};
    state.statsJeu.sortsLances=(state.statsJeu.sortsLances||0)+1;

    const ennemi=combatActuel.ennemis[combatActuel.indexActuel];
    const resultat=comp.effet(ennemi);
    if(!resultat){setTurnPhase(false);setTimeout(tourEnnemiAuto,900);return;}
    let dmg=Math.floor((resultat.dmg||0)*mult);

    const compElement = resultat.element || null;
    const ennemyEl = combatActuel.elementType || "physique";
    if(compElement && dmg > 0) {
        if(TYPE_AVANTAGES[compElement] === ennemyEl || (TYPE_AVANTAGES[compElement] === "all")) {
            const mult2 = compElement === "energie_noire" ? 1.3 : 1.5;
            dmg = Math.floor(dmg * mult2);
            afficherBonusElementaire(compElement);
            logCombat(`<span class="log-crit">🎯 AVANTAGE ÉLÉMENTAIRE ! ×${mult2}</span>`);
        } else if(TYPE_FAIBLESSES[compElement] === ennemyEl) {
            dmg = Math.floor(dmg * 0.7);
            logCombat(`<span style="color:#6b7280;">🛡️ Désavantage élémentaire ×0.7</span>`);
        }
    }
    if(mult>1) logCombat(`<span class="log-crit">✨ Zone parfaite ×${mult} !</span>`);

    if(dmg>0){
        if(!resultat.ignoreArmure){
            if(ennemi.abilities?.includes("os_dur")) dmg=Math.floor(dmg*0.75);
            if(ennemi.abilities?.includes("armure_pierre")) dmg=Math.floor(dmg*0.6);
        }
        ennemi.hp=Math.max(0,ennemi.hp-dmg);
        actualiserBarreEnnemi();
        document.getElementById('enemySvgWrapper').classList.add('hit-flash');
        setTimeout(()=>document.getElementById('enemySvgWrapper').classList.remove('hit-flash'),350);
        showDamageFloat(dmg,comp.couleur,false,false,true);
    }
    if(ennemi.hp<=0 && !ennemi.isTutoriel){
        infligerMortEnnemi();
    } else {
        if(combatActuel?.isBossGuilde&&ennemi._etageIdx!==undefined)
            window.syncBossGuildeDegats(ennemi._etageIdx,ennemi._ennemiIdx,ennemi.hp,false);
        if(!resultat.skipEnnemi){setTurnPhase(false);setTimeout(tourEnnemiAuto,900);}
    }
}

function executerAttaqueJoueur(parfaite=false, comboMult=1) {
    if(!combatActuel) return;
    const ennemi = combatActuel.ennemis[combatActuel.indexActuel];
    if(!ennemi) return;
    if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }
    if(!state.statsJeu) state.statsJeu={};

    const FOR = obtenirStatTotale('force');
    const INT = obtenirStatTotale('intelligence');
    const VIT = obtenirStatTotale('vitesse');
    const PER = obtenirStatTotale('perception');
    const armeEquipee = state.equipped.arme;
    const armeItem = armeEquipee ? [...boutiqueItems, ...CRAFT_ITEMS].find(i=>i.id===armeEquipee.id) : null;
    const armeElement = armeItem?.element || "physique";
    const armeType = armeItem?.armeType || "epee";
    const degatsBase = armeItem?.degatsBase || 0;
    let degats;
    if (armeType === 'sceptre') {
        degats = Math.floor((degatsBase + INT * 2 + FOR * 0.5) * (isCrit ? critMult : 1) * comboMult);
    } else if (armeType === 'shuriken') {
        degats = Math.floor((degatsBase + FOR + PER * 0.5) * (isCrit ? critMult : 1) * comboMult);
    } else {
        degats = Math.floor((degatsBase + FOR) * (isCrit ? critMult : 1) * comboMult);
    }

    // Passif guerrier
    if((state.voieNoeudActif?.guerrier||0)>=1){
        combatActuel.compteurCoupsGuerrier=(combatActuel.compteurCoupsGuerrier||0)+1;
        if(combatActuel.compteurCoupsGuerrier>=3){
            combatActuel.compteurCoupsGuerrier=0; degats=Math.floor(degats*1.5);
            logCombat(`<span class="log-boss">⚔️ COUP LOURD GUERRIER ! ×1.5 !</span>`);
        }
    }
    if(!state.equipped.arme) degats=Math.floor(degats*0.30);
    if(ennemi.abilities?.includes("os_dur"))      degats=Math.floor(degats*0.75);
    if(ennemi.abilities?.includes("armure_pierre")) degats=Math.floor(degats*0.60);

    // Élément de l'arme
    const ennemyEl = combatActuel.elementType || "physique";
    if(TYPE_AVANTAGES[armeElement] === ennemyEl || TYPE_AVANTAGES[armeElement] === "all"){
        const multEl = armeElement === "energie_noire" ? 1.3 : 1.5;
        degats = Math.floor(degats * multEl);
        afficherBonusElementaire(armeElement);
        logCombat(`<span class="log-crit">🎯 AVANTAGE ÉLÉMENTAIRE ! ×${multEl}</span>`);
    } else if(TYPE_FAIBLESSES[armeElement] === ennemyEl){
        degats = Math.floor(degats * 0.7);
        logCombat(`<span style="color:#6b7280;">🛡️ Désavantage élémentaire ×0.7</span>`);
    }

    logCombat(isCrit?`<span class="log-crit">⚔️ CRITIQUE ! ${degats} dégâts !</span>`:`<span class="log-dmg">⚔️ ${degats} dégâts.</span>`);
    ennemi.hp=Math.max(0,ennemi.hp-degats);
    actualiserBarreEnnemi();
    document.getElementById('enemySvgWrapper').classList.add('hit-flash');
    setTimeout(()=>document.getElementById('enemySvgWrapper').classList.remove('hit-flash'),350);
    showDamageFloat(degats,isCrit?"#f97316":"#ef4444",false,isCrit,false);

    if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }

    const syn = state.synergiesActives || [];
    const vit = obtenirStatTotale('vitesse');
    const contreChance = Math.min(0.40, vit / 100 * 0.20);
    if(contreChance > 0 && Math.random() < contreChance){
        const multContre = syn.includes('assassin') ? 0.75 : 0.50;
        let degatsContre = Math.floor(degats * multContre);
        // Synergie fantome : la contre-attaque peut critiquer
        if(syn.includes('fantome') && Math.random() < critChance){
            const cm = syn.includes('monarque_sang') ? critMult*2 : critMult;
            degatsContre = Math.floor(degatsContre * cm);
            logCombat(`<span class="log-crit">💨 CONTRE-ATTAQUE CRITIQUE ! (Fantôme)</span>`);
        }
        ennemi.hp = Math.max(0, ennemi.hp - degatsContre);
        actualiserBarreEnnemi();
        document.getElementById('enemySvgWrapper').classList.add('hit-flash');
        setTimeout(()=>document.getElementById('enemySvgWrapper').classList.remove('hit-flash'),200);
        showDamageFloat(degatsContre,"#38bdf8",false,false,false);
        logCombat(`<span class="log-crit">⚡ CONTRE-ATTAQUE ! (${Math.round(contreChance*100)}%) — ${degatsContre} dégâts !</span>`);
        if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }
        // Synergie monarque_sang : critique APRÈS contre-attaque
        combatActuel._prochainCoupPostContre = syn.includes('monarque_sang');
    }
    // Synergie predateur : saignement sur critique
    if(isCrit && syn.includes('predateur')){
        combatActuel.playerSaignement = { dmg: Math.floor(degats * 0.15), tours: 3 };
        logCombat(`<span class="log-crit">🩸 SAIGNEMENT ! (Prédateur — ${combatActuel.playerSaignement.dmg}/tour × 3)</span>`);
    }

    if(combatActuel?.isBossGuilde&&ennemi._etageIdx!==undefined)
        window.syncBossGuildeDegats(ennemi._etageIdx,ennemi._ennemiIdx,ennemi.hp,false);
    if(_penaliteVitesse > 0) _penaliteVitesse--;
    demarrerBarreRechargement(getPlayerAttackInterval());
}


function appliquerCapaciteEnnemie(ennemi) {
    if(!ennemi.abilities||!ennemi.abilities.length) return null;
    if(Math.random()>0.40) return null;
    const abil=ennemi.abilities[Math.floor(Math.random()*ennemi.abilities.length)];
    switch(abil){
        case "poison": case "poison_faible":
            logCombat(`<span class="log-block">☠️ ${ennemi.nom} vous empoisonne !</span>`);
            return {type:"poison",val:abil==="poison_faible"?3:8};
        case "drain_vie":
            const drain=Math.floor(ennemi.degats*0.5);
            ennemi.hp=Math.min(ennemi.maxHp,ennemi.hp+drain);
            logCombat(`<span class="log-block">🩸 Drain — +${drain} HP.</span>`);
            actualiserBarreEnnemi(); return null;
        case "rage": ennemi.statusEffects.rage=3; logCombat(`<span class="log-boss">🔥 RAGE +50% dégâts !</span>`); return null;
        case "explosion_sombre": logCombat(`<span class="log-boss">💥 EXPLOSION SOMBRE !</span>`); return {type:"bonus_dmg",mult:2.0};
        case "sort_maudit": logCombat(`<span class="log-block">💀 Sort maudit !</span>`); return {type:"curse"};
        case "souffle": logCombat(`<span class="log-boss">🔥 SOUFFLE ×1.7 !</span>`); return {type:"bonus_dmg",mult:1.7};
        case "charge": logCombat(`<span class="log-dmg">💨 Charge ×1.4 !</span>`); return {type:"bonus_dmg",mult:1.4};
        case "hurlement": logCombat(`<span class="log-block">🐺 Hurlement !</span>`); return null;
        default: return null;
    }
}

function demarrerTimerEnnemi() {
    arreterTimerEnnemi();
    if(!combatActuel) return;
    // 10% de chance de lancer une attaque chargée
    if(Math.random() < 0.10) {
        demarrerAttaqueChargee();
        return;
    }
    const interval = getEnemyAttackInterval(combatActuel.rang);
    _ennemyAttackTimer = setTimeout(()=>{
        if(combatActuel) { tourEnnemiAuto(); }
    }, interval);
}

function arreterTimerEnnemi() {
    if(_ennemyAttackTimer){ clearTimeout(_ennemyAttackTimer); _ennemyAttackTimer=null; }
    annulerAttaqueChargee();
}

function getChargeConfig(rang) {
    const cfg = {
        G:{charge:5000,esquive:1000}, F:{charge:4200,esquive:850},
        E:{charge:3500,esquive:700},  D:{charge:2800,esquive:550},
        C:{charge:2200,esquive:450},  B:{charge:1700,esquive:380},
        A:{charge:1300,esquive:300},  S:{charge:1000,esquive:280},
        SS:{charge:700,esquive:240},  SSS:{charge:500,esquive:200}
    };
    return cfg[rang] || cfg['G'];
}

function demarrerAttaqueChargee() {
    if(!combatActuel) return;
    const ennemi = combatActuel.ennemis[combatActuel.indexActuel];
    if(!ennemi) return;
    const cfg = getChargeConfig(combatActuel.rang);
    _esquiveDisponible = true;
    debloquerBoutonEsquive(true);

    // Créer barre de charge au-dessus du sprite
    let barre = document.getElementById('chargeBar');
    if(!barre) {
        const container = document.getElementById('enemySpriteContainer');
        const wrap = document.createElement('div');
        wrap.id = 'chargeBarWrap';
        wrap.style.cssText = 'position:absolute;top:-18px;left:50%;transform:translateX(-50%);width:80%;z-index:30;';
        wrap.innerHTML = `<div style="font-size:0.6em;color:#ef4444;text-align:center;font-weight:bold;margin-bottom:2px;text-shadow:0 0 8px #ef4444;">⚡ ATTAQUE CHARGÉE</div><div style="background:rgba(0,0,0,0.5);border:1px solid #ef4444;border-radius:4px;height:8px;overflow:hidden;"><div id="chargeBar" style="height:100%;width:0%;background:linear-gradient(90deg,#dc2626,#fbbf24);box-shadow:0 0 8px #ef4444;transition:none;"></div></div>`;
        if(container) { container.style.position='relative'; container.appendChild(wrap); }
        barre = document.getElementById('chargeBar');
    } else {
        document.getElementById('chargeBarWrap').style.display='block';
        barre.style.width = '0%';
    }

    // Animation barre + grossissement sprite
    const sprite = document.getElementById('enemySvgWrapper');
    const start = performance.now();
    function tickCharge() {
        const pct = Math.min(100, ((performance.now()-start)/cfg.charge)*100);
        if(barre) barre.style.width = pct+'%';
        if(sprite) {
            const scale = 1 + (pct/100)*0.4; // 1x → 1.4x
            sprite.style.transform = `scale(${scale})`;
        }
        if(pct < 100) { _chargeRAF = requestAnimationFrame(tickCharge); }
    }
    if(_chargeRAF) cancelAnimationFrame(_chargeRAF);
    _chargeRAF = requestAnimationFrame(tickCharge);

    // Déclencher l'attaque après charge complète
    _chargeTimeout = setTimeout(()=>{
        _esquiveDisponible = false;
        debloquerBoutonEsquive(false);
        annulerVisuelsCharge();
        // Raté : malus vitesse
        if(_penaliteVitesse <= 0) {
            _penaliteVitesse = 3;
            afficherNotifEnnemi('💢 Étourdi ! Vitesse ×0.5 (3 tours)');
        }
        flashContoursRouge(true);
        tourEnnemiAuto();
    }, cfg.charge);

    // Fenêtre d'esquive : après la charge, bloquer pendant le délai d'esquive
    setTimeout(()=>{
        if(_esquiveDisponible) {
            // toujours esquivable jusqu'au bout de la charge
        }
    }, cfg.charge - cfg.esquive);
}

function flashContoursRouge(long=false) {
    const scene = document.getElementById('combatBox');
    if(!scene) return;
    const duree = long ? 2000 : 600;
    const interval = 180;
    let t = 0;
    scene.style.transition = 'box-shadow 0.08s';
    const iv = setInterval(()=>{
        scene.style.outline = t%2===0 ? '3px solid #ef4444' : 'none';
        scene.style.boxShadow = t%2===0 ? '0 0 18px rgba(239,68,68,0.5)' : 'none';
        t++;
        if(t * interval >= duree) {
            clearInterval(iv);
            scene.style.outline = 'none';
            scene.style.boxShadow = 'none';
        }
    }, interval);
}

function debloquerBoutonEsquive(actif) {
    const btn = document.getElementById('btnEsquiver');
    if(!btn) return;
    if(actif) {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
        btn.innerHTML = '🛡️ Esquiver';
        btn.style.background = 'rgba(251,191,36,0.15)';
        btn.style.border = '2px solid #fbbf24';
        btn.style.color = '#fbbf24';
        btn.style.animation = 'esquivePulse 0.35s ease infinite alternate';
        const box = document.getElementById('combatBox');
        if(box) {
            let t=0;
            const iv = setInterval(()=>{
                box.style.outline = t%2===0 ? '3px solid #fbbf24' : 'none';
                box.style.boxShadow = t%2===0 ? '0 0 22px rgba(251,191,36,0.6)' : 'none';
                t++;
                if(t > 5) { clearInterval(iv); box.style.outline='none'; box.style.boxShadow='none'; }
            }, 120);
        }
    } else {
        btn.disabled = true;
        btn.style.opacity = '0.35';
        btn.style.pointerEvents = 'none';
        btn.style.animation = '';
        btn.style.background = '';
        btn.style.border = '';
        btn.style.color = '';
        btn.innerHTML = '🔒 Esquiver';
    }
}

function annulerAttaqueChargee() {
    if(_chargeRAF){ cancelAnimationFrame(_chargeRAF); _chargeRAF=null; }
    if(_chargeTimeout){ clearTimeout(_chargeTimeout); _chargeTimeout=null; }
    _esquiveDisponible = false;
    debloquerBoutonEsquive(false);
    annulerVisuelsCharge();
}

function annulerVisuelsCharge() {
    const wrap = document.getElementById('chargeBarWrap');
    if(wrap) wrap.style.display='none';
    const sprite = document.getElementById('enemySvgWrapper');
    if(sprite){ sprite.style.transform=''; }
}

function bloquerBoutonsCombat(bloquer) {
    const btnA = document.getElementById('btnAttaquer');
    const btnC = document.getElementById('btnComp1');
    const btnE = document.getElementById('btnEsquiver');
    if(btnA){ btnA.disabled=bloquer; btnA.style.opacity=bloquer?'0.35':'1'; }
    if(btnE){ btnE.disabled=true; btnE.style.opacity='0.35'; btnE.style.pointerEvents='none'; }
    if(btnC){
        if(bloquer){ btnC.disabled=true; btnC.style.opacity='0.35'; btnC.style.pointerEvents='none'; }
        else{ btnC.disabled=false; actualiserBoutonCompetence(); }
    }
    // Annuler une charge de compétence en cours
    if(bloquer && _competenceEnCharge) {
        _competenceEnCharge=false;
        if(_competenceChargeRAF){ cancelAnimationFrame(_competenceChargeRAF); _competenceChargeRAF=null; }
        const wrap=document.getElementById('competenceBarWrap');
        if(wrap) wrap.style.display='none';
        const btn=document.getElementById('btnComp1');
        if(btn){ btn.style.boxShadow=''; btn.style.border=''; btn.style.animation=''; }
    }
}

function tenterEsquive() {
    if(!combatActuel || !_esquiveDisponible) return;
    // Vérifier % de la barre de charge
    _esquiveDisponible = false;
    annulerAttaqueChargee();
    debloquerBoutonEsquive(false);
    const ennemi = combatActuel.ennemis[combatActuel.indexActuel];
    if(ennemi) {
        ennemi.statusEffects = ennemi.statusEffects || {};
        ennemi.statusEffects.stun = (ennemi.statusEffects.stun||0) + 1;
    }
    afficherNotifEnnemi('😮‍💨 Ennemi fatigué !');
    flashEcranNeon('blue', 1);
    demarrerTimerEnnemi();
}

function afficherNotifEnnemi(texte) {
    const container = document.getElementById('enemySpriteContainer');
    if(!container) return;
    const el = document.createElement('div');
    el.style.cssText = 'position:absolute;top:-38px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.85);border:1px solid #fbbf24;color:#fbbf24;font-size:0.7em;font-weight:bold;padding:3px 8px;border-radius:6px;white-space:nowrap;z-index:40;animation:floatUp 1.8s ease forwards;pointer-events:none;';
    el.innerText = texte;
    container.style.position = 'relative';
    container.appendChild(el);
    setTimeout(()=>el.remove(), 1800);
}

function tourEnnemiAuto() {
    if(!combatActuel) return;
    const ennemi = combatActuel.ennemis[combatActuel.indexActuel];
    if(!ennemi||ennemi.hp<=0) return;

    // Poison joueur
    if(combatActuel.playerPoison>0){
        const pdmg=combatActuel.playerPoison;
        state.hp=Math.max(0,state.hp-pdmg);
        logCombat(`<span class="log-block">☠️ Poison — -${pdmg} PV.</span>`);
        actualiserCombatPlayerHp(); combatActuel.playerPoison--;
    }
    if(combatActuel.playerSaignement && combatActuel.playerSaignement.tours > 0){
        const sdmg = combatActuel.playerSaignement.dmg;
        ennemi.hp = Math.max(0, ennemi.hp - sdmg);
        logCombat(`<span class="log-crit">🩸 Saignement — ${sdmg} dégâts à l'ennemi.</span>`);
        combatActuel.playerSaignement.tours--;
        actualiserBarreEnnemi();
        if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }
    }
    // Poison ennemi
    if(ennemi.statusEffects.poison>0){
        const pdmg=ennemi.poisonDmg||8;
        ennemi.hp=Math.max(0,ennemi.hp-pdmg);
        logCombat(`<span class="log-block">☠️ Poison ennemi — -${pdmg} HP.</span>`);
        ennemi.statusEffects.poison--; actualiserBarreEnnemi();
        if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }
    }
    // Régén ennemi
    if(ennemi.abilities?.includes("regeneration")&&Math.random()<0.3){
        const regen=Math.floor(ennemi.maxHp*0.05);
        ennemi.hp=Math.min(ennemi.maxHp,ennemi.hp+regen);
        logCombat(`<span class="log-block">💚 +${regen} HP.</span>`); actualiserBarreEnnemi();
    }
    // Stun
    if(ennemi.statusEffects?.stun>0){
        ennemi.statusEffects.stun--;
        logCombat(`<span class="log-block">⚡ ${ennemi.nom} étourdi — rate l'attaque !</span>`);
        demarrerTimerEnnemi(); return;
    }

    const effect=appliquerCapaciteEnnemie(ennemi);
    let mult=1;
    if(effect){ if(effect.type==="poison") combatActuel.playerPoison=(combatActuel.playerPoison||0)+effect.val; if(effect.type==="bonus_dmg") mult=effect.mult; }
    if(ennemi.statusEffects?.rage>0){mult*=1.5;ennemi.statusEffects.rage--;}

    let degats = ennemi.isTutoriel ? 0 : Math.floor(ennemi.degats*mult);

    // Réduction dégâts magiques (intelligence)
    const synT = state.synergiesActives || [];
    const intMult = synT.includes('mur_mana') ? 0.5 : 0.3;
    if(ennemi.type==="magique") degats=Math.max(2,degats-Math.floor(obtenirStatTotale('intelligence')*intMult));

    // Bouclier de mana
    if(combatActuel.manaShield>0){ const absorbe=Math.min(combatActuel.manaShield,degats); degats-=absorbe; combatActuel.manaShield-=absorbe; logCombat(`<span style="color:#3b82f6;">🔵 Bouclier absorbe ${absorbe}.</span>`); actualiserCombatPlayerHp(); }

    // Esquive (endurance) — avant le blocage
    const syn = state.synergiesActives || [];
    const esquiveChance = Math.min(0.40, obtenirStatTotale('endurance') / 100 * 0.20);
    if(esquiveChance > 0 && Math.random() < esquiveChance){
        logCombat(`<span class="log-block">💨 Esquive ! (${Math.round(esquiveChance*100)}%)</span>`);
        // Sentinelle : prochain coup = critique automatique
        if(syn.includes('sentinelle')) combatActuel._prochainCoupCritique = true;
        // Oeil du sage : +15 MP
        if(syn.includes('oeil_sage')){ modifierAP(15); logCombat(`<span style="color:#818cf8;">🧿 +15 MP (Œil du Sage)</span>`); }
        // Anguille : contre-attaque immédiate
        if(syn.includes('anguille') && ennemi.hp > 0){
            const vit = obtenirStatTotale('vitesse');
            const contreChance = Math.min(0.40, vit / 100 * 0.20);
            if(Math.random() < contreChance){
                const dc = Math.floor(obtenirStatTotale('force') * 0.5);
                ennemi.hp = Math.max(0, ennemi.hp - dc);
                actualiserBarreEnnemi();
                showDamageFloat(dc,"#38bdf8",false,false,false);
                logCombat(`<span class="log-crit">💨 CONTRE-ATTAQUE ESQUIVE ! (Anguille) — ${dc} dégâts</span>`);
                if(ennemi.hp<=0 && !ennemi.isTutoriel){ infligerMortEnnemi(); return; }
            }
        }
        demarrerTimerEnnemi(); return;
    }

    // Réduction dégâts physiques permanente (endurance)
    if(ennemi.type !== "magique"){
        const reduc = Math.min(0.35, obtenirStatTotale('endurance') / 100 * 0.10);
        if(reduc > 0) degats = Math.max(1, Math.floor(degats * (1 - reduc)));
    }

    // Blocage bouclier
    const blockRate=obtenirTauxBlocage();
    if(blockRate>0&&Math.random()*100<blockRate){ degats=Math.floor(degats*0.5); logCombat(`<span class="log-block">🛡️ Blocage → ${degats} dégâts.</span>`); if(!state.statsJeu) state.statsJeu={}; state.statsJeu.blocsReussis=(state.statsJeu.blocsReussis||0)+1; }

    if(degats>0){
        state.hp=Math.max(0,state.hp-degats);
        actualiserCombatPlayerHp();
        document.getElementById('combatPlayerHpBar').style.filter="brightness(2)";
        setTimeout(()=>{const b=document.getElementById('combatPlayerHpBar');if(b)b.style.filter="";},300);
        showDamageFloat(degats,"#3b82f6",true);
        logCombat(`<span class="log-dmg">💥 ${ennemi.nom} — ${degats} dégâts.</span>`);
        flashEcranRouge(false);
    }
    regenMana(4); actualiserBarreMana();
    if(state.hp<=0){ setTimeout(expulserChasseurDonjon,600); return; }
    demarrerTimerEnnemi();
}

function bloquerBoutonsCombat(bloquer) {
    const btnA = document.getElementById('btnAttaquer');
    const btnC = document.getElementById('btnComp1');
    if(btnA){ btnA.disabled=bloquer; btnA.style.opacity=bloquer?'0.35':'1'; }
    if(btnC && bloquer){ btnC.style.opacity='0.35'; btnC.style.pointerEvents='none'; }
    else if(btnC && !bloquer){ actualiserBoutonCompetence(); }
}

function demarrerTimerCombat(callback, apresKill=false) {
    const ind = document.getElementById('combatTurnIndicator');
    const scene = document.getElementById('combatScene');
    let sec = 3;

    // Overlay sombre "Vaincu" sur la scène
    let overlay = document.getElementById('killOverlay');
    if(!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'killOverlay';
        overlay.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,0);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:20;pointer-events:none;transition:background 0.3s;border-radius:0;';
        if(scene) { scene.style.position='relative'; scene.appendChild(overlay); }
    }
    if(apresKill) {
        overlay.innerHTML = `<div style="font-size:1.3em;font-weight:900;color:#ccff00;text-shadow:0 0 16px #ccff00,0 0 32px #ccff00;letter-spacing:3px;animation:floatUp 0.4s ease forwards;opacity:0;">💀 VAINCU !</div><div id="killTimerText" style="font-size:0.75em;color:#94a3b8;margin-top:6px;"></div>`;
        overlay.style.background = 'rgba(0,0,0,0.72)';
        // Sprite tombe
        const sprite = document.getElementById('enemySvgWrapper');
        if(sprite) {
            sprite.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
            sprite.style.transform = 'translateY(30px) rotate(15deg)';
            sprite.style.opacity = '0.15';
        }
    }

    if(ind) ind.innerText = `⏳ Combat dans ${sec}s...`;
    const timerTxt = document.getElementById('killTimerText');
    if(timerTxt) timerTxt.innerText = `Prochain ennemi dans ${sec}s`;

    const iv = setInterval(()=>{
        sec--;
        if(sec > 0){
            if(ind) ind.innerText = `⏳ Combat dans ${sec}s...`;
            if(timerTxt) timerTxt.innerText = `Prochain ennemi dans ${sec}s`;
        } else {
            clearInterval(iv);
            // Nettoyer overlay
            if(overlay) { overlay.style.background='rgba(0,0,0,0)'; overlay.innerHTML=''; }
            // Reset sprite
            const sprite = document.getElementById('enemySvgWrapper');
            if(sprite) { sprite.style.transition=''; sprite.style.transform=''; sprite.style.opacity=''; }
            if(ind){ ind.innerText='⚔️ Combat en cours'; ind.className='combat-turn-badge player-turn'; }
            bloquerBoutonsCombat(false);
            if(combatActuel) combatActuel.enCooldownMort = true;
            if(combatActuel) combatActuel.enCooldownMort = false;
            callback();
        }
    }, 1000);
}

function flashEcranNeon(couleur, combo=0) {
    const overlay = document.getElementById('combatBox');
    const box = null;
    if(!overlay) return;
    const isOrange = couleur==='orange';
    const base = isOrange ? [251,146,60] : [59,130,246];
    const intensity = Math.min(0.22 + combo*0.05, 0.5);
    const size1 = 60 + combo*20;
    const size2 = 120 + combo*35;
    const col1 = `rgba(${base},${intensity})`;
    const col2 = `rgba(${base},${intensity*0.5})`;

    overlay.style.transition='box-shadow 0.04s';
    overlay.style.boxShadow = `inset 0 0 ${size1}px ${col1}, inset 0 0 ${size2}px ${col2}, 0 0 ${size1*0.6}px ${col1}, 0 0 ${size2*0.6}px ${col2}`;
    if(box) {
        box.style.transition='box-shadow 0.04s';
        box.style.boxShadow = `0 0 ${30+combo*15}px rgba(${base},${0.5+combo*0.1}), 0 0 ${60+combo*25}px rgba(${base},${0.25+combo*0.08})`;
    }

    if(combo >= 1) {
        const amp = Math.min(combo * 3, 12);
        const dur = Math.max(30, 55 - combo*4);
        let s=0; const iv=setInterval(()=>{
            const shift = s%2===0 ? amp : -amp;
            overlay.style.transform=`translateX(${shift}px)`;
            s++; if(s > 6+combo*2){ clearInterval(iv); overlay.style.transform=''; }
        }, dur);
    }
    setTimeout(()=>{
        overlay.style.boxShadow='';
        if(box){ box.style.boxShadow=''; box.style.transition=''; }
    }, combo >= 3 ? 500 : 350);
}

function flashEcranRouge(avecTremblement) {
    const overlay = document.getElementById('combatBox');
    const box = null;
    if(!overlay) return;
    overlay.style.transition='box-shadow 0.04s';
    overlay.style.boxShadow='inset 0 0 50px rgba(239,68,68,0.45), inset 0 0 100px rgba(239,68,68,0.22), 0 0 50px rgba(239,68,68,0.45), 0 0 100px rgba(239,68,68,0.22)';    if(avecTremblement) {
        let s=0; const iv=setInterval(()=>{
            overlay.style.transform=s%2===0?'translateX(8px) translateY(-2px)':'translateX(-8px) translateY(2px)';
            s++; if(s>10){ clearInterval(iv); overlay.style.transform=''; }
        }, 45);
    }
    setTimeout(()=>{
        overlay.style.boxShadow='';
        if(box){ box.style.boxShadow=''; box.style.outline='none'; box.style.transition=''; }
    }, avecTremblement ? 500 : 450);
}

function afficherComboUI(count) {
    let el = document.getElementById('comboDisplay');
    if(!el) {
        el = document.createElement('div');
        el.id = 'comboDisplay';
        el.style.cssText = 'position:absolute;top:10px;right:12px;font-size:1.1em;font-weight:900;color:#fb923c;text-shadow:0 0 10px #fb923c,0 0 20px #fb923c;letter-spacing:1px;pointer-events:none;transition:all 0.15s;z-index:50;';
        const overlay = document.getElementById('combatOverlay');
        if(overlay) overlay.style.position='relative', overlay.appendChild(el);
    }
    const labels = ['','COMBO ×1.1','COMBO ×1.2','COMBO ×1.3','COMBO ×1.4','COMBO ×1.5 🔥'];
    el.innerText = labels[count] || '';
    el.style.transform='scale(1.3)';
    el.style.opacity='1';
    setTimeout(()=>{ el.style.transform='scale(1)'; },150);
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(()=>{ el.style.opacity='0'; _comboCount=0; },2500);
}

function lancerParticulesKill() {
    const scene = document.getElementById('combatScene'); if(!scene) return;
    const colors = ['#f59e0b','#fbbf24','#d97706','#fde68a','#ffffff','#fb923c'];
    for(let i=0; i<18; i++){
        const p = document.createElement('div');
        const angle = (i/18)*360;
        const dist = 150 + Math.random()*250;
        const px = Math.cos(angle*Math.PI/180)*dist + (Math.random()-0.5)*20;
        const py = Math.sin(angle*Math.PI/180)*dist + (Math.random()-0.5)*20;
        const size = 3 + Math.random()*5;
        const col = colors[Math.floor(Math.random()*colors.length)];
        const dur = 3.5 + Math.random()*1.5;
        p.style.cssText = `position:absolute;left:calc(50% + ${-size/2}px);top:calc(50% + ${-size/2}px);width:${size}px;height:${size}px;border-radius:50%;background:${col};pointer-events:none;z-index:60;--px:${px}px;--py:${py}px;animation:particule ${dur}s ease-out forwards;box-shadow:0 0 ${size*2}px ${col};`;
        scene.appendChild(p);
        setTimeout(()=>p.remove(), dur*1000+100);
    }
    const txt = document.createElement('div');
    txt.style.cssText = 'position:absolute;left:50%;top:40%;transform:translateX(-50%);font-size:2.2em;font-weight:900;color:#ccff00;text-shadow:0 0 20px #ccff00, 0 0 40px #ccff00;letter-spacing:6px;pointer-events:none;z-index:70;animation:vaincuFade 2.5s ease forwards;white-space:nowrap;';
    txt.innerText = '💀 VAINCU';
    scene.appendChild(txt);
    setTimeout(()=>txt.remove(), 2500);
}


function infligerMortEnnemi() {
    if(!combatActuel) return;
    const ennemi=combatActuel.ennemis[combatActuel.indexActuel];
    logCombat(`<span class="log-boss">💀 ${ennemi.nom} terrassé !</span>`);
    lancerParticulesKill();
    state.xp+=ennemi.xpVal||20;
    if(typeof enregistrerKillBestiaire==='function') enregistrerKillBestiaire(ennemi);
    if(combatActuel?.isBossGuilde&&ennemi._etageIdx!==undefined)
        window.syncBossGuildeDegats(ennemi._etageIdx,ennemi._ennemiIdx,0,true);
    arreterTimerEnnemi();
    if(_cooldownRAF){cancelAnimationFrame(_cooldownRAF);_cooldownRAF=null;}
    combatActuel.indexActuel++;
    const restants = combatActuel.ennemis.slice(combatActuel.indexActuel).filter(e=>!e._etageMarker);
    if(restants.length===0){
        setTimeout(finaliserDonjonSucces,800);
    } else {
        bloquerBoutonsCombat(true);
        demarrerTimerCombat(()=>{ chargerVagueEnnemi(); }, true);
    }
}

function finaliserDonjonSucces() {
    const rang=combatActuel.rang;
    const loot=LOOT_TABLES[rang]||LOOT_TABLES["G"];
    const gold=Math.floor(loot.goldMin+Math.random()*(loot.goldMax-loot.goldMin));
    const xpBonus=loot.xpBonus;
    state.gold+=gold; state.xp+=xpBonus;
    state.fatigue=Math.min(100,state.fatigue+12);
    state.portails=state.portails.filter(p=>p.id!==combatActuel.portalId);
    if(!state.statsJeu) state.statsJeu={};
    state.statsJeu.donjonTotal=(state.statsJeu.donjonTotal||0)+1;
    state.statsJeu[`donjon${rang}`]=(state.statsJeu[`donjon${rang}`]||0)+1;
    debloquerCompetencesParRang(rang);
    // Journal + réputation
    if (typeof ajouterEntreeJournal === 'function') {
        ajouterEntreeJournal("donjon", `Donjon Rang ${rang} nettoyé — +${gold.toLocaleString()} <img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> +${xpBonus} XP`);
    }
    state.reputation = Math.min(10, (state.reputation||0) + (["S","SS","SSS"].includes(rang)?2:["A","B"].includes(rang)?1:0));
    const drops=[];
    if(Math.random()<loot.dropChance){
        const dropId=loot.possibleDrops[Math.floor(Math.random()*loot.possibleDrops.length)];
        const dropItem=boutiqueItems.find(i=>i.id===dropId);
        if(dropItem){drops.push(dropItem);if(dropItem.type==="potion"||dropItem.type==="buff"){state.inventaire[dropId]=(state.inventaire[dropId]||0)+1;}else{if(!state.inventaire[dropId])state.inventaire[dropId]=[];state.inventaire[dropId].push({durabilité:dropItem.maxDurability});}}
    }
    if(Math.random()<loot.dropChance*0.5){
        const dropId=LOOT_TABLES["G"].possibleDrops[Math.floor(Math.random()*LOOT_TABLES["G"].possibleDrops.length)];
        const dropItem=boutiqueItems.find(i=>i.id===dropId);
        if(dropItem){drops.push(dropItem);if(dropItem.type==="potion"||dropItem.type==="buff"){state.inventaire[dropId]=(state.inventaire[dropId]||0)+1;}else{if(!state.inventaire[dropId])state.inventaire[dropId]=[];state.inventaire[dropId].push({durabilité:dropItem.maxDurability});}}
    }
    verifierTitres();
    pendingLoot={gold,xpBonus,drops,rang};
    quitterCombatMode(false);
    afficherLoot();
}

function afficherLoot() {
    if(!pendingLoot) return;
    const {gold,xpBonus,drops,rang}=pendingLoot;
    let html=`<div class="loot-grid"><div class="loot-item epic"><img src='images/coin.png' style='width:16px;height:16px;object-fit:contain;vertical-align:middle;'/> +${gold.toLocaleString()} Or</div><div class="loot-item">🔷 +${xpBonus} XP</div>`;
    if(drops.length>0){drops.forEach(d=>{html+=`<div class="loot-item rare" style="grid-column:1/-1;">🎁 ${d.nom} <span class="tier-${d.tier}">[${d.tier}]</span></div>`;});}
    else{html+=`<div class="loot-item" style="grid-column:1/-1;color:#6b7280;">Aucun équipement cette fois.</div>`;}
    html+=`</div>`;
    document.getElementById('lootContent').innerHTML=html;
    document.getElementById('lootPopup').style.display="block";
}

function fermerLoot() {
    document.getElementById('lootPopup').style.display="none";
    arreterTimerEnnemi();
    if(_cooldownRAF){cancelAnimationFrame(_cooldownRAF);_cooldownRAF=null;}
    pendingLoot=null; updateUI();
}

function expulserChasseurDonjon() {
    arreterTimerEnnemi();
    if(_cooldownRAF){cancelAnimationFrame(_cooldownRAF);_cooldownRAF=null;}
    if(!state.statsJeu) state.statsJeu={};
    state.statsJeu.defaites=(state.statsJeu.defaites||0)+1;
    verifierTitres();
    if (typeof ajouterEntreeJournal === 'function') {
        ajouterEntreeJournal("defaite", `Défaite dans un donjon Rang ${combatActuel?.rang||'?'} — -2 niveaux.`);
    }
    // Effet visuel défaite
    document.body.style.filter="saturate(0) brightness(0.3)";
    setTimeout(()=>{document.body.style.filter="";alert("🚨 Défaite ! Éjection d'urgence du Système.");},400);
    state.lvl=Math.max(1,state.lvl-2);
    state.hp=Math.floor(obtenirStatTotale('maxHp')*0.15);
    state.fatigue=Math.min(100,state.fatigue+25);
    quitterCombatMode(true);
}

function quitterCombatMode(avecUpdate=true) {
    const wasGuilde = combatActuel?.isBossGuilde;
    combatActuel=null;
    document.getElementById('portalDetailsBox').style.display="none";
    document.getElementById('combatOverlay').style.display="none";
    document.getElementById('combatLog').innerHTML="";
    document.getElementById('combatDungeonTitle').style.color='';
    const tz = document.getElementById('tutorielZone');
    if (tz) { tz.style.display='none'; tz.innerHTML=''; }
    const btnRetour = document.getElementById('btnRetourTutoriel');
    if (btnRetour) btnRetour.style.display = 'none';
    const bs = document.getElementById('biome-selector');
    const bm = document.getElementById('biome-map');
    if (bs) { bs.style.display='block'; renderBiomeSelector(); }
    if (bm && !wasGuilde) bm.style.display='none';
    if(avecUpdate) updateUI();
}

function renderCombatInventory() {
    const c=document.getElementById('combatInventoryContainer'); if(!c) return; c.innerHTML="";
    for(let id in state.inventaire){
        const item=boutiqueItems.find(i=>i.id===id);
        if(item&&item.type==="potion"&&state.inventaire[id]>0){
            c.innerHTML+=`<div class="item-card tier-${item.tier}" style="padding:5px;flex-direction:row;align-items:center;justify-content:space-between;">
                <span style="font-size:0.72em;">${item.nom} (${state.inventaire[id]})</span>
                <button class="btn btn-purple" style="font-size:0.62em;padding:3px 6px;" onclick="utiliserPotionEnCombat('${id}')">Boire</button>
            </div>`;
        }
    }
}

function utiliserPotionEnCombat(id) {
    consommerItem(id);
    const item=boutiqueItems.find(i=>i.id===id);
    if(item&&item.effect&&item.effect.hp>0) showHealFloat(item.effect.hp);
    if(!state.statsJeu) state.statsJeu={};
    state.statsJeu.potionsUtilisees=(state.statsJeu.potionsUtilisees||0)+1;
    actualiserCombatPlayerHp(); renderCombatInventory();
}

function afficherComboUI(count) {
    let el = document.getElementById('comboDisplay');
    if(!el) {
        el = document.createElement('div');
        el.id = 'comboDisplay';
        el.style.cssText = 'position:absolute;top:10px;right:12px;font-weight:900;letter-spacing:2px;pointer-events:none;transition:all 0.12s;z-index:50;';
        const scene = document.getElementById('combatScene');
        if(scene) scene.appendChild(el);
    }
    const labels = ['','×1.1','×1.2','×1.3','×1.4','×1.5 🔥'];
    const sizes  = ['','0.9em','1em','1.1em','1.25em','1.5em'];
    const colors = ['','#fb923c','#f97316','#ef4444','#dc2626','#fbbf24'];
    const glows  = [0, 10, 16, 22, 30, 45];
    const c = colors[count]||'#fb923c';
    const g = glows[count]||10;
    el.style.fontSize = sizes[count]||'1em';
    el.style.color = c;
    el.style.textShadow = `0 0 ${g}px ${c}, 0 0 ${g*2}px ${c}`;
    el.innerHTML = count >= 5
        ? `<span style="display:block;text-align:center;font-size:0.7em;opacity:0.8;letter-spacing:3px;">COMBO</span>${labels[count]}`
        : `<span style="display:block;text-align:center;font-size:0.65em;opacity:0.7;letter-spacing:3px;">COMBO</span>${labels[count]}`;
    el.style.transform='scale(1.5)';
    el.style.opacity='1';
    setTimeout(()=>{ el.style.transform='scale(1)'; }, 180);
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(()=>{ el.style.opacity='0'; _comboCount=0; }, 2800);
}

function masquerComboUI() {
    const el = document.getElementById('combatComboDisplay');
    if (el) el.innerHTML = '';
    if (combatActuel) combatActuel.combo = 0;
}

function afficherBonusElementaire(element) {
    const scene = document.getElementById('combatScene'); if (!scene) return;
    const el = document.createElement('div');
    el.className = 'element-bonus-flash';
    const color = ELEMENT_COLORS[element] || '#fff';
    const emoji = ELEMENT_EMOJIS[element] || '✨';
    el.style.cssText = `position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:60;pointer-events:none;`;
    el.innerHTML = `<div style="background:${color}22;border:2px solid ${color};border-radius:12px;padding:8px 18px;font-size:1.1em;font-weight:bold;color:${color};text-shadow:0 0 12px ${color};animation:elementFlash 0.8s ease forwards;">
        ${emoji} FAIBLESSE ! ×1.25
    </div>`;
    scene.appendChild(el);
    setTimeout(() => el.remove(), 900);}

// ── BIOMES — sélecteur ──
function renderBiomeSelector() {
    const container = document.getElementById('biome-list');
    if (!container) return;
    const RANGS = ["G","F","E","D","C","B","A","S","SS","SSS"];
    container.innerHTML = '';
    BIOMES.forEach(b => {
        const locked = (state.rankIndex||0) < b.rangReqIndex;
        const reqRang = RANGS[b.rangReqIndex];
        const card = document.createElement('div');
        card.style.cssText = `border:1px solid ${locked?'rgba(255,255,255,0.08)':b.couleur+'55'};border-radius:12px;padding:14px;background:${locked?'rgba(255,255,255,0.02)':'rgba(0,0,0,0.3)'};display:flex;align-items:center;gap:12px;${locked?'opacity:0.45':''}`;
        card.innerHTML = `
            <div style="font-size:2.2em;flex-shrink:0;">${b.emoji}</div>
            <div style="flex:1;">
                <div style="font-weight:800;font-size:0.92em;color:${locked?'#64748b':b.couleur};">${b.nom}</div>
                <div style="font-size:0.72em;color:#6b7280;margin-top:2px;">${b.desc}</div>
                ${locked?`<div style="font-size:0.68em;color:#ef4444;margin-top:4px;">🔒 Débloqué au Rang ${reqRang}</div>`:''}
            </div>
            ${!locked?`<button onclick="entrerBiome('${b.id}')" style="background:${b.couleur};color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:800;font-size:0.78em;cursor:pointer;white-space:nowrap;">Y aller →</button>`:'<div style="font-size:1.4em;">🔒</div>'}
        `;
        container.appendChild(card);
    });

    // ── CARTE BOSS DE GUILDE ──
    const bossLocked = (state.rankIndex||0) < BOSS_GUILDE.rangReqIndex;
    const bossCard = document.createElement('div');
    bossCard.style.cssText = `border:1px solid ${bossLocked?'rgba(255,255,255,0.08)':'#ef4444'};border-radius:12px;padding:14px;background:${bossLocked?'rgba(255,255,255,0.02)':'rgba(30,0,0,0.4)'};display:flex;align-items:center;gap:12px;margin-top:6px;${bossLocked?'opacity:0.45':'box-shadow:0 0 25px rgba(239,68,68,0.6),0 0 60px rgba(239,68,68,0.25),0 0 100px rgba(239,68,68,0.1),inset 0 0 25px rgba(239,68,68,0.08);animation:bossGlow 2s ease-in-out infinite alternate;'}`;
    bossCard.innerHTML = `
        <div style="font-size:2.2em;flex-shrink:0;">${BOSS_GUILDE.emoji}</div>
        <div style="flex:1;">
            <div style="font-weight:800;font-size:0.92em;color:${bossLocked?'#64748b':'#ef4444'};text-shadow:${bossLocked?'none':'0 0 8px #ef4444'};">${BOSS_GUILDE.nom}</div>
            <div style="font-size:0.72em;color:#6b7280;margin-top:2px;">${BOSS_GUILDE.desc}</div>
            ${bossLocked?`<div style="font-size:0.68em;color:#ef4444;margin-top:4px;">🔒 Débloqué au Rang ${["G","F","E","D","C","B","A","S","SS","SSS"][BOSS_GUILDE.rangReqIndex]}</div>`:''}
        </div>
        ${!bossLocked?`<button onclick="entrerDonjonGuilde()" style="background:linear-gradient(135deg,#7f1d1d,#ef4444);color:#fff;border:1px solid #ef4444;border-radius:8px;padding:8px 14px;font-weight:800;font-size:0.78em;cursor:pointer;white-space:nowrap;box-shadow:0 0 12px #ef444466;">Y aller →</button>`:'<div style="font-size:1.4em;">🔒</div>'}
    `;
    container.appendChild(bossCard);
}

function entrerBiome(id) {
    if (id === 'tutoriel') {
        biomeActif = 'tutoriel';
        const portalTutoriel = {
            id:'tutoriel_combat', rang:'G',
            mana:0, nbEnnemis:1,
            instab:0, instabLabel:'Stable',
            zone:'foret', isTutoriel:true
        };
        initialiserDonjonInstance(portalTutoriel);
        renderTutorielZone();
        const btnRetour = document.getElementById('btnRetourTutoriel');
        if (btnRetour) btnRetour.style.display = 'inline-block';
        return;
    }
    biomeActif = id;
    const b = BIOMES.find(x=>x.id===id);
    document.getElementById('biome-selector').style.display='none';
    document.getElementById('biome-map').style.display='block';
    document.getElementById('biome-map-title').textContent = `[ ${b.nom.toUpperCase()} ]`;
    // Régénérer les portails avec les taux du biome
    state.portails = state.portails.filter(p=>p.id==="portail_du_roi");
    const nouveaux = _creerPortails(PORTAIL_MIN + Math.floor(Math.random()*(PORTAIL_MAX-PORTAIL_MIN+1)));
    state.portails.push(...nouveaux);
    const map = document.getElementById('mapContent');
    map.innerHTML = '';
    map.style.background = b.bgColor;
    genererDecorsForet();
    renderPortailsCarte();
    sauvegarder();
}

function retourBiomes() {
    biomeActif = null;
    document.getElementById('biome-map').style.display='none';
    document.getElementById('biome-selector').style.display='block';
    renderBiomeSelector();
}

function entrerDonjonGuilde() {
    if(state.fatigue>=100){alert("Fatigue maximale ! Reposez-vous."); return;}
    const RANGS = ["G","F","E","D","C","B","A","S","SS","SSS"];
    const rang = RANGS[Math.min(9, state.rankIndex||0)];
    const instabMult = BOSS_GUILDE.instabMult;
    const nbEtages = BOSS_GUILDE.nbEtages;
    document.getElementById('biome-selector').style.display='none';

    // Générer de nouveaux étages (utilisés seulement si pas de boss existant)
    const genererTousEtages = () => {
        const etages = [];
        for (let e = 1; e <= nbEtages; e++) {
            const nbEnnemis = e === nbEtages ? 1 : 2 + Math.floor(Math.random()*4);
            const pool = ENEMY_DATABASE[rang] || ENEMY_DATABASE["G"];
            const vague = [];
            for (let i = 0; i < nbEnnemis; i++) {
                const base = pool[Math.floor(Math.random()*pool.length)];
                const isBoss = (e === nbEtages && i === 0);
                const isMiniBoss = (!isBoss && i === nbEnnemis-1 && e >= 5 && e % 5 === 0);
                const hpMult = isBoss ? 5 : isMiniBoss ? 2.5 : 1;
                const atqMult = isBoss ? 3 : isMiniBoss ? 2 : 1;
                const scaleMult = 1 + (e-1)*0.3;
                vague.push({
                    nom: isBoss ? `💀 [BOSS DE GUILDE] ${base.nom}` : isMiniBoss ? `⚡ [GARDIEN] ${base.nom}` : base.nom,
                    hp: Math.floor(base.hp * scaleMult * hpMult * instabMult),
                    maxHp: Math.floor(base.maxHp * scaleMult * hpMult * instabMult),
                    type: base.type, elementType: (FAIBLESSES_DB[base.sprite]?.type || "physique"),
                    color: isBoss ? '#ef4444' : base.color, sprite: base.sprite,
                    degats: Math.floor(base.degats * scaleMult * atqMult * instabMult),
                    xpVal: Math.floor(base.xpVal * scaleMult * (isBoss?5:isMiniBoss?2.5:1)),
                    abilities: [...base.abilities], isBoss, isMiniBoss,
                    statusEffects:{poison:0,stun:0,rage:0}, poisonDmg:0
                });
            }
            etages.push(vague);
        }
        return etages;
    };

    const etagesData = genererTousEtages().map(etage =>
        etage.map(e => ({ nom:e.nom, hp:e.hp, maxHp:e.maxHp, mort:false, sprite:e.sprite, isBoss:e.isBoss, isMiniBoss:e.isMiniBoss }))
    );

    window.creerOuChargerBossGuilde(etagesData).then(existingData => {
        // Si boss existant : reconstruire depuis etagesData sauvegardé
        const sourceEtages = existingData?.etagesData || etagesData;
        const tousEtages = sourceEtages.map((etage, eIdx) =>
            etage.map((saved, iIdx) => {
                const base = ENEMY_DATABASE[rang]?.find(b => b.sprite === saved.sprite) || (ENEMY_DATABASE[rang]||ENEMY_DATABASE["G"])[0];
                const scaleMult = 1 + eIdx*0.3;
                const hpMult = saved.isBoss ? 5 : saved.isMiniBoss ? 2.5 : 1;
                const atqMult = saved.isBoss ? 3 : saved.isMiniBoss ? 2 : 1;
                // HP depuis ennemis sauvegardés
                const hpSaved = existingData?.ennemis?.[`e${eIdx}_i${iIdx}`];
                const hp = hpSaved ? (hpSaved.mort ? 0 : hpSaved.hp) : saved.hp;
                const mort = hpSaved ? !!hpSaved.mort : false;
                return {
                    nom: saved.nom,
                    hp, maxHp: saved.maxHp,
                    type: base.type, elementType: (FAIBLESSES_DB[saved.sprite]?.type || "physique"),
                    color: saved.isBoss ? '#ef4444' : base.color, sprite: saved.sprite,
                    degats: Math.floor(base.degats * scaleMult * atqMult * instabMult),
                    xpVal: Math.floor(base.xpVal * scaleMult * (saved.isBoss?5:saved.isMiniBoss?2.5:1)),
                    abilities: [...base.abilities], isBoss: saved.isBoss, isMiniBoss: saved.isMiniBoss,
                    statusEffects:{poison:0,stun:0,rage:0}, poisonDmg:0, _mort: mort
                };
            })
        );

        const vagues = [];
        tousEtages.forEach((etageVagues, eIdx) => {
            if (eIdx > 0) vagues.push({ _etageMarker: true, etage: eIdx+1, nbEtages });
            etageVagues.forEach((v,iIdx) => { v._etageIdx = eIdx; v._ennemiIdx = iIdx; vagues.push(v); });
        });

        let firstAlive = 0;
        while (firstAlive < vagues.length && (vagues[firstAlive]._mort || vagues[firstAlive]._etageMarker)) firstAlive++;

        state.mana = obtenirManaMax();
        combatActuel = {
            portalId:'boss_guilde', rang, ennemis:vagues, indexActuel:firstAlive,
            tourVerrouille:false, esquiveActive:false, playerPoison:0, manaShield:0,
            nbEtages, etageActuel:1, hpSauvegardeEntreEtages: state.hp,
            compteurCoupsGuerrier:0, isBossGuilde:true
        };
        document.getElementById('combatOverlay').style.display="block";
        document.getElementById('combatDungeonTitle').innerText=`[ 💀 BOSS DE GUILDE — ÉTAGE 1/${nbEtages} ]`;
        document.getElementById('combatDungeonTitle').style.color='#ef4444';
        actualiserBoutonCompetence();
        chargerVagueEnnemi(); actualiserCombatPlayerHp(); actualiserBarreMana(); renderCombatInventory();
        window.initBossGuildeListener();
    });
}

function actualiserBoutonsPotions() {
    const slots = state.slotsPotion || [null, null, null, null];
    slots.forEach((s, i) => {
        const btn = document.getElementById(`btnSlotPotion${i}`);
        if (!btn) return;
        if (s && s.id) {
            const item = [...boutiqueItems, ...CRAFT_ITEMS].find(x => x.id === s.id);
            const qte = typeof state.inventaire[s.id] === 'number' ? state.inventaire[s.id] : 0;
            state.slotsPotion[i].qte = qte;
            if (qte > 0) {
                btn.innerHTML = `${item?.svg ? '' : '🧪'}<span style="font-size:0.85em;">${item?.nom||'Potion'}</span><br><span style="color:#10b981;">×${qte}</span>`;
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
            } else {
                btn.innerHTML = `🧪<br><span style="color:#ef4444;">Vide</span>`;
                btn.style.opacity = '0.4';
                btn.style.pointerEvents = 'none';
            }
        } else {
            btn.innerHTML = `🧪<br>Vide`;
            btn.style.opacity = '0.4';
            btn.style.pointerEvents = 'none';
        }
    });
    actualiserBoutonFamilier();
}

function utiliserSlotPotion(slotIndex) {
    if (!combatActuel) return;
    const slot = (state.slotsPotion || [])[slotIndex];
    if (!slot || !slot.id) return;
    const item = [...boutiqueItems, ...CRAFT_ITEMS].find(x => x.id === slot.id);
    if (!item || !item.effect) return;
    const qte = typeof state.inventaire[slot.id] === 'number' ? state.inventaire[slot.id] : 0;
    if (qte <= 0) return;
    if (item.effect.hp) {
        state.hp = Math.min(obtenirStatTotale('maxHp'), state.hp + item.effect.hp);
        actualiserCombatPlayerHp();
        showHealFloat(item.effect.hp);
        logCombat(`<span class="log-heal">🧪 ${item.nom} — +${item.effect.hp} PV.</span>`);
    }
    if (item.effect.fatigue) {
        state.fatigue = Math.max(0, state.fatigue + item.effect.fatigue);
        logCombat(`<span class="log-heal">🧪 ${item.nom} — fatigue ${item.effect.fatigue}.</span>`);
    }
    state.inventaire[slot.id]--;
    if (state.inventaire[slot.id] <= 0) delete state.inventaire[slot.id];
    actualiserBoutonsPotions();
    sauvegarder();
}

function actualiserBoutonFamilier() {
    const btn = document.getElementById('btnFamilier');
    if (!btn) return;
    const fam = FAMILIERS_DB?.find(f => f.id === state.familierEquipe);
    if (fam) {
        const manaOk = (state.mana || 0) >= fam.mp;
        btn.innerHTML = `${fam.emoji}<br><span style="font-size:0.8em;">${fam.mp}MP</span>`;
        btn.style.opacity = manaOk ? '1' : '0.4';
        btn.style.pointerEvents = manaOk ? 'auto' : 'none';
        btn.style.borderColor = fam.couleur;
        btn.style.color = fam.couleur;
    } else {
        btn.innerHTML = `👾<br>Invoc.`;
        btn.style.opacity = '0.4';
        btn.style.pointerEvents = 'none';
    }
}

let _familierInterval = null;

function invoquerFamilier() {
    if (!combatActuel) return;
    const fam = FAMILIERS_DB?.find(f => f.id === state.familierEquipe);
    if (!fam) return;
    if ((state.mana || 0) < fam.mp) { logCombat(`<span class="log-block">💧 Mana insuffisant.</span>`); return; }
    state.mana -= fam.mp;
    actualiserBarreMana();
    logCombat(`<span style="color:${fam.couleur};font-weight:bold;">${fam.emoji} ${fam.nom} invoqué ! (${fam.duree}s)</span>`);
    if (_familierInterval) clearInterval(_familierInterval);
    const btn = document.getElementById('btnFamilier');
    if (btn) { btn.style.opacity = '0.4'; btn.style.pointerEvents = 'none'; }
    _familierInterval = setInterval(() => {
        if (!combatActuel) { clearInterval(_familierInterval); _familierInterval = null; return; }
        const ennemi = combatActuel.ennemis[combatActuel.indexActuel];
        if (!ennemi || ennemi.hp <= 0) return;
        ennemi.hp = Math.max(0, ennemi.hp - fam.degats);
        actualiserBarreEnnemi();
        showDamageFloat(fam.degats, fam.couleur, false, false, false);
        logCombat(`<span style="color:${fam.couleur};">${fam.emoji} ${fam.nom} frappe — ${fam.degats} dégâts !</span>`);
        if (ennemi.hp <= 0) { clearInterval(_familierInterval); _familierInterval = null; infligerMortEnnemi(); }
    }, fam.interval * 1000);
    setTimeout(() => {
        if (_familierInterval) { clearInterval(_familierInterval); _familierInterval = null; }
        logCombat(`<span style="color:#6b7280;">${fam.emoji} ${fam.nom} disparaît.</span>`);
        actualiserBoutonFamilier();
    }, fam.duree * 1000);
}

function renderTutorielZone() {
    const zone = document.getElementById('tutorielZone');
    if (!zone) return;
    zone.style.display = 'block';
    const classe = state.classe || 'guerrier';
    const configClasse = {
        guerrier: { ligne1:['arme','armure','bouclier','gants'],   ligne2:['potion','potion','potion','amulette'] },
        assassin: { ligne1:['arme','armure','boucles','anneau'],   ligne2:['potion','potion','potion','amulette'] },
        mage:     { ligne1:['arme','armure','familier','anneau'],  ligne2:['potion','potion','potion','amulette'] },
    };
    const icons = {arme:'⚔️',armure:'🛡️',bouclier:'🔰',anneau:'💍',gants:'🥊',boucles:'👂',amulette:'📿',familier:'🐉',potion:'🧪'};

    let html = `<div style="display:flex;gap:6px;margin-bottom:8px;">`;
    ['guerrier','assassin','mage'].forEach(c => {
        const actif = c === classe;
        const labels = {guerrier:'⚔️ Guerrier', assassin:'🗡️ Assassin', mage:'🔮 Mage'};
        html += `<button onclick="changerClasseTutoriel('${c}')" style="flex:1;padding:5px;border-radius:8px;border:1px solid ${actif?'#f59e0b':'#374151'};background:${actif?'#1c1200':'#0a0d18'};color:${actif?'#f59e0b':'#6b7280'};font-size:0.7em;font-weight:bold;cursor:pointer;">${labels[c]}</button>`;
    });
    html += `</div>`;

    const cfg = configClasse[classe];
    const renderLigne = (slots) => {
        let r = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:6px;">`;
        let potionIdx = 0;
        slots.forEach(slot => {
            if (slot === 'potion') {
                const i = potionIdx++;
                const sid = state.slotsPotion?.[i];
                const pItem = sid && typeof _allItems === 'function' ? _allItems().find(x=>x.id===sid) : null;
                r += `<div style="background:#111827;border:1px solid ${pItem?'#a855f744':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:54px;">
                    <div style="font-size:16px;">${pItem?(pItem.svg||'🧪'):'🧪'}</div>
                    <div style="font-size:9px;color:#6b7280;">${pItem?pItem.nom:'Vide'}</div>
                </div>`;
            } else if (slot === 'familier') {
                const fam = state.familierActif && typeof _allItems === 'function' ? _allItems().find(x=>x.id===state.familierActif) : null;
                r += `<div style="background:#111827;border:1px solid ${fam?'#a855f744':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:54px;">
                    <div style="font-size:16px;">${fam?(fam.svg||'🐉'):'🐉'}</div>
                    <div style="font-size:9px;color:#6b7280;">${fam?fam.nom:'Familier'}</div>
                </div>`;
            } else {
                const eq = state.equipped[slot];
                const item = eq && typeof _allItems === 'function' ? _allItems().find(i=>i.id===eq.id) : null;
                r += `<div style="background:#111827;border:1px solid ${item?'#f59e0b44':'#1f2937'};border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:54px;">
                    <div style="font-size:16px;">${item?(item.svg||icons[slot]):icons[slot]}</div>
                    <div style="font-size:9px;color:#6b7280;">${slot}</div>
                </div>`;
            }
        });
        r += `</div>`;
        return r;
    };

    html += renderLigne(cfg.ligne1);
    html += renderLigne(cfg.ligne2);
    zone.innerHTML = html;
}

function changerClasseTutoriel(classe) {
    if (typeof changerClasse === 'function') changerClasse(classe);
    renderTutorielZone();
    adapterBoutonsPourClasse();
    if (typeof actualiserBoutonCompetence === 'function') actualiserBoutonCompetence();
}