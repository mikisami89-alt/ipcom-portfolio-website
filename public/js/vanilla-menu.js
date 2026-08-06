(function(){
  const root = document.getElementById('vm-root');
  if(!root) return;
  const btn = root.querySelector('.vm-btn');
  const overlay = root.querySelector('.vm-overlay');
  const nav = root.querySelector('.vm-nav');

  function openMenu(){
    btn.classList.add('vm-open');
    btn.setAttribute('aria-expanded','true');
    overlay.classList.add('is-active');
    document.documentElement.classList.add('vm-locked');
  }
  function closeMenu(){
    btn.classList.remove('vm-open');
    btn.setAttribute('aria-expanded','false');
    overlay.classList.remove('is-active');
    document.documentElement.classList.remove('vm-locked');
  }
  function toggleMenu(){
    if(overlay.classList.contains('is-active')) closeMenu();
    else openMenu();
  }
  btn.addEventListener('click', toggleMenu);

  // Close on overlay background click
  overlay.addEventListener('click', function(e){
    if(e.target === overlay) closeMenu();
  });

  // Close on menu item click
  nav.addEventListener('click', function(e){
    const t = e.target;
    if(t && t.tagName === 'A') closeMenu();
  });

  // Close on Escape
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeMenu();
  });
})(); 
