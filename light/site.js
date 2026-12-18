const m=document.querySelector('.menu'),n=document.getElementById('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
const sl=[...document.querySelectorAll('.slide')];
if(sl.length){const na=[...document.querySelectorAll('.now a')],db=[...document.querySelectorAll('.dots button')];let k=0,t;
const show=i=>{k=i%sl.length;sl.forEach((e,j)=>e.classList.toggle('on',j==k));na.forEach((e,j)=>e.classList.toggle('on',j==k));db.forEach((e,j)=>e.setAttribute('aria-pressed',j==k))};
const stop=()=>clearInterval(t),run=()=>{stop();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>show(k+1),6000)};
db.forEach((b,j)=>b.onclick=()=>{show(j);run()});const h=document.querySelector('.now');h.onmouseenter=h.onfocus=stop;h.onmouseleave=run;run()}
const sb=[...document.querySelectorAll('.seatbar button')],msg={20:'20 人：一間會議室就夠用，座位可以排得寬鬆一點。',45:'45 人：開始需要小會議室和電話亭，分散討論與通話。',80:'80 人：座位之外，也要留一間能容納整個部門的訓練教室。'};
const seat=c=>{sb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==c));document.querySelectorAll('.seat').forEach(e=>{const i=+e.dataset.n;e.style.transitionDelay=(i%16)*18+(i>>4)*45+'ms';e.classList.toggle('on',i<c)});document.querySelectorAll('.room').forEach(e=>e.classList.toggle('on',c>=+e.dataset.min));document.getElementById('seatmsg').textContent=msg[c]};
if(sb.length){sb.forEach(b=>b.onclick=()=>seat(+b.dataset.c));seat(45)}
const bs=[...document.querySelectorAll('.filter button:not([data-c])')];
bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.card').forEach(c=>c.hidden=b.textContent!=='全部'&&c.dataset.kind!==b.textContent)});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.card,.plan,.gal img,.rows>div,.sh,.split>h2').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');io.observe(e)}})}
const f=document.getElementById('form');
if(f)f.onsubmit=e=>{e.preventDefault();document.getElementById('done').textContent='這是示範網站，內容不會真的送出。正式網站會寄到你們的信箱。'};
