/* ---------- the menu (prices from the @fokinggoodtreats menu posts) ---------- */
const B='https://exeupgnbqonkvcvseqmg.supabase.co/storage/v1/object/public/fgt/ig/';
const SEASON={winter:[11,0,1],spring:[2,3,4],summer:[5,6,7],fall:[8,9,10]},MON=new Date().getMonth();
const inSeason=m=>!m.season||SEASON[m.season].includes(MON);
const S3=(a,b,c)=>[['½ dozen',a],['1 dozen',b],['2 dozen',c]];
const MENU=[
 {id:'cc',n:'Chocolate chip cookies',c:'cookies',img:'choc-chip-tray',plate:'choc-chip-box',sz:S3(7,13,25)},
 {id:'dc',n:'Double chocolate chip cookies',c:'cookies',img:'double-choc',sz:S3(7,13,25)},
 {id:'mt',n:'Matcha cookies',c:'cookies',img:'matcha',plate:'matcha-box',sz:S3(8,15,28)},
 {id:'bs',n:'Black sesame cookies',c:'seasonal',season:'spring',img:'black-sesame',sz:S3(8,15,29)},
 {id:'lb',n:'Lemon blueberry muffins',c:'seasonal',season:'summer',img:'muffins',sz:[['½ dozen',10],['1 dozen',18]]},
 {id:'ac',n:'Apple cake',c:'seasonal',season:'fall',img:'apple-cake',sz:[['1 cake, about 16 squares',12]]}
];
const GALLERY=[['big-order','Big order'],['stack','Cookie stack'],['box-cookies','Boxed and ready'],['bags','Beautiful day for cookies'],['box-mix','A mixed box'],['brownies','Brownies','Not on the regular menu. Send a DM to ask.'],['bag-stickers','Packed with stickers'],['waffles','Egg waffles','Made for a bake sale. Send a DM to ask.'],['bag-hold','Ready for pickup'],['boxes','A big batch of boxes']];
/* drawn plate for treats without a photo yet */
function art(k){const C={sd:['#EFD3A2','#B8742F','dot'],cr:['#4A2A1E','#FFFFFF','crack'],gb:['#B9773A','#FFFFFF','man']}[k];let t='';
 const ck=(x,y)=>C[2]==='man'?`<g transform="translate(${x-22} ${y-28})"><circle cx="22" cy="10" r="9" fill="${C[0]}"/><path d="M8 22h28l-4 6 6 12-8 2-6-10-6 10-8-2 6-12z" fill="${C[0]}"/><circle cx="19" cy="9" r="1.4" fill="${C[1]}"/><circle cx="25" cy="9" r="1.4" fill="${C[1]}"/><path d="M18 13q4 3 8 0" stroke="${C[1]}" stroke-width="1.4" fill="none"/><path d="M14 30h16" stroke="${C[1]}" stroke-width="1.6" stroke-dasharray="2 3"/></g>`
  :`<circle cx="${x}" cy="${y}" r="26" fill="${C[0]}"/>`+(C[2]==='dot'?[[-9,-6],[7,-10],[10,6],[-4,9],[0,-1]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="2.2" fill="${C[1]}" opacity=".7"/>`).join(''):`<path d="M${x-14} ${y-6}l8 4 5-8 6 6 8-3M${x-12} ${y+10}l9-3 4 6 9-5" stroke="${C[1]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>`);
 t=ck(70,82)+ck(130,82)+ck(100,58);
 return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#FBEEF2"/><ellipse cx="100" cy="112" rx="88" ry="62" fill="#FFFFFF" stroke="#F3B6C8" stroke-width="3"/><ellipse cx="100" cy="112" rx="66" ry="44" fill="none" stroke="#F6DDE5" stroke-width="2"/>${t}<text x="100" y="188" text-anchor="middle" font-family="Courier New,monospace" font-size="11" fill="#86606C">photo coming soon</text></svg>`)}
const photo=m=>m.img?B+m.img+'.webp':art(m.art),plate=m=>m.plate?B+m.plate+'.webp':photo(m);
const money=n=>'$'+(Math.round(n*100)%100?n.toFixed(2):n);
const byId=id=>MENU.find(m=>m.id===id);
const seasonTxt=m=>m.season?(inSeason(m)?m.season+' flavour · in season now':'back in '+m.season):'';

/* ---------- switching tabs: it rains cookies ---------- */
function cookieRain(){const L=document.createElement('div');L.className='rain';L.setAttribute('aria-hidden','true');document.body.appendChild(L);
 const veil=document.createElement('i');veil.className='rain-veil';L.appendChild(veil);veil.animate([{opacity:0},{opacity:.92,offset:.45},{opacity:.92,offset:.55},{opacity:0}],{duration:900,easing:'ease-in-out',fill:'forwards'});
 const kinds=['cc','dc','mt','cc','sn'],n=innerWidth<600?18:30;
 for(let k=0;k<n;k++){const c=document.createElement('i'),s=34+Math.random()*58;c.className='rc rc-'+kinds[k%kinds.length];Object.assign(c.style,{width:s+'px',height:s+'px',left:(Math.random()*104-2)+'vw'});L.appendChild(c);
  const r0=Math.random()*180,r1=r0+(Math.random()<.5?-1:1)*(180+Math.random()*260),d=700+Math.random()*350;
  c.animate([{transform:`translateY(-${s+40}px) rotate(${r0}deg)`},{transform:`translateY(calc(100vh + ${s}px)) rotate(${r1}deg)`}],{duration:d,delay:Math.random()*260,easing:'cubic-bezier(.45,.05,.7,.9)',fill:'both'})}
 setTimeout(()=>L.remove(),1400)}

/* ---------- the box (cart) ---------- */
let box=[];try{box=JSON.parse(localStorage.getItem('fgtBox')||'[]').filter(l=>byId(l.id)&&byId(l.id).sz[l.s])}catch(e){}
const saveBox=()=>{try{localStorage.setItem('fgtBox',JSON.stringify(box))}catch(e){}updCount()};
const boxTotal=()=>box.reduce((t,l)=>t+byId(l.id).sz[l.s][1]*l.q,0);
const dozens=()=>box.reduce((t,l)=>{const n=byId(l.id).sz[l.s][0];return t+l.q*(n.startsWith('½')?.5:n.startsWith('1 dozen')?1:n.startsWith('2')?2:0)},0);
function updCount(){const n=box.reduce((t,l)=>t+l.q,0),c=$('#boxCnt');c.textContent=n;c.hidden=!n;renderSide()}
function addToBox(id,s,ev,quiet){const m=byId(id);if(!inSeason(m)){toast(m.n+' is '+seasonTxt(m));return}const l=box.find(x=>x.id===id&&x.s===s);if(l)l.q=Math.min(20,l.q+1);else box.push({id,s,q:1});saveBox();if(quiet){if(window.fbagBump)fbagBump();return}
 toast('Added '+m.sz[s][0]+' '+m.n.toLowerCase());if(ev&&ev.clientX){bowBurst(ev.clientX,ev.clientY,12);if(window.flyToBag)flyToBag(m,ev.clientX,ev.clientY)}const c=$('#boxCnt');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}

/* ---------- menu grid ---------- */
const FILT=[['all','All'],['cookies','Cookies'],['seasonal','Seasonal']];let filt='all',lbIdx=0;
FILT.forEach(([k,n])=>{const b=document.createElement('button');b.className='pill';b.type='button';b.textContent=n;b.setAttribute('aria-pressed',k==='all');b.onclick=()=>{filt=k;$$('#filters .pill').forEach(x=>x.setAttribute('aria-pressed',x===b));renderMenu()};$('#filters').appendChild(b)});
function renderMenu(){const g=$('#mgrid');g.innerHTML='';MENU.filter(m=>filt==='all'||m.c===filt).forEach(m=>{const on=inSeason(m),a=document.createElement('article');a.className='mi'+(on?'':' off');
 a.innerHTML=`<div class="mi-img"><img alt="${m.n}" loading="lazy"></div><div class="mi-b"><h3>${m.n}</h3>${m.season?`<span class="mi-s">${seasonTxt(m)}</span>`:''}<div class="row mi-sz" role="group" aria-label="Size">${m.sz.map((z,i)=>`<button type="button" class="pill" aria-pressed="${i===0}" data-s="${i}">${z[0]} · ${money(z[1])}</button>`).join('')}</div><button type="button" class="btn btn-fill btn-sm mi-add" ${on?'':'disabled'}>${on?'Add to box':seasonTxt(m)}</button></div>`;
 a.querySelector('img').src=photo(m);let s=0;a.querySelector('.mi-sz').onclick=e=>{const b=e.target.closest('.pill');if(!b)return;s=+b.dataset.s;a.querySelectorAll('.mi-sz .pill').forEach(x=>x.setAttribute('aria-pressed',x===b))};
 a.querySelector('.mi-add').onclick=e=>addToBox(m.id,s,e);g.appendChild(a)});stagger(g.parentNode)}
renderMenu();
function renderGrid(){const g=$('#grid');g.innerHTML='';GALLERY.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='shot';b.innerHTML=`<img alt="${p[1]}" loading="lazy"><span>${p[1]}</span>${p[2]?'<small>ask in a DM</small>':''}`;b.querySelector('img').src=B+p[0]+'.webp';b.onclick=()=>openLb(i);g.appendChild(b)})}
renderGrid();
[...GALLERY,...GALLERY].forEach((p,i)=>{const im=document.createElement('img');im.src=B+p[0]+'.webp';im.alt=i<GALLERY.length?p[1]:'';im.onclick=()=>{nav('menu');setTimeout(()=>openLb(i%GALLERY.length),80)};$('#marq').appendChild(im)});
GALLERY.slice(0,9).forEach(p=>{const im=document.createElement('img');im.src=B+p[0]+'.webp';im.alt='';$('#iggrid').appendChild(im)});
function openLb(i){lbIdx=i;const p=GALLERY[i];$('#lbImg').src=B+p[0]+'.webp';$('#lbImg').alt=p[1];$('#lbT').textContent=p[1];$('#lbP').textContent=p[2]||'From the @fokinggoodtreats Instagram page.';$('#lb').hidden=false;document.body.classList.add('modal');$('#lbX').focus()}
const closeLb=()=>{$('#lb').hidden=true;document.body.classList.remove('modal')};
function stepLb(d){openLb((lbIdx+d+GALLERY.length)%GALLERY.length)}
$('#lbX').onclick=closeLb;$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')closeLb()});
$('#lbPrev').onclick=()=>stepLb(-1);$('#lbNext').onclick=()=>stepLb(1);
addEventListener('keydown',e=>{if($('#lb').hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')stepLb(1);if(e.key==='ArrowLeft')stepLb(-1)});
$('#copyIg').onclick=async()=>{try{await navigator.clipboard.writeText('@fokinggoodtreats');toast('Copied')}catch(e){toast('@fokinggoodtreats')}};

/* ---------- pour scroll: the page fills up like a glass of chocolate milk as you scroll ---------- */
(()=>{const P=document.createElement('div');P.className='pour';P.setAttribute('aria-hidden','true');P.innerHTML='<svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path class="w1" d="M0 20 Q150 0 300 20 T600 20 T900 20 T1200 20 V40 H0z"/><path class="w2" d="M0 24 Q150 8 300 24 T600 24 T900 24 T1200 24 V40 H0z"/></svg><i></i>';document.body.appendChild(P);
 let raf=0;const upd=()=>{raf=0;const max=document.documentElement.scrollHeight-innerHeight;const k=max>40?Math.min(1,scrollY/max):0;P.style.height=(reduce?0:Math.round(k*innerHeight*.92))+'px';P.classList.toggle('on',k>0.01)};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);addEventListener('hashchange',()=>setTimeout(upd,600));upd()})();

/* ---------- the counter: a turning treat stand (top half of a cake stand), a bag, and a sidebar box ---------- */
(()=>{const stage=$('#ctStage'),W=$('#wheel'),bag=$('#bag'),N=MENU.length,step=Math.PI*2/N;
 let base=0,target=0,vel=0,R=300,cx=0,cy=0,iw=110,spinning=null,last=performance.now(),idle=true,lastAuto=performance.now(),feat=-1;
 const els=MENU.map((m,i)=>{const d=document.createElement('div');d.className='tr-item t-'+m.id+(inSeason(m)?'':' off');d.setAttribute('role','listitem');d.dataset.i=i;
  d.innerHTML=`<div class="tr-bob" style="animation-delay:${(-i*.37).toFixed(2)}s"><span class="tr-shadow"></span><button type="button" class="tr-plate" aria-label="Add ${m.n} to the bag"><img alt="${m.n}" draggable="false"></button><span class="tr-crumbs" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="fx" aria-hidden="true">${'<i></i>'.repeat(8)}</span></div><span class="tr-n">${m.n.replace(' cookies','')}</span>${inSeason(m)?'<span class="tr-cta">tap or drag to the bag</span>':`<span class="tr-s">back in ${m.season}</span>`}`;
  d.querySelector('img').src=photo(m);W.appendChild(d);return d});
 /* the stand itself: plate, scalloped rim, sprinkles that turn with it, and the pedestal */
 const SV=$('#belt'),NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
 function drawStand(){const w=stage.clientWidth,h=stage.clientHeight;SV.setAttribute('viewBox',`0 0 ${w} ${h}`);SV.innerHTML='';const P=R+iw*.62;
  SV.appendChild(mk('ellipse',{cx,cy:cy+18,rx:P*1.02,ry:30,fill:'rgba(62,36,25,.12)'}));
  SV.appendChild(mk('rect',{x:cx-16,y:cy,width:32,height:h-cy,fill:'#E7C37A'}));
  SV.appendChild(mk('circle',{cx,cy,r:P+12,fill:'#F7CFD8'}));
  const sc=mk('g',{});const n=Math.round(P*2*Math.PI/34);for(let k=0;k<n;k++){const a=k/n*Math.PI*2;sc.appendChild(mk('circle',{cx:cx+(P+12)*Math.cos(a),cy:cy+(P+12)*Math.sin(a),r:11,fill:'#F7CFD8'}))}SV.appendChild(sc);
  SV.appendChild(mk('circle',{cx,cy,r:P,fill:'#FFFDF9',stroke:'#D9708F','stroke-width':3}));
  SV.appendChild(mk('circle',{cx,cy,r:P*.74,fill:'none',stroke:'#F2E4CF','stroke-width':2,'stroke-dasharray':'2 9'}));
  const sp=mk('g',{id:'sprk'});const cols=['#D9708F','#F4D35E','#9DBA6A','#C98A4B','#F7CFD8'];for(let k=0;k<46;k++){const a=Math.random()*Math.PI*2,r=P*(.2+Math.random()*.5);sp.appendChild(mk('rect',{x:cx+r*Math.cos(a)-4,y:cy+r*Math.sin(a)-1.5,width:8,height:3,rx:1.5,fill:cols[k%5],transform:`rotate(${Math.random()*180} ${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)})`}))}SV.appendChild(sp);
  SV.appendChild(mk('circle',{cx,cy,r:22,fill:'#E7C37A'}));}
 function geom(){const w=stage.clientWidth,h=stage.clientHeight,ph=w<560;iw=ph?72:112;cx=w/2;cy=h-(ph?70:30);const hd=$('.ct-head'),hb=hd?hd.offsetTop+hd.offsetHeight+8:160;iw=Math.max(ph?56:84,Math.min(iw,(cy-hb)*.42));R=Math.max(90,Math.min(ph?w*.42:w*.34,cy-hb-iw*1.12,300));drawStand()}
 function place(){const half=Math.PI/2+.25;let best=-1,bd=9;
  els.forEach((el,i)=>{const a=((base+i*step)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,aa=Math.abs(a),on=aa<half,x=cx+R*Math.sin(a),y=cy-R*Math.cos(a),k=Math.max(0,1-aa/(Math.PI/2)),sc=.72+(stage.clientWidth<560?.36:.5)*k*k;
   if(aa<bd){bd=aa;best=i}
   el.style.transform=`translate(${x-iw/2}px,${y-iw}px) scale(${sc.toFixed(3)})`;el.style.opacity=on?String(Math.min(1,.25+k*1.1)):'0';el.style.pointerEvents=on&&aa<Math.PI/2?'':'none';el.style.width=iw+'px';el.style.zIndex=String(10+Math.round(k*50))});
  if(best!==feat){feat=best;els.forEach((el,i)=>el.classList.toggle('front',i===best&&bd<step*.35))}
  const sp=$('#sprk');if(sp)sp.setAttribute('transform',`rotate(${(base*180/Math.PI).toFixed(2)} ${cx} ${cy})`)}
 /* always turning slowly on its own; swipes, flicks, the mouse wheel and the arrows speed it up, then it eases back to the slow turn */
 const SLOW=reduce?0:-0.00016,MAXV=0.006;
 function loop(t){const dt=Math.min(50,t-last);last=t;if(view==='home'&&!spinning){vel+=(SLOW-vel)*(1-Math.pow(.965,dt/16));base+=vel*dt}if(view==='home')place();requestAnimationFrame(loop)}
 const boost=d=>{vel=Math.max(-MAXV,Math.min(MAXV,(Math.sign(vel)===Math.sign(d)?vel:0)+d))};
 stage.addEventListener('wheel',e=>{const h=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!h&&!e.shiftKey)return;e.preventDefault();boost(-(h?e.deltaX:e.deltaY)*0.00002)},{passive:false});
 let hx=null;stage.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||spinning)return;if(hx!==null){const dx=e.clientX-hx;if(Math.abs(dx)>2)boost(dx*0.00002)}hx=e.clientX});stage.addEventListener('pointerleave',()=>hx=null);
 $('#standL').onclick=()=>turn(1);$('#standR').onclick=()=>turn(-1);
 stage.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.bag,.stand-b'))return;const it=e.target.closest('.tr-item');idle=false;document.body.classList.add('nosel');
  spinning={x:e.clientX,y:e.clientY,b:base,t:performance.now(),it,moved:false,mode:null,id:e.pointerId}});
 addEventListener('pointermove',e=>{const s=spinning;if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(!s.mode&&Math.hypot(dx,dy)>8){s.mode=(s.it&&Math.abs(dy)>Math.abs(dx)*.8&&!s.it.classList.contains('off'))?'grab':'spin';s.moved=true;if(s.mode==='grab')startDrag(s.it,e)}
  if(s.mode==='spin'){const nb=s.b+dx/R,now=performance.now();vel=Math.max(-MAXV,Math.min(MAXV,(nb-base)/Math.max(8,now-s.t)));s.t=now;base=nb;place()}
  if(s.mode==='grab')moveDrag(e)});
 const up=e=>{const s=spinning;if(!s||e.pointerId!==s.id)return;spinning=null;document.body.classList.remove('nosel');setTimeout(()=>{idle=true;lastAuto=performance.now()},3000);
  if(s.mode==='grab'){endDrag(e);return}
  if(!s.moved&&s.it){const m=MENU[+s.it.dataset.i];if(!inSeason(m)){toast(m.n+' are back in '+m.season);return}fly(s.it,m)}};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 W.addEventListener('click',e=>{if(e.detail!==0)return;const it=e.target.closest('.tr-item');if(it){const m=MENU[+it.dataset.i];if(inSeason(m))fly(it,m);else toast(m.n+' are back in '+m.season)}});
 let ghost=null;
 function startDrag(it,e){const img=it.querySelector('img'),r=img.getBoundingClientRect();ghost=img.cloneNode();ghost.className='ghost';Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px'});document.body.appendChild(ghost);
  ghost.dataset.ox=e.clientX-r.left;ghost.dataset.oy=e.clientY-r.top;ghost.dataset.i=it.dataset.i;it.classList.add('lifted');bag.classList.add('ready')}
 function overBag(e){const b=bag.getBoundingClientRect();return e.clientX>b.left-30&&e.clientX<b.right+30&&e.clientY>b.top-50&&e.clientY<b.bottom+10}
 function moveDrag(e){if(!ghost)return;ghost.style.left=(e.clientX-ghost.dataset.ox)+'px';ghost.style.top=(e.clientY-ghost.dataset.oy)+'px';bag.classList.toggle('hot',overBag(e))}
 function endDrag(e){const g=ghost,i=+g.dataset.i,it=els[i];ghost=null;bag.classList.remove('ready','hot');
  if(overBag(e)){const b=bag.getBoundingClientRect();g.animate([{transform:'none'},{transform:`translate(${b.left+b.width/2-e.clientX}px,${b.top+b.height*.3-e.clientY}px) scale(.3)`,opacity:.2}],{duration:260,easing:'ease-in'}).onfinish=()=>{g.remove();it.classList.remove('lifted');drop(MENU[i],it)}}
  else{const r=it.querySelector('img').getBoundingClientRect(),gr=g.getBoundingClientRect();g.animate([{transform:'none'},{transform:`translate(${r.left-gr.left}px,${r.top-gr.top}px)`}],{duration:300,easing:'cubic-bezier(.2,.9,.3,1.2)'}).onfinish=()=>{g.remove();it.classList.remove('lifted')}}}
 function fly(it,m){const img=it.querySelector('img'),r=img.getBoundingClientRect(),b=bag.getBoundingClientRect();if(reduce){drop(m,it);return}
  const g=img.cloneNode();g.className='ghost';Object.assign(g.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px'});document.body.appendChild(g);
  const dx=b.left+b.width/2-(r.left+r.width/2),dy=b.top+b.height*.28-(r.top+r.height/2);
  it.classList.add('hop');setTimeout(()=>it.classList.remove('hop'),500);
  g.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${dx*.45}px,${Math.min(dy*.45,0)-110}px) scale(.85) rotate(-160deg)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.3) rotate(-320deg)`,opacity:.4}],{duration:700,easing:'cubic-bezier(.45,0,.4,1)'}).onfinish=()=>{g.remove();drop(m,it)}}
 function drop(m,it){addToBox(m.id,0,null,true);bag.classList.remove('bump');void bag.offsetWidth;bag.classList.add('bump');const r=bag.getBoundingClientRect();crumbs(r.left+r.width/2,r.top+r.height*.2);openSide();
  if(it){it.classList.remove('crumb');void it.offsetWidth;it.classList.add('crumb')}$('#ctHint').classList.add('gone')}
 function crumbs(x,y){if(reduce)return;for(let k=0;k<12;k++){const c=document.createElement('i');c.className='crumb-p';c.style.left=x+'px';c.style.top=y+'px';c.style.background=['#C98A4B','#4A2A1E','#F7CFD8','#EFD3A2'][k%4];document.body.appendChild(c);
  const a=-Math.PI/2+(Math.random()-.5)*2.2,d=40+Math.random()*60;c.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+60}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:700+Math.random()*300,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>c.remove()}}
 /* first screen fits every device: the stand fills the space between the header and the bottom tabs */
 function fit(){const top=stage.getBoundingClientRect().top+scrollY,tb=$('.tabs'),fixedTabs=tb&&getComputedStyle(tb).position==='fixed',dock=fixedTabs?innerHeight-tb.getBoundingClientRect().top+8:16;
  const h=Math.round(Math.max(400,Math.min(innerWidth<900?720:760,innerHeight-top-dock)));stage.style.setProperty('height',h+'px','important')}
 fit();addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,300));addEventListener('load',fit);
 geom();place();new ResizeObserver(()=>{geom();place()}).observe(stage);requestAnimationFrame(loop);
})();
function openSide(){const b=$('#sideBar');b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse')}
/* the floating box bar only shows while the stand is on screen, so it never covers other text */
(()=>{const c=$('#counter');if(!c||!('IntersectionObserver' in window))return;new IntersectionObserver(es=>{es.forEach(e=>{document.body.classList.toggle('atCounter',e.isIntersecting)})},{threshold:.25}).observe(c)})();
$('#sideBar').onclick=()=>{const s=$('#side'),o=!s.classList.contains('open');s.classList.toggle('open',o);$('#sideBar').setAttribute('aria-expanded',o);document.body.classList.toggle('sheet',o)};
let pick='',orderCode='',stage2=false;
/* slot-roll: the total rolls like a slot machine when it changes */
function rollTo(el,txt){if(el.dataset.v===txt)return;el.dataset.v=txt;if(reduce||!el.isConnected){el.textContent=txt;return}
 el.innerHTML=[...txt].map(ch=>/\d/.test(ch)?`<span class="roll"><span style="transform:translateY(-${+ch*10}%)">${'0123456789'.split('').map(d=>'<i>'+d+'</i>').join('')}</span></span>`:`<span>${ch}</span>`).join('');
 el.querySelectorAll('.roll>span').forEach((s,k)=>{const y=s.style.transform;s.style.transform='translateY(0)';s.style.transitionDelay=(k*60)+'ms';requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.transform=y))})}
function renderSide(){const n=box.reduce((t,l)=>t+l.q,0),tot=money(boxTotal());
 $('#bagN').textContent=n;$('#bagN').hidden=!n;$('#sbCnt').textContent=n+(n===1?' item':' items');$('#sbTot').textContent=tot;rollTo($('#sideTot'),tot);$('#sideCnt').textContent=n?n+(n===1?' item':' items'):'empty';
 $('#packBtn').disabled=!n;$('#bigNote').hidden=dozens()<=2;
 if(!n&&stage2){stage2=false;$('#checkout').hidden=true;$('#packBtn').hidden=false}
 $('#sideList').innerHTML=n?box.map((l,i)=>{const m=byId(l.id),z=m.sz[l.s];return `<div class="sl" data-i="${i}"><img alt="" src="${photo(m)}"><div class="sl-m"><b>${m.n}</b><div class="sl-sz">${m.sz.map((x,k)=>`<button type="button" data-s="${k}" aria-pressed="${k===l.s}">${x[0].replace('1 cake, about 16 squares','whole cake')}</button>`).join('')}</div><div class="sl-row"><span class="qty"><button type="button" data-d="-1" aria-label="One less">−</button><span>${l.q}</span><button type="button" data-d="1" aria-label="One more">+</button></span><strong>${money(z[1]*l.q)}</strong></div></div></div>`}).join('')
  :'<div class="side-empty"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 22h40l-4 34H16z"/><path d="M22 22c0-8 4-12 10-12s10 4 10 12"/></svg><p>Your box is empty. Tap a treat on the wheel, or drag it into the bag.</p></div>'}
$('#sideList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.closest('.sl').dataset.i,l=box[i];
 if(b.dataset.d){l.q+=+b.dataset.d;if(l.q<=0)box.splice(i,1);else if(l.q>20)l.q=20}
 else if(b.dataset.s){const s=+b.dataset.s,dup=box.findIndex((x,k)=>k!==i&&x.id===l.id&&x.s===s);if(dup>=0){box[dup].q+=l.q;box.splice(i,1)}else l.s=s}
 saveBox()});
function pickupDays(){const d=new Date(),day=d.getDay();let toSat=(6-day+7)%7;if(day===6)toSat=7;if(day===0)toSat=6;
 return [0,1,2].map(k=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+toSat+k);return x.toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'})})}
pickupDays().forEach(t=>{const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=t;b.setAttribute('aria-pressed','false');b.onclick=()=>{pick=t;$$('#pDays .pill').forEach(x=>x.setAttribute('aria-pressed',x===b))};$('#pDays').appendChild(b)});
const lines=()=>box.map(l=>{const m=byId(l.id),z=m.sz[l.s];return `${l.q} x ${z[0]} ${m.n} (${money(z[1]*l.q)})`});
/* pack my order: treats drop into her box, the flaps close, the sticker goes on */
/* pack my order: tissue goes in, each treat drops into its own spot, tissue folds, the lid closes, the ribbon and bow go on, then the sticker */
let packT=[];
function packDone(){packT.forEach(clearTimeout);packT=[];const P=$('#pack');P.hidden=true;document.body.classList.remove('modal');stage2=true;$('#packBtn').hidden=true;$('#checkout').hidden=false;$('#side').classList.add('open');$('#sideBar').setAttribute('aria-expanded','true');
 orderCode=orderCode||'FGT-'+Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');setTimeout(()=>$('#checkout').scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'}),50)}
$('#packBtn').onclick=e=>{if(!box.length)return;if(e&&e.clientX)bowBurst(e.clientX,e.clientY,18);
 const P=$('#pack'),I=$('#pbItems'),bx=$('#pbox'),msg=$('#packMsg'),steps=[...$$('#pkSteps li')];I.innerHTML='';bx.className='pk-box';P.hidden=false;document.body.classList.add('modal');
 const list=box.flatMap(l=>Array(Math.min(l.q,4)).fill(l.id)).slice(0,8),n=list.length,total=box.reduce((t,l)=>t+l.q,0);
 const cols=Math.min(4,n),rows=Math.ceil(n/cols);
 list.forEach((id,k)=>{const im=document.createElement('img');im.src=photo(byId(id));im.alt='';const c=k%cols,r=Math.floor(k/cols);
  im.style.setProperty('--x',((c-(cols-1)/2)*(cols>3?50:60))+'px');im.style.setProperty('--y',(r*-22+(rows>1?10:0))+'px');im.style.setProperty('--r',(Math.random()*24-12).toFixed(0)+'deg');im.style.zIndex=String(10-r);I.appendChild(im)});
 const say=(t,s)=>{msg.textContent=t;steps.forEach((li,k)=>{li.classList.toggle('on',k===s);li.classList.toggle('done',k<s)})};
 const at=(ms,f)=>packT.push(setTimeout(f,reduce?Math.min(ms,200):ms));
 $('#pkCount').textContent='';say('lining the box with tissue',0);
 at(150,()=>bx.classList.add('tissue'));
 at(650,()=>say('packing your treats',1));
 [...I.children].forEach((im,k)=>at(700+k*260,()=>{im.classList.add('in');$('#pkCount').textContent=(k+1)+' of '+n+' in the box';const s=$('#pkScene').getBoundingClientRect();crumbsAt(s.left+s.width/2+parseFloat(im.style.getPropertyValue('--x')),s.top+s.height*.42)}));
 const t1=700+n*260+300;
 at(t1,()=>{bx.classList.add('fold');say('closing the lid',2);$('#pkCount').textContent=total+(total===1?' item':' items')+' · '+money(boxTotal())});
 at(t1+450,()=>bx.classList.add('lid'));
 at(t1+1100,()=>{bx.classList.add('ribbon');say('tying the bow',3)});
 at(t1+1700,()=>bx.classList.add('bow'));
 at(t1+2100,()=>bx.classList.add('seal'));
 at(t1+2500,()=>{bx.classList.add('hop');say('packed! ready for pickup',4);const s=$('#pkScene').getBoundingClientRect();bowBurst(s.left+s.width/2,s.top+s.height*.3,26)});
 at(t1+3600,packDone)};
$('#pkSkip').onclick=packDone;
function crumbsAt(x,y){if(reduce)return;for(let k=0;k<7;k++){const c=document.createElement('i');c.className='crumb-p';c.style.left=x+'px';c.style.top=y+'px';c.style.background=['#C98A4B','#4A2A1E','#F7CFD8','#EFD3A2'][k%4];document.body.appendChild(c);
 const a=-Math.PI/2+(Math.random()-.5)*2.4,d=24+Math.random()*40;c.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+30}px) rotate(${Math.random()*300}deg)`,opacity:0}],{duration:600,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>c.remove()}}
