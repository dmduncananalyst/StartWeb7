/* Fit the remaining legacy opening sections against the actual navigation. */
(function(){
 function init(){
  var unified = document.querySelector('#sw7-industry-hero,#sw7-home-video,#sw7-home-fit,.sw7-nationwide-hero');
  if (unified) {
   var desktop = matchMedia('(min-width: 701px)');
   var raf = 0;
   function fitUnified() {
    raf = 0;
    unified.removeAttribute('data-sw7-fit-viewport');
    unified.style.removeProperty('--sw7-hero-room');
    unified.style.removeProperty('--sw7-copy-fit');
    unified.style.removeProperty('--sw7-engine-fit');
    if (!desktop.matches) return;
    var rect = unified.getBoundingClientRect();
    var available = innerHeight - rect.top - scrollY;
    var measured = unified.querySelectorAll('.sw7-unified-copy, .sw7-unified-copy h1, .sw7-unified-actions, .sw7-unified-visual, .sw7-unified-visual > img, .sw7-unified-visual > video, .home-hero-copy, .analysis-engine, .sw7-new-hero-copy, :scope > video');
    var contentBottom = Math.max(rect.bottom, ...Array.from(measured, function (child) {
     return child.getBoundingClientRect().bottom;
    }));
    var compactLegalVideo = unified.hasAttribute("data-sw7-fit-legal-video") && matchMedia("(max-width: 1400px)").matches;
    var tabletVideo = unified.hasAttribute("data-sw7-fit-tablet-video") && matchMedia("(max-width: 1050px)").matches;
    if ((!compactLegalVideo && !tabletVideo && contentBottom + scrollY <= innerHeight + 1) || available < 250) return;
    unified.style.setProperty('--sw7-hero-room', Math.floor(available) + 'px');
    unified.setAttribute('data-sw7-fit-viewport', '');
    var copy = unified.querySelector('.sw7-unified-copy,.home-hero-copy,.sw7-new-hero-copy');
    var style = getComputedStyle(unified);
    var room = available - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - 2;
    function fitPart(part, property) {
     for (var step = 0; part && step < 6; step++) {
      var height = part.getBoundingClientRect().height;
      if (height <= room) break;
      var scale = parseFloat(getComputedStyle(part).zoom) || 1;
      unified.style.setProperty(property, Math.max(.62, scale * room / height));
     }
    }
    fitPart(copy, '--sw7-copy-fit');
    fitPart(unified.querySelector('.analysis-engine'), '--sw7-engine-fit');
   }
   function queueUnified() {
    if (!raf) raf = requestAnimationFrame(fitUnified);
   }
   addEventListener('resize', queueUnified, {passive: true});
   addEventListener('load', queueUnified);
   var nav = document.querySelector('.sw7-universal-header');
   if (nav) new ResizeObserver(queueUnified).observe(nav);
   document.querySelectorAll('link[rel="stylesheet"]').forEach(function (link) {
    link.addEventListener('load', queueUnified, {once: true});
   });
   document.fonts.ready.then(queueUnified);
   fitUnified();
   return;
  }

  var heading=Array.from(document.querySelectorAll('h1')).find(function(e){return e.getBoundingClientRect().width&&getComputedStyle(e).visibility!=='hidden'}),hero=location.pathname.endsWith('/support.html')?document.querySelector('.support-hero'):null;
  if(!hero&&heading)hero=heading.closest('section,header:not(.sw7-universal-header)');
  if(!hero)return;
  hero.setAttribute('data-sw7-screen-hero','');hero.setAttribute('data-sw7-actions-inline','');
  var next=hero.nextElementSibling;
  if(next&&next.matches('.sw7-mobile-below-hero,.sw7-support-hero-actions')){var actions=next.querySelector('.sw7-hero-actions');if(actions)hero.appendChild(actions);next.hidden=true;}
  var saved=new Map(),queued=false;
  function set(e,p,v){if(!saved.has(e))saved.set(e,e.getAttribute('style'));e.style.setProperty(p,v,'important');}
  function fit(){
   queued=false;saved.forEach(function(s,e){if(s===null)e.removeAttribute('style');else e.setAttribute('style',s)});saved.clear();
   var available=Math.max(180,innerHeight-(hero.getBoundingClientRect().top+scrollY));
   // Inline geometry wins over older, more specific fixed-height page rules.
   set(hero,'height','auto');set(hero,'min-height','0');set(hero,'max-height','none');set(hero,'overflow','visible');
   hero.querySelectorAll('h1,.kicker').forEach(function(e){if(e.scrollWidth>e.clientWidth+1){set(e,'white-space','normal');set(e,'overflow-wrap','anywhere');for(var n=0;n<20&&e.scrollWidth>e.clientWidth+1;n++)set(e,'font-size',(parseFloat(getComputedStyle(e).fontSize)-1)+'px')}});
   if(innerWidth>1050 || (innerWidth>700 && hero.matches('.support-hero,.article-hero,.resource-hero'))){
    for(var i=0;i<16&&hero.getBoundingClientRect().height>available+1;i++){
     var ratio=Math.max(.72,Math.min(.94,available/hero.getBoundingClientRect().height));
     [hero].concat(Array.from(hero.querySelectorAll('*'))).forEach(function(e){
      if(e.matches('video,source,svg,svg *,script,style')||e.closest('.support-console,.sw7-proto,.sw7-live-demo'))return;
      var s=getComputedStyle(e);
      if(e.matches('h1,h2,p,.kicker,.support-kicker'))set(e,'font-size',Math.max(e.matches('p')?20:30,parseFloat(s.fontSize)*ratio)+'px');
      ['padding-top','padding-bottom','margin-top','margin-bottom','row-gap'].forEach(function(p){var n=parseFloat(s.getPropertyValue(p));if(n>6)set(e,p,Math.max(6,n*ratio)+'px')});
      if(e.tagName==='IMG'&&!e.classList.contains('sw7-city-hero-photo')){set(e,'max-height',Math.max(64,e.getBoundingClientRect().height*ratio)+'px');set(e,'object-fit','contain');}
     });
    }
   }
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(fit)}}
  fit();window.addEventListener('resize',schedule,{passive:true});window.addEventListener('load',schedule);
  document.querySelectorAll('link[rel="stylesheet"]').forEach(function(l){l.addEventListener('load',schedule,{once:true})});
  var nav=document.querySelector('.sw7-universal-header');if(nav)new ResizeObserver(schedule).observe(nav);
  new MutationObserver(schedule).observe(hero,{childList:true,subtree:true,characterData:true});
  document.fonts.ready.then(schedule);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
