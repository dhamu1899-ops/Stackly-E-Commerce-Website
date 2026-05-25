const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];

const menuBtn=$('#menuBtn');
const navLinks=$('#navLinks');
if(menuBtn&&navLinks){
  menuBtn.addEventListener('click',()=>navLinks.classList.toggle('active'));
  $$('#navLinks a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('active')));
}

const themeToggle=$('#themeToggle');
const savedTheme=localStorage.getItem('stacklyTheme')||'light';
if(savedTheme==='dark') document.body.classList.add('dark');
function setThemeText(){
  if(themeToggle){
    const dark = document.body.classList.contains('dark');
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
  }
}
setThemeText();
if(themeToggle){themeToggle.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('stacklyTheme',document.body.classList.contains('dark')?'dark':'light');setThemeText();});}

const revealItems=$$('.reveal');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('active')})},{threshold:.12});
 revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add('active'));

function getCart(){return JSON.parse(localStorage.getItem('stacklyCart')||'[]')}
function saveCart(cart){localStorage.setItem('stacklyCart',JSON.stringify(cart));updateCartCount();}
function updateCartCount(){const c=$('#cartCount'); if(c)c.textContent=getCart().reduce((sum,item)=>sum+item.qty,0);}
updateCartCount();

const products=[
 {id:'p1',name:'Stackly Smart Watch Pro',cat:'electronics',price:2499,old:3999,rating:'4.8',img:'assets/product-watch.jpg'},
 {id:'p2',name:'Premium Wireless Headphone',cat:'electronics',price:1899,old:2999,rating:'4.7',img:'assets/product-headphone.jpg'},
 {id:'p3',name:'Classic Cotton Shirt',cat:'fashion',price:799,old:1299,rating:'4.6',img:'assets/product-shirt.jpg'},
 {id:'p4',name:'Urban Travel Backpack',cat:'bags',price:1199,old:1999,rating:'4.5',img:'assets/product-bag.jpg'},
 {id:'p5',name:'Comfort Running Shoes',cat:'footwear',price:1599,old:2499,rating:'4.7',img:'assets/bu.jpg'},
 {id:'p6',name:'Women Fashion Combo',cat:'fashion',price:999,old:1799,rating:'4.4',img:'assets/women-fashion.jpg'},
 {id:'p7',name:'Kitchen Smart Essentials',cat:'home',price:699,old:1199,rating:'4.3',img:'assets/kitchen.jpg'},
 {id:'p8',name:'Modern Home Decor Set',cat:'home',price:1399,old:2199,rating:'4.6',img:'assets/home-decor.jpg'},
 {id:'p9',name:'Daily Grocery Saver Pack',cat:'grocery',price:499,old:899,rating:'4.5',img:'assets/grocery.jpg'},
 {id:'p10',name:'Beauty Care Kit',cat:'beauty',price:899,old:1499,rating:'4.4',img:'assets/kitchen.jpg'}
];

function productCard(p){return `<article class="product-card reveal" data-cat="${p.cat}" data-name="${p.name.toLowerCase()}">
  <div class="product-img-wrap">
    <img src="${p.img}" alt="${p.name}">
    <button class="quick-icon" type="button" title="View product" onclick="location.href='products.html'">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c5 0 9 7 9 7s-4 7-9 7-9-7-9-7 4-7 9-7Zm0 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/></svg>
    </button>
  </div>
  <div class="product-body">
    <span class="tag">${p.cat}</span>
    <h3>${p.name}</h3>
    <div class="rating">Rating ${p.rating}</div>
    <div class="price"><strong>₹${p.price.toLocaleString('en-IN')}</strong><del>₹${p.old.toLocaleString('en-IN')}</del></div>
    <div class="product-actions">
      <button class="buy-btn" type="button" onclick="location.href='checkout.html'" title="Buy Now">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z"/></svg>
        <span>Buy Now</span>
      </button>
      <button class="add-cart cart-action-btn" data-id="${p.id}" title="Add to Cart" aria-label="Add ${p.name} to cart">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 .001 4A2 2 0 0 0 17 18ZM6.2 6l.8 7.2A3 3 0 0 0 10 16h6.7a3 3 0 0 0 2.9-2.3L21 8H8.1L7.8 5.8A2 2 0 0 0 5.8 4H3v2h3.2Z"/></svg>
        <span>Add Cart</span>
      </button>
    </div>
  </div>
</article>`}
function renderProducts(list=products){const grid=$('#productsGrid'); if(!grid)return; grid.innerHTML=list.map(productCard).join(''); bindAddButtons(); $$('.reveal',grid).forEach(i=>i.classList.add('active'));}
function bindAddButtons(){
 $$('.add-cart').forEach(btn=>{
   if(btn.dataset.bound==='yes') return;
   btn.dataset.bound='yes';
   btn.addEventListener('click',()=>{
     const p=products.find(x=>x.id===btn.dataset.id);
     if(!p)return;
     const cart=getCart();
     const found=cart.find(i=>i.id===p.id);
     found ? found.qty += 1 : cart.push({...p,qty:1});
     saveCart(cart);
     btn.classList.add('added');
     const tip=btn.querySelector('.cart-tip');
     if(tip) tip.textContent='Added';
     setTimeout(()=>{btn.classList.remove('added'); if(tip) tip.textContent='Add';},900);
   });
 });
}
renderProducts();

