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
s = s[:i] + '''<svg class="bottle oven" viewBox="0 0 120 112" aria-hidden="true">
      <defs><clipPath id="glass"><rect x="22" y="36" width="76" height="50" rx="8"/></clipPath></defs>
      <g class="steam" fill="none" stroke="#CC4D82" stroke-width="2.5" stroke-linecap="round"><path d="M44 8q-5 5 0 10t0 10"/><path d="M60 4q-5 5 0 10t0 10"/><path d="M76 8q-5 5 0 10t0 10"/></g>
      <rect x="8" y="22" width="104" height="84" rx="14" fill="#FFFFFF" stroke="#CC4D82" stroke-width="2.5"/>
      <circle cx="24" cy="30" r="3.5" fill="#3A1F28"/><circle cx="36" cy="30" r="3.5" fill="#3A1F28"/><rect x="62" y="27.5" width="38" height="5" rx="2.5" fill="#F3B6C8"/>
      <rect x="22" y="36" width="76" height="50" rx="8" fill="#3A1F28"/>
      <g clip-path="url(#glass)"><rect id="fill" x="0" y="118" width="120" height="80" fill="#F2A65A" opacity=".55"/><rect id="fill2" x="0" y="122" width="120" height="80" fill="#CC4D82" opacity=".3"/>
        <g class="ck"><circle cx="45" cy="70" r="11"/><circle cx="75" cy="70" r="11"/></g>
        <g fill="#3A1F28"><circle cx="41" cy="67" r="1.8"/><circle cx="48" cy="73" r="1.8"/><circle cx="47" cy="65" r="1.4"/><circle cx="71" cy="66" r="1.8"/><circle cx="78" cy="72" r="1.8"/><circle cx="76" cy="65" r="1.4"/></g>
        <rect x="24" y="80" width="72" height="3" fill="#C9A24A"/></g>
      <rect x="30" y="93" width="60" height="5" rx="2.5" fill="#3A1F28"/>
    </svg>''' + s[j:]
s = s.replace('<h1>foking good nails</h1>', '<h1>foking good treats</h1>', 1)
s = s.replace("<span id=\"lmsg\">mixing your colours</span>", "<span id=\"lmsg\">preheating the oven</span>")
s = s.replace("msgs=['mixing your colours','shaping the tips','adding the bows','almost dry']", "msgs=['preheating the oven','mixing the dough','baking the cookies','cooling on the rack']")
s = s.replace('/* ---------- loading screen: polish bottle fills up ---------- */', '/* ---------- loading screen: the oven bakes ---------- */')

# ---------- tabs ----------
i = s.index('<a href="#home" data-v="home">'); j = s.index('</nav>', i)
s = s[:i] + '''<a href="#home" data-v="home"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>Home</a>
      <a href="#menu" data-v="menu"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="10" r="1.2"/><circle cx="10" cy="15" r="1.2"/><circle cx="15" cy="15" r="1"/></svg>Menu</a>
      <a href="#order" data-v="order"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>My box<em class="cnt" id="boxCnt" hidden>0</em></a>
      <a href="#contact" data-v="contact"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>Contact</a>
    ''' + s[j:]

