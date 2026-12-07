"""Builds src/site.html for Foking Good Treats from the Foking Good Nails source.
Keeps FGN's look (CSS, header, tabs, loader, accounts, admin, editor, join popup) and swaps in
the treats home (rotating treat bar), menu, box/order flow and contact."""
import re, sys, os
FGN = sys.argv[1]
OUT = sys.argv[2]
s = open(FGN).read()
L = s.split('\n')

def cut(a, b):
    """lines between marker a (inclusive) and marker b (exclusive)"""
    global s
    i = s.index(a); j = s.index(b, i)
    return i, j

def replace_between(a, b, new):
    global s
    i, j = cut(a, b)
    s = s[:i] + new + s[j:]

B = 'https://exeupgnbqonkvcvseqmg.supabase.co/storage/v1/object/public/fgt/ig/'
LOGO = B + 'logo.jpg'

# ---------- head + global text ----------
s = s.replace('<title>Foking Good Nails</title>', '<title>Foking Good Treats</title>')
s = s.replace('LOGO_DATA', LOGO)
s = s.replace('aria-label="Loading Foking Good Nails"', 'aria-label="Loading Foking Good Treats"')
s = s.replace('<span>Foking Good Nails</span>', '<span>Foking Good Treats</span>')

# ---------- loader: an oven that bakes ----------
i = s.index('<svg class="bottle"'); j = s.index('</svg>', i) + 6
s = s[:i] + open(os.path.join(os.path.dirname(__file__), 'loader.svg')).read() + s[j:]
s = s.replace('<h1>foking good nails</h1>', '<h1>foking good treats</h1>', 1)
s = s.replace("<span id=\"lmsg\">mixing your colours</span>", "<span id=\"lmsg\">mixing the dough</span>")
s = s.replace("msgs=['mixing your colours','shaping the tips','adding the bows','almost dry']", "msgs=['mixing the dough','into the oven','baking the cookies','out of the oven']")
s = s.replace('MIN=reduce?200:2200', 'MIN=reduce?200:3400')
s = s.replace('/* ---------- loading screen: polish bottle fills up ---------- */', '/* ---------- loading screen: the oven bakes ---------- */')

# ---------- tabs ----------
i = s.index('<a href="#home" data-v="home">'); j = s.index('</nav>', i)
s = s[:i] + '''<a href="#home" data-v="home"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>Home</a>
      <a href="#menu" data-v="menu"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="10" r="1.2"/><circle cx="10" cy="15" r="1.2"/><circle cx="15" cy="15" r="1"/></svg>Menu</a>
      <a href="#order" data-v="order"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>Order<em class="cnt" id="boxCnt" hidden>0</em></a>
      <a href="#contact" data-v="contact"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>Contact</a>
    ''' + s[j:]

