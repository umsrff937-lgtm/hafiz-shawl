
const SB_URL="https://eknyqixcficgdkpthutq.supabase.co";
const SB_KEY="sb_publishable_RhUG6pI6c0yBjibqKf3yZA_Gu48SIAC";
const BRAND="FU";
const TAG="Fashion Unfolded";
(function(){const F='HAFIZ SHAWL',R=BRAND,EF=encodeURIComponent(F),ER=encodeURIComponent(R);
const fx=s=>s.split(EF).join(ER).split(F).join(R);
const fix=n=>{if(n.nodeType==3){if(n.nodeValue.includes(F))n.nodeValue=fx(n.nodeValue)}else if(n.nodeType==1){for(const a of n.attributes)if((a.name=='href'||a.name=='alt'||a.name=='title')&&(a.value.includes(F)||a.value.includes(EF)))a.value=fx(a.value);n.childNodes.forEach(fix)}};
const all=()=>{document.title=fx(document.title);if(document.body)fix(document.body)};
new MutationObserver(ms=>{for(const m of ms){if(m.type=='childList')m.addedNodes.forEach(fix);else fix(m.target)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['href','alt','title']});
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
