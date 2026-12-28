'use strict';
(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=n=>Math.round(n*100)/100;
const MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],DN=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const COL=['#7b1e3a','#b83f64','#85543a','#855c10','#4c6a45','#386279','#69468a','#a8452b','#2b6b66','#5d5361'];
const SUBS=['Deutsch','Mathe','Englisch','Geschichte','PoWi','Biologie','Chemie','Physik','Kunst','Sport'];
const PAL=['#1c1c28','#5b5b69','#a0a0ab','#1f4fa3','#3f8ae0','#1b7f86','#2e7d4f','#7ab648','#e0a100','#e56b1f','#b3243f','#7b1e3a','#d8497c','#8246af','#ffe14d','#ff9ec0','#9be38a','#8fd3ff','#ffb766','#c9b2ff','#ffffff'];
const svg=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I={back:'<path d="m14.5 5-7 7 7 7"/>',undo:'<path d="M8 4.5 3.5 9 8 13.5M4 9h10.5a5.5 5.5 0 0 1 0 11H9"/>',redo:'<path d="M16 4.5 20.5 9 16 13.5M20 9H9.500a5.500 5.500 0 0 0 0 11H15"/>',share:'<path d="M12 15V3.500M7.500 7.500 12 3.500l4.500 4M6 11.500H5v9h14v-9h-1"/>',add:'<path d="M6 3.500h8l4.500 4.500v5M13 20.500H5.500v-17M14 3.500V8h4.500M17.500 15.500v6M14.500 18.500h6"/>',grid:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
pen:'<path d="M4 20l1.200-4.800L16.500 3.900a2 2 0 0 1 2.800 0l.8.8a2 2 0 0 1 0 2.800L8.800 18.800 4 20ZM14.500 6l3.500 3.500"/>',marker:'<path d="M9 14.500 6.500 12 15 3.500l5.500 5.500L12 17.500 9.500 15M6.500 12v3L4 18.500h5l1.500-1.500M3.500 21.500h17"/>',eraser:'<path d="M8.500 19.500 3.700 14.700a1.700 1.700 0 0 1 0-2.400l8.600-8.600a1.700 1.700 0 0 1 2.400 0l5.600 5.600a1.700 1.700 0 0 1 0 2.400l-7.800 7.800H8.500ZM8 8l8 8M8.500 19.500h12"/>',lasso:'<path d="M7 15.500c-2.300-1-3.700-2.700-3.700-4.700C3.300 7 7.200 4 12 4s8.700 3 8.700 6.800-3.900 6.800-8.700 6.800c-.9 0-1.700-.1-2.500-.3" stroke-dasharray="3.200 3"/><circle cx="7.800" cy="17" r="2"/><path d="M7 19c-.2 1.200-1 2-2 2.500"/>',text:'<path d="M5 7V4.500h14V7M12 4.500v15M9 19.500h6"/>',image:'<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><circle cx="9" cy="10" r="1.700"/><path d="m4 17 5-4 3.500 2.700L16 12l4.500 4"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',dots:'<circle cx="5.500" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.500" cy="12" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>',set:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>'};

/* ---------- Muster, wie im Planer ---------- */
const uri=(w,h,b)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${b}</svg>`)}")`;
const leo=()=>{let q=11,r=()=>(q=(q*16807)%2147483647)/2147483647,o='';const pts=[];for(let k=0;k<900&&pts.length<34;k++){const x=r()*260,y=r()*260;if(pts.every(p=>{let a=Math.abs(p[0]-x),b=Math.abs(p[1]-y);a=Math.min(a,260-a);b=Math.min(b,260-b);return a*a+b*b>1250}))pts.push([x,y])}
 pts.forEach(([x,y])=>{const R=9+r()*5,rot=r()*360,sq=.72+r()*.3;let g=`<ellipse rx="${R*.75}" ry="${R*.7*sq}" fill="#e8a0a8" opacity=".5"/>`;const n=2+Math.floor(r()*2);for(let i=0;i<n;i++){const a0=i*2*Math.PI/n+r()*.4,a1=a0+2*Math.PI/n*(.6+r()*.16);g+=`<path d="M${R*Math.cos(a0)} ${R*sq*Math.sin(a0)}A${R} ${R*sq} 0 0 1 ${R*Math.cos(a1)} ${R*sq*Math.sin(a1)}" fill="none" stroke="#1e030c" stroke-width="${5+r()*3}" stroke-linecap="round"/>`}
  for(const dx of[-260,0,260])for(const dy of[-260,0,260])if(x+dx>-25&&x+dx<285&&y+dy>-25&&y+dy<285)o+=`<g transform="translate(${x+dx} ${y+dy}) rotate(${rot})">${g}</g>`});return uri(260,260,o)};
const bow='<path d="M0 0C-9-15-27-14-25 0-27 14-9 15 0 0 9-15 27-14 25 0 27 14 9 15 0 0Z" fill="#ffc4d2"/><path d="M-2 3C-6 13-12 20-19 25M2 3C6 13 12 20 19 25" stroke="#ffc4d2" stroke-width="5" fill="none" stroke-linecap="round"/><circle r="5" fill="#f08ba6"/>';
const flo=c=>[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="7" ry="10" fill="${c}" transform="rotate(${a})"/>`).join('')+'<circle r="5" fill="#f3c25e"/>';
const PAT={leo:leo(),karo:uri(96,96,'<g fill="#fff"><path opacity=".16" d="M0 12h96v30H0z"/><path opacity=".16" d="M12 0h30v96H12z"/><path opacity=".5" d="M0 66h96v2H0zM66 0h2v96h-2z"/></g><path opacity=".35" fill="#000" d="M0 78h96v9H0zM78 0h9v96h-9z"/>'),schleife:uri(130,130,`<g transform="translate(34 32) rotate(-10)">${bow}</g><g transform="translate(98 96) rotate(12)">${bow}</g>`),blume:uri(120,120,`<g transform="translate(28 30)">${flo('#ffd3dd')}</g><g transform="translate(88 86) rotate(30)">${flo('#f59ab3')}</g><g transform="translate(92 24) scale(.55)">${flo('#fff')}</g><g transform="translate(26 92) scale(.6)">${flo('#f59ab3')}</g>`),pur:'none'};
const PN={leo:'Leo',karo:'Karo',schleife:'Schleifen',blume:'Blumen',pur:'Schlicht'};
const PAPER={kariert:'Kariert',liniert:'Liniert',punkte:'Gepunktet',blanko:'Blanko',cornell:'Cornell',vokabeln:'Vokabeln'},TINT={weiss:'#ffffff',creme:'#fdf7e8',rose:'#fef1f4'},TN={weiss:'Weiß',creme:'Creme',rose:'Rosé'};

/* ---------- Einstellungen ---------- */
const S={name:'Ceren',look:'bordeaux',tool:'pen',pen:{k:'kuli',i:0,w:1},marker:{i:0,w:1},pc:['#1c1c28','#1f4fa3','#b3243f','#2e7d4f','#d8497c'],mc:['#ffe14d','#ff9ec0','#9be38a','#8fd3ff','#ffb766'],pw:[.9,1.5,2.6],mw:[8,14,22],ew:[14,28,56],er:{w:1,m:'strich',only:0,back:0},text:{s:16,b:0,i:0},finger:'auto',penSeen:0,hold:1,taps:1,paper:'kariert',tint:'weiss',rand:0,quer:0,bak:0,open:''};
try{const o=JSON.parse(localStorage.getItem('hefte1')||'{}');for(const k in S)if(k in o&&typeof o[k]==typeof S[k])S[k]=S[k]&&typeof S[k]=='object'&&!Array.isArray(S[k])?{...S[k],...o[k]}:o[k]}catch(e){}
const saveS=()=>{try{localStorage.setItem('hefte1',JSON.stringify(S))}catch(e){}};
const skin=()=>{document.documentElement.dataset.look=S.look;$('#hero').style.backgroundImage=PAT.leo};

/* ---------- Datenbank ---------- */
const DB=(()=>{let d=null;const mem={books:new Map,pages:new Map,files:new Map,thumbs:new Map};let useMem=0;
 const open=()=>d||(d=new Promise((ok,no)=>{const r=indexedDB.open('hefte-db',1);r.onupgradeneeded=()=>{for(const s in mem)r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>{const b=r.result;b.onclose=()=>d=null;b.onversionchange=()=>{b.close();d=null};ok(b)};r.onerror=()=>no(r.error)}));
 const run=async(st,mode,f,again)=>{if(useMem)return;try{const b=await open();return await new Promise((ok,no)=>{const t=b.transaction(st,mode),r=f(t.objectStore(st));t.oncomplete=()=>ok(r&&r.result);t.onabort=t.onerror=()=>no(t.error||r&&r.error)})}
  catch(e){d=null;if(e&&e.name=='QuotaExceededError')throw e;if(!again)return run(st,mode,f,1);throw e}};
 return{init:async()=>{try{await run('books','readonly',s=>s.count())}catch(e){useMem=1}return!useMem},
  get:async(s,i)=>useMem?mem[s].get(i):run(s,'readonly',o=>o.get(i)),all:async s=>useMem?[...mem[s].values()]:run(s,'readonly',o=>o.getAll()),
  put:async(s,v)=>useMem?void mem[s].set(v.id,v):run(s,'readwrite',o=>o.put(v)),del:async(s,i)=>useMem?void mem[s].delete(i):run(s,'readwrite',o=>o.delete(i)),keys:async s=>useMem?[...mem[s].keys()]:run(s,'readonly',o=>o.getAllKeys())}})();
const put=(s,v)=>DB.put(s,v).catch(e=>{toast(e&&e.name=='QuotaExceededError'?'Der Speicher ist voll. Bitte ein Backup sichern und alte Hefte löschen.':'Speichern hat nicht geklappt. Bitte die App neu öffnen.');throw e});
let books=[];

/* ---------- Tinte ---------- */
/* Punkte liegen als Float32Array [x,y,druck, …] in Seiteneinheiten (1 = 1/72 Zoll) */
const KIND={kuli:{thinning:.2,smoothing:.55,streamline:.28},fueller:{thinning:.62,smoothing:.55,streamline:.3},pinsel:{thinning:.85,smoothing:.6,streamline:.36},marker:{thinning:0,smoothing:.6,streamline:.3}},KN={kuli:'Kuli',fueller:'Füller',pinsel:'Pinsel'};
const outline=(it,live)=>{const a=[],p=it.p;for(let i=0;i<p.length;i+=3)a.push([p[i],p[i+1],it.m?.5:Math.pow(p[i+2],.62)]);const o=KIND[it.k]||KIND.kuli,t=it.k=='pinsel'&&!it.n?{start:{taper:it.w*3},end:{taper:live?0:it.w*4}}:{};return Freehand.getStroke(a,{size:it.w,...o,...t,simulatePressure:!!it.m&&it.k!='marker',last:!live})};
const trace=(o,mv,q,z)=>{const n=o.length;if(n<3)return;mv((o[n-1][0]+o[0][0])/2,(o[n-1][1]+o[0][1])/2);for(let i=0;i<n;i++){const a=o[i],b=o[(i+1)%n];q(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}z()};
const PC=new WeakMap;
const pathOf=(it,live)=>{let c=!live&&PC.get(it);if(c)return c;c=new Path2D;if(it.g){const p=it.p;c.moveTo(p[0],p[1]);for(let i=3;i<p.length;i+=3)c.lineTo(p[i],p[i+1]);if(it.z)c.closePath()}else{const o=outline(it,live);trace(o,(x,y)=>c.moveTo(x,y),(a,b,x,y)=>c.quadraticCurveTo(a,b,x,y),()=>c.closePath())}if(!live)PC.set(it,c);return c};
const boxPts=(p,w)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=3){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a-w,b-w,c+w,d+w]};
const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],uni=(a,b)=>a?[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]:b;
const mkS=(o)=>({...o,b:boxPts(o.p,o.w+1)});
const font=t=>`${t.f?700:400} ${t.s}px Figtree,sans-serif`,mc=document.createElement('canvas').getContext('2d');
const lines=t=>{mc.font=font(t);const out=[];for(const para of t.v.split('\n')){let l='';for(const w of para.split(/(?<=\s)/)){if(l&&mc.measureText((l+w).trimEnd()).width>t.w){out.push(l);l=''}if(mc.measureText(w).width>t.w){for(const ch of w){if(mc.measureText(l+ch).width>t.w){out.push(l);l=''}l+=ch}}else l+=w}out.push(l)}return out};
const mkT=t=>{const L=lines(t);mc.font=font(t);const w=Math.max(12,...L.map(l=>mc.measureText(l).width));return{...t,L,b:[t.x-2,t.y-2,t.x+w+3,t.y+L.length*t.s*1.3+3]}};
const mkI=o=>({...o,b:[o.x,o.y,o.x+o.w,o.y+o.h]});
const drawText=(c,t)=>{c.font=font(t);c.fillStyle=t.c;c.textBaseline='alphabetic';t.L.forEach((l,i)=>c.fillText(l.trimEnd(),t.x,t.y+(i+.93)*t.s*1.3-t.s*.05))};
function drawItem(c,it,live){if(it.t=='t')return drawText(c,it);if(it.t=='i'){const m=IM.get(it.f);if(m&&m.im)c.drawImage(m.im,it.x,it.y,it.w,it.h);return}
 const mk=it.k=='marker';if(mk&&!live){c.save();c.globalAlpha=.5;c.globalCompositeOperation='multiply'}const p=pathOf(it,live);if(it.g){c.strokeStyle=it.c;c.lineWidth=it.w;c.lineJoin=c.lineCap='round';c.stroke(p)}else{c.fillStyle=it.c;c.fill(p)}if(mk&&!live)c.restore()}
/* Bilder */
const IM=new Map;
const loadIm=f=>{let m=IM.get(f);if(m)return m.p;m={im:null};IM.set(f,m);return m.p=(async()=>{const r=await DB.get('files',f);if(!r)return;const u=URL.createObjectURL(new Blob([r.data],{type:r.type})),im=new Image;im.src=u;await im.decode().catch(()=>{});if(im.naturalWidth)m.im=im;URL.revokeObjectURL(u)})()};
const needIm=r=>Promise.all(r.items.filter(i=>i.t=='i').map(i=>loadIm(i.f)));

/* ---------- Papier ---------- */
/* liefert Linien als [x1,y1,x2,y2,farbe,breite] und Punkte als [x,y] für Bildschirm und PDF */
const ruling=r=>{const{w,h}=r,L=[],D=[],G='#c3cfdf',M='#e88fa3';
 if(r.paper=='kariert'){const s=14.17,x0=(w%s)/2,y0=(h%s)/2;for(let x=x0;x<w;x+=s)L.push([x,0,x,h,G,.5]);for(let y=y0;y<h;y+=s)L.push([0,y,w,y,G,.5])}
 if(r.paper=='punkte')for(let y=(h%14.17)/2;y<h;y+=14.17)for(let x=(w%14.17)/2;x<w;x+=14.17)D.push([x,y]);
 if(['liniert','cornell','vokabeln'].includes(r.paper))for(let y=68;y<h-28;y+=25.5)L.push([0,y,w,y,G,.7]);
 if(r.paper=='cornell'){const f=h<300?60:150;L.push([w*.28,0,w*.28,h-f,M,1],[0,h-f,w,h-f,M,1])}
 if(r.paper=='vokabeln')L.push([w/2,0,w/2,h,M,1],[0,68,w,68,M,1.2]);
 if(r.rand&&r.paper!='cornell'){const m=w<300?34:71;L.push([m,0,m,h,M,1])};return{L,D}};
function drawPaper(c,r){c.fillStyle=TINT[r.tint]||'#fff';c.fillRect(0,0,r.w,r.h);const{L,D}=ruling(r);for(const[a,b,x,y,f,w]of L){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}if(D.length){c.fillStyle='#a9b6c9';c.beginPath();for(const[x,y]of D){c.moveTo(x+.8,y);c.arc(x,y,.8,0,7)}c.fill()}}
const size=q=>q?[841.89,595.28]:[595.28,841.89];
const newPage=(o={})=>{const[w,h]=o.w?[o.w,o.h]:size(o.quer??S.quer);return{id:id(),w,h,paper:o.paper??S.paper,tint:o.tint??S.tint,rand:o.rand??S.rand,items:[]}};

/* ---------- PDF lesen ---------- */
const script=u=>script[u]||(script[u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{delete script[u];no(new Error('lib'))};document.head.append(s)}));
const pdfjs=async()=>{await script('lib/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js';return pdfjsLib};
const PD=new Map;
const openPdf=(f,data)=>{if(!PD.has(f))PD.set(f,(async()=>{const l=await pdfjs();data=data||(await DB.get('files',f)).data;return l.getDocument({data:new Uint8Array(data.slice(0)),isEvalSupported:false}).promise})().catch(e=>{PD.delete(f);throw e}));return PD.get(f)};
/* Teil einer PDF-Seite zeichnen: Ausschnitt x,y,w,h in Seiteneinheiten */
async function pdfBit(r,k,x=0,y=0,w=r.w,h=r.h){const d=await openPdf(r.pdf.f),pg=await d.getPage(r.pdf.n),v=pg.getViewport({scale:r.pdf.s*k,offsetX:-x*k,offsetY:-y*k}),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;return c}
async function renderPage(r,k){await needIm(r);const c=document.createElement('canvas');c.width=Math.round(r.w*k);c.height=Math.round(r.h*k);const x=c.getContext('2d');if(r.pdf){try{const b=await pdfBit(r,k);x.drawImage(b,0,0);b.width=0}catch(e){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}}x.scale(k,k);if(!r.pdf)drawPaper(x,r);r.items.forEach(i=>drawItem(x,i));return c}

/* ========== Regal ========== */
let q='',nf='';
const cover=b=>`<span class="cov" style='--c:${b.c};background-image:${PAT[b.pat]||'none'}'>${b.pin?'<i></i>':''}<span class="lab">${esc(b.n||'Ohne Namen')}${b.s?`<small>${esc(b.s)}</small>`:''}</span></span>`;
const when=u=>{const d=new Date(u),n=Math.round((new Date().setHours(0,0,0,0)-new Date(u).setHours(0,0,0,0))/864e5);return n<=0?'heute':n==1?'gestern':`${d.getDate()}. ${MN[d.getMonth()].slice(0,3)}`};
const shelf=()=>{const L=books.filter(b=>(!nf||b.s==nf)&&(!q||(b.n+' '+b.s).toLowerCase().includes(q.toLowerCase()))).sort((a,b)=>(b.pin||0)-(a.pin||0)||b.u-a.u);
 return`${q?'':`<div class="bk"><button class="newb" data-a="newbook">${svg(I.plus)}Neues Heft</button></div>`}${L.map(b=>`<div class="bk"><button data-a="open" data-v="${b.id}" aria-label="${esc(b.n)} öffnen">${cover(b)}</button><div class="meta"><span>${b.pages.length} ${b.pages.length==1?'Seite':'Seiten'}, ${when(b.u)}</span><button class="ico" data-a="bmenu" data-v="${b.id}" aria-label="Mehr zu ${esc(b.n)}">${svg(I.dots)}</button></div></div>`).join('')}${q&&!L.length?'<p>Kein Heft gefunden.</p>':''}`};
const ios=()=>{try{return top===self&&(/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)&&!navigator.standalone&&!/claude/.test(location.host)}catch(e){return false}};
function lib(){skin();const d=new Date(),h=d.getHours(),us=[...new Set(books.map(b=>b.s).filter(Boolean))].sort();
 $('#date').textContent=`${DN[d.getDay()]}, ${d.getDate()}. ${MN[d.getMonth()]}`;$('#hi').textContent=`${h<5?'Noch wach':h<11?'Guten Morgen':h<18?'Hey':'Guten Abend'}, ${S.name}`;
 const l=[...books].sort((a,b)=>b.u-a.u)[0];$('#hs').textContent=l?`Zuletzt geschrieben: ${l.n||'Ohne Namen'}`:'Leg dein erstes Heft an und schreib los.';
 const old=books.length&&Date.now()-Math.max(S.bak,Math.min(...books.map(b=>b.made||b.u)))>12096e5;
 $('#main').innerHTML=(ios()?'<div class="note"><p><b>Erst auf den Home-Bildschirm legen:</b> in Safari auf Teilen, dann „Zum Home-Bildschirm“. Schreib danach nur noch dort.</p></div>':'')+(old?'<div class="note"><p>Deine Hefte liegen nur auf diesem Gerät. Zeit für ein Backup.</p><button class="lnk" data-a="bak">Jetzt sichern</button></div>':'')+
 (books.length?`<div class="bar1"><input id="q" type="search" placeholder="Hefte durchsuchen" aria-label="Hefte durchsuchen" value="${esc(q)}">${us.length>1?`<div class="chips"><button class="chip ${nf?'':'on'}" data-a="nf" data-v="">Alle</button>${us.map(s=>`<button class="chip ${nf==s?'on':''}" data-a="nf" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}</div>`:'')+`<div class="shelf" id="shelf">${shelf()}</div>`}
let tt,undoF;function toast(t,u){undoF=u;$('#toast').innerHTML=esc(t)+(u?'<button data-a="undoT">Rückgängig</button>':'');const e=$('#toast');e.hidden=false;try{if(e.matches(':popover-open'))e.hidePopover();e.showPopover()}catch(x){}clearTimeout(tt);tt=setTimeout(()=>$('#toast').hidden=true,u?6000:3600)}

/* ---------- Fenster ---------- */
let F=null;const dlg=$('#dlg');
const sheet=(h,big)=>{const y=dlg.open?dlg.scrollTop:0;dlg.className=big?'big':'';dlg.innerHTML=`<form>${h}</form>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=y};
const close=()=>{if(dlg.open)dlg.close()};
const head=t=>`<div class="row"><h2>${t}</h2><button type="button" class="ico" data-a="close" aria-label="Schließen">${svg(I.x)}</button></div>`;
const seg=(n,a,v)=>`<div class="seg">${a.map(([k,t])=>`<button type="button" class="${String(k)==String(v)?'on':''}" data-a="pick" data-n="${n}" data-v="${esc(k)}" aria-pressed="${String(k)==String(v)}">${t}</button>`).join('')}</div>`;
const box=(l,b)=>`<fieldset class="f"><legend>${l}</legend>${b}</fieldset>`;
const btn=(a,t,alt,v='')=>`<button type="button" class="btn ${alt?'alt':''}" data-a="${a}" data-v="${v}">${t}</button>`;
const paperF=()=>box('Papier',`<div class="paps">${Object.entries(PAPER).map(([k,n])=>`<button type="button" class="${F.paper==k?'on':''}" data-a="pick" data-n="paper" data-v="${k}" aria-pressed="${F.paper==k}"><canvas width="160" height="200" data-p="${k}"></canvas>${n}</button>`).join('')}</div>`)+box('Farbe vom Papier',seg('tint',Object.entries(TN),F.tint))+box('Rand links',seg('rand',[[0,'Ohne'],[1,'Mit Rand']],F.rand));
const paperC=()=>dlg.querySelectorAll('canvas[data-p]').forEach(c=>{const x=c.getContext('2d');x.scale(.8,.8);drawPaper(x,{w:200,h:250,paper:c.dataset.p,tint:F.tint,rand:F.rand})});
function bookForm(err){const nw=!F.id;sheet(head(nw?'Neues Heft':'Heft bearbeiten')+`<div class="mk">${cover(F)}<div style="display:grid;gap:16px"><label class="f"><span>Name</span><input data-n="n" id="fn" value="${esc(F.n)}" placeholder="z. B. Mathe E2" enterkeyhint="done" autocomplete="off"></label>
 ${box('Einband',`<div class="chips" style="gap:4px">${COL.map((c,i)=>`<button type="button" class="cd ${F.c==c?'on':''}" style="--c:${c}" data-a="pick" data-n="c" data-v="${c}" aria-label="Farbe ${i+1}" aria-pressed="${F.c==c}"><i></i></button>`).join('')}</div><div class="pats" style="--c:${F.c}">${Object.entries(PN).map(([k,n])=>`<button type="button" class="${F.pat==k?'on':''}" style='background-image:${PAT[k]}' data-a="pick" data-n="pat" data-v="${k}" aria-label="${n}" aria-pressed="${F.pat==k}"></button>`).join('')}</div>`)}</div></div>
 ${box('Fach',`<div class="chips">${[...new Set([...SUBS,...books.map(b=>b.s).filter(Boolean)])].map(s=>`<button type="button" class="chip ${F.s==s?'on':''}" data-a="pick" data-n="s" data-v="${esc(s)}" aria-pressed="${F.s==s}">${esc(s)}</button>`).join('')}</div><input data-n="s" value="${esc(F.s)}" placeholder="Oder eigenes Fach" aria-label="Eigenes Fach">`)}
 ${nw&&!F.pdf?paperF()+box('Format',seg('quer',[[0,'Hochformat'],[1,'Querformat']],F.quer)):''}<div class="stick">${btn('savebook',nw?'Heft anlegen':'Speichern').replace('class="btn','style="width:100%" class="btn')}</div>`);paperC()}
const guessLook=()=>{const n=books.length;return{c:COL[n%COL.length],pat:['leo','schleife','karo','blume','pur'][n%5]}};
async function delBook(b){books=books.filter(x=>x!=b);lib();let un=0;toast('Heft gelöscht',()=>{un=1;books.push(b);lib()});
 /* erst nach Ablauf der Rückgängig-Zeit wirklich löschen */
 setTimeout(async()=>{if(un)return;await DB.del('books',b.id);for(const p of b.pages){await DB.del('pages',p.id);await DB.del('thumbs',p.id)}gc()},6500)}
/* Dateien ohne Seite aufräumen */
async function gc(){const used=new Set;for(const k of await DB.keys('pages')){const r=await DB.get('pages',k);if(r.pdf)used.add(r.pdf.f);r.items.forEach(i=>i.f&&i.t=='i'&&used.add(i.f))}if(clip)clip.forEach(i=>i.t=='i'&&used.add(i.f));if(E)return;for(const k of await DB.keys('files'))if(!used.has(k))await DB.del('files',k)}

/* ---------- PDF importieren ---------- */
const progress=(t,p)=>{if(!F||F.k!='busy'){F={k:'busy'};sheet(`<h2 id="bt"></h2><div class="pr"><i id="bp"></i></div>`)}$('#bt').textContent=t;$('#bp').style.width=p*100+'%'};
async function readPdf(file){progress('PDF wird gelesen …',.05);const data=await file.arrayBuffer(),f=id(),d=await openPdf(f,data),out=[];
 for(let n=1;n<=d.numPages;n++){const pg=await d.getPage(n),v=pg.getViewport({scale:1}),s=(v.width>v.height?841.89:595.28)/v.width,m=pg.getViewport({scale:s}).transform;out.push({...newPage({w:v.width*s,h:v.height*s,paper:'blanko',tint:'weiss',rand:0}),pdf:{f,n,s,m:[...m]}});progress(`Seite ${n} von ${d.numPages}`,n/d.numPages)}
 await put('files',{id:f,data,type:'application/pdf',n:file.name});for(const p of out)await put('pages',p);return out}
async function importPdf(file){try{const P=await readPdf(file),meta=P.map(({id,w,h})=>({id,w,h}));
 if(E){const at=cur();E.b.pages.splice(at+1,0,...meta);touch();relayout();goto(at+1);close();F=null;toast(`${P.length} ${P.length==1?'Seite':'Seiten'} eingefügt`)}
 else{const b={id:id(),n:file.name.replace(/\.pdf$/i,'').slice(0,60),s:nf,...guessLook(),pages:meta,cur:0,made:Date.now(),u:Date.now()};books.push(b);await put('books',b);F=null;close();openBook(b)}}
 catch(e){F=null;close();toast(e&&e.name=='PasswordException'?'Dieses PDF ist mit einem Passwort geschützt.':'Dieses PDF lässt sich nicht öffnen.')}}

/* ========== Schreibansicht ========== */
let E=null,V={x:0,y:0,s:1},W=0,H=0,dpr=1,K=2,ox=0,oy=0,sel=null,clip=null,act=null,settled=true,setT,tedit=null,saveT=new Map;
const cb=$('#cb'),cl=$('#cl'),B=cb.getContext('2d'),L=cl.getContext('2d',{desynchronized:true}),stage=$('#stage'),ring=$('#ring');
const GAP=18;
async function openBook(b){E={b,P:[],un:[],re:[]};S.open=b.id;saveS();$('#lib').hidden=true;$('#ed').hidden=false;document.body.style.overflow='hidden';bars();measure();relayout();fit();goto(clamp(b.cur||0,0,b.pages.length-1))}
async function closeBook(){endText();desel();await flush();const b=E.b;b.cur=cur();for(const p of E.P)drop(p);put('books',b).catch(()=>{});E=null;PD.forEach(p=>p.then(d=>d.destroy()).catch(()=>{}));PD.clear();IM.clear();S.open='';saveS();hidePop();$('#ed').hidden=true;$('#lib').hidden=false;document.body.style.overflow='';lib();gc()}
function relayout(){const old=new Map(E.P.map(p=>[p.id,p]));let y=0;E.P=E.b.pages.map(m=>{const p=old.get(m.id)||{id:m.id};old.delete(m.id);p.w=m.w;p.h=m.h;p.y=y;p.x=-m.w/2;y+=m.h+GAP;return p});old.forEach(drop);E.h=y-GAP;clampV();view();label()}
const drop=p=>{if(p.cv){p.cv.width=0;p.cv=null}if(p.bg){p.bg.width=0;p.bg=null}if(p.hi){p.hi.c.width=0;p.hi=null}};
function measure(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3);W=r.width;H=r.height;ox=r.left;oy=r.top;dpr=d;for(const c of[cb,cl]){c.width=Math.round(W*d);c.height=Math.round(H*d)}}
const fitS=p=>Math.min((W-20)/p.w,1050/p.w);
function fit(){const i=cur(),p=E.P[i]||E.P[0],s=fitS(p),wy=(0-V.y)/V.s;V.s=s;V.x=W/2;V.y=-wy*s;const k=clamp(dpr*s,1.4,3.1);if(Math.abs(k-K)>.05||!K){K=k;E.P.forEach(drop)}clampV();settle(1)}
function goto(i){const p=E.P[i];if(!p)return;V.x=W/2;V.y=10-p.y*V.s;clampV();settle(1)}
function clampV(){if(!E||!E.P.length)return;const mw=Math.max(...E.P.map(p=>p.w))*V.s,top=E.P[0].y;if(mw<=W-8)V.x=W/2;else V.x=clamp(V.x,W-8-mw/2,mw/2+8);const hi=14,lo=H-E.h*V.s-110;V.y=lo>hi?hi:clamp(V.y,lo,hi)}
const cur=()=>{if(!E||!E.P.length)return 0;const y=(H*.42-V.y)/V.s;let i=E.P.findIndex(p=>y<p.y+p.h+GAP/2);return i<0?E.P.length-1:i};
const vis=(m=0)=>E.P.filter(p=>(p.y+p.h)*V.s+V.y>-m&&p.y*V.s+V.y<H+m);
/* Seite laden und als Bild vorhalten; beim Scrollen wird nur das Bild verschoben */
async function load(p){if(p.rec)return p.rec;if(!p.ld)p.ld=DB.get('pages',p.id).then(async r=>{r=r||{...newPage({w:p.w,h:p.h}),id:p.id};await document.fonts.load('16px Figtree').catch(()=>{});r.items=r.items.map(i=>i.t=='t'?mkT(i):i);await needIm(r);p.rec=r;return r}).catch(e=>{p.ld=null;throw e});return p.ld}
async function ready(p){if(p.busy)return;p.busy=1;try{await load(p);if(!E||!E.P.includes(p))return;if(!p.cv){p.cv=document.createElement('canvas');p.cv.width=Math.round(p.w*K);p.cv.height=Math.round(p.h*K);paint(p);view();
  if(p.rec.pdf&&!p.bg){const k=K,b=await pdfBit(p.rec,k).catch(()=>null);if(!E||!p.cv||k!=K){if(b)b.width=0}else if(b){p.bg=b;paint(p);view()}}}}catch(e){}finally{p.busy=0}}