# ---------- home ----------
replace_between('  <!-- HOME -->', '  <!-- ACCOUNT -->', '''  <!-- HOME -->
  <section class="view" data-view="home">
    <div class="bunting" aria-hidden="true"></div>
    <div class="counter" id="counter">
      <div class="ct-stage" id="ctStage">
        <div class="ct-head"><div class="kick">homemade treats · Yonge &amp; Steeles</div><h1 id="hero"><span class="ln">foking</span> <span class="ln">good treats</span></h1><p>Spin the treat stand. Tap a treat or drag it into the bag.</p></div>
        <svg class="belt" id="belt" aria-hidden="true"></svg><button class="stand-b l" id="standL" type="button" aria-label="Turn the stand left"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="stand-b r" id="standR" type="button" aria-label="Turn the stand right"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="ct-hint" id="ctHint" aria-hidden="true"><svg viewBox="0 0 60 40"><path d="M4 6c20 0 36 8 46 26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M42 30l8 4 2-9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><span>drop it in the bag</span></div>
        <div class="wheel" id="wheel" role="list" aria-label="Treats on the wheel"></div>
        <div class="bag" id="bag" aria-hidden="true">
          <svg viewBox="0 0 200 210">
            <path class="bag-back" d="M28 52h144l-8 150H36z" fill="#B98250"/>
            <path d="M40 54c10-30 34-44 60-44s50 14 60 44" fill="none" stroke="#8C5A30" stroke-width="7" stroke-linecap="round"/>
            <path class="bag-front" d="M22 70h156l-10 136H32z" fill="#D2A06A"/>
            <path d="M22 70h156l-3 22H25z" fill="#C08C57"/>
            <path d="M30 70l8-18M170 70l-8-18" stroke="#A9733F" stroke-width="3"/>
            <circle cx="100" cy="140" r="34" fill="#FFFDF9" stroke="#9E4A63" stroke-width="2"/>
            <circle cx="100" cy="140" r="28" fill="none" stroke="#F7CFD8" stroke-width="2" stroke-dasharray="3 4"/>
            <text x="100" y="135" text-anchor="middle" font-family="Patrick Hand SC,cursive" font-size="13" fill="#D9708F">foking good</text>
            <text x="100" y="151" text-anchor="middle" font-family="Patrick Hand SC,cursive" font-size="13" fill="#D9708F">treats</text>
            <g fill="#6B3F26"><circle cx="90" cy="160" r="4"/><circle cx="100" cy="163" r="4"/><circle cx="110" cy="160" r="4"/></g>
          </svg>
          <span class="bag-n" id="bagN" hidden>0</span>
        </div>
        <p class="ct-tip">Spin the stand · tap or drag a treat into the bag · pick sizes in your box</p>
      </div>
      <aside class="side" id="side" aria-label="Your box">
        <button class="side-bar" id="sideBar" type="button" aria-expanded="false"><span><b id="sbCnt">0 items</b> in your box</span><strong id="sbTot">$0</strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>
        <div class="side-in">
          <div class="side-h"><h3>your box</h3><small id="sideCnt">empty</small></div>
          <div class="side-list" id="sideList"></div>
          <div class="side-tot"><span>Total</span><b id="sideTot">$0</b></div>
          <p class="hint" id="bigNote" hidden>More than 2 dozen? Please order by Wednesday so there is time to bake.</p>
          <button class="btn btn-fill side-go" id="packBtn" type="button" disabled>Pack my order</button>
          <div class="checkout" id="checkout" hidden>
            <h4>pickup &amp; details</h4>
            <div class="field"><b>Pickup day</b><small>at Yonge &amp; Steeles</small><div class="row" id="pDays" role="group" aria-label="Pickup day"></div></div>
            <label class="field"><b>Your name</b><input class="inp" id="fName" autocomplete="name" maxlength="80"></label>
            <label class="field"><b>Email</b><input class="inp" id="fEmail" type="email" autocomplete="email" maxlength="120"></label>
            <label class="field"><b>Instagram</b><small>optional</small><input class="inp" id="fIg" placeholder="@yourname" maxlength="60"></label>
            <label class="field"><b>Anything else?</b><small>allergies, a note for the box</small><textarea class="inp" id="fNotes" maxlength="300"></textarea></label>
            <label class="agree"><input type="checkbox" id="fAgree"><span>I agree to the <a href="#contact">order policies</a> and to my details being used to fill my order.</span></label>
            <p class="err" id="err4"></p>
            <button class="btn btn-fill side-go" id="sendBtn" type="button">Place my order</button>
            <button class="copy" id="editBox" type="button">Change my box</button>
            <div class="note"><b>e-Transfer only</b>You'll get an email confirming your order and how to pay.</div>
          </div>
          <div class="done" id="doneBox" hidden>
            <h3>order sent!</h3>
            <p class="lead" id="doneMsg"></p>
            <button class="btn btn-line" id="again" type="button">Start another order</button>
          </div>
        </div>
      </aside>
    </div>
    <div class="pack" id="pack" hidden>
      <div class="pk-card" role="dialog" aria-modal="true" aria-label="Packing your order">
        <div class="pk-bunting" aria-hidden="true"></div>
        <div class="pk-scene" id="pkScene" aria-hidden="true">
          <div class="pk-shadow"></div>
          <div class="pk-box" id="pbox">
            <div class="pk-in"></div>
            <div class="pk-tis l"></div><div class="pk-tis r"></div>
            <div class="pk-items" id="pbItems"></div>
            <div class="pk-front"><span class="pk-print">foking good treats</span></div>
            <div class="pk-lid"><span class="pk-print">baked with love</span></div>
            <div class="pk-rib v"></div><div class="pk-rib h"></div>
            <svg class="pk-bow" viewBox="0 0 120 60"><path d="M60 30C40 4 8 6 10 26s34 18 50 4z" fill="#D9708F"/><path d="M60 30C80 4 112 6 110 26S76 44 60 30z" fill="#D9708F"/><path d="M56 32l-14 26 10-2 6 4zM64 32l14 26-10-2-6 4z" fill="#B85A77"/><circle cx="60" cy="30" r="9" fill="#9E4A63"/></svg>
            <img class="pk-seal" alt="" src="https://exeupgnbqonkvcvseqmg.supabase.co/storage/v1/object/public/fgt/ig/logo.jpg">
          </div>
          <div class="pk-spark" id="pkSpark"></div>
        </div>
        <p class="pk-msg" id="packMsg" aria-live="polite">lining the box with tissue</p>
        <ol class="pk-steps" id="pkSteps"><li>line</li><li>pack</li><li>close</li><li>bow</li></ol>
        <p class="pk-count" id="pkCount"></p>
        <button class="copy pk-skip" id="pkSkip" type="button">Skip</button>
      </div>
    </div>
    <div class="quick home-quick" data-stagger>
      <a href="#menu"><b>from $7</b><span>half a dozen</span></a>
      <a href="#menu"><b>Mon to Fri</b><span>order 9am to 5pm</span></a>
      <a href="#contact"><b>Sat to Mon</b><span>pickup at Yonge &amp; Steeles</span></a>
    </div>
    <div class="how" data-stagger>
      <div><span>1</span><b>Fill your box</b><p>Pick your treats and how many.</p></div>
      <div><span>2</span><b>Choose a pickup day</b><p>Order Mon to Fri, 9am to 5pm. Pickup is Sat to Mon.</p></div>
      <div><span>3</span><b>Pay by e-Transfer</b><p>You get an email confirming your order.</p></div>
      <div><span>4</span><b>Pick it up</b><p>At Yonge &amp; Steeles on the day you chose.</p></div>
    </div>
    <div class="marq" aria-label="Recent bakes"><div class="tr" id="marq"></div></div>
  </section>

  <!-- MENU -->
  <section class="view" data-view="menu" hidden>
    <div class="bunting" aria-hidden="true"></div>
    <div class="vhead"><h2>the menu</h2><p>Prices from the menu posts. Pick a size and add it to your box, or use the treat stand on the home page.</p></div>
    <div class="filters" id="filters" role="group" aria-label="Filter the menu"></div>
    <div class="mgrid" id="mgrid" data-stagger></div>
    <div class="vhead" style="margin-top:44px"><h2>fresh from the oven</h2><p>Recent bakes from the Instagram page. Tap one to see it bigger.</p></div>
    <div class="grid" id="grid" data-stagger></div>
  </section>

''' + open(os.path.join(os.path.dirname(__file__), 'order.html')).read() + '''
''')

