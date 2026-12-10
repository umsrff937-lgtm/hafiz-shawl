(function(){
if(window.FU7)return;window.FU7=1;

// ---- COSTS: site_text mein 'fu_costs' key par JSON {product_id:cost} ----
function getCosts(){try{var v=(T&&T.fu_costs)||'';if(v)return JSON.parse(v)||{};}catch(e){}return {}}
async function setCost(id,v){var C=getCosts();if(v)C[id]=v;else delete C[id];try{await saveK('fu_costs',Object.keys(C).length?JSON.stringify(C):'')}catch(e){toast('Cost save nahi hua: '+e.message)}}
function costOf(id){return +getCosts()[id]||0}
function profOrd(o){return ((+o.unit_price||0)-costOf(o.product_id))*(+o.quantity||1)}
function profDel(){return O.filter(function(o){return o.status=='Delivered'}).reduce(function(s,o){return s+profOrd(o)},0)}
function profPend(){return O.filter(function(o){return ['Pending','Confirmed','Shipped'].indexOf(o.status)>-1}).reduce(function(s,o){return s+profOrd(o)},0)}

// ---- DASHBOARD override: clickable kamai + profit cards + category manage ----
window.dash=async function(){
  await loadO();
  var n=function(s){return O.filter(function(o){return o.status==s}).length};
  var st=function(l,v,fn){return '<div class="sc" onclick="'+fn+'"><small>'+l+'</small><b>'+v+'</b></div>'};
  panel(M==2?'Advance admin':'Admin',
    '<div class="sg">'+st('Total orders',O.length,'aord()')+OS.map(function(s){return st(s,n(s),"aord('"+s+"')")}).join('')+'</div>'+
    '<div class="sg">'+
      st('Total kamai (delivered)',rs(sum(['Delivered'])),"fuSales('Delivered')")+
      st('Aane wali kamai',rs(sum(['Pending','Confirmed','Shipped'])),"fuSales('Pending,Confirmed,Shipped')")+
    '</div>'+
    '<div class="sg">'+
      st('Total profit (delivered)',rs(profDel()),'fuProfit()')+
      st('Aane wala profit',rs(profPend()),'fuProfit()')+
    '</div>'+
    '<div class="sg">'+
      st('Naye custom orders',CR.filter(function(r){return r.status=='New'}).length,'areq()')+
      st('Products',P.length+' ('+P.filter(function(p){return p.stock<1}).length+' khatam)','fuProfit()')+
    '</div>'+
    '<button class="btn" style="width:100%;margin-bottom:8px" onclick="aord()">Saare orders</button>'+
    '<button class="btn alt" style="width:100%;margin-bottom:8px" onclick="areq()">Custom orders</button>'+
    '<button class="btn alt" style="width:100%;margin-bottom:8px" onclick="fuProfit()">Profit section (product-wise)</button>'+
    (M==2?'<button class="btn alt" style="width:100%;margin-bottom:8px" onclick="fuCats()">Category delete / manage</button>':'')+
    (M==2?'<button class="btn alt" style="width:100%" onclick="closeAll()">Dukaan edit karein</button>':''));
};

// ---- CATEGORY MANAGE PANEL: yahan clear delete button hoga ----
window.fuCats=function(){
  if(M!=2)return toast('Sirf Advance admin mein category delete hogi.');
  var html='<div class="kv" style="cursor:default"><b>Category delete / manage</b><br><small>Jis category mein products honge, pehle uske products doosri category mein shift ya delete karne honge.</small></div>';
  html+=CT.map(function(c){
    var used=P.filter(function(p){return p.category_id==c.id}).length;
    return '<div class="kv" style="cursor:default">'+
      '<b>'+esc(c.name||'Category')+'</b><br>'+
      '<small>Group: '+esc(c.grp||'')+' · Products: '+used+'</small>'+
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+
        '<button class="btn sm" onclick="fuRenameCat(\''+c.id+'\')">Rename</button>'+
        '<button class="btn alt sm" onclick="fuMoveCatProducts(\''+c.id+'\')">Products move</button>'+
        '<button class="btn alt sm" style="border-color:#c0392b;color:#c0392b" onclick="fuDelCatHard(\''+c.id+'\')">Delete category</button>'+
      '</div>'+
    '</div>';
  }).join('');
  html+='<button class="btn" style="width:100%;margin-top:8px" onclick="newCat()">+ New category</button>';
  panel('Categories',html);
};

window.fuRenameCat=async function(cid){
  var cat=CT.find(function(x){return x.id==cid});if(!cat)return;
  var name=prompt('Naya category naam:',cat.name||'');
  if(name===null)return;
  name=name.trim();
  if(!name)return toast('Naam khali nahi ho sakta.');
  try{
    await api('PATCH','categories?id=eq.'+cid,{name:name},'return=minimal');
    cat.name=name;
    toast('Category rename ho gayi');
    history.back();
    setTimeout(fuCats,80);
    try{draw()}catch(e){}
  }catch(e){toast('Rename nahi hui: '+e.message)}
};

window.fuMoveCatProducts=function(cid){
  var cat=CT.find(function(x){return x.id==cid});if(!cat)return;
  var others=CT.filter(function(x){return x.id!=cid});
  var used=P.filter(function(p){return p.category_id==cid});
  if(!used.length)return toast('Is category mein koi product nahi.');
  if(!others.length)return toast('Pehle doosri category banayein.');
  var html='<div class="kv" style="cursor:default"><b>'+esc(cat.name)+'</b><br><small>'+used.length+' products ko kis category mein move karna hai?</small></div>';
  html+='<select id="fu_newcat">'+others.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>'}).join('')+'</select>';
  html+='<button class="btn" style="width:100%;margin-top:10px" onclick="fuMoveCatGo(\''+cid+'\')">Move all products</button>';
  panel('Move category products',html);
};

window.fuMoveCatGo=async function(cid){
  var to=$('fu_newcat').value;
  if(!to)return toast('Category select karein.');
  try{
    await api('PATCH','products?category_id=eq.'+cid,{category_id:to},'return=minimal');
    P.forEach(function(p){if(p.category_id==cid)p.category_id=to});
    toast('Products move ho gaye');
    closeAll();
    dash();
    try{draw()}catch(e){}
  }catch(e){toast('Move nahi hua: '+e.message)}
};

window.fuDelCatHard=async function(cid){
  var cat=CT.find(function(x){return x.id==cid});if(!cat)return;
  var used=P.filter(function(p){return p.category_id==cid}).length;
  if(used){
    return toast('Delete se pehle '+used+' products ko move ya delete karein.');
  }
  if(!confirm('Category "'+(cat.name||'Category')+'" delete karni hai?'))return;
  try{
    await api('DELETE','categories?id=eq.'+cid,undefined,'return=minimal');
    CT=CT.filter(function(x){return x.id!=cid});
    toast('Category delete ho gayi');
    history.back();
    setTimeout(fuCats,80);
    try{draw()}catch(e){}
  }catch(e){
    toast('Delete nahi hui: '+e.message);
  }
};

// ---- SALES section: kamai card click karne par ----
window.fuSales=async function(flt){
  await loadO();
  var sts=flt.split(','),list=O.filter(function(o){return sts.indexOf(o.status)>-1});
  var tot=list.reduce(function(s,o){return s+(+o.total||0)},0);
  var pf=list.reduce(function(s,o){return s+profOrd(o)},0);
  var head='<div class="kv" style="cursor:default"><b>'+esc(flt)+'</b><br>Orders: '+list.length+' · Sale: <b>'+rs(tot)+'</b> · Profit: <b>'+rs(pf)+'</b><br><small>Niche har order mein per piece price, qty, cost badal sakte hain. Save dabao.</small></div>';
  panel('Sales ('+esc(flt)+')',head+(list.map(fuSCard).join('')||'<p>Koi order nahi.</p>'));
};

function fuSCard(o){
  var c=costOf(o.product_id),q=+o.quantity||1,up=+o.unit_price||0,pr=(up-c)*q;
  return '<div class="kv" style="cursor:default">'+
    '<b>'+esc(o.order_code)+'</b> · '+esc(o.customer_name)+'<br>'+
    '<small>'+esc(o.product_name)+(o.note?' · '+esc(o.note):'')+'</small><br>'+
    '<small>Status: '+esc(o.status)+' · '+new Date(o.created_at).toLocaleDateString()+' · '+esc(o.phone||'')+'</small>'+
    '<div style="margin-top:8px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg)">'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:center;font-size:13px">'+
        '<span>Per piece price</span><input type="number" value="'+up+'" id="fu_up'+o.id+'" oninput="fuRc(\''+o.id+'\')">'+
        '<span>Qty</span><input type="number" value="'+q+'" id="fu_q'+o.id+'" oninput="fuRc(\''+o.id+'\')">'+
        '<span>Cost per piece</span><input type="number" value="'+c+'" id="fu_c'+o.id+'" oninput="fuRc(\''+o.id+'\')">'+
        '<span>Naya total</span><b id="fu_t'+o.id+'">'+rs(up*q)+'</b>'+
        '<span>Profit</span><b id="fu_pf'+o.id+'">'+rs(pr)+'</b>'+
      '</div>'+
      '<button class="btn sm" style="width:100%;margin-top:10px" onclick="fuSaveO(\''+o.id+'\',\''+(o.product_id||'')+'\')">Save</button>'+
    '</div></div>';
}

window.fuRc=function(id){
  var up=+$('fu_up'+id).value||0,q=+$('fu_q'+id).value||1,c=+$('fu_c'+id).value||0;
  $('fu_t'+id).textContent=rs(up*q);
  $('fu_pf'+id).textContent=rs((up-c)*q);
};

window.fuSaveO=async function(id,pid){
  var up=+$('fu_up'+id).value||0,q=+$('fu_q'+id).value||1,c=+$('fu_c'+id).value||0,tot=up*q;
  try{
    await api('PATCH','orders?id=eq.'+id,{unit_price:up,quantity:q,total:tot},'return=minimal');
    var o=O.find(function(x){return x.id==id});
    if(o){o.unit_price=up;o.quantity=q;o.total=tot}
    if(pid)await setCost(pid,c);
    toast('Save ho gaya');
  }catch(e){toast('Save nahi hua: '+e.message)}
};

// ---- PROFIT section: product-wise price + cost + profit ----
window.fuProfit=async function(){
  await loadO();
  var head='<div class="kv" style="cursor:default"><b>Profit section</b><br>Delivered total profit: <b>'+rs(profDel())+'</b><br>Aane wala profit: <b>'+rs(profPend())+'</b><br><small>Har product ki selling price aur buying cost yahan badal sakte hain.</small></div>';
  panel('Profit (product-wise)',head+(P.map(fuPCard).join('')||'<p>Koi product nahi.</p>'));
};

function fuPCard(p){
  var c=costOf(p.id),pr=(+p.price||0)-c;
  return '<div class="kv" style="cursor:default">'+
    '<b>'+esc(p.name)+'</b><br><small>Stock: '+p.stock+'</small>'+
    '<div style="margin-top:8px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:center;font-size:13px">'+
      '<span>Selling price</span><input type="number" value="'+(+p.price||0)+'" id="fu_pp'+p.id+'" oninput="fuPRc(\''+p.id+'\')">'+
      '<span>Buying cost</span><input type="number" value="'+c+'" id="fu_pc'+p.id+'" oninput="fuPRc(\''+p.id+'\')">'+
      '<span>Profit per piece</span><b id="fu_pm'+p.id+'">'+rs(pr)+'</b>'+
    '</div>'+
    '<button class="btn sm" style="width:100%;margin-top:10px" onclick="fuSaveP(\''+p.id+'\')">Save</button>'+
  '</div>';
}

window.fuPRc=function(id){
  var sp=+$('fu_pp'+id).value||0,c=+$('fu_pc'+id).value||0;
  $('fu_pm'+id).textContent=rs(sp-c);
};

window.fuSaveP=async function(id){
  var sp=+$('fu_pp'+id).value||0,c=+$('fu_pc'+id).value||0;
  try{
    await api('PATCH','products?id=eq.'+id,{price:sp},'return=minimal');
    var p=P.find(function(x){return x.id==id});
    if(p)p.price=sp;
    await setCost(id,c);
    toast('Save ho gaya');
    try{draw()}catch(e){}
  }catch(e){toast('Save nahi hua: '+e.message)}
};

// ---- OPTIONAL: shop category chips par bhi red × lag jayega ----
function paintCatDel(){
  if(!E)return;
  var chips=document.querySelectorAll('#chips span[data-c]');
  chips.forEach(function(sp){
    if(sp.querySelector('.fucatx'))return;
    var cid=sp.dataset.c;
    var x=document.createElement('b');
    x.className='fucatx';
    x.textContent=' ×';
    x.style.cssText='margin-left:7px;color:#c0392b;font-weight:800;cursor:pointer;font-size:16px';
    x.onclick=function(e){e.stopPropagation();e.preventDefault();fuDelCatHard(cid)};
    sp.appendChild(x);
  });
}

var _draw=window.draw;
window.draw=function(){
  var r=_draw.apply(this,arguments);
  try{paintCatDel()}catch(e){}
  return r;
};

try{if(typeof draw==='function')draw()}catch(e){}
})();