function bgTo(c,p){if(p.rec.pdf){c.fillStyle='#fff';c.fillRect(0,0,p.w,p.h);if(p.bg)c.drawImage(p.bg,0,0,p.w,p.h)}else drawPaper(c,p.rec)}
function paint(p,r){const c=p.cv&&p.cv.getContext('2d');if(!c)return;c.save();c.setTransform(p.cv.width/p.w,0,0,p.cv.height/p.h,0,0);if(r){c.beginPath();c.rect(r[0]-1,r[1]-1,r[2]-r[0]+2,r[3]-r[1]+2);c.clip()}bgTo(c,p);for(const i of p.rec.items)if((!r||hit(i.b,r))&&!(p.hide&&p.hide.has(i)))drawItem(c,i);c.restore()}
const rs=(p,b)=>[(b[0]+p.x)*V.s+V.x,(b[1]+p.y)*V.s+V.y,(b[2]+p.x)*V.s+V.x,(b[3]+p.y)*V.s+V.y];
const sharp=()=>settled&&V.s*dpr>K*1.15;
function view(r){if(!E)return;const c=B;c.save();c.setTransform(dpr,0,0,dpr,0,0);if(r){c.beginPath();c.rect(Math.floor(r[0])-2,Math.floor(r[1])-2,Math.ceil(r[2]-r[0])+5,Math.ceil(r[3]-r[1])+5);c.clip()}c.clearRect(0,0,W,H);
 for(const p of vis()){const[x,y,X,Y]=rs(p,[0,0,p.w,p.h]);if(r&&!hit([x,y,X,Y],r))continue;c.fillStyle='#35101c22';c.fillRect(x-1,y+2,X-x+2,Y-y+1);if(!p.cv){c.fillStyle='#fff';c.fillRect(x,y,X-x,Y-y);continue}
  if(!sharp())c.drawImage(p.cv,x,y,X-x,Y-y);
  else{c.save();c.beginPath();c.rect(x,y,X-x,Y-y);c.clip();c.translate(x,y);c.scale(V.s,V.s);bgTo(c,p);if(p.hi)c.drawImage(p.hi.c,p.hi.x,p.hi.y,p.hi.w,p.hi.h);const q=r||[0,0,W,H],z=[(q[0]-x)/V.s-2,(q[1]-y)/V.s-2,(q[2]-x)/V.s+2,(q[3]-y)/V.s+2];for(const i of p.rec.items)if(hit(i.b,z)&&!(p.hide&&p.hide.has(i)))drawItem(c,i);c.restore()}}
 c.restore();if(r)return;
 const a=$('#addp');a.style.left=V.x+'px';a.style.top=E.h*V.s+V.y+26+'px';const f=Math.abs(V.s/fitS(E.P[cur()])-1)>.04;$('#fitb').hidden=!f;if(f)$('#fitb').textContent=Math.round(V.s/fitS(E.P[cur()])*100)+' %, einpassen';placeSel();label()}
