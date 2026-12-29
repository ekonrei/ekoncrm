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

/* LLC check before booking a demo. Texting registration (A2P) needs a business; no LLC = $100 setup fee.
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
    bg.innerHTML='<div class="llc-m"><div class="llc-k">Before you book</div><h3>Do you have an LLC?</h3>'
      +'<p>Texting from EKON CRM needs a registered business for carrier (A2P) registration. Pick one to continue.</p>'
      +'<label class="llc-o"><input type="radio" name="llcq" value="yes"><div><b>Yes, I have an LLC</b><span>No setup fee.</span></div></label>'
      +'<label class="llc-o"><input type="radio" name="llcq" value="no"><div><b>No, I don’t have an LLC</b><span>There’s a one-time <strong style="color:#fff">$100 setup fee</strong>, paid when you reach out to support inside your CRM after you sign up. Our team handles your texting registration.</span></div></label>'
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

/* V2 menu on the inner pages: takes the colours of the section under it; Esc or a tapped link closes it. */
(function(){
  var n=document.querySelector('.vnav');if(!n)return;
  var s=n.querySelector('.sheet'),b=n.querySelector('.burger');
  function tone(){
    var e=document.elementsFromPoint(innerWidth/2,46).filter(function(x){return !n.contains(x)&&x!==document.body&&x!==document.documentElement;})[0];
    n.classList.toggle('light',!(e&&e.closest('.night,.vfoot')));
  }
  tone();addEventListener('scroll',tone,{passive:true});addEventListener('resize',tone,{passive:true});
  if(!s)return;
  new MutationObserver(function(){var o=s.classList.contains('open');n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}).observe(s,{attributes:true,attributeFilter:['class']});
  s.addEventListener('click',function(e){if(e.target.closest('a'))toggleSheet();});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&s.classList.contains('open')){toggleSheet();b.focus();}});
})();