$$('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{ $$('.filter-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); const cat=btn.dataset.filter; renderProducts(cat==='all'?products:products.filter(p=>p.cat===cat)); }));
const searchInput=$('#productSearch');
if(searchInput){searchInput.addEventListener('input',()=>{const q=searchInput.value.toLowerCase().trim(); renderProducts(products.filter(p=>p.name.toLowerCase().includes(q)||p.cat.includes(q)));});}

function renderCart(){const wrap=$('#cartItems'); if(!wrap)return; const cart=getCart(); if(!cart.length){wrap.innerHTML='<div class="info-card"><h3>Your cart is empty</h3><p>Add products from Products page. Your selected products will appear here.</p><a class="btn primary" href="products.html">Shop Products</a></div>'; updateSummary(cart); return;} wrap.innerHTML=cart.map(item=>`<div class="cart-item"><img src="${item.img}" alt="${item.name}"><div><h3>${item.name}</h3><p>${item.cat} category product with fast delivery.</p><div class="qty"><button class="qty-btn" data-id="${item.id}" data-type="minus">-</button><strong>${item.qty}</strong><button class="qty-btn" data-id="${item.id}" data-type="plus">+</button><button class="remove-btn" data-id="${item.id}">Remove</button></div></div><div class="price"><strong>₹${(item.price*item.qty).toLocaleString('en-IN')}</strong></div></div>`).join(''); bindCartActions(); updateSummary(cart);}
function updateSummary(cart){const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0); const delivery=subtotal>0?(subtotal>999?0:49):0; const total=subtotal+delivery; ['subtotal','delivery','grandTotal'].forEach(id=>{const el=$('#'+id); if(!el)return; if(id==='subtotal')el.textContent='₹'+subtotal.toLocaleString('en-IN'); if(id==='delivery')el.textContent=delivery?'₹'+delivery:'Free'; if(id==='grandTotal')el.textContent='₹'+total.toLocaleString('en-IN');});}
function bindCartActions(){ $$('.qty-btn').forEach(btn=>btn.addEventListener('click',()=>{const cart=getCart(); const item=cart.find(i=>i.id===btn.dataset.id); if(!item)return; item.qty += btn.dataset.type==='plus'?1:-1; const clean=cart.filter(i=>i.qty>0); saveCart(clean); renderCart();})); $$('.remove-btn').forEach(btn=>btn.addEventListener('click',()=>{saveCart(getCart().filter(i=>i.id!==btn.dataset.id)); renderCart();}));}
renderCart();

const countdown=$('#countdown');
function updateCountdown(){if(!countdown)return;const now=new Date();const end=new Date();end.setHours(23,59,59,999);let diff=end-now;const h=Math.floor(diff/36e5);const m=Math.floor(diff%36e5/6e4);const s=Math.floor(diff%6e4/1e3);countdown.innerHTML=`<span>${String(h).padStart(2,'0')}</span><span>${String(m).padStart(2,'0')}</span><span>${String(s).padStart(2,'0')}</span>`}
setInterval(updateCountdown,1000);updateCountdown();

