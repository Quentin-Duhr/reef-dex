// Reef Dex – app web hors-ligne, d'après la maquette (Carte, Explorer, Fiche, Identifier, Collection, Réglages)
const $=s=>document.querySelector(s);
const ORDER=['CR','EN','VU','NT','LC'];
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('reefdex.'+k))??d}catch(e){return d}},set:(k,v)=>localStorage.setItem('reefdex.'+k,JSON.stringify(v))};
// vus : { id: 'AAAA-MM-JJ' }
let vus=store.get('vus2',null);
if(!vus){vus={};(store.get('vus',[])||[]).forEach(id=>vus[id]='')}
const saveVus=()=>store.set('vus2',vus);
const today=()=>new Date().toISOString().slice(0,10);
function toggleVu(id){if(vus[id]!==undefined)delete vus[id];else vus[id]=today();saveVus()}

const TXT={
fr:{reg:{pf:['Polynésie française','en Polynésie'],to:['Tonga','à Tonga']},
 iucn:{CR:'En danger critique',EN:'En danger',VU:'Vulnérable',NT:'Quasi menacé',LC:'Préoccupation mineure'},
 rarete:['','Commun','Assez commun','Peu observé'],
 choose:'Choisir une région',where:'Où as-tu nagé ?',dom:'Domaines marins',eco:'Écorégions',east:'Indo-Pacifique oriental',central:'Indo-Pacifique central',
 others:'Autres domaines marins',west:'Indo-Pacifique occidental',atl:'Atlantique tropical',soon:'bientôt',species:'espèces',mapSrc:'Fond de carte : Natural Earth',
 hawaii:'Hawaï',fiji:'Fidji',nc:'Nouvelle-Calédonie',
 explore:'Explorer',changeReg:'Changer de région',corals:'Coraux',fish:'Poissons',soonT:'BIENTÔT',
 countLine:(a,b)=>`${a} CARTES · ${b} COLLECTÉES`,search:'Rechercher une espèce',sort:'Trier',
 sorts:{famille:'Famille',nom:'Nom',rarete:'Rareté',vues:'Vues'},none:'Aucun corail',
 fishTxt:r=>`Les poissons ${r} arrivent bientôt, avec leurs juvéniles, mâles, femelles et phases de couleur.`,
 identify:'Identifier',collection:'Ma collection',
 side:'VUE DE CÔTÉ',polyps:'POLYPES ×10',polypTxt:"Chaque petit point est un polype, un animal d'environ 1 mm. Le jour, ses tentacules restent souvent rentrés ; la nuit, il les déploie pour se nourrir.",close:'Fermer',
 genus:'GENRE',iucnSuf:' (UICN)',mostThreat:'espèce la plus menacée',noIucn:'Statut UICN non évalué',
 disc:'Découverte',exp:'Expert',rec:'Le reconnaître',ou:'Où le voir',know:'Le savais-tu ?',grp:'Espèces regroupées sur cette carte',one:'Espèce',
 obs:n=>`${n} observation${n>1?'s':''}`,notEval:'non évalué',conf:'Confusions',
 note:'Textes rédigés à partir de sources générales, pas encore vérifiés par un spécialiste. Statuts : Liste rouge UICN.',
 collected:'Collectée',saw:'Je l’ai vu',photos:'Photos',colony:'colonie',polypW:'polypes',
 steps:[{t:'À quoi ressemblait-il ?',s:'Choisis la forme générale de la colonie.',n:'Suivant : la surface'},{t:'Et de près ?',s:'Regarde la surface : qu’est-ce qui ressemble le plus ?',n:'Suivant : la couleur'},{t:'De quelle couleur ?',s:'Les coraux changent beaucoup : choisis la plus proche.',n:'Voir les espèces'}],
 step:(i)=>`ÉTAPE ${i} SUR 3`,cand:n=>`${n} CARTE${n>1?'S':''} POSSIBLE${n>1?'S':''}`,choose1:'Choisis une réponse',
 result:'RÉSULTAT',resT:n=>n?`${n} ${n>1?"coraux possibles":"corail possible"}`:'Aucun corail trouvé',resS:n=>n?'Compare avec ce que tu as vu, puis choisis.':'Essaie avec « Je ne sais pas » à une étape.',
 thisOne:'C’est celui-là',added:'AJOUTÉ À TA COLLECTION',addedTxt:'Il apparaît maintenant en couleur dans ta collection.',seeCol:'Voir ma collection',again:'Identifier un autre corail',back:'Retour',
 opts:{table:'Table',branches:'Branches',chou:'Chou-fleur',boule:'Boule',plaques:'Plaques',croute:'Encroûtant',colonnes:'Colonnes',champi:'Champignon',sais:'Je ne sais pas',
  tubes:'Petits tubes',verrues:'Verrues',lisse:'Lisse',sillons:'Sillons',crateres:'Cratères',brun:'Brun',vert:'Vert',rose:'Rose, violet',bleu:'Bleu',creme:'Crème, jaune'},
 myCol:'MA COLLECTION',ofSp:(a,b)=>`${a} sur ${b} coraux`,b1:'Premier corail',b2:'5 coraux en une sortie',b3:r=>`Maître ${r=='to'?'de Tonga':'de la Polynésie'}`,coraux:'CORAUX',
 settings:'Réglages',lang:'LANGUE',moreLang:'Autres langues',latin:'Les noms scientifiques restent en latin, quelle que soit la langue.',
 data:'MES DONNÉES',dataTxt:'Ta collection est enregistrée sur ce téléphone uniquement.',erase:'Effacer ma collection',eraseQ:'Effacer toute la collection ?',
 src:'SOURCES',srcTxt:'Observations et photos : iNaturalist (auteurs cités sur chaque fiche). Liste de Tonga complétée avec le guide de terrain NOAA des coraux de Tonga (2020). Statuts : Liste rouge UICN. Fond de carte : Natural Earth. Textes : version de travail, à vérifier par des spécialistes.'},
en:{reg:{pf:['French Polynesia','in French Polynesia'],to:['Tonga','in Tonga']},
 iucn:{CR:'Critically endangered',EN:'Endangered',VU:'Vulnerable',NT:'Near threatened',LC:'Least concern'},
 rarete:['','Common','Fairly common','Rarely seen'],
 choose:'Choose a region',where:'Where did you swim?',dom:'Marine realms',eco:'Ecoregions',east:'Eastern Indo-Pacific',central:'Central Indo-Pacific',
 others:'Other marine realms',west:'Western Indo-Pacific',atl:'Tropical Atlantic',soon:'soon',species:'species',mapSrc:'Base map: Natural Earth',
 hawaii:'Hawaii',fiji:'Fiji',nc:'New Caledonia',
 explore:'Explore',changeReg:'Change region',corals:'Corals',fish:'Fish',soonT:'SOON',
 countLine:(a,b)=>`${a} CARDS · ${b} COLLECTED`,search:'Search a species',sort:'Sort',
 sorts:{famille:'Family',nom:'Name',rarete:'Rarity',vues:'Seen'},none:'No coral',
 fishTxt:r=>`Fish ${r} are coming soon, with juveniles, males, females and colour phases.`,
 identify:'Identify',collection:'My collection',
 side:'SIDE VIEW',polyps:'POLYPS ×10',polypTxt:'Each small dot is a polyp, an animal about 1 mm across. By day its tentacles are often withdrawn; at night it spreads them to feed.',close:'Close',
 genus:'GENUS',iucnSuf:' (IUCN)',mostThreat:'most threatened species',noIucn:'IUCN status not evaluated',
 disc:'Discover',exp:'Expert',rec:'How to recognise it',ou:'Where to see it',know:'Did you know?',grp:'Species grouped on this card',one:'Species',
 obs:n=>`${n} observation${n>1?'s':''}`,notEval:'not evaluated',conf:'Look-alikes',
 note:'Texts written from general sources, not yet checked by a specialist. Status: IUCN Red List.',
 collected:'Collected',saw:'I saw it',photos:'Photos',colony:'colony',polypW:'polyps',
 steps:[{t:'What did it look like?',s:'Pick the overall shape of the colony.',n:'Next: the surface'},{t:'And up close?',s:'Look at the surface: what is the closest match?',n:'Next: the colour'},{t:'What colour?',s:'Corals vary a lot: pick the closest.',n:'See the species'}],
 step:(i)=>`STEP ${i} OF 3`,cand:n=>`${n} POSSIBLE CARD${n>1?'S':''}`,choose1:'Pick an answer',
 result:'RESULT',resT:n=>n?`${n} possible coral${n>1?'s':''}`:'No coral found',resS:n=>n?'Compare with what you saw, then choose.':'Try "I don\'t know" at one of the steps.',
 thisOne:'That’s the one',added:'ADDED TO YOUR COLLECTION',addedTxt:'It now shows in colour in your collection.',seeCol:'See my collection',again:'Identify another coral',back:'Back',
 opts:{table:'Table',branches:'Branches',chou:'Cauliflower',boule:'Dome',plaques:'Plates',croute:'Encrusting',colonnes:'Columns',champi:'Mushroom',sais:'I don’t know',
  tubes:'Small tubes',verrues:'Warts',lisse:'Smooth',sillons:'Grooves',crateres:'Craters',brun:'Brown',vert:'Green',rose:'Pink, purple',bleu:'Blue',creme:'Cream, yellow'},
 myCol:'MY COLLECTION',ofSp:(a,b)=>`${a} of ${b} corals`,b1:'First coral',b2:'5 corals in one outing',b3:r=>`Master of ${r=='to'?'Tonga':'Polynesia'}`,coraux:'CORALS',
 settings:'Settings',lang:'LANGUAGE',moreLang:'More languages',latin:'Scientific names stay in Latin, whatever the language.',
 data:'MY DATA',dataTxt:'Your collection is stored on this phone only.',erase:'Erase my collection',eraseQ:'Erase the whole collection?',
 src:'SOURCES',srcTxt:'Observations and photos: iNaturalist (authors credited on each card). Tonga list completed with the NOAA field guide to the corals of Tonga (2020). Status: IUCN Red List. Base map: Natural Earth. Texts: working version, to be checked by specialists.'}};
