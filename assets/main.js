(function () {
  'use strict';

  /* ============ 四份清样：注释体按语 ============ */
  var WORKS = [
    {
      id: 'p01', no: '01', name: '同人二创产出中心', en: 'HOMAGE AS OUTPUT',
      kind: '边角涂鸦', epi: '热爱是需要落款的',
      url: 'https://yuean-827.github.io/',
      annot: [
        '把心动落成可存档的东西，是这一份最早的手稿。三个基地、若干张图、几行没头没尾的说明文字，构成一次不追求完整的练习：喜欢一个角色，就替他多留一帧。棋盘的落子、沙漏里的时间公主、镜头前的侧脸，原本都只属于观看的那一刻，被画下来、写上标签、标好日期之后，才有了被再次翻检的可能。',
        '此处不作删改。星屑、口语、颜文字与涂鸦式排版一并保留——它们是这份稿件的原始笔迹，抹平了反而失真。「约稿」与「自发」分开标记，是全书第一次出现出处意识：哪一笔出于委托，哪一笔出于自己，须可查。',
        '列在卷首，不为它最成熟，而为它最诚实：它说明了后来所有注释的起点，都是「想把喜欢留久一点」。'
      ],
      method: ['以「基地」分区，而非以媒介分类：先有对象，才有形式。', '插画、线稿、Q版并列，标签与日期随件附注，不另写总述。', '留一处可回写的位置，让观看者的话与作者的话并置。'],
      source: '底本：同人二创产出中心首页 · 署名「迟」 · 三处脑洞基地与留言板'
    },
    {
      id: 'p02', no: '02', name: '沉默的螺旋', en: 'SPIRAL OF SILENCE',
      kind: '夹注 · 校勘记', epi: '可见不等于真实',
      url: 'https://yuean-827.github.io/spiral-of-silence/',
      annot: [
        '把 1974 年的一篇论文拆成八节，让 220 个点替读者把「谁被听见」演示一遍。全稿以注为主：术语单列，年份单列，效应量与争议边界单列，末附文献。想法全程固定，会变的只有被看见的那一部分——这一句既是模型的设定，也是整份稿件的题眼。',
        '值得记下的是它的克制。凡是模型之处，均标明「教学模拟，不是民调」；r = .10 不能被写成「解释了 10% 的人」；作者战时经历与学界的持续争论另立「必要的注脚」，既不用来否定模型，也不因理论流行而略过。把不成立的条件一并交出，理论才算被讲完。',
        '这一份确认了一件事：交互若不能替文本承担责任，就不必加。模拟、翻牌、自测与参数滑杆，各自对应一段用文字说不顺的因果；末章「把螺旋松开一点」更是把交互从演示推向处置，没有停在「知道」。'
      ],
      method: ['八节递进：理论 → 实验 → 五瞬间 → 机制 → 证据 → 自测 → 松开 → 文献。', '真实分布与可见分布并列显示，偏差用数字而非形容词给出。', '术语表、年表、效应量、争议边界、必要注脚，五类注各归其位。'],
      source: '底本：Noelle-Neumann, E. (1974). The Spiral of Silence. Journal of Communication 24(2), 43–51；页面交互参数为教学设计'
    },
    {
      id: 'p03', no: '03', name: '孔雀东南飞', en: 'THE PEACOCK FLIES SOUTHEAST',
      kind: '眉批 · 案卷', epi: '本案无凶手，只有七步',
      url: 'https://yuean-827.github.io/peacock-southeast/',
      annot: [
        '结局写在第一页，往后翻是往回走。六份材料、七步时间轴、四张物证卡片，所有引文出自原诗，不作改写。把乐府诗当卷宗重读，是为了让「没有人动手，可所有人都推了一把」这句话有可核查的凭据：倒查不是炫技，是给悲剧补上过程。',
        '「殉情」两个字被单独拆开——结案报告上的词，遮住了全部过程。七步里没有任何一步需要恶意：婆母只定了一个性，兄长只算了一笔「为你好」的账，最后一次对话只是一句气话被接成誓言。每一步都能找到一句原文，因此读者可以自己复核，不必信赖叙述者的判断。',
        '「不是」在这个家里没有语法——全稿最锋利的一句批语，写在页边而非正文里，正是这套形式的好处：正文负责呈现，页边负责下判断，两不相混。'
      ],
      method: ['结局先行 → 七步时间轴 → 三只手 → 物证 → 现场实验 → 复盘结案。', '页码、案卷号、勘查记录号三级编号，让翻页具备卷宗的秩序。', '「谁推了那一把」交由读者点选，生成责任分布，不作定论。'],
      source: '底本：《古诗为焦仲卿妻作》（《玉台新咏》题）· 引文均出自原诗 · 宗法家庭结构分析为课堂解读'
    },
    {
      id: 'p04', no: '04', name: '百年孤独', en: 'ONE HUNDRED YEARS OF SOLITUDE',
      kind: '题跋 · 版式说明', epi: '先看片，再深入',
      url: 'https://yuean-827.github.io/hundred-years-of-solitude/',
      annot: [
        '一条两分半的成片置于首位，下方以八段式概述与幕后手记逐层展开。暖黄、胶片颗粒、黄蝴蝶与泛黄书页共用一套视觉语言，连「看」这个动作也被调成马孔多的色温；先满足看的需求，再补可回查的脉络，未读过原著者也能在这一页里读懂它讲了什么、为什么值得读。',
        '与前几份最不同的，是它把做法一并交出。「为什么选它」「结构安排」「视觉风格」「排版逻辑」四节写的是编排理由，不是作品内容：选题条件被归纳为视觉意象、金句密度与认知度，叙事被拆成钩子到升华的八段，排版被解释成降低阅读门槛。稿子交到读者手上，连编辑痕迹也一并交付。',
        '因此收在卷末。前三份在页边加注，这一份把页边本身翻开给人看——注完之后，说明注法，这套清样才算合拢。'
      ],
      method: ['成片居首，概述与手记居后；文字板块为主、视频为纲。', '八段式：钩子 → 背景 → 故事 → 人物 → 主题 → 风格 → 金句 → 升华。', '幕后手记四节，把选题、结构、风格、排版逐一交代。'],
      source: '底本：《百年孤独》名著介绍页与完整版介绍视频 · 壹「深入了解」／贰「幕后手记」'
    }
  ];

  var MUTUAL = {
    'p02|p03': '改变可见性的从来不必是立场，只是发言的人数。',
    'p01|p02': '一枚「约稿／自发」的标记，长成了「教学模拟，不是民调」的自我限定。',
    'p01|p04': '「把喜欢留久一点」与「把做法一并交出」，是同一条注的首尾。',
    'p03|p04': '一份给悲剧补上过程，一份把补过程的方法也交出来。',
    'p02|p04': '一把尺子明写在页面上，和一份把尺子来历写清楚的幕后手记。',
    'p01|p03': '最早的手稿与最严的卷宗：前者留瞬间，后者查过程。'
  };

  var MODE_NAME = { focus: '聚焦', compare: '对照', grid: '四宫格', free: '自由' };
  var COVER_TONES = {
    p01: { bg: '#F6EEFF', tone: '#8A63C4', fg: '#3A2452' },
    p02: { bg: '#111310', tone: '#D9583C', fg: '#F4F2EA' },
    p03: { bg: '#0B0B0D', tone: '#C8102E', fg: '#F2EFE8' },
    p04: { bg: '#F6EFE2', tone: '#B3762A', fg: '#3D2F1E' }
  };
  var FREE_PRESET = [
    { l: '3%', t: '5%', w: '54%', h: '58%' },
    { l: '43%', t: '13%', w: '53%', h: '62%' },
    { l: '8%', t: '40%', w: '50%', h: '54%' },
    { l: '52%', t: '48%', w: '44%', h: '47%' }
  ];

  var stage = document.getElementById('stage');
  var slots = document.getElementById('slots');
  var drawer = document.getElementById('drawer');
  var drawerBody = document.getElementById('drawerBody');
  var noteToggle = document.getElementById('noteToggle');
  var statusEl = document.getElementById('status');
  var mutualEl = document.getElementById('mutual');

  var mode = 'focus', focus = 'p01', cmp = ['p02', 'p03'];
  var drawerFor = 'p01', drawerOpen = false, zTop = 10, freeInit = false;
  var cover = document.getElementById('cover');
  var initialHash = (location.hash || '').replace(/^#/, '');
  var coverOn = !(MODE_NAME[initialHash] || WORKS.some(function (w) { return w.id === initialHash; }));

  var byId = function (id) { return WORKS.find(function (w) { return w.id === id; }); };
  var winEl = function (id) { return stage.querySelector('.win[data-id="' + id + '"]'); };

  /* ============ 生成界面 ============ */
  document.getElementById('coverPanes').innerHTML = WORKS.map(function (w) {
    var t = COVER_TONES[w.id];
    return '<button type="button" class="pane" data-id="' + w.id + '" ' +
      'style="--tone-bg:' + t.bg + ';--tone:' + t.tone + ';--tone-fg:' + t.fg + '">' +
      '<span class="pane-bar"><i></i><span>' + w.no + '</span><em>' + w.kind + '</em></span>' +
      '<span class="pane-view"><span class="pane-title">' + w.name + '</span><i class="pane-line"></i></span>' +
      '<span class="pane-cap">「' + w.epi + '」</span>' +
      '</button>';
  }).join('');

  slots.innerHTML =
    '<div class="slots-label">WINDOWS / 窗位</div>' +
    '<div class="slots-intro">不按时间，按加注的方式编次。点一扇窗，把它推到台前。</div>' +
    WORKS.map(function (w) {
      return '<button type="button" class="slot" data-id="' + w.id + '">' +
        '<span class="slot-no">' + w.no + '</span>' +
        '<span class="slot-name">' + w.name + '</span>' +
        '<span class="slot-epi">「' + w.epi + '」</span>' +
        '<span class="slot-kind">' + w.kind + '</span>' +
        '</button>';
    }).join('') +
    '<div class="slots-foot">纸 · 墨 · 朱。四扇窗共用一套台面，窗内各有各的色温，正如批本不覆写底本。</div>';

  WORKS.forEach(function (w) {
    var el = document.createElement('article');
    el.className = 'win';
    el.dataset.id = w.id;
    el.innerHTML =
      '<div class="win-bar">' +
        '<i class="win-dot"></i>' +
        '<span class="win-no">' + w.no + '</span>' +
        '<span class="win-name">' + w.name + '</span>' +
        '<span class="win-kind">' + w.kind + '</span>' +
        '<div class="win-actions">' +
          '<button type="button" data-act="focus" title="聚焦此窗">⤢</button>' +
          '<button type="button" data-act="reload" title="重新载入">↻</button>' +
          '<a data-act="open" href="' + w.url + '" target="_blank" rel="noopener" title="在原页打开">↗</a>' +
        '</div>' +
      '</div>' +
      '<div class="win-body">' +
        '<div class="loading"><span>正在展开清样 · ' + w.no + '</span><div class="loading-bar"><i></i></div></div>' +
        '<iframe data-src="' + w.url + '" title="' + w.name + ' · 作品原页" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '</div>' +
      '<div class="win-cap">' +
        '<span class="cap-epigraph">「' + w.epi + '」</span>' +
        '<button type="button" class="cap-note" data-act="note">按语 ↗</button>' +
      '</div>';
    stage.appendChild(el);
  });

  /* ============ 懒加载 ============ */
  function ensureLoad(id) {
    var win = winEl(id), f = win.querySelector('iframe');
    if (f.getAttribute('src')) { return; }
    var done = function () { win.classList.add('is-loaded'); };
    f.addEventListener('load', done);
    setTimeout(done, 12000);
    f.setAttribute('src', f.dataset.src);
    statusEl.textContent = '载入中 · ' + byId(id).no + ' / 04';
  }
  function reload(id) {
    var win = winEl(id), f = win.querySelector('iframe');
    win.classList.remove('is-loaded');
    f.setAttribute('src', f.dataset.src);
  }

  /* ============ 状态 / 互注 ============ */
  function updateStatus() {
    var visible = visibleIds();
    statusEl.textContent = MODE_NAME[mode] + ' · ' + String(visible.length).padStart(2, '0') + ' / 04 扇窗';
  }
  function visibleIds() {
    if (mode === 'focus') return [focus];
    if (mode === 'compare') return cmp;
    return WORKS.map(function (w) { return w.id; });
  }
  function updateMutual() {
    var t;
    if (mode === 'compare') {
      var key = cmp.slice().sort().join('|');
      t = MUTUAL[key] || '两窗并置，页边的话可以互相作注；点左栏任一窗位替换右窗。';
    } else if (mode === 'grid') {
      t = '四窗同开，互为正文与旁注。';
    } else if (mode === 'free') {
      t = '拖动标题栏移窗，点击窗口置前。';
    } else {
      t = '页边的话，可以互相作注。';
    }
    mutualEl.textContent = t;
  }
  function updateSlots() {
    var on = visibleIds();
    slots.querySelectorAll('.slot').forEach(function (s) {
      s.classList.toggle('is-on', on.indexOf(s.dataset.id) >= 0);
    });
  }

  /* ============ 模式 ============ */
  function applyMode() {
    stage.dataset.mode = mode;
    document.querySelectorAll('.modes button').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.mode === mode);
    });
    stage.querySelectorAll('.win').forEach(function (w) {
      w.classList.remove('is-focus', 'is-cmp', 'is-cmp-a', 'is-cmp-b', 'is-active');
      w.style.zIndex = '';
    });
    if (mode === 'focus') {
      var fw = winEl(focus);
      fw.classList.add('is-focus', 'is-active');
    } else if (mode === 'compare') {
      winEl(cmp[0]).classList.add('is-cmp', 'is-cmp-a', 'is-active');
      winEl(cmp[1]).classList.add('is-cmp', 'is-cmp-b');
    } else if (mode === 'free') {
      if (!freeInit) {
        WORKS.forEach(function (w, i) {
          var el = winEl(w.id), p = FREE_PRESET[i];
          el.style.left = p.l; el.style.top = p.t;
          el.style.width = p.w; el.style.height = p.h;
          el.style.zIndex = 10 + i;
        });
        zTop = 14; freeInit = true;
      }
      winEl(focus).classList.add('is-active');
    } else {
      winEl(focus).classList.add('is-active');
    }
    if (!coverOn) visibleIds().forEach(ensureLoad);
    updateStatus(); updateMutual(); updateSlots();
    if (!coverOn) syncHash();
    if (drawerOpen) renderDrawer(drawerFor);
  }
  function syncHash() {
    var h = mode === 'focus' ? focus : mode;
    if (location.hash !== '#' + h) history.replaceState(null, '', '#' + h);
  }
  function enter(m, id) {
    coverOn = false;
    cover.classList.add('is-gone');
    cover.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('no-cover');
    if (m) mode = m;
    if (id) focus = id;
    applyMode();
  }
  function backCover() {
    coverOn = true;
    document.documentElement.classList.remove('no-cover');
    cover.classList.remove('is-gone');
    cover.setAttribute('aria-hidden', 'false');
    toggleDrawer(false);
  }
  function fromHash() {
    var h = (location.hash || '').replace(/^#/, '');
    if (MODE_NAME[h]) { mode = h; applyMode(); }
    else if (byId(h)) { mode = 'focus'; focus = h; applyMode(); }
  }
  function setMode(m) { if (MODE_NAME[m]) { mode = m; applyMode(); } }
  function setFocus(id) { if (byId(id)) { focus = id; if (drawerOpen) drawerFor = id; applyMode(); } }
  function bringFront(win) { win.style.zIndex = ++zTop; }

  /* ============ 按语抽屉 ============ */
  function renderDrawer(id) {
    var w = byId(id);
    drawerFor = id;
    drawerBody.innerHTML =
      '<div class="db-no">清样 ' + w.no + ' / ' + w.kind + '</div>' +
      '<h2 class="db-title">' + w.name + '</h2>' +
      '<div class="db-en">' + w.en + '</div>' +
      '<div class="db-epi">「' + w.epi + '」</div>' +
      '<div class="db-h">校者按 / ANNOTATION</div>' +
      '<div class="db-body">' + w.annot.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
      '<div class="db-h">做法 / 结构</div>' +
      '<ul class="db-list">' + w.method.map(function (m, i) {
        return '<li><span>' + String(i + 1).padStart(2, '0') + '</span>' + m + '</li>';
      }).join('') + '</ul>' +
      '<div class="db-source">' + w.source + '</div>';
  }
  function toggleDrawer(open, id) {
    drawerOpen = typeof open === 'boolean' ? open : !drawerOpen;
    drawerFor = id || focus;
    drawer.classList.toggle('is-open', drawerOpen);
    drawer.setAttribute('aria-hidden', String(!drawerOpen));
    noteToggle.classList.toggle('is-on', drawerOpen);
    noteToggle.setAttribute('aria-expanded', String(drawerOpen));
    if (drawerOpen) renderDrawer(drawerFor);
  }

  /* ============ 事件 ============ */
  document.getElementById('coverPanes').addEventListener('click', function (e) {
    var p = e.target.closest('.pane');
    if (p) enter('focus', p.dataset.id);
  });
  document.getElementById('coverEnter').addEventListener('click', function () { enter('focus', 'p01'); });
  document.getElementById('coverGrid').addEventListener('click', function () { enter('grid'); });
  document.getElementById('brand').addEventListener('click', backCover);

  document.querySelectorAll('.modes button').forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.dataset.mode); });
  });
  noteToggle.addEventListener('click', function () { toggleDrawer(); });
  document.getElementById('drawerClose').addEventListener('click', function () { toggleDrawer(false); });

  slots.addEventListener('click', function (e) {
    var s = e.target.closest('.slot'); if (!s) return;
    var id = s.dataset.id;
    if (mode === 'compare') {
      if (id !== cmp[0]) { cmp = [cmp[0], id]; focus = id; applyMode(); }
      else { focus = id; applyMode(); }
      if (drawerOpen) renderDrawer(id);
    } else {
      setMode('focus'); focus = id; setFocus(id);
      if (drawerOpen) renderDrawer(id);
    }
  });

  stage.addEventListener('click', function (e) {
    var act = e.target.closest('[data-act]');
    var win = e.target.closest('.win');
    if (act) {
      var id = win.dataset.id, a = act.dataset.act;
      if (a === 'focus') { setMode('focus'); setFocus(id); }
      else if (a === 'reload') { reload(id); }
      else if (a === 'note') { focus = id; toggleDrawer(true, id); winEl(id).classList.add('is-active'); }
      return;
    }
    if (win && win.dataset.id !== focus) {
      focus = win.dataset.id;
      stage.querySelectorAll('.win').forEach(function (w) { w.classList.toggle('is-active', w === win); });
      updateSlots(); updateStatus();
      if (drawerOpen) renderDrawer(focus);
      if (mode === 'free') bringFront(win);
    } else if (win && mode === 'free') { bringFront(win); }
  });

  /* 自由模式：拖动标题栏 */
  stage.addEventListener('pointerdown', function (e) {
    if (mode !== 'free') return;
    var bar = e.target.closest('.win-bar');
    if (!bar || e.target.closest('[data-act]')) return;
    var win = bar.closest('.win');
    bringFront(win);
    var sr = stage.getBoundingClientRect(), wr = win.getBoundingClientRect();
    var ox = e.clientX - wr.left, oy = e.clientY - wr.top;
    try { bar.setPointerCapture(e.pointerId); } catch (err) {}
    var move = function (ev) {
      var x = ev.clientX - sr.left - ox, y = ev.clientY - sr.top - oy;
      x = Math.max(0, Math.min(x, sr.width - wr.width));
      y = Math.max(0, Math.min(y, sr.height - wr.height));
      win.style.left = x + 'px'; win.style.top = y + 'px';
    };
    var up = function () {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
      bar.removeEventListener('pointercancel', up);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
    bar.addEventListener('pointercancel', up);
  });

  /* 键盘 */
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var k = e.key.toLowerCase();
    if (coverOn) {
      if (k === 'enter' || k === ' ') { e.preventDefault(); enter('focus', 'p01'); }
      else if (k >= '1' && k <= '4') { enter('focus', WORKS[Number(k) - 1].id); }
      else if (k === 'g') enter('grid');
      else if (k === 'd') enter('compare');
      else if (k === 'f') enter('free');
      return;
    }
    if (k >= '1' && k <= '4') { setMode('focus'); setFocus(WORKS[Number(k) - 1].id); }
    else if (k === 'g') setMode('grid');
    else if (k === 'd') setMode('compare');
    else if (k === 'f') setMode('free');
    else if (k === 'n') toggleDrawer();
    else if (k === 'escape') { toggleDrawer(false); setMode('focus'); }
  });

  window.addEventListener('hashchange', function () {
    if (coverOn) {
      coverOn = false;
      cover.classList.add('is-gone');
      cover.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('no-cover');
    }
    fromHash();
  });
  fromHash();
  applyMode();
})();
