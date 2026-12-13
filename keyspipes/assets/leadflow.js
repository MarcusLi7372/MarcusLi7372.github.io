/* LeadFlow: one question at a time, starts with what they need, then how to reach them.
   Every answer is saved the moment it's given (Supabase save_lead), so a half-finished form is still a lead.
   Usage: LeadFlow(el,{site:'fgn',email:'owner@x.com',cc:'',title:'',questions:[...]})
   question: {id,q,type:'choice'|'text'|'email'|'contact'|'long',options:[[value,label,sub?]],optional,ph} */
(function(){
var SB='https://exeupgnbqonkvcvseqmg.supabase.co',KEY='sb_publishable_rluAQ_DgrbSN16phZasCuQ_gTMgxbmR';
function uid(){try{return crypto.randomUUID()}catch(e){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c=='x'?r:(r&3|8)).toString(16)})}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
window.LeadFlow=function(el,cfg){
 var Q=cfg.questions,ans={},step=0,store=cfg.store||'lf-'+cfg.site,id,saveT;
 try{var s=JSON.parse(localStorage.getItem(store)||'null');if(s&&!s.done){id=s.id;ans=s.ans||{};step=Math.min(s.step||0,Q.length-1)}}catch(e){}
 id=id||uid();
 function keep(done){try{localStorage.setItem(store,JSON.stringify({id:id,ans:ans,step:step,done:!!done}))}catch(e){}}
 function save(done){keep(done);var filled=Object.keys(ans).filter(function(k){return ans[k]!==''}).length;if(!filled)return Promise.resolve();
  return fetch(SB+'/rest/v1/rpc/save_lead',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_id:id,p_site:cfg.site,p_answers:ans,p_step:filled,p_done:!!done})}).then(function(r){if(done&&!r.ok)throw 0}).catch(function(e){if(done)throw e})}
 el.classList.add('lf');
 el.innerHTML='<div class="lf-top"><div class="lf-k"><b class="lf-n"></b><span class="lf-saved" aria-live="polite"></span></div><div class="lf-bar"><i></i></div></div><div class="lf-body"></div>';
 var body=el.querySelector('.lf-body');
 function savedTxt(){var n=Object.keys(ans).filter(function(k){return ans[k]!==''}).length;el.querySelector('.lf-saved').textContent=n?n+' of '+Q.length+' answers saved':''}
 function render(){var q=Q[step];el.querySelector('.lf-n').textContent='Step '+(step+1)+' of '+Q.length;el.querySelector('.lf-bar i').style.width=((step)/Q.length*100+8)+'%';savedTxt();
  var h='<div class="lf-step"><h3 class="lf-q">'+esc(typeof q.q==='function'?q.q(ans):q.q)+'</h3>';
  if(q.type==='choice'){h+='<div class="lf-opts">'+q.options.map(function(o){return '<button type="button" class="lf-o'+(ans[q.id]===o[0]?' on':'')+'" data-v="'+esc(o[0])+'"><b>'+esc(o[1]||o[0])+'</b>'+(o[2]?'<small>'+esc(o[2])+'</small>':'')+'</button>'}).join('')+'</div>'}
  else{var t=q.type==='email'?'email':q.type==='contact'?'text':'text';h+=(q.type==='long'?'<textarea class="lf-in" rows="3"':'<input class="lf-in" type="'+t+'"'+(q.type==='email'?' autocomplete="email"':q.type==='contact'?' autocomplete="email"':' autocomplete="name"'))+' placeholder="'+esc(q.ph||'')+'" maxlength="'+(q.type==='long'?600:120)+'"'+(q.type==='long'?'>'+esc(ans[q.id]||'')+'</textarea>':' value="'+esc(ans[q.id]||'')+'">')}
  h+='<p class="lf-err" role="alert"></p><div class="lf-nav">'+(step?'<button type="button" class="lf-back">Back</button>':'<span></span>')+(q.type==='choice'?'<span></span>':'<button type="button" class="lf-next">'+(step===Q.length-1?(cfg.sendLabel||'Send'):'Next')+'</button>')+'</div>'+(q.optional?'<button type="button" class="lf-skip">Skip</button>':'')+'</div>';
  body.innerHTML=h;var inp=body.querySelector('.lf-in');
  body.querySelectorAll('.lf-o').forEach(function(b){b.onclick=function(){ans[q.id]=b.dataset.v;b.classList.add('on');save();setTimeout(next,220)}});
  if(inp){inp.addEventListener('input',function(){ans[q.id]=inp.value.trim();clearTimeout(saveT);saveT=setTimeout(function(){save();savedTxt()},600)});inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.type!=='long'){e.preventDefault();next()}});if(cfg.focus!==false&&step)setTimeout(function(){inp.focus({preventScroll:true})},60)}
  var nb=body.querySelector('.lf-next');if(nb)nb.onclick=function(){next()};var bb=body.querySelector('.lf-back');if(bb)bb.onclick=function(){step--;keep();render()};
  var sk=body.querySelector('.lf-skip');if(sk)sk.onclick=function(){ans[q.id]='';next(true)}}
 function err(m){var e=body.querySelector('.lf-err');if(e)e.textContent=m;var f=body.querySelector('input,textarea,.lf-opts');if(f){f.classList.remove('lf-shake');void f.offsetWidth;f.classList.add('lf-shake')}return false}
 function valid(q){var v=(ans[q.id]||'').trim();if(!v&&q.optional)return true;if(!v)return err(q.type==='choice'?'Pick one to keep going.':'Please fill this in.');
  if(q.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return err('That email doesn\'t look right.');
  if(q.type==='contact'&&!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||/^@?[A-Za-z0-9._]{2,30}$/.test(v)||/^[+\d][\d\s().-]{6,}$/.test(v)))return err('Add an email, phone number or @instagram.');return true}
 function next(skip){var q=Q[step];if(!skip&&!valid(q))return;save();if(step<Q.length-1){step++;keep();render();return}send()}
 function send(){var b=body.querySelector('.lf-next');if(b){b.disabled=true;b.textContent='Sending...'}
  var go=save(true).then(function(){if(cfg.email)fetch(SB+'/functions/v1/lead-mail',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({id:id})}).catch(function(){})});
  go.then(function(){el.querySelector('.lf-bar i').style.width='100%';el.querySelector('.lf-n').textContent='Sent';el.querySelector('.lf-saved').textContent='';
   body.innerHTML='<div class="lf-done"><svg class="lf-tick" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="4"/><path d="M20 33l8 8 16-17" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>'+esc(cfg.doneTitle||'Sent!')+'</b><p>'+esc(cfg.doneText||'Thanks! You\'ll hear back soon.')+'</p><button type="button" class="lf-again">Send another</button></div>';
   body.querySelector('.lf-again').onclick=function(){ans={};step=0;id=uid();keep();render()};id=uid();ans={};step=0;keep();if(cfg.onSent)cfg.onSent()})
  .catch(function(){if(b){b.disabled=false;b.textContent=cfg.sendLabel||'Send'}err(cfg.failText||'That didn\'t send. Your answers are saved, so try again in a moment.')})}
 render();return {prefill:function(o){for(var k in o)ans[k]=o[k];var i=0;while(i<Q.length-1&&ans[Q[i].id]!=null&&ans[Q[i].id]!=='')i++;step=i;save();render()},reset:function(){ans={};step=0;render()},pick:function(v){ans[Q[0].id]=v;save();step=Math.max(step,1);keep();render()}};
};
/* owner view: list partial and finished leads (needs a signed-in admin Supabase client) */
window.LeadList=async function(el,sb,site,labels){if(!el||!sb)return;el.innerHTML='<p class="lf-muted">Loading messages...</p>';
 var r=await sb.rpc('list_leads',{p_site:site});if(r.error){el.innerHTML='';return}var rows=r.data||[];
 if(!rows.length){el.innerHTML='<p class="lf-muted">No messages yet.</p>';return}
 el.innerHTML=rows.map(function(x){var a=x.answers||{},d=new Date(x.updated_at);return '<div class="lf-lead'+(x.done?'':' part')+'"><div class="lf-lh"><b>'+(x.done?'Sent':'Left halfway')+'</b><small>'+d.toLocaleDateString('en-CA',{month:'short',day:'numeric'})+' '+d.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'})+'</small></div>'+Object.keys(a).filter(function(k){return a[k]}).map(function(k){return '<div class="lf-lr"><span>'+esc((labels&&labels[k])||k)+'</span><p>'+esc(a[k])+'</p></div>'}).join('')+'</div>'}).join('')};
})();
