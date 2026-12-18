(function () {
  'use strict';

  var KEY = 'frb2-site-v2';
  var PASS = 80;
  var INTERVALS = [1, 2, 4, 8, 16];
  var main = document.getElementById('main');

  // ---------- state ----------
  function load() {
    var base = { progress: {}, srs: {}, days: {}, misses: {} };
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      return s ? Object.assign(base, s) : base;
    } catch (e) { return base; }
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- helpers ----------
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function addDays(s, n) { var d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function h(tag, attrs) {
    var e = document.createElement(tag);
    attrs = attrs || {};
    for (var k in attrs) {
      if (k === 'cls') e.className = attrs[k];
      else if (k === 'on') e.addEventListener('click', attrs[k]);
      else if (k === 'html') e.innerHTML = attrs[k]; // author-written lesson text only
      else e.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return e;
  }
  function speak(t) {
    if (!('speechSynthesis' in window) || !t) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'fr-FR'; u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---------- answer checking ----------
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:«»"()]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function bare(s) {
    return norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  }
  // returns 'ok', 'accent' (right except accents) or 'no'
  function judgeText(answers, given) {
    var g = norm(given), b = bare(given), i;
    for (i = 0; i < answers.length; i++) if (norm(answers[i]) === g) return 'ok';
    for (i = 0; i < answers.length; i++) if (bare(answers[i]) === b) return 'accent';
    return 'no';
  }

  // ---------- exercise rendering ----------
  function correctText(ex) {
    if (ex.type === 'mcq') return ex.options[ex.answer];
    if (ex.type === 'match') return ex.pairs.map(function (p) { return p[0] + ' = ' + p[1]; }).join('; ');
    return ex.answers[0];
  }
  function feedback(box, result, ex) {
    var ok = result !== 'no';
    var msg = !ok ? 'Not quite. Correct answer: ' + correctText(ex)
      : (result === 'accent' ? 'Correct, but check the accents.' : 'Correct.');
    box.append(h('div', { cls: 'fb ' + (ok ? 'good' : 'bad') }, msg));
    if (ex.explain) box.append(h('p', { cls: 'expl' }, ex.explain));
  }

  // quiet = test mode: record the answer, show no feedback
  function renderExercise(ex, box, quiet, finish) {
    box.innerHTML = '';
    var done = false;
    function end(result) {
      if (done) return;
      done = true;
      if (!quiet) feedback(box, result, ex);
      else box.append(h('p', { cls: 'muted' }, 'Answer saved.'));
      finish(result);
    }

    if (ex.type === 'mcq') {
      box.append(h('p', { cls: 'q big' }, ex.q));
      var opts = h('div', { cls: 'opts' });
      ex.options.forEach(function (o, i) {
        var b = h('button', { cls: 'opt' }, o);
        b.addEventListener('click', function () {
          if (done) return;
          var r = i === ex.answer ? 'ok' : 'no';
          if (!quiet) {
            b.classList.add(r === 'ok' ? 'right' : 'wrong');
            if (r === 'no') opts.children[ex.answer].classList.add('right');
          } else {
            b.classList.add('picked');
          }
          end(r);
        });
        opts.append(b);
      });
      box.append(opts);
      return;
    }

    if (ex.type === 'fill' || ex.type === 'type' || ex.type === 'fix' || ex.type === 'listen') {
      if (ex.type === 'type') box.append(h('p', { cls: 'q big' }, ex.prompt));
      else if (ex.type === 'listen') box.append(h('p', { cls: 'q' }, 'Listen, then type exactly what you hear.'));
      else box.append(h('p', { cls: 'q big' }, ex.q));
      if (ex.type === 'listen') box.append(h('button', { cls: 'ghost', on: function () { speak(ex.say); } }, '\u{1F50A} Play'));
      var inp = h('input', { type: 'text', cls: 'inp', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      var submit = function () {
        if (done || !inp.value.trim()) return;
        inp.disabled = true;
        end(judgeText(ex.answers, inp.value));
      };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
      box.append(h('div', { cls: 'row' }, inp, h('button', { cls: 'primary', on: submit }, 'Check')));
      setTimeout(function () { inp.focus(); }, 50);
      return;
    }

    if (ex.type === 'reorder') {
      box.append(h('p', { cls: 'q big' }, ex.q));
      var built = [];
      var bank = shuffle(ex.words.map(function (w) { return { w: w }; }));
      var ansArea = h('div', { cls: 'chips' }), bankArea = h('div', { cls: 'chips' });
      var paint = function () {
        ansArea.innerHTML = ''; bankArea.innerHTML = '';
        built.forEach(function (c, k) {
          ansArea.append(h('button', { cls: 'chip used', on: function () {
            if (done) return; built.splice(k, 1); bank.push(c); paint();
          } }, c.w));
        });
        bank.forEach(function (c, k) {
          bankArea.append(h('button', { cls: 'chip', on: function () {
            if (done) return; bank.splice(k, 1); built.push(c); paint();
          } }, c.w));
        });
      };
      var check = function () {
        if (done) return;
        var given = built.map(function (c) { return c.w; }).join(' ');
        end(judgeText(ex.answers, given));
      };
      box.append(ansArea, bankArea, h('div', { cls: 'row' }, h('button', { cls: 'primary', on: check }, 'Check')));
      paint();
      return;
    }

    if (ex.type === 'match') {
      box.append(h('p', { cls: 'q' }, ex.q || 'Match each French phrase with its English meaning.'));
      var sel = null, matched = 0, lefts = [], rights = [];
      var leftCol = h('div', { cls: 'col' }), rightCol = h('div', { cls: 'col' });
      var rightOrder = shuffle(ex.pairs.map(function (p, i) { return i; }));
      ex.pairs.forEach(function (p, i) {
        var b = h('button', { cls: 'chip' }, p[0]);
        b.addEventListener('click', function () {
          if (done || b.disabled) return;
          sel = i;
          lefts.forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel');
        });
        lefts[i] = b; leftCol.append(b);
      });
      rightOrder.forEach(function (pi) {
        var b = h('button', { cls: 'chip' }, ex.pairs[pi][1]);
        b.addEventListener('click', function () {
          if (done || b.disabled || sel === null) return;
          if (pi === sel) {
            lefts[sel].classList.remove('sel');
            lefts[sel].classList.add('used'); lefts[sel].disabled = true;
            b.classList.add('used'); b.disabled = true;
            matched++;
            sel = null;
            if (matched === ex.pairs.length) end('ok');
          } else {
            b.classList.add('wrong');
            setTimeout(function () { b.classList.remove('wrong'); }, 500);
          }
        });
        rights.push(b); rightCol.append(b);
      });
      box.append(h('div', { cls: 'cols' }, leftCol, rightCol));
      return;
    }
    box.append(h('p', {}, 'Unknown exercise type.'));
  }

  // ---------- spaced repetition ----------
  function srsUpdate(key, ok) {
    var c = S.srs[key] || { box: 0, due: today() };
    if (ok) c.box = Math.min(c.box + 1, INTERVALS.length - 1);
    else c.box = 0;
    c.due = addDays(today(), ok ? INTERVALS[c.box] : 1);
    S.srs[key] = c;
  }
  function dueKeys() {
    var t = today();
    return Object.keys(S.srs).filter(function (k) { return S.srs[k].due <= t; });
  }

  // ---------- indexes ----------
  var GRAMMAR = window.GRAMMAR || [];
  var VOCAB = window.VOCAB || [];
  var EX = {};
  GRAMMAR.forEach(function (L) {
    L.exercises.forEach(function (ex, idx) { EX[L.id + ':' + idx] = { ex: ex, lesson: L }; });
  });
  function lessonById(id) {
    for (var i = 0; i < GRAMMAR.length; i++) if (GRAMMAR[i].id === id) return GRAMMAR[i];
    return null;
  }
  function isMastered(id) { return !!(S.progress[id] && S.progress[id].mastered); }
  function unlocked(L) {
    var i = GRAMMAR.indexOf(L);
    return i === 0 || isMastered(GRAMMAR[i - 1].id) || !!S.progress[L.id];
  }
  function nextAfter(L) {
    var i = GRAMMAR.indexOf(L);
    var n = GRAMMAR[i + 1];
    return n ? { title: n.title, href: '#/grammar/' + n.id } : null;
  }
  function recordLesson(L, pct) {
    var p = S.progress[L.id] || { best: 0, attempts: 0, mastered: false };
    p.attempts++; p.last = pct; p.best = Math.max(p.best, pct);
    if (p.best >= PASS) p.mastered = true;
    if (pct >= PASS) p.t1Passed = true;
    S.progress[L.id] = p; save();
  }

  // Vocabulary exercises are built on demand; distractors are random each time.
  function vocabEx(i) {
    var pair = VOCAB[i];
    var others = shuffle(VOCAB.map(function (v, j) { return j; }).filter(function (j) { return j !== i; })).slice(0, 3);
    var roll = Math.random();
    if (roll < 0.34) {
      var opts = shuffle([pair[1]].concat(others.map(function (j) { return VOCAB[j][1]; })));
      return { type: 'mcq', q: 'What does « ' + pair[0] + ' » mean?', options: opts, answer: opts.indexOf(pair[1]), explain: pair[0] + ' = ' + pair[1] + '.' };
    }
    if (roll < 0.67) {
      return { type: 'listen', say: pair[0], answers: [pair[0]], explain: 'Written form: ' + pair[0] + ' (' + pair[1] + ').' };
    }
    return { type: 'type', prompt: 'In French: ' + pair[1], answers: [pair[0]], explain: pair[1] + ' = ' + pair[0] + '.' };
  }

  // ---------- level estimate (strict) ----------
  // A lesson counts only when its practice set is passed (80%) AND its hard Test 2 is passed (80%).
  // A level counts only when every lesson at that level and every lower level is counted,
  // and no question from those lessons is still wrong. Nothing is rounded.
  var LEVELS = ['A1', 'A2', 'B1', 'B2'];
  function levelStatus() {
    var openByLesson = {};
    openMisses().forEach(function (k) {
      var lid = S.misses[k].lesson;
      openByLesson[lid] = (openByLesson[lid] || 0) + 1;
    });
    var stats = {};
    LEVELS.forEach(function (lv) {
      var list = GRAMMAR.filter(function (L) { return L.level === lv; });
      var done = list.filter(function (L) { return tierDone(L, 1) && tierDone(L, 2); });
      var open = list.reduce(function (n, L) { return n + (openByLesson[L.id] || 0); }, 0);
      stats[lv] = { total: list.length, done: done.length, open: open, lessons: list, doneIds: done };
    });
    var achieved = null, blocked = false;
    LEVELS.forEach(function (lv) {
      var st = stats[lv];
      if (!blocked && st.total > 0 && st.done === st.total && st.open === 0) achieved = lv;
      else blocked = true;
    });
    return { achieved: achieved, stats: stats };
  }
  function levelCard() {
    var ls = levelStatus();
    var card = h('div', { cls: 'card' }, h('h2', {}, 'Your French level'));
    card.append(h('p', { cls: 'bigline' }, ls.achieved ? ls.achieved : 'Below A1'),
      h('p', { cls: 'muted' }, ls.achieved === 'B2'
        ? 'B2 is reached: every B2 and lower lesson passed on the hard test, with no open mistakes.'
        : 'Strict estimate from your tests. A level counts only when all of its lessons are passed on the hard test and nothing is still wrong.'));
    var table = h('div', { cls: 'card' });
    LEVELS.forEach(function (lv) {
      var st = ls.stats[lv];
      var ok = st.done === st.total && st.open === 0;
      table.append(h('div', { cls: 'prow' },
        h('span', {}, h('b', {}, lv), ' · ' + st.done + ' of ' + st.total + ' lessons fully passed'),
        h('span', { cls: 'muted' }, (st.open ? st.open + ' open mistakes' : 'no open mistakes') + (ok ? ' · reached' : ''))));
    });
    card.append(table);
    var next = LEVELS[LEVELS.indexOf(ls.achieved) + 1] || (ls.achieved ? null : LEVELS[0]);
    if (next && ls.stats[next]) {
      var missing = ls.stats[next].lessons.filter(function (L) { return !(tierDone(L, 1) && tierDone(L, 2)); });
      var lowerMissing = LEVELS.slice(0, LEVELS.indexOf(next)).reduce(function (n, lv) {
        return n + ls.stats[lv].lessons.filter(function (L) { return !(tierDone(L, 1) && tierDone(L, 2)); }).length;
      }, 0);
      var first = missing[0] || ls.stats[next].lessons[0];
      card.append(h('p', {}, 'To reach ' + next + ': ' + (missing.length + lowerMissing) + ' lessons still to pass on the hard test' + (lowerMissing ? ' (including ' + lowerMissing + ' at lower levels)' : '') + '.'));
      if (first) card.append(h('a', { cls: 'btn ghost', href: '#/grammar/' + first.id }, 'Continue: ' + first.title));
    }
    card.append(h('p', { cls: 'muted' }, 'This is a self-check from your own tests, not an official certificate. For an official B2 result, sit DELF B2 or TCF.'));
    return card;
  }

  // ---------- mistakes ----------
  // A question stays on the mistakes list until it is answered correctly again.
  function trackMiss(it, wrongNow) {
    S.misses = S.misses || {};
    var m = S.misses[it.key] || { n: 0, wrong: false };
    if (wrongNow) {
      m.n = (m.n || 0) + 1;
      m.wrong = true;
      m.lesson = it.lesson.id;
      m.title = it.lesson.title;
    } else {
      m.wrong = false;
    }
    S.misses[it.key] = m;
  }
  function openMisses() {
    var keys = Object.keys(S.misses || {}).filter(function (k) { return S.misses[k].wrong; });
    return keys;
  }
  function itemForKey(key) {
    if (key.indexOf('v:') === 0) {
      var vi = parseInt(key.slice(2), 10);
      return VOCAB[vi] ? { ex: vocabEx(vi), key: key, lesson: { id: 'vocab', title: 'Vocabulary' } } : null;
    }
    if (key.indexOf('t2:') === 0) {
      var parts2 = key.split(':');
      var L2 = lessonById(parts2[1]);
      var bank = (window.TESTBANK && window.TESTBANK[parts2[1]]) || [];
      return L2 && bank[parseInt(parts2[2], 10)] ? { ex: bank[parseInt(parts2[2], 10)], key: key, lesson: L2 } : null;
    }
    if (EX[key]) return { ex: EX[key].ex, key: key, lesson: EX[key].lesson };
    return null;
  }
  function fixMistakes() {
    var items = openMisses().map(itemForKey).filter(function (x) { return !!x; });
    runSession({
      title: 'Fix my mistakes', items: shuffle(items), backHref: '#/',
      makeItems: function () {
        return shuffle(openMisses().map(itemForKey).filter(function (x) { return !!x; }));
      },
      summaryNote: function (pct) {
        return pct >= PASS ? 'Good. Those questions are off the list now.' : 'Still some mistakes. Read the explanations and try again.';
      }
    });
  }
  // What to do for a topic with open mistakes.
  function nextActionFor(L) {
    if (!isMastered(L.id)) return { text: 'Read the explanation, then pass the practice set (80%).', href: '#/grammar/' + L.id };
    if (!tierDone(L, 2)) return { text: 'Redo the questions you missed, then pass Test 2.', href: '#/grammar/' + L.id + '/test/2' };
    return { text: 'Review the explanation and redo the missed questions.', href: '#/grammar/' + L.id };
  }

  // ---------- session runner ----------
  // cfg: { title, items:[{ex,key,lesson}], quiet, onDone(pct, wrong), summaryNote(pct), backHref }
  function runSession(cfg) {
    var items = cfg.items, i = 0, right = 0, wrong = [];

    function show() {
      main.innerHTML = '';
      if (!items.length) {
        main.append(h('div', { cls: 'card' }, 'Nothing to practise here yet.'));
        main.append(h('a', { href: cfg.backHref || '#/' }, 'Back'));
        return;
      }
      if (i >= items.length) return finish();
      var it = items[i];
      main.append(h('p', { cls: 'muted' }, cfg.title + ' · ' + (i + 1) + ' of ' + items.length));
      main.append(h('div', { cls: 'prog' }, h('i', { style: 'width:' + Math.round(i / items.length * 100) + '%' })));
      var box = h('div', { cls: 'card' });
      main.append(box);
      renderExercise(it.ex, box, !!cfg.quiet, function (result) {
        if (result === 'no') wrong.push(it); else right++;
        trackMiss(it, result === 'no');
        if (!cfg.noSrs) srsUpdate(it.key, result !== 'no');
        S.days[today()] = true;
        save();
        box.append(h('button', { cls: 'primary', on: function () { i++; show(); } }, i + 1 < items.length ? 'Next' : 'See results'));
      });
      window.scrollTo(0, 0);
    }

    function finish() {
      var pct = Math.round(right / items.length * 100);
      if (cfg.onDone) cfg.onDone(pct, wrong);
      main.innerHTML = '';
      var card = h('div', { cls: 'card' });
      card.append(h('h2', {}, 'Score: ' + pct + '%'), h('p', {}, right + ' of ' + items.length + ' correct'));
      if (cfg.summaryNote) card.append(h('p', {}, cfg.summaryNote(pct)));
      if (wrong.length) {
        card.append(h('h3', {}, 'To review'));
        wrong.forEach(function (it) {
          var href = it.lesson.id === 'vocab' ? '#/vocab' : '#/grammar/' + it.lesson.id;
          card.append(h('div', { cls: 'miss' },
            h('strong', {}, it.ex.q || it.ex.prompt || 'Matching exercise'),
            h('div', {}, 'Answer: ' + correctText(it.ex)),
            it.ex.explain ? h('div', { cls: 'expl' }, it.ex.explain) : '',
            h('a', { href: href }, 'Open: ' + it.lesson.title)));
        });
      }
      var passed = pct >= PASS;
      var next = passed && cfg.nextTopic ? cfg.nextTopic(pct) : null;
      var row = h('div', { cls: 'row' });
      if (next) {
        row.append(h('a', { cls: 'btn primary', href: next.href }, 'Next topic: ' + next.title));
      }
      if (cfg.makeItems) {
        row.append(h('button', { cls: passed ? 'ghost' : 'primary', on: function () {
          runSession(Object.assign({}, cfg, { items: cfg.makeItems() }));
        } }, passed ? 'Redo' : 'Redo test'));
      }
      if (wrong.length) {
        row.append(h('button', { cls: 'ghost', on: function () {
          runSession({ title: cfg.title + ' (retry)', items: wrong.slice(), quiet: cfg.quiet, backHref: cfg.backHref, noSrs: cfg.noSrs });
        } }, 'Retry mistakes'));
      }
      var back = h('a', { href: cfg.backHref || '#/' }, 'Back');
      // A practice session runs on the lesson's own address, so the hash does not change;
      // redraw the page directly in that case.
      back.addEventListener('click', function (e) {
        e.preventDefault();
        var target = cfg.backHref || '#/';
        if (location.hash === target) route(); else location.hash = target;
      });
      row.append(back);
      card.append(row);
      main.append(card);
      window.scrollTo(0, 0);
    }

    show();
  }

  // ---------- pages ----------
  function nav(current) {
    document.querySelectorAll('nav a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-tab') === current);
    });
  }
  function streakCount() {
    var n = 0, dt = today();
    if (!S.days[dt]) dt = addDays(dt, -1);
    while (S.days[dt]) { n++; dt = addDays(dt, -1); }
    return n;
  }
  function homePage() {
    nav('home');
    main.innerHTML = '';
    var mastered = GRAMMAR.filter(function (L) { return isMastered(L.id); }).length;
    var next = GRAMMAR.filter(function (L) { return !isMastered(L.id); })[0];
    var due = dueKeys().length;
    main.append(h('h1', {}, 'French B2'));
    main.append(h('div', { cls: 'stats' },
      h('div', {}, h('b', {}, String(streakCount())), 'day streak'),
      h('div', {}, h('b', {}, mastered + '/' + GRAMMAR.length), 'lessons mastered'),
      h('div', {}, h('b', {}, String(due)), 'reviews due')));
    main.append(h('div', { cls: 'card' },
      h('h2', {}, next ? 'Next lesson' : 'All grammar lessons mastered'),
      next ? h('p', {}, next.level + ' · ' + next.title) : h('p', {}, 'Take a mixed test to keep everything fresh.'),
      h('div', { cls: 'row' },
        next ? h('a', { cls: 'btn', href: '#/grammar/' + next.id }, 'Start lesson') : '',
        h('a', { cls: 'btn ghost', href: '#/review' }, 'Review (' + due + ')'),
        h('a', { cls: 'btn ghost', href: '#/test/all' }, 'Mixed test'))));
    var open = openMisses();
    var byTopic = {};
    open.forEach(function (k) {
      var m = S.misses[k];
      var t = m.lesson === 'vocab' ? 'Vocabulary' : (lessonById(m.lesson) ? lessonById(m.lesson).title : m.title);
      byTopic[t] = byTopic[t] || { count: 0, lesson: lessonById(m.lesson), key: m.lesson };
      byTopic[t].count++;
    });
    var mistakesCard = h('div', { cls: 'card' }, h('h2', {}, 'Mistakes'),
      h('p', {}, h('b', {}, String(open.length)), ' questions are wrong right now.'));
    if (!open.length) {
      mistakesCard.append(h('p', { cls: 'muted' }, 'Nothing to fix. Wrong answers appear here until you answer them correctly.'));
    } else {
      mistakesCard.append(h('div', { cls: 'row' }, h('button', { cls: 'primary', on: fixMistakes }, 'Fix these ' + open.length + ' questions')));
      Object.keys(byTopic).forEach(function (t) {
        var info = byTopic[t];
        var act = info.lesson ? nextActionFor(info.lesson) : { text: 'Redo the vocabulary quiz.', href: '#/vocab' };
        mistakesCard.append(h('div', { cls: 'prow' },
          h('div', {}, h('a', { href: act.href }, t), h('span', { cls: 'muted' }, ' · ' + info.count + ' wrong')),
          h('div', { cls: 'muted' }, act.text)));
      });
    }
    main.append(levelCard());
    main.append(mistakesCard);
    main.append(h('div', { cls: 'card' },
      h('h2', {}, 'Vocabulary'),
      h('p', { cls: 'muted' }, VOCAB.length + ' words for work, interviews and family life.'),
      h('a', { cls: 'btn ghost', href: '#/vocab' }, 'Vocabulary quiz')));
  }

  function grammarPage() {
    nav('grammar');
    main.innerHTML = '';
    main.append(h('h1', {}, 'Grammar'));
    main.append(h('p', { cls: 'muted' }, 'Work through the lessons in order. Each one opens when the previous one reaches 80%.'));
    var levels = ['A1', 'A2', 'B1', 'B2'];
    levels.forEach(function (lv) {
      var list = GRAMMAR.filter(function (L) { return L.level === lv; });
      if (!list.length) return;
      main.append(h('h2', {}, lv));
      list.forEach(function (L) {
        var p = S.progress[L.id];
        var status = isMastered(L.id) ? 'Mastered' : (unlocked(L) ? (p ? 'Best ' + p.best + '%' : 'Open') : 'Locked');
        var card = h('a', { cls: 'lessonlink', href: '#/grammar/' + L.id },
          h('strong', {}, L.title),
          h('span', { cls: 'muted' }, ' · ' + status));
        main.append(h('div', { cls: 'card' }, card));
      });
    });
  }

  function lessonPage(id) {
    nav('grammar');
    var L = lessonById(id);
    main.innerHTML = '';
    if (!L) { main.append(h('p', {}, 'Lesson not found.')); return; }
    main.append(h('p', { cls: 'muted' }, L.level + ' · lesson ' + (GRAMMAR.indexOf(L) + 1) + ' of ' + GRAMMAR.length));
    main.append(h('h1', {}, L.title));
    main.append(h('p', { cls: 'summary' }, L.summary));
    L.sections.forEach(function (s) {
      main.append(h('div', { cls: 'card lesson' }, h('h2', {}, s.h), h('div', { html: s.html })));
    });
    if (!unlocked(L)) {
      var prev = GRAMMAR[GRAMMAR.indexOf(L) - 1];
      main.append(h('div', { cls: 'card' },
        h('p', {}, 'Read the explanation now. Practice unlocks when "' + prev.title + '" reaches 80%.'),
        h('a', { href: '#/grammar/' + prev.id }, 'Go to previous lesson')));
      return;
    }
    var p = S.progress[L.id];
    main.append(h('div', { cls: 'card' },
      h('p', {}, L.exercises.length + ' exercises, shuffled. Pass mark: 80%.'),
      p ? h('p', { cls: 'muted' }, 'Best score: ' + p.best + '%' + (p.mastered ? ' (mastered)' : '')) : '',
      h('button', { cls: 'primary', on: function () { startLesson(L); } }, p ? 'Practise again' : 'Start practice')));
    main.append(h('div', { cls: 'card' },
      h('h2', {}, 'Test 2'),
      tierDone(L, 1)
        ? h('p', {}, h('a', { href: '#/grammar/' + L.id + '/test/2' }, 'Test 2: intermediate to hard'))
        : h('p', { cls: 'muted' }, 'Test 2: intermediate to hard. Opens when you pass the practice set (80%).'),
      p && p.t2Best !== undefined
        ? h('p', { cls: 'muted' }, 'Your Test 2 result: best ' + p.t2Best + '% (' + (p.t2Passed ? 'passed' : 'not passed yet') + ').')
        : ''));
  }

  // ---------- per-lesson tests (two levels) ----------
  function tierDone(L, lv) {
    var p = S.progress[L.id];
    if (!p) return false;
    return !!(p['t' + lv + 'Passed'] || (lv === 1 && p.best >= PASS));
  }
  function recordTest(L, lv, pct) {
    var p = S.progress[L.id] || { best: 0, attempts: 0, mastered: false };
    p['t' + lv + 'Best'] = Math.max(p['t' + lv + 'Best'] || 0, pct);
    if (pct >= PASS) p['t' + lv + 'Passed'] = true;
    S.progress[L.id] = p; save();
  }
  // Level 1: the lesson's own questions (basic to intermediate).
  // Level 2: the hard bank (intermediate to hard): typed, built and corrected answers.
  function testItemsFor(L, lv) {
    if (lv === 1) {
      return shuffle(L.exercises.map(function (ex, idx) { return { ex: ex, key: 't1:' + L.id + ':' + idx, lesson: L }; }));
    }
    var bank = (window.TESTBANK && window.TESTBANK[L.id]) || [];
    return shuffle(bank.map(function (ex, idx) { return { ex: ex, key: 't2:' + L.id + ':' + idx, lesson: L }; }));
  }
  function lessonTestPage(id, lv) {
    nav('grammar');
    main.innerHTML = '';
    var L = lessonById(id);
    if (!L) { main.append(h('p', {}, 'Lesson not found.')); return; }
    main.append(h('p', { cls: 'muted' }, 'Test ' + lv + ' · ' + L.title));
    main.append(h('h1', {}, lv === 1 ? 'Test 1: basic to intermediate' : 'Test 2: intermediate to hard'));
    if (!unlocked(L)) {
      main.append(h('div', { cls: 'card' }, h('p', {}, 'Practice this topic first. The tests open after the lesson is unlocked.'),
        h('a', { href: '#/grammar/' + L.id }, 'Back to the lesson')));
      return;
    }
    if (lv === 2 && !tierDone(L, 1)) {
      main.append(h('div', { cls: 'card' }, h('p', {}, 'Test 2 opens when you pass Test 1 with 80% or more.'),
        h('a', { href: '#/grammar/' + L.id + '/test/1' }, 'Go to Test 1')));
      return;
    }
    var tp = S.progress[L.id];
    if (lv === 2 && tp && tp.t2Best !== undefined) {
      main.append(h('p', { cls: 'muted' }, 'Previous result: best ' + tp.t2Best + '%' + (tp.t2Passed ? ' (passed)' : ' (not passed yet)') + '.'));
    }
    var desc = lv === 1
      ? 'The questions from this lesson, shuffled. No feedback until the end. Pass mark: 80%.'
      : 'Typed answers, sentence building and error correction. No feedback until the end. Pass mark: 80%.';
    main.append(h('div', { cls: 'card' }, h('p', {}, desc),
      h('button', { cls: 'primary', on: function () { startTest(L, lv); } }, 'Start test')));
  }
  function startTest(L, lv) {
    runSession({
      title: 'Test ' + lv + ' · ' + L.title, items: testItemsFor(L, lv), quiet: true, noSrs: true,
      backHref: '#/grammar/' + L.id,
      makeItems: function () { return testItemsFor(L, lv); },
      onDone: function (pct) { recordTest(L, lv, pct); },
      nextTopic: function (pct) {
        if (lv === 1) return { title: 'Test 2: intermediate to hard', href: '#/grammar/' + L.id + '/test/2' };
        var n = nextAfter(L);
        return n;
      },
      summaryNote: function (pct) {
        if (pct >= PASS) return lv === 1 ? 'Test 1 passed. Test 2 is now open.' : 'Test 2 passed. The next topic is open.';
        return 'Not passed yet. Redo the test, or retry the mistakes first.';
      }
    });
  }

  function lessonItems(L) {
    return shuffle(L.exercises.map(function (ex, idx) {
      return { ex: ex, key: L.id + ':' + idx, lesson: L };
    }));
  }
  function startLesson(L) {
    runSession({
      title: L.title, items: lessonItems(L), backHref: '#/grammar/' + L.id,
      makeItems: function () { return lessonItems(L); },
      nextTopic: function () {
        return tierDone(L, 2)
          ? nextAfter(L)
          : { title: 'Test 2: intermediate to hard', href: '#/grammar/' + L.id + '/test/2' };
      },
      onDone: function (pct) { recordLesson(L, pct); },
      summaryNote: function (pct) {
        return pct >= PASS
          ? 'Passed. Test 2 is now open on this topic.'
          : 'Below 80%. Read the explanation again, then retry the mistakes.';
      }
    });
  }

  function reviewPage() {
    nav('review');
    var keys = dueKeys();
    var items = [];
    keys.forEach(function (k) {
      if (EX[k]) items.push({ ex: EX[k].ex, key: k, lesson: EX[k].lesson });
      else if (k.indexOf('v:') === 0) {
        var vi = parseInt(k.slice(2), 10);
        if (VOCAB[vi]) items.push({ ex: vocabEx(vi), key: k, lesson: { id: 'vocab', title: 'Vocabulary' } });
      }
    });
    if (!items.length) {
      main.innerHTML = '';
      main.append(h('h1', {}, 'Review'));
      main.append(h('div', { cls: 'card' },
        h('p', {}, 'No reviews are due today. Every answer you give is scheduled again after 1, 2, 4, 8 or 16 days, depending on how well you knew it.'),
        h('a', { cls: 'btn ghost', href: '#/' }, 'Back to home')));
      return;
    }
    runSession({ title: 'Review', items: shuffle(items).slice(0, 25), backHref: '#/' });
  }

  function vocabPage() {
    nav('vocab');
    main.innerHTML = '';
    main.append(h('h1', {}, 'Vocabulary'));
    var due = VOCAB.map(function (v, i) { return i; }).filter(function (i) {
      var s = S.srs['v:' + i]; return !s || s.due <= today();
    });
    main.append(h('p', { cls: 'muted' }, due.length + ' words due. ' + VOCAB.length + ' in total.'));
    main.append(h('button', { cls: 'primary', on: function () {
      var pick = shuffle(due).slice(0, 15);
      var items = pick.map(function (i) { return { ex: vocabEx(i), key: 'v:' + i, lesson: { id: 'vocab', title: 'Vocabulary' } }; });
      runSession({ title: 'Vocabulary', items: items, backHref: '#/vocab' });
    } }, 'Start quiz'));
    var list = h('div', { cls: 'card' });
    VOCAB.forEach(function (v) { list.append(h('div', { cls: 'vrow' }, h('strong', {}, v[0]), h('span', { cls: 'muted' }, ' — ' + v[1]))); });
    main.append(list);
  }

  // Hard test: typed and reordered answers from the test bank (tests.js),
  // drawn fresh each time. Not added to spaced repetition.
  function testItems(pool) {
    var items = [];
    pool.forEach(function (L) {
      var bank = (window.TESTBANK && window.TESTBANK[L.id]) || [];
      shuffle(bank.map(function (ex, idx) { return idx; })).slice(0, 10).forEach(function (idx) {
        items.push({ ex: bank[idx], key: 'test:' + L.id + ':' + idx, lesson: L });
      });
    });
    return shuffle(items);
  }
  function testPage(level) {
    nav('test');
    main.innerHTML = '';
    var pool = GRAMMAR.filter(function (L) { return level === 'all' || L.level === level; });
    var start = function () {
      runSession({
        title: 'Test', items: testItems(pool), quiet: true, noSrs: true, backHref: '#/test/' + level,
        makeItems: function () { return testItems(pool); },
        nextTopic: function () {
          var L = pool.filter(function (x) { return !isMastered(x.id); })[0];
          return L ? { title: L.title, href: '#/grammar/' + L.id } : null;
        },
        summaryNote: function (pct) {
          return pct >= PASS ? 'Test passed. Open the next topic to continue.' : 'Not passed yet. Redo the test, or retry the mistakes first.';
        }
      });
    };
    main.append(h('h1', {}, 'Mixed test: ' + (level === 'all' ? 'all levels' : level)));
    main.append(h('p', { cls: 'muted' }, 'Ten hard questions from each lesson: typed answers, sentence building and error correction. No feedback until the end. Pass mark: 80%.'));
    main.append(h('button', { cls: 'primary', on: start }, 'Start test'));
    main.append(h('p', {}, h('a', { href: '#/test/A1' }, 'A1 test'), ' · ', h('a', { href: '#/test/A2' }, 'A2 test'), ' · ', h('a', { href: '#/test/B1' }, 'B1 test'), ' · ', h('a', { href: '#/test/B2' }, 'B2 test'), ' · ', h('a', { href: '#/test/all' }, 'All levels')));
  }

  function progressPage() {
    nav('progress');
    main.innerHTML = '';
    main.append(h('h1', {}, 'Progress'));
    var card = h('div', { cls: 'card' });
    GRAMMAR.forEach(function (L) {
      var p = S.progress[L.id];
      card.append(h('div', { cls: 'prow' },
        h('a', { href: '#/grammar/' + L.id }, L.title),
        h('span', { cls: 'muted' }, (p ? (isMastered(L.id) ? 'Mastered' : 'Best ' + p.best + '%') : 'Not started') +
          (p && p.t1Passed ? ' · Test 1 passed' : '') + (p && p.t2Passed ? ' · Test 2 passed' : ''))));
    });
    main.append(card);
    var weak = GRAMMAR.filter(function (L) { var p = S.progress[L.id]; return p && !p.mastered; });
    if (weak.length) {
      main.append(h('h2', {}, 'Work on next'));
      weak.forEach(function (L) { main.append(h('p', {}, h('a', { href: '#/grammar/' + L.id }, L.title))); });
    }
  }

  // ---------- router ----------
  function route() {
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var page = parts[0];
    if (page === 'grammar' && parts[1] && parts[2] === 'test') lessonTestPage(parts[1], parseInt(parts[3] || '1', 10) === 2 ? 2 : 1);
    else if (page === 'grammar' && parts[1]) lessonPage(parts[1]);
    else if (page === 'grammar') grammarPage();
    else if (page === 'review') reviewPage();
    else if (page === 'vocab') vocabPage();
    else if (page === 'test') testPage(parts[1] || 'all');
    else if (page === 'progress') progressPage();
    else homePage();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
