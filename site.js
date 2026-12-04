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