let raf=0;const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;view()})};
function moving(){settled=false;for(const p of E.P)if(p.hi){p.hi.c.width=0;p.hi=null}later();for(const p of vis())if(!p.cv)ready(p);clearTimeout(setT);setT=setTimeout(()=>settle(),130)}
function settle(now){clearTimeout(setT);settled=true;if(!E)return;const near=vis(H*.6),v=vis();for(const p of E.P)if(!near.includes(p)){drop(p);if(!saveT.has(p.id)&&p.rec&&!E.un.concat(E.re).some(o=>o.some(z=>z.i==p.id))){p.rec=null;p.ld=null}}view();
 (async()=>{for(const p of v)await ready(p);for(const p of near)await ready(p)})();if(sharp())hires()}
let hiN=0;async function hires(){const n=++hiN;for(const p of vis()){await load(p);if(!p.rec.pdf)continue;const[x,y]=rs(p,[0,0,0,0]),a=Math.max(0,-x/V.s),b=Math.max(0,-y/V.s),w=Math.min(p.w,(W-x)/V.s)-a,h=Math.min(p.h,(H-y)/V.s)-b;if(w<2||h<2)continue;const k=V.s*dpr,c=await pdfBit(p.rec,k,a,b,w,h).catch(()=>null);if(!E||n!=hiN||!sharp()||k!=V.s*dpr){if(c)c.width=0;return}if(c){p.hi={c,x:a,y:b,w:c.width/k,h:c.height/k};view()}}}

/* ---------- Ändern, Rückgängig, Speichern ---------- */
const touch=()=>{E.b.u=Date.now();clearTimeout(touch.t);const b=E.b;touch.t=setTimeout(()=>{b.cur=E&&E.b==b?cur():b.cur;put('books',b).catch(()=>{})},700)};
const store=r=>({...r,items:r.items.map(({L,...i})=>i)});
function dirty(p){clearTimeout(saveT.get(p.id));saveT.set(p.id,setTimeout(()=>write(p),600));touch()}
async function write(p){clearTimeout(saveT.get(p.id));saveT.delete(p.id);if(p.rec){const c=p.cv;await put('pages',store(p.rec)).catch(()=>{});if(c&&c.width)thumb(p.id,c)}}
const thumb=(i,c)=>{const t=document.createElement('canvas');t.width=280;t.height=Math.round(280*c.height/c.width);const x=t.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,t.width,t.height);const u=t.toDataURL('image/jpeg',.82);DB.put('thumbs',{id:i,u}).catch(()=>{});return u};
async function flush(){endText();if(!E)return;const a=E.P.filter(p=>saveT.has(p.id));clearTimeout(touch.t);if(a.length)E.b.u=Date.now();E.b.cur=cur();const b=E.b;await Promise.all([...a.map(write),DB.put('books',b).catch(()=>{})])}
const diff=(a,b)=>{const A=new Set(a),Z=new Set(b);let r=null;for(const i of a)if(!Z.has(i))r=uni(r,i.b);for(const i of b)if(!A.has(i))r=uni(r,i.b);return r};
const redraw=(p,r)=>{if(!r)return;paint(p,r);view(rs(p,r))};
function commit(ch){ch=ch.filter(c=>c.a!=c.b);if(!ch.length)return;E.un.push(ch);if(E.un.length>120)E.un.shift();E.re=[];for(const c of ch){const p=E.P.find(p=>p.id==c.i);if(p)dirty(p)}btns()}
function setItems(p,b){const a=p.rec.items;p.rec.items=b;redraw(p,diff(a,b));commit([{i:p.id,a,b}])}
async function hist(from,to,k){endText();desel();const o=from.pop();if(!o)return;for(const c of o){const n=E.P.findIndex(p=>p.id==c.i),p=E.P[n];if(!p)continue;await load(p);const a=p.rec.items;p.rec.items=c[k];if(!vis().includes(p))goto(n);redraw(p,diff(a,c[k]));dirty(p)}to.push(o);btns()}
const undo=()=>hist(E.un,E.re,'a'),redo=()=>hist(E.re,E.un,'b');

