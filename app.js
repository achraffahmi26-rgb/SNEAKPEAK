const P=[
["Velocity Red","Running",1299,1699,4],["Cloud Runner","Running",1099,0,1],["Street Court","Street",899,1199,5],
["Night Volt","Limited",1899,0,8],["Retro Wave","Street",999,0,9],["Aero Flex","Running",1199,1499,10],
["Urban Ghost","Street",949,0,2],["Solar Flare","Limited",1749,2199,3],["Trail Beast","Running",1349,0,6],
["Mono Black","Street",849,0,7],["Neon Pulse","Limited",1999,0,11],["Sky Motion","Running",1149,0,12]
].map((a,i)=>({id:i+1,name:a[0],cat:a[1],price:a[2],old:a[3],img:`images/shoe-${a[4]}.jpg`}));
let cart=JSON.parse(localStorage.getItem('sp-cart')||'[]'),filter='All',size=42;
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString()+' MAD';
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function save(){localStorage.setItem('sp-cart',JSON.stringify(cart));$('#count').textContent=cart.reduce((s,c)=>s+c.qty,0)}
function card(p){return `<article class="card" onclick="openProduct(${p.id})"><div class="ph"><img src="${p.img}" alt="${p.name}"></div>
<div class="in"><small>${p.cat.toUpperCase()}</small><h3>${p.name}</h3><span class="price">${fmt(p.price)}</span>${p.old?`<span class="old">${fmt(p.old)}</span>`:''}
<button class="add" onclick="event.stopPropagation();add(${p.id})">Add to cart +</button></div></article>`}
function renderHome(){$('#trending').innerHTML=P.slice(0,8).map(card).join('');
$('#look').innerHTML=[2,6,9,12,3,7,10,5].map(n=>`<img src="images/shoe-${n}.jpg" alt="Lookbook sneaker">`).join('')}
function renderCollection(){const q=($('#search')?.value||'').toLowerCase(),s=$('#sort')?.value;
let list=P.filter(p=>(filter==='All'||p.cat===filter)&&p.name.toLowerCase().includes(q));
if(s==='low')list.sort((a,b)=>a.price-b.price);if(s==='high')list.sort((a,b)=>b.price-a.price);
$('#collection').innerHTML=list.map(card).join('');$('#empty').classList.toggle('hidden',list.length>0)}
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{filter=c.dataset.f;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));renderCollection()});
document.querySelectorAll('[data-cat]').forEach(a=>a.onclick=()=>{filter=a.dataset.cat;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x.dataset.f===filter));renderCollection()});
function openProduct(id){const p=P.find(x=>x.id===id);
$('#product').innerHTML=`<div><div class="ph"><img id="mainimg" src="${p.img}" alt="${p.name}"></div>
<div class="thumbs">${[p.img,'images/shoe-6.jpg','images/shoe-9.jpg','images/shoe-3.jpg'].map(s=>`<img src="${s}" onclick="document.getElementById('mainimg').src='${s}'" alt="view">`).join('')}</div></div>
<div><small style="color:#c8f31d;font-weight:800">${p.cat.toUpperCase()} — SS26</small><h2 class="big">${p.name}</h2>
<p style="opacity:.8;line-height:1.7">Lightweight knit, responsive foam, all-day comfort. Built for the streets of Casablanca — authentic pair, verified by SNEAKPEAK.</p>
<p class="price" style="font-size:34px;margin:20px 0">${fmt(p.price)} ${p.old?`<span class="old">${fmt(p.old)}</span>`:''}</p>
<b>Size (EU)</b><div class="sizes">${[40,41,42,43,44,45].map(n=>`<button class="${n===42?'on':''}" onclick="size=${n};document.querySelectorAll('.sizes button').forEach(b=>b.classList.toggle('on',+b.textContent===${n}))">${n}</button>`).join('')}</div>
<button class="btn" onclick="add(${p.id},size)">Add to cart →</button> <a class="btn ghost" href="#collection">Back</a>
<p style="margin-top:22px;opacity:.65">🚚 Delivery 24–48h · ↩️ 30-day returns · ✅ Authentic</p></div>`;
go('product')}
function add(id,sz=42){const k=id+'-'+sz,f=cart.find(c=>c.key===k);
f?f.qty++:cart.push({key:k,id,size:sz,qty:1});save();toast('✅ Added to cart')}
function renderCart(){const el=$('#cart');
if(!cart.length){el.innerHTML='<p>Your cart is empty.</p><br><a class="btn" href="#collection">Shop sneakers →</a>';return}
let total=0;el.innerHTML=cart.map(c=>{const p=P.find(x=>x.id===c.id);total+=p.price*c.qty;
return `<div class="cartrow"><img src="${p.img}" alt="${p.name}"><div class="grow"><b>${p.name}</b><br><span style="opacity:.6">Size ${c.size} · ${fmt(p.price)}</span></div>
<div class="qty"><button onclick="qty('${c.key}',-1)">−</button> <b>${c.qty}</b> <button onclick="qty('${c.key}',1)">+</button></div>
<b>${fmt(p.price*c.qty)}</b><button class="qty" style="background:none;border:0;color:#ff5a1f;font-size:20px;cursor:pointer" onclick="qty('${c.key}',-999)">✕</button></div>`}).join('')
+`<p class="total">Total: ${fmt(total)}</p><button class="btn" onclick="cart=[];save();renderCart();toast('🎉 Order placed! Pay on delivery.')">Checkout — pay on delivery →</button>`}
function qty(k,d){const c=cart.find(x=>x.key===k);c.qty+=d;if(c.qty<1)cart=cart.filter(x=>x.key!==k);save();renderCart()}
function go(v){document.querySelectorAll('.view').forEach(x=>x.classList.add('hidden'));
$('#view-'+v).classList.remove('hidden');if(v==='cart')renderCart();if(v==='collection')renderCollection();window.scrollTo(0,0)}
function route(){const h=location.hash.replace('#','')||'home';
go(['home','collection','cart','contact'].includes(h)?h:h==='lookbook'?'home':'home');
if(h==='lookbook')setTimeout(()=>$('#lookbook').scrollIntoView(),50)}
window.addEventListener('hashchange',route);
renderHome();renderCollection();save();route();