# ---------- account text ----------
rep = {
 '<h2>my nail card</h2><p>Make an account to keep track of your nail card stamps and your orders.</p>': '<h2>my treat card</h2><p>Make an account to collect stamps on your treat card and see your orders.</p>',
 "<p>Show this page to Millie at pickup and she'll stamp your card.</p>": '<p>Show this page at pickup to get your card stamped.</p>',
 '<b>the nail card</b>': '<b>the treat card</b>',
 '<small>Buy 5 sets and save 10%. Your 10th set is free.</small>': '<small>One stamp per order. Stamp 5: 10% off. Stamp 10: a free half dozen.</small>',
 '<h3>stamp nail cards</h3>': '<h3>stamp treat cards</h3>',
 '<h3 id="jpH">join the nail club</h3>': '<h3 id="jpH">join the treat club</h3>',
 '<p>Make a free account to collect stamps on your nail card and keep track of your orders.</p>': '<p>Make a free account to collect stamps on your treat card and keep track of your orders.</p>',
 '<ul><li>5 sets: <b>10% off</b></li><li>10th set: <b>free</b></li></ul>': '<ul><li>5th order: <b>10% off</b></li><li>10th order: <b>free half dozen</b></li></ul>',
 '<label>My story (tab 1)': '<label hidden>My story (tab 1)', '<label>My mission (tab 2)': '<label hidden>My mission (tab 2)', '<label>Est. 2025 (tab 3)': '<label hidden>Est. 2025 (tab 3)',
}
for a, b in rep.items():
    assert a in s, a
    s = s.replace(a, b)

