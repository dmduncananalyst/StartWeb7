(function(){
 function init(){
  var hero=document.getElementById('sw7-home-fit');if(!hero)return;
  var intro=document.getElementById('sw7-home-video');if(!intro)return;
  var engine=hero.querySelector('.analysis-engine'),copy=intro.querySelector('.home-hero-copy'),queued=false;
  var frame=intro.querySelector('.home-video-frame');
  function matchFrame(){
   var bounds=engine.getBoundingClientRect();
   frame.style.width=bounds.width+'px';
   frame.style.setProperty('--chart-height',bounds.height+'px');
   frame.style.height=Math.min(bounds.height,bounds.width*9/16)+'px';
  }
  new ResizeObserver(matchFrame).observe(engine);
  function fit(){
   queued=false;engine.style.removeProperty('zoom');copy.style.removeProperty('zoom');engine.style.removeProperty('width');engine.style.removeProperty('max-width');copy.style.removeProperty('--home-title-size');
   if(window.innerWidth<=1050){
    hero.style.removeProperty('--sw7-analysis-row-height');
    hero.removeAttribute('data-home-compact');
    intro.removeAttribute('data-home-compact');
    // Match the original tablet chart's viewport fit before sizing the video.
    if(window.innerWidth>=880){
     var space=Math.floor(innerHeight-intro.getBoundingClientRect().top-scrollY);
     var limit=space-2*Math.min(24,Math.max(12,space*.035))-2;
     for(var step=0;step<6 && space>=250;step++){
      var height=engine.getBoundingClientRect().height;
      if(height<=limit)break;
      var zoom=parseFloat(getComputedStyle(engine).zoom)||1;
      engine.style.setProperty('zoom',Math.max(.62,zoom*limit/height),'important');
     }
    }
    matchFrame();
    return;
   }
   var available=Math.max(240,innerHeight-intro.getBoundingClientRect().top-scrollY);intro.style.setProperty('--home-visible-height',available+'px');
   var room=available-40;hero.toggleAttribute('data-home-compact',available<540);intro.toggleAttribute('data-home-compact',available<540);
   hero.style.setProperty('--sw7-analysis-row-height','64px');
   var rows=engine.querySelectorAll('.journey-row').length;
   var extra=engine.getBoundingClientRect().height-rows*64;
   hero.style.setProperty('--sw7-analysis-row-height',Math.max(64,Math.min(112,(room-extra)/rows))+'px');
   var title=copy.querySelector('h1');
   for(var i=0;i<30&&copy.getBoundingClientRect().height>room;i++){
    var size=parseFloat(getComputedStyle(title).fontSize);if(size<=28)break;copy.style.setProperty('--home-title-size',(size-2)+'px');
   }
   matchFrame();
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(fit);}}
  fit();window.addEventListener('resize',schedule,{passive:true});window.addEventListener('load',schedule);new ResizeObserver(schedule).observe(document.querySelector('.sw7-universal-header'));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
