// Reef Dex – app web hors-ligne (français / anglais)
const KEY='reefdex.vus';
let vus=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));
const save=()=>localStorage.setItem(KEY,JSON.stringify([...vus]));
const $=s=>document.querySelector(s);
const ORDER=['CR','EN','VU','NT','LC'];

const TXT={
 fr:{reg:{pf:['Polynésie française','en Polynésie'],to:['Tonga','à Tonga']},
  iucn:{CR:'En danger critique',EN:'En danger',VU:'Vulnérable',NT:'Quasi menacé',LC:'Préoccupation mineure'},
  rar:['','Peu observé','Assez commun','Commun'],
  forme:{'Branchus':'Branchus','Tables et plaques':'Tables et plaques','Massifs':'Massifs','Encroûtants':'Encroûtants','Champignons':'Champignons',"À l'ombre":"À l'ombre"},
  filtres:{tous:'Tous',vus:'Vus',av:'À voir'},
  vus:'vus',search:'Rechercher un corail',none:'Aucun corail',mostThreat:' (espèce la plus menacée)',noIucn:'Statut UICN non évalué',
  disc:'Découverte',exp:'Expert',rec:'Le reconnaître',ou:'Où le voir',know:'Le savais-tu ?',grp:'Espèces regroupées sur cette carte',one:'Espèce',
  obs:n=>`${n} observation${n>1?'s':''}`,notEval:'non évalué',conf:'Confusions possibles',
  note:'Textes rédigés à partir de sources générales, pas encore vérifiés par un spécialiste. Statuts : Liste rouge UICN.',
  seen:'✓ Vu',mark:"Je l'ai vu",photo:'Photo',polyp:'Polypes',polypTitle:'Polypes de près',polypTxt:'Les polypes sont les petits animaux qui construisent le corail. Leur forme aide à reconnaître l\'espèce.',close:'Fermer',
  colSub:(r,a,b)=>`${r} · ${a} coraux vus sur ${b}`,
  infoTxt:(a,b)=>`Reef Dex rassemble les coraux qu'on peut reconnaître à l'œil nu entre 0 et 15 m : ${a} cartes en Polynésie française, ${b} à Tonga. Les espèces impossibles à séparer sans loupe sont regroupées sur une même carte ; le détail est dans l'onglet Expert.`,
  src:'Sources',srcTxt:'Observations et photos : iNaturalist. Liste de Tonga complétée avec le guide de terrain NOAA des coraux de Tonga (2020). Statuts : Liste rouge UICN. Textes : version de travail, à vérifier par des spécialistes.',
  iucnT:'Statuts UICN',lang:'Langue',data:'Mes données',dataTxt:'Ta collection est enregistrée sur ce téléphone uniquement.',erase:'Effacer ma collection',eraseQ:'Effacer toute la collection ?',infos:'Infos'},
 en:{reg:{pf:['French Polynesia','in French Polynesia'],to:['Tonga','in Tonga']},
  iucn:{CR:'Critically endangered',EN:'Endangered',VU:'Vulnerable',NT:'Near threatened',LC:'Least concern'},
  rar:['','Rarely seen','Fairly common','Common'],
  forme:{'Branchus':'Branching','Tables et plaques':'Tables & plates','Massifs':'Massive','Encroûtants':'Encrusting','Champignons':'Mushrooms',"À l'ombre":'In the shade'},
  filtres:{tous:'All',vus:'Seen',av:'Not seen'},
  vus:'seen',search:'Search a coral',none:'No coral',mostThreat:' (most threatened species)',noIucn:'IUCN status not evaluated',
  disc:'Discover',exp:'Expert',rec:'How to recognise it',ou:'Where to see it',know:'Did you know?',grp:'Species grouped on this card',one:'Species',
  obs:n=>`${n} observation${n>1?'s':''}`,notEval:'not evaluated',conf:'Look-alikes',
  note:'Texts written from general sources, not yet checked by a specialist. Status: IUCN Red List.',
  seen:'✓ Seen',mark:'I saw it',photo:'Photo',polyp:'Polyps',polypTitle:'Polyps up close',polypTxt:'Polyps are the tiny animals that build the coral. Their shape helps identify the species.',close:'Close',
  colSub:(r,a,b)=>`${r} · ${a} of ${b} corals seen`,
  infoTxt:(a,b)=>`Reef Dex covers the corals you can recognise with the naked eye between 0 and 15 m: ${a} cards in French Polynesia, ${b} in Tonga. Species that cannot be told apart without a lens share a card; details are in the Expert tab.`,
  src:'Sources',srcTxt:'Observations and photos: iNaturalist. Tonga list completed with the NOAA field guide to the corals of Tonga (2020). Status: IUCN Red List. Texts: working version, to be checked by specialists.',
  iucnT:'IUCN status',lang:'Language',data:'My data',dataTxt:'Your collection is stored on this phone only.',erase:'Erase my collection',eraseQ:'Erase the whole collection?',infos:'Info'}};