# ---------- contact ----------
replace_between('  <!-- CONTACT -->', '<div class="vcount"', '''  <!-- CONTACT -->
  <section class="view" data-view="contact" hidden>
    <div class="contact">
      <div class="ig">
        <h2>contact</h2>
        <div class="handle">@fokinggoodtreats</div>
        <p>Questions, big orders or allergies: send a DM anytime. Proudly supporting <a href="https://www.instagram.com/foking.good.nails/" target="_blank" rel="noopener" style="color:var(--rasp)">@foking.good.nails</a> too.</p>
        <div class="row"><a class="btn btn-fill" href="https://ig.me/m/fokinggoodtreats" target="_blank" rel="noopener">Message us</a><a class="btn btn-line" href="https://www.instagram.com/fokinggoodtreats/" target="_blank" rel="noopener">View Instagram</a></div>
        <button class="copy" id="copyIg" type="button">copy @fokinggoodtreats</button>
        <div id="lfBox"></div>
        <a class="iggrid" href="https://www.instagram.com/fokinggoodtreats/" target="_blank" rel="noopener" aria-label="Open @fokinggoodtreats on Instagram" id="iggrid"></a>
      </div>
      <div class="icw"><h3 class="ic-h">how ordering works</h3><div class="ic" id="inkComic">
        <div class="ic-p"><span class="ic-n">1</span><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="55" y="8" width="50" height="104" rx="9"/><path d="M72 16h16"/><circle class="ac" cx="80" cy="46" r="15"/><circle class="ac" cx="75" cy="42" r="1.6"/><circle class="ac" cx="85" cy="44" r="1.6"/><circle class="ac" cx="79" cy="52" r="1.6"/><polyline points="64,80 70,86 80,74"/><path d="M86 80h12M64 98h32"/><path d="M28 36l10 6M24 56h12M30 76l10-6M132 36l-10 6M136 56h-12M130 76l-10-6"/></svg><b>You order</b><small>Monday to Friday, 9am to 5pm.</small></div>
        <div class="ic-p"><span class="ic-n">2</span><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="24" y="34" width="112" height="78" rx="7"/><rect x="38" y="58" width="84" height="44" rx="5"/><circle cx="46" cy="45" r="4"/><circle cx="62" cy="45" r="4"/><path d="M96 45h26"/><path d="M46 90h68"/><circle class="ac" cx="60" cy="83" r="6"/><circle class="ac" cx="80" cy="83" r="6"/><circle class="ac" cx="100" cy="83" r="6"/><path d="M62 26c-6-6 6-10 0-18M80 26c-6-6 6-10 0-18M98 26c-6-6 6-10 0-18"/></svg><b>We bake it</b><small>Made for the pickup day you pick.</small></div>
        <div class="ic-p"><span class="ic-n">3</span><svg viewBox="0 0 160 120" aria-hidden="true"><path d="M52 52h52l7 58H45z"/><path d="M66 52c0-16 24-16 24 0"/><circle class="ac" cx="78" cy="82" r="11"/><circle class="ac" cx="74" cy="79" r="1.6"/><circle class="ac" cx="82" cy="85" r="1.6"/><path d="M152 66c-14 0-26 4-36 12l-6 4M152 84c-12 0-20 0-30 4"/><path d="M20 40l6 6M14 60h10M20 80l6-6"/></svg><b>You pick it up</b><small>Saturday to Monday at Yonge &amp; Steeles. Pay by e-Transfer.</small></div>
      </div></div>
      <div class="rules" data-stagger>
        <div class="rule"><b>order Mon to Fri</b><p>Orders are open Monday to Friday, 9am to 5pm.</p></div>
        <div class="rule"><b>pickup Sat to Mon</b><p>Pick up at Yonge &amp; Steeles on the day you chose.</p></div>
        <div class="rule"><b>e-Transfer only</b><p>You'll get an email confirming your order and how to pay.</p></div>
        <div class="rule"><b>big orders</b><p>More than 2 dozen? Order by Wednesday, the earlier the better.</p></div>
      </div>
      <div class="policies" id="policies">
        <h3>policies</h3>
        <p class="biz"><b>Foking Good Treats</b> · homemade treats · pickup at Yonge &amp; Steeles · contact <a href="https://www.instagram.com/fokinggoodtreats/" target="_blank" rel="noopener">@fokinggoodtreats</a> on Instagram</p>
        <details><summary>Privacy</summary><p>When you order or make an account we collect your name, email and Instagram handle (if you add it). We only use them to confirm and fill your order and to keep your treat card. We never sell or share them. Ask us anytime to see or delete your information.</p></details>
        <details><summary>Cookies</summary><p>This site doesn't use advertising or tracking cookies. Your browser saves your box and a few settings on your own device so they're still there when you come back. Page views are counted without cookies.</p></details>
        <details><summary>Orders and refunds</summary><p>Every order is baked for you, so orders can't be cancelled or refunded once they're confirmed. If something is wrong with your treats, message us within 24 hours of pickup and we'll make it right.</p></details>
        <details><summary>Allergies</summary><p>Treats are made in a home kitchen. Please ask about ingredients and allergens before you order, and tell us about any allergies in your order notes.</p></details>
        <details><summary>Terms</summary><p>Prices are in Canadian dollars and are confirmed with your order. Payment is by e-Transfer only. Pickup is on the day you choose; treats not picked up can't be refunded. Photos on this site are of our own bakes.</p></details>
      </div>
    </div>
  </section>
''')

