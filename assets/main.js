(function(){
  var b=document.querySelector('.menu-btn');if(!b)return;
  function set(o){document.body.classList.toggle('nav-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');}
  b.addEventListener('click',function(){set(!document.body.classList.contains('nav-open'));});
  document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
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
