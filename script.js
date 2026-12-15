/* LUANIX - script.js (shared by every page) */
(function(){
  var d=document,b=d.body,h=d.getElementById('hdr'),btn=d.getElementById('mbtn'),tt=d.getElementById('top');
  var lab=btn&&btn.querySelector('.ml');
  function menu(o){b.classList.toggle('menu-open',o);if(btn){btn.setAttribute('aria-expanded',o);lab.textContent=o?'Close':'Menu';}}
  if(btn)btn.addEventListener('click',function(){menu(!b.classList.contains('menu-open'));});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false);});
  d.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){menu(false);});});
  function sc(){if(h)h.classList.toggle('sc',scrollY>8);if(tt)tt.classList.toggle('show',scrollY>600);}
  addEventListener('scroll',sc,{passive:true});sc();
  if(tt)tt.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});});
  /* count up */
  function count(el){var n=+el.dataset.n,t=0,s=Math.max(1,Math.round(n/40));var i=setInterval(function(){t+=s;if(t>=n){t=n;clearInterval(i);}el.textContent=t;},30);}
  /* reveal on scroll */
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(x.target);}});},{threshold:.15});
    els.forEach(function(e){io.observe(e);});
  }else{els.forEach(function(e){e.classList.add('in');e.querySelectorAll('[data-n]').forEach(function(n){n.textContent=n.dataset.n;});});}
  /* card tap: draw border first, then open page (phones) */
  d.querySelectorAll('a.card[href]').forEach(function(c){c.addEventListener('click',function(e){
    if(matchMedia('(hover:none)').matches&&!c.classList.contains('drawn')){e.preventDefault();c.classList.add('drawn');setTimeout(function(){location.href=c.href;},650);}
  });});
  /* copy email */
  d.querySelectorAll('[data-copy]').forEach(function(c){c.addEventListener('click',function(){
    var t=c.textContent;navigator.clipboard&&navigator.clipboard.writeText(c.dataset.copy).then(function(){c.textContent='Copied!';setTimeout(function(){c.textContent=t;},1500);});
  });});
})();
/* v2: typing starts when paper is visible, stagger groups */
(function(){
  var d=document;
  d.querySelectorAll('.stg').forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--k',i);});});
  var p=d.querySelector('.paper');
  if(p){
    if('IntersectionObserver' in window){
      var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){p.classList.add('go');o.disconnect();}});},{threshold:.5});
      o.observe(p);
    }else{p.classList.add('go');}
  }
})();