# ---------- lightbox ----------
i = s.index('<div class="lb" id="lb"'); j = s.index('<div class="wipe"', i)
s = s[:i] + '''<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo">
  <div class="lb-card"><img id="lbImg" alt=""><div class="lb-info"><button class="lb-x" id="lbX" aria-label="Close" type="button">&times;</button><h3 id="lbT"></h3><p id="lbP"></p><button class="btn btn-fill" id="lbUse" type="button" hidden>See it on the menu</button><div class="lb-nav"><button class="btn btn-line btn-sm" id="lbPrev" type="button">Previous</button><button class="btn btn-line btn-sm" id="lbNext" type="button">Next</button></div></div></div>
</div>
''' + s[j:]

# ---------- scripts: drop three.js ----------
s = s.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n', '')
s = s.replace('<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>\n', '')

# ---------- core JS tweaks ----------
s = s.replace("const ORDER_EMAIL='foking.good.nails@gmail.com';", "const LIVE=false,ORDER_EMAIL='',ORDER_FORM='https://forms.gle/Ry5AdYrCktTqjCar6';")
s = s.replace("const VIEWS=['home','design','sets','prices','order','contact','account'];", "const VIEWS=['home','menu','order','contact','account'];")
s = s.replace("scrollTo(0,0);place3D();stagger(", "scrollTo(0,0);stagger(")
s = s.replace("function swap(v){$$('.view').forEach(s=>s.hidden=s.dataset.view!==v);scrollTo(0,0);stagger(", "function swap(v){const o=v==='order';if(o)v='home';$$('.view').forEach(s=>s.hidden=s.dataset.view!==v);scrollTo(0,0);if(o)setTimeout(()=>{const c=$('#counter');if(c)scrollTo({top:c.getBoundingClientRect().top+scrollY-(innerWidth<900?70:96),behavior:reduce?'auto':'smooth'})},120);stagger(")
assert "const o=v==='order'" in s

new_js = open(os.path.join(os.path.dirname(__file__), 'treats.js')).read()
replace_between('/* ---------- her sets ---------- */', '/* ---------- accounts + nail cards (Supabase) ---------- */', new_js + '\n')