/* ---------- Leisten ---------- */
function bars(){$('#top').innerHTML=`<button class="ico" data-a="back" aria-label="Zurück zu den Heften">${svg(I.back)}</button><button class="ico" data-a="pages" aria-label="Seitenübersicht">${svg(I.grid)}</button><h2 id="ttl"></h2><button id="pg" data-a="pages"></button><button class="ico" id="bu" data-a="undo" aria-label="Rückgängig">${svg(I.undo)}</button><button class="ico" id="br" data-a="redo" aria-label="Wiederholen">${svg(I.redo)}</button><button class="ico" data-a="addmenu" aria-label="Seite hinzufügen">${svg(I.add)}</button><button class="ico" data-a="exp" aria-label="Exportieren">${svg(I.share)}</button>`;$('#ttl').textContent=E.b.n||'Ohne Namen';tools();btns();label()}
const btns=()=>{if($('#bu')){$('#bu').disabled=!E.un.length;$('#br').disabled=!E.re.length}},label=()=>{const e=$('#pg');if(e&&E)e.textContent=`${cur()+1} / ${E.P.length||E.b.pages.length}`};
const cols=()=>S.tool=='marker'?[S.mc,S.marker]:S.tool=='text'?[S.pc,S.text]:S.tool=='pen'?[S.pc,S.pen]:null,wids=()=>S.tool=='marker'?[S.mw,S.marker]:S.tool=='pen'?[S.pw,S.pen]:S.tool=='eraser'?[S.ew,S.er]:null;
function tools(){const T=[['pen','Stift'],['marker','Marker'],['eraser','Radierer'],['lasso','Lasso'],['text','Text']],c=cols(),w=wids();
 $('#tb').innerHTML=T.map(([k,n])=>`<button class="tl ${S.tool==k?'on':''}" data-a="tool" data-v="${k}" aria-label="${n}" aria-pressed="${S.tool==k}">${svg(I[k])}</button>`).join('')+`<button class="tl" data-a="img" aria-label="Bild einfügen">${svg(I.image)}</button>`+(c?'<hr>'+c[0].map((x,i)=>`<button class="cd ${c[1].i==i?'on':''}" style="--c:${x}" data-a="col" data-v="${i}" aria-label="Farbe ${i+1}" aria-pressed="${c[1].i==i}"><i></i></button>`).join(''):'')+(w?'<hr>'+w[0].map((x,i)=>`<button class="wd ${S.tool=='eraser'?'r':''} ${w[1].w==i?'on':''}" data-a="wid" data-v="${i}" aria-label="Stärke ${i+1}" aria-pressed="${w[1].w==i}"><i style="${S.tool=='eraser'?`width:${10+i*8}px;height:${10+i*8}px`:`height:${S.tool=='marker'?clamp(x*.8,5,24):clamp(x*2,2,16)}px`}"></i></button>`).join(''):'')+(S.tool=='lasso'&&clip?'<hr>'+btn('paste','Einfügen',1):'')+(S.tool!='lasso'?`<hr><button class="tl" data-a="opt" aria-label="Werkzeug einstellen">${svg(I.set)}</button>`:'');stage.style.cursor=S.tool=='eraser'?'none':S.tool=='text'?'text':'crosshair'}
let popK='';const pop=$('#pop');const hidePop=()=>{pop.hidden=true;popK=''};
function showPop(k){popK=k;let h='';const tg=(n,t,v)=>`<button class="tog" data-a="tog" data-v="${n}" aria-pressed="${!!v}"><span>${t}</span></button>`;
 if(k=='col'){const[a,o]=cols();h=`<h3>Farbe ändern</h3><div class="pal">${PAL.map(c=>`<button class="cd ${a[o.i]==c?'on':''}" style="--c:${c}" data-a="setcol" data-v="${c}" aria-label="${c}"><i></i></button>`).join('')}</div><label class="f"><span>Eigene Farbe</span><input type="color" id="cc" value="${a[o.i]}"></label>`}
 if(k=='wid'){const[a,o]=wids(),t=S.tool,r=t=='pen'?[.4,8,.1]:t=='marker'?[5,40,1]:[8,120,2];h=`<h3>Stärke ändern</h3><div style="height:44px;display:grid;place-items:center"><i id="wp" style="display:block;border-radius:40px"></i></div><input type="range" id="wr" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${a[o.w]}" aria-label="Stärke">`}
 if(k=='opt'){const t=S.tool;
  if(t=='pen')h=`<h3>Stift</h3>${seg('penk',Object.entries(KN),S.pen.k)}<p class="mut">${{kuli:'Gleichmäßig, gut zum Mitschreiben.',fueller:'Fester drücken macht die Linie breiter.',pinsel:'Stark druckabhängig, für Überschriften.'}[S.pen.k]}</p>${tg('hold','Formen begradigen: am Ende kurz stillhalten',S.hold)}`;
  if(t=='marker')h=`<h3>Marker</h3>${tg('hold','Gerade Linie: am Ende kurz stillhalten',S.hold)}`;
  if(t=='eraser')h=`<h3>Radierer</h3>${seg('erm',[['strich','Ganzer Strich'],['genau','Genau']],S.er.m)}${tg('only','Nur Marker radieren',S.er.only)}${tg('back','Danach zurück zum Stift',S.er.back)}<button class="btn alt" data-a="clear">Seite leeren</button>`;
  if(t=='text')h=`<h3>Text</h3><label class="f"><span id="tsl">Größe ${S.text.s}</span><input type="range" id="ts" min="9" max="60" value="${S.text.s}"></label>${tg('bold','Fett',S.text.b)}`;
  h+=`<h3>Finger und Hand</h3>${seg('finger',[['auto','Automatisch'],['malt','Zeichnet'],['scroll','Scrollt']],S.finger)}<p class="mut">${S.finger=='auto'?'Sobald der Apple Pencil erkannt ist, schreibt nur noch er. Finger und Handballen malen nichts.':S.finger=='malt'?'Finger zeichnen auch. Der Handballen kann dann Striche machen.':'Nur der Stift schreibt.'}</p>${tg('taps','Zwei Finger tippen: Rückgängig',S.taps)}`}
 pop.innerHTML=h;pop.hidden=false;const r=$('#tb').getBoundingClientRect();pop.style.top=r.bottom+8+'px';pop.style.left=Math.max(10,(innerWidth-pop.offsetWidth)/2)+'px';if(k=='wid')wprev()}
const wprev=()=>{const[a,o]=wids(),i=$('#wp'),v=a[o.w];if(S.tool=='eraser')i.style.cssText=`display:block;width:${v}px;height:${v}px;border:2px solid var(--ink);border-radius:50%;zoom:${Math.min(1,42/v)}`;else i.style.cssText=`display:block;border-radius:40px;width:80%;height:${v*Math.min(V.s,1.6)}px;background:${cols()[0][cols()[1].i]}`};

/* ---------- Stift, Finger, Handballen ---------- */
const T=new Map;let G=null,nav=null,inert=0,lastPen=-1e9,V0=null;
const now=()=>performance.now(),wx=e=>(e.clientX-ox-V.x)/V.s,wy=e=>(e.clientY-oy-V.y)/V.s;
const at=e=>{const x=wx(e),y=wy(e);return E.P.find(p=>x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h)};
const fingerDraws=()=>S.finger=='malt'||S.finger=='auto'&&!S.penSeen;
const palm=e=>Math.max(e.width||0,e.height||0)>72;
stage.addEventListener('pointerdown',e=>{if(e.target.closest('#sel,.menu,#txt,#addp,#fitb'))return;e.preventDefault();if(!pop.hidden)hidePop();try{stage.setPointerCapture(e.pointerId)}catch(x){}
 cancelAnimationFrame(inert);const pen=e.pointerType=='pen';
 if(tedit){endText();if(S.tool=='text'){act={k:'none',id:e.pointerId};return}}
 if(pen){lastPen=now();if(!S.penSeen){S.penSeen=1;saveS();if(S.finger=='auto')toast('Stift erkannt. Finger scrollen und zoomen jetzt nur noch.')}
  /* Hand lag schon auf: ihre Berührung vergessen und verschobene Ansicht zurücksetzen */
  if(T.size){if(V0&&now()-V0.t<700&&G&&G.max<2){V={...V0.v};settle()}T.clear();G=nav=null}if(act&&act.touch)cancel();return start(e)}
 if(e.pointerType=='mouse'){if(e.button==1||e.button==2){act={k:'pan',id:e.pointerId,x:e.clientX,y:e.clientY};return}if(e.button==0)start(e);return}
 if(act&&!act.touch||now()-lastPen<400||palm(e))return;
 if(!T.size)G={t:now(),max:0,mv:0,x:e.clientX,y:e.clientY};T.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:now()});G.max=Math.max(G.max,T.size);
 if(T.size==1){V0={v:{...V},t:now()};if(fingerDraws()){start(e);if(act)act.touch=1}}
 else if(act&&act.touch){if(now()-act.t<260||act.k=='ink'&&act.pts.length<18)cancel();else return}
 anchor()});
const anchor=()=>{const a=[...T.values()];if(!a.length){nav=null;return}const x=a.reduce((s,t)=>s+t.x,0)/a.length-ox,y=a.reduce((s,t)=>s+t.y,0)/a.length-oy,d=a.length>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0;nav={x,y,d,v:{...V},vx:0,vy:0,t:now()}};
stage.addEventListener('pointermove',e=>{if(!E)return;const pen=e.pointerType=='pen';if(pen)lastPen=now();
 if(S.tool=='eraser'&&(pen||e.pointerType=='mouse')&&!act)ringAt(e);
 if(act&&act.id==e.pointerId){if(act.k=='pan'){V.x+=e.clientX-act.x;V.y+=e.clientY-act.y;act.x=e.clientX;act.y=e.clientY;clampV();moving();return}return move(e)}
 const t=T.get(e.pointerId);if(!t)return;t.x=e.clientX;t.y=e.clientY;if(Math.hypot(t.x-t.sx,t.y-t.sy)>9&&G)G.mv=1;if(act||!nav||!G||!G.mv)return;
 const a=[...T.values()],x=a.reduce((s,t)=>s+t.x,0)/a.length-ox,y=a.reduce((s,t)=>s+t.y,0)/a.length-oy;let s=nav.v.s;if(a.length>1&&nav.d>20){const f=fitS(E.P[cur()]);s=clamp(nav.v.s*Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)/nav.d,f*.45,f*7)}
 const px=V.x,py=V.y;V.s=s;V.x=x-(nav.x-nav.v.x)*s/nav.v.s;V.y=y-(nav.y-nav.v.y)*s/nav.v.s;const n=now(),dt=Math.max(1,n-nav.t);if(a.length==1){nav.vx=.7*nav.vx+.3*(V.x-px)/dt;nav.vy=.7*nav.vy+.3*(V.y-py)/dt}nav.t=n;clampV();moving()});
const up=e=>{const c=e.type=='pointercancel';if(e.pointerType=='pen')lastPen=now();if(act&&act.id==e.pointerId){if(act.k=='pan')act=null;else if(c&&act.k!='ink')cancel();else finish(e)}
 if(!T.has(e.pointerId))return;T.delete(e.pointerId);const g=G;
 if(T.size)return anchor();G=null;if(!g||!E)return;
 if(!c&&!g.mv&&now()-g.t<300){if(S.taps&&now()-lastPen>900){if(g.max==2){nav=null;return void undo()}if(g.max==3){nav=null;return void redo()}}if(g.max==1&&!fingerDraws()){nav=null;tap(e)}}
 if(nav&&g.mv&&g.max==1&&now()-nav.t<60&&!c){let{vx,vy}=nav,l=now();const go=()=>{if(!E)return;const n=now(),d=Math.min(40,n-l);l=n;V.x+=vx*d;V.y+=vy*d;const f=Math.pow(.9965,d);vx*=f;vy*=f;clampV();moving();if(Math.hypot(vx,vy)>.03)inert=requestAnimationFrame(go)};if(Math.hypot(vx,vy)>.15)go()}nav=null};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
