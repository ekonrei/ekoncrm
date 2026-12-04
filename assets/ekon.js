/* EKON CRM — site behaviour (v2). No dependencies. */
(function(){
  'use strict';
  var d=document, w=window;
  var RM=false; /* animations stay on by design: EKON asked for motion on every device (carried over from the previous site) */
  var $=function(s,c){return (c||d).querySelector(s);};
  var $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s));};

  /* ---- remember affiliate/referral code and pass it to checkout + demo links ---- */
  try{
    var q=new URLSearchParams(location.search);
    var r=q.get('ref')||q.get('am_id')||q.get('aff')||q.get('via');
    if(r)localStorage.setItem('ekon_ref',r);
    var ref=r||localStorage.getItem('ekon_ref');
    if(ref){
      $$('a[href^="checkout.html"]').forEach(function(a){var u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('ref',ref);a.href=u.pathname.split('/').pop()+u.search;});
      $$('a[href*="calendly.com"]:not(#calBtn)').forEach(function(a){var u=new URL(a.href);u.searchParams.set('utm_source','affiliate');u.searchParams.set('utm_campaign',ref);a.href=u.toString();});
    }
  }catch(e){}
  /* ---- prefill Calendly links with answers a visitor already gave on checkout ---- */
  try{
    var L=JSON.parse(localStorage.getItem('ekon_lead')||'null');
    if(L){
      var K=['phone','company','markets','biz','deals','team','crm','entity','help','referred_by'];
      $$('a[href*="calendly.com"]:not(#calBtn)').forEach(function(a){var u=new URL(a.href);if(L.name)u.searchParams.set('name',L.name);if(L.email)u.searchParams.set('email',L.email);K.forEach(function(k,i){if(L[k])u.searchParams.set('a'+(i+1),L[k]);});a.href=u.toString();});
    }
  }catch(e){}

  /* ---- nav ---- */
  var nav=$('.nav'), sheet=$('.sheet'), burger=$('.burger');
  var mbar=$('.mbar');
  function onScroll(){
    var y=w.scrollY||0;
    if(nav)nav.classList.toggle('solid',y>24);
    if(mbar)mbar.classList.toggle('on',y>700&&(y+w.innerHeight)<d.documentElement.scrollHeight-500);
  }
  function toggleSheet(on){
    if(!sheet)return;
    sheet.classList.toggle('on',on);nav.classList.toggle('open',on);
    burger.setAttribute('aria-expanded',on?'true':'false');
    d.body.style.overflow=on?'hidden':'';
  }
  if(burger){
    burger.addEventListener('click',function(){toggleSheet(!sheet.classList.contains('on'));});
    $$('a',sheet).forEach(function(a){a.addEventListener('click',function(){toggleSheet(false);});});
    addEventListener('keydown',function(e){if(e.key==='Escape')toggleSheet(false);});
  }

  /* ---- reveal on scroll ---- */
  var rv=$$('[data-rv]');
  if(RM||!('IntersectionObserver' in w)){rv.forEach(function(e){e.classList.add('in');});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rv.forEach(function(e){io.observe(e);});
    /* safety: never leave content hidden */
    setTimeout(function(){rv.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<w.innerHeight)e.classList.add('in');});},1200);
  }

  /* ---- card spotlight ---- */
  if(w.matchMedia&&w.matchMedia('(hover:hover)').matches){
    d.addEventListener('pointermove',function(e){
      var c=e.target.closest&&e.target.closest('.spot');if(!c)return;
      var r=c.getBoundingClientRect();
      c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');
    },{passive:true});
  }

  /* ---- hero window: flattens as you scroll ---- */
  var win=$('.stage .win'), ticking=false;
  function tilt(){
    ticking=false;
    if(!win||RM||w.innerWidth<=900){if(win)win.style.setProperty('--p',1);return;}
    var r=win.getBoundingClientRect();
    var p=1-(r.top-w.innerHeight*.2)/(w.innerHeight*.62);
    win.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(3));
  }
  addEventListener('scroll',function(){onScroll();if(!ticking){ticking=true;requestAnimationFrame(tilt);}},{passive:true});
  addEventListener('resize',tilt);onScroll();tilt();

  /* ---- hero board: a deal walks the pipeline ---- */
  (function(){
    var board=$('.board');if(!board)return;
    var cols=$$('.col',board), mv=$('.deal.mv',board), toast=$('.app-toast span');
    if(!mv||cols.length<2)return;
    var notes=['New lead in. Source stamped, card created in New Lead.','Seller qualified. Date stamped and assigned to your acquisitions rep.','Offer made. Awaiting the seller\'s decision.','No answer on the offer. Follow-up is running on its own.','Seller accepted. Contract out for signature.','Signed. Under contract and handed to Dispositions.'];
    var subs=['SMS · replied 2m ago','Motivated · vacant','Offer $98,000','Follow-up 1 sent','Out for signature','Signed · verified'];
    var i=0;
    function step(){
      var next=(i+1)%cols.length;
      var first=mv.getBoundingClientRect();
      cols[i].classList.remove('hot');
      var h=$('.col-h',cols[next]);
      h.parentNode.insertBefore(mv,h.nextSibling);
      cols[next].classList.add('hot');
      $('span',mv).textContent=subs[next];
      var last=mv.getBoundingClientRect();
      if(mv.animate&&!RM){
        mv.animate([{transform:'translate('+(first.left-last.left)+'px,'+(first.top-last.top)+'px) rotate(-2deg) scale(1.04)'},{transform:'none'}],{duration:next===0?0:900,easing:'cubic-bezier(.22,1,.36,1)'});
      }
      if(toast){toast.style.opacity=0;setTimeout(function(){toast.textContent=notes[next];toast.style.opacity=1;},250);}
      i=next;
    }
    cols[0].classList.add('hot');
    if(RM)return;
    var timer=null;
    new IntersectionObserver(function(es){
      if(es[0].isIntersecting){if(!timer)timer=setInterval(step,2600);}
      else{clearInterval(timer);timer=null;}
    },{threshold:.25}).observe(board);
  })();

  /* ---- lead sources: beams take turns ---- */
  (function(){
    var flow=$('.flow');if(!flow)return;
    var src=$$('.src',flow), beams=$$('.bm-l',flow), lab=$('#hubSrc'), names=['SMS List','PPC Form','Inbound Call','Cold Call'], i=0, t=null;
    function go(k){i=k%src.length;src.forEach(function(s,j){s.classList.toggle('on',j===i);});beams.forEach(function(b,j){b.classList.toggle('on',j===i);});
      if(lab){lab.style.opacity=0;setTimeout(function(){lab.textContent='Source: '+names[i];lab.style.opacity=1;},220);}}
    src.forEach(function(s,j){s.addEventListener('pointerenter',function(){go(j);});});
    new IntersectionObserver(function(es){if(es[0].isIntersecting){if(!t)t=setInterval(function(){go(i+1);},2200);}else{clearInterval(t);t=null;}},{threshold:.2}).observe(flow);
  })();

  /* ---- platform story: sticky stage on desktop ---- */
  (function(){
    var story=$('.story');if(!story)return;
    var stage=$('.story-stage',story), steps=$$('.step',story);
    var vis=steps.map(function(s){return $('.vis',s);});
    var mq=w.matchMedia('(min-width:941px)'), docked=false;
    function dock(){
      if(mq.matches&&!docked){vis.forEach(function(v){stage.appendChild(v);});docked=true;setActive(cur);}
      else if(!mq.matches&&docked){vis.forEach(function(v,k){steps[k].appendChild(v);v.classList.remove('on');});docked=false;steps.forEach(function(s){s.classList.add('on');});}
      else if(!mq.matches){steps.forEach(function(s){s.classList.add('on');});}
    }
    var cur=0;
    function setActive(k){
      cur=k;
      if(!docked)return;
      steps.forEach(function(s,j){s.classList.toggle('on',j===k);});
      vis.forEach(function(v,j){v.classList.toggle('on',j===k);});
    }
    function pick(){
      if(!docked)return;
      var mid=w.innerHeight*.5, best=0, bd=1e9;
      steps.forEach(function(s,j){var r=s.getBoundingClientRect();var c=r.top+r.height/2;var dd=Math.abs(c-mid);if(dd<bd){bd=dd;best=j;}});
      if(best!==cur)setActive(best);
    }
    dock();
    if(mq.addEventListener)mq.addEventListener('change',dock);else mq.addListener(dock);
    addEventListener('scroll',pick,{passive:true});pick();
    steps.forEach(function(s,j){s.addEventListener('click',function(){if(docked)s.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});});});
  })();

  /* ---- screenshot showcase tabs ---- */
  $$('.show').forEach(function(show){
    var tabs=$$('.tab',show), imgs=$$('.shot-view img',show), i=0, timer=null, DUR=6000;
    function go(k,user){
      i=(k+tabs.length)%tabs.length;
      tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i?'true':'false');});
      imgs.forEach(function(m,j){if(j===i&&m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src');}m.classList.toggle('on',j===i);});
      var nx=imgs[(i+1)%imgs.length];if(nx&&nx.dataset.src){var pre=new Image();pre.src=nx.dataset.src;}
      if(user&&tabs[i].scrollIntoView&&w.innerWidth<=640)tabs[i].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
      restart();
    }
    function restart(){clearTimeout(timer);if(RM||!vis||hover)return;timer=setTimeout(function(){go(i+1);},DUR);}
    var vis=false, hover=false;
    tabs.forEach(function(t,j){t.addEventListener('click',function(){go(j,true);});});
    show.addEventListener('pointerenter',function(){hover=true;show.classList.add('paused');clearTimeout(timer);});
    show.addEventListener('pointerleave',function(){hover=false;show.classList.remove('paused');go(i);});
    if('IntersectionObserver' in w){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)go(i);else clearTimeout(timer);},{threshold:.3}).observe(show);}
  });

  /* ---- lightbox: videos and proof images ---- */
  (function(){
    var trig=$$('[data-video],[data-proof]');if(!trig.length)return;
    var lb=d.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
    lb.innerHTML='<div class="lb-box"><button type="button" class="lb-x" aria-label="Close">Close ✕</button><div class="lb-c"></div></div>';
    d.body.appendChild(lb);
    var box=$('.lb-c',lb), x=$('.lb-x',lb), last=null;
    function close(){lb.classList.remove('on');d.body.style.overflow='';var v=$('video',box);if(v)v.pause();setTimeout(function(){box.innerHTML='';},300);if(last)last.focus();}
    function open(t){
      last=t;
      if(t.dataset.video){
        box.innerHTML='<video controls playsinline preload="auto"'+(t.dataset.poster?' poster="'+t.dataset.poster+'"':'')+'><source src="'+t.dataset.video+'" type="video/mp4"></video>';
        var v=$('video',box);var p=v.play();if(p&&p.catch)p.catch(function(){});
        v.addEventListener('ended',function(){setTimeout(close,1200);});
        lb.setAttribute('aria-label',t.dataset.label||'Video');
      }else{
        box.innerHTML='<img src="'+t.dataset.proof+'" alt="'+(t.dataset.label||'Payout proof')+'">';
        lb.setAttribute('aria-label',t.dataset.label||'Payout proof');
      }
      lb.classList.add('on');d.body.style.overflow='hidden';x.focus();
    }
    trig.forEach(function(t){
      t.addEventListener('click',function(e){e.preventDefault();open(t);});
      if(t.tagName!=='BUTTON'&&t.tagName!=='A'){t.setAttribute('tabindex','0');t.setAttribute('role','button');t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(t);}});}
    });
    x.addEventListener('click',close);
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-box')||e.target.classList.contains('lb-c'))close();});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on'))close();});
  })();

  /* ---- cost calculator ---- */
  (function(){
    var T=$('#pfT');if(!T)return;
    var S=$('#pfS'),M=$('#pfM'),id=function(i){return d.getElementById(i);};
    var R=w.EKON_RATES||{sms:0.0096,carrier:0.0046,call:0.0166,plan:125};
    var m=function(n){return '$'+(n<100?n.toFixed(2):Math.round(n).toLocaleString('en-US'));};
    var fill=function(i){i.style.setProperty('--p',((i.value-i.min)/(i.max-i.min)*100)+'%');};
    function run(){
      [T,S,M].forEach(fill);
      var t=+T.value,sg=+S.value,mi=+M.value;
      var sms=t*sg*R.sms,car=t*sg*R.carrier,call=mi*R.call,tot=R.plan+sms+car+call;
      id('pfTo').textContent=t.toLocaleString('en-US');id('pfSo').textContent=sg;id('pfMo').textContent=mi.toLocaleString('en-US');
      id('pfTot').textContent='$'+Math.round(tot).toLocaleString('en-US');
      id('pfSms').textContent=m(sms);id('pfCar').textContent=m(car);id('pfCall').textContent=m(call);
      id('pfPer').textContent=t?'$'+(tot/t).toFixed(4):'—';
    }
    [T,S,M].forEach(function(i){i.addEventListener('input',run);});run();
  })();

  /* ---- connect-your-AI chat demo ---- */
  (function(){
    var chat=$('.chat');if(!chat)return;
    var body=$('.chat-b',chat), btns=$$('.ai-b'), ai='muse';
    var names={muse:'Muse',claude:'Claude',grok:'Grok'};
    var ck='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.4l3 3 6-6.4"/></svg>';
    var script=[
      ['me','Marcus just texted in about 1208 Pine Hollow Dr. Work the lead.'],
      ['act','<b>Ran comps</b> · 3 sold within 0.5 mi','comps'],
      ['act','<b>Wrote a note</b> on the contact: roof leak, wants out soon','note'],
      ['act','<b>Moved the deal</b> to Qualified','move'],
      ['act','<b>Texted Marcus back</b> and asked for a call time','text'],
      ['ai','Done. Marcus is in Qualified with comps and a note. He wants a call this afternoon, so I alerted your rep. The offer stays with your team.']
    ];
    var timers=[];
    function brand(){
      $$('[data-ai-name]').forEach(function(e){e.textContent=names[ai];});
      $$('[data-ai-logo]').forEach(function(e){e.innerHTML='<svg aria-hidden="true"><use href="#lg-'+ai+'"/></svg>';});
    }
    function play(){
      timers.forEach(clearTimeout);timers=[];body.innerHTML='';$$('.aix-acts li').forEach(function(l){l.classList.remove('done');});
      script.forEach(function(s,k){
        var el=d.createElement('div');el.className='msg '+s[0];
        el.innerHTML=(s[0]==='act'?ck+'<span>'+s[1]+'</span>':s[1]);
        body.appendChild(el);
        if(RM){el.classList.add('in');return;}
        timers.push(setTimeout(function(){el.classList.add('in');if(s[2]){var a=$('.aix-acts li[data-k="'+s[2]+'"]');if(a)a.classList.add('done');}},400+k*850));
      });
      if(!RM)timers.push(setTimeout(function(){if(seen)play();},400+script.length*850+5200));
    }
    var seen=false;
    btns.forEach(function(b){b.addEventListener('click',function(){ai=b.dataset.ai;btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});brand();play();});});
    brand();
    if('IntersectionObserver' in w){new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!seen){seen=true;play();}else if(!v&&seen){seen=false;timers.forEach(clearTimeout);$$('.msg',body).forEach(function(m){m.classList.add('in');});['comps','note','move','text'].forEach(function(k){var a=$('.aix-acts li[data-k="'+k+'"]');if(a)a.classList.add('done');});}},{threshold:.35}).observe(chat);}
    else play();
  })();

  /* ---- lesson filter ---- */
  $$('.filter .tab').forEach(function(b){
    b.addEventListener('click',function(){
      var c=b.dataset.c;
      $$('.filter .tab').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      $$('.lesson').forEach(function(l){l.classList.toggle('hide',c!=='all'&&l.dataset.c!==c);l.classList.add('in');});
    });
  });

  /* ---- affiliate earnings calculator ---- */
  (function(){
    var s=$('#slider'),r=$('#refOut'),t=$('#totOut');if(!s||!t)return;
    function run(){s.style.setProperty('--p',((s.value-s.min)/(s.max-s.min)*100)+'%');r.textContent=s.value;t.textContent='$'+(s.value*25).toLocaleString('en-US');}
    s.addEventListener('input',run);run();
  })();

  /* ---- faq accordions ---- */
  $$('.qa button').forEach(function(b){
    b.addEventListener('click',function(){
      var q=b.parentNode, open=!q.classList.contains('open');
      q.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false');
    });
  });

  /* ---- MakeForm popup (early access): load lazily, fall back to a new tab ---- */
  (function(){
    var trig=$$('.makeform-popup-trigger');if(!trig.length)return;
    var src='https://www.makeform.ai/widgets/embed.js';
    function init(){if(typeof MakeForm!=='undefined'){MakeForm.loadEmbeds&&MakeForm.loadEmbeds();MakeForm.loadPopups&&MakeForm.loadPopups();MakeForm.loadSliders&&MakeForm.loadSliders();}}
    function go(){if(w._mfL)return;w._mfL=1;var s=d.createElement('script');s.src=src;s.onload=init;d.body.appendChild(s);}
    ['pointerdown','keydown','scroll','touchstart'].forEach(function(e){addEventListener(e,go,{once:true,passive:true});});
    addEventListener('load',function(){w.requestIdleCallback?requestIdleCallback(go,{timeout:4000}):setTimeout(go,4000);});
    trig.forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){if(typeof MakeForm==='undefined'){var u=(b.getAttribute('data-makeform-popup')||'').split('?')[0];if(u)w.open(u,'_blank','noopener');}},400);});});
  })();
})();