# ---------- accounts: own tables ----------
acc = {
 "/* ---------- accounts + nail cards (Supabase) ---------- */": "/* ---------- accounts + treat cards (Supabase) ---------- */",
 "pending:'Waiting for Millie'": "pending:'Waiting for confirmation'",
 "sb.from('nail_cards').select('*').eq('user_id',me.id).maybeSingle()": "sb.rpc('fgt_ensure_card')",
 "sb.from('orders').select('code,created_at,estimate,set_type,status,final_price').eq('user_id',me.id)": "sb.from('treat_orders').select('code,created_at,estimate,items,status,final_price').eq('user_id',me.id)",
 "sb.rpc('is_admin')": "sb.rpc('fgt_is_admin')",
 "<span>${esc(o.set_type||'')}</span>": "<span>${esc(o.items||'')}</span>",
 "'Your next set is free!':n>=5?`You've unlocked 10% off. ${10-n} more for a free set.`": "'Your next half dozen is free!':n>=5?`You've unlocked 10% off. ${10-n} more for a free half dozen.`",
 "sb.from('nail_cards').select('user_id,stamps,completed'),sb.from('orders').select('user_id,code')": "sb.from('treat_cards').select('user_id,stamps,completed'),sb.from('treat_orders').select('user_id,code')",
 "allCust=(ps||[]).map(": "allCust=(ps||[]).filter(p=>cm[p.id]).map(",
 "sb.rpc('reset_card',": "sb.rpc('fgt_reset_card',", "sb.rpc('add_stamp',": "sb.rpc('fgt_add_stamp',",
 "/* ----- Millie: orders ----- */": "/* ----- owner: orders ----- */",
 "sb.from('orders').select('*')": "sb.from('treat_orders').select('*')",
 "<small>${esc(o.set_type||'')} · ${esc(o.shape||'')} · ${esc(o.length||'')}${o.extras&&o.extras!=='None'?' · '+esc(o.extras):''}": "<small>${esc(o.items||'')} · pickup ${esc(o.pickup||'')}${o.extras?' · '+esc(o.extras):''}",
 "sb.rpc('stamp_order',": "sb.rpc('fgt_stamp_order',", "sb.rpc('admin_update_order',": "sb.rpc('fgt_admin_update_order',",
 "/* ----- Millie: site editor ----- */": "/* ----- owner: site editor ----- */",
 "sb.from('site_settings')": "sb.from('treat_settings')",
 "const KEY='fgnJoinSeen'": "const KEY='fgtJoinSeen'",
 "sessionStorage.setItem('fgnCust'": "sessionStorage.setItem('fgtCust'", "sessionStorage.getItem('fgnCust')": "sessionStorage.getItem('fgtCust')",
 "if(p){if(!$('#fName').value)": "if(p&&$('#fName')){if(!$('#fName').value)",
}
for a, b in acc.items():
    assert a in s, a
    s = s.replace(a, b)
s = s.replace("sb.from('treat_settings')", "sb.from('treat_settings')")
assert s.count("sb.from('site_settings')") == 0
i = s.index(" window.fgnSaveOrder=async row=>"); j = s.index('\n', i)
s = s[:i] + " window.fgtSaveOrder=async row=>{if(!sb)return;try{await sb.rpc('fgt_submit_order',row)}catch(e){}};" + s[j:]
i = s.index("go(1);if(location.hash==='#sent')"); j = s.index('\n', i)
s = s[:i] + "go(1);show(location.hash.slice(1)||'home');setTimeout(moveInd,300);" + s[j:]

s = s.replace("location.origin+'/#account'", "location.origin+location.pathname+'#account'")
s = s.replace("const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');clearTimeout(wipeT);wipeT=setTimeout(()=>swap(view),480)", "cookieRain();clearTimeout(wipeT);wipeT=setTimeout(()=>swap(view),430)")
assert 'cookieRain();' in s
# ---------- view counter ----------
s = s.replace('var S="fgn",', 'var S="fgt",')

# ---------- extra CSS ----------
css = open(os.path.join(os.path.dirname(__file__), 'treats.css')).read()
k = s.index('</style>'); s = s[:k] + css + s[k:]


# ---------- her colours (from the logo and menu posts), not the nail pinks ----------
COL = {'#CC4D82':'#D9708F','#A6336A':'#9E4A63','#C2577F':'#B85A77','#F3B6C8':'#F7CFD8','#F7C6D3':'#F7CFD8','#E84A8A':'#D9708F','#FBEEF2':'#FBF4EA','#F6DDE5':'#F2E4CF','#3A1F28':'#3E2419','#86606C':'#8A6A58','#FCE9EF':'#FDF1E6','#EFC3D0':'#EED3BD','#FBE3EA':'#F8E7DA','#C9A24A':'#C98A4B','#FFF6F9':'#FFFBF5','#FFFFFF':'#FFFDF9'}
for a, b in COL.items():
    s = re.sub(re.escape(a), b, s, flags=re.I)
s = s.replace('rgba(166,51,106', 'rgba(158,74,99').replace('rgba(58,31,40', 'rgba(62,36,25')
s = s.replace('family=Caveat+Brush&family=Courier+Prime:wght@400;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700', 'family=Patrick+Hand&family=Patrick+Hand+SC&family=Nunito:wght@400;600;700;800')
s = s.replace('--brush:"Caveat Brush","Marker Felt","Comic Sans MS",cursive;', '--brush:"Patrick Hand SC","Patrick Hand","Comic Sans MS",cursive;')
s = s.replace('--type:"Courier Prime","Courier New",ui-monospace,monospace;', '--type:"Patrick Hand","Comic Sans MS",cursive;')
s = s.replace('--body:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;', '--body:"Nunito",system-ui,-apple-system,"Segoe UI",sans-serif;')

