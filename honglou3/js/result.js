/* =====================================================
 * 红楼梦中人 · 结果页逻辑
 * 从 localStorage 读取答题维度，计算匹配人物并渲染
 * ===================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'honglou_traits';
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- 读取答题结果 ---------- */
  var traits = null;
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) traits = JSON.parse(raw);
  } catch (e) { /* ignore */ }

  if (!traits || !TRAITS.every(function (t) { return typeof traits[t] === 'number'; })) {
    location.href = 'index.html';
    return;
  }

  /* ---------- 计分（余弦相似度） ---------- */
  function computeResult() {
    var uLen = Math.sqrt(TRAITS.reduce(function (s, t) { return s + traits[t] * traits[t]; }, 0));
    var scores = CHARACTERS.map(function (c) {
      var dot = 0;
      TRAITS.forEach(function (t) { dot += traits[t] * (c.traits[t] || 0); });
      var cLen = Math.sqrt(TRAITS.reduce(function (s, t) { return s + (c.traits[t] || 0) * (c.traits[t] || 0); }, 0));
      var cos = (uLen > 0 && cLen > 0) ? dot / (uLen * cLen) : 0;
      return { char: c, score: cos };
    });

    scores.sort(function (a, b) { return b.score - a.score; });
    return {
      top: scores[0],
      second: scores[1],
      match: Math.min(99, Math.max(55, Math.round(scores[0].score * 100)))
    };
  }

  /* ---------- 渲染结果卡片 ---------- */
  function renderResult(r) {
    var c = r.top.char;
    var card = $('#result-card');
    card.style.setProperty('--c', c.color);

    var html = '';
    html += '<span class="r-book">' + c.book + '</span>';
    html += '<h2 class="r-name">' + c.name + '</h2>';
    html += '<p class="r-match">性格契合度 <b>' + r.match + '%</b></p>';
    html += '<p class="r-tagline">' + c.tagline + '</p>';
    html += '<div class="r-tags">' + c.tags.map(function (t) {
      return '<span class="r-tag">' + t + '</span>';
    }).join('') + '</div>';
    html += '<p class="r-analysis">' + c.analysis + '</p>';
    html += '<p class="r-hidden">隐藏人格：你还带着一点「' + r.second.char.name + '」的影子' +
      '（' + r.second.char.tags[0] + '）。</p>';
    card.innerHTML = html;
  }

  /* ---------- 分享图片（Canvas） ---------- */
  function wrapCanvasText(ctx, text, maxWidth) {
    var lines = [];
    var cur = '';
    for (var i = 0; i < text.length; i++) {
      cur += text[i];
      if (ctx.measureText(cur).width > maxWidth) {
        lines.push(cur.slice(0, -1));
        cur = text[i];
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawBlossom(ctx, x, y, r, color) {
    ctx.save();
    ctx.translate(x, y);
    for (var i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate(i * (Math.PI * 2 / 5));
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.55, r * 0.42, r * 0.62, 0, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
    ctx.fillStyle = '#e8c15a';
    ctx.fill();
    ctx.restore();
  }

  function drawShareImage(c) {
    var W = 750, H = 1334;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    var ink = '#3b2a20';
    var red = '#8a1f2d';
    var gold = '#b08d2e';

    /* 背景 */
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#fdf6e6');
    bg.addColorStop(0.55, '#f3e6c8');
    bg.addColorStop(1, '#ead5ad');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* 装饰圆环 */
    ctx.strokeStyle = 'rgba(176,141,46,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2, 210, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(176,141,46,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(W / 2, 210, 165, 0, Math.PI * 2);
    ctx.stroke();

    /* 梅花点缀 */
    drawBlossom(ctx, 100, 170, 26, 'rgba(193,78,94,0.75)');
    drawBlossom(ctx, 650, 130, 20, 'rgba(193,78,94,0.6)');
    drawBlossom(ctx, 660, 880, 24, 'rgba(193,78,94,0.65)');
    drawBlossom(ctx, 92, 940, 18, 'rgba(193,78,94,0.55)');

    ctx.textAlign = 'center';
    ctx.fillStyle = gold;
    ctx.font = '30px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText('红 楼 梦 中 人 · 测 试 结 果', W / 2, 96);

    /* 人物名 */
    ctx.fillStyle = red;
    ctx.font = '128px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText(c.name, W / 2, 350);

    /* 所属册 */
    ctx.fillStyle = ink;
    ctx.font = '28px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText(c.book, W / 2, 415);

    /* 标签 */
    var tagY = 486;
    var totalW = c.tags.reduce(function (s, t) { return s + ctx.measureText(t).width + 44; }, 0) - 16;
    var x = W / 2 - totalW / 2;
    ctx.font = '24px "PingFang SC", "Microsoft YaHei", sans-serif';
    c.tags.forEach(function (t) {
      var tw = ctx.measureText(t).width;
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, tagY - 24, tw + 36, 48, 24);
      ctx.stroke();
      ctx.fillStyle = c.color;
      ctx.fillText(t, x + (tw + 36) / 2, tagY + 7);
      x += tw + 52;
    });

    /* 判词框 */
    var py = 590, ph = 196;
    ctx.strokeStyle = 'rgba(138,31,45,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(70, py, W - 140, ph, 14);
    ctx.stroke();

    ctx.fillStyle = gold;
    ctx.font = '26px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText('· 判 词 ·', W / 2, py + 52);

    ctx.fillStyle = ink;
    ctx.font = '34px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText(c.poem, W / 2, py + 118);

    ctx.fillStyle = 'rgba(123,100,82,0.85)';
    ctx.font = '24px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText(c.poemSource, W / 2, py + 172);

    /* 性格解析 */
    var ay = 860;
    ctx.fillStyle = gold;
    ctx.font = '26px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText('· 性 格 解 析 ·', W / 2, ay);

    ctx.fillStyle = ink;
    ctx.font = '29px "PingFang SC", "Microsoft YaHei", "SimSun", sans-serif';
    var lines = wrapCanvasText(ctx, c.analysis, W - 190);
    var ly = ay + 62;
    lines.forEach(function (line) {
      ctx.fillText(line, W / 2, ly);
      ly += 52;
    });

    /* 底部 */
    ctx.strokeStyle = 'rgba(176,141,46,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(150, 1220);
    ctx.lineTo(W - 150, 1220);
    ctx.stroke();

    ctx.fillStyle = 'rgba(123,100,82,0.9)';
    ctx.font = '26px "STKaiti", "KaiTi", "SimSun", serif';
    ctx.fillText('—— 红楼梦中人 · 你是谁的谁 ——', W / 2, 1272);

    return canvas.toDataURL('image/png');
  }

  /* ---------- 分享与复制 ---------- */
  var lastResult = null;
  var toastTimer = null;

  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  function openShareModal() {
    if (!lastResult) return;
    $('#share-img').src = drawShareImage(lastResult.top.char);
    $('#share-modal').classList.add('open');
  }

  function closeShareModal() {
    $('#share-modal').classList.remove('open');
  }

  function copyResultText() {
    if (!lastResult) return;
    var c = lastResult.top.char;
    var text = '【红楼梦中人】我是' + c.book.replace('金陵十二钗 · ', '') + '的' + c.name +
      '——「' + c.tagline + '」' + c.tags[0] + '、' + c.tags[1] + '。\n' +
      '十道题测出你的前世人设，快来测测你是红楼梦中的谁～';
    var done = function () { toast('文案已复制，去朋友圈粘贴吧'); };
    var fail = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch (e) { toast('复制失败，请长按手动复制'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      fail();
    }
  }

  /* ---------- 事件绑定 ---------- */
  $('#btn-share').addEventListener('click', openShareModal);
  $('#btn-copy').addEventListener('click', copyResultText);
  $('#share-close').addEventListener('click', closeShareModal);
  $('#share-mask').addEventListener('click', closeShareModal);

  /* ---------- 启动 ---------- */
  lastResult = computeResult();
  renderResult(lastResult);
})();