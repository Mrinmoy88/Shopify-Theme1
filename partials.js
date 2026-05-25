// Shared header, footer, cart drawer HTML injected by include.js
window.PARTIAL_HEADER = `
<header class="header">
  <div class="header-inner">
    <button class="icon-btn menu-toggle" onclick="toggleNav()" aria-label="Menu">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
    <a href="index.html" class="logo">ATELIER MAISON</a>
    <nav class="nav">
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="header-actions">
      <a href="account.html" class="icon-btn" aria-label="Account">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </a>
      <button class="icon-btn" onclick="openDrawer('cart')" aria-label="Cart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        <span class="cart-count">0</span>
      </button>
    </div>
  </div>
</header>`;

window.PARTIAL_FOOTER = `
<footer class="footer">
  <div class="container">
    <div class="foot-grid">
      <div>
        <div class="logo" style="color:#fff;margin-bottom:1rem">ATELIER MAISON</div>
        <p style="font-size:.9rem;max-width:320px">Considered objects for the modern home, made by hand in small batches.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <ul><li><a href="shop.html">All Products</a></li><li><a href="shop.html">Living</a></li><li><a href="shop.html">Kitchen</a></li><li><a href="shop.html">Decor</a></li></ul>
      </div>
      <div>
        <h4>About</h4>
        <ul><li><a href="about.html">Our Story</a></li><li><a href="contact.html">Contact</a></li><li><a href="#">Journal</a></li></ul>
      </div>
      <div>
        <h4>Help</h4>
        <ul><li><a href="#">Shipping</a></li><li><a href="#">Returns</a></li><li><a href="#">FAQ</a></li></ul>
      </div>
    </div>
    <div class="copyright">© 2026 Atelier Maison. All rights reserved.</div>
  </div>
</footer>`;

window.PARTIAL_DRAWERS = `
<div id="drawer-backdrop" class="drawer-backdrop" onclick="closeDrawer()"></div>
<aside id="cart-drawer" class="drawer" aria-label="Shopping cart">
  <div class="drawer-head"><h3>Your Cart</h3><button class="icon-btn" onclick="closeDrawer()" aria-label="Close">✕</button></div>
  <div id="cart-body" class="drawer-body"></div>
  <div id="cart-foot" class="drawer-foot">
    <div class="subtotal-row"><span>Subtotal</span><strong id="cart-subtotal">$0</strong></div>
    <p style="font-size:.8rem;color:var(--muted);margin-bottom:1rem">Shipping & taxes calculated at checkout.</p>
    <button class="btn btn-primary btn-block" onclick="closeDrawer();setTimeout(()=>openDrawer('checkout'),350)">Checkout</button>
  </div>
</aside>
<aside id="checkout-drawer" class="drawer" aria-label="Checkout">
  <div class="drawer-head"><h3>Checkout</h3><button class="icon-btn" onclick="closeDrawer()" aria-label="Close">✕</button></div>
  <form class="drawer-body" onsubmit="submitCheckout(event)" id="checkout-form">
    <h4 style="font-family:var(--font-body);font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1rem">Contact</h4>
    <div class="form-group"><label>Email</label><input type="email" required></div>
    <h4 style="font-family:var(--font-body);font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin:1.5rem 0 1rem">Shipping</h4>
    <div class="form-group"><label>Full name</label><input type="text" required></div>
    <div class="form-group"><label>Address</label><input type="text" required></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <div class="form-group"><label>City</label><input type="text" required></div>
      <div class="form-group"><label>ZIP</label><input type="text" required></div>
    </div>
    <div class="form-group"><label>Country</label><input type="text" value="United States" required></div>
    <h4 style="font-family:var(--font-body);font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin:1.5rem 0 1rem">Payment</h4>
    <div class="form-group"><label>Card number</label><input type="text" placeholder="•••• •••• •••• ••••" required></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <div class="form-group"><label>Expiry</label><input type="text" placeholder="MM/YY" required></div>
      <div class="form-group"><label>CVC</label><input type="text" placeholder="•••" required></div>
    </div>
  </form>
  <div class="drawer-foot">
    <div class="subtotal-row"><span>Total</span><strong id="checkout-total">$0</strong></div>
    <button form="checkout-form" type="submit" class="btn btn-primary btn-block">Place Order</button>
  </div>
</aside>`;

function injectPartials(){
  const h=document.getElementById("site-header");if(h)h.innerHTML=PARTIAL_HEADER;
  const f=document.getElementById("site-footer");if(f)f.innerHTML=PARTIAL_FOOTER;
  const d=document.getElementById("site-drawers");if(d)d.innerHTML=PARTIAL_DRAWERS;
}
injectPartials();
