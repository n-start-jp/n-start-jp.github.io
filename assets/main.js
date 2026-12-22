(function(){
  var b=document.querySelector('.menu-btn');if(!b)return;
  function set(o){document.body.classList.toggle('nav-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');}
  b.addEventListener('click',function(){set(!document.body.classList.contains('nav-open'));});
  document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
(function(){
  /* 2026-12-19 スクロールで出る動き・数字が増える動き（JS が動かない時は普通に表示される） */
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var sel='.ttl,.lead,.cases li,.svc li,.works div,.feat li,.spec,.proc,.svc-links,.banner h2,.cta .wrap>*,section .wrap>p,.doc h2,.doc p,.doc ul,.doc table,.faq dl,.flow li,.flow>*';
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('.hero')&&!e.closest('header')&&!e.closest('footer');});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e,i){var r=e.getBoundingClientRect();if(r.top<innerHeight*.92)return;e.classList.add('rv');var p=e.parentNode,k=[].indexOf.call(p.children,e);e.style.transitionDelay=Math.min(k,5)*70+'ms';io.observe(e);});
  var nums=document.querySelectorAll('.feat b');
  var io2=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io2.unobserve(x.target);var t=x.target.firstChild;if(!t||t.nodeType!==3)return;var v=parseInt(t.nodeValue,10);if(!(v>0))return;var s=null;function f(ts){if(!s)s=ts;var q=Math.min(1,(ts-s)/900);t.nodeValue=String(Math.round(v*(1-Math.pow(1-q,3))));if(q<1)requestAnimationFrame(f);}t.nodeValue='0';requestAnimationFrame(f);});});
  nums.forEach(function(n){io2.observe(n);});
})();
(function(){
  if(typeof window.gtag!=='function')return;
  var p=location.pathname;
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('tel:')===0)gtag('event','tel_tap',{page_path:p,link_url:h});
    else if(h.indexOf('mailto:')===0)gtag('event','mail_click',{page_path:p,link_url:h.split('?')[0]});
  });
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f||!f.classList||!f.classList.contains('cform'))return;
    var s=f.querySelector('[name=_subject]');
    gtag('event','form_submit',{form_page:p,form_name:s?s.value:'',transport_type:'beacon'});
  });
  if(p.indexOf('/thanks')===0)gtag('event','generate_lead',{page_path:p});
})();
