(function(){
if(window.FU8)return;window.FU8=1;

document.head.insertAdjacentHTML('beforeend','<style>'+
'.xcat{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden;cursor:pointer;transition:.25s}'+
'.xcat:hover{transform:translateY(-4px);box-shadow:0 16px 30px #0002;border-color:var(--gold)}'+
'.xcat-im{aspect-ratio:1;background:linear-gradient(135deg,#4a2c1a,#241309) center/cover;background-size:cover;display:flex;align-items:center;justify-content:center;color:#ffffffaa;font:800 30px var(--hf)}'+
'.xcat-t{padding:11px 13px}'+
'.xcat-t b{font:700 16px var(--hf);display:block}'+
'.xcat-t small{color:var(--mut)}'+
'.xbackwrap{grid-column:1/-1;margin:0 0 6px}'+
'.xgbox{margin:16px 0;padding:12px;border:1px solid var(--line);border-radius:12px}'+
'</style>');

function cg(c){return ((c&&c.grp)||'').toString().toLowerCase();}
function catIn(c,g){if(!g)return true;g=g.toLowerCase();var x=cg(c);return x==g||x=='both';}
function grpOf(p){if(p&&p.grp)return p.grp;var c=CT.find(function(x){return x.id==p.category_id;})||{};return c.grp||'';}
function pIn(p,g){if(!g)return true;g=g.toLowerCase();var x=(grpOf(p)||'').toLowerCase();return x==g||x=='both';}
function catThumb(cid){var p=P.find(function(x){return x.category_id==cid&&(x.images||[]).length;});return p?p.images[0]:'';}

window.xgrp=function(g){grp=(grp==g?'':g);cat='';draw();var f=$('fl');if(f)f.scrollIntoView({behavior:'smooth'});};
window.xcat=function(id){cat=id;draw();var f=$('fl');if(f)f.scrollIntoView({behavior:'smooth'});};

window.draw=function(){
var m=+$('pr').value||1e9,s=($('sr').value||'').toLowerCase();
$('pv').textContent=rs(m);

$('gb').innerHTML=['Men','Women'].map(function(g){
return '<span class="gb'+(g==grp?' on':'')+'" onclick="xgrp(\''+g+'\')">'+g+'</span>';}).join('');

var cats=CT.filter(function(c){return catIn(c,grp);});
$('chips').innerHTML='<span class="'+(!cat?'on':'')+'" onclick="xcat(\'\')">All</span>'+
cats.map(function(c){
return '<span class="'+(cat==c.id?'on':'')+'" data-c="'+c.id+'"'+ce()+' onclick="'+(E?'':'xcat(\''+c.id+'\')')+'">'+esc(c.name)+'</span>';}).join('')+
(E?'<span onclick="newCat()">+ Category</span>':'');

if(grp&&!cat){
var t=cats.map(function(c){
var th=catThumb(c.id),n=P.filter(function(p){return p.category_id==c.id&&(p.is_active||M==2);}).length;
return '<div class="xcat" onclick="xcat(\''+c.id+'\')"><div class="xcat-im"'+(th?' style="background-image:url(\''+esc(th)+'\')"':'')+'>'+(th?'':'FU')+'</div><div class="xcat-t"><b>'+esc(c.name)+'</b><small>'+n+' item'+(n==1?'':'s')+'</small></div></div>';}).join('');
$('shop').innerHTML=t||'<p style="padding:0 14px">Is collection mein abhi koi category nahi. Advance admin mein chip se + Category banayein.</p>';
if(window.fuPaint)try{fuPaint()}catch(e){}
return;}

var list=P.filter(function(p){
return (p.is_active||M==2)&&pIn(p,grp)&&(!cat||p.category_id==cat)&&p.price<=m&&(p.name+' '+(p.craft||'')).toLowerCase().indexOf(s)>-1;});
var back=(grp&&cat)?'<div class="xbackwrap"><button class="btn alt sm" onclick="xcat(\'\')">\u2039 '+esc(grp)+' ki saari categories</button></div>':'';
$('shop').innerHTML=back+(list.map(cardH).join('')||'<p style="padding:0 14px">Koi product nahi mila.</p>');
if(window.fuPaint)try{fuPaint()}catch(e){}
};

window.npSelGrp='';
window.newP=function(){
window.npSelGrp='';
panel('Naya product',
'<small>1. Ye product kis collection ka hai?</small>'+
'<div class="chips" id="np_g" style="margin:6px 0 12px">'+
'<span onclick="npGrp(\'Men\',this)">Men</span>'+
'<span onclick="npGrp(\'Women\',this)">Women</span>'+
'<span onclick="npGrp(\'Both\',this)">Both</span></div>'+
'<small>2. Category chunein</small>'+
'<select id="np_c"><option value="">Pehle upar Men/Women/Both chunein</option></select>'+
'<input id="np_n" placeholder="Naam">'+
'<input id="np_p" placeholder="Price (Rs)" type="number">'+
'<input id="np_s" placeholder="Stock" type="number">'+
'<input id="np_f" placeholder="Craft (optional)">'+
'<button class="btn" style="width:100%" onclick="npGo()">Banayein</button>'+
'<p class="mut">Banane ke baad photo, size, tafseel product par tap karke jorein.</p>');
};
window.npGrp=function(g,el){
window.npSelGrp=g;
el.parentNode.querySelectorAll('span').forEach(function(s){s.classList.toggle('on',s==el);});
var cats=CT.filter(function(c){return catIn(c,g);});
$('np_c').innerHTML=cats.length?cats.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>';}).join(''):'<option value="">Is collection mein koi category nahi. Pehle + Category banayein.</option>';
};
window.npGo=async function(){
if(!window.npSelGrp)return toast('Pehle Men / Women / Both chunein');
var cid=$('np_c').value;if(!cid)return toast('Category chunein');
var b={category_id:cid,name:$('np_n').value.trim(),price:+$('np_p').value,stock:+$('np_s').value||0,craft:$('np_f').value.trim(),description:'',images:[],is_active:true,grp:window.npSelGrp};
if(!b.name||!b.price)return toast('Naam aur price zaroori hain');
try{var r=await api('POST','products',b,'return=representation');P.unshift(r[0]);history.back();setTimeout(function(){show(r[0].id);},60);}
catch(e){toast('Nahi bana: '+e.message);}
};

window.newCat=function(){
panel('Nayi category',
'<input id="nc_n" placeholder="Naam (jaise Velvet)">'+
'<select id="nc_g"><option>Men</option><option>Women</option><option>Both</option></select>'+
'<button class="btn" style="width:100%" onclick="ncGo()">Banayein</button>'+
'<p class="mut">Men category Men collection mein, Women category Women collection mein aayegi.</p>');
};

var _show=window.show;
window.show=function(id){
_show.apply(this,arguments);
if(!E)return;
var d=stack[stack.length-1];if(!d)return;
var pb=d.querySelector('.pb');if(!pb||pb.querySelector('.xgbox'))return;
var p=P.find(function(x){return x.id==id;});if(!p)return;
var cur=(p.grp||grpOf(p)||'').toString();
var div=document.createElement('div');div.className='xgbox';
div.innerHTML='<small>Ye product kis collection mein dikhe?</small><div class="chips" style="margin-top:6px">'+
['Men','Women','Both'].map(function(g){return '<span class="'+(cur.toLowerCase()==g.toLowerCase()?'on':'')+'" onclick="xsetgrp(\''+id+'\',\''+g+'\',this)">'+g+'</span>';}).join('')+'</div>';
pb.appendChild(div);
};
window.xsetgrp=async function(id,g,el){
try{await api('PATCH','products?id=eq.'+id,{grp:g},'return=minimal');
var p=P.find(function(x){return x.id==id;});if(p)p.grp=g;
el.parentNode.querySelectorAll('span').forEach(function(s){s.classList.toggle('on',s==el);});
toast('Collection set: '+g);}
catch(e){toast('Nahi badla: '+e.message);}
};

try{draw();}catch(e){}
})();
