// mobile.js

// ── GRID / LIST TOGGLE ────────────────────
function mSetView(mode) {
  var grid    = document.getElementById('mGridView');
  var list    = document.getElementById('mListView');
  var gridBtn = document.getElementById('mGridBtn');
  var listBtn = document.getElementById('mListBtn');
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

// ── QTY CONTROLS ─────────────────────────
function changeQty(btn, delta) {
  var wrapper = btn.closest('.m-qty-ctrl');
  var valEl   = wrapper.querySelector('.m-qty-val');
  var val     = parseInt(valEl.textContent) + delta;
  if (val < 1) val = 1;
  valEl.textContent = val;
}

// ── COUNTDOWN TIMER ───────────────────────
document.addEventListener('DOMContentLoaded', function() {
  var h = 13, m = 34, s = 56;
  function pad(n) { return String(n).padStart(2,'0'); }
  setInterval(function() {
    s--;
    if (s < 0) { s = 59; m--; }
    if (m < 0) { m = 59; h--; }
    if (h < 0) { h = 0; m = 0; s = 0; }
    var hEl = document.getElementById('cd-h');
    var mEl = document.getElementById('cd-m');
    var sEl = document.getElementById('cd-s');
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
  }, 1000);

  // Category chip toggle
  document.querySelectorAll('.m-cat-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      document.querySelectorAll('.m-cat-chip').forEach(function(c) { c.classList.remove('active'); });
      chip.classList.add('active');
    });
  });
});