$$('.contact-form,.seller-form,.checkout-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault(); const msg=$('.form-message',form)||$('#formMessage'); if(msg) msg.textContent='Submitted successfully. This is a static demo functionality.';}));

// ===== Stackly first website loading screen =====
(function(){
  if(!sessionStorage.getItem('stacklyLoaderShown')){
    const loader=document.createElement('div');
    loader.className='site-loader';
    loader.innerHTML='<div class="loader-card"><img src="assets/stackly-logo.png" alt="Stackly logo"><p>Loading Stackly Website...</p><div class="loader-line"><span></span></div></div>';
    document.body.prepend(loader);
    document.body.style.overflow='hidden';
    setTimeout(()=>{loader.style.opacity='0';document.body.style.overflow='';setTimeout(()=>loader.remove(),500);sessionStorage.setItem('stacklyLoaderShown','yes');},3000);
  }
})();

// ===== Role based signup and login =====
const roleSignupForm=document.getElementById('roleSignupForm');
if(roleSignupForm){
  roleSignupForm.addEventListener('submit',function(e){
    e.preventDefault();
    const role=document.getElementById('signupRole').value;
    const email=document.getElementById('signupEmail').value.trim();
    const pass=document.getElementById('signupPassword').value;
    const confirm=document.getElementById('confirmPassword').value;
    const msg=document.getElementById('formMessage');
    if(!role || !email || !pass){msg.textContent='Please select role and enter email/password.';return;}
    if(pass!==confirm){msg.textContent='Password and confirm password do not match.';return;}
    localStorage.setItem('stacklyAuth',JSON.stringify({role,email,pass}));
    msg.textContent='Account created successfully. Redirecting to login...';
    setTimeout(()=>location.href='login.html',900);
  });
}
const roleLoginForm=document.getElementById('roleLoginForm');
if(roleLoginForm){
  roleLoginForm.addEventListener('submit',function(e){
    e.preventDefault();
    const role=document.getElementById('loginRole').value;
    const email=document.getElementById('loginEmail').value.trim();
    const pass=document.getElementById('loginPassword').value.trim();
    const msg=document.getElementById('formMessage');
    if(!role || !email || !pass){msg.textContent='Please select role and enter email/password.';return;}
    msg.textContent='Login successful. Redirecting...';
    localStorage.setItem('stacklyCurrentRole',role);
    localStorage.setItem('stacklyLoginEmail',email);
    setTimeout(()=>location.href=role==='admin'?'admin-dashboard.html':'user-dashboard.html',700);
  });
}
const dashCart=document.getElementById('dashCartCount');
if(dashCart){dashCart.textContent=(JSON.parse(localStorage.getItem('stacklyCart')||'[]')).reduce((s,i)=>s+i.qty,0);}

// ===== Logged-in dashboard redirect and refresh support =====
(function(){
  const currentRole = localStorage.getItem('stacklyCurrentRole');
  const path = location.pathname.split('/').pop() || 'index.html';

  // After login, refresh or direct dashboard open should stay in the correct dashboard.
  if(path === 'user-dashboard.html' && currentRole !== 'user'){
    location.replace('login.html');
    return;
  }
  if(path === 'admin-dashboard.html' && currentRole !== 'admin'){
    location.replace('login.html');
    return;
  }

  // If already logged in and user clicks Login again, show a quick message then move to dashboard.
  if(path === 'login.html' && currentRole){
    const msg = document.getElementById('formMessage');
    if(msg) msg.textContent = 'Already logged in. Opening your dashboard...';
    setTimeout(() => location.replace(currentRole === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html'), 650);
  }

  // Update all Login menu labels to Dashboard after login.
  if(currentRole){
    document.querySelectorAll('a[href="login.html"]').forEach(a => {
      a.textContent = currentRole === 'admin' ? 'Admin Dashboard' : 'User Dashboard';
      a.href = currentRole === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    });
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if(logoutBtn){
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('stacklyCurrentRole');
      location.replace('login.html');
    });
  }
})();


function logoReload(event){
  event.preventDefault();
  const loader = document.querySelector('.loader');
  if(loader){
    loader.style.display = 'flex';
    loader.style.opacity = '1';
  }
  setTimeout(()=>{ window.location.href = 'index.html'; }, 650);
  return false;
}

const onlyMobileMenuBodyClassFix = true;
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  if(btn && nav){
    btn.addEventListener('click', () => {
      setTimeout(() => {
        document.body.classList.toggle('menu-open', nav.classList.contains('active'));
      }, 0);
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
      });
    });
  }
});
