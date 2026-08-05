/* =====================================================
 * 红楼梦中人 · 问答页逻辑
 * 答完后把性格维度分值写入 localStorage，跳转结果页
 * ===================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'honglou_traits';

  var $ = function (sel) { return document.querySelector(sel); };

  var state = {
    index: 0,
    traits: {}
  };
  TRAITS.forEach(function (t) { state.traits[t] = 0; });

  /* ---------- 渲染题目 ---------- */
  function renderQuestion() {
    var q = QUESTIONS[state.index];
    var body = $('#quiz-body');
    body.classList.remove('advancing');

    $('#quiz-count').textContent = '第 ' + (state.index + 1) + ' / ' + QUESTIONS.length + ' 题';
    $('#progress-bar').style.width = ((state.index / QUESTIONS.length) * 100 + 10) + '%';

    var html = '<h2 class="question">' + q.text + '</h2><div class="options">';
    var keys = ['甲', '乙', '丙', '丁', '戊'];
    q.options.forEach(function (opt, i) {
      html += '<div class="option" data-i="' + i + '">' +
        '<span class="opt-key">' + keys[i] + '</span>' +
        '<span class="opt-text">' + opt.text + '</span>' +
        '</div>';
    });
    html += '</div>';
    body.innerHTML = html;

    var opts = body.querySelectorAll('.option');
    opts.forEach(function (el) {
      el.addEventListener('click', function () { pickOption(parseInt(el.dataset.i, 10), el); });
    });
  }

  /* ---------- 选择答案 ---------- */
  function pickOption(idx, el) {
    var q = QUESTIONS[state.index];
    var traits = q.options[idx].traits;
    Object.keys(traits).forEach(function (t) { state.traits[t] += traits[t]; });

    el.classList.add('picked');
    var siblings = el.parentElement.querySelectorAll('.option');
    siblings.forEach(function (s) { if (s !== el) s.style.pointerEvents = 'none'; });

    setTimeout(function () {
      state.index++;
      if (state.index < QUESTIONS.length) {
        $('#quiz-body').classList.add('advancing');
        setTimeout(renderQuestion, 220);
      } else {
        finish();
      }
    }, 380);
  }

  /* ---------- 完成跳转 ---------- */
  function finish() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.traits));
    } catch (e) { /* 存储不可用时仍尝试跳转 */ }
    location.href = 'result.html';
  }

  renderQuestion();
})();