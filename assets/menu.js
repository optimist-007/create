/* The Menu button on phones: opens and closes the list of pages */
(function(){
  var b=document.querySelector('.menu-btn');if(!b)return;
  function set(open){b.setAttribute('aria-expanded',open);b.querySelector("span").textContent=open?'Close':'Menu';}
  b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
  document.addEventListener('click',function(e){if(!e.target.closest('.rooms')||e.target.closest('.rooms nav a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
})();