/* verhindert Scribble, Lupe und Browser-Zoom über dem Blatt */
for(const t of['touchstart','touchmove'])stage.addEventListener(t,e=>{if(!e.target.closest('#txt,button'))e.preventDefault()},{passive:false});
for(const t of['gesturestart','gesturechange','dblclick','contextmenu'])$('#ed').addEventListener(t,e=>{if(e.target.id!='txt')e.preventDefault()});
document.addEventListener('gesturestart',e=>e.preventDefault());
stage.addEventListener('pointerleave',()=>{if(!act)ring.hidden=true});
stage.addEventListener('wheel',e=>{e.preventDefault();if(!E||tedit)return;if(e.ctrlKey||e.metaKey){const f=fitS(E.P[cur()]),s=clamp(V.s*Math.exp(-e.deltaY*.008),f*.45,f*7),x=e.clientX-ox,y=e.clientY-oy;V.x=x-(x-V.x)*s/V.s;V.y=y-(y-V.y)*s/V.s;V.s=s}else{V.x-=e.deltaX;V.y-=e.deltaY}clampV();moving()},{passive:false});
const ringAt=e=>{const d=S.ew[S.er.w];ring.hidden=false;ring.style.cssText=`left:${e.clientX-ox}px;top:${e.clientY-oy}px;width:${d}px;height:${d}px`};

function start(e){const p=at(e);let k=S.tool;if(e.buttons&32)k='eraser';if(sel&&k!='text'){desel();if(k=='lasso'){}}if(!p||!p.rec){act={k:'none',id:e.pointerId};return}const x=wx(e)-p.x,y=wy(e)-p.y,b={id:e.pointerId,p,t:now(),x,y,pen:e.pointerType=='pen'};
 if(k=='pen'||k=='marker'){const m=k=='marker',o=m?S.marker:S.pen;act={...b,k:'ink',pts:[],it:{t:'s',k:m?'marker':S.pen.k,c:(m?S.mc:S.pc)[o.i],w:(m?S.mw:S.pw)[o.w],m:b.pen?0:1}};cl.style.mixBlendMode=m?'multiply':'';cl.style.opacity=m?.5:'';addPts(e);hold(e)}
 else if(k=='eraser'){act={...b,k:'erase',be:new Map};ringAt(e);erase(x,y,x,y,p)}
 else if(k=='lasso')act={...b,k:'lasso',pts:[x,y]};
 else act={...b,k:'tap',cx:e.clientX,cy:e.clientY}}
function addPts(e){const a=act,ev=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const c of ev.length?ev:[e]){const x=wx(c)-a.p.x,y=wy(c)-a.p.y,n=a.pts.length;if(n&&Math.hypot(x-a.pts[n-3],y-a.pts[n-2])<.35/V.s)continue;a.pts.push(R(x),R(y),a.pen?R(c.pressure||.02):.5)}}
function hold(e){const a=act;if(!S.hold||a.shape)return;if(!a.hx||Math.hypot(e.clientX-a.hx,e.clientY-a.hy)>4){a.hx=e.clientX;a.hy=e.clientY;clearTimeout(a.ht);a.ht=setTimeout(()=>{if(act!=a)return;const s=shape(a.pts,a.it.k=='marker');if(s){a.shape=s;live()}},520)}}
function move(e){const a=act,x=wx(e)-a.p.x,y=wy(e)-a.p.y;
 if(a.k=='ink'){if(a.shape){if(a.shape.line){a.shape.p=snap([a.shape.p[0],a.shape.p[1],.5,x,y,.5]);liveLater()}return}addPts(e);a.pre=e.getPredictedEvents?e.getPredictedEvents().slice(0,2).map(c=>[wx(c)-a.p.x,wy(c)-a.p.y,a.pen?c.pressure||.02:.5]):[];hold(e);liveLater()}
 else if(a.k=='erase'){ringAt(e);const q=at(e);if(q&&q.rec){if(q!=a.p){a.p=q;a.x=wx(e)-q.x;a.y=wy(e)-q.y}const nx=wx(e)-q.x,ny=wy(e)-q.y;erase(a.x,a.y,nx,ny,q);a.x=nx;a.y=ny}}
 else if(a.k=='lasso'){a.pts.push(x,y);liveLater()}}
let lr=0,ld=null;const liveLater=()=>{if(!lr)lr=requestAnimationFrame(()=>{lr=0;live()})};
const clearL=()=>{L.setTransform(1,0,0,1,0,0);if(ld)L.clearRect(ld[0],ld[1],ld[2],ld[3]);ld=null};
function live(){clearL();const a=act;if(!a||!a.pts)return;const p=a.p,[x,y,X,Y]=rs(p,[0,0,p.w,p.h]);let b;L.save();L.setTransform(dpr,0,0,dpr,0,0);L.beginPath();L.rect(x,y,X-x,Y-y);L.clip();L.translate(x,y);L.scale(V.s,V.s);
 if(a.k=='ink'){const it=a.shape?{...a.it,...a.shape,g:1,p:a.shape.p}:{...a.it,p:a.pre&&a.pre.length?a.pts.concat(...a.pre):a.pts};b=boxPts(it.p,it.w+2);drawItem(L,it,1)}
 else{const q=a.pts;b=[1e9,1e9,-1e9,-1e9];L.beginPath();for(let i=0;i<q.length;i+=2){i?L.lineTo(q[i],q[i+1]):L.moveTo(q[0],q[1]);b=uni(b,[q[i]-4,q[i+1]-4,q[i]+4,q[i+1]+4])}L.setLineDash([6/V.s,5/V.s]);L.lineWidth=1.8/V.s;L.strokeStyle='#8d1f45';L.fillStyle='#8d1f4514';L.fill();L.stroke()}
 L.restore();const r=rs(p,b);ld=[Math.floor(r[0]*dpr)-6,Math.floor(r[1]*dpr)-6,Math.ceil((r[2]-r[0])*dpr)+12,Math.ceil((r[3]-r[1])*dpr)+12]}
function cancel(){const a=act;act=null;if(!a)return;clearTimeout(a.ht);clearL();ring.hidden=true;if(a.be)a.be.forEach((it,p)=>{const o=p.rec.items;p.rec.items=it;redraw(p,diff(o,it))})}
function finish(e){const a=act;act=null;clearTimeout(a.ht);const p=a.p;
 if(a.k=='ink'){if(e.type=='pointerup'&&!a.shape){act=a;addPts(e);act=null}cancelAnimationFrame(lr);lr=0;let it;if(a.shape){const{line,...s}=a.shape;it=mkS({...a.it,...s,g:1,m:0,p:Float32Array.from(s.p)})}else{if(!a.pts.length)return clearL();it=mkS({...a.it,p:Float32Array.from(a.pts)})}
  const o=p.rec.items;p.rec.items=[...o,it];if(p.cv){const c=p.cv.getContext('2d');c.save();c.setTransform(p.cv.width/p.w,0,0,p.cv.height/p.h,0,0);drawItem(c,it);c.restore()}view(rs(p,it.b));clearL();commit([{i:p.id,a:o,b:p.rec.items}])}
 else if(a.k=='erase'){ring.hidden=true;const ch=[];a.be.forEach((o,q)=>ch.push({i:q.id,a:o,b:q.rec.items}));commit(ch);if(S.er.back){S.tool='pen';saveS();tools()}}
 else if(a.k=='lasso'){cancelAnimationFrame(lr);lr=0;clearL();const b=a.pts;let l=0;for(let i=2;i<b.length;i+=2)l+=Math.hypot(b[i]-b[i-2],b[i+1]-b[i-1]);if(l*V.s<14)return pickAt(p,a.x,a.y);const s=p.rec.items.filter(i=>{if(i.t!='s')return inside(b,(i.b[0]+i.b[2])/2,(i.b[1]+i.b[3])/2);let n=0,c=0;for(let j=0;j<i.p.length;j+=3){n++;if(inside(b,i.p[j],i.p[j+1]))c++}return c/n>.6});select(p,s)}
 else if(a.k=='tap'&&Math.hypot(e.clientX-a.cx,e.clientY-a.cy)<14)tap(e)}
function tap(e){const p=at(e);if(!p||!p.rec)return desel();const x=wx(e)-p.x,y=wy(e)-p.y;if(S.tool=='text'){const t=[...p.rec.items].reverse().find(i=>i.t=='t'&&hit(i.b,[x,y,x+.1,y+.1]));editText(p,t||{t:'t',x:Math.min(x,p.w-60),y:Math.max(4,y-S.text.s*.65),s:S.text.s,f:S.text.b,c:S.pc[S.text.i],w:Math.max(60,p.w-Math.min(x,p.w-60)-24),t_:1})}else if(S.tool=='lasso')pickAt(p,x,y);else desel()}
const inside=(b,x,y)=>{let c=false;for(let i=0,j=b.length-2;i<b.length;j=i,i+=2)if(b[i+1]>y!=b[j+1]>y&&x<(b[j]-b[i])*(y-b[i+1])/(b[j+1]-b[i+1])+b[i])c=!c;return c};
const seg2=(px,py,a,b,c,d)=>{const x=c-a,y=d-b,l=x*x+y*y,t=l?clamp(((px-a)*x+(py-b)*y)/l,0,1):0;return Math.hypot(px-a-t*x,py-b-t*y)};
const near=(i,x,y,r)=>{const p=i.p,n=p.length;if(n<6)return Math.hypot(p[0]-x,p[1]-y)<r;for(let j=3;j<n;j+=3)if(seg2(x,y,p[j-3],p[j-2],p[j],p[j+1])<r)return true;return!!i.z&&seg2(x,y,p[n-3],p[n-2],p[0],p[1])<r};

/* Radierer: ganze Striche oder genau */
function erase(x0,y0,x1,y1,p){const r=S.ew[S.er.w]/2/V.s,n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/(r*.6))),old=p.rec.items;let it=old;
 for(let s=n==1?1:0;s<=n;s++){const x=x0+(x1-x0)*s/n,y=y0+(y1-y0)*s/n,z=[x-r,y-r,x+r,y+r];let ch=0;const out=[];for(const i of it){if(i.t!='s'||S.er.only&&i.k!='marker'||!hit(i.b,z)||!near(i,x,y,r+i.w*.4)){out.push(i);continue}ch=1;if(S.er.m=='genau')out.push(...cut(i,x,y,r+i.w*.3))}if(ch)it=out}
 if(it!=old){if(!act.be.has(p))act.be.set(p,old);p.rec.items=it;redraw(p,diff(old,it))}}
function cut(i,x,y,r){const p=i.p,q=[],st=r/2.5,add=(a,b)=>{const d=Math.hypot(p[b]-p[a],p[b+1]-p[a+1]),n=Math.max(1,Math.ceil(d/st)),far=seg2(x,y,p[a],p[a+1],p[b],p[b+1])>r;for(let k=1;k<=(far?1:n);k++){const t=far?1:k/n;q.push([p[a]+(p[b]-p[a])*t,p[a+1]+(p[b+1]-p[a+1])*t,p[a+2]+(p[b+2]-p[a+2])*t])}};q.push([p[0],p[1],p[2]]);for(let j=3;j<p.length;j+=3)add(j-3,j);if(i.z)add(p.length-3,0);
 const out=[];let c=[];const end=()=>{if(c.length>1){const{b,z,...o}=i;out.push(mkS({...o,n:1,p:Float32Array.from(c.flat())}))}c=[]};for(const a of q)Math.hypot(a[0]-x,a[1]-y)<r?end():c.push(a);end();return out}

