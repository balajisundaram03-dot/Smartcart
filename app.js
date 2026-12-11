const storeData=[
{name:"Amazon",url:q=>"https://www.amazon.in/s?k="+encodeURIComponent(q)},
{name:"Flipkart",url:q=>"https://www.flipkart.com/search?q="+encodeURIComponent(q)},
{name:"Zepto",url:q=>"https://www.zepto.com/search?query="+encodeURIComponent(q)},
{name:"Blinkit",url:q=>"https://blinkit.com/s/?q="+encodeURIComponent(q)},
{name:"Swiggy Instamart",url:q=>"https://www.swiggy.com/instamart/search?custom_back=true&query="+encodeURIComponent(q)},
{name:"BigBasket",url:q=>"https://www.bigbasket.com/ps/?q="+encodeURIComponent(q)},
{name:"JioMart",url:q=>"https://www.jiomart.com/search/"+encodeURIComponent(q)},
{name:"DMart Ready",url:q=>"https://www.dmart.in/search?query="+encodeURIComponent(q)}
];
const $=s=>document.querySelector(s);
let products=JSON.parse(localStorage.getItem("smartcart-products")||"[]");
let enabled=JSON.parse(localStorage.getItem("smartcart-stores")||"null")||storeData.map(s=>s.name);
let fees=JSON.parse(localStorage.getItem("smartcart-fees")||"{}");
function save(){localStorage.setItem("smartcart-products",JSON.stringify(products));localStorage.setItem("smartcart-stores",JSON.stringify(enabled));localStorage.setItem("smartcart-fees",JSON.stringify(fees));}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderStores(){$("#stores").innerHTML=storeData.map(s=>`<label class="store"><input type="checkbox" data-store="${s.name}" ${enabled.includes(s.name)?"checked":""}><span>${s.name}</span></label>`).join("");}
function render(){
 $("#count").textContent=products.length+" item"+(products.length===1?"":"s");
 if(!products.length){$("#items").innerHTML='<div class="empty">Your list is empty. Add a product above.</div>';$("#comparison").innerHTML='<div class="muted">Add products and enter store prices to compare your basket.</div>';return;}
 $("#items").innerHTML=products.map((p,i)=>`<article class="item"><div class="item-top"><div class="item-name">${esc(p.name)}</div><button class="remove" data-remove="${i}">Remove</button></div><div class="store-actions">${storeData.filter(s=>enabled.includes(s.name)).map(s=>`<a class="store-link" href="${s.url(p.name)}" target="_blank" rel="noopener">Search ${s.name} ↗</a>`).join("")}</div><div class="price-title">Enter the price you see in each store (₹)</div><div class="price-grid">${storeData.filter(s=>enabled.includes(s.name)).map(s=>`<div class="price-cell"><label>${s.name}</label><input inputmode="decimal" type="number" min="0" step="0.01" placeholder="Price" data-price="${i}|${s.name}" value="${p.prices?.[s.name]??""}"></div>`).join("")}</div></article>`).join("");
 renderComparison();
}
function renderComparison(){
 const rows=storeData.filter(s=>enabled.includes(s.name)).map(s=>{let sum=0,missing=0;products.forEach(p=>{let v=Number(p.prices?.[s.name]);if(p.prices?.[s.name]!==undefined&&p.prices[s.name]!==""&&Number.isFinite(v)&&v>0)sum+=v;else missing++;});let fee=Number(fees[s.name]||0);return {...s,sum:sum+fee,missing,fee};});
 const complete=rows.filter(r=>r.missing===0&&products.length>0).sort((a,b)=>a.sum-b.sum);const best=complete[0]?.name;
 $("#comparison").innerHTML=rows.map(r=>`<div class="total ${r.name===best?"best":""}"><div><strong>${r.name} ${r.name===best?"🏆":""}</strong><small>${r.missing?`${r.missing} product price(s) missing`:"All products priced"} · Delivery/other fee: ₹${r.fee.toFixed(2)}</small><div style="margin-top:7px"><label class="muted">Extra delivery/handling fee ₹ <input style="width:105px;padding:6px" inputmode="decimal" type="number" min="0" step="0.01" data-fee="${r.name}" value="${fees[r.name]??0}"></label></div></div><div class="amount">${r.missing?"—":"₹"+r.sum.toFixed(2)}</div></div>`).join("")+(best?`<p class="muted">Cheapest complete basket based on the prices you entered: <b>${best}</b>. Recheck final checkout charges and offers in that store.</p>`:'<p class="muted">Enter a price for every item in a store to identify the cheapest complete basket.</p>');
}
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#productInput").value.trim();if(!name)return;if(!products.some(p=>p.name.toLowerCase()===name.toLowerCase()))products.unshift({name,prices:{}});save();render();$("#productInput").value="";});
$("#items").addEventListener("click",e=>{let b=e.target.closest("[data-remove]");if(b){products.splice(Number(b.dataset.remove),1);save();render();}});
$("#items").addEventListener("change",e=>{let inp=e.target.closest("[data-price]");if(!inp)return;let [i,store]=inp.dataset.price.split("|");products[Number(i)].prices=products[Number(i)].prices||{};products[Number(i)].prices[store]=inp.value;save();renderComparison();});
$("#comparison").addEventListener("change",e=>{let inp=e.target.closest("[data-fee]");if(!inp)return;fees[inp.dataset.fee]=inp.value;save();renderComparison();});
$("#stores").addEventListener("change",e=>{let c=e.target.closest("[data-store]");if(!c)return;enabled=c.checked?[...enabled,c.dataset.store]:enabled.filter(x=>x!==c.dataset.store);save();renderStores();render();});
renderStores();render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
