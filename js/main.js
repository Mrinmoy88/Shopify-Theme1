// ============ PRODUCT DATA ============
const PRODUCTS = [
  {handle:"linen-throw-pillow",title:"Hand-Loomed Linen Pillow",price:78,category:"Living",image:"https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=900",images:["https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=1200","https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200","https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200"],desc:"Crafted from European flax linen and woven by master artisans in Portugal. Soft, breathable, and timeless.",sizes:["18×18","20×20","22×22"],colors:["Natural","Slate","Ochre"]},
  {handle:"ceramic-vase-set",title:"Stoneware Vase, Set of 3",price:142,category:"Decor",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900",images:["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=1200","https://images.unsplash.com/photo-1612196808214-b40b3f3ea6f5?w=1200","https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=1200"],desc:"A trio of hand-thrown stoneware vases finished with a matte glaze. No two are alike.",sizes:["Small","Medium","Large Set"],colors:["Bone","Sand","Charcoal"]},
  {handle:"oak-serving-board",title:"Live-Edge Oak Board",price:96,category:"Kitchen",image:"https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=900",images:["https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1200","https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200","https://images.unsplash.com/photo-1601565415267-723855efcde2?w=1200"],desc:"Sustainably harvested European oak, hand-finished with food-safe beeswax. Each piece honors the wood's natural edge.",sizes:["Medium","Large","X-Large"],colors:["Natural Oak"]},
  {handle:"merino-throw",title:"Merino Wool Throw",price:198,category:"Living",image:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=900",images:["https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200","https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200"],desc:"Pure merino wool throw woven on a heritage loom. The everyday luxury for cooler evenings.",sizes:["50×60","60×80"],colors:["Oat","Camel","Forest"]},
  {handle:"brass-candleholder",title:"Cast Brass Candleholder",price:64,category:"Decor",image:"https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=900",images:["https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200","https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200","https://images.unsplash.com/photo-1601565415267-723855efcde2?w=1200"],desc:"Solid cast brass with a hand-burnished finish. Develops a beautiful patina with time.",sizes:["Single","Pair"],colors:["Brass","Antique"]},
  {handle:"stoneware-mug-set",title:"Stoneware Mug, Set of 4",price:88,category:"Kitchen",image:"https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=900",images:["https://images.unsplash.com/photo-1602874801006-bd3e1b6c8a16?w=1200","https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200","https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200"],desc:"Wheel-thrown by potters in Stoke-on-Trent. Comfortable in the hand, generous in volume.",sizes:["Set of 4"],colors:["Cream","Slate","Olive"]}
];

// ============ CART ============
const CART_KEY = "atelier_cart";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return[]}}
function setCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));renderCartCount();renderCart()}
function addToCart(item){
  const cart=getCart();
  const key=`${item.handle}|${item.size||""}|${item.color||""}|${item.customImage?"custom":""}`;
  const existing=cart.find(x=>x._key===key);
  if(existing) existing.qty+=item.qty;
  else cart.push({...item,_key:key});
  setCart(cart);
  openDrawer("cart");
}
function removeFromCart(key){setCart(getCart().filter(x=>x._key!==key))}
function updateQty(key,delta){
  const c=getCart();const it=c.find(x=>x._key===key);if(!it)return;
  it.qty=Math.max(1,it.qty+delta);setCart(c);
}
function cartTotal(){return getCart().reduce((s,x)=>s+x.price*x.qty,0)}
function renderCartCount(){
  const n=getCart().reduce((s,x)=>s+x.qty,0);
  document.querySelectorAll(".cart-count").forEach(el=>{
    el.textContent=n;el.style.display=n?"flex":"none";
  });
}
function renderCart(){
  const body=document.getElementById("cart-body");if(!body)return;
  const cart=getCart();
  if(!cart.length){body.innerHTML='<div class="empty">Your cart is empty.<br><br><a href="shop.html" class="btn btn-outline">Continue shopping</a></div>';document.getElementById("cart-foot").style.display="none";return}
  document.getElementById("cart-foot").style.display="block";
  body.innerHTML=cart.map(x=>`
    <div class="cart-line">
      <img src="${x.image}" alt="${x.title}">
      <div class="info">
        <div class="name">${x.title}</div>
        <div class="meta">${x.size||""} ${x.color?" · "+x.color:""}</div>
        ${x.customImage?'<div class="custom">✓ Custom image attached</div>':''}
        <div class="qty">
          <button onclick="updateQty('${x._key}',-1)">−</button>
          <span>${x.qty}</span>
          <button onclick="updateQty('${x._key}',1)">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <div>$${(x.price*x.qty).toFixed(0)}</div>
        <button onclick="removeFromCart('${x._key}')" style="color:#999;font-size:.8rem;margin-top:.5rem">Remove</button>
      </div>
    </div>`).join("");
  document.getElementById("cart-subtotal").textContent="$"+cartTotal().toFixed(0);
}

// ============ DRAWER ============
function openDrawer(name){
  document.getElementById(name+"-drawer")?.classList.add("open");
  document.getElementById("drawer-backdrop").classList.add("open");
  document.body.style.overflow="hidden";
}
function closeDrawer(){
  document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));
  document.getElementById("drawer-backdrop").classList.remove("open");
  document.body.style.overflow="";
}

// ============ CHECKOUT ============
function submitCheckout(e){
  e.preventDefault();
  alert("Thank you! Your order has been placed.\n\nIn a live Shopify store, this would redirect to secure checkout.");
  localStorage.removeItem(CART_KEY);
  renderCartCount();renderCart();closeDrawer();
}

// ============ MOBILE NAV ============
function toggleNav(){document.querySelector(".nav").classList.toggle("open")}

// ============ NEWSLETTER ============
function subscribe(e){e.preventDefault();alert("Thanks for subscribing!");e.target.reset()}

// ============ INIT ============
document.addEventListener("DOMContentLoaded",()=>{renderCartCount();renderCart()});
