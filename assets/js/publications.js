/* Publications page: the year bars.
   Without this file each bar is a plain link to its year. With it:
   - pointing at a bar (or focusing it) shows that year's count in the sentence above;
   - pressing a bar shows only that year's papers; pressing it again, or "Show all years", brings the rest back;
   - on wide screens the strip stays at the top (CSS) and the bar of the year being read is marked;
   - the total counts up once when the page opens.
   The bars and the count-up play for every visitor (the owner's decision, 2026-12-05). Only the smooth scroll
   back to the top of the list follows the device's "reduce motion" setting. */
(function () {
  var strip = document.getElementById('year-strip');
  var readout = document.getElementById('pub-readout');
  if (!strip || !readout) return;
  var nav = strip.querySelector('.year-bars');
  var bars = Array.prototype.slice.call(nav.querySelectorAll('a[data-year]'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-year[data-year]'));
  var extras = Array.prototype.slice.call(document.querySelectorAll('#pub-list > .pub-year:not([data-year])'));
  var reset = document.getElementById('year-reset');
  var status = document.getElementById('pub-status');
  var sentinel = document.querySelector('.year-sentinel');
  var list = document.getElementById('pub-list');
  var total = parseInt(readout.getAttribute('data-total'), 10);
  var since = readout.getAttribute('data-since');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;   // used for page scrolling only
  var selected = null;   // the year the list is filtered to, or null
  var pointed = null;    // the year under the pointer or keyboard focus, or null
  var stuck = false;
  var counting = false;

  function phrase(n, year) { return n + (n === 1 ? ' paper in ' : ' papers in ') + year + '.'; }
  function countOf(year) {
    for (var i = 0; i < bars.length; i++) if (bars[i].getAttribute('data-year') === year) return parseInt(bars[i].getAttribute('data-n'), 10);
    return 0;
  }
  function show() {
    if (counting) return;
    var year = pointed || selected;
    readout.textContent = year ? phrase(countOf(year), year) : total + ' papers since ' + since + '.';
  }

  function select(year) {
    selected = (year === selected) ? null : year;
    nav.classList.toggle('filtered', !!selected);
    bars.forEach(function (a) {
      var on = a.getAttribute('data-year') === selected;
      a.classList.toggle('is-on', on);
      a.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (selected) a.classList.remove('is-current');
    });
    groups.forEach(function (g) { g.hidden = !!selected && g.getAttribute('data-year') !== selected; });
    extras.forEach(function (g) { g.hidden = !!selected; });
    reset.hidden = !selected;
    counting = false;
    show();
    status.textContent = selected ? 'Showing ' + phrase(countOf(selected), selected) : 'Showing all ' + total + ' papers.';
    // The list just changed length: if the reader was deep in it, bring its start back under the strip.
    if (stuck) list.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    spy();
  }

  bars.forEach(function (a) {
    var year = a.getAttribute('data-year');
    a.setAttribute('role', 'button');
    a.setAttribute('aria-pressed', 'false');
    // After a press that brings every year back, the sentence goes back to the total too
    // (on a touch screen nothing else would tell it that the finger has left the bar).
    var press = function (e) { e.preventDefault(); select(year); if (!selected) { pointed = null; show(); } };
    a.addEventListener('click', press);
    a.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Spacebar') press(e); });
    a.addEventListener('mouseenter', function () { pointed = year; counting = false; show(); });
    a.addEventListener('mouseleave', function () { pointed = null; show(); });
    a.addEventListener('focus', function () { pointed = year; counting = false; show(); });
    a.addEventListener('blur', function () { pointed = null; show(); });
  });
  reset.addEventListener('click', function () {
    var back = selected;
    select(selected);
    // The button is about to disappear, so hand keyboard focus back to the bar it undid.
    for (var i = 0; i < bars.length; i++) if (bars[i].getAttribute('data-year') === back) bars[i].focus();
    pointed = null;
    show();
  });

  // Which year is being read: the last group whose top has passed under the strip.
  // The strip counts as stuck once the marker just above it has left the top of the window,
  // and only where the stylesheet makes it sticky (wide, tall screens).
  var queued = false;
  function spy() {
    queued = false;
    stuck = !!sentinel && window.getComputedStyle(strip).position === 'sticky' && sentinel.getBoundingClientRect().bottom <= 0;
    strip.classList.toggle('stuck', stuck);
    var current = null;
    if (stuck && !selected) {
      var line = strip.getBoundingClientRect().bottom + 48;
      for (var i = 0; i < groups.length; i++) if (groups[i].getBoundingClientRect().top <= line) current = groups[i].getAttribute('data-year');
    }
    bars.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('data-year') === current); });
  }
  function onScroll() { if (!queued) { queued = true; window.requestAnimationFrame(spy); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  spy();

  // Count up to the total once, when the page opens at the top.
  if (window.requestAnimationFrame && window.pageYOffset < 200) {
    counting = true;
    var start = null;
    var step = function (t) {
      if (!counting) return;
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / 900);
      readout.textContent = Math.round(total * (1 - Math.pow(1 - p, 3))) + ' papers since ' + since + '.';
      if (p < 1) window.requestAnimationFrame(step); else { counting = false; show(); }
    };
    window.requestAnimationFrame(step);
    // If the browser draws no frames (a tab opened in the background), still end on the real total.
    window.setTimeout(function () { if (counting) { counting = false; show(); } }, 1500);
  }
})();
