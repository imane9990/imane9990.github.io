const r=document.documentElement,m=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.c,.etude,.col,figure');
if(!m&&'IntersectionObserver' in window){r.classList.add('anim');const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');o.unobserve(e.target)}}),{threshold:.05});els.forEach(e=>{e.classList.add('rv');o.observe(e)})}
addEventListener('scroll',()=>{const h=r.scrollHeight-innerHeight;document.getElementById('prog').style.width=(h?scrollY/h*100:0)+'%'});
const s=document.getElementById('stop');s.onclick=()=>{const a=r.classList.toggle('stop');r.classList.toggle('anim',!a&&!m);s.textContent=a?'Activer les animations':'Arrêter les animations'};
document.querySelectorAll('.filtres button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filtres button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
document.querySelectorAll('.etude').forEach(a=>{a.hidden=b.dataset.f!=='tous'&&a.dataset.f!==b.dataset.f;a.classList.add('vu')})});
(()=>{const r=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=$('#theme'),maj=v=>{r.dataset.theme=v;t.textContent=v==='sombre'?'Mode clair':'Mode sombre'};
let v='clair';try{v=localStorage.getItem('theme')||v}catch(e){}maj(v);
t.onclick=()=>{v=v==='sombre'?'clair':'sombre';maj(v);try{localStorage.setItem('theme',v)}catch(e){}};
const h=$('.hero');h.onpointermove=e=>{if(r.classList.contains('stop'))return;const b=h.getBoundingClientRect();h.style.setProperty('--x',e.clientX-b.left+'px');h.style.setProperty('--y',e.clientY-b.top+'px')};
$$('.etape').forEach(b=>b.onclick=()=>{$$('.etape').forEach(x=>x.setAttribute('aria-selected',x===b));$('#detail').textContent=b.dataset.texte});
const cols=$$('.board .col');$$('.ticket').forEach(k=>k.onclick=()=>{const i=cols.indexOf(k.closest('.col'));cols[(i+1)%cols.length].appendChild(k);k.focus();$('#annonce').textContent=k.textContent+' : déplacé vers « '+k.closest('.col').querySelector('h3').textContent+' »'});
const c=$('#copier');if(c)c.onclick=()=>navigator.clipboard.writeText('aitouzziimane@gmail.com').then(()=>c.textContent='Adresse copiée ✓',()=>c.textContent='Copie impossible : sélectionnez l\'adresse')})();