# ---------- home ----------
replace_between('  <!-- HOME -->', '  <!-- ACCOUNT -->', '''  <!-- HOME -->
  <section class="view" data-view="home">
    <div class="preview-note" role="note"><b>Preview</b> A sample site made for @fokinggoodtreats by Stars &amp; Sites. Prices and photos are from the Instagram page.</div>
    <div class="home" id="homeTrail">
      <div>
        <div class="kick">homemade treats · Yonge &amp; Steeles</div>
        <h1 id="hero"><span class="ln">foking</span><span class="ln">good treats</span></h1>
        <p class="lead">Cookies, muffins and seasonal bakes, made at home in small batches. Order Monday to Friday, pick up Saturday to Monday.</p>
        <div class="ctas"><a class="btn btn-fill" href="#menu">See the menu</a><a class="btn btn-line" href="#order">My box</a></div>
        <div class="quick" data-stagger>
          <a href="#menu"><b>from $7</b><span>half a dozen</span></a>
          <a href="#menu"><b>5 cookies</b><span>plus seasonal flavours</span></a>
          <a href="#contact"><b>Sat to Mon</b><span>pickup</span></a>
        </div>
      </div>
      <div class="tbar" id="tbar" aria-roledescription="carousel" aria-label="Treats on the counter">
        <div class="tb-head"><b>on the counter</b><span>swipe, tap a treat to add it</span></div>
        <div class="tb-track" id="tbTrack"></div>
        <div class="tb-nav"><button class="tb-b" id="tbPrev" type="button" aria-label="Previous treat"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="tb-dots" id="tbDots"></div><button class="tb-b" id="tbNext" type="button" aria-label="Next treat"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
      </div>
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
    <div class="vhead"><h2>the menu</h2><p>Prices from the menu posts. Pick a size and add it to your box.</p></div>
    <div class="filters" id="filters" role="group" aria-label="Filter the menu"></div>
    <div class="mgrid" id="mgrid" data-stagger></div>
    <div class="vhead" style="margin-top:44px"><h2>fresh from the oven</h2><p>Recent bakes from the Instagram page. Tap one to see it bigger.</p></div>
    <div class="grid" id="grid" data-stagger></div>
  </section>

  <!-- ORDER -->
  <section class="view" data-view="order" hidden>
    <div class="order">
      <div class="olside">
        <h2>my box</h2>
        <p>Fill your box, pick a pickup day, and send it. You pay by e-Transfer after your order is confirmed.</p>
        <ol class="steps" id="stepnav"><li><span>1</span>Box</li><li><span>2</span>Pickup</li><li><span>3</span>Details</li><li><span>4</span>Send</li></ol>
      </div>
      <div class="opanel">
        <div data-step="1">
          <h3>your box</h3>
          <div id="boxList"></div>
          <div class="btotal" id="boxTotal"></div>
          <p class="err" id="err1"></p>
          <div class="navb"><a class="btn btn-line" href="#menu">Add more</a><button class="btn btn-fill" data-next="2" type="button">Next</button></div>
        </div>
        <div data-step="2" hidden>
          <h3>pickup day</h3>
          <p class="lead">Pickup is at Yonge &amp; Steeles. The exact spot and time come with your confirmation email.</p>
          <div class="row" id="pDays" role="group" aria-label="Pickup day"></div>
          <p class="hint" id="bigNote" hidden>More than 2 dozen? Please order by Wednesday so there is time to bake.</p>
          <p class="err" id="err2"></p>
          <div class="navb"><button class="btn btn-line" data-back="1" type="button">Back</button><button class="btn btn-fill" data-next="3" type="button">Next</button></div>
        </div>
        <div data-step="3" hidden>
          <h3>your details</h3>
          <div class="g2">
            <label class="field"><b>Your name</b><input class="inp" id="fName" autocomplete="name" maxlength="80"></label>
            <label class="field"><b>Instagram</b><small>optional</small><input class="inp" id="fIg" placeholder="@yourname" maxlength="60"></label>
            <label class="field"><b>Email</b><input class="inp" id="fEmail" type="email" autocomplete="email" maxlength="120"></label>
          </div>
          <label class="field"><b>Anything else?</b><small>allergies, a message for the box, a special occasion</small><textarea class="inp" id="fNotes" maxlength="300"></textarea></label>
          <p class="err" id="err3"></p>
          <div class="navb"><button class="btn btn-line" data-back="2" type="button">Back</button><button class="btn btn-fill" data-next="4" type="button">Review</button></div>
        </div>
        <div data-step="4" hidden>
          <h3>review &amp; send</h3>
          <div class="review">
            <div class="rcard" id="rcard"></div>
            <div class="send">
              <button class="btn btn-fill" id="sendBtn" type="button">Send my order</button>
              <div class="note"><b>e-Transfer only</b>You'll get an email confirming your order and how to pay.</div>
              <p class="err" id="err4"></p>
            </div>
          </div>
          <div class="navb"><button class="btn btn-line" data-back="3" type="button">Back</button><span></span></div>
        </div>
        <div class="done" id="doneBox" hidden>
          <h3>order sent!</h3>
          <p class="lead" id="doneMsg"></p>
          <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-line" id="again" type="button">Start another order</button></div>
        </div>
      </div>
    </div>
  </section>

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
        <a class="iggrid" href="https://www.instagram.com/fokinggoodtreats/" target="_blank" rel="noopener" aria-label="Open @fokinggoodtreats on Instagram" id="iggrid"></a>
      </div>
      <div class="rules" data-stagger>
        <div class="rule"><b>order Mon to Fri</b><p>Orders are open Monday to Friday, 9am to 5pm.</p></div>
        <div class="rule"><b>pickup Sat to Mon</b><p>Pick up at Yonge &amp; Steeles on the day you chose.</p></div>
        <div class="rule"><b>e-Transfer only</b><p>You'll get an email confirming your order and how to pay.</p></div>
        <div class="rule"><b>big orders</b><p>More than 2 dozen? Order by Wednesday, the earlier the better.</p></div>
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
# ---------- view counter ----------
s = s.replace('var S="fgn",', 'var S="fgt",')

# ---------- extra CSS ----------
css = open(os.path.join(os.path.dirname(__file__), 'treats.css')).read()
k = s.index('</style>'); s = s[:k] + css + s[k:]

left = [w for w in ['PH_', 'place3D', 'nail_cards', "from('orders')", 'FGN_T'] if w in s]
print('leftovers:', left)
open(OUT, 'w').write(s)
print(len(s) // 1024, 'KB')
