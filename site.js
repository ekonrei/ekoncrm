/* EKON CRM: shared finishing touches (pointer light on cards). Loaded on every page. */
(function(){
  if(matchMedia('(pointer:coarse)').matches)return;
  var sel='.sb-f,.gs,.px-main,.px-card,.pz-card,.cb,.rep-row,.pw-c,.lcard,.pz-est';
  [].slice.call(document.querySelectorAll(sel)).forEach(function(el){
    if(el.classList.contains('spot'))return;
    el.classList.add('glow-c');
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');},{passive:true});
  });
})();

/* LLC check before booking a demo. Texting registration (A2P) needs an LLC and an EIN that are at least 2 weeks old.
   Shows once per visitor; the answer is remembered and also used on checkout. */
(function(){
  var KEY='ekon_llc';
  function get(){try{return localStorage.getItem(KEY)||'';}catch(e){return '';}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  var css='.llc-bg{position:fixed;inset:0;z-index:2000;background:rgba(5,10,20,.62);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .2s}'
  +'.llc-bg.on{opacity:1}.llc-m{width:100%;max-width:460px;background:#0F1B31;border:1px solid rgba(150,175,220,.22);border-radius:20px;padding:28px 24px 22px;color:#E9EFF8;font-family:Geist,Inter,system-ui,sans-serif;box-shadow:0 40px 100px -30px rgba(0,0,0,.7);transform:translateY(10px) scale(.98);transition:transform .25s cubic-bezier(.22,1,.36,1)}'
  +'.llc-bg.on .llc-m{transform:none}.llc-k{font-size:14px;font-weight:500;color:#9abff7}'
  +'.llc-m h3{font-size:26px;font-weight:500;letter-spacing:-.035em;margin:8px 0 6px;color:#fff}.llc-m p{font-size:14px;color:#A0AEC6;line-height:1.55;margin:0 0 16px}'
  +'.llc-o{display:flex;gap:12px;align-items:flex-start;border:1px solid rgba(150,175,220,.22);border-radius:14px;padding:14px;margin-bottom:10px;cursor:pointer;transition:border-color .2s,background .2s}'
  +'.llc-o:hover{border-color:rgba(150,175,220,.45)}.llc-o.sel{border-color:#4C8DFF;background:rgba(37,99,235,.14)}.llc-o input{margin-top:3px;accent-color:#4C8DFF;width:16px;height:16px;flex-shrink:0}'
  +'.llc-o b{display:block;font-size:15px;color:#fff}.llc-o span{display:block;font-size:13px;color:#A0AEC6;margin-top:2px;line-height:1.45}'
  +'.llc-a{display:flex;gap:10px;margin-top:16px}.llc-a button{flex:1;font:inherit;font-size:14.5px;font-weight:700;border-radius:11px;padding:13px;cursor:pointer;border:1px solid rgba(150,175,220,.22);background:transparent;color:#fff}'
  +'.llc-a .go{background:#2563EB;border-color:#2563EB}.llc-a .go:disabled{opacity:.45;cursor:not-allowed}';
  function ask(href,target){
    if(!document.getElementById('llcCss')){var s=document.createElement('style');s.id='llcCss';s.textContent=css;document.head.appendChild(s);}
    var bg=document.createElement('div');bg.className='llc-bg';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');
    bg.innerHTML='<div class="llc-m"><div class="llc-k">Before you book</div><h3>Do you have an LLC and an EIN?</h3>'
      +'<p>Carriers only approve business texting (A2P) for registered businesses, so you need an LLC and an EIN that are at least 2 weeks old. Pick one to continue.</p>'
      +'<label class="llc-o"><input type="radio" name="llcq" value="yes"><div><b>Yes, both are at least 2 weeks old</b><span>You’re set. There’s no setup fee.</span></div></label>'
      +'<label class="llc-o"><input type="radio" name="llcq" value="no"><div><b>Not yet</b><span>You’ll need an LLC and an EIN that are at least 2 weeks old before you sign up. Book your demo and we’ll point you in the right direction.</span></div></label>'
      +'<div class="llc-a"><button type="button" class="x">Cancel</button><button type="button" class="go" disabled>Continue to booking</button></div></div>';
    document.body.appendChild(bg);requestAnimationFrame(function(){bg.classList.add('on');});
    var go=bg.querySelector('.go'),val='';
    [].forEach.call(bg.querySelectorAll('input'),function(i){i.addEventListener('change',function(){val=i.value;go.disabled=false;
      [].forEach.call(bg.querySelectorAll('.llc-o'),function(o){o.classList.toggle('sel',o.contains(i));});});});
    function close(){bg.classList.remove('on');setTimeout(function(){bg.remove();},200);document.removeEventListener('keydown',esc);}
    function esc(e){if(e.key==='Escape')close();}
    document.addEventListener('keydown',esc);
    bg.querySelector('.x').addEventListener('click',close);
    bg.addEventListener('click',function(e){if(e.target===bg)close();});
    go.addEventListener('click',function(){set(val);close();if(target==='_blank')window.open(href,'_blank','noopener');else location.href=href;});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="calendly.com/ekonrei/ekoncrm"]');
    if(!a||get())return;
    e.preventDefault();ask(a.href,a.target);
  });
})();

/* Affiliate code and demo-link details, on every page.
   A visitor who arrives with ?ref= (or am_id, aff, via) is remembered on this device. The code then rides along to checkout
   links and, as a campaign tag, to demo links. Demo links also carry what the visitor already typed at checkout, so the
   booking form starts filled in. It happens at the moment of the click, so pages that redraw their links keep working. */
(function(){
  var ref='';
  try{var q=new URLSearchParams(location.search);var r=q.get('ref')||q.get('am_id')||q.get('aff')||q.get('via');if(r)localStorage.setItem('ekon_ref',r);ref=r||localStorage.getItem('ekon_ref')||'';}catch(e){}
  var K=['phone','company','markets','biz','deals','team','crm','entity','help','referred_by'];
  function tag(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;
    try{
      var h=a.getAttribute('href')||'';
      if(/^checkout\.html/.test(h)){
        if(!ref)return;
        var u=new URL(h,location.href);u.searchParams.set('ref',ref);a.setAttribute('href',u.pathname.split('/').pop()+u.search);
      }else if(/calendly\.com/.test(h)&&a.id!=='calBtn'){
        var c=new URL(a.href),d=null;
        if(ref){c.searchParams.set('utm_source','affiliate');c.searchParams.set('utm_campaign',ref);}
        try{d=JSON.parse(localStorage.getItem('ekon_lead')||'null');}catch(x){}
        if(d){if(d.name)c.searchParams.set('name',d.name);if(d.email)c.searchParams.set('email',d.email);K.forEach(function(k,i){if(d[k])c.searchParams.set('a'+(i+1),d[k]);});}
        a.setAttribute('href',c.toString());
      }
    }catch(x){}
  }
  document.addEventListener('pointerdown',tag,true);
  document.addEventListener('click',tag,true);
})();

/* V2 menu on the inner pages: Esc or a tapped link closes it. */
(function(){
  var n=document.querySelector('.vnav');if(!n)return;
  var s=n.querySelector('.sheet'),b=n.querySelector('.burger');
  if(!s)return;
  new MutationObserver(function(){var o=s.classList.contains('open');n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}).observe(s,{attributes:true,attributeFilter:['class']});
  s.addEventListener('click',function(e){if(e.target.closest('a'))toggleSheet();});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&s.classList.contains('open')){toggleSheet();b.focus();}});
})();
