/* ---------- the menu (prices from the @fokinggoodtreats menu posts) ---------- */
const B='https://exeupgnbqonkvcvseqmg.supabase.co/storage/v1/object/public/fgt/ig/';
const SEASON={winter:[11,0,1],spring:[2,3,4],summer:[5,6,7],fall:[8,9,10]},MON=new Date().getMonth();
const inSeason=m=>!m.season||SEASON[m.season].includes(MON);
const S3=(a,b,c)=>[['½ dozen',a],['1 dozen',b],['2 dozen',c]];
const MENU=[
 {id:'cc',n:'Chocolate chip cookies',c:'cookies',img:'choc-chip-tray',plate:'choc-chip-box',sz:S3(7,13,25)},
 {id:'sd',n:'Snickerdoodle cookies',c:'cookies',art:'sd',sz:S3(7,13,25)},
 {id:'dc',n:'Double chocolate chip cookies',c:'cookies',img:'double-choc',sz:S3(7,13,25)},
 {id:'cr',n:'Chocolate crinkle cookies',c:'cookies',art:'cr',sz:S3(8,15,28)},
 {id:'mt',n:'Matcha cookies',c:'cookies',img:'matcha',plate:'matcha-box',sz:S3(8,15,28)},
 {id:'gb',n:'Gingerbread cookies',c:'seasonal',season:'winter',art:'gb',sz:[['½ dozen',7],['1 dozen',13]]},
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

/* ---------- the box (cart) ---------- */
let box=[];try{box=JSON.parse(localStorage.getItem('fgtBox')||'[]').filter(l=>byId(l.id)&&byId(l.id).sz[l.s])}catch(e){}
const saveBox=()=>{try{localStorage.setItem('fgtBox',JSON.stringify(box))}catch(e){}updCount()};
const boxTotal=()=>box.reduce((t,l)=>t+byId(l.id).sz[l.s][1]*l.q,0);
const dozens=()=>box.reduce((t,l)=>{const n=byId(l.id).sz[l.s][0];return t+l.q*(n.startsWith('½')?.5:n.startsWith('1 dozen')?1:n.startsWith('2')?2:0)},0);
function updCount(){const n=box.reduce((t,l)=>t+l.q,0),c=$('#boxCnt');c.textContent=n;c.hidden=!n;if(view==='order')renderBox()}
function addToBox(id,s,ev){const m=byId(id);if(!inSeason(m)){toast(m.n+' is '+seasonTxt(m));return}const l=box.find(x=>x.id===id&&x.s===s);if(l)l.q=Math.min(20,l.q+1);else box.push({id,s,q:1});saveBox();
 toast('Added '+m.sz[s][0]+' '+m.n.toLowerCase());if(ev&&ev.clientX)bowBurst(ev.clientX,ev.clientY,12);const c=$('#boxCnt');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}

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

/* ---------- home: the treat bar (swipe or tap to add) ---------- */
(()=>{const T=$('#tbTrack'),items=MENU.filter(inSeason).sort((a,b)=>!!b.img-!!a.img);let idx=0,paused=false,timer=0,raf=0;
 items.forEach((m,i)=>{const b=document.createElement('button');b.type='button';b.className='tb-card';b.dataset.i=i;b.setAttribute('aria-label','Add '+m.sz[0][0]+' '+m.n+', '+money(m.sz[0][1]));
  b.innerHTML=`<span class="tb-plate"><img alt="" draggable="false"></span><b>${m.n}</b><span class="tb-p">${m.sz[0][0]} · ${money(m.sz[0][1])}</span><i class="tb-add"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Add</i>`;
  b.querySelector('img').src=plate(m);b.onclick=e=>{addToBox(m.id,0,e);b.classList.remove('added');void b.offsetWidth;b.classList.add('added')};T.appendChild(b);
  const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Show '+m.n);d.onclick=()=>go2(i);$('#tbDots').appendChild(d)});
 const cards=[...T.children],dots=[...$('#tbDots').children];
 function paint(){raf=0;const r=T.getBoundingClientRect(),c=r.left+r.width/2;let best=0,bd=1e9;
  cards.forEach((el,i)=>{const e=el.getBoundingClientRect(),off=(e.left+e.width/2-c)/r.width,a=Math.abs(off);if(a<bd){bd=a;best=i}
   el.style.transform=reduce?'':`perspective(900px) rotateY(${Math.max(-50,Math.min(50,-off*70))}deg) scale(${1-Math.min(.28,a*.38)})`;el.style.opacity=String(1-Math.min(.55,a*.7));el.style.zIndex=String(100-Math.round(a*100))});
  idx=best;dots.forEach((d,i)=>d.setAttribute('aria-current',i===best))}
 const req=()=>{if(!raf)raf=requestAnimationFrame(paint)};
 function go2(i){idx=(i+cards.length)%cards.length;const el=cards[idx];T.scrollTo({left:el.offsetLeft-(T.clientWidth-el.offsetWidth)/2,behavior:reduce?'auto':'smooth'})}
 T.addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
 $('#tbPrev').onclick=()=>go2(idx-1);$('#tbNext').onclick=()=>go2(idx+1);
 ['pointerenter','focusin','touchstart'].forEach(ev=>$('#tbar').addEventListener(ev,()=>paused=true,{passive:true}));['pointerleave','focusout'].forEach(ev=>$('#tbar').addEventListener(ev,()=>paused=false));
 function tick(){if(!paused&&!reduce&&view==='home'&&!document.hidden)go2(idx+1)}timer=setInterval(tick,3200);
 setTimeout(()=>{go2(0);paint()},60);new ResizeObserver(req).observe(T)})();

/* ---------- image trail: treat photos drop behind the cursor on the home page (desktop) ---------- */
(()=>{const zone=$('#homeTrail');if(!zone||!matchMedia('(hover:hover) and (pointer:fine)').matches||reduce)return;
 const srcs=[...MENU.filter(m=>m.img).map(m=>B+m.img+'.webp'),...GALLERY.slice(0,6).map(p=>B+p[0]+'.webp')];let k=0,lx=-999,ly=-999,live=0;
 zone.addEventListener('pointermove',e=>{if(e.target.closest('a,button,input,.tbar'))return;const dx=e.clientX-lx,dy=e.clientY-ly;if(dx*dx+dy*dy<90*90||live>7)return;lx=e.clientX;ly=e.clientY;
  const im=new Image();im.src=srcs[k++%srcs.length];im.className='trail-img';im.alt='';im.style.left=e.clientX+'px';im.style.top=e.clientY+'px';im.style.setProperty('--r',(Math.random()*16-8).toFixed(1)+'deg');
  document.body.appendChild(im);live++;setTimeout(()=>{im.remove();live--},950)})})();

/* ---------- order: box -> pickup -> details -> send ---------- */
let pick='',orderCode='';
function pickupDays(){const d=new Date(),day=d.getDay();let toSat=(6-day+7)%7;if(day===6)toSat=7;if(day===0)toSat=6;
 return [0,1,2].map(k=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+toSat+k);return x.toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric'})})}
pickupDays().forEach(t=>{const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=t;b.setAttribute('aria-pressed','false');b.onclick=()=>{pick=t;$$('#pDays .pill').forEach(x=>x.setAttribute('aria-pressed',x===b))};$('#pDays').appendChild(b)});
function renderBox(){const L=$('#boxList');if(!box.length){L.innerHTML='<div class="empty"><b>Your box is empty</b><p>Add treats from the menu or tap one on the home page.</p><a class="btn btn-fill btn-sm" href="#menu">Open the menu</a></div>';$('#boxTotal').innerHTML='';return}
 L.innerHTML=box.map((l,i)=>{const m=byId(l.id),z=m.sz[l.s];return `<div class="bl" data-i="${i}"><img alt="" src="${photo(m)}"><div><b>${m.n}</b><small>${z[0]} · ${money(z[1])} each</small></div><div class="qty"><button type="button" data-d="-1" aria-label="One less">−</button><span>${l.q}</span><button type="button" data-d="1" aria-label="One more">+</button></div><strong>${money(z[1]*l.q)}</strong></div>`}).join('');
 $('#boxTotal').innerHTML=`<span>Total</span><b>${money(boxTotal())}</b>`;$('#bigNote').hidden=dozens()<=2}
$('#boxList').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const i=+b.closest('.bl').dataset.i;box[i].q+=+b.dataset.d;if(box[i].q<=0)box.splice(i,1);if(box[i]&&box[i].q>20)box[i].q=20;saveBox();renderBox()});
const lines=()=>box.map(l=>{const m=byId(l.id),z=m.sz[l.s];return `${l.q} x ${z[0]} ${m.n} (${money(z[1]*l.q)})`});
function go(n){$$('[data-step]').forEach(s=>s.hidden=+s.dataset.step!==n);$('#doneBox').hidden=true;$$('#stepnav li').forEach((li,i)=>{li.classList.toggle('on',i+1===n);li.classList.toggle('done',i+1<n)});if(n===1)renderBox();if(n===4)review()}
function check(n){const err=(k,m)=>{$('#err'+k).textContent=m;return !m};
 if(n===1)return err(1,box.length?'':'Add at least one treat to your box.');
 if(n===2)return err(2,pick?'':'Pick a pickup day.');
 if(n===3){if(!$('#fName').value.trim())return err(3,'Please add your name.');if(!$('#fEmail').value.trim()||!$('#fEmail').checkValidity())return err(3,'Please add a valid email so you get your confirmation.');return err(3,'')}return true}
$$('[data-next]').forEach(b=>b.onclick=()=>{const n=+b.dataset.next;if(check(n-1)){go(n);scrollTo({top:0,behavior:reduce?'auto':'smooth'})}});
$$('[data-back]').forEach(b=>b.onclick=()=>go(+b.dataset.back));
function review(){orderCode=orderCode||'FGT-'+Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 $('#rcard').innerHTML=`<div class="rc-top"><img alt="" src="${B}logo.jpg"><div><b>Foking Good Treats</b><small>order ${orderCode}</small></div></div><ul>${lines().map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="rc-row"><span>Pickup</span><b>${esc(pick)}</b></div><div class="rc-row"><span>Name</span><b>${esc($('#fName').value.trim())}</b></div><div class="rc-row"><span>Email</span><b>${esc($('#fEmail').value.trim())}</b></div>${$('#fNotes').value.trim()?`<div class="rc-row"><span>Notes</span><b>${esc($('#fNotes').value.trim())}</b></div>`:''}<div class="rc-row tot"><span>Total</span><b>${money(boxTotal())}</b></div>`}
$('#sendBtn').onclick=async()=>{const btn=$('#sendBtn');$('#err4').textContent='';
 if(!LIVE){$('#err4').innerHTML=`This is a preview, so orders don't send yet. Until the new site is live, please order with <a href="${ORDER_FORM}" target="_blank" rel="noopener">the order form</a>.`;return}
 btn.disabled=true;btn.textContent='Sending...';const name=$('#fName').value.trim(),email=$('#fEmail').value.trim(),notes=$('#fNotes').value.trim(),items=lines().join('\n'),total=money(boxTotal());
 try{const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(ORDER_EMAIL),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
   _subject:'New order from '+name+' ('+orderCode+')',_cc:'marcus2020li10@gmail.com',_captcha:'false',_template:'table',_replyto:email,
   _autoresponse:`Hi ${name}, thanks for your order with Foking Good Treats!\n\nOrder code: ${orderCode}\n${items}\nTotal: ${total}\nPickup: ${pick} at Yonge & Steeles\n\nYou'll get an email confirming your order and how to pay by e-Transfer.`,
   'Order code':orderCode,Name:name,Instagram:$('#fIg').value.trim()||'-',email,Items:items,Total:total,Pickup:pick,Notes:notes||'-'})});
  if(!r.ok)throw 0;if(window.fgtSaveOrder)await window.fgtSaveOrder({p_code:orderCode,p_items:lines().join('; '),p_pickup:pick,p_estimate:total,p_need_by:null,p_name:name,p_email:email,p_instagram:$('#fIg').value.trim(),p_notes:notes});
  $$('[data-step]').forEach(s=>s.hidden=true);$('#doneMsg').textContent=`Your order ${orderCode} was sent. A copy is on its way to ${email}, and you'll get a confirmation with how to pay.`;$('#doneBox').hidden=false;bowBurst(innerWidth/2,innerHeight/3,26);box=[];saveBox();orderCode=''}
 catch(e){$('#err4').textContent="Your order didn't send. Try again, or send a DM to @fokinggoodtreats.";}
 btn.disabled=false;btn.textContent='Send my order'};
$('#again').onclick=()=>{orderCode='';pick='';$$('#pDays .pill').forEach(x=>x.setAttribute('aria-pressed','false'));go(1)};
addEventListener('hashchange',()=>{if(location.hash==='#order')renderBox()});
updCount();