let lang=localStorage.getItem('reefdex.lang')||((navigator.language||'fr').startsWith('fr')?'fr':'en');
let t=TXT[lang];
function setLang(l){lang=l;t=TXT[l];localStorage.setItem('reefdex.lang',l);document.documentElement.lang=l;build();route()}
document.documentElement.lang=lang;

let reg=localStorage.getItem('reefdex.reg')||'pf';
let L=[];
function setReg(r){reg=r;localStorage.setItem('reefdex.reg',r);build();st.fam='Tous';route()}
function build(){L=DEX.filter(d=>d.regs.includes(reg)).map(d=>{const sp=d.sp.filter(s=>s.reg.includes(reg));
  const tr=lang=='en'?d.en:d;
  return {...d,sp,nom:tr.fr,tx:tr.t,iucn:ORDER.find(c=>sp.some(s=>s.iucn==c))||null,r:d.rar[reg]}})}
build();
let st={fam:'Tous',q:'',filtre:'tous',tab:'d',zoom:false};
const num=i=>String(i+1).padStart(3,'0');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chip=c=>c?`<span class="iucn ${c}">${c}</span>`:'';
const img=(d,cls='')=>`<img src="${d.img}" class="${cls} ${d.vig?'vig':''}" loading="lazy" alt="">`;
const fams=()=>[...new Set(L.map(d=>d.groupe))];

function nav(on){return `<nav class="nav">
<button class="${on=='dex'?'on':''}" onclick="go('')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Dex</button>
<button class="${on=='col'?'on':''}" onclick="go('collection')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>Collection</button>
<button class="${on=='info'?'on':''}" onclick="go('info')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>${t.infos}</button></nav>`}

function dex(){
  const q=st.q.toLowerCase();
  const list=L.map((d,i)=>({d,i})).filter(({d})=>
    (st.fam=='Tous'||d.groupe==st.fam)&&
    (st.filtre=='tous'||(st.filtre=='vus')==vus.has(d.id))&&
    (!q||(d.fr+' '+d.en.fr+' '+d.sp.map(s=>s.n).join(' ')+' '+d.fam).toLowerCase().includes(q)));
  $('#app').innerHTML=`<div class="top"><h1>Reef Dex</h1><div class="regs">${Object.keys(t.reg).map(k=>`<button class="${reg==k?'on':''}" onclick="setReg('${k}')">${t.reg[k][0]}</button>`).join('')}</div><div class="sub">${nvus()} / ${L.length} ${t.vus}</div>
  <div class="bar"><b style="width:${nvus()/L.length*100}%"></b></div></div>
  <div class="search"><input id="q" placeholder="${t.search}" value="${esc(st.q)}"></div>
  <div class="chips">${['tous','vus','av'].map(f=>`<button class="chip ${st.filtre==f?'on':''}" onclick="st.filtre='${f}';dex()">${t.filtres[f]}</button>`).join('')}
  <span style="width:1px;background:#2a2a2a;flex:none"></span>
  ${fams().map((f,k)=>`<button class="chip ${st.fam==f?'on':''}" onclick="setFam(${k})">${t.forme[f]}</button>`).join('')}</div>
  <div class="grid">${list.map(({d,i})=>`<button class="card" onclick="go('f/${d.id}')">
   <div class="ph">${img(d)}</div><span class="num">${num(i)}</span><span class="seen ${vus.has(d.id)?'on':''}"></span>
   <div class="tx"><div class="nm">${d.nom}</div><div class="sc">${d.sci}</div><div style="margin-top:4px">${chip(d.iucn)}</div></div></button>`).join('')||`<div class="empty">${t.none}</div>`}</div>${nav('dex')}`;
  const inp=$('#q');inp.oninput=e=>{st.q=e.target.value;const p=inp.selectionStart;dex();const n=$('#q');n.focus();n.setSelectionRange(p,p)};
}
function setFam(k){const f=fams()[k];st.fam=st.fam==f?'Tous':f;dex()}

