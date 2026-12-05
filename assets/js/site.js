/**
 * 칼럼단 공짜 사이트 스크립트
 * catalog.js(window.GONGJJA)를 읽어 페이지마다 필요한 목록을 채웁니다.
 *   [data-latest]   신간호 차례 (메인)
 *   [data-parts]    나눈 글의 편 번호
 *   [data-archive]  칼럼집 전체와 필자 필터
 *   [data-encore]   글 하단 다른 글 읽기, 이전 글, 다음 글
 *   [data-fall]     메인 대표 칸에 떨어지는 점
 */
(function () {
  'use strict';

  var data = window.GONGJJA || { cast: [], seasons: [], works: [] };
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function href(w) { return ROOT + w.url; }
  function hanja(s) { return s.hanja ? '<span class="hanja">' + esc(s.hanja) + '</span>' : ''; }
  function seasonName(s) { return esc(s.label) + hanja(s); }
  function byIssueDesc(a, b) { return b.issue.localeCompare(a.issue); }
  function latestSeason() { return data.seasons[data.seasons.length - 1]; }
  function worksIn(id) { return data.works.filter(function (w) { return w.season === id; }); }

  function who(name) { return esc(name); }

  function card(w) {
    return (
      '<a class="card" href="' + esc(href(w)) + '" data-author="' + esc(w.author) + '">' +
        '<span class="card-title">' + esc(w.title) + '</span>' +
        '<span class="card-by"><b>' + who(w.author) + '</b>' + esc(w.genre || '') + '</span>' +
      '</a>'
    );
  }

  // 여러 편으로 나눈 글은 series 하나로 묶습니다
  function groups(works) {
    var out = [];
    works.forEach(function (w) {
      var key = w.series || w.id;
      var g = out.filter(function (x) { return x.key === key; })[0];
      if (!g) { g = { key: key, title: w.series || w.title, author: w.author, works: [] }; out.push(g); }
      g.works.push(w);
    });
    return out;
  }

  // ---------- 메인: 신간호 차례 ----------
  function renderLatest(el) {
    var s = latestSeason();
    if (!s) return;
    // 메인 차례에는 필자마다 첫 글 하나만
    var shown = {};
    var list = groups(worksIn(s.id)).filter(function (g) {
      if (shown[g.author]) return false;
      shown[g.author] = true;
      return true;
    });
    el.innerHTML = list.map(function (g) {
      var first = g.works[0];
      var parts = g.works.length > 1
        ? '<span class="entry-parts">' + g.works.map(function (w) {
            return '<a href="' + esc(href(w)) + '" aria-label="' + esc(w.title) + '">(' + esc(w.part) + ')</a>';
          }).join('') + '</span>'
        : '<span class="entry-parts"></span>';
      return (
        '<li class="entry">' +
          '<span class="entry-who"><b>' + esc(g.author) + '</b></span>' +
          '<a class="entry-title" href="' + esc(href(first)) + '">' + esc(g.title) + '</a>' +
          parts +
        '</li>'
      );
    }).join('');
    document.querySelectorAll('[data-latest-label]').forEach(function (n) { n.innerHTML = seasonName(s); });
    document.querySelectorAll('[data-latest-hanja]').forEach(function (n) { n.textContent = s.hanja || ''; });
  }

  // ---------- 칼럼집 ----------
  function renderArchive(el) {
    var seasons = data.seasons.slice().reverse();
    el.innerHTML = seasons.map(function (s) {
      var works = worksIn(s.id).sort(byIssueDesc);
      var issues = [];
      works.forEach(function (w) { if (issues.indexOf(w.issue) < 0) issues.push(w.issue); });
      return (
        '<section class="season section" id="' + esc(s.id) + '" aria-labelledby="h-' + esc(s.id) + '">' +
          '<div class="section-title"><h2 id="h-' + esc(s.id) + '">' + seasonName(s) + '</h2></div>' +
          issues.map(function (iss) {
            var ws = works.filter(function (w) { return w.issue === iss; });
            var label = ws[0].issueLabel;
            var showLabel = label !== s.label;
            return (
              '<div class="issue">' +
                (showLabel ? '<p class="issue-label kicker">' + esc(label) + '</p>' : '') +
                '<div class="cards">' + ws.map(card).join('') + '</div>' +
              '</div>'
            );
          }).join('') +
        '</section>'
      );
    }).join('') + '<p class="empty-note" hidden></p>';

    setupFilter(el);
  }

  function setupFilter(el) {
    var bar = document.querySelector('[data-filter]');
    if (!bar) return;
    var status = document.querySelector('[data-filter-status]');

    var names = ['전체보기'].concat(data.cast);
    bar.insertAdjacentHTML('beforeend', names.map(function (n, i) {
      return '<button type="button" class="chip" data-name="' + esc(i === 0 ? 'all' : n) + '" aria-pressed="' + (i === 0) + '">' + esc(n) + '</button>';
    }).join(''));

    var chips = bar.querySelectorAll('.chip');

    function apply(name, fromHash) {
      if (name !== 'all' && data.cast.indexOf(name) < 0) name = 'all';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-name') === name)); });

      var shown = 0;
      el.querySelectorAll('.card').forEach(function (t) {
        var on = name === 'all' || t.getAttribute('data-author') === name;
        t.classList.toggle('is-hidden', !on);
        if (on) shown++;
      });
      el.querySelectorAll('.issue, .season').forEach(function (b) {
        b.classList.toggle('is-hidden', !b.querySelector('.card:not(.is-hidden)'));
      });

      if (status) status.textContent = name === 'all' ? '전체보기' : name;
      if (!fromHash) {
        var h = name === 'all' ? '' : '#' + encodeURIComponent(name);
        history.replaceState(null, '', location.pathname + location.search + h);
      }
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () { apply(c.getAttribute('data-name')); });
    });

    // #재은 → 필자 필터, #pan → 그 문집으로 스크롤
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash && data.cast.indexOf(hash) >= 0) {
      apply(hash, true);
    } else {
      apply('all', true);
      if (hash) {
        var target = document.getElementById(hash);
        if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
      }
    }
  }

  // ---------- 글: 나눈 편 번호 ----------
  function renderParts(el) {
    var id = body.getAttribute('data-id');
    var me = data.works.filter(function (w) { return w.id === id; })[0];
    if (!me || !me.series) { el.hidden = true; return; }
    el.innerHTML = data.works.filter(function (w) { return w.series === me.series; }).map(function (w) {
      return '<a href="' + esc(href(w)) + '"' + (w.id === me.id ? ' aria-current="page"' : '') + ' aria-label="' + esc(w.title) + '">(' + esc(w.part) + ')</a>';
    }).join('');
  }

  // ---------- 글 하단 ----------
  function renderEncore(el) {
    var id = body.getAttribute('data-id');
    var me = data.works.filter(function (w) { return w.id === id; })[0];
    if (!me) { el.hidden = true; return; }

    var mine = data.works.filter(function (w) { return w.author === me.author; });
    var i = mine.indexOf(me);
    var prev = mine[i - 1];
    var next = mine[i + 1];

    var nav = document.querySelector('[data-post-nav]');
    if (nav) {
      nav.innerHTML =
        (prev ? '<a class="prev" href="' + esc(href(prev)) + '"><small>← 이전 글</small><span>' + esc(prev.title) + '</span></a>' : '') +
        (next ? '<a class="next" href="' + esc(href(next)) + '"><small>다음 글 →</small><span>' + esc(next.title) + '</span></a>' : '');
      if (!prev && !next) nav.hidden = true;
    }

    // 같은 호의 다른 글 (나눈 글은 첫 편만)
    var seen = {};
    var others = data.works.filter(function (w) {
      if (w.issue !== me.issue || w.author === me.author) return false;
      var key = w.series || w.id;
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
    // 세 편이 안 되면 바로 앞 호의 글로 채웁니다
    if (others.length < 3) {
      data.works.slice(0, data.works.indexOf(me)).reverse().forEach(function (w) {
        var key = w.series || w.id;
        if (others.length >= 3 || w.series === me.series || seen[key]) return;
        seen[key] = true;
        others.push(w);
      });
    }

    el.innerHTML =
      '<div class="section-title"><h2>다른 글 읽기</h2></div>' +
      '<div class="cards">' + others.slice(0, 3).map(card).join('') + '</div>';
  }

  // ---------- 읽은 만큼 막대 ----------
  function setupProgress() {
    var bar = document.querySelector('.progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // ---------- 공유 ----------
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }

  function copyURL() {
    var url = location.href;
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('URL이 복사되었습니다!'); }
      catch (e) { toast('복사에 실패했습니다.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('URL이 복사되었습니다!'); }, fallback);
    } else {
      fallback();
    }
  }

  function setupShare() {
    document.querySelectorAll('[data-action="copy"]').forEach(function (b) { b.addEventListener('click', copyURL); });
    document.querySelectorAll('[data-action="print"]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
  }

  // ---------- 메인: 떨어지는 점 ----------
  // 그림 속 압정 색으로 작은 점이 떨어져 바닥에 쌓였다가 천천히 사라집니다.
  function setupFall(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var COLORS = ['#E0413F', '#1C2A4A', '#3F7F4E', '#F2B230', '#4D9BE0', '#F06A3C', '#D9D4CA'];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, dots = [], last = 0, spawnAt = 0, running = true, visible = true;

    function size() {
      var r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function make(y) {
      return {
        x: 8 + Math.random() * (W - 16),
        y: y,
        r: 2.5 + Math.random() * 3,
        vy: 20 + Math.random() * 40,
        vx: (Math.random() - .5) * 12,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        rest: 0,
        a: 1
      };
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        ctx.globalAlpha = d.a;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function step(t) {
      if (!running) return;
      var dt = Math.min((t - (last || t)) / 1000, .05);
      last = t;
      if (t > spawnAt && dots.length < 90) {
        dots.push(make(-8));
        spawnAt = t + 160 + Math.random() * 260;
      }
      for (var i = dots.length - 1; i >= 0; i--) {
        var d = dots[i];
        if (d.rest) {
          d.rest += dt;
          if (d.rest > 5) d.a -= dt * .5;
          if (d.a <= 0) dots.splice(i, 1);
          continue;
        }
        d.vy += 260 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y >= H - d.r) { d.y = H - d.r; d.rest = dt; }
      }
      draw();
      if (visible) requestAnimationFrame(step); else last = 0;
    }

    size();
    if (reduce) {
      for (var k = 0; k < 40; k++) { var d = make(H - 4 - Math.random() * 6); d.y = H - d.r - Math.random() * 3; dots.push(d); }
      draw();
      window.addEventListener('resize', function () { size(); draw(); });
      return;
    }

    window.addEventListener('resize', function () { size(); dots = dots.filter(function (d) { return d.x < W; }); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var was = visible;
        visible = es[0].isIntersecting;
        if (visible && !was) requestAnimationFrame(step);
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) { last = 0; requestAnimationFrame(step); }
    });
    requestAnimationFrame(step);
  }

  function run(sel, fn) {
    var el = document.querySelector(sel);
    if (el) fn(el);
  }

  run('[data-latest]', renderLatest);
  run('[data-archive]', renderArchive);
  run('[data-parts]', renderParts);
  run('[data-encore]', renderEncore);
  run('[data-fall]', setupFall);
  setupProgress();
  setupShare();
})();
