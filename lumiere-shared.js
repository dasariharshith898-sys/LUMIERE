// ════════════════════════════════════════════════
//  LUMIÈRE — Shared State & Utilities
//  Uses localStorage for cross-page persistence
// ════════════════════════════════════════════════

// ════════ STATIC DATA ════════
const PRODUCTS = [
  {id:1,name:"Rose Glow Serum",category:"Serums",price:48,stock:24,rating:4.8,reviews:142,featured:true,isNew:true,skinType:["All","Sensitive"],description:"A luxurious rose-infused serum delivering intense radiance and hydration. Formulated with 20% rosehip oil, niacinamide, and hyaluronic acid.",ingredients:"Rosa Canina Fruit Oil, Niacinamide, Sodium Hyaluronate, Vitamin E",image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",salesCount:892},
  {id:2,name:"Hydra Boost Moisturizer",category:"Moisturizers",price:52,stock:18,rating:4.7,reviews:98,featured:true,isNew:false,skinType:["Dry","Normal"],description:"Rich, velvety moisturizer delivering 72-hour hydration. Contains ceramides, shea butter, and a proprietary moisture-lock complex.",ingredients:"Ceramide NP, Butyrospermum Parkii, Glycerin, Panthenol",image:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80",salesCount:654},
  {id:3,name:"SPF 50 Daily Shield",category:"Sunscreen",price:35,stock:42,rating:4.6,reviews:215,featured:true,isNew:false,skinType:["All"],description:"Lightweight invisible broad-spectrum SPF 50 protecting against UVA/UVB rays. Non-greasy formula with a silky finish.",ingredients:"Zinc Oxide, Titanium Dioxide, Niacinamide, Aloe Vera",image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80",salesCount:1203},
  {id:4,name:"Velvet Lip Treatment",category:"Lip Care",price:28,stock:56,rating:4.9,reviews:87,featured:false,isNew:true,skinType:["All"],description:"A sumptuous lip treatment that plumps, smooths, and deeply nourishes. Infused with vitamin E and precious rose oil.",ingredients:"Ricinus Communis Seed Oil, Rosa Damascena Flower Oil, Tocopherol",image:"https://images.unsplash.com/photo-1586495777744-4e6232bf2176?w=600&q=80",salesCount:445},
  {id:5,name:"Brightening Eye Cream",category:"Eye Cream",price:44,stock:9,rating:4.5,reviews:63,featured:true,isNew:false,skinType:["All","Mature"],description:"Target dark circles, puffiness and fine lines with this potent eye treatment. Caffeine, retinol and peptides work synergistically.",ingredients:"Caffeine, Retinyl Palmitate, Palmitoyl Pentapeptide-4, Arnica",image:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",salesCount:332},
  {id:6,name:"Gentle Foaming Cleanser",category:"Face Wash",price:30,stock:38,rating:4.6,reviews:178,featured:false,isNew:false,skinType:["All","Sensitive"],description:"A cloud-soft foam cleanser that melts away makeup and impurities without stripping the skin barrier.",ingredients:"Sodium Cocoyl Glutamate, Aloe Barbadensis, Panthenol, Centella Asiatica",image:"https://images.unsplash.com/photo-1556228994-d3b9053d1b54?w=600&q=80",salesCount:789},
  {id:7,name:"Vitamin C Radiance Serum",category:"Serums",price:65,stock:20,rating:4.8,reviews:201,featured:true,isNew:false,skinType:["All","Oily"],description:"15% stable Vitamin C serum that visibly brightens, evens skin tone, and boosts collagen. Results visible in 4 weeks.",ingredients:"Ascorbyl Glucoside, Ferulic Acid, Vitamin E, Hyaluronic Acid",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80",salesCount:987},
  {id:8,name:"Overnight Repair Mask",category:"Moisturizers",price:58,stock:7,rating:4.7,reviews:74,featured:false,isNew:true,skinType:["Dry","Mature"],description:"A rich sleep mask that works overnight to repair, regenerate and restore luminosity. Wake up to transformed skin.",ingredients:"Retinol, Bakuchiol, Ceramides, Squalane, Peptide Complex",image:"https://images.unsplash.com/photo-1631390159458-1e94e6a2de9a?w=600&q=80",salesCount:256},
  {id:9,name:"Tinted Mineral SPF",category:"Sunscreen",price:42,stock:31,rating:4.4,reviews:93,featured:false,isNew:false,skinType:["All"],description:"Buildable tinted mineral sunscreen providing SPF 45 coverage while evening skin tone naturally.",ingredients:"Zinc Oxide 15%, Iron Oxides, Titanium Dioxide, Jojoba Oil",image:"https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&q=80",salesCount:412},
  {id:10,name:"Plumping Lip Gloss",category:"Lip Care",price:22,stock:67,rating:4.8,reviews:128,featured:true,isNew:true,skinType:["All"],description:"Non-sticky plumping gloss with peptides and hyaluronic acid for a visibly fuller, juicier pout.",ingredients:"Hyaluronic Acid, Palmitoyl Tripeptide-38, Vitamin E, Castor Oil",image:"https://images.unsplash.com/photo-1617897903246-719242758050?w=600&q=80",salesCount:678},
  {id:11,name:"Retinol Night Serum",category:"Serums",price:72,stock:9,rating:4.9,reviews:156,featured:true,isNew:false,skinType:["Normal","Mature","Oily"],description:"Clinical-strength 0.5% retinol serum encapsulated for overnight skin renewal. Reduces fine lines 40% in 8 weeks.",ingredients:"Encapsulated Retinol 0.5%, Bakuchiol, Peptides, Squalane",image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",salesCount:543},
  {id:12,name:"Soothing Aloe Cleanser",category:"Face Wash",price:26,stock:44,rating:4.5,reviews:89,featured:false,isNew:false,skinType:["Sensitive","Dry"],description:"Ultra-gentle gel cleanser with organic aloe vera and oat extract for a calming, barrier-safe cleanse.",ingredients:"Aloe Barbadensis Leaf Juice, Avena Sativa Kernel Extract, Allantoin, Glycerin",image:"https://images.unsplash.com/photo-1556228994-d3b9053d1b54?w=600&q=80",salesCount:367}
];
const CATEGORIES = ["All","Serums","Moisturizers","Sunscreen","Lip Care","Eye Cream","Face Wash"];
const CAT_CLASSES = {"Serums":"cat-serums","Moisturizers":"cat-moisturizers","Sunscreen":"cat-sunscreen","Lip Care":"cat-lipcare","Eye Cream":"cat-eyecream","Face Wash":"cat-facewash"};
const CAT_EMOJIS  = {"Serums":"✨","Moisturizers":"💧","Sunscreen":"☀️","Lip Care":"💋","Eye Cream":"👁️","Face Wash":"🌸"};
const CAT_DESCS   = {"Serums":"Potent Actives","Moisturizers":"Deep Hydration","Sunscreen":"SPF Protection","Lip Care":"Lush Lips","Eye Cream":"Bright Eyes","Face Wash":"Clean Glow"};
const SKIN_TYPES  = ["All","Dry","Oily","Normal","Sensitive","Mature","Combination"];
const COUPONS_DEFAULT = [{code:"GLOW20",discount:20,active:true},{code:"LUMIERE15",discount:15,active:true},{code:"WELCOME10",discount:10,active:true},{code:"VIP30",discount:30,active:true}];
const LOYALTY_TIERS   = [{name:"Pearl",min:0,max:499,emoji:"🤍",mult:1},{name:"Rose Gold",min:500,max:1499,emoji:"🌹",mult:1.5},{name:"Diamond",min:1500,max:Infinity,emoji:"💎",mult:2}];
const SOCIAL_PROOFS   = [{name:"Sofia M.",text:"just bought Vitamin C Radiance Serum 🌟"},{name:"Emma L.",text:"added Rose Glow Serum to her cart ✨"},{name:"Priya K.",text:"just purchased Retinol Night Serum 💫"},{name:"Isabella R.",text:"bought Hydra Boost Moisturizer 🌸"},{name:"Mei L.",text:"just got the Velvet Lip Treatment 💋"}];
const TESTIMONIALS    = [{text:"Lumière has completely transformed my routine. The Rose Glow Serum is liquid gold — my skin has never looked so radiant.",name:"Alexandra Chen",role:"Beauty Editor",rating:5},{text:"I've tried everything on the market. Nothing compares to the Retinol Night Serum. Results visible within a week!",name:"Isabella Rossi",role:"Skincare Enthusiast",rating:5},{text:"Clinically sound formulations with luxury sensory experiences. I recommend Lumière to all my patients with confidence.",name:"Dr. Priya Sharma",role:"Dermatologist",rating:5},{text:"On set, my skin needs to perform. The Vitamin C Serum has become my non-negotiable. Absolute perfection.",name:"Sophie Martin",role:"Model",rating:5}];
const MOCK_ORDERS     = [{id:"LUM-00124",date:"2024-01-15",status:"Delivered",items:[{name:"Rose Glow Serum",qty:1,price:48},{name:"Velvet Lip Treatment",qty:2,price:28}],total:104,tracking:"TRK123456"},{id:"LUM-00098",date:"2023-12-28",status:"Delivered",items:[{name:"Vitamin C Radiance Serum",qty:1,price:65}],total:65,tracking:"TRK789012"}];
const CHAT_REPLIES    = ["I'd love to help! What's your skin type so I can recommend the best product?","Great choice! That product has incredible reviews 🌟","You can track your order in the Order History section.","Our serums work beautifully in both morning and evening routines!","We offer free shipping on orders over $75!"];
const SHIP_OPTS       = [{id:"std",name:"Standard Shipping",days:"5–7 business days",price:0},{id:"exp",name:"Express Shipping",days:"2–3 business days",price:12},{id:"ovn",name:"Overnight Delivery",days:"Next business day",price:24}];

// ════════ LOCALSTORAGE STATE ════════
function getState(key, def) {
  try { const v = localStorage.getItem('lum_'+key); return v ? JSON.parse(v) : def; } catch(e){ return def; }
}
function setState(key, val) {
  try { localStorage.setItem('lum_'+key, JSON.stringify(val)); } catch(e){}
}

// Live accessors
function getCart()     { return getState('cart', []); }
function setCart(v)    { setState('cart', v); updateCartBadge(); }
function getWishlist() { return getState('wishlist', []); }
function setWishlist(v){ setState('wishlist', v); updateWishBadge(); }
function getUser()     { return getState('user', null); }
function setUser(v)    { setState('user', v); }
function getUsers()    { return getState('users', [{id:1,name:"Demo User",email:"demo@lumiere.com",password:"password123",points:350,addresses:[],referralCode:"LUMDEMO01"}]); }
function setUsers(v)   { setState('users', v); }
function getOrders()   { return getState('orders', []); }
function setOrders(v)  { setState('orders', v); }
function getProducts() { return getState('products', JSON.parse(JSON.stringify(PRODUCTS))); }
function setProducts(v){ setState('products', v); }
function getCoupons()  { return getState('coupons', COUPONS_DEFAULT); }
function setCoupons(v) { setState('coupons', v); }
function getTheme()    { return getState('theme', 'light'); }
function setTheme(v)   { setState('theme', v); }
function getDiscount() { return getState('discount', 0); }
function setDiscount(v){ setState('discount', v); }

// ════════ UTILS ════════
const $   = id => document.getElementById(id);
const fmt = p => `$${Number(p).toFixed(2)}`;
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const tier  = pts => LOYALTY_TIERS.find(t=>pts>=t.min&&pts<=t.max)||LOYALTY_TIERS[0];
const genId = () => "LUM-" + (Math.floor(Math.random()*90000)+10000);
const highlight = (text, q) => {
  if(!q) return esc(text);
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if(i<0) return esc(text);
  return esc(text.slice(0,i))+'<mark>'+esc(text.slice(i,i+q.length))+'</mark>'+esc(text.slice(i+q.length));
};

// ════════ THEME ════════
function applyTheme() {
  const theme = getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  const moon = $('icon-moon'), sun = $('icon-sun');
  if(moon) moon.style.display = theme === 'dark' ? 'none' : 'block';
  if(sun)  sun.style.display  = theme === 'dark' ? 'block' : 'none';
}
function toggleDark() {
  const t = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(t);
  applyTheme();
}

// ════════ CART ════════
function addToCart(id, qty=1) {
  const products = getProducts();
  const p = products.find(x=>x.id===id); if(!p) return;
  const cart = getCart();
  const ex = cart.find(i=>i.id===id);
  if(ex) ex.qty += qty; else cart.push({...p, qty});
  setCart(cart);
  const btn = document.querySelector(`[data-cart-id="${id}"]`);
  if(btn){ btn.textContent = "✓ Added"; btn.classList.add("added"); btn.classList.remove("btn-primary"); }
}
function removeFromCart(id) {
  setCart(getCart().filter(i=>i.id!==id));
  renderCartDrawer();
}
function updateQty(id, qty) {
  if(qty<=0){ removeFromCart(id); return; }
  const cart = getCart();
  const i = cart.find(x=>x.id===id);
  if(i){ i.qty=qty; setCart(cart); }
  renderCartDrawer();
}
function cartSubtotal() { return getCart().reduce((s,i)=>s+i.price*i.qty,0); }
function updateCartBadge() {
  const n = getCart().reduce((s,i)=>s+i.qty,0);
  const b = $('cart-badge'); if(!b) return;
  b.style.display = n>0?"flex":"none"; b.textContent=n;
}
function updateWishBadge() {
  const n = getWishlist().length;
  const b = $('wish-badge'); if(!b) return;
  b.style.display = n>0?"flex":"none"; b.textContent=n;
}
function openCart()  { $("cart-overlay")?.classList.add("open"); $("cart-drawer")?.classList.add("open"); renderCartDrawer(); }
function closeCart() { $("cart-overlay")?.classList.remove("open"); $("cart-drawer")?.classList.remove("open"); }

function renderCartDrawer() {
  const cart = getCart();
  const list = $("cart-items-list"), footer = $("cart-footer");
  if(!list) return;
  $("cart-count-label").textContent = `(${cart.length})`;
  if(cart.length===0){
    list.innerHTML=`<div class="cart-empty"><div style="font-size:48px;margin-bottom:14px">🛒</div><p style="font-family:'Cormorant Garamond',serif;font-size:20px">Your cart is empty</p></div>`;
    footer.innerHTML=""; return;
  }
  list.innerHTML = cart.map(item=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${esc(item.name)}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${esc(item.name)}</div>
        <div class="cart-item-cat">${esc(item.category)}</div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="updateQty(${item.id},${item.qty-1})">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id},${item.qty+1})">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <div style="font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:600">${fmt(item.price*item.qty)}</div>
        <button onclick="removeFromCart(${item.id})" style="background:none;border:none;cursor:pointer;color:var(--text-3);font-size:18px" title="Remove">×</button>
      </div>
    </div>`).join("");
  const sub = cartSubtotal(), disc = getDiscount(), discAmt = sub*(disc/100);
  footer.innerHTML = `
    <div class="coupon-row">
      <input class="input-field" id="coupon-in" placeholder="Coupon code…" style="flex:1;padding:9px 12px;font-size:12px"/>
      <button class="btn btn-accent" style="padding:9px 16px;font-size:10px" onclick="applyCoupon()">Apply</button>
    </div>
    <div id="coupon-msg" class="coupon-msg"></div>
    <div class="cart-subtotal"><span>Subtotal</span><span>${fmt(sub)}</span></div>
    ${disc>0?`<div class="cart-subtotal" style="color:var(--success)"><span>Discount (${disc}%)</span><span>−${fmt(discAmt)}</span></div>`:""}
    <div class="cart-total"><span>Total</span><span>${fmt(sub-discAmt)}</span></div>
    <button class="btn btn-primary" style="width:100%;margin-top:14px;padding:14px" onclick="goCheckout()"><span>Proceed to Checkout</span></button>`;
}
function goCheckout() { closeCart(); window.location.href='lumiere-cart.html'; }

function applyCoupon() {
  const code = $("coupon-in").value.toUpperCase();
  const coupons = getCoupons();
  const cp = coupons.find(c=>c.code===code&&c.active);
  const msg = $("coupon-msg");
  if(cp){ setDiscount(cp.discount); msg.style.color="var(--success)"; msg.textContent=`✓ ${cp.discount}% discount applied!`; }
  else  { setDiscount(0); msg.style.color="var(--danger)"; msg.textContent="Invalid or inactive coupon code"; }
  renderCartDrawer();
}

// ════════ WISHLIST ════════
function toggleWishlist(id) {
  let wishlist = getWishlist();
  if(wishlist.includes(id)) wishlist = wishlist.filter(x=>x!==id);
  else wishlist.push(id);
  setWishlist(wishlist);
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(b=>{
    b.classList.toggle("active", wishlist.includes(id));
    b.innerHTML = wishlist.includes(id)
      ? `<svg width="15" height="15" fill="var(--danger)" stroke="var(--danger)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`
      : `<svg width="15" height="15" fill="none" stroke="var(--text)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`;
  });
  updateWishBadge();
}

// ════════ PRODUCT CARD ════════
let modalReviews = {};
let reviewRatings = {};

function productCard(p) {
  const cart = getCart();
  const wishlist = getWishlist();
  const inCart = cart.some(i=>i.id===p.id);
  const inWish = wishlist.includes(p.id);
  const isLow  = p.stock < 10;
  return `
  <div class="product-card card-3d" data-id="${p.id}">
    <div class="product-badges">
      ${p.isNew?'<span class="badge badge-new">New</span>':""}
      ${p.salesCount>800?'<span class="badge badge-best">Best Seller</span>':""}
      ${isLow?'<span class="badge badge-low">Low Stock</span>':""}
    </div>
    <button class="wishlist-btn wish-btn ${inWish?"active":""}" data-id="${p.id}" onclick="event.stopPropagation();toggleWishlist(${p.id})">
      ${inWish
        ?`<svg width="15" height="15" fill="var(--danger)" stroke="var(--danger)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`
        :`<svg width="15" height="15" fill="none" stroke="var(--text)" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`}
    </button>
    <div class="product-img-wrap" onclick="openModal(${p.id})">
      <img src="${p.image}" alt="${esc(p.name)}" loading="lazy"/>
    </div>
    <div class="product-meta">
      <div class="product-cat">${esc(p.category)}</div>
      <div class="product-name" onclick="openModal(${p.id})">${esc(p.name)}</div>
      <div class="product-row">
        <span class="product-stars">${"★".repeat(Math.floor(p.rating))}</span>
        <span class="product-reviews">(${p.reviews})</span>
        <span class="product-price">${fmt(p.price)}</span>
      </div>
      <button class="btn add-btn ${inCart?"added":""}" data-cart-id="${p.id}" onclick="addToCart(${p.id})">${inCart?"✓ Added":"Add to Cart"}</button>
    </div>
  </div>`;
}

// 3D tilt on product cards
document.addEventListener("mousemove", e=>{
  document.querySelectorAll(".card-3d").forEach(card=>{
    const rect = card.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom){
      card.style.transform="perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)"; return;
    }
    const x=(e.clientX-rect.left)/rect.width-0.5;
    const y=(e.clientY-rect.top)/rect.height-0.5;
    card.style.transform=`perspective(1000px) rotateX(${-y*13}deg) rotateY(${x*13}deg) translateZ(12px)`;
  });
});

// ════════ PRODUCT MODAL ════════
function openModal(id) {
  const products = getProducts();
  const p = products.find(x=>x.id===id); if(!p) return;
  $("modal-overlay").classList.add("open");
  $("modal-img").src = p.image;
  if(!modalReviews[id]) modalReviews[id]=[
    {name:"Emma L.",rating:5,text:"Absolutely transformative! My skin has never looked better.",date:"2024-01-10"},
    {name:"Sofia M.",rating:4,text:"Love this product, noticed results within 2 weeks.",date:"2024-01-05"}
  ];
  if(!reviewRatings[id]) reviewRatings[id]=5;
  const cart=getCart(); const inCart=cart.some(i=>i.id===p.id);
  $("modal-info").innerHTML=`
    <button class="modal-close" onclick="closeModal()">
      <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    <div class="label-sm" style="margin-bottom:7px">${esc(p.category)}</div>
    <h2 style="font-size:26px;margin-bottom:8px">${esc(p.name)}</h2>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
      <span style="color:var(--star)">${"★".repeat(Math.floor(p.rating))}</span>
      <span class="body-sm">(${p.reviews} reviews)</span>
    </div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:var(--accent);margin-bottom:16px">${fmt(p.price)}</div>
    <div class="tab-row">
      <button class="tab-btn active" onclick="switchModalTab(this,'desc-${id}')">Description</button>
      <button class="tab-btn" onclick="switchModalTab(this,'ingr-${id}')">Ingredients</button>
    </div>
    <div id="desc-${id}" style="font-size:13px;line-height:1.85;color:var(--text-2);margin-bottom:16px">${esc(p.description)}</div>
    <div id="ingr-${id}" style="font-size:13px;line-height:1.85;color:var(--text-2);margin-bottom:16px;display:none">${esc(p.ingredients)}</div>
    <div style="margin-bottom:16px">${p.skinType.map(s=>`<span class="skin-tag">${esc(s)} Skin</span>`).join("")}</div>
    <div class="qty-row">
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="modalQtyChange(-1,${id})">−</button>
        <span class="qty-val" id="modal-qty-${id}">1</span>
        <button class="qty-btn" onclick="modalQtyChange(1,${id})">+</button>
      </div>
      <button class="btn add-btn ${inCart?"added":""}" style="flex:1" data-cart-id="${id}" onclick="addToCart(${id},+$('modal-qty-${id}').textContent);closeModal()"><span>${inCart?"✓ In Cart":"Add to Cart"}</span></button>
    </div>
    <div style="font-size:11px;color:var(--text-3)">${p.stock<10?`⚠️ Only ${p.stock} left`:`✓ In stock (${p.stock} units)`}</div>`;
  $("modal-reviews-section").innerHTML=`
    <h3 style="font-size:20px;margin-bottom:14px">Customer Reviews</h3>
    <div style="background:var(--input-bg);border-radius:4px;padding:14px;margin-bottom:18px">
      <div style="font-size:10px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;font-weight:700;color:var(--text-3)">Write a Review</div>
      <div class="review-stars-input" id="review-stars-${id}">${[1,2,3,4,5].map(n=>`<span class="r-star ${n<=reviewRatings[id]?"lit":""}" onclick="setReviewRating(${id},${n})" data-star="${n}">★</span>`).join("")}</div>
      <textarea id="review-text-${id}" placeholder="Share your experience…" style="width:100%;min-height:64px;background:transparent;border:1px solid var(--border-2);border-radius:4px;padding:10px;font-family:'DM Sans',sans-serif;font-size:13px;color:var(--text);resize:none;outline:none;margin-bottom:8px"></textarea>
      <button class="btn btn-accent" style="padding:8px 20px;font-size:10px" onclick="submitReview(${id})">Submit Review</button>
    </div>
    <div id="reviews-list-${id}">${(modalReviews[id]||[]).map(r=>`
      <div class="review-card">
        <div class="review-head"><span class="review-name">${esc(r.name)}</span><span class="review-date">${esc(r.date)}</span></div>
        <div class="review-s">${"★".repeat(r.rating)}</div>
        <p style="font-size:13px;line-height:1.7;color:var(--text-2)">${esc(r.text)}</p>
      </div>`).join("")}</div>`;
}
function closeModal() { $("modal-overlay")?.classList.remove("open"); }
function switchModalTab(btn, showId){
  const parent = btn.closest(".modal-info-side");
  parent.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  const prodId = showId.split("-").pop();
  $("desc-"+prodId).style.display = showId.startsWith("desc") ? "block":"none";
  $("ingr-"+prodId).style.display = showId.startsWith("ingr") ? "block":"none";
}
function modalQtyChange(delta, id){
  const el = $("modal-qty-"+id); if(!el) return;
  el.textContent = Math.max(1, +el.textContent+delta);
}
function setReviewRating(id, n){
  reviewRatings[id]=n;
  document.querySelectorAll(`#review-stars-${id} .r-star`).forEach(s=>s.classList.toggle("lit", +s.dataset.star<=n));
}
function submitReview(id){
  const text = $("review-text-"+id).value.trim(); if(!text) return;
  if(!modalReviews[id]) modalReviews[id]=[];
  const user = getUser();
  modalReviews[id].unshift({name:user?.name||"Anonymous",rating:reviewRatings[id]||5,text,date:new Date().toISOString().split("T")[0]});
  $("review-text-"+id).value="";
  $("reviews-list-"+id).innerHTML = modalReviews[id].map(r=>`
    <div class="review-card">
      <div class="review-head"><span class="review-name">${esc(r.name)}</span><span class="review-date">${esc(r.date)}</span></div>
      <div class="review-s">${"★".repeat(r.rating)}</div>
      <p style="font-size:13px;line-height:1.7;color:var(--text-2)">${esc(r.text)}</p>
    </div>`).join("");
}

// ════════ SEARCH ════════
let searchQuery = "";
function onSearch(q) {
  searchQuery = q;
  const clear = $("search-clear"); if(clear) clear.style.display = q?"block":"none";
  const dd = $("search-dropdown"); if(!dd) return;
  const products = getProducts();
  if(q.length<2){ dd.style.display="none"; return; }
  const res = products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.category.toLowerCase().includes(q.toLowerCase())).slice(0,7);
  if(!res.length){ dd.style.display="none"; return; }
  dd.style.display="block";
  dd.innerHTML = res.map(p=>`
    <div class="search-item" onclick="openModal(${p.id});clearSearch()">
      <img src="${p.image}" alt="${esc(p.name)}"/>
      <div>
        <div class="search-item-name">${highlight(p.name,q)}</div>
        <div class="search-item-cat">${esc(p.category)} · ${fmt(p.price)}</div>
      </div>
    </div>`).join("")+`<div class="search-footer" onclick="doSearchPage('${esc(q)}')">View all results for "${esc(q)}" →</div>`;
}
function clearSearch() {
  const si = $("search-input"); if(si) si.value="";
  const dd = $("search-dropdown"); if(dd) dd.style.display="none";
  const sc = $("search-clear"); if(sc) sc.style.display="none";
  searchQuery="";
}
function doSearchPage(q) {
  clearSearch();
  localStorage.setItem('lum_search_query', q);
  window.location.href = 'lumiere-shop.html?search='+encodeURIComponent(q);
}
document.addEventListener("click", e=>{ if(!e.target.closest(".search-wrap")) { const dd=$("search-dropdown"); if(dd) dd.style.display="none"; } });

// ════════ AUTH MENU ════════
function updateUserMenu() {
  const user = getUser();
  const name = $("user-menu-name"), items = $("user-menu-items"); if(!items) return;
  if(user){
    if(name){ name.textContent=user.name; name.style.display="block"; }
    items.innerHTML=`
      <button onclick="location.href='lumiere-account.html'" style="width:100%;padding:10px 16px;background:none;border:none;cursor:pointer;text-align:left;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif" onmouseenter="this.style.background='var(--bg-2)'" onmouseleave="this.style.background='none'">My Account</button>
      <button onclick="location.href='lumiere-account.html?tab=orders'" style="width:100%;padding:10px 16px;background:none;border:none;cursor:pointer;text-align:left;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif" onmouseenter="this.style.background='var(--bg-2)'" onmouseleave="this.style.background='none'">Order History</button>
      <button onclick="location.href='lumiere-account.html?tab=loyalty'" style="width:100%;padding:10px 16px;background:none;border:none;cursor:pointer;text-align:left;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif" onmouseenter="this.style.background='var(--bg-2)'" onmouseleave="this.style.background='none'">Loyalty Points</button>
      <button onclick="signOut()" style="width:100%;padding:10px 16px;background:none;border:none;cursor:pointer;text-align:left;font-size:13px;color:var(--danger);font-family:'DM Sans',sans-serif;border-top:1px solid var(--border)">Sign Out</button>`;
  } else {
    if(name) name.style.display="none";
    items.innerHTML=`<button onclick="location.href='lumiere-account.html'" style="width:100%;padding:12px 16px;background:none;border:none;cursor:pointer;text-align:left;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif">Sign In</button>`;
  }
}
function toggleUserMenu() { const m=$("user-menu"); if(m) m.style.display=m.style.display==="block"?"none":"block"; }
function closeUserMenu()  { const m=$("user-menu"); if(m) m.style.display="none"; }
function signOut() { setUser(null); updateUserMenu(); closeUserMenu(); location.href='lumiere-home.html'; }
document.addEventListener("click", e=>{ if(!e.target.closest("#user-btn")&&!e.target.closest("#user-menu")) closeUserMenu(); });

// ════════ MOBILE MENU ════════
function toggleMobileMenu() { $("mobile-menu")?.classList.toggle("open"); }
function closeMobileMenu()  { $("mobile-menu")?.classList.remove("open"); }

// ════════ SOCIAL PROOF ════════
let spIdx=0, spTimer;
function showSocialProof(){
  const sp=$("social-proof"); if(!sp) return;
  const d=SOCIAL_PROOFS[spIdx];
  $("sp-avatar").textContent=d.name[0];
  $("sp-text").textContent=`${d.name} ${d.text}`;
  sp.style.display="block"; sp.style.animation="socialAnim 4.5s ease forwards";
  spIdx=(spIdx+1)%SOCIAL_PROOFS.length;
  setTimeout(()=>{ sp.style.display="none"; clearTimeout(spTimer); spTimer=setTimeout(showSocialProof,6000); },4500);
}
function hideSocialProof(){ $("social-proof").style.display="none"; clearTimeout(spTimer); }

// ════════ EXIT POPUP ════════
let exitShown = false;
document.addEventListener("mouseleave", e=>{
  if(e.clientY<10 && !exitShown){ exitShown=true; $("exit-popup")?.classList.add("open"); }
});
function closeExitPopup(){ $("exit-popup")?.classList.remove("open"); }

// ════════ CHAT ════════
let chatOpen=false;
function toggleChat(){
  chatOpen=!chatOpen;
  $("chat-window")?.classList.toggle("open",chatOpen);
  if(chatOpen && $("chat-msgs") && !$("chat-msgs").children.length) addChatMsg("bot","Hi! Welcome to Lumière! 🌿 How can I help you today?");
}
function addChatMsg(from,text){
  const d=document.createElement("div"); d.className=`chat-msg ${from}`;
  d.innerHTML=`<div class="chat-bubble ${from}">${esc(text)}</div>`;
  $("chat-msgs")?.appendChild(d);
  if($("chat-msgs")) $("chat-msgs").scrollTop=9999;
}
function sendChat(){
  const v=$("chat-in")?.value.trim(); if(!v) return;
  addChatMsg("user",v); $("chat-in").value="";
  setTimeout(()=>addChatMsg("bot",CHAT_REPLIES[Math.floor(Math.random()*CHAT_REPLIES.length)]),900);
}

// ════════ COUNTDOWN ════════
function initCountdown() {
  let cd = getState('countdown', 2*3600+37*60+22);
  function tick(){
    if(cd<=0) return; cd--;
    setState('countdown', cd);
    const h=$("c-h"), m=$("c-m"), s=$("c-s");
    if(h) h.textContent=String(Math.floor(cd/3600)).padStart(2,"0");
    if(m) m.textContent=String(Math.floor((cd%3600)/60)).padStart(2,"0");
    if(s) s.textContent=String(cd%60).padStart(2,"0");
  }
  tick(); setInterval(tick,1000);
}

// ════════ BACK TO TOP ════════
window.addEventListener("scroll", ()=>{ $("back-top")?.classList.toggle("show", window.scrollY>400); });

// ════════ SHARED NAV INIT ════════
function initSharedNav() {
  applyTheme();
  updateCartBadge();
  updateWishBadge();
  updateUserMenu();
  initCountdown();
}
