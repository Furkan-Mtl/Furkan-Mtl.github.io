(function(){
  var root=document.documentElement, btn=document.getElementById('theme');
  try{ var saved=localStorage.getItem('theme'); if(saved==='dark'||saved==='light') root.setAttribute('data-theme',saved); }catch(e){}
  function isDark(){
    var t=root.getAttribute('data-theme');
    if(t) return t==='dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  btn.addEventListener('click',function(){
    var next=isDark()?'light':'dark';
    root.setAttribute('data-theme',next);
    btn.title = next==='dark' ? 'Mode jour' : 'Mode nuit';
    try{ localStorage.setItem('theme',next); }catch(e){}
  });
  btn.title = isDark() ? 'Mode jour' : 'Mode nuit';
})();

// Agrandir les captures des pages projet
(function(){
  var imgs=document.querySelectorAll('.p-shot img, .prose figure img');
  if(!imgs.length) return;
  var box=document.createElement('div');
  box.className='lightbox'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.hidden=true;
  box.innerHTML='<button type="button" class="lb-close" aria-label="Fermer">&times;</button><img alt=""><p class="lb-cap"></p>';
  document.body.appendChild(box);
  var big=box.querySelector('img'), cap=box.querySelector('.lb-cap'), closeBtn=box.querySelector('.lb-close'), last=null;
  function open(img){
    last=img; big.src=img.src; big.alt=img.alt;
    var fc=img.closest('figure') && img.closest('figure').querySelector('figcaption');
    cap.textContent=fc ? fc.textContent : '';
    box.hidden=false; document.body.style.overflow='hidden'; closeBtn.focus();
  }
  function close(){ box.hidden=true; document.body.style.overflow=''; if(last) last.focus(); }
  imgs.forEach(function(img){
    img.tabIndex=0; img.setAttribute('role','button'); img.title='Agrandir l’image';
    img.addEventListener('click',function(){open(img)});
    img.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(img);} });
  });
  box.addEventListener('click',function(e){ if(e.target!==big) close(); });
  document.addEventListener('keydown',function(e){ if(!box.hidden && e.key==='Escape') close(); });
})();