/* Formen erkennen, wenn der Stift am Ende stillhält */
const snap=p=>{const dx=p[3]-p[0],dy=p[4]-p[1],a=Math.atan2(dy,dx),l=Math.hypot(dx,dy),n=Math.round(a/(Math.PI/4))*Math.PI/4;if(Math.abs(a-n)<.06){p[3]=p[0]+l*Math.cos(n);p[4]=p[1]+l*Math.sin(n)}return p};
function shape(q,lineOnly){const n=q.length/3;if(n<4)return;let len=0;const P=[];for(let i=0;i<n;i++){P.push([q[i*3],q[i*3+1]]);if(i)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])}const A=P[0],Z=P[n-1],d=Math.hypot(Z[0]-A[0],Z[1]-A[1]);if(len*V.s<34)return;
 const dev=Math.max(...P.map(p=>seg2(p[0],p[1],A[0],A[1],Z[0],Z[1])));if(d>len*.86&&dev<d*.1||lineOnly&&d>len*.7)return{line:1,p:snap([A[0],A[1],.5,Z[0],Z[1],.5])};if(lineOnly||d>len*.2)return;
 const b=P.reduce((r,p)=>uni(r,[p[0],p[1],p[0],p[1]]),null),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;let rx=(b[2]-b[0])/2,ry=(b[3]-b[1])/2;if(rx<3||ry<3)return;const er=P.reduce((s,p)=>s+Math.abs(Math.hypot((p[0]-cx)/rx,(p[1]-cy)/ry)-1),0)/n;
 const flat=a=>a.flatMap(p=>[p[0],p[1],.5]);
 /* Ecken suchen: vom fernsten Punkt aus vereinfachen */
 const rdp=(a,e)=>{if(a.length<3)return a;let m=0,k=0;for(let i=1;i<a.length-1;i++){const t=seg2(a[i][0],a[i][1],a[0][0],a[0][1],a[a.length-1][0],a[a.length-1][1]);if(t>m){m=t;k=i}}return m>e?[...rdp(a.slice(0,k+1),e).slice(0,-1),...rdp(a.slice(k),e)]:[a[0],a[a.length-1]]};
 const D=Math.hypot(rx,ry)*2;let f=0,fd=0;P.forEach((p,i)=>{const t=Math.hypot(p[0]-cx,p[1]-cy);if(t>fd){fd=t;f=i}});const C=[...P.slice(f),...P.slice(0,f+1)];let v=rdp(C,D*.075).slice(0,-1);v=v.filter((p,i)=>{const o=v[(i+v.length-1)%v.length];return Math.hypot(p[0]-o[0],p[1]-o[1])>D*.12});
 const poly=v.length>=3?P.reduce((s,p)=>s+Math.min(...v.map((a,i)=>{const b=v[(i+1)%v.length];return seg2(p[0],p[1],a[0],a[1],b[0],b[1])})),0)/n/D:1;
 if(er<.075||poly>.03&&er<.16||v.length>4&&er<.16){if(Math.abs(rx-ry)<.12*Math.max(rx,ry))rx=ry=(rx+ry)/2;const a=[];for(let i=0;i<72;i++)a.push([cx+rx*Math.cos(i*Math.PI/36),cy+ry*Math.sin(i*Math.PI/36)]);return{z:1,p:flat(a)}}
 if(v.length==3)return{z:1,p:flat(v)};
 if(v.length==4){const ax=v.every((p,i)=>{const o=v[(i+1)%4],a=Math.abs(Math.atan2(o[1]-p[1],o[0]-p[0]))%(Math.PI/2);return Math.min(a,Math.PI/2-a)<.2});if(ax){const m=v.reduce((r,p)=>uni(r,[p[0],p[1],p[0],p[1]]),null);v=[[m[0],m[1]],[m[2],m[1]],[m[2],m[3]],[m[0],m[3]]]}return{z:1,p:flat(v)}}}

/* ---------- Auswahl ---------- */
const pickAt=(p,x,y)=>{const r=10/V.s,i=[...p.rec.items].reverse().find(i=>i.t=='s'?hit(i.b,[x-r,y-r,x+r,y+r])&&near(i,x,y,r+i.w/2):hit(i.b,[x,y,x+.1,y+.1]));select(p,i?[i]:[])};
const selEl=document.createElement('div'),menuEl=document.createElement('div');selEl.id='sel';selEl.innerHTML='<b></b>';menuEl.className='menu';
function select(p,it){desel();if(!it.length)return;sel={p,it,b:it.reduce((r,i)=>uni(r,i.b),null)};const one=it.length==1&&it[0].t=='t',ink=it.some(i=>i.t!='i');menuEl.innerHTML=(one?'<button data-a="sedit">Bearbeiten</button>':'')+(ink?'<button data-a="scol">Farbe</button>':'')+'<button data-a="sdup">Duplizieren</button><button data-a="scopy">Kopieren</button><button data-a="scut">Ausschneiden</button><button data-a="sdel">Löschen</button>';$('#ov').append(selEl,menuEl);placeSel()}
function desel(){if(!sel)return;sel=null;selEl.remove();menuEl.remove()}
function placeSel(b=sel&&sel.b){if(!sel)return;const r=rs(sel.p,b);selEl.style.cssText=`left:${r[0]-6}px;top:${r[1]-6}px;width:${r[2]-r[0]+12}px;height:${r[3]-r[1]+12}px`;const w=menuEl.offsetWidth,t=r[1]-62;menuEl.style.left=clamp((r[0]+r[2])/2-w/2,8,Math.max(8,W-w-8))+'px';menuEl.style.top=clamp(t<8?r[3]+28:t,8,H-52)+'px'}
const xf=(i,k,dx,dy,X,Y)=>{const fx=x=>X+(x-X)*k+dx,fy=y=>Y+(y-Y)*k+dy;if(i.t=='s'){const p=Float32Array.from(i.p);for(let j=0;j<p.length;j+=3){p[j]=fx(p[j]);p[j+1]=fy(p[j+1])}return mkS({...i,p,w:i.w*k})}const o={...i,x:fx(i.x),y:fy(i.y),w:i.w*k};return i.t=='t'?mkT({...o,s:i.s*k}):mkI({...o,h:i.h*k})};
selEl.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&now()-lastPen<400)return;e.preventDefault();e.stopPropagation();try{selEl.setPointerCapture(e.pointerId)}catch(x){}const s=sel,sc=e.target.tagName=='B',x0=e.clientX,y0=e.clientY,b=s.b,w=Math.max(4,b[2]-b[0]),h=Math.max(4,b[3]-b[1]);let k=1,dx=0,dy=0,mv=0,fr=0;const pid=e.pointerId;
 const dr=()=>{fr=0;clearL();const r=rs(s.p,[0,0,0,0]);L.save();L.setTransform(dpr*V.s,0,0,dpr*V.s,r[0]*dpr,r[1]*dpr);L.translate(b[0]+dx,b[1]+dy);L.scale(k,k);L.translate(-b[0],-b[1]);s.it.forEach(i=>drawItem(L,i));L.restore();ld=[0,0,cl.width,cl.height];placeSel([b[0]+dx,b[1]+dy,b[0]+dx+(b[2]-b[0])*k,b[1]+dy+(b[3]-b[1])*k])};
 const mo=e=>{if(e.pointerId!=pid)return;const X=(e.clientX-x0)/V.s,Y=(e.clientY-y0)/V.s;if(!mv){if(Math.hypot(X,Y)*V.s<4)return;mv=1;cl.style.mixBlendMode=cl.style.opacity='';s.p.hide=new Set(s.it);redraw(s.p,b);menuEl.style.visibility='hidden'}if(sc)k=clamp(((w+X)*w+(h+Y)*h)/(w*w+h*h),.1,12);else{dx=clamp(X,-b[2]+10,s.p.w-b[0]-10);dy=clamp(Y,-b[3]+10,s.p.h-b[1]-10)}if(!fr)fr=requestAnimationFrame(dr)};
 const en=e=>{if(e.pointerId!=pid)return;selEl.removeEventListener('pointermove',mo);selEl.removeEventListener('pointerup',en);selEl.removeEventListener('pointercancel',en);cancelAnimationFrame(fr);menuEl.style.visibility='';clearL();s.p.hide=null;if(!mv||sel!=s)return;const m=new Map(s.it.map(i=>[i,xf(i,k,dx,dy,b[0],b[1])]));setItems(s.p,s.p.rec.items.map(i=>m.get(i)||i));select(s.p,[...m.values()])};
 selEl.addEventListener('pointermove',mo);selEl.addEventListener('pointerup',en);selEl.addEventListener('pointercancel',en)});
const swap=(f)=>{const m=new Map(sel.it.map(i=>[i,f(i)])),p=sel.p;setItems(p,p.rec.items.map(i=>m.get(i)||i));select(p,[...m.values()])};
function insert(p,its){setItems(p,[...p.rec.items,...its]);S.tool='lasso';tools();select(p,its)}

