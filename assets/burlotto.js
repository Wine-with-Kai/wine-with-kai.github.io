(function () {
  /* ---- Call the wine ---- */
  var form = document.getElementById('caller'), out = document.getElementById('verdict');
  var names = { m: 'Monvigliero', a: 'Acclivi', c: 'Cannubi', t: 'Castelletto' };
  var years = {
    vold: { firm: '2001, 2004, 2006 or 2008', round: '2000, 2003, 2007 or 2009', light: '2005, or less likely 2002' },
    old: { firm: '2010 or 2013', round: '2011', light: '2012 or 2014' },
    mid: { firm: '2016', round: '2015 or 2017', light: 'no obvious match: recheck its age, then think 2014 or 2018' },
    young: { firm: '2019 or 2021', round: '2020', light: '2018' }
  };
  function val(n) { var e = form.querySelector('input[name=' + n + ']:checked'); return e && e.value; }
  function update() {
    var score = { m: 0, a: 0, c: 0, t: 0 }, n = 0, html = '';
    [['nose', 3], ['tannin', 2], ['frame', 2]].forEach(function (q) {
      var v = val(q[0]);
      if (v) { n++; score[v] += q[1]; }
    });
    var age = val('age'), style = val('style');
    if (n) {
      var rank = Object.keys(score).sort(function (x, y) { return score[y] - score[x]; });
      var tie = score[rank[0]] === score[rank[1]];
      var sure = n < 3 ? 'Early lean' : score[rank[0]] === 7 ? 'All three clues agree' : score[rank[0]] >= 5 ? 'Good lean' : 'Split clues';
      html += '<p><strong>Wine: ' + (tie ? names[rank[0]] + ' or ' + names[rank[1]] : names[rank[0]]) + '.</strong> ' + sure + '.' +
        (!tie && score[rank[1]] ? ' Next most likely: ' + names[rank[1]] + '.' : '') + '</p>';
      if (rank[0] === 't' && !tie && age && age !== 'young') {
        html += '<p>Something does not fit: Castelletto only exists from 2018 to 2021. If the wine is truly older, reconsider Cannubi.</p>';
      }
    }
    if (age && style) html += '<p><strong>Vintage: ' + years[age][style] + '.</strong></p>';
    else if (age || style) html += '<p>Answer both age and season to get a vintage.</p>';
    out.innerHTML = html || '<p>Pick what you find in the glass and a call appears here.</p>';
  }
  form.addEventListener('change', update);
  form.addEventListener('reset', function () { setTimeout(update, 0); });
  update();

  /* ---- Quiz: the right answer is listed first, then shuffled ---- */
  var Q = [
    ['Green olive, brine, white and black pepper over red fruit. Which wine?', ['Monvigliero', 'Cannubi', 'Castelletto', 'Acclivi'], 'Whole clusters give the olive, herb and pepper register. The other three are destemmed.'],
    ['You are sure it is Castelletto. Which vintages are possible?', ['2018 to 2021', '2000 to 2021', '2015 to 2022', '2016 only'], 'The first Castelletto was 2018, and no single crus were bottled in 2022.'],
    ['Someone calls a single-cru Burlotto from 2022. What do you say?', ['It does not exist', 'It must be Cannubi', 'It must be Monvigliero', 'It must be a magnum'], 'In 2022 the fruit went into one estate Barolo.'],
    ['Dense dark fruit, a balsamic edge and a muscular frame. Which wine?', ['Castelletto', 'Monvigliero', 'Acclivi', 'Pelaverga'], 'Castelletto shares the Lequio Formation with Serralunga, across the valley.'],
    ['Pale, airy and floral with fine tannin, but no stem or olive note. Which wine?', ['Acclivi', 'Monvigliero', 'Castelletto', 'Cannubi'], 'Acclivi carries the Verduno lift without the whole clusters.'],
    ['The wine is very pale. What does that prove?', ['Very little', 'It is old', 'It is Castelletto', 'It is a hot year'], 'Monvigliero can be among the palest of Barolos even when young. Judge age by the rim and the aromas.'],
    ['Soft, open and ripe, with cherry and rose but nothing herbal. What is the trap?', ['A warm-year Cannubi taken for Monvigliero', 'A cool-year Monvigliero taken for Castelletto', 'A 2022 cru', 'An old Pelaverga'], 'Softness alone does not make Monvigliero. Look for the stems.'],
    ['Young, with bright acid and firm, plentiful tannin. Which vintages?', ['2019 or 2021', '2018 or 2020', '2015 or 2017', '2011 or 2012'], '2019 and 2021 are the structured young years.'],
    ['Young, silky and already open. Which vintage comes first?', ['2020', '2021', '2019', '2016'], '2020 is the round, early-opening year next to 2019 and 2021.'],
    ['Which wine spends about two months under a submerged cap?', ['Monvigliero', 'Cannubi', 'Acclivi', 'Castelletto'], 'The other three have daily pumping over and punching down.'],
    ['Around ten years old, deep, still firm and not ready to give everything. Which vintage?', ['2016', '2017', '2015', '2018'], '2016 is the structured year between two warm ones.'],
    ['Old, austere and still tannic, the firmest of its decade. Which vintage?', ['2006', '2007', '2003', '2000'], '2006 was powerful and slow to open. The other three were warm, softer years.'],
    ['Old, with raisined fruit, low acid and a drying finish. Which vintage?', ['2003', '2004', '2008', '2001'], 'The 2003 heatwave cooked the fruit. The other three kept their balance.'],
    ['Tapenade and thyme beside truffle and leather, in a clearly old wine. Which wine?', ['Monvigliero', 'Castelletto', 'Cannubi', 'Acclivi'], 'The olive and thyme signature lasts: tasters found it in the 2004, 2006, 2008 and 2009.'],
    ['Flight two: which clue finds the Burgundy?', ['The softest tannin', 'Stem and herb notes', 'The palest colour', 'The highest acidity'], 'Both the Burgundy and Monvigliero use whole clusters, so stems cannot separate them. Nebbiolo grips far harder than Pinot Noir.'],
    ['Flight one, 2018: the densest glass, with steely acid and tannin that coats. Which wine?', ['Castelletto', 'Monvigliero', 'Cannubi'], 'Castelletto shares its soil with Serralunga, and it was the most austere of the three.'],
    ['Flight three, 2011: thyme and tapenade, with a soft finish. Which wine?', ['Monvigliero', 'Cannubi'], 'The 2011 Cannubi was the chewier one, with tannin that builds on the finish.'],
    ['Which parcel sits in sandy marl and faces mostly east?', ['Cannubi', 'Monvigliero', 'Castelletto', 'Neirane'], 'Burlotto farms 0.7 hectares in Cannubi Valletta.']
  ];
  var box = document.getElementById('quiz'), order, i, right;
  function shuffle(a) {
    a = a.slice();
    for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; }
    return a;
  }
  function el(tag, text, cls) { var e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; }
  function start() { order = shuffle(Q); i = 0; right = 0; show(); }
  function show(focus) {
    box.innerHTML = '';
    if (i === order.length) {
      box.appendChild(el('p', 'You scored ' + right + ' out of ' + order.length + '.'));
      var again = el('button', 'Start again', 'btn go'); again.onclick = start; box.appendChild(again); again.focus(); return;
    }
    var q = order[i];
    box.appendChild(el('p', 'Question ' + (i + 1) + ' of ' + order.length, 'soft'));
    var h = el('h3', q[0]); h.tabIndex = -1; h.style.marginTop = '0'; box.appendChild(h);
    var bs = shuffle(q[1]).map(function (a) {
      var b = el('button', a);
      b.onclick = function () {
        var ok = a === q[1][0]; if (ok) right++;
        bs.forEach(function (x) { x.disabled = true; if (x.textContent === q[1][0]) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        var r = el('p', (ok ? 'Correct. ' : 'Not quite: ' + q[1][0] + '. ') + q[2]); r.setAttribute('role', 'status'); box.appendChild(r);
        var n = el('button', i + 1 === order.length ? 'See your score' : 'Next question', 'btn go');
        n.onclick = function () { i++; show(true); }; box.appendChild(n); n.focus();
      };
      box.appendChild(b); return b;
    });
    if (focus) h.focus({ preventScroll: true });
  }
  start();

  /* ---- Vintages: one year on stage at a time ---- */
  var years2 = [].slice.call(document.querySelectorAll('#years button'));
  var cards = [].slice.call(document.querySelectorAll('#stage .vint'));
  var step = document.getElementById('step'), at = 0;
  function pick(n) {
    at = n;
    cards.forEach(function (c, x) { c.hidden = x !== n; });
    years2.forEach(function (b, x) { b.setAttribute('aria-pressed', String(x === n)); });
    step.children[0].disabled = n === 0;
    step.children[1].disabled = n === cards.length - 1;
  }
  years2.forEach(function (b, x) { b.onclick = function () { pick(x); }; });
  step.onclick = function (e) { var d = e.target.getAttribute('data-step'); if (d) pick(at + Number(d)); };
  pick(cards.length - 7); /* open on 2016, the benchmark year */

  /* ---- Mark the current chapter, and ease headings in ---- */
  if (!('IntersectionObserver' in window)) return;
  var links = [].slice.call(document.querySelectorAll('.local a'));
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.chapter').forEach(function (c) { spy.observe(c); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ease = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('wait'); ease.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (r) {
    if (r.getBoundingClientRect().top > innerHeight) { r.classList.add('wait'); ease.observe(r); }
  });
})();