let lang=store.get('lang',(navigator.language||'fr').startsWith('fr')?'fr':'en'),t=TXT[lang];
let reg=store.get('reg','pf');
let L=[];
function build(){L=DEX.filter(d=>d.regs.includes(reg)).map((d,i)=>{const sp=d.sp.filter(s=>s.reg.includes(reg)),tr=lang=='en'?d.en:d;
  return {...d,n:i+1,sp,nom:tr.fr,tx:tr.t,genus:sp[0].n.split(' ')[0],iucn:ORDER.find(c=>sp.some(s=>s.iucn==c))||null,rare:4-d.rar[reg]}})}
build();
document.documentElement.lang=lang;
let st={cat:'coraux',view:store.get('view','grille'),sort:'famille',q:'',tab:'d',zoom:false,step:0,ans:{},done:null};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pic=(d,cls='')=>`<img src="${d.img}" class="${cls} ${d.vig?'vig':''}" alt="" loading="lazy">`;
const dots=(n,cls='rd')=>`<span class="${cls}">${[1,2,3].map(k=>`<b class="${k<=n?'on':''}"></b>`).join('')}</span>`;
const nSeen=()=>L.filter(d=>vus[d.id]!==undefined).length;
const IC={map:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.6" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>',
 back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 chev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 search:c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`,
 grid:c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>`,
 list:c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>`,
 check:c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
 gear:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
 close:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
function nav(on){const a=(h,k,lbl,svg)=>`<a href="#${h}" class="${on==k?'on':''}">${svg(on==k?'#EDEDED':'#8A8A8A')}${lbl}</a>`;
 return `<nav class="nav">${a('explorer','ex',t.explore,c=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>`)}
 ${a('identifier','id',t.identify,c=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`)}
 ${a('collection','col',t.collection,IC.grid)}</nav>`}

/* ---------- Carte ---------- */
const W=390,H=329,MINW=24;
const PX=(lon,lat)=>[231.2+((lon<0?lon+360:lon)-178)*2.785,153.2-lat*2.785];
const TONGA=[[-175.2,-21.15,1.4],[-174.93,-21.37,.9],[-174.35,-19.8,.8],[-174.8,-20.25,.6],[-173.98,-18.65,1.1],[-174.65,-18.8,.5],[-175.07,-19.75,.6],[-173.78,-15.97,.6],[-175.63,-15.6,.6]];
const MARK=[[-157.5,20.5,'hawaii','start'],[147,-18,null,'end','Grande Barrière','Great Barrier Reef'],[165.5,-21.3,'nc','end'],[178,-17.8,'fiji','end'],[124,-2,null,'start','Triangle de corail','Coral Triangle']];
const REGS={pf:{box:[306,168,68,72],view:[290,160,100],eco:[[313,201,'SOCIÉTÉ','SOCIETY','end'],[341,194,'TUAMOTU','TUAMOTU','start'],[353,178,'MARQUISES','MARQUESAS','start'],[314,221,'AUSTRALES','AUSTRAL','end'],[365,222,'GAMBIER','GAMBIER','start']]},
 to:{box:[238,192,26,32],view:[226,184,48],eco:[[246,204,'VAVA’U','VAVA’U','end'],[246,209,'HA’APAI','HA’APAI','end'],[252,214,'TONGATAPU','TONGATAPU','start'],[247,197,'NIUAS','NIUAS','end']]}};
let mv={vx:0,vy:0,vw:W},drag=null;
function setView(vx,vy,vw){vw=Math.max(MINW,Math.min(W,vw));const vh=vw*H/W;mv={vx:Math.max(0,Math.min(W-vw,vx)),vy:Math.max(0,Math.min(H-vh,vy)),vw};drawMap()}
function zoomAt(px,py,f){const nw=Math.max(MINW,Math.min(W,mv.vw/f)),k=nw/mv.vw;setView(px-(px-mv.vx)*k,py-(py-mv.vy)*k,nw)}
function mapSvg(){const {vx,vy,vw}=mv,vh=vw*H/W,f=vw/W,r=n=>Math.round(n*100)/100,z=vw<=160;
 const tdots=TONGA.map(([lo,la,s])=>{const [x,y]=PX(lo,la);s*=.45;return `M${r(x-s/2)} ${r(y)}a${r(s/2)} ${r(s/2)} 0 1 0 ${r(s)} 0a${r(s/2)} ${r(s/2)} 0 1 0 ${r(-s)} 0`}).join('');
 const box=(k,lbl,lx,ly,an='middle')=>{const [x,y,w,h]=REGS[k].box,on=reg==k;return `<g data-reg="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k=='to'?8:14}" style="fill:rgba(237,237,237,${on?.1:.04});stroke:#EDEDED;stroke-width:1px;stroke-dasharray:3 3;vector-effect:non-scaling-stroke;opacity:${on?1:.6}"/>
  ${z?REGS[k].eco.map(e=>`<text x="${e[0]}" y="${e[1]}" text-anchor="${e[4]}" style="font-family:var(--mono);font-size:${r(8*f)}px;letter-spacing:.08em;fill:#BDBDBD">${lang=='en'?e[3]:e[2]}</text>`).join(''):''}
  <text x="${lx}" y="${r(ly-6*f)}" text-anchor="${z?'middle':an}" style="font-size:${r(11*f)}px;font-weight:600;fill:#EDEDED">${t.reg[k][0]}</text></g>`};
 return `<svg viewBox="${r(vx)} ${r(vy)} ${r(vw)} ${r(vh)}" width="390" height="329" role="img" aria-label="${t.choose}">
 <rect x="-400" y="-400" width="1200" height="1200" fill="#000"/>
 <path d="M13.9 0V329M69.6 0V329M125.4 0V329M181.1 0V329M236.8 0V329M292.5 0V329M348.2 0V329M0 41.8H390M0 97.5H390M0 153.2H390M0 208.9H390M0 264.6H390M0 320.4H390" style="stroke:#121212;stroke-width:1px;vector-effect:non-scaling-stroke"/>
 <path d="M0 101.5H390M0 231.5H390" style="stroke:#222;stroke-width:1px;stroke-dasharray:3 4;vector-effect:non-scaling-stroke"/>
 <path d="${MAP_LAND}" style="fill:#161616;stroke:#3C3C3C;stroke-width:.6px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>
 ${MARK.map(([lo,la,k,a,fr,en])=>{const [x,y]=PX(lo,la);return `<circle cx="${r(x)}" cy="${r(y)}" r="${r(3*f)}" fill="#5A5A5A"/><text x="${r(x+(a=='start'?6:-6)*f)}" y="${r(y+3*f)}" text-anchor="${a}" style="font-size:${r(9*f)}px;fill:#8A8A8A">${k?t[k]:(lang=='en'?en:fr)}</text>`}).join('')}
 <text x="330" y="262" text-anchor="middle" style="font-family:var(--mono);font-size:${r(8*f)}px;letter-spacing:.1em;fill:#5A5A5A">${t.east.toUpperCase()}</text>
 <text x="150" y="262" text-anchor="middle" style="font-family:var(--mono);font-size:${r(8*f)}px;letter-spacing:.1em;fill:#5A5A5A">${t.central.toUpperCase()}</text>
 <path d="${MAP_FP}" style="fill:#EDEDED;stroke:#EDEDED;stroke-width:.8px;vector-effect:non-scaling-stroke"/>
 <path d="${tdots}" style="fill:#EDEDED"/>
 ${box('pf','',z?340:375,168,'end')}${box('to','',251,192)}</svg>`}
function drawMap(){const m=$('#mapw');if(!m)return;m.innerHTML=mapSvg();$('#maplvl').textContent=(mv.vw<=160?t.eco:t.dom).toUpperCase();bindMap()}
function bindMap(){const s=$('#mapw svg');
 const loc=e=>{const b=s.getBoundingClientRect();return [mv.vx+(e.clientX-b.left)/b.width*mv.vw,mv.vy+(e.clientY-b.top)/b.height*(mv.vw*H/W)]};
 s.onpointerdown=e=>{const b=s.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,vx:mv.vx,vy:mv.vy,w:b.width,moved:false};s.setPointerCapture&&s.setPointerCapture(e.pointerId)};
 s.onpointermove=e=>{const d=drag;if(!d)return;if(Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>4)d.moved=true;
  if(d.moved){const k=mv.vw/d.w;const vx=d.vx-(e.clientX-d.x)*k,vy=d.vy-(e.clientY-d.y)*k;const vh=mv.vw*H/W;mv.vx=Math.max(0,Math.min(W-mv.vw,vx));mv.vy=Math.max(0,Math.min(H-vh,vy));s.setAttribute('viewBox',`${mv.vx} ${mv.vy} ${mv.vw} ${vh}`)}};
 s.onpointerup=s.onpointercancel=e=>{const d=drag;drag=null;if(!d)return;
  if(!d.moved){const [px,py]=loc(e);for(const k in REGS){const [x,y,w,h]=REGS[k].box;if(px>=x-4&&px<=x+w+4&&py>=y-4&&py<=y+h+4){if(mv.vw>REGS[k].view[2]+5){setView(...REGS[k].view)}else pickReg(k);return}}}else drawMap()};
 s.onwheel=e=>{e.preventDefault();const [px,py]=loc(e);zoomAt(px,py,e.deltaY<0?1.25:.8)};
 s.ondblclick=e=>{const [px,py]=loc(e);zoomAt(px,py,2)};
}
function mapZoom(f){const vh=mv.vw*H/W;zoomAt(mv.vx+mv.vw/2,mv.vy+vh/2,f)}
function pickReg(k){reg=k;store.set('reg',k);build();st.q='';location.hash='explorer'}
function carte(){
 const row=(k,dom)=>`<button class="rrow ${reg==k?'cur':''}" onclick="pickReg('${k}')"><span class="dot"></span><span class="nm">${t.reg[k][0]}</span><span class="ct">${DEX.filter(d=>d.regs.includes(k)).length} ${t.species.toUpperCase()}</span>${IC.chev}</button>`;
 const off=n=>`<div class="rrow off"><span class="dot"></span><span class="nm">${n}</span><span style="font-size:13px">${t.soon}</span></div>`;
 $('#app').innerHTML=`<div class="scroll pt"><div style="padding:0 20px"><span class="kick">${t.choose}</span><h1 class="t">${t.where}</h1></div>
 <div class="map"><div id="mapw"></div>
  <div class="mapbtns"><button aria-label="+" onclick="mapZoom(1.6)">+</button><button aria-label="−" onclick="mapZoom(1/1.6)">−</button><button aria-label="reset" onclick="setView(0,0,W)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EDEDED" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
  <span class="maplvl" id="maplvl"></span><span class="mapsrc">${t.mapSrc}</span></div>
 <div class="rlist"><span class="kick" style="padding-top:0">${t.east}</span>${row('pf')}${off(t.hawaii)}
  <span class="kick">${t.central}</span>${row('to')}${off(t.fiji)}${off(t.nc)}
  <span class="kick">${t.others}</span>${off(t.west)}${off(t.atl)}</div></div>`;
 drawMap();
}

/* ---------- Explorer ---------- */
function sorted(list){const byN=(a,b)=>a.nom.localeCompare(b.nom,lang);
 if(st.sort=='nom')return [...list].sort(byN);
 if(st.sort=='rarete')return [...list].sort((a,b)=>b.rare-a.rare||a.n-b.n);
 if(st.sort=='vues')return [...list].sort((a,b)=>(vus[b.id]!==undefined)-(vus[a.id]!==undefined)||a.n-b.n);
 return list}
function explorer(){
 const cor=st.cat=='coraux',q=st.q.trim().toLowerCase();
 const list=sorted(L.filter(d=>!q||(d.fr+' '+d.en.fr+' '+d.sp.map(s=>s.n).join(' ')+' '+d.fam).toLowerCase().includes(q)));
 const seen=d=>vus[d.id]!==undefined;
 const grid=`<div class="g3">${list.map(d=>`<a class="it" href="#f/${d.id}"><div class="ph">${pic(d)}</div><div class="shelf"></div>
  <div class="tx"><span class="gn">${d.sci}</span><div class="nl"><span class="nm">${d.nom}</span><span class="sd ${seen(d)?'on':''}"></span></div>${dots(d.rare)}</div></a>`).join('')||`<div class="empty">${t.none}</div>`}</div>`;
 const lst=`<div class="ls">${list.map(d=>`<a class="li" href="#f/${d.id}"><div class="ph">${pic(d)}</div><div class="tx"><span class="nm">${d.nom}</span><span class="sb">${d.sci}</span></div>${dots(d.rare)}<span class="sd ${seen(d)?'on':''}"></span></a>`).join('')||`<div class="empty">${t.none}</div>`}</div>`;
 $('#app').innerHTML=`<header class="head"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><span class="kick">${t.explore}</span><h1 class="t">${t.reg[reg][0]}</h1></div>
  <a href="#carte" class="circ" aria-label="${t.changeReg}">${IC.map}</a></div>
  <div class="seg"><button class="${cor?'on':''}" onclick="st.cat='coraux';explorer()">${t.corals}</button><button class="${cor?'':'on'}" onclick="st.cat='poissons';explorer()" style="${cor?'color:#8A8A8A':''}">${t.fish} <span class="tag">${t.soonT}</span></button></div>
  <div class="count">${cor?t.countLine(L.length,nSeen()):'—'}</div>
  <div class="row"><label class="srch">${IC.search('#8A8A8A')}<input id="q" type="search" placeholder="${t.search}" value="${esc(st.q)}"></label>
   <div class="vt"><button class="${st.view=='grille'?'on':''}" onclick="setViewMode('grille')">${IC.grid(st.view=='grille'?'#000':'#EDEDED')}</button><button class="${st.view=='liste'?'on':''}" onclick="setViewMode('liste')">${IC.list(st.view=='liste'?'#000':'#EDEDED')}</button></div></div>
  <div class="sorts"><span>${t.sort}</span>${Object.keys(t.sorts).map(k=>`<button class="${st.sort==k?'on':''}" onclick="st.sort='${k}';explorer()">${t.sorts[k]}</button>`).join('')}</div></header>
 <div class="tank"><main>${cor?(st.view=='grille'?grid:lst):`<div class="soon"><svg width="72" height="40" viewBox="0 0 72 40"><path d="M6 20C16 6 40 4 54 20C40 36 16 34 6 20ZM54 20L68 8V32Z" fill="#262626"/><circle cx="18" cy="17" r="2" fill="#000"/></svg><span class="kick">Fish &amp; Creatures</span><p>${t.fishTxt(t.reg[reg][1])}</p></div>`}</main><div class="glass"></div></div>
 <a href="#identifier" class="fab">${IC.search('#000')}${t.identify}</a>${nav('ex')}`;
 const inp=$('#q');inp.oninput=e=>{st.q=e.target.value;const p=inp.selectionStart;explorer();const n=$('#q');n.focus();n.setSelectionRange(p,p)};
}
function setViewMode(v){st.view=v;store.set('view',v);explorer()}

/* ---------- Fiche ---------- */
function fiche(id){
 const d=L.find(x=>x.id==id);if(!d)return go('explorer');
 const [rec,ou,info,conf]=d.tx,seen=vus[id]!==undefined;
 $('#app').innerHTML=`<div class="scroll"><section class="hero"><button class="circ back" onclick="history.length>1?history.back():go('explorer')" aria-label="${t.back}">${IC.back}</button>
  ${pic(d,'main')}<span class="side">${t.side}</span>
  ${d.pol?`<button class="polb" onclick="st.zoom=true;fiche('${id}')"><img src="${d.pol}" alt=""><span>${t.polyps}</span></button>`:''}</section>
 <section class="ident"><span class="kick">N° ${String(d.n).padStart(3,'0')} · ${d.fam.toUpperCase()} · ${t.genus} <i>${d.genus.toUpperCase()}</i></span>
  <h1>${d.nom}</h1><div class="sci">${d.sci}</div>
  <div class="meta"><span>${dots(d.rare,'rd5')} ${t.rarete[d.rare]} ${t.reg[reg][1]}</span>
   <span>${d.iucn?`<span class="iucn ${d.iucn}">${d.iucn}</span> ${t.iucn[d.iucn]}${t.iucnSuf}`:t.noIucn}</span></div></section>
 <section class="tabsec"><div class="seg"><button class="${st.tab=='d'?'on':''}" onclick="st.tab='d';fiche('${id}')">${t.disc}</button><button class="${st.tab=='e'?'on':''}" onclick="st.tab='e';fiche('${id}')">${t.exp}</button></div>
 ${st.tab=='d'?`<div class="secs"><div><h2>${t.rec}</h2><p>${rec}</p></div><div><h2>${t.ou}</h2><p>${ou}</p></div><div><h2>${t.know}</h2><p>${info}</p></div></div>`
 :`<div class="secs"><div><h2>${d.sp.length>1?t.grp:t.one}</h2>${d.sp.map(s=>`<div class="spr"><span><i>${s.n}</i><small>${t.obs(s.obs[reg])} ${t.reg[reg][1]} (iNaturalist)</small></span>${s.iucn?`<span class="iucn ${s.iucn}">${s.iucn}</span>`:`<small style="color:#8A8A8A">${t.notEval}</small>`}</div>`).join('')}</div>
  <div><h2>${t.conf}</h2><p>${conf}</p></div><div class="note">${t.note}</div></div>`}</section>
 <button class="pill seenb ${seen?'':'no'}" onclick="toggleVu('${id}');fiche('${id}')">${seen?IC.check('#EDEDED')+t.collected:t.saw}</button>
 <p class="credit">${t.photos} : ${d.credit} (${t.colony})${d.polCredit?`, ${d.polCredit} (${t.polypW})`:''}</p></div>
 ${st.zoom&&d.pol?`<div class="zoom"><img src="${d.pol}" alt=""><p>${t.polypTxt}</p><button onclick="st.zoom=false;fiche('${id}')">${t.close}</button></div>`:''}`;
 if(!st.zoom)$('.scroll').scrollTop=0;
}

/* ---------- Identifier ---------- */
const c_=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const SH={table:['M8 40Q50 25 92 40Q92 47 86 48Q50 37 14 48Q8 47 8 40ZM45 46H55L54 90H46Z','M20 39V34M32 36V31M44 34V29M56 34V29M68 36V31M80 39V34',4],
 branches:['M30 88H70L66 80H34Z','M50 82V36M50 66L34 50V30M50 66L66 50V26M34 50L24 40V24M66 50L76 42V30M50 50L42 40V22',7],
 chou:[[c_(28,40,8),c_(42,40,8),c_(58,40,8),c_(72,40,8),c_(50,32,8),c_(36,28,6),c_(64,28,6)].join(''),'M50 92V68M50 76L34 58M50 76L66 58M34 58L28 42M34 58L42 42M66 58L58 42M66 58L72 42M50 68V34',8],
 boule:['M10 88C10 44 28 24 50 24C72 24 90 44 90 88Z'],plaques:['M8 84Q22 46 62 52Q46 62 40 84ZM38 86Q58 40 94 54Q70 64 66 88Z'],
 croute:['M6 88C10 68 24 62 36 68C46 54 62 56 70 64C82 58 94 70 94 88Z'],colonnes:['M22 88V44a8 8 0 0 1 16 0V88ZM42 88V30a8 8 0 0 1 16 0V88ZM62 88V50a8 8 0 0 1 16 0V88Z'],
 champi:['M8 62Q50 40 92 62Q50 76 8 62Z','M20 60L50 56M30 66L50 58M70 66L50 58M80 60L50 56M50 54V52',2],
 sais:['','M38 38a12 12 0 1 1 18 10c-4 2-6 5-6 10M50 72v1',6],
 tubes:['','M22 70V56M36 66V50M50 64V46M64 66V50M78 70V56M29 84V72M43 82V70M57 82V70M71 84V72',8],
 verrues:[[c_(26,40,8),c_(50,34,8),c_(74,40,8),c_(36,62,8),c_(62,62,8),c_(50,82,7)].join('')],lisse:['M14 40H86V80H14Z','',0,'#5A5A5A'],
 sillons:['','M16 34C30 22 38 46 52 34S72 22 84 34M16 54C30 42 38 66 52 54S72 42 84 54M16 74C30 62 38 86 52 74S72 62 84 74',5],
 crateres:['',[c_(30,36,9),c_(64,34,9),c_(46,62,9),c_(76,66,8),c_(22,72,7)].join(''),4],
 brun:[c_(50,50,30),'',0,'#A9825A'],vert:[c_(50,50,30),'',0,'#8FA86C'],rose:[c_(50,50,30),'',0,'#C98BA6'],bleu:[c_(50,50,30),'',0,'#6F8FC4'],creme:[c_(50,50,30),'',0,'#D8C68E']};
const STEPS=[['idf','table branches chou boule plaques croute colonnes champi sais'],['idx','tubes verrues lisse sillons crateres sais'],['idc','brun vert rose bleu creme sais']];
const cands=()=>L.filter(d=>STEPS.every(([k],i)=>{const a=st.ans[i];return !a||a=='sais'||d[k].includes(a)}));
function identifier(){
 const s=st.step,head=`<div class="row" style="gap:14px">${s>0&&s<4?`<button class="circ" onclick="st.step--;identifier()" aria-label="${t.back}">${IC.back}</button>`:`<a class="circ" href="#explorer" aria-label="${t.close}">${IC.close}</a>`}
  <div class="prog">${[0,1,2,3].map(i=>`<span class="${i<=s?'on':''}"></span>`).join('')}</div></div>`;
 let body='';
 if(s<3){const [,opts]=STEPS[s],c=cands(),a=st.ans[s];
  body=`<div style="flex:1;display:flex;flex-direction:column;min-height:0"><span class="kick" style="margin-top:28px">${t.step(s+1)}</span><h1 class="t">${t.steps[s].t}</h1><p class="txt" style="color:#BDBDBD;margin-top:8px">${t.steps[s].s}</p>
  <div class="opts">${opts.split(' ').map(o=>{const [f,sk,sw,fill]=SH[o];return `<button class="opt ${a==o?'on':''}" onclick="st.ans[${s}]='${o}';identifier()"><svg viewBox="0 0 100 100" width="58" height="58"><path d="${f||'M0 0'}" fill="${fill||'#BDBDBD'}"/><path d="${sk||'M0 0'}" fill="none" stroke="#BDBDBD" stroke-width="${sw||0}" stroke-linecap="round" stroke-linejoin="round"/></svg>${t.opts[o]}</button>`}).join('')}</div>
  <div style="margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:14px"><div><span class="kick">${t.cand(c.length)}</span><div class="cands">${c.slice(0,4).map(d=>`<span>${d.nom}</span>`).join('')}${c.length>4?`<span>+${c.length-4}</span>`:''}</div></div>
  <button class="pill ${a?'w':'o'}" ${a?'':'disabled'} onclick="st.step++;identifier()">${a?t.steps[s].n:t.choose1}</button></div></div>`}
 else if(s==3){const c=cands();
  body=`<div style="flex:1;display:flex;flex-direction:column;min-height:0"><span class="kick" style="margin-top:28px">${t.result}</span><h1 class="t">${t.resT(c.length)}</h1><p class="txt" style="color:#BDBDBD;margin-top:8px">${t.resS(c.length)}</p>
  <div style="margin-top:18px;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:12px">${c.map(d=>`<div class="res"><a class="box" href="#f/${d.id}">${pic(d)}</a><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px"><span style="font-size:16px;line-height:1.2">${d.nom}</span><span style="font-size:12px;color:#8A8A8A;font-style:italic">${d.sci}</span><button class="b" onclick="choose('${d.id}')">${t.thisOne}</button></div></div>`).join('')}</div></div>`}
 else{const d=L.find(x=>x.id==st.done);
  body=`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center"><div class="box" style="width:220px;height:220px;border-radius:24px">${pic(d)}</div>
  <span class="kick" style="margin-top:10px">${t.added}</span><h1 class="t" style="margin:0">${d.nom}</h1><p class="txt" style="color:#BDBDBD;margin:0;max-width:300px">${t.addedTxt}</p></div>
  <div style="display:flex;flex-direction:column;gap:10px"><a class="pill w" href="#collection">${t.seeCol}</a><button class="pill o" onclick="st.step=0;st.ans={};identifier()">${t.again}</button></div>`}
 $('#app').innerHTML=`<div class="idp">${head}${body}</div>`;
}
function choose(id){if(vus[id]===undefined){vus[id]=today();saveVus()}st.done=id;st.step=4;identifier()}

/* ---------- Collection ---------- */
function collection(){
 const n=nSeen(),tot=L.length,days={};Object.entries(vus).forEach(([id,dt])=>{if(dt&&L.some(d=>d.id==id))days[dt]=(days[dt]||0)+1});
 const b=[[n>=1,t.b1,'<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>'],[Object.values(days).some(v=>v>=5),t.b2,'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'],[n==tot,t.b3(reg),'<path d="M5 19h14M6 16l-1-9 4.5 3L12 5l2.5 5L19 7l-1 9z"/>']];
 $('#app').innerHTML=`<div class="scroll pt" style="padding-left:20px;padding-right:20px;padding-bottom:30px">
 <div style="display:flex;justify-content:space-between;align-items:center"><span class="kick">${t.myCol} · ${t.reg[reg][0].toUpperCase()}</span><a href="#reglages" class="circ" style="border:0;margin:-12px -10px -12px 0" aria-label="${t.settings}">${IC.gear}</a></div>
 <h1 class="t">${t.ofSp(n,tot)}</h1><div class="bar"><b style="width:${n/tot*100}%"></b></div>
 <div class="badges">${b.map(([ok,l,p])=>`<div class="badge ${ok?'':'lock'}"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${ok?'#EDEDED':'#5A5A5A'}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${ok?p:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'}</svg><span>${l}</span></div>`).join('')}</div>
 <h2 class="kick" style="margin:28px 0 14px;font-weight:400">${t.coraux}</h2>
 <div class="cg">${L.map(d=>{const s=vus[d.id]!==undefined;return `<a class="ct ${s?'':'unseen'}" href="#f/${d.id}"><div class="box">${pic(d)}</div><div style="display:flex;flex-direction:column;gap:1px;padding:0 2px"><span class="gn">${d.sci}</span><div class="nl" style="padding:0"><span class="nm">${d.nom}</span><span class="sd ${s?'on':''}"></span></div></div></a>`}).join('')}</div></div>${nav('col')}`;
}

/* ---------- Réglages ---------- */
function reglages(){
 $('#app').innerHTML=`<div class="scroll pt" style="padding-left:20px;padding-right:20px;padding-bottom:40px"><a href="#collection" class="circ" aria-label="${t.back}">${IC.back}</a>
 <h1 class="t" style="margin-top:24px">${t.settings}</h1>
 <h2 class="kick" style="margin:28px 0 6px;font-weight:400">${t.lang}</h2>
 ${[['fr','Français','FR'],['en','English','EN']].map(([k,nm,cd])=>`<button class="radio ${lang==k?'on':''}" onclick="setLang('${k}')"><span style="flex:1">${nm}</span><span style="font-family:var(--mono);font-size:12px;color:#8A8A8A">${cd}</span><span class="c"></span></button>`).join('')}
 <div class="radio" style="color:#8A8A8A;font-size:15px"><span style="flex:1">${t.moreLang}</span><span class="tag">${t.soonT}</span></div>
 <p class="txt">${t.latin}</p>
 <h2 class="kick" style="margin:28px 0 6px;font-weight:400">${t.data}</h2><p class="txt">${t.dataTxt}</p>
 <button class="pill o" style="margin-top:14px" onclick="if(confirm(t.eraseQ)){vus={};saveVus();reglages()}">${t.erase}</button>
 <h2 class="kick" style="margin:28px 0 6px;font-weight:400">${t.src}</h2><p class="txt">${t.srcTxt}</p></div>`;
}
function setLang(l){lang=l;t=TXT[l];store.set('lang',l);document.documentElement.lang=l;build();route()}

/* ---------- Navigation ---------- */
function go(h){location.hash=h}
function route(){const h=location.hash.slice(1);
 if(h.startsWith('f/'))return fiche(h.slice(2));
 ({explorer,identifier,collection,reglages}[h]||carte)();
}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);st.tab='d';st.zoom=false;if(h=='identifier'&&st.step==4){st.step=0;st.ans={}}route()});
// première page : la carte
if(!sessionStorage.getItem('reefdex.started')){sessionStorage.setItem('reefdex.started','1');if(location.hash)history.replaceState(null,'',location.pathname)}
route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