/* ---------- Text und Bilder ---------- */
function editText(p,t){desel();const a=document.createElement('textarea');a.id='txt';a.value=t.t_?'':t.v;a.setAttribute('aria-label','Text');a.autocapitalize='sentences';const o=t.t_?null:t;if(o){p.hide=new Set([o]);redraw(p,o.b)}tedit={p,o,a,t:{...t,v:a.value}};delete tedit.t.t_;$('#ov').append(a);const sz=()=>{const t=tedit.t,r=rs(p,[t.x,t.y,t.x+t.w,0]);a.style.cssText=`left:${r[0]-1.5}px;top:${r[1]-1.5}px;width:${t.w*V.s+4}px;font-size:${t.s*V.s}px;font-weight:${t.f?700:400};color:${t.c};height:0`;a.style.height=Math.max(t.s*1.3*V.s,a.scrollHeight)+4+'px'};tedit.sz=sz;a.addEventListener('input',sz);sz();a.focus()}
function endText(){if(!tedit)return;const{p,o,a,t}=tedit;tedit=null;t.v=a.value.trimEnd();a.remove();p.hide=null;if(o)redraw(p,o.b);const n=t.v.trim()?mkT(t):null,its=p.rec.items;if(o){if(!n)setItems(p,its.filter(i=>i!=o));else if(n.v!=o.v||n.s!=o.s||n.c!=o.c||n.f!=o.f)setItems(p,its.map(i=>i==o?n:i))}else if(n)setItems(p,[...its,n]);scrollTo(0,0)}
async function addImage(file){const u=URL.createObjectURL(file),im=new Image;im.src=u;try{await im.decode()}catch(e){return toast('Dieses Bild lässt sich nicht öffnen.')}const k=Math.min(1,1800/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
 const png=/png|webp|gif/.test(file.type),bl=await new Promise(r=>c.toBlob(r,png?'image/png':'image/jpeg',.86)),f=id();await put('files',{id:f,data:await bl.arrayBuffer(),type:bl.type});await loadIm(f);if(!E)return;const p=E.P[cur()];await load(p);const s=Math.min(p.w*.6/c.width,p.h*.45/c.height,1),w=c.width*s,h=c.height*s,y=clamp((H/2-V.y)/V.s-p.y-h/2,10,p.h-h-10);insert(p,[mkI({t:'i',f,x:(p.w-w)/2,y,w,h})])}

/* ---------- Seiten ---------- */
async function addPage(i,o){endText();const c=E.P[i]&&await load(E.P[i]).catch(()=>null),r=newPage(o||(c&&!c.pdf?{paper:c.paper,tint:c.tint,rand:c.rand,w:c.w,h:c.h}:{}));await put('pages',r);E.b.pages.splice(i+1,0,{id:r.id,w:r.w,h:r.h});touch();relayout();goto(i+1)}
let ps=0;
async function pagesView(){await flush();F={k:'pages'};ps=clamp(ps,0,E.b.pages.length-1);const one=E.b.pages.length==1;sheet(head('Seiten')+`<div class="th">${E.b.pages.map((p,i)=>`<button type="button" class="${i==ps?'on':''}" data-a="psel" data-v="${i}" aria-pressed="${i==ps}"><span class="im" style="aspect-ratio:${p.w}/${p.h}" data-t="${p.id}"></span>${i+1}</button>`).join('')}</div><div class="stick chips">${btn('pgo','Seite '+(ps+1)+' öffnen')}${btn('pmv','Nach vorne',1,-1)}${btn('pmv','Nach hinten',1,1)}${btn('pdup','Duplizieren',1)}${btn('ppap','Papier',1)}${one?'':btn('pdel','Löschen',1)}</div>`,1);thumbs()}
async function thumbs(){const F0=F;for(const e of dlg.querySelectorAll('[data-t]')){const i=e.dataset.t;let t=await DB.get('thumbs',i);if(F!=F0)return;let u=t&&t.u;if(!u){const r=await DB.get('pages',i);if(!r)continue;r.items=r.items.map(x=>x.t=='t'?mkT(x):x);const c=await renderPage(r,280/r.w*1.4);u=thumb(i,c);c.width=0;if(F!=F0)return}const m=new Image;m.alt='';m.src=u;e.replaceChildren(m)}}

/* ---------- Export ---------- */
const N=n=>+n.toFixed(2),rgb=h=>[1,3,5].map(i=>N(parseInt(h.slice(i,i+2),16)/255)).join(' ');
async function makePdf(metas,b){await script('lib/pdf-lib.min.js');const{PDFDocument}=PDFLib,out=await PDFDocument.create();out.setTitle(b.n||'Heft');out.setProducer('Cerens Hefte');const cx=out.context,recs=[],src=new Map;
 for(const m of metas){const r=await DB.get('pages',m.id);if(!r)continue;recs.push(r);if(r.pdf){if(!src.has(r.pdf.f))src.set(r.pdf.f,[]);src.get(r.pdf.f).push(r)}}
 const orig=new Map;for(const[f,L]of src){try{const d=await PDFDocument.load((await DB.get('files',f)).data),c=await out.copyPages(d,L.map(r=>r.pdf.n-1));L.forEach((r,i)=>orig.set(r,c[i]))}catch(e){/* geschützte PDFs werden als Bild übernommen */}}
 const ims=new Map;let n=0;
 for(const r of recs){progress(`Seite ${++n} von ${recs.length}`,n/recs.length);await new Promise(f=>setTimeout(f));r.items=r.items.map(x=>x.t=='t'?mkT(x):x);const o=orig.get(r);let pg,s='q\n',M;
  if(o){pg=out.addPage(o);const[a,b,c,d,e,f]=r.pdf.m,D=a*d-b*c;M=[d/D,-b/D,-c/D,a/D,(c*f-d*e)/D,(b*e-a*f)/D];pg.node.normalize();pg.node.wrapContentStreams(cx.register(cx.flateStream('q\n')),cx.register(cx.flateStream('\nQ\n')))}
  else{pg=out.addPage([r.w,r.h]);M=[1,0,0,-1,0,r.h]}
  const nm=x=>x.toString(),img=async(ref,x,y,w,h)=>{s+=`q ${N(w)} 0 0 ${N(-h)} ${N(x)} ${N(y+h)} cm ${nm(pg.node.newXObject('Im',ref))} Do Q\n`};
  s+=M.map(v=>+v.toFixed(6)).join(' ')+' cm\n';
  if(!o){if(r.pdf){const c=await pdfBit(r,2.4),e=await out.embedJpg(await (await new Promise(f=>c.toBlob(f,'image/jpeg',.88))).arrayBuffer());c.width=0;await img(e.ref,0,0,r.w,r.h)}
   else{s+=`${rgb(TINT[r.tint]||'#ffffff')} rg 0 0 ${N(r.w)} ${N(r.h)} re f\n`;const{L,D}=ruling(r);for(const[a,b,x,y,f,w]of L)s+=`${rgb(f)} RG ${w} w ${N(a)} ${N(b)} m ${N(x)} ${N(y)} l S\n`;if(D.length){s+=`${rgb('#a9b6c9')} RG 1.6 w 1 J\n`;for(const[x,y]of D)s+=`${N(x)} ${N(y)} m ${N(x)} ${N(y)} l S\n`}}}
  let gs='';const mark=()=>gs||(gs=nm(pg.node.newExtGState('GS',cx.obj({Type:'ExtGState',ca:.5,CA:.5,BM:'Multiply'}))));
  for(const i of r.items){
   if(i.t=='i'){if(!ims.has(i.f)){const f=await DB.get('files',i.f);ims.set(i.f,f?await(f.type=='image/png'?out.embedPng(f.data):out.embedJpg(f.data)):null)}const e=ims.get(i.f);if(e)await img(e.ref,i.x,i.y,i.w,i.h);continue}
   if(i.t=='t'){const k=4,c=document.createElement('canvas'),w=i.b[2]-i.b[0],h=i.b[3]-i.b[1]+i.s*.3;c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const x=c.getContext('2d');x.scale(k,k);x.translate(-i.b[0],-i.b[1]);drawText(x,i);const e=await out.embedPng(c.toDataURL('image/png'));await img(e.ref,i.b[0],i.b[1],c.width/k,c.height/k);continue}
   const mk=i.k=='marker';if(mk)s+=`q ${mark()} gs\n`;const p=[];
   if(i.g){p.push(`${rgb(i.c)} RG ${N(i.w)} w 1 J 1 j`);for(let j=0;j<i.p.length;j+=3)p.push(`${N(i.p[j])} ${N(i.p[j+1])} ${j?'l':'m'}`);p.push(i.z?'s':'S')}
   else{let X,Y;p.push(rgb(i.c)+' rg');trace(outline(i),(x,y)=>{X=x;Y=y;p.push(`${N(x)} ${N(y)} m`)},(a,b,x,y)=>{p.push(`${N(X+(a-X)*2/3)} ${N(Y+(b-Y)*2/3)} ${N(x+(a-x)*2/3)} ${N(y+(b-y)*2/3)} ${N(x)} ${N(y)} c`);X=x;Y=y},()=>p.push('f'))}
   s+=p.join('\n')+'\n';if(mk)s+='Q\n'}
  s+='Q\n';pg.node.addContentStream(cx.register(cx.flateStream(s)))}
 return new Blob([await out.save()],{type:'application/pdf'})}
const fname=n=>(n||'Heft').replace(/[^\p{L}\p{N} ._-]+/gu,' ').trim()||'Heft';
function expForm(){sheet(head('Exportieren')+(E?box('Was',seg('all',[[1,`Ganzes Heft (${E.b.pages.length})`],[0,`Nur Seite ${F.i+1}`]],F.all)):'')+box('Als',seg('fmt',[['pdf','PDF'],['png','Bild']],F.fmt))+`<p class="mut">${F.fmt=='pdf'?'Deine Schrift bleibt gestochen scharf, importierte PDFs behalten ihre Originalqualität.':F.all?'Jede Seite wird ein eigenes Bild.':'Gut zum Verschicken, z. B. per WhatsApp.'}</p>`+btn('doexp','Exportieren'))}
/* Teilen braucht einen frischen Fingertipp, deshalb zwei Schritte */
async function give(files,t){const D=self.claude&&await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,2500))]).catch(()=>null);F={k:'give',files,D};const can=!D&&navigator.canShare&&navigator.canShare({files});sheet(head(t)+`<p>${files.length==1?esc(files[0].name):files.length+' Bilder'}, ${(files.reduce((s,f)=>s+f.size,0)/1048576).toLocaleString('de-DE',{maximumFractionDigits:1,minimumFractionDigits:1})} MB</p>`+(can?btn('share','Teilen oder in Dateien sichern'):'')+btn('dl',files.length>1?'Alle herunterladen':'Herunterladen',can))}
async function doExp(){const b=E?E.b:F.b,i=F.i,all=F.all,fmt=F.fmt;F=null;progress('Wird vorbereitet …',.02);try{if(E)await flush();const ms=all?b.pages:[b.pages[i]],n=fname(b.n)+(all?'':` Seite ${i+1}`);if(fmt=='pdf')return give([new File([await makePdf(ms,b)],n+'.pdf',{type:'application/pdf'})],'PDF ist fertig');
 const fs=[];for(let j=0;j<ms.length;j++){progress(`Bild ${j+1} von ${ms.length}`,(j+1)/ms.length);const r=await DB.get('pages',ms[j].id);r.items=r.items.map(x=>x.t=='t'?mkT(x):x);const c=await renderPage(r,2.5),bl=await new Promise(f=>c.toBlob(f,'image/png'));c.width=0;fs.push(new File([bl],all?`${fname(b.n)} ${j+1}.png`:n+'.png',{type:'image/png'}))}give(fs,fs.length>1?'Bilder sind fertig':'Bild ist fertig')}
 catch(e){console.error(e);F=null;close();toast('Der Export hat nicht geklappt. Versuch es mit einer einzelnen Seite.')}}

/* ---------- Backup: Kennung, Länge, JSON, danach die Rohdaten ---------- */
async function backup(){if(E)await flush();progress('Backup wird erstellt …',.02);try{const parts=[];let off=0;const add=a=>{const u=a instanceof ArrayBuffer?new Uint8Array(a):new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=[off,u.byteLength];parts.push(u);off+=u.byteLength;return o};
 const J={app:'hefte',v:1,books,pages:[],files:[]},used=new Set,tot=books.reduce((s,b)=>s+b.pages.length,0);let n=0;for(const b of books)for(const m of b.pages){const r=await DB.get('pages',m.id);if(!r)continue;if(r.pdf)used.add(r.pdf.f);J.pages.push({...r,items:r.items.map(({L,...i})=>{if(i.t=='i')used.add(i.f);return i.t=='s'?{...i,p:add(i.p)}:i})});progress(`Seite ${++n} von ${tot}`,n/tot)}
 for(const f of used){const r=await DB.get('files',f);if(r)J.files.push({id:f,type:r.type,n:r.n,d:add(r.data)})}
 const js=new TextEncoder().encode(JSON.stringify(J)),h=new Uint8Array(12);h.set(new TextEncoder().encode('HEFTE001'));new DataView(h.buffer).setUint32(8,js.length);const d=new Date();give([new File([h,js,...parts],`Hefte-Backup-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.hefte`,{type:'application/octet-stream'})],'Backup ist fertig')}catch(e){console.error(e);F=null;close();toast('Das Backup hat nicht geklappt.')}}
async function restore(file){try{progress('Backup wird gelesen …',.03);const a=await file.arrayBuffer(),td=new TextDecoder;if(td.decode(a.slice(0,8))!='HEFTE001')throw 0;const jl=new DataView(a).getUint32(8),J=JSON.parse(td.decode(a.slice(12,12+jl))),o=12+jl,cutb=([x,l])=>a.slice(o+x,o+x+l);
 /* alles bekommt neue Kennungen, damit vorhandene Hefte nie überschrieben werden */
 const ids=new Map,nid=i=>{if(!ids.has(i))ids.set(i,id());return ids.get(i)},hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#1c1c28',num=(v,d=0)=>Number.isFinite(+v)?+v:d;let n=0;
 for(const f of J.files)await put('files',{id:nid('f'+f.id),type:String(f.type),n:String(f.n||''),data:cutb(f.d)});
 for(const r of J.pages){const it=r.items.map(i=>{if(i.t=='s'){const p=new Float32Array(cutb(i.p));return p.length>=3&&p.length%3==0?mkS({...i,c:hex(i.c),w:num(i.w,1),p}):null}if(i.t=='t')return{...i,c:hex(i.c),v:String(i.v??''),...{x:num(i.x),y:num(i.y),s:num(i.s,16),w:num(i.w,200)}};if(i.t=='i')return mkI({t:'i',f:nid('f'+i.f),x:num(i.x),y:num(i.y),w:num(i.w,1),h:num(i.h,1)});return null}).filter(Boolean);
  await put('pages',{...r,id:nid('p'+r.id),items:it,...(r.pdf?{pdf:{...r.pdf,f:nid('f'+r.pdf.f)}}:{})});progress(`Seite ${++n} von ${J.pages.length}`,n/J.pages.length)}
 for(const b of J.books){const same=books.some(x=>x.n==b.n),k={id:id(),n:String(b.n||'').slice(0,80)+(same?' (Backup)':''),s:String(b.s||''),c:hex(b.c),pat:PN[b.pat]?b.pat:'leo',pin:b.pin?1:0,cur:num(b.cur),made:num(b.made,Date.now()),u:num(b.u,Date.now()),pages:b.pages.filter(m=>ids.has('p'+m.id)).map(m=>({id:nid('p'+m.id),w:num(m.w,595.28),h:num(m.h,841.89)}))};if(k.pages.length){books.push(k);await put('books',k)}}
 F=null;close();lib();toast(`${J.books.length} ${J.books.length==1?'Heft':'Hefte'} eingespielt`)}catch(e){console.error(e);F=null;close();toast('Das ist kein gültiges Hefte-Backup.')}}

const setForm=()=>sheet(head('Einstellungen')+`<label class="f"><span>Name</span><input data-n="name" value="${esc(S.name)}"></label>`+box('Farbe',seg('look',[['bordeaux','Bordeaux'],['rose','Rosé'],['mokka','Mokka'],['pflaume','Pflaume']],S.look))+box('Finger auf dem Blatt',seg('finger',[['auto','Automatisch'],['malt','Zeichnet'],['scroll','Scrollt']],S.finger)+'<p class="mut">Automatisch: Sobald der Apple Pencil erkannt ist, malen Finger und Handballen nichts mehr.</p>')+box('Backup',`<p class="mut">Alle Hefte liegen nur auf diesem Gerät. Sichere sie regelmäßig, z. B. in iCloud Drive über „Dateien“.</p><div class="chips">${btn('bak','Alles sichern')}${btn('res','Backup einspielen',1)}</div>`));

