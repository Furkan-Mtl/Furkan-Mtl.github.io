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
