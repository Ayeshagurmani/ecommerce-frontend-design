// ================= GLOBAL STATE =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ================= BADGE =================
function updateBadge() {
  const total = cart.reduce((s,i)=>s+i.qty,0);

  document.querySelectorAll(".cart-badge, .m-badge").forEach(b=>{
    b.innerText = total;
  });
}

// ================= ADD TO CART =================
function addToCartFromUI(el){
  const card = el.closest(".prod-card, .rec-card, .pd-info");

  let name = card.querySelector("h4, .rec-name, .pd-title")?.innerText || "Item";
  let priceText = card.querySelector(".prod-price, .rec-price")?.innerText || "$0";

  let price = parseFloat(priceText.replace("$","")) || 0;

  let exist = cart.find(i=>i.name===name);

  if(exist) exist.qty++;
  else cart.push({name, price, qty:1});

  saveCart();
  updateBadge();
}

// ================= REMOVE =================
function removeItem(btn){
  const item = btn.closest(".cart-item");
  const name = item.querySelector("h4").innerText;

  cart = cart.filter(i=>i.name!==name);

  item.remove();
  saveCart();
  updateBadge();
}

// ================= QTY DESKTOP =================
function changeQty(select){
  const item = select.closest(".cart-item");
  const name = item.querySelector("h4").innerText;

  let obj = cart.find(i=>i.name===name);
  if(!obj) return;

  obj.qty = parseInt(select.value);
  saveCart();
  updateBadge();
}

// ================= QTY MOBILE =================
function changeQty(btn,delta){
  let valEl = btn.parentElement.querySelector(".m-qty-val");
  let val = parseInt(valEl.innerText);

  val += delta;
  if(val<1) val=1;

  valEl.innerText = val;
}

// ================= NAV =================
function goShop(){ window.location.href="shop.html"; }

// ================= INIT =================
document.addEventListener("DOMContentLoaded", ()=>{

  updateBadge();

  // FIX ALL DEAD LINKS
  document.querySelectorAll("a[href='#']").forEach(a=>{
    a.addEventListener("click",e=>e.preventDefault());
  });

  // NAVBAR DROPDOWN
  document.querySelectorAll(".has-dropdown").forEach(el=>{
    el.addEventListener("mouseenter",()=>el.classList.add("open"));
    el.addEventListener("mouseleave",()=>el.classList.remove("open"));
  });

  // SEARCH
  document.querySelectorAll(".search-btn").forEach(btn=>{
    btn.onclick = goShop;
  });

  // HERO BUTTON
  document.querySelectorAll(".btn-learn, .m-btn-white").forEach(btn=>{
    btn.onclick = goShop;
  });

  // CATEGORY
  document.querySelectorAll(".home-cats a, .m-cat-chip").forEach(el=>{
    el.onclick = goShop;
  });

  // DEALS
  document.querySelectorAll(".deal-item, .m-deal-card").forEach(el=>{
    el.style.cursor="pointer";
    el.onclick = goShop;
  });

  // PRODUCTS CLICK
  document.querySelectorAll(".rec-card, .prod-card").forEach((card,i)=>{
    card.onclick = ()=>{
      window.location.href=`product.html?id=${i+1}`;
    };
  });

});