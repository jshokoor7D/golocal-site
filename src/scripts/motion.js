// Site-wide motion: each animation plays once, when its graphic's center is 75% down the window.
// CSS: src/styles/motion.css. Both are emitted by BaseLayout on every page.
//
// The rule: something moves only when it shows the product doing something (a bar filling, a
// card arriving, an applicant being appointed, a chart drawing, a count stepping up). Page text,
// headings, cards and mock entrances never move, so they are visible on first paint.
//
// Markup:
//   data-a="up|pop|fade|slide|fill|draw|mask|count|tick|was|play"  an element that moves (see
//                          motion.css); a count also carries data-was, the value it steps from
//   data-d="150"           its delay in ms after its trigger fires
//   data-at                a trigger: when it is in view (see "A trigger starts" below), every
//                          [data-a] inside it (and itself) starts. A [data-a] outside any
//                          trigger is its own trigger.
//   data-at="select"       a trigger that waits until its page shows it (How it works: a tab's
//                          graphic, the first time its tab is shown). The page passes it to
//                          window.__motion.watch(el, byUser), or, before this script has run, adds
//                          [el, byUser] to window.__motionQ; from then on it starts like any other
//                          trigger. One the user has just shown (byUser: a tab clicked) also
//                          starts as soon as it is fully in the window, so it plays where they
//                          are looking. If the page's own script is not running (no .js on its
//                          .hiw), it is an ordinary trigger.
//   data-move=".sel"       the applicant card that moves from Interview (the column matching
//                          .sel in the same trigger) to Appointed; data-was="2" on a column
//                          count shows that value until the card lands
//
// Nothing is hidden unless the <head> gate (BaseLayout) put .motion on <html>, which it does
// only when JavaScript runs, IntersectionObserver exists and reduced motion is off. If this
// script never runs, or fails before it has finished setting up, the gate takes .motion off
// again after 3 seconds.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('motion')) return;

  var DUR = { up: 500, pop: 400, fade: 400, slide: 500, fill: 600, draw: 700, mask: 700,
    count: 650, tick: 300, was: 300, play: 1800 };
  var $ = function (sel, el) { return [].slice.call((el || document).querySelectorAll(sel)); };
  var delayOf = function (el) { return +(el.getAttribute('data-d') || 0); };

  $('[data-a]').forEach(function (el) {
    var d = delayOf(el);
    if (d) el.style.setProperty('--d', d + 'ms');
  });

  // when an element has finished, take its motion attributes off so it is exactly as written
  function settle(el) {
    el.removeAttribute('data-a');
    el.classList.remove('in', 'now');
    el.style.removeProperty('--d');
    if (!el.getAttribute('style')) el.removeAttribute('style');
  }

  // the elements a trigger starts: its own, not those of a trigger nested inside it
  function owned(trigger, sel) {
    return $(sel, trigger).filter(function (el) { return el.closest('[data-at]') === trigger || !el.closest('[data-at]'); });
  }
  function play(trigger, instant) {
    var els = owned(trigger, '[data-a]');
    if (trigger.hasAttribute('data-a')) els.unshift(trigger);
    var end = 0;
    els.forEach(function (el) {
      end = Math.max(end, delayOf(el) + (DUR[el.getAttribute('data-a')] || 500));
      if (instant) el.classList.add('now');
      // a count shows its earlier value until its step, so its .in waits for its delay
      if (!instant && el.getAttribute('data-a') === 'count') setTimeout(function () { el.classList.add('in'); }, delayOf(el));
      else el.classList.add('in');
    });
    // one cleanup per trigger, after its last step
    if (instant) { els.forEach(settle); return; }
    setTimeout(function () { els.forEach(settle); }, end + 60);
    owned(trigger, '[data-move]').forEach(move);
  }

  // Show `text` over a number while keeping the real one's place and width: the real text is
  // drawn transparent under an overlay. Returns the function that takes the overlay off.
  function overlay(el, text) {
    var o = document.createElement('span');
    o.setAttribute('aria-hidden', 'true');
    o.textContent = text;
    o.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;color:' + getComputedStyle(el).color;
    el.style.position = 'relative';
    el.style.color = 'transparent';
    el.appendChild(o);
    return function done() {
      o.remove();
      el.style.removeProperty('position');
      el.style.removeProperty('color');
      if (!el.getAttribute('style')) el.removeAttribute('style');
    };
  }
  // Applicant columns: the card (Joe Watts, written in Appointed) starts under the last card in
  // Interview, lifts, moves to Appointed and settles. With four columns it starts as Interview's
  // second card; with two columns (Interview and Appointed side by side, one card tall) it slides
  // across from the Interview column. The column counts show their earlier values until it lands.
  function move(card) {
    var board = card.closest('[data-at]');
    var from = board.querySelector(card.getAttribute('data-move'));
    if (!from) return;
    var cards = from.querySelectorAll('.ap-card');
    var last = cards[cards.length - 1];
    var a = last.getBoundingClientRect(), b = card.getBoundingClientRect();
    // room under the last Interview card for this one (four columns: every column is two cards
    // tall)? If not (two columns: Interview and Appointed share a one-card row), slide across
    var sideBySide = from.getBoundingClientRect().bottom - (a.bottom + 7) < b.height - 1;
    var dx = a.left - b.left;
    var dy = sideBySide ? 0 : a.bottom + 7 - b.top; // 7px: the gap between cards
    var wait = delayOf(card), dur = 900;
    var counts = $('[data-was]', board).map(function (c) {
      return overlay(c, c.getAttribute('data-was'));
    });
    var frames = sideBySide
      ? [
          { transform: 'translate(' + dx * 0.55 + 'px,0)', opacity: 0, offset: 0 },
          { transform: 'translate(' + dx * 0.3 + 'px,-3px) scale(1.03)', opacity: 1, offset: 0.35 },
          { transform: 'translate(0,-3px) scale(1.03)', opacity: 1, offset: 0.85 },
          { transform: 'none', opacity: 1, offset: 1 },
        ]
      : [
          { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0 },
          { transform: 'translate(' + dx + 'px,' + (dy - 4) + 'px) scale(1.03)', offset: 0.2 },
          { transform: 'translate(0,-4px) scale(1.03)', offset: 0.85 },
          { transform: 'none', offset: 1 },
        ];
    card.style.position = 'relative';
    card.style.zIndex = '1';
    var anim = card.animate(frames, { duration: dur, delay: wait, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
    var done = function () {
      card.style.removeProperty('position');
      card.style.removeProperty('z-index');
      if (!card.getAttribute('style')) card.removeAttribute('style');
    };
    setTimeout(function () { counts.forEach(function (f) { f(); }); }, wait + dur * 0.9);
    anim.onfinish = done;
  }

  // triggers: every [data-at], and every [data-a] that is not inside one; a data-at="select" trigger
  // waits (in `waiting`) until the page asks for it
  var waits = function (t) { return t.getAttribute('data-at') === 'select' && !!t.closest('.hiw.js'); };
  var all = $('[data-at]').concat($('[data-a]').filter(function (el) { return !el.parentElement.closest('[data-at]'); }));
  var triggers = all.filter(function (t) { return !waits(t); });
  var waiting = new Set(all.filter(waits));
  var pending = new Set(triggers);
  // A trigger starts when the vertical center of its graphic reaches 75% of the window height
  // from the top. If the page cannot scroll far enough for that (a graphic near the bottom of
  // the page), it starts once the graphic is fully in the window (or, for one taller than the
  // window, once the page is scrolled to the end).
  // A graphic already scrolled past (an anchor jump, or the page reloaded further down) shows
  // finished at once.
  // The observer keeps the set of graphics in or near the window; every scroll event (at most
  // one per frame) checks only those, directly, so a delayed frame can't make one miss its turn.
  var near = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var t = e.target;
      if (!pending.has(t)) return;
      if (e.isIntersecting) near.add(t);
      else {
        near.delete(t);
        if (e.boundingClientRect.bottom <= 0) fire(t, true);
      }
    });
    check();
  });
  function check() {
    var vh = innerHeight, line = vh * 0.75;
    var left = document.documentElement.scrollHeight - vh - scrollY; // scroll still possible
    near.forEach(function (t) {
      var r = t.getBoundingClientRect(), center = (r.top + r.bottom) / 2;
      if (r.bottom <= 0) return fire(t, true); // already above the window
      if (center <= line) return fire(t, false);
      if (shown.has(t) && r.top >= -0.5 && r.bottom <= vh + 0.5) return fire(t, false); // just shown, in full
      if (center - left <= line) return; // it will get there
      if (r.top >= -0.5 && r.bottom <= vh + 0.5) fire(t, false);
      else if (r.height > vh && left < 1) fire(t, false);
    });
  }
  function fire(t, instant) {
    pending.delete(t);
    near.delete(t);
    io.unobserve(t);
    play(t, instant);
    if (!pending.size && !waiting.size) {
      io.disconnect();
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
    }
  }
  // a waiting trigger, now shown by its page: from here it starts by the rule above
  var shown = new Set();
  function watch(t, byUser) {
    if (!waiting.has(t)) return;
    waiting.delete(t);
    if (byUser) shown.add(t);
    pending.add(t);
    io.observe(t);
  }
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', check);
  triggers.forEach(function (t) { io.observe(t); });
  (window.__motionQ || []).forEach(function (q) { watch(q[0], q[1]); });
  // set last: if anything above threw, the gate's 3-second fallback takes .motion off
  window.__motion = { watch: watch };
})();
