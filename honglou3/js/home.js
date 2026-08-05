/* =====================================================
 * 红楼梦中人 · 首页逻辑（落花 + 人物图鉴）
 * ===================================================== */
(function () {
  'use strict';

  /* ---------- 首页落花 ---------- */
  function initPetals() {
    var wrap = document.getElementById('petals');
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 14; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      var size = 8 + Math.random() * 8;
      p.style.width = size + 'px';
      p.style.height = (size * 1.3) + 'px';
      p.style.left = (Math.random() * 100) + '%';
      p.style.animationDuration = (7 + Math.random() * 8) + 's';
      p.style.animationDelay = (Math.random() * 8) + 's';
      frag.appendChild(p);
    }
    wrap.appendChild(frag);
  }

  /* ---------- 人物图鉴 ---------- */
  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    grid.innerHTML = CHARACTERS.map(function (c) {
      return '<div class="g-card" style="--c:' + c.color + '">' +
        '<div class="g-name">' + c.name + '</div>' +
        '<div class="g-book">' + c.book + '</div>' +
        '<div class="g-quote">' + c.tagline + '</div>' +
        '</div>';
    }).join('');
  }

  /* ---------- 视图切换 ---------- */
  var viewHome = document.getElementById('view-home');
  var viewGallery = document.getElementById('view-gallery');

  document.getElementById('btn-gallery').addEventListener('click', function () {
    viewHome.classList.add('hidden');
    viewGallery.classList.add('active');
    window.scrollTo(0, 0);
  });

  document.getElementById('btn-gallery-back').addEventListener('click', function () {
    viewGallery.classList.remove('active');
    viewHome.classList.remove('hidden');
    window.scrollTo(0, 0);
  });

  /* ---------- 启动 ---------- */
  initPetals();
  renderGallery();
})();