document.body.appendChild($('#pack'));
$('#editBox').onclick=()=>{stage2=false;$('#checkout').hidden=true;$('#packBtn').hidden=false};
$('#sendBtn').onclick=async()=>{const btn=$('#sendBtn'),E=$('#err4');E.textContent='';
 if(!pick){E.textContent='Pick a pickup day.';return}const name=$('#fName').value.trim(),email=$('#fEmail').value.trim();
 if(!name){E.textContent='Please add your name.';return}if(!email||!$('#fEmail').checkValidity()){E.textContent='Please add a valid email so you get your confirmation.';return}
 if(!$('#fAgree').checked){E.textContent='Please agree to the order policies.';return}
 if(!LIVE){E.innerHTML=`This is a preview, so orders don't send yet. Until the new site is live, please order with <a href="${ORDER_FORM}" target="_blank" rel="noopener">the order form</a>.`;return}
 btn.disabled=true;btn.textContent='Sending...';const notes=$('#fNotes').value.trim(),items=lines().join('\n'),total=money(boxTotal());
 try{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(ORDER_EMAIL),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
   _subject:'New order from '+name+' ('+orderCode+')',_cc:'marcus2020li10@gmail.com',_captcha:'false',_template:'table',_replyto:email,
   _autoresponse:`Hi ${name}, thanks for your order with Foking Good Treats!\n\nOrder code: ${orderCode}\n${items}\nTotal: ${total}\nPickup: ${pick} at Yonge & Steeles\n\nYou'll get an email confirming your order and how to pay by e-Transfer.`,
   'Order code':orderCode,Name:name,Instagram:$('#fIg').value.trim()||'-',email,Items:items,Total:total,Pickup:pick,Notes:notes||'-'})});
  if(!r.ok)throw 0;if(window.fgtSaveOrder)await window.fgtSaveOrder({p_code:orderCode,p_items:lines().join('; '),p_pickup:pick,p_estimate:total,p_need_by:null,p_name:name,p_email:email,p_instagram:$('#fIg').value.trim(),p_notes:notes});
  $('#checkout').hidden=true;$('#doneMsg').textContent=`Your order ${orderCode} was sent. A copy is on its way to ${email}.`;$('#doneBox').hidden=false;bowBurst(innerWidth/2,innerHeight/3,26);box=[];saveBox();orderCode=''}
 catch(e){E.textContent="Your order didn't send. Try again, or send a DM to @fokinggoodtreats."}
 btn.disabled=false;btn.textContent='Place my order'};
