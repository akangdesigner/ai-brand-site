const m=document.querySelector('.menu'),n=document.getElementById('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
const f=document.getElementById('form');
if(f)f.onsubmit=e=>{e.preventDefault();document.getElementById('done').textContent='這是示範網站，內容不會真的送出。正式網站會寄到你們的信箱。'};
