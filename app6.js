(function(){
if(window.FU6)return;window.FU6=1;
var SLOTS=[
{k:'ph_hero_men',t:'Men hero photo',d:'Pathani topi aur shawl wali photo. Site par Men card mein lagegi.',live:1},
{k:'ph_hero_women',t:'Women hero photo',d:'Velvet suit ya shawl pehni hui photo. Site par Women card mein lagegi.',live:1},
{k:'ph_craft',t:'Craft / fabric photo',d:'Kapray ka close-up, handmade detail. Naye design ke liye save hogi.',live:0},
{k:'ph_custom',t:'Custom Made photo',d:'Custom order section ki photo. Naye design ke liye save hogi.',live:0}
];
document.head.insertAdjacentHTML('beforeend','<style>'+
'#fuph{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:1100px;margin:14px auto 0;padding:0 14px}'+
'#fuph .fux{position:relative;border-radius:14px;overflow:hidden;cursor:pointer;aspect-ratio:3/4;background:var(--line);background-size:cover;background-position:center;border:1px solid var(--line)}'+
'#fuph .fux span{position:absolute;left:0;right:0;bottom:0;padding:14px 12px 12px;color:#fff;font:600 19px var(--hf);letter-spacing:.08em;background:linear-gradient(180deg,transparent,rgba(0,0,0,.75))}'+
'#fuph .fux small{display:block;font:400 11px Inter,sans-serif;letter-spacing:.12em;opacity:.85;margin-top:2px}'+
'.fupc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin:0 0 12px}'+
'.fupc h3{margin:0 0 4px;font-size:18px}.fupc p{margin:0 0 8px;font-size:13px;color:var(--mut)}'+
'.fupv{height:150px;border-radius:10px;background:var(--line) center/cover;display:flex;align-items:center;justify-content:center;font:600 26px var(--hf);color:#ffffffcc;margin-bottom:8px}'+
'.fupc input[type=file]{margin:0 0 8px}'+
'@media(max-width:520px){#fuph .fux span{font-size:16px}}'+
'</style>');
function fuGet(k){try{return (T&&T[k])||''}catch(e){return ''}}
window.fuPhotos=function(){
var h=SLOTS.map(function(s){
var u=fuGet(s.k);
return '<div class="fupc"><h3>'+s.t+'</h3><p>'+s.d+(s.live?'':' (abhi site par nahi dikhegi)')+'</p>'+
'<div class="fupv" id="fuv_'+s.k+'" style="'+(u?"background-image:url('"+esc(u)+"')":'')+'">'+(u?'':'FU')+'</div>'+
'<input type="file" accept="image/*" onchange="fuUp(\''+s.k+'\',this)">'+
(u?'<button class="btn alt sm" onclick="fuDel(\''+s.k+'\')">Photo hatayein</button>':'')+'</div>';
}).join('');
panel('Website Photos',h+'<p class="mut">Photo chunte hi apne aap upload aur save ho jati hai. Back dabayein aur site dekhein.</p>');
};
window.fuUp=async function(k,inp){
var f=inp.files&&inp.files[0];if(!f)return;
if(typeof upl!=='function')return toast('Upload tool nahi mila');
toast('Upload ho rahi hai...');
try{
var url=await upl('products',f);
await saveK(k,url);
var v=document.getElementById('fuv_'+k);
if(v){v.style.backgroundImage="url('"+url+"')";v.textContent=''}
fuRender();toast('Photo save ho gayi');
}catch(e){toast('Upload nahi hui: '+e.message)}
};
window.fuDel=async function(k){
if(!confirm('Ye photo hata dein?'))return;
try{await saveK(k,'');var v=document.getElementById('fuv_'+k);if(v){v.style.backgroundImage='';v.textContent='FU'}fuRender();toast('Hat gayi')}
catch(e){toast('Nahi hat sakti: '+e.message)}
};
window.fuPick=function(g){try{grp=(grp==g?'':g);draw();var f=document.getElementById('fl');if(f)f.scrollIntoView({behavior:'smooth'})}catch(e){}};
function fuRender(){
var hero=document.querySelector('.hero');if(!hero)return;
var m=fuGet('ph_hero_men'),w=fuGet('ph_hero_women');
var box=document.getElementById('fuph');
if(!m&&!w){if(box)box.remove();return}
if(!box){box=document.createElement('div');box.id='fuph';hero.insertAdjacentElement('afterend',box)}
var h='';
if(m)h+='<div class="fux" style="background-image:url(\''+esc(m)+'\')" onclick="fuPick(\'Men\')"><span>Men<small>SHOP MEN</small></span></div>';
if(w)h+='<div class="fux" style="background-image:url(\''+esc(w)+'\')" onclick="fuPick(\'Women\')"><span>Women<small>SHOP WOMEN</small></span></div>';
if(m&&!w||w&&!m)box.style.gridTemplateColumns='1fr';else box.style.gridTemplateColumns='1fr 1fr';
box.innerHTML=h;
}
window.fuRender=fuRender;
var _draw=window.draw;
if(typeof _draw==='function')window.draw=function(){var r=_draw.apply(this,arguments);try{fuRender()}catch(e){}return r};
var _setEd=window.setEd;
if(typeof _setEd==='function')window.setEd=function(){
var r=_setEd.apply(this,arguments);
try{
var bar=document.querySelector('#adm .adm');
if(bar&&M==2&&!document.getElementById('fuBtn')){
var b=document.createElement('button');b.id='fuBtn';b.textContent='Website Photos';b.onclick=window.fuPhotos;
var last=bar.querySelector('button:last-child');
if(last)bar.insertBefore(b,last);else bar.appendChild(b);
}
}catch(e){}
return r;
};
try{setEd()}catch(e){}
try{fuRender()}catch(e){}
})();
