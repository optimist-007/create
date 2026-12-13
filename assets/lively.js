/* Small touches of movement shared by every room:
   - things below the top of the page rise in gently as you scroll to them
   - cards lean a little toward the pointer on computers
   Nothing moves for people who ask their device for less motion. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var REVEAL='.head,.card,.lines,.stubcard,.door,.pc,.letter,.slip,.frame,.piece,.category,.recipe-card,.episode,.choice,.note,.section-heading';
  var TILT='.card .pic,.recipe-card,.episode,.door,.category';
  var seen=new WeakSet();
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rise','in');t.style.transitionDelay='';},1100);}});
  },{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
  function scan(root){
    if(!io)return;
    (root.querySelectorAll?root.querySelectorAll(REVEAL):[]).forEach(function(el,i){
      if(seen.has(el)||el.closest('.hero,.rooms,dialog'))return;seen.add(el);
      var r=el.getBoundingClientRect();
      if(r.top<innerHeight*.9)return; /* already on screen: leave it still */
      el.classList.add('rise');el.style.transitionDelay=Math.min(i%6,5)*60+'ms';io.observe(el);
    });
  }
  function ready(){
    scan(document);
    new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n.parentNode||n);});});})
      .observe(document.body,{childList:true,subtree:true});
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ready):ready();
  if(window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches){
    document.addEventListener('pointermove',function(e){
      var el=e.target.closest&&e.target.closest(TILT);
      document.querySelectorAll('.tilting').forEach(function(t){if(t!==el){t.classList.remove('tilting');t.style.removeProperty('--rx');t.style.removeProperty('--ry');}});
      if(!el||el.classList.contains('flip'))return;
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.classList.add('tilting');el.style.setProperty('--ry',(x*7).toFixed(2)+'deg');el.style.setProperty('--rx',(-y*7).toFixed(2)+'deg');
    },{passive:true});
  }
})();
