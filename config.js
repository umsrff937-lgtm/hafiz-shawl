const SB_URL="https://eknyqixcficgdkpthutq.supabase.co";
const SB_KEY="sb_publishable_RhUG6pI6c0yBjibqKf3yZA_Gu48SIAC";
(function(){
function setPal(p){try{localStorage.setItem('pal',p)}catch(e){}if(p=='bw')document.documentElement.removeAttribute('data-pal');else document.documentElement.setAttribute('data-pal',p)}
try{var s=localStorage.getItem('pal');if(s&&s!='bw')document.documentElement.setAttribute('data-pal',s)}catch(e){}
var h=document.querySelector('header');if(!h)return;
var L=[['bw','Black & White','linear-gradient(90deg,#000 50%,#fff 50%)'],['brown','Brown & Gold','linear-gradient(90deg,#2e1a10 50%,#9a7430 50%)'],['emerald','Emerald','linear-gradient(90deg,#0f3d33 50%,#a8823c 50%)']];
var d=document.createElement('div');d.id='pl';d.innerHTML='<span>Look:</span>';
L.forEach(function(x){var b=document.createElement('button');b.title=x[1];b.style.background=x[2];b.onclick=function(){setPal(x[0])};d.appendChild(b)});
h.insertAdjacentElement('afterend',d)})();