left = [w for w in ['PH_', 'place3D', 'nail_cards', "from('orders')", 'FGN_T'] if w in s]
print('leftovers:', left)
open(OUT, 'w').write(s)
print(len(s) // 1024, 'KB')

# ---------- LeadFlow: one question at a time, every answer saved ----------
LF_CSS=open('/home/claude/site-template/leadflow/leadflow.css').read()
LF_JS=open('/home/claude/site-template/leadflow/leadflow.js').read()
s=open(OUT).read()
i=s.index('id="adminBox"');j=s.index('>',i)+1
s=s[:j]+'<h3 class="lf-ah">messages</h3><div class="lf-admin"><button type="button" class="lf-next" id="lfLoad" style="margin:10px 0">See messages</button><div id="lfLeads"></div></div>'+s[j:]
k=s.index('</style>');s=s[:k]+LF_CSS+'#lfBox{--lf-accent:var(--rasp);--lf-ink:var(--ink);--lf-muted:var(--muted);--lf-card:var(--white);--lf-line:var(--line)}#lfBox .lf-q{font-family:var(--brush);font-weight:400;font-size:26px;color:var(--rasp)}.lf-ah{font-family:var(--brush);color:var(--rasp);font-weight:400;font-size:26px;margin:14px 0 0}\n'+s[k:]
init="""LeadFlow(document.getElementById('lfBox'),{site:'fgt',email:'',subject:'New message',sendLabel:'Send',doneText:"Thanks! We'll get back to you soon.",questions:[
 {id:'need',label:'About',q:'What can we help with?',type:'choice',options:[['Order question','A question about my order'],['Big or custom order','Big or custom order','Parties, events, gifts'],['Allergies','Allergies and ingredients'],['Something else','Something else']]},
 {id:'reply',label:'Reply to',q:'Where should we reply?',type:'contact',ph:'Email, phone or @instagram'},
 {id:'details',label:'Details',q:'Anything else we should know?',type:'long',optional:true,ph:'Dates, how many, flavours...'}]});
(function(){var b=document.getElementById('lfLoad');if(!b)return;b.onclick=function(){if(!window.supabase)return;var c=window.__lfsb||(window.__lfsb=supabase.createClient('https://exeupgnbqonkvcvseqmg.supabase.co','sb_publishable_rluAQ_DgrbSN16phZasCuQ_gTMgxbmR'));LeadList(document.getElementById('lfLeads'),c,'fgt',{need:'About',reply:'Reply to',details:'Details'})}})();"""
k=s.rindex('</body>') if '</body>' in s else len(s)
s=s[:k]+'<script>'+LF_JS+'</script>\n<script>'+init+'</script>\n'+s[k:]
open(OUT,'w').write(s)

# ---------- reelfx: curved gallery + scroll-drawn comic ----------
FX_CSS=open('/home/claude/site-template/reelfx/reelfx.css').read()
FX_JS=open('/home/claude/site-template/reelfx/reelfx.js').read()
s=open(OUT).read()
k=s.index('</style>');s=s[:k]+FX_CSS+':root{--fx-ink:var(--ink);--fx-accent:var(--rasp);--fx-muted:var(--muted)}.ic-h{font-family:var(--brush);font-weight:400;color:var(--rasp);font-size:30px;margin:22px 0 0}.ic-p{background:var(--white)}.ic-p b{font-family:var(--brush);font-weight:400;font-size:24px}\n'+s[k:]
k=s.rindex('</body>') if '</body>' in s else len(s)
s=s[:k]+'<script>/* reelfx */'+FX_JS+'</script>\n<script>CurveWall(document.getElementById("iggrid"),{max:190});InkComic(document.getElementById("inkComic"));JellyScroll("#grid > *, #mgrid > *, .ic-p");LeanText(document.body,{skip:".loader,#ctStage,#counter svg,.pk-card,#belt,#wheel"});</script>\n'+s[k:]
open(OUT,'w').write(s)
