// EDITE AQUI: seus dados e links. Link vazio aparece desativado.
const CONFIG={nome:"Guilherme Augusto de Carvalho Otaviano",cargo:"Analista de Suporte Jr. · UNIUBE / UPA São Benedito",periodo:"Jun/2025 - Presente momento",
papelSeu:"Criador do sistema, com revisão e sugestões de colegas.",
links:{linkedin:"https://www.linkedin.com/in/guilherme-augusto-de-carvalho-otaviano-a13621301",seu:"demo/seu.html",lexcop:"demo/lexcop.html"}};
const IA=[
["Planejamento, análise e estruturação",["Estruturar ideias","Levantar requisitos","Planejar funcionalidades","Engenharia de prompts","Analisar problemas","Documentar sistemas","Brainstorming","Apoiar decisões"]],
["Desenvolvimento e refinamento técnico",["Apoiar implementação","Interpretar código","Refatorar","Revisar estruturas","Identificar problemas","Aperfeiçoar interfaces","Manter projetos"]],
["Pesquisa, raciocínio e assistência multimodal",["Explorar alternativas","Analisar conteúdos","Apoiar a concepção","Gerar e refinar ideias","Auxiliar no desenvolvimento"]],
["Ambiente de desenvolvimento assistido por agentes",["Apoio à implementação","Experimentar funcionalidades","Analisar e evoluir projetos","Organizar o fluxo"]]];
const $$=s=>document.querySelectorAll(s);
$$('[data-c]').forEach(e=>e.textContent=CONFIG[e.dataset.c]);
$$('[data-link]').forEach(a=>{const k=a.dataset.link,u=CONFIG.links[k];if(!u){a.classList.add('off');a.title='Preencha em script.js';return}a.href=k==='email'?'mailto:'+u:u;a.target='_blank';a.rel='noopener'});
const tabs=$$('[role=tab]');function aba(i){tabs.forEach((t,j)=>t.setAttribute('aria-selected',i===j));const[titulo,itens]=IA[i];document.getElementById('painel').innerHTML=`<h3>${titulo}</h3><ul>${itens.map(x=>`<li>${x}</li>`).join('')}</ul>`}
tabs.forEach((t,i)=>t.onclick=()=>aba(i));aba(0);
const nav=document.querySelector('nav'),menu=document.getElementById('menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('aberto'));nav.onclick=()=>nav.classList.remove('aberto');
$$('.galeria').forEach(g=>{const big=g.querySelector('.grande');g.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=b.firstElementChild;big.src=i.src;big.alt=i.alt});
big.onclick=()=>{const d=document.createElement('dialog');d.innerHTML=`<img src="${big.src}" alt="">`;document.body.append(d);d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()}});

// ===== Efeitos visuais =====
const raiz=document.documentElement,topo=document.querySelector('header');
const rolar=()=>topo.classList.toggle('rolou',scrollY>30);addEventListener('scroll',rolar,{passive:true});rolar();
if('IntersectionObserver'in window){raiz.classList.add('js');
const revela=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ver');revela.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','ver'),900)}}),{threshold:.08});
$$('section:not(.hero) h2,.lexcop,article,#sobre .texto,.bancada,blockquote,.tempo,.colunas>div').forEach(e=>{e.classList.add('rv');revela.observe(e)});
const espia=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;$$('nav a').forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-40% 0px -55%'});
$$('main section').forEach(s=>espia.observe(s))}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;raiz.style.setProperty('--x',e.clientX+'px');raiz.style.setProperty('--y',e.clientY+'px');
const c=e.target.closest('article');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
$$('.galeria').forEach(g=>{const bs=g.querySelectorAll('button'),marca=b=>bs.forEach(x=>x.setAttribute('aria-pressed',x===b));bs.forEach(b=>b.addEventListener('click',()=>marca(b)));marca(bs[0])});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('aberto')){nav.classList.remove('aberto');menu.setAttribute('aria-expanded','false');menu.focus()}});
nav.addEventListener('click',()=>menu.setAttribute('aria-expanded','false'));
