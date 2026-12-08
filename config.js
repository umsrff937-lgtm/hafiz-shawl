const SB_URL="https://eknyqixcficgdkpthutq.supabase.co";
const SB_KEY="sb_publishable_RhUG6pI6c0yBjibqKf3yZA_Gu48SIAC";
const BRAND="FU";
const TAG="Fashion Unfolded";
(function(){const F='HAFIZ SHAWL',R=BRAND,EF=encodeURIComponent(F),ER=encodeURIComponent(R);
const fx=s=>s.split(EF).join(ER).split(F).join(R);
const fix=n=>{if(n.nodeType==3){let v=n.nodeValue;if(v.includes(F))v=fx(v);if(/^\s*Dukan:\s*$/.test(v))v='';v=v.replace(/^Daily:\s*/,'');if(v!==n.nodeValue)n.nodeValue=v}else if(n.nodeType==1){for(const a of n.attributes)if((a.name=='href'||a.name=='alt'||a.name=='title')&&(a.value.includes(F)||a.value.includes(EF)))a.value=fx(a.value);n.childNodes.forEach(fix)}};
const all=()=>{document.title=fx(document.title);if(document.body)fix(document.body)};
new MutationObserver(ms=>{for(const m of ms){if(m.type=='childList')m.addedNodes.forEach(fix);else fix(m.target)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['href','alt','title']});
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
addEventListener('load',function(){
  var files=['app5.js','app6.js','app7.js','app8.js'],i=0;
  function next(){if(i>=files.length)return;var s=document.createElement('script');s.src=files[i]+'?v=2';i++;s.onload=next;s.onerror=next;document.body.appendChild(s);}
  next();
});
