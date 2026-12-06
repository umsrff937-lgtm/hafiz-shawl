(function(){
window.FU6=1;
var BASE=[
{k:'ph_hero_men',t:'Men hero photo',d:'Pathani topi aur shawl wali photo. Home page ke left card mein lagegi.'},
{k:'ph_hero_women',t:'Women hero photo',d:'Velvet suit ya shawl pehni hui photo. Home page ke right card mein lagegi.'}
];
document.head.insertAdjacentHTML('beforeend','<style>'+
'#fuph{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:1100px;margin:16px auto 0;padding:0 14px}'+
'#fuph .fux{position:relative;border-radius:16px;overflow:hidden;cursor:pointer;aspect-ratio:3/4;background:var(--line);background-size:cover;background-position:center;border:1px solid var(--line);transition:.25s}'+
'#fuph .fux:hover{transform:translateY(-4px);box-shadow:0 18px 32px #0003}'+
'#fuph .fux span{position:absolute;left:0;right:0;bottom:0;padding:16px 14px 14px;color:#fff;font:700 20px var(--hf);letter-spacing:.08em;background:linear-gradient(180deg,transparent,rgba(0,0,0,.78))}'+
'#fuph .fux small{display:block;font:600 11px Inter,sans-serif;letter-spacing:.14em;opacity:.9;margin-top:3px}'+
'#fucats{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;max-width:1100px;margin:0 auto 6px;padding:0 14px}'+
'#fucats .fucat{position:relative;flex:none;width:130px;aspect-ratio:3/4;border-radius:14px;overflow:hidden;cursor:pointer;background-size:cover;background-position:center;background-color:var(--line);border:1px solid var(--line);transition:.2s}'+
'#fucats .fucat:hover{transform:translateY(-3px)}'+
'#fucats .fucat span{position:absolute;left:0;right:0;bottom:0;padding:9px 8px;color:#fff;font:700 13px var(--hf);letter-spacing:.03em;background:linear-gradient(180deg,transparent,rgba(0,0,0,.8));text-align:center}'+
'.fupc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin:0 0 12px}'+
'.fupc h3{margin:0 0 4px;font-size:18px}.fupc p{margin:0 0 8px;font-size:13px;color:var(--mut)}'+
'.fupv{height:150px;border-radius:10px;background:var(--line) center/cover;display:flex;align-items:center;justify-content:center;font:700 26px var(--hf);color:#ffffffcc;margin-bottom:8px}'+
'.fupc input[type=file]{margin:0 0 8px}'+
'@media(max-width:520px){#fuph .fux span{font-size:17px}#fucats .fucat{width:108px}}'+
'</style>');
function fuGet(k){try{return (T&&T[k])||''}catch(e){return ''}}
function fuSlots(){
var a=BASE.slice();
(CT||[]).forEach(function(c){a.push({k:'cat_photo_'+c.id,t:c.name+' category photo',d:'Is category ki banner strip mein dikhegi (Men ya Women section mein).'})});
return a;
}
window.fuPhotos=function(){
var h=fuSlots().map(function(s){
var u=fuGet(s.k);
return '<div class="fupc"><h3>'+s.t+'</h3><p>'+s.d+'</p>'+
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
fuRenderAll();toast('Photo save ho gayi');
}catch(e){toast('Upload nahi hui: '+e.message)}
};
window.fuDel=async function(k){
if(!confirm('Ye photo hata dein?'))return;
try{await saveK(k,'');var v=document.getElementById('fuv_'+k);if(v){v.style.backgroundImage='';v.textContent='FU'}fuRenderAll();toast('Hat gayi')}
catch(e){toast('Nahi hat sakti: '+e.message)}
};
window.fuPick=function(g){try{grp=(grp==g?'':g);cat='';draw();var f=document.getElementById('fl');if(f)f.scrollIntoView({behavior:'smooth'})}catch(e){}};
window.fuGoCat=function(id){try{var c=(CT||[]).find(function(x){return x.id==id});if(!c)return;cat=id;grp=c.grp||grp;draw();var f=document.getElementById('fl');if(f)f.scrollIntoView({behavior:'smooth'})}catch(e){}};
function fuRenderHero(){
var hero=document.querySelector('.hero');if(!hero)return;
var m=fuGet('ph_hero_men'),w=fuGet('ph_hero_women');
var box=document.getElementById('fuph');
if(!m&&!w){if(box)box.remove();return}
if(!box){box=document.createElement('div');box.id='fuph';hero.insertAdjacentElement('afterend',box)}
var h='';
if(m)h+='<div class="fux" style="background-image:url(\''+esc(m)+'\')" onclick="fuPick(\'Men\')"><span>Men<small>SHOP MEN</small></span></div>';
if(w)h+='<div class="fux" style="background-image:url(\''+esc(w)+'\')" onclick="fuPick(\'Women\')"><span>Women<small>SHOP WOMEN</small></span></div>';
box.style.gridTemplateColumns=(m&&w)?'1fr 1fr':'1fr';
box.innerHTML=h;
}
function fuRenderCats(){
var host=document.getElementById('fl');if(!host)return;
var withPhoto=(CT||[]).filter(function(c){return fuGet('cat_photo_'+c.id)});
var box=document.getElementById('fucats');
if(!withPhoto.length){if(box)box.remove();return}
if(!box){box=document.createElement('div');box.id='fucats';host.parentNode.insertBefore(box,host)}
box.innerHTML=withPhoto.map(function(c){
return '<div class="fucat" style="background-image:url(\''+esc(fuGet('cat_photo_'+c.id))+'\')" onclick="fuGoCat(\''+c.id+'\')"><span>'+esc(c.name)+'</span></div>';
}).join('');
}
function fuRenderAll(){try{fuRenderHero()}catch(e){}try{fuRenderCats()}catch(e){}}
window.fuRenderAll=fuRenderAll;
var _draw=window.draw;
if(typeof _draw==='function')window.draw=function(){var r=_draw.apply(this,arguments);try{fuRenderAll()}catch(e){}return r};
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
try{fuRenderAll()}catch(e){}
})();
