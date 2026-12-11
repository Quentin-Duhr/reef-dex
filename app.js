// Reef Dex – app web hors-ligne
const KEY='reefdex.vus';
let vus=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));
const save=()=>localStorage.setItem(KEY,JSON.stringify([...vus]));
const $=s=>document.querySelector(s);
const ORDER=['CR','EN','VU','NT','LC'];
const IUCN_FR={CR:'En danger critique',EN:'En danger',VU:'Vulnérable',NT:'Quasi menacé',LC:'Préoccupation mineure',NE:'Non évalué'};
const RAR=()=>['','Peu observé','Assez commun','Commun'].map(x=>x&&x+' '+REG[reg].en);
const REG={pf:{n:'Polynésie française',en:'en Polynésie'},to:{n:'Tonga',en:'à Tonga'}};
let reg=localStorage.getItem('reefdex.reg')||'pf';
let L=[];
function setReg(r){reg=r;localStorage.setItem('reefdex.reg',r);build();st.fam='Tous';route()}
function build(){L=DEX.filter(d=>d.regs.includes(reg)).map(d=>{const sp=d.sp.filter(s=>s.reg.includes(reg));return {...d,sp,iucn:['CR','EN','VU','NT','LC'].find(c=>sp.some(s=>s.iucn==c))||null,r:d.rar[reg]}})}
build();
let st={fam:'Tous',q:'',filtre:'tous',vue:'photo',tab:'d'};
const num=i=>String(i+1).padStart(3,'0');
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const chip=c=>c?`<span class="iucn ${c}">${c}</span>`:'';
const img=(d,cls='')=>`<img src="${d.img}" class="${cls} ${d.vig?'vig':''}" loading="lazy" alt="">`;

function nav(on){return `<nav class="nav">
<button class="${on=='dex'?'on':''}" onclick="go('')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Dex</button>
<button class="${on=='col'?'on':''}" onclick="go('collection')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>Collection</button>
<button class="${on=='info'?'on':''}" onclick="go('info')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>Infos</button></nav>`}

function dex(){
  const fams=[...new Set(L.map(d=>d.groupe))];
  const q=st.q.toLowerCase();
  const list=L.map((d,i)=>({d,i})).filter(({d})=>
    (st.fam=='Tous'||d.groupe==st.fam)&&
    (st.filtre=='tous'||(st.filtre=='vus')==vus.has(d.id))&&
    (!q||(d.fr+' '+d.sp.map(s=>s.n).join(' ')+' '+d.fam).toLowerCase().includes(q)));
  $('#app').innerHTML=`<div class="top"><h1>Reef Dex</h1><div class="regs">${Object.entries(REG).map(([k,v])=>`<button class="${reg==k?'on':''}" onclick="setReg('${k}')">${v.n}</button>`).join('')}</div><div class="sub">${nvus()} / ${L.length} vus</div>
  <div class="bar"><b style="width:${nvus()/L.length*100}%"></b></div></div>
  <div class="search"><input id="q" placeholder="Rechercher un corail" value="${esc(st.q)}"></div>
  <div class="chips">${['tous','vus','à voir'].map(f=>`<button class="chip ${st.filtre==f?'on':''}" onclick="st.filtre='${f}';dex()">${f[0].toUpperCase()+f.slice(1)}</button>`).join('')}
  <span style="width:1px;background:#2a2a2a;flex:none"></span>
  ${fams.map((f,k)=>`<button class="chip ${st.fam==f?'on':''}" onclick="setFam(${k})">${f}</button>`).join('')}</div>
  <div class="grid">${list.map(({d,i})=>`<button class="card ${vus.has(d.id)?'':'unseen'}" onclick="go('f/${d.id}')">
   <div class="ph">${img(d)}</div><span class="num">${num(i)}</span><span class="seen ${vus.has(d.id)?'on':''}"></span>
   <div class="tx"><div class="nm">${d.fr}</div><div class="sc">${d.sci}</div><div style="margin-top:4px">${chip(d.iucn)}</div></div></button>`).join('')||'<div class="empty">Aucun corail</div>'}</div>${nav('dex')}`;
  const inp=$('#q');inp.oninput=e=>{st.q=e.target.value;const p=inp.selectionStart;dex();const n=$('#q');n.focus();n.setSelectionRange(p,p)};
}

