// ══════════════════════════════════════════
//  BRAND MARKETPLACE  —  main.js
// ══════════════════════════════════════════

// ── GRID / LIST VIEW TOGGLE ──────────────
function setView(mode) {
  var grid    = document.getElementById('gridView');
  var list    = document.getElementById('listView');
  var gridBtn = document.getElementById('gridBtn');
  var listBtn = document.getElementById('listBtn');
  if (!grid || !list) return;
  if (mode === 'grid') {
    grid.classList.remove('hidden');
    list.classList.add('hidden');
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
  } else {
    list.classList.remove('hidden');
    grid.classList.add('hidden');
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
  }
}

// ── PRODUCT IMAGE SWITCHER ───────────────
function switchImg(thumb, src) {
  var main = document.getElementById('mainImg');
  if (main) main.src = src;
  document.querySelectorAll('.thumb').forEach(function(t) { t.classList.remove('active'); });
  thumb.classList.add('active');
}

// ── TABS ─────────────────────────────────
function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.querySelectorAll('.tab-pane').forEach(function(p) { p.classList.remove('active'); });
  btn.classList.add('active');
  var pane = document.getElementById(id);
  if (pane) pane.classList.add('active');
}

// ── REMOVE CART ITEM ─────────────────────
function removeItem(btn) {
  var item = btn.closest('.cart-item');
  if (!item) return;
  item.style.transition = 'opacity .3s, transform .3s';
  item.style.opacity = '0';
  item.style.transform = 'translateX(20px)';
  setTimeout(function() { item.remove(); }, 300);
}

// ── TIER SELECTION (product page) ────────
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.tier').forEach(function(tier) {
    tier.addEventListener('click', function() {
      document.querySelectorAll('.tier').forEach(function(t) { t.classList.remove('active'); });
      tier.classList.add('active');
    });
  });

  // ── COUNTDOWN TIMER ──────────────────
  var d = parseInt(document.getElementById('cd-d') && document.getElementById('cd-d').textContent) || 4;
  var h = parseInt(document.getElementById('cd-h') && document.getElementById('cd-h').textContent) || 13;
  var m = parseInt(document.getElementById('cd-m') && document.getElementById('cd-m').textContent) || 34;
  var s = parseInt(document.getElementById('cd-s') && document.getElementById('cd-s').textContent) || 56;

  function pad(n) { return String(n).padStart(2,'0'); }

  setInterval(function() {
    s--;
    if (s < 0) { s = 59; m--; }
    if (m < 0) { m = 59; h--; }
    if (h < 0) { h = 23; d--; }
    if (d < 0) { d = 0; h = 0; m = 0; s = 0; }
    var dEl = document.getElementById('cd-d');
    var hEl = document.getElementById('cd-h');
    var mEl = document.getElementById('cd-m');
    var sEl = document.getElementById('cd-s');
    if (dEl) dEl.textContent = pad(d);
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }, 1000);

  // ── PAGER BUTTONS ──────────────────
  document.querySelectorAll('.pager-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (this.querySelector('i')) return; // skip arrows
      document.querySelectorAll('.pager-btn').forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  // ── HEART BUTTONS ──────────────────
  document.querySelectorAll('.prod-heart').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var icon = this.querySelector('i');
      if (!icon) return;
      if (icon.classList.contains('fa-regular')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        this.style.color = '#ff4d4f';
        this.style.borderColor = '#ff4d4f';
      } else {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
        this.style.color = '';
        this.style.borderColor = '';
      }
    });
  });
});
