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
function save(){localStorage.setItem("smartcart-products",JSON.stringify(products));localStorage.setItem("smartcart-stores",JSON.stringify(enabled));}
function renderStores(){$("#stores").innerHTML=storeData.map(s=>`<label class="store"><input type="checkbox" data-store="${s.name}" ${enabled.includes(s.name)?"checked":""}><span>${s.name}</span></label>`).join("");}
function render(){ $("#count").textContent=products.length+" item"+(products.length===1?"":"s"); if(!products.length){$("#items").innerHTML='<div class="empty">Your list is empty. Search for a product to get started.</div>';return;} $("#items").innerHTML=products.map((p,i)=>`<article class="item"><div class="item-top"><div class="item-name">${escapeHtml(p)}</div><button class="remove" data-remove="${i}">Remove</button></div><div class="store-actions">${storeData.filter(s=>enabled.includes(s.name)).map(s=>`<a class="store-link" href="${s.url(p)}" target="_blank" rel="noopener">Search ${s.name} ↗</a>`).join("")}</div></article>`).join("");}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();const q=$("#productInput").value.trim();if(!q)return;if(!products.some(x=>x.toLowerCase()===q.toLowerCase()))products.unshift(q);save();render();$("#productInput").value="";});
$("#items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){products.splice(Number(b.dataset.remove),1);save();render();}});
$("#stores").addEventListener("change",e=>{const c=e.target.closest("[data-store]");if(!c)return;enabled=c.checked?[...enabled,c.dataset.store]:enabled.filter(x=>x!==c.dataset.store);save();render();});
renderStores();render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
