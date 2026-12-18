const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('header.nav');
if(nav){const f=()=>nav.classList.toggle('scrolled',scrollY>20);f();addEventListener('scroll',f,{passive:true})}
const mb=$('#menu');
if(mb){const set=o=>{document.body.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o)};
  mb.addEventListener('click',()=>set(!document.body.classList.contains('menu-open')));
  $$('#drawer a').forEach(a=>a.addEventListener('click',()=>set(false)));
  addEventListener('keydown',e=>e.key==='Escape'&&set(false))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
$$('[data-in]').forEach(e=>io.observe(e));
const links=$$('.links a[href^="#"]');
if(links.length){const map=links.map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);
  const spy=()=>{let cur=map[0];for(const m of map)if(m[1].getBoundingClientRect().top<innerHeight*.45)cur=m;map.forEach(m=>m[0].classList.toggle('on',m===cur))};
  spy();addEventListener('scroll',spy,{passive:true})}
if(matchMedia('(pointer:fine)').matches&&$('[data-cursor]')){
  const c=document.createElement('div');c.id='cursor';c.innerHTML='<span></span>';document.body.append(c);
  let x=0,y=0,tx=0,ty=0;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
  (function l(){x+=(tx-x)*.2;y+=(ty-y)*.2;c.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(l)})();
  $$('[data-cursor]').forEach(el=>{el.addEventListener('mouseenter',()=>{c.firstChild.textContent=el.dataset.cursor;c.classList.add('on')});el.addEventListener('mouseleave',()=>c.classList.remove('on'))})}