function setFam(k){const f=[...new Set(L.map(d=>d.groupe))][k];st.fam=st.fam==f?'Tous':f;dex()}
function fiche(id){
  const i=L.findIndex(d=>d.id==id),d=L[i];if(!d)return go('');
  const [rec,ou,info,conf]=d.t;
  const sil=st.vue=='dessus'&&d.sil;
  $('#app').innerHTML=`<div class="pad"><div class="hero"><button class="back" onclick="history.back()">‹ Dex</button>
   ${sil?`<img class="silh" src="${d.sil}" alt="">`:img(d,'main')}
   ${d.sil?`<div class="toggle"><button class="${!sil?'on':''}" onclick="st.vue='photo';fiche('${id}')">Photo</button><button class="${sil?'on':''}" onclick="st.vue='dessus';fiche('${id}')">Vu du dessus</button></div>`:''}</div>
  <div class="id"><div class="fam">N° ${num(i)} · ${d.fam}</div><h2>${d.fr}</h2><div class="sci">${d.sci}</div>
   <div class="meta"><span class="dots">${[1,2,3].map(k=>`<b class="${k<=d.r?'on':''}"></b>`).join('')} ${RAR()[d.r]}</span></div>
   <div class="meta">${d.iucn?`${chip(d.iucn)} ${IUCN_FR[d.iucn]}${d.sp.length>1?' (espèce la plus menacée)':''}`:'Statut UICN non évalué'}</div></div>
  <div class="tabs"><button class="${st.tab=='d'?'on':''}" onclick="st.tab='d';fiche('${id}')">Découverte</button><button class="${st.tab=='e'?'on':''}" onclick="st.tab='e';fiche('${id}')">Expert</button></div>
  ${st.tab=='d'?`<div class="sec"><h3>Le reconnaître</h3><p>${rec}</p></div><div class="sec"><h3>Où le voir</h3><p>${ou}</p></div><div class="sec"><h3>Le savais-tu ?</h3><p>${info}</p></div>`
  :`<div class="sec"><h3>${d.sp.length>1?'Espèces regroupées sur cette carte':'Espèce'}</h3>${d.sp.map(s=>`<div class="sp"><span><span class="n">${s.n}</span><small>${s.obs[reg]} observation${s.obs[reg]>1?'s':''} ${REG[reg].en} (iNaturalist)</small></span>${s.iucn?chip(s.iucn):'<small>non évalué</small>'}</div>`).join('')}</div>
   <div class="sec"><h3>Confusions possibles</h3><p>${conf}</p></div>
   <div class="note">Textes rédigés à partir de sources générales, pas encore vérifiés par un spécialiste. Statuts : Liste rouge UICN.</div>`}
  <button class="seenbtn ${vus.has(id)?'on':''}" onclick="toggleVu('${id}')">${vus.has(id)?'✓ Vu':'Je l\'ai vu'}</button>
  <div class="credit">Photo : ${d.credit}${d.silCredit?`<br>Vue du dessus tracée d'après : ${d.silCredit}`:''}</div></div>`;
  scrollTo(0,0);
}
function toggleVu(id){vus.has(id)?vus.delete(id):vus.add(id);save();fiche(id)}

function collection(){
  const g={};L.forEach(d=>{g[d.groupe]=g[d.groupe]||[0,0];g[d.groupe][1]++;if(vus.has(d.id))g[d.groupe][0]++});
  const seen=L.map((d,i)=>({d,i})).filter(({d})=>vus.has(d.id));
  $('#app').innerHTML=`<div class="top"><h1>Collection</h1><div class="sub">${REG[reg].n} · ${nvus()} coraux vus sur ${L.length}</div><div class="bar"><b style="width:${nvus()/L.length*100}%"></b></div></div>
  <div class="stat">${Object.entries(g).map(([k,[a,b]])=>`<div class="row"><span>${k}</span><span style="color:${a==b?'#fff':'#8a8a8a'}">${a} / ${b}</span></div>`).join('')}</div>
  <div class="grid" style="margin-top:14px">${seen.map(({d,i})=>`<button class="card" onclick="go('f/${d.id}')"><div class="ph">${img(d)}</div><span class="num">${num(i)}</span><div class="tx"><div class="nm">${d.fr}</div></div></button>`).join('')||'<div class="empty">Pas encore de corail vu. Ouvre une fiche et touche « Je l\'ai vu ».</div>'}</div>${nav('col')}`;
}

function info(){
  $('#app').innerHTML=`<div class="top"><h1>Infos</h1></div><div class="sec"><p>Reef Dex rassemble les coraux qu'on peut reconnaître à l'œil nu entre 0 et 15 m : ${DEX.filter(d=>d.regs.includes('pf')).length} cartes en Polynésie française, ${DEX.filter(d=>d.regs.includes('to')).length} à Tonga. Les espèces impossibles à séparer sans loupe sont regroupées sur une même carte ; le détail est dans l'onglet Expert.</p></div>
  <div class="sec"><h3>Sources</h3><p>Observations et photos : iNaturalist. Liste de Tonga complétée avec le guide de terrain NOAA des coraux de Tonga (2020). Statuts : Liste rouge UICN. Textes : version de travail, à vérifier par des spécialistes.</p></div>
  <div class="sec"><h3>Statuts UICN</h3>${ORDER.map(c=>`<div class="sp"><span>${IUCN_FR[c]}</span>${chip(c)}</div>`).join('')}</div>
  <div class="sec"><h3>Mes données</h3><p>Ta collection est enregistrée sur ce téléphone uniquement.</p><button class="seenbtn" onclick="if(confirm('Effacer toute la collection ?')){vus.clear();save();info()}">Effacer ma collection</button></div>
  <div class="pad"></div>${nav('info')}`;
}

function nvus(){return L.filter(d=>vus.has(d.id)).length}
function go(h){location.hash=h}
function route(){const h=location.hash.slice(1);
  if(h.startsWith('f/'))fiche(h.slice(2));else if(h=='collection')collection();else if(h=='info')info();else{if(!h)st.tab='d';dex()}}
addEventListener('hashchange',()=>{st.tab='d';st.vue='photo';route()});
route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