$('#again').onclick=()=>{orderCode='';pick='';stage2=false;$$('#pDays .pill').forEach(x=>x.setAttribute('aria-pressed','false'));$('#doneBox').hidden=true;$('#packBtn').hidden=false;renderSide()};
function go(){}
updCount();

/* ---------- floating bag (bottom left): tap it, it bursts into cookies and the box slides out; close it and the cookies fly back into a bag ---------- */
(()=>{const BAG=`<svg viewBox="0 0 80 92" aria-hidden="true"><path class="fb-h" d="M27 30c0-14 5-21 13-21s13 7 13 21" fill="none" stroke-width="4" stroke-linecap="round"/><path class="fb-body" d="M10 28h60l-5 58a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z"/><path class="fb-fold" d="M10 28h60l-1 9H11z"/><path class="fb-crease" d="M24 40l-3 44M56 40l3 44" fill="none" stroke-width="1.2"/><circle class="fb-stk" cx="40" cy="62" r="13"/><circle class="fb-ck" cx="40" cy="62" r="8"/><circle class="fb-chip" cx="37" cy="59" r="1.6"/><circle class="fb-chip" cx="43" cy="61" r="1.6"/><circle class="fb-chip" cx="39" cy="66" r="1.6"/></svg>`;
 const b=document.createElement('button');b.type='button';b.className='fbag';b.id='fbag';b.setAttribute('aria-label','Open your box');b.innerHTML=BAG+'<em class="fb-n" id="fbN" hidden>0</em>';document.body.appendChild(b);
 const d=document.createElement('aside');d.className='bagdraw';d.id='bagDraw';d.setAttribute('aria-label','Your box');d.hidden=true;
 d.innerHTML='<div class="bd-head"><h3>your box</h3><button type="button" class="bd-x" id="bdX" aria-label="Close your box"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="bd-list" id="bdList"></div><div class="bd-foot"><div class="bd-tot"><span>Total</span><b id="bdTot">$0</b></div><button type="button" class="btn btn-fill bd-go" id="bdGo">Pack my order</button></div>';
 document.body.appendChild(d);const sh=document.createElement('div');sh.className='bd-shade';sh.hidden=true;document.body.appendChild(sh);
 const cookie=()=>{const c=document.createElement('i');c.className='fck';c.style.setProperty('--h',(20+Math.random()*16)|0);return c};
 const ctr=()=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
 function burst(out,done){const [x,y]=ctr(),n=11;let left=n;if(!n){done&&done();return}
  for(let k=0;k<n;k++){const c=cookie(),a=-Math.PI*.1-Math.random()*Math.PI*1.1+(k%2?.2:0),dist=70+Math.random()*90,ex=Math.cos(a)*dist,ey=Math.sin(a)*dist,s=.6+Math.random()*.6,rot=(Math.random()-.5)*540;
   c.style.left=x+'px';c.style.top=y+'px';document.body.appendChild(c);
   const far=`translate(${ex}px,${ey}px) rotate(${rot}deg) scale(${s})`,near='translate(0,0) rotate(0deg) scale(.3)';
   const an=c.animate(out?[{transform:near,opacity:1},{transform:far,opacity:1,offset:.7},{transform:far+' translateY(14px)',opacity:0}]:[{transform:far,opacity:0},{transform:far,opacity:1,offset:.25},{transform:near,opacity:1}],{duration:out?650:520,delay:k*(out?14:22),easing:out?'cubic-bezier(.15,.8,.3,1)':'cubic-bezier(.6,0,.8,.4)',fill:'forwards'});
   an.onfinish=()=>{c.remove();if(--left===0&&done)done()}}}
 function render(){const n=box.reduce((t,l)=>t+l.q,0);$('#fbN').textContent=n;$('#fbN').hidden=!n;b.setAttribute('aria-label','Open your box'+(n?', '+n+(n===1?' item':' items'):''));
  $('#bdTot').textContent=money(boxTotal());$('#bdGo').disabled=!n;
  $('#bdList').innerHTML=n?box.map((l,i)=>{const m=byId(l.id),z=m.sz[l.s];return `<div class="bd-it" data-i="${i}"><img alt="" src="${photo(m)}"><div><b>${m.n}</b><small>${z[0]}</small><div class="bd-row"><span class="qty"><button type="button" data-d="-1" aria-label="One less">−</button><span>${l.q}</span><button type="button" data-d="1" aria-label="One more">+</button></span><strong>${money(z[1]*l.q)}</strong></div></div></div>`}).join(''):'<p class="bd-empty">Your box is empty. Add treats from the menu or the treat stand.</p>'}
 $('#bdList').addEventListener('click',e=>{const t=e.target.closest('button[data-d]');if(!t)return;const i=+t.closest('.bd-it').dataset.i,l=box[i];l.q+=+t.dataset.d;if(l.q<=0)box.splice(i,1);else if(l.q>20)l.q=20;saveBox()});
 let open=false;
 function show(){if(open)return;open=true;render();b.classList.add('gone');burst(true);setTimeout(()=>{d.hidden=false;sh.hidden=false;requestAnimationFrame(()=>{d.classList.add('in');sh.classList.add('in')});$('#bdX').focus({preventScroll:true})},180)}
 function hide(){if(!open)return;open=false;d.classList.remove('in');sh.classList.remove('in');setTimeout(()=>{d.hidden=true;sh.hidden=true;burst(false,()=>{b.classList.remove('gone');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');b.focus({preventScroll:true})})},320)}
 b.onclick=show;$('#bdX').onclick=hide;sh.onclick=hide;addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 $('#bdGo').onclick=()=>{hide();setTimeout(()=>{if(typeof swap==='function')swap('home');setTimeout(()=>{const c=$('#counter');if(c)c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});const p=$('#packBtn');if(p&&!p.disabled&&!p.hidden)p.click()},450)},350)};
 /* a treat added from the menu flies into the bag */
 window.flyToBag=function(m,x,y){if(open)return;const [bx,by]=ctr(),im=document.createElement('img');im.className='fly2bag';im.src=photo(m);im.alt='';im.style.left=x+'px';im.style.top=y+'px';document.body.appendChild(im);
  const mx=(x+bx)/2,my=Math.min(y,by)-140;
  im.animate([{transform:'translate(-50%,-50%) scale(1)',left:x+'px',top:y+'px'},{transform:'translate(-50%,-50%) scale(.85) rotate(160deg)',left:mx+'px',top:my+'px',offset:.45},{transform:'translate(-50%,-50%) scale(.25) rotate(340deg)',left:bx+'px',top:by+'px'}],{duration:760,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'}).onfinish=()=>{im.remove();bump()}};
 function bump(){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
 window.fbagBump=bump;
 const _upd=updCount;updCount=function(){_upd();render()};render();
})();
