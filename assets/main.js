(function () {
  'use strict';

  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  pages.sort(function (a, b) { return Number(a.dataset.idx) - Number(b.dataset.idx); });
  var order = pages.map(function (p) { return p.id; });
  var total = pages.length - 1;

  var progress = document.getElementById('progress');
  var folio = document.getElementById('folio');
  var footFolio = document.getElementById('foot-folio');
  var pad = function (n) { return String(n).padStart(2, '0'); };

  function show(id, keepHash) {
    var target = document.getElementById(id);
    if (!target || !target.classList.contains('page')) return;
    var idx = Number(target.dataset.idx);

    pages.forEach(function (p) { p.classList.toggle('is-active', p === target); });
    progress.style.width = ((idx + 1) / (total + 1) * 100) + '%';
    folio.textContent = 'P. ' + pad(idx) + ' / ' + pad(total);
    footFolio.textContent = 'P. ' + pad(idx) + ' / ' + pad(total);
    document.title = (idx === 0 ? '' : target.dataset.name + ' · ') + '页边 · MARGINALIA';

    clearLit();
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
    if (!keepHash && location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
  }

  function fromHash() {
    var id = (location.hash || '').replace(/^#/, '');
    show(order.indexOf(id) >= 0 ? id : 'cover', true);
  }

  window.addEventListener('hashchange', fromHash);

  /* 方向键翻页 / Esc 回目录 */
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var cur = order.indexOf((location.hash || '').replace(/^#/, ''));
    if (cur < 0) cur = 0;
    if (e.key === 'ArrowRight' && cur < total) { e.preventDefault(); location.hash = order[cur + 1]; }
    else if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); location.hash = order[cur - 1]; }
    else if (e.key === 'Escape') { location.hash = 'index'; }
  });

  /* 页边批注联动 */
  function clearLit() {
    document.querySelectorAll('.anchor.is-lit, .note.is-lit').forEach(function (el) {
      el.classList.remove('is-lit');
    });
  }

  function light(key) {
    clearLit();
    var anchor = document.querySelector('.anchor[data-note="' + key + '"]');
    var note = document.getElementById(key) || document.querySelector('.note[data-for="' + key + '"]');
    if (anchor) anchor.classList.add('is-lit');
    if (note) {
      note.classList.add('is-lit');
      if (window.innerWidth <= 1000) {
        note.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.anchor');
    if (!a) return;
    e.preventDefault();
    var key = a.dataset.note;
    if (a.classList.contains('is-lit')) { clearLit(); }
    else { light(key); }
  });

  document.querySelectorAll('.note[data-for]').forEach(function (n) {
    n.addEventListener('mouseenter', function () { light(n.dataset.for); });
  });

  /* 目录项圈点：进入时给一个短暂的朱点 */
  document.querySelectorAll('.toc a').forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      link.querySelector('.toc-no').style.transform = 'translateX(3px)';
    });
    link.addEventListener('mouseleave', function () {
      link.querySelector('.toc-no').style.transform = '';
    });
  });

  fromHash();
})();
