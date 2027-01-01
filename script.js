const menu=document.querySelector('.menu'), links=document.querySelector('.navlinks');
if(menu && links){
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));links.classList.toggle('open',!open);menu.querySelector('span').textContent=open?'+':'−';});
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}});
}
