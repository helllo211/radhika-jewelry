const seedProducts=[
{id:1,name:"Golden Bloom Hoops",category:"Earrings",price:499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
{id:2,name:"Everyday Pearl Drops",category:"Earrings",price:599,tag:"NEW",image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80"},
{id:3,name:"Solitaire Grace Necklace",category:"Necklaces",price:899,tag:"",image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
{id:4,name:"Dainty Layered Chain",category:"Necklaces",price:749,tag:"POPULAR",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"Golden Hour Ring",category:"Rings",price:399,tag:"",image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Classic Spark Ring",category:"Rings",price:549,tag:"",image:"https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Sculpted Gold Bracelet",category:"Bracelets",price:699,tag:"",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Pearl Charm Bracelet",category:"Bracelets",price:649,tag:"NEW",image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"}
];
let products=JSON.parse(localStorage.getItem("radhikaProducts")||"null")||seedProducts;
let cart=[];
const money=n=>(window.STORE_CONFIG?.currency||"₹")+Number(n).toLocaleString("en-IN");
const grid=document.getElementById("productGrid");
function renderProducts(category="All"){grid.innerHTML=products.filter(p=>category==="All"||p.category===category).map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div></div></article>`).join("")||"<p>No pieces in this collection yet.</p>";}
function renderCart(){document.getElementById("bagCount").textContent=cart.reduce((n,p)=>n+p.qty,0);document.getElementById("cartTotal").textContent=money(cart.reduce((n,p)=>n+p.price*p.qty,0));document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><span>${p.name} × ${p.qty}<br><b>${money(p.price*p.qty)}</b></span><button data-remove="${p.id}">Remove</button></div>`).join(""):'<p class="empty-bag">Your bag is waiting for a little sparkle.</p>';}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const old=cart.find(x=>x.id===p.id);old?old.qty++:cart.push({...p,qty:1});renderCart();});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(p=>p.id!==Number(b.dataset.remove));renderCart();}});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.category);});
const drawer=document.getElementById("cartDrawer"),backdrop=document.getElementById("cartBackdrop");
function toggleCart(open){drawer.classList.toggle("open",open);backdrop.classList.toggle("show",open);}
document.getElementById("openCart").onclick=()=>toggleCart(true);document.getElementById("closeCart").onclick=()=>toggleCart(false);backdrop.onclick=()=>toggleCart(false);
function whatsappUrl(message){const number=(window.STORE_CONFIG?.whatsappNumber||"").replace(/\D/g,"");return "https://wa.me/"+number+"?text="+encodeURIComponent(message);}
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Your bag is empty. Add a piece first!");return;}const lines=cart.map(p=>p.name+" × "+p.qty+" — "+money(p.price*p.qty)).join("\n");const total=cart.reduce((n,p)=>n+p.price*p.qty,0);window.open(whatsappUrl("Hello Radhika Jewelry! I'd like to order:\n"+lines+"\nTotal: "+money(total)),"_blank");};
document.getElementById("contactWhatsapp").href=whatsappUrl("Hello Radhika Jewelry! I'd like to know more about your collection.");
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("show");
renderProducts();renderCart();