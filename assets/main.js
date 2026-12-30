(function(){
  var b=document.querySelector('.menu-btn');if(!b)return;
  function set(o){document.body.classList.toggle('nav-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');}
  b.addEventListener('click',function(){set(!document.body.classList.contains('nav-open'));});
  document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
(function(){
  /* 2026-12-19 スクロールで出る動き・数字が増える動き（JS が動かない時は普通に表示される） */
  return; /* 2026-12-27 社長指示：スクロールで出す動きは使わない（見出しと表は最初から見える） */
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
  var fs=document.querySelectorAll('form.cform');if(!fs.length)return;var GAS='',FMAX=5;
  [].forEach.call(fs,function(f){
    var btn=f.querySelector('button[type=submit]'),mb=f.querySelector('[data-mail]'),box=document.createElement('div');box.className='f-msg';box.setAttribute('role','status');box.hidden=true;f.appendChild(box);
    (function(){var fi=f.querySelector('input[type=file]'),nm=f.querySelector('.f-name');if(fi&&nm)fi.addEventListener('change',function(){nm.textContent=fi.files[0]?fi.files[0].name:'選ばれていません（無くても送れます）';});})();
    function val(n){var e=f.querySelector('[name="'+n+'"]');return e?e.value.trim():'';}
    function text(mx){var v=val('ご相談の内容');if(mx&&v.length>mx)v=v.slice(0,mx)+'\n（長いため途中までです。続きは、画面の「内容をコピーする」から貼り付けてください）';return ['会社名','ご担当者名','電話番号','材質','数量','納期'].map(function(n){return '【'+n+'】'+val(n);}).join('\n')+'\n【ご相談の内容】\n'+v+'\n\n※図面・写真をこのメールに添付してください\n';}
    function mail(){return 'mailto:sales@n-start.jp?subject='+encodeURIComponent('見積り・相談の依頼（'+val('会社名')+'）')+'&body='+encodeURIComponent(text(600));}
    function show(t,m){box.hidden=false;box.innerHTML='';var p=document.createElement('p');p.textContent=t;box.appendChild(p);if(!m)return;
      var a=document.createElement('a');a.className='btn btn-key';a.href=mail();a.textContent='入力した内容でメールを開く';box.appendChild(a);
      if(navigator.clipboard){var c=document.createElement('button');c.type='button';c.className='btn btn-main';c.textContent='内容をコピーする';c.onclick=function(){navigator.clipboard.writeText(text()).then(function(){c.textContent='コピーしました';});};box.appendChild(c);}}
    if(mb)mb.addEventListener('click',function(){if(!f.reportValidity())return;if(window.gtag)gtag('event','mail_form_open',{form_page:location.pathname});show('メールが開いたら、図面を添付して sales@n-start.jp へお送りください。メールが開かない時は、内容をコピーして、いつものメールからお送りください。',true);location.href=mail();});
    f.addEventListener('submit',function(e){
      if(!window.fetch||!window.FormData||!window.Promise)return;
      e.preventDefault();if(btn.disabled)return;
      var fi=f.querySelector('input[type=file]'),file=fi&&fi.files[0];
      if(file&&file.size>FMAX*1024*1024){show('図面のファイルが'+FMAX+'MBを超えています。お手数ですが、メールでお送りください。',true);return;}
      if(file&&!GAS){btn.disabled=true;show('図面を送信しています。画面を閉じずにお待ちください。終わると、受付完了の画面に変わります。',false);
        // 2本立て：(1) 内容だけを確実な宛先（ajax）へ。「図面あり・ファイル名」を書き添える (2) 図面つきを no-cors で。(2) が落ちても (1) で依頼は届く
        var done2=false,t2=setTimeout(fail2,90000);
        function fail2(m){if(done2)return;done2=true;clearTimeout(t2);btn.disabled=false;window.__formErr=String((m&&m.message)||m||'timeout').slice(0,90);if(window.gtag)gtag('event','form_error',{form_page:location.pathname,form_reason:window.__formErr});show('フォームの受付を確認できませんでした。お手数ですが、メールでお送りください。',true);}
        var fa=new FormData(f);fa.delete('attachment');fa.append('図面','あり（'+file.name+'・'+Math.round(file.size/1024)+'KB）。図面つきのメールが別に届きます。届いていない時は、こちらからお客様へ図面をお願いしてください');
        // 図面の便は項目を絞る。2026-12-30 の試験：この宛先は、値に「株式会社」の4文字があると届かなかった（（株）は届いた）ため言い換える
        var kk=function(v){return String(v||'').replace(/株式会社/g,'（株）').replace(/有限会社/g,'（有）').replace(/合同会社/g,'（同）');};
        var fb=new FormData();fb.append('_subject','【加工事業部サイト】お見積り依頼（図面つき）');fb.append('_template','table');fb.append('_captcha','false');
        fb.append('会社名',kk(f.querySelector('[name="会社名"]').value));fb.append('ご担当者名',kk(f.querySelector('[name="ご担当者名"]').value));fb.append('email',f.querySelector('[name="email"]').value);
        fb.append('メモ','この便は図面のファイルです。ご依頼の内容は、同じ時刻に届く別のメールにあります');fb.append('attachment',file);
        fetch(f.action,{method:'POST',body:fb,mode:'no-cors'}).catch(function(){}).then(function(){return new Promise(function(r){setTimeout(r,4000);});})
          .then(function(){return fetch(f.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',body:fa,headers:{Accept:'application/json'}});}).then(function(x){return x.json();})
          .then(function(j){if(done2)return;if(String(j.success)==='true'){done2=true;clearTimeout(t2);location.href='/thanks/';}else fail2(j&&j.message);}).catch(fail2);return;}
      btn.disabled=true;show('送信しています。1分ほどかかることがあります。画面を閉じずにお待ちください。',false);
      var done=false,t=setTimeout(fail,75000);
      function fail(m){if(done)return;done=true;clearTimeout(t);btn.disabled=false;window.__formErr=String((m&&m.message)||m||'timeout').slice(0,90);if(window.gtag)gtag('event','form_error',{form_page:location.pathname,form_reason:window.__formErr});show('フォームの受付を確認できませんでした。お手数ですが、メールでお送りください。',true);}
      function ok(j){if(done)return;if(String(j.success)==='true'){done=true;clearTimeout(t);location.href='/thanks/';}else fail(j&&j.message);}
      if(GAS){
        var d={page:location.pathname};new FormData(f).forEach(function(v,k){if(typeof v==='string')d[k]=v;});
        new Promise(function(res,rej){if(!file)return res();var r=new FileReader();r.onload=function(){d.file={name:file.name,type:file.type,data:String(r.result).split(',')[1]};res();};r.onerror=rej;r.readAsDataURL(file);})
          .then(function(){return fetch(GAS,{method:'POST',body:JSON.stringify(d)});}).then(function(x){return x.json();}).then(ok).catch(fail);
      }else fetch(f.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(x){return x.json();}).then(ok).catch(fail);
    });
  });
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
