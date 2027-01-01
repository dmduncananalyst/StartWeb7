/* Let the opening grow naturally. Only legacy pages need action placement. */
(function(){
 function init(){
  var unified = document.querySelector('#sw7-industry-hero,#sw7-home-video,#sw7-home-fit,.sw7-nationwide-hero');
  if (unified) return;
  var heading=Array.from(document.querySelectorAll('h1')).find(function(e){return e.getBoundingClientRect().width&&getComputedStyle(e).visibility!=='hidden'}),hero=location.pathname.endsWith('/support.html')?document.querySelector('.support-hero'):null;
  if(!hero&&heading)hero=heading.closest('section,header:not(.sw7-universal-header)');
  if(!hero)return;
  hero.setAttribute('data-sw7-screen-hero','');hero.setAttribute('data-sw7-actions-inline','');
  var next=hero.nextElementSibling;
  if(next&&next.matches('.sw7-mobile-below-hero,.sw7-support-hero-actions')){var actions=next.querySelector('.sw7-hero-actions');if(actions)hero.appendChild(actions);next.hidden=true;}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