/* ---------- Aktionen ---------- */
const bk=v=>books.find(b=>b.id==v);
const A={
 close,set:()=>{F={k:'set'};setForm()},nf:v=>{nf=v;lib()},undoT:()=>{undoF&&undoF();$('#toast').hidden=true},
 newbook:()=>{F={k:'book',n:'',s:nf,...guessLook(),paper:S.paper,tint:S.tint,rand:S.rand,quer:S.quer};bookForm()},
 savebook:async()=>{const n=F.n.trim()||F.s.trim()||'Notizen',s=F.s.trim().slice(0,40);if(F.id){const b=bk(F.id);Object.assign(b,{n,s,c:F.c,pat:F.pat});await put('books',b);close();if(E)bars();else lib();return}
  Object.assign(S,{paper:F.paper,tint:F.tint,rand:+F.rand,quer:+F.quer});saveS();const p=newPage(),b={id:id(),n,s,c:F.c,pat:F.pat,pages:[{id:p.id,w:p.w,h:p.h}],cur:0,made:Date.now(),u:Date.now()};await put('pages',p);await put('books',b);books.push(b);close();openBook(b)},
 open:v=>openBook(bk(v)),bmenu:v=>{const b=bk(v);F={k:'bm',b};sheet(head(esc(b.n))+`<div class="lst">${[['bedit','Name und Einband ändern'],['bpin',b.pin?'Nicht mehr anpinnen':'Oben anpinnen'],['bdup','Duplizieren'],['bexp','Exportieren'],['bdel','Löschen']].map(([a,t])=>`<button type="button" data-a="${a}">${t}</button>`).join('')}</div>`)},
 bedit:()=>{const b=F.b;F={k:'book',...b};bookForm()},bpin:()=>{F.b.pin=F.b.pin?0:1;put('books',F.b);close();lib()},bdel:()=>{const b=F.b;close();delBook(b)},bexp:()=>{F={k:'exp',b:F.b,all:1,fmt:'pdf',i:0};expForm()},
 bdup:async()=>{const b=F.b,P=[];close();for(const m of b.pages){const r=await DB.get('pages',m.id),i=id();await put('pages',{...r,id:i});P.push({...m,id:i})}const n={...b,id:id(),n:b.n+' Kopie',pin:0,pages:P,made:Date.now(),u:Date.now()};books.push(n);await put('books',n);lib()},
 imppdf:()=>$('#fpdf').click(),bak:()=>backup(),res:()=>$('#fbak').click(),
 back:closeBook,undo,redo,fit:()=>{const i=cur();fit();goto(i)},addpage:()=>addPage(E.b.pages.length-1),
 addmenu:async()=>{endText();const r=await load(E.P[cur()]),q=r.pdf?S:r;F={k:'addp',paper:q.paper,tint:q.tint,rand:q.rand,quer:r.pdf?0:+(r.w>r.h)};addForm()},
 doadd:()=>{const o={paper:F.paper,tint:F.tint,rand:+F.rand,quer:+F.quer};close();addPage(cur(),o)},
 tool:v=>{endText();if(v!='lasso')desel();if(S.tool==v&&v!='lasso')return popK=='opt'?hidePop():showPop('opt');S.tool=v;saveS();hidePop();tools();ring.hidden=true},opt:()=>popK=='opt'?hidePop():showPop('opt'),
 col:v=>{const[,o]=cols();if(o.i==v)return popK=='col'?hidePop():showPop('col');o.i=+v;hidePop();saveS();tools();if(tedit){tedit.t.c=S.pc[o.i];tedit.sz();tedit.a.focus()}},setcol:v=>{const[a,o]=popK=='scol'?[]:cols();a[o.i]=v;saveS();tools();showPop('col')},
 wid:v=>{const[,o]=wids();if(o.w==v)return popK=='wid'?hidePop():showPop('wid');o.w=+v;hidePop();saveS();tools()},
 tog:v=>{if(v=='only'||v=='back')S.er[v]=+!S.er[v];else if(v=='bold'){S.text.b=+!S.text.b;if(tedit){tedit.t.f=S.text.b;tedit.sz()}}else S[v]=+!S[v];saveS();showPop(popK)},
 clear:()=>{hidePop();const p=E.P[cur()];if(p.rec&&p.rec.items.length){setItems(p,[]);toast('Seite geleert',undo)}},
 img:()=>{endText();$('#fimg').click()},
 sedit:()=>{const{p,it}=sel;editText(p,it[0])},sdel:()=>{const{p,it}=sel;desel();setItems(p,p.rec.items.filter(i=>!it.includes(i)))},scopy:()=>{clip=sel.it;clip.from=sel.p.id;desel();tools();toast('Kopiert. Mit „Einfügen“ auf jeder Seite einsetzen.')},scut:()=>{clip=sel.it;A.sdel();tools()},sdup:()=>{const{p,it}=sel;insert(p,it.map(i=>xf(i,1,16,16,0,0)))},
 paste:async()=>{const p=E.P[cur()];await load(p);await Promise.all(clip.map(i=>i.t=='i'&&loadIm(i.f)));const b=clip.reduce((r,i)=>uni(r,i.b),null),x=clamp(clip.from==p.id?b[0]+16:b[0],4,Math.max(4,p.w-(b[2]-b[0])-4)),y=clamp((H*.4-V.y)/V.s-p.y-(b[3]-b[1])/2,4,Math.max(4,p.h-(b[3]-b[1])-4));insert(p,clip.map(i=>xf(i,1,x-b[0],y-b[1],0,0)))},
 scol:()=>{popK='scol';pop.innerHTML=`<h3>Farbe der Auswahl</h3><div class="pal">${PAL.map(c=>`<button class="cd" style="--c:${c}" data-a="selcol" data-v="${c}" aria-label="${c}"><i></i></button>`).join('')}</div>`;pop.hidden=false;pop.style.top=$('#tb').getBoundingClientRect().bottom+8+'px';pop.style.left=Math.max(10,(innerWidth-pop.offsetWidth)/2)+'px'},selcol:v=>{hidePop();swap(i=>i.t=='i'?i:{...i,c:v})},
 pages:()=>{endText();desel();ps=cur();pagesView()},psel:v=>{if(ps==+v)return A.pgo();ps=+v;const y=dlg.scrollTop;dlg.querySelectorAll('.th button').forEach((b,i)=>{b.classList.toggle('on',i==ps);b.setAttribute('aria-pressed',i==ps)});dlg.querySelector('[data-a=pgo]').textContent=`Seite ${ps+1} öffnen`;dlg.scrollTop=y},
 pgo:()=>{close();goto(ps)},pmv:v=>{const j=ps+ +v,L=E.b.pages;if(j<0||j>=L.length)return;[L[ps],L[j]]=[L[j],L[ps]];ps=j;touch();relayout();pagesView()},
 pdup:async()=>{const m=E.b.pages[ps],r=await DB.get('pages',m.id),i=id();await put('pages',{...r,id:i});E.b.pages.splice(ps+1,0,{...m,id:i});ps++;touch();relayout();pagesView()},
 pdel:()=>{const L=E.b.pages,i=ps,m=L[i],b=E.b;L.splice(i,1);touch();relayout();close();goto(Math.min(i,L.length-1));let un=0;toast(`Seite ${i+1} gelöscht`,()=>{un=1;b.pages.splice(i,0,m);if(E&&E.b==b){touch();relayout();goto(i)}else{put('books',b);lib()}});setTimeout(()=>{if(!un){DB.del('pages',m.id);DB.del('thumbs',m.id)}},6500)},
 ppap:async()=>{const r=await load(E.P[ps]);if(r.pdf)return toast('Importierte PDF-Seiten behalten ihren Hintergrund.');F={k:'pap',i:ps,paper:r.paper,tint:r.tint,rand:r.rand};papForm()},
 dopap:async v=>{const L=v?E.P:[E.P[F.i]],o={paper:F.paper,tint:F.tint,rand:+F.rand};close();for(const p of L){const r=await load(p);if(r.pdf)continue;Object.assign(r,o);if(p.cv)paint(p);await put('pages',store(r));await DB.del('thumbs',p.id)}view();settle()},
 exp:()=>{endText();desel();F={k:'exp',all:1,fmt:'pdf',i:cur()};expForm()},doexp:doExp,
 share:async()=>{const f=F.files;try{await navigator.share({files:f});done()}catch(e){if(e.name!='AbortError')toast('Teilen klappt hier nicht. Nimm „Herunterladen“.')}},
 dl:async()=>{const{files,D}=F;try{for(const f of files){if(D)await D.save({filename:f.name.endsWith('.hefte')?f.name.replace('.hefte','.hefte.txt'):f.name,data:f});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);if(files.length>1)await new Promise(r=>setTimeout(r,400))}}done()}catch(e){toast('Der Download wurde nicht gestartet.')}},
 pick:(v,e)=>{const n=e.dataset.n;
  if(n=='penk'){S.pen.k=v;saveS();return showPop('opt')}if(n=='erm'){S.er.m=v;saveS();return showPop('opt')}
  if(n=='finger'){S.finger=v;saveS();return pop.hidden?setForm():showPop('opt')}if(n=='look'){S.look=v;saveS();lib();return setForm()}
  if(!F)return;F[n]=['rand','quer','all'].includes(n)?+v:n=='s'&&F.s==v?'':v;({book:bookForm,addp:addForm,pap:papForm,exp:expForm})[F.k]()}};
const done=()=>{if(F&&F.files&&F.files[0].name.includes('Backup')){S.bak=Date.now();saveS();if(!E)lib()}close()};
const addForm=()=>{sheet(head('Seite hinzufügen')+paperF()+box('Format',seg('quer',[[0,'Hochformat'],[1,'Querformat']],F.quer))+`<div class="chips">${btn('doadd','Nach dieser Seite einfügen')}${btn('imppdf','PDF einfügen',1)}</div>`);paperC()};
const papForm=()=>{sheet(head(`Papier von Seite ${F.i+1}`)+paperF()+`<div class="chips">${btn('dopap','Übernehmen')}${btn('dopap','Für alle Seiten',1,1)}</div>`);paperC()};
document.addEventListener('click',e=>{if(e.target==dlg){if(!F||F.k!='busy')close();return}const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.v,b);else if(!pop.hidden&&!e.target.closest('#pop,#stage'))hidePop()});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='q'){q=t.value;$('#shelf').innerHTML=shelf();return}if(t.id=='cc'){const[a,o]=cols();a[o.i]=t.value;saveS();tools();return}if(t.id=='wr'){const[a,o]=wids();a[o.w]=+t.value;saveS();tools();wprev();return}if(t.id=='ts'){S.text.s=+t.value;$('#tsl').textContent='Größe '+S.text.s;saveS();if(tedit){tedit.t.s=S.text.s;tedit.sz()}return}
 const n=t.dataset.n;if(n=='name'){S.name=t.value.trim()||'du';saveS();if(!E)lib()}else if(n&&F){F[n]=t.value;if(F.k=='book'){const l=dlg.querySelector('.lab');if(l)l.innerHTML=esc(F.n||'Ohne Namen')+(F.s?`<small>${esc(F.s)}</small>`:'')}}});
document.addEventListener('submit',e=>{e.preventDefault();if(F&&F.k=='book')document.activeElement.blur()});
dlg.addEventListener('cancel',e=>{if(F&&F.k=='busy')e.preventDefault()});dlg.addEventListener('close',()=>{if(!dlg.open)F=null});
for(const[i,f]of[['fpdf',importPdf],['fimg',addImage],['fbak',restore]])$('#'+i).addEventListener('change',e=>{const x=e.target.files[0];e.target.value='';if(x)f(x)});
document.addEventListener('keydown',e=>{if(!E||tedit||dlg.open||/INPUT|TEXTAREA/.test(e.target.tagName))return;const m=e.metaKey||e.ctrlKey,k=e.key.toLowerCase();if(m&&k=='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(m&&k=='y'){e.preventDefault();redo()}else if((k=='delete'||k=='backspace')&&sel)A.sdel();else if(!m){const t={p:'pen',m:'marker',e:'eraser',l:'lasso',t:'text'}[k];if(t&&S.tool!=t)A.tool(t)}});
/* Ablage aus Dateien oder Fotos */
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(!f)return;if(/pdf/.test(f.type))importPdf(f);else if(/^image/.test(f.type)&&E)addImage(f)});
let rt;new ResizeObserver(()=>{if(!E)return;clearTimeout(rt);rt=setTimeout(()=>{if(!E)return;if(tedit){const r=stage.getBoundingClientRect();ox=r.left;oy=r.top;return}const i=cur(),ow=W;measure();if(Math.abs(W-ow)>2){fit();goto(i)}else{clampV();settle()}},80)}).observe(stage);
const bg=()=>{if(E){if(act)cancel();flush()}};document.addEventListener('visibilitychange',()=>{if(document.hidden)bg();else if(E)settle()});addEventListener('pagehide',bg);

(async()=>{skin();const ok=await DB.init();try{books=await DB.all('books')}catch(e){}lib();if(!ok)toast('Hier wird nichts dauerhaft gespeichert. Privates Fenster?');
 const b=S.open&&bk(S.open);if(b)openBook(b);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 if('serviceWorker'in navigator&&top===self&&/^http/.test(location.protocol)&&!/claude/.test(location.host))navigator.serviceWorker.register('sw.js').catch(()=>{})})();
/* nur für Tests auf dem eigenen Rechner */
if(location.hostname=='localhost')self.HT={get E(){return E},get V(){return V},get sel(){return sel},get act(){return act},S,DB,makePdf,get books(){return books},backup,restore,get F(){return F},importPdf,addImage};
})();