function fiche(id){
  const i=L.findIndex(d=>d.id==id),d=L[i];if(!d)return go('');
  const [rec,ou,info,conf]=d.tx;
  $('#app').innerHTML=`<div class="pad"><div class="hero"><button class="back" onclick="history.back()">‹ Dex</button>
   ${img(d,'main')}
   ${d.pol?`<button class="polbtn" onclick="st.zoom=true;fiche('${id}')"><img src="${d.pol}" alt=""><span>${t.polyp}</span></button>`:''}</div>
  <div class="id"><div class="fam">N° ${num(i)} · ${d.fam}</div><h2>${d.nom}</h2><div class="sci">${d.sci}</div>
   <div class="meta"><span class="dots">${[1,2,3].map(k=>`<b class="${k<=d.r?'on':''}"></b>`).join('')} ${t.rar[d.r]} ${t.reg[reg][1]}</span></div>
   <div class="meta">${d.iucn?`${chip(d.iucn)} ${t.iucn[d.iucn]}${d.sp.length>1?t.mostThreat:''}`:t.noIucn}</div></div>
  <div class="tabs"><button class="${st.tab=='d'?'on':''}" onclick="st.tab='d';fiche('${id}')">${t.disc}</button><button class="${st.tab=='e'?'on':''}" onclick="st.tab='e';fiche('${id}')">${t.exp}</button></div>
  ${st.tab=='d'?`<div class="sec"><h3>${t.rec}</h3><p>${rec}</p></div><div class="sec"><h3>${t.ou}</h3><p>${ou}</p></div><div class="sec"><h3>${t.know}</h3><p>${info}</p></div>`
  :`<div class="sec"><h3>${d.sp.length>1?t.grp:t.one}</h3>${d.sp.map(s=>`<div class="sp"><span><span class="n">${s.n}</span><small>${t.obs(s.obs[reg])} ${t.reg[reg][1]} (iNaturalist)</small></span>${s.iucn?chip(s.iucn):`<small>${t.notEval}</small>`}</div>`).join('')}</div>
   <div class="sec"><h3>${t.conf}</h3><p>${conf}</p></div>
   <div class="note">${t.note}</div>`}
  <button class="seenbtn ${vus.has(id)?'on':''}" onclick="toggleVu('${id}')">${vus.has(id)?t.seen:t.mark}</button>
  <div class="credit">${t.photo} : ${d.credit}${d.polCredit?`<br>${t.polyp} : ${d.polCredit}`:''}</div></div>
  ${st.zoom&&d.pol?`<div class="zoom" onclick="st.zoom=false;fiche('${id}')"><div class="zin"><img src="${d.pol}" alt=""><h3>${t.polypTitle}</h3><p>${t.polypTxt}</p><button>${t.close}</button></div></div>`:''}`;
  if(!st.zoom)scrollTo(0,0);
}
function toggleVu(id){vus.has(id)?vus.delete(id):vus.add(id);save();fiche(id)}

function collection(){
  const g={};L.forEach(d=>{g[d.groupe]=g[d.groupe]||[0,0];g[d.groupe][1]++;if(vus.has(d.id))g[d.groupe][0]++});
  $('#app').innerHTML=`<div class="top"><h1>Collection</h1><div class="sub">${t.colSub(t.reg[reg][0],nvus(),L.length)}</div><div class="bar"><b style="width:${nvus()/L.length*100}%"></b></div></div>
  <div class="stat">${Object.entries(g).map(([k,[a,b]])=>`<div class="row"><span>${t.forme[k]}</span><span style="color:${a==b?'#fff':'#8a8a8a'}">${a} / ${b}</span></div>`).join('')}</div>
  <div class="grid" style="margin-top:14px">${L.map((d,i)=>`<button class="card ${vus.has(d.id)?'':'unseen'}" onclick="go('f/${d.id}')"><div class="ph">${img(d)}</div><span class="num">${num(i)}</span><div class="tx"><div class="nm">${d.nom}</div></div></button>`).join('')}</div>${nav('col')}`;
}

function info(){
  const n=r=>DEX.filter(d=>d.regs.includes(r)).length;
  $('#app').innerHTML=`<div class="top"><h1>${t.infos}</h1></div>
  <div class="sec"><h3>${t.lang}</h3><div class="regs"><button class="${lang=='fr'?'on':''}" onclick="setLang('fr')">Français</button><button class="${lang=='en'?'on':''}" onclick="setLang('en')">English</button></div></div>
  <div class="sec"><p>${t.infoTxt(n('pf'),n('to'))}</p></div>
  <div class="sec"><h3>${t.src}</h3><p>${t.srcTxt}</p></div>
  <div class="sec"><h3>${t.iucnT}</h3>${ORDER.map(c=>`<div class="sp"><span>${t.iucn[c]}</span>${chip(c)}</div>`).join('')}</div>
  <div class="sec"><h3>${t.data}</h3><p>${t.dataTxt}</p><button class="seenbtn" onclick="if(confirm(t.eraseQ)){vus.clear();save();info()}">${t.erase}</button></div>
  <div class="pad"></div>${nav('info')}`;
}

function nvus(){return L.filter(d=>vus.has(d.id)).length}
function go(h){location.hash=h}
function route(){const h=location.hash.slice(1);
  if(h.startsWith('f/'))fiche(h.slice(2));else if(h=='collection')collection();else if(h=='info')info();else dex()}
addEventListener('hashchange',()=>{st.tab='d';st.zoom=false;route()});
route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
