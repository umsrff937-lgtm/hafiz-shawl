(function(){
window.FU6=1;
var SP=[
{k:'ph_logo',sel:'header b',t:'Logo (FU)',d:'Header ka FU logo. Apni logo PNG lagayein.',mode:'logo'},
{k:'ph_hero',sel:'.xh-img',t:'Hero ki bari photo',d:'Sab se upar wali bari photo.',mode:'bg'},
{k:'ph_men',sel:'.xcol-card.men .xcol-ph',t:'Men collection photo',d:'Men wale card ki photo.',mode:'bg'},
{k:'ph_women',sel:'.xcol-card.women .xcol-ph',t:'Women collection photo',d:'Women wale card ki photo.',mode:'bg'},
{k:'ph_story',sel:'.xstory',t:'Story box photo',d:'Neeche brown box ka background.',mode:'bg',ov:1}
];
var TM={},IX={};
document.head.insertAdjacentHTML('beforeend','<style>'+
'.fued{position:absolute;right:8px;top:8px;z-index:12;background:#c9a227;color:#221;border-radius:16px;padding:6px 11px;font:700 12px Inter,sans-serif;cursor:pointer;box-shadow:0 4px 10px #0004;white-space:nowrap}'+
'.fued:active{transform:scale(.95)}'+
'.fugrid{display:flex;gap:9px;flex-wrap:wrap;margin:12px 0}'+
'.futh{position:relative;width:86px;height:86px;border-radius:10px;background:var(--line) center/cover;border:1px solid var(--line)}'+
'.futh b{position:absolute;top:-7px;right:-7px;width:23px;height:23px;border-radius:50%;background:#c0392b;color:#fff;font:700 15px/23px sans-serif;text-align:center;cursor:pointer}'+
'.fuempty{border:1px dashed var(--line);border-radius:10px;padding:16px;text-align:center;color:var(--mut);font-size:13px;margin:12px 0}'+
'header b img.fulogo{height:30px;width:auto;display:block;border-radius:5px}'+
'</style>');
function sp(k){for(var i=0;i<SP.length;i++)if(SP[i].k==k)return SP[i];return null}
function arr(k){var v='';try{v=(T&&T[k])||''}catch(e){}
if(!v)return [];
if(v.charAt(0)=='['){try{var a=JSON.parse(v);return (a&&a.length)?a:[]}catch(e){return []}}
return [v]}
async function put(k,a){await saveK(k,a.length?JSON.stringify(a):'')}
function body(k){
var s=sp(k),a=arr(k),h='<p class="mut">'+s.d+'</p>';
if(a.length){h+='<div class="fugrid">';
for(var i=0;i<a.length;i++)h+='<div class="futh" style="background-image:url(\''+esc(a[i])+'\')"><b onclick="fuRm(\''+k+'\','+i+')">×</b></div>';
h+='</div>'}
else h+='<div class="fuempty">Abhi koi photo nahi lagi.</div>';
h+='<label class="btn" style="display:block;text-align:center;cursor:pointer">+ Photo jorein<input type="file" accept="image/*" multiple style="display:none" onchange="fuAdd(\''+k+'\',this)"></label>';
h+='<p class="mut" style="margin-top:12px">2 ya 3 photos jorenge to woh apne aap badal badal kar chalengi. × dabane se photo hat jati hai.</p>';
return h}
function repaint(k){var d=window.fuPn;if(d&&d.parentNode){var b=d.querySelector('.pb');if(b)b.innerHTML=body(k)}}
window.fuEdit=function(k){var s=sp(k);if(!s)return;window.fuPn=panel(s.t,body(k))};
window.fuAdd=async function(k,inp){
var f=inp.files;if(!f||!f.length)return;
if(typeof upl!=='function')return toast('Upload tool nahi mila');
toast('Upload ho rahi hai...');
try{var a=arr(k);
for(var i=0;i<f.length;i++){a.push(await upl('products',f[i]))}
await put(k,a);IX[k]=0;paint();repaint(k);toast('Photo lag gayi')}
catch(e){toast('Upload nahi hui: '+e.message)}};
window.fuRm=async function(k,i){
if(!confirm('Ye photo hata dein?'))return;
try{var a=arr(k);a.splice(i,1);await put(k,a);IX[k]=0;paint();repaint(k);toast('Hat gayi')}
catch(e){toast('Nahi hat sakti: '+e.message)}};
window.fuList=function(){
var h='<p class="mut">Kisi bhi cheez par tap karke uski photo badlein. Ya seedha site par us photo ke upar ✎ Photo dabayein.</p>';
for(var i=0;i<SP.length;i++){var n=arr(SP[i].k).length;
h+='<div class="kv" onclick="fuEdit(\''+SP[i].k+'\')"><b>'+SP[i].t+'</b><br><small>'+(n?n+' photo lagi hain':'Koi photo nahi')+'</small></div>'}
h+='<p class="mut" style="margin-top:12px">Products ki photos purane tareeqe se product par tap karke badlein.</p>';
panel('Website Photos',h)};
function spin(k,el,a){
if(TM[k]){clearInterval(TM[k]);TM[k]=0}
if(a.length<2)return;
TM[k]=setInterval(function(){
if(!document.body.contains(el)){clearInterval(TM[k]);TM[k]=0;return}
IX[k]=((IX[k]||0)+1)%a.length;bg(el,a[IX[k]],k)},4000)}
function bg(el,u,k){
var s=sp(k);
el.style.backgroundImage=(s&&s.ov?'linear-gradient(rgba(36,19,9,.74),rgba(36,19,9,.74)),':'')+"url('"+u+"')";
el.style.backgroundSize='cover';el.style.backgroundPosition='center'}
function badge(s,el){
var id='fub_'+s.k,old=document.getElementById(id);
if(!E){if(old)old.remove();return}
if(old)return;
el.style.position='relative';
if(s.mode=='logo')el.style.display='inline-block';
var b=document.createElement('span');
b.id=id;b.className='fued';b.textContent='✎ Photo';
b.onclick=function(ev){ev.stopPropagation();ev.preventDefault();fuEdit(s.k)};
el.appendChild(b)}
function paint(){
for(var i=0;i<SP.length;i++){
var s=SP[i],el=document.querySelector(s.sel);if(!el)continue;
var a=arr(s.k);
if(s.mode=='logo'){
var im=el.querySelector('img.fulogo');
if(a.length){if(im)im.src=a[0];else{el.textContent='';var g=document.createElement('img');g.className='fulogo';g.src=a[0];g.alt='FU';el.appendChild(g)}}
else if(im){el.textContent='FU'}
}else{
if(a.length){if(IX[s.k]==null)IX[s.k]=0;if(IX[s.k]>=a.length)IX[s.k]=0;
bg(el,a[IX[s.k]],s.k);
var pic=el.querySelector('img');if(pic)pic.style.display='none'}
else{el.style.backgroundImage='';var p2=el.querySelector('img');if(p2)p2.style.display=''}
spin(s.k,el,a)}
badge(s,el)}}
window.fuPaint=paint;
var _draw=window.draw;
if(typeof _draw==='function')window.draw=function(){var r=_draw.apply(this,arguments);try{paint()}catch(e){}return r};
var _setEd=window.setEd;
if(typeof _setEd==='function')window.setEd=function(){
var r=_setEd.apply(this,arguments);
try{
var bar=document.querySelector('#adm .adm');
if(bar&&M==2&&!document.getElementById('fuBtn')){
var b=document.createElement('button');b.id='fuBtn';b.textContent='Website Photos';b.onclick=window.fuList;
var last=bar.querySelector('button:last-child');
if(last)bar.insertBefore(b,last);else bar.appendChild(b)}
}catch(e){}
try{paint()}catch(e){}
return r};
try{setEd()}catch(e){}
try{paint()}catch(e){}
})();
