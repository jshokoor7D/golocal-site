// Site-wide motion: one IntersectionObserver per page, each animation plays once.
// CSS: src/styles/motion.css. Both are emitted by BaseLayout on every page.
//
// Markup:
//   data-a="up|rise|pop|fade|slide|fill|draw|mask"  an element that moves (see motion.css)
//   data-d="150"           its delay in ms after its trigger fires
//   data-at                a trigger: when it comes into view, every [data-a] inside it (and
//                          itself) starts. A [data-a] outside any trigger is its own trigger.
//   data-stagger="70"      on a container: its direct children get data-a (data-stagger-a,
//                          default "up") and delays data-stagger-from + i * 70
//   data-count             a number counted up from 0 (inside hidden-from-screen-reader mocks)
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

  var DUR = { up: 500, rise: 600, pop: 400, fade: 400, slide: 500, fill: 600, draw: 700, mask: 700 };
  var $ = function (sel, el) { return [].slice.call((el || document).querySelectorAll(sel)); };
  var delayOf = function (el) { return +(el.getAttribute('data-d') || 0); };

  // staggered lists: give each child a kind and a delay
  $('[data-stagger]').forEach(function (list) {
    var step = +list.getAttribute('data-stagger');
    var from = +(list.getAttribute('data-stagger-from') || 0);
    var kind = list.getAttribute('data-stagger-a') || 'up';
    [].slice.call(list.children).forEach(function (c, i) {
      if (!c.hasAttribute('data-a')) c.setAttribute('data-a', kind);
      if (!c.hasAttribute('data-d')) c.setAttribute('data-d', from + i * step);
    });
  });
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
      el.classList.add('in');
    });
    // one cleanup per trigger, after its last step
    if (instant) { els.forEach(settle); return; }
    setTimeout(function () { els.forEach(settle); }, end + 60);
    owned(trigger, '[data-count]').forEach(count);
    owned(trigger, '[data-move]').forEach(move);
  }

  // A number counted up from 0 (800ms, ease-out). The real text keeps its place and width,
  // drawn transparent, under an overlay that shows the count.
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
  function count(el) {
    var target = +el.textContent.trim();
    var start = +(el.getAttribute('data-count') || 0); // delay in ms
    var done = overlay(el, '0');
    var label = el.lastChild;
    setTimeout(function () {
      var t0 = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - t0) / 800);
        label.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(frame); else done();
      })(t0);
    }, start);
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

  // triggers: every [data-at], and every [data-a] that is not inside one
  var triggers = $('[data-at]').concat($('[data-a]').filter(function (el) { return !el.parentElement.closest('[data-at]'); }));
  var pending = new Set(triggers);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var t = e.target;
      if (!pending.has(t)) return;
      if (e.isIntersecting) fire(t, false);
      // already scrolled past (an anchor jump, or the page reloaded further down): show at once
      else if (e.boundingClientRect.bottom < 0) fire(t, true);
    });
  }, { rootMargin: '0px 0px -30% 0px' });
  function fire(t, instant) {
    pending.delete(t);
    io.unobserve(t);
    play(t, instant);
    if (!pending.size) { bottom.disconnect(); sentinel.remove(); }
  }
  // At the very bottom of the page, the last sections may never reach the trigger line: when
  // the end of the page comes into view, play whatever is on screen.
  var sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sentinel);
  var bottom = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    pending.forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) fire(t, false);
    });
  });
  bottom.observe(sentinel);
  triggers.forEach(function (t) { io.observe(t); });
  // set last: if anything above threw, the gate's 3-second fallback takes .motion off
  window.__motion = 1;
})();
