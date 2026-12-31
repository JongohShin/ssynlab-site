/* The duck of the header logo (_includes/logo.html), set in motion: two parallel strands, yellow and navy,
   twist into a double helix, and from the helix the neck and the tail grow until the two strands meet and
   make the duck. It holds, runs back to two strands, and starts again, once every ROUND seconds.
   The still duck in logo.html is the end state; it is hidden only while this script draws, so without
   JavaScript the logo is simply complete. The letters move in CSS (style.css, .logo-y and following); this
   script reads its time from that same CSS animation, so duck and letters stay together and stop together
   when the logo is off screen. */
(function () {
  var ROUND = 6, FORM = 2, BACK = 5.3, END = 5.9;   // seconds: duck complete, duck starts back, two strands again
  // Centre lines of the finished duck, x and y in turn, as four arms that start at one crossing of the helix:
  // Y yellow, N navy; L towards the left end, R towards the right.
  var ARMS = {
    YL: [215.7,286.6,212.4,290.2,209,293.9,205.5,297.4,201.7,300.7,197.8,303.7,193.6,306.3,189.2,308.3,184.5,309.5,179.7,309.7,175,309,170.4,307.4,166.2,305,162.2,302.1,158.6,298.7,155.2,295.1,151.8,291.5,148.3,287.9,144.8,284.4,141.1,281,137.4,277.6,133.7,274.3,130,270.9,126.2,267.6,122.4,264.4,118.7,261.1,115,257.7,111.4,254.2,107.9,250.7,104.4,247.1,101,243.4,97.6,239.8,94.2,236.1,90.7,232.5,87.1,229.1,83.3,225.9,79.3,223,75,220.4,70.6,218,66.1,215.9,61.5,214,56.8,212.3,52.1,210.8,47.2,209.6,42.3,208.8,37.4,208.3,32.4,208.1,27.5,208.5,22.6,209.2,17.7,210.3,12.9,211.7,11,212.3],
    YR: [215.7,286.6,219.1,282.8,222.4,279.1,225.8,275.4,229.4,271.9,233.1,268.6,237.1,265.7,241.4,263.5,246,262.1,250.8,261.6,255.5,262.2,260.2,263.7,264.6,265.8,268.8,268.4,272.9,271.3,276.8,274.3,280.7,277.5,284.6,280.7,288.4,283.8,292.4,286.9,296.4,289.8,300.6,292.6,304.9,295,309.4,297,314.1,298.4,318.9,299.1,323.7,298.9,328.3,297.7,332.7,295.6,336.7,292.8,340.3,289.4,343.6,285.7,346.6,281.8,349.6,277.8,352.5,273.7,355.5,269.7,358.4,265.6,361.3,261.6,364.2,257.5,367.1,253.4,370,249.4,372.9,245.3,375.8,241.2,378.7,237.2,381.6,233.1,384.5,229,387.4,224.9,390.2,220.8,393.1,216.7,396,212.6,398.9,208.5,401.8,204.4,404.7,200.4,407.6,196.3,410.6,192.3,413.6,188.3,416.7,184.4,420,180.6,423.3,176.9,426.8,173.3,430.4,169.9,434.2,166.7,438.2,164,442.6,162.1,447.2,161.2,451.7,161.6,455.6,163.4,458.5,166.5,460.1,170.6,460.1,175.1,458.9,179.6,456.7,183.9,453.7,187.7,450.2,191.2,446.4,194.4,442.3,197.2,438,199.8,433.6,202.1,429.1,204.1,424.5,205.9,419.7,207.4,414.9,208.7,410,209.7,405.1,210.6,400.2,211.5,395.3,212.5,390.4,213.4,385.4,214.2,380.5,214.8,375.5,215.1,370.5,215.4,365.5,215.4,360.5,215.4,355.5,215.3,350.5,215.1,345.5,214.8,340.5,214.4,335.6,214,330.6,213.5,325.6,212.9,320.6,212.3,315.7,211.8,310.7,211.2,305.7,210.7,300.8,210.2,295.8,209.8,290.8,209.3,285.8,208.7,280.9,208,276,207.3,271,206.5,266.1,205.5,261.2,204.5,256.4,203.3,251.6,201.9,246.8,200.3,242.1,198.6,237.5,196.8,232.9,194.8,228.4,192.6,224,190.3,219.7,187.8,215.5,185.1,211.5,182.1,207.7,178.9,204.1,175.5,200.7,171.8,197.6,168,194.9,163.8,192.6,159.4,190.8,154.8,189.5,150,188.8,145.2,188.5,140.2,188.6,135.3,189.2,130.3,190.1,125.4,191.2,120.6,192.5,115.7,193.8,110.9,194.4,108.3],
    NL: [215.7,286.6,212.3,283,208.8,279.4,205.2,275.9,201.6,272.5,197.7,269.4,193.6,266.7,189.2,264.6,184.6,263.3,179.9,263,175.1,263.7,170.5,265.3,166.2,267.6,162.1,270.4,158.1,273.4,154.3,276.6,150.5,279.8,146.6,283,142.8,286.2,138.9,289.3,135,292.5,131.1,295.6,127.1,298.6,123.1,301.6,119,304.2,114.7,306.2,110.1,307.4,105.3,307.9,100.5,307.8,95.6,307.1,91,305.6,86.6,303.5,82.6,300.7,79.1,297.3,76.1,293.4,73.8,289.2,72.1,284.6,71,279.8,70.6,274.8,70.6,269.9,71.1,265,72,260.1,73.3,255.3,75,250.6,77,246.1,79.3,241.6,81.7,237.3,84.2,233,86.8,228.7,89.4,224.4,92,220.1,94.6,215.8,97.1,211.6,99.7,207.2,102.1,202.9,104.5,198.5,106.8,194,108.9,189.5,110.9,184.9,112.7,180.3,114.3,175.6,115.7,170.8,116.9,165.9,117.6,161,118,156.1,117.9,151.2,117.2,146.3,115.8,141.6,113.8,137.1,111.2,133,108,129.3,104.3,126.1,100.2,123.4,95.8,121.1,91.2,119.3,86.4,117.8,81.6,116.7,76.7,115.6,71.8,114.7,66.8,113.9,61.9,113,57,112,52.2,110.8,47.5,109.3,43.1,107.3,39.4,104.6,37,101.2,36.4,97.5,38,94,41.2,91.3,45.4,89.3,50,87.5,54.6,85.7,59.1,83.6,63.6,81.3,67.9,78.8,72,76.1,75.7,73,78.6,69.4,80.6,65.1,81.9,60.4,83.1,55.6,84.4,50.8,86.1,46.1,88.3,41.7,91,37.6,94.2,33.8,97.7,30.4,101.6,27.3,105.7,24.5,110.1,22.1,114.6,20.1,119.3,18.5,124.1,17.3,129,16.5,134,16.1,139,16.1,143.9,16.4,148.8,17.1,153.7,18.2,158.4,19.7,163,21.5,167.4,23.8,171.6,26.5,175.6,29.5,179.3,32.8,182.7,36.4,185.7,40.3,188.4,44.5,190.8,48.8,192.9,53.3,194.6,58,195.9,62.8,196.9,67.7,197.5,72.6,197.8,77.6,197.8,82.6,197.5,87.6,197,92.5,196.4,97.5,195.5,102.4,194.6,107.3,194.4,108.3],
    NR: [215.7,286.6,219.2,290.2,222.8,293.7,226.5,297.1,230.3,300.2,234.3,303.1,238.6,305.5,243.2,307.3,247.9,308.3,252.7,308.3,257.4,307.4,261.9,305.6,266,303,269.8,299.9,273.4,296.4,276.7,292.7,279.8,288.8,282.8,284.8,285.7,280.7,288.6,276.7,291.5,272.6,294.5,268.6,297.7,264.8,301.1,261.1,304.8,257.9,308.8,255.2,313.2,253.3,317.9,252.4,322.7,252.4,327.5,253.3,332.2,254.8,336.6,256.8,340.8,259.4,344.7,262.4,348.5,265.7,352.1,269.1,355.7,272.6,359.3,276,362.9,279.5,366.5,283,370.1,286.4,373.7,289.9,377.2,293.5,380.6,297.1,383.9,300.9,387.1,304.7,390.2,308.7,393.2,312.7,396.1,316.7,399,320.7,400.7,323.1]
  };
  var WIDTH = 16, GAP = 6;            // line width; white edge where one strand passes over the other
  var STEP = 3, REACH = 210;          // spacing of the points; length of each arm while the strands are straight
  var LOBE = 68, AMP = 25, APART = 25; // helix: length and height of a lobe; half the distance of the two strands
  var FROM = [215, 205];              // where the first crossing stands while the strands are straight

  var keys = ['YL', 'YR', 'NL', 'NR'];
  function ease(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  // The same line with a point every STEP.
  function even(flat) {
    var out = [[flat[0], flat[1]]], left = STEP;
    for (var i = 2; i < flat.length; i += 2) {
      var ax = flat[i - 2], ay = flat[i - 1], dx = flat[i] - ax, dy = flat[i + 1] - ay, len = Math.sqrt(dx * dx + dy * dy), at = left;
      while (at <= len) { out.push([ax + dx * at / len, ay + dy * at / len]); at += STEP; }
      left = at - len;
    }
    out.push([flat[flat.length - 2], flat[flat.length - 1]]);
    return out;
  }
  var duck = {}, anchor;
  keys.forEach(function (k) { duck[k] = even(ARMS[k]); });
  anchor = duck.YL[0];

  // An arm while the strands are straight (q = 0) up to the finished twist (q = 1), measured from the first crossing.
  function strand(k, q) {
    var right = k.charAt(1) === 'R', up = k.charAt(0) === 'Y' ? 1 : -1, out = [];
    for (var x = 0; x <= REACH; x += STEP) {
      var e = ease(q * 1.6 - x / REACH * 0.6), u = x / LOBE;
      var wave = u > (right ? 2.5 : 1.5) ? -APART : (right ? -1 : 1) * AMP * Math.sin(Math.PI * u);
      out.push([(right ? 1 : -1) * x, up * (-(1 - e) * APART + e * wave)]);
    }
    return out;
  }
  // Directions and lengths of the pieces of a line; bending is done on these, so that no piece is squeezed.
  function turns(line) {
    var a = [], l = [], last = 0;
    for (var i = 1; i < line.length; i++) {
      var dx = line[i][0] - line[i - 1][0], dy = line[i][1] - line[i - 1][1], t = Math.atan2(dy, dx);
      if (i > 1) t += 2 * Math.PI * Math.round((last - t) / (2 * Math.PI));
      a.push(last = t); l.push(Math.sqrt(dx * dx + dy * dy));
    }
    return { a: a, l: l };
  }
  var bend = {};
  keys.forEach(function (k) {
    var n = Math.min(REACH / STEP + 1, duck[k].length);
    var from = turns(strand(k, 1).slice(0, n)), to = turns(duck[k].slice(0, n));
    var off = 2 * Math.PI * Math.round((to.a[1] - from.a[1]) / (2 * Math.PI));
    to.a = to.a.map(function (t) { return t - off; });
    bend[k] = { from: from, to: to };
  });
  function bent(k, e) {
    var f = bend[k].from, t = bend[k].to, x = 0, y = 0, out = [[0, 0]];
    for (var i = 0; i < f.a.length; i++) {
      var a = f.a[i] + (t.a[i] - f.a[i]) * e, l = f.l[i] + (t.l[i] - f.l[i]) * e;
      out.push([x += l * Math.cos(a), y += l * Math.sin(a)]);
    }
    return out;
  }
  function moved(line, x, y) { return line.map(function (p) { return [p[0] + x, p[1] + y]; }); }

  // The four arms at s, from 0 (two straight strands) to 1 (the duck).
  function pose(s) {
    var t = s * 4, out = {};
    keys.forEach(function (k) {
      if (t < 1.3) out[k] = moved(strand(k, ease(t / 1.3)), FROM[0], FROM[1]);
      else if (t < 2.4) {
        var e = ease((t - 1.3) / 1.1);
        out[k] = moved(bent(k, e), FROM[0] + (anchor[0] - FROM[0]) * e, FROM[1] + (anchor[1] - FROM[1]) * e);
      } else {
        var all = duck[k], n = Math.min(REACH / STEP + 1, all.length);
        out[k] = all.slice(0, Math.round(n + (all.length - n) * ease((t - 2.4) / 1.6)));
      }
    });
    return out;
  }

  // Where the two strands cross: [index on yellow, index on navy, navy passes over]. In a double helix every
  // crossing turns the same way, so the side from which the other strand comes tells which one is on top.
  function crossings(y, n) {
    var out = [];
    for (var i = 1; i < y.length; i++) for (var j = 1; j < n.length; j++) {
      var a = y[i - 1], b = y[i], c = n[j - 1], d = n[j];
      if (Math.abs(a[0] - c[0]) > 2 * STEP || Math.abs(a[1] - c[1]) > 2 * STEP) continue;
      var rx = b[0] - a[0], ry = b[1] - a[1], sx = d[0] - c[0], sy = d[1] - c[1], w = rx * sy - ry * sx;
      if (!w) continue;
      var u = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / w, v = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / w;
      if (u < 0 || u > 1 || v < 0 || v > 1) continue;
      if (!out.length || i - out[out.length - 1][0] > 4) out.push([i, j, w > 0]);
    }
    return out;
  }
  function d(line) {
    var s = '';
    for (var i = 0; i < line.length; i++) s += (i ? ' ' : 'M') + line[i][0].toFixed(1) + ' ' + line[i][1].toFixed(1);
    return s;
  }
  // The five paths of one picture: both strands, then at every crossing the strand that passes over, with its white edge.
  function picture(s) {
    var arm = pose(s);
    var y = arm.YL.slice().reverse().concat(arm.YR.slice(1)), n = arm.NL.slice().reverse().concat(arm.NR.slice(1));
    var out = { y: d(y), n: d(n), edge: '', overY: '', overN: '' };
    crossings(y, n).forEach(function (c) {
      var navy = c[2], line = navy ? n : y, at = navy ? c[1] : c[0];
      if (at < 4 || at > line.length - 4) return;
      out.edge += d(line.slice(Math.max(0, at - 5), at + 5));
      out[navy ? 'overN' : 'overY'] += d(line.slice(Math.max(0, at - 7), at + 7));
    });
    return out;
  }

  // 0 to 1 and back over one round; 1 means that the still duck shows.
  function stage(t) {
    if (t < FORM) return Math.max(0, (t - 0.13) / (FORM - 0.13));
    if (t < BACK) return 1;
    return t < END ? 1 - (t - BACK) / (END - BACK) : 0;
  }

  var svg = document.querySelector('svg.logo-mark'), still = svg && svg.querySelector('.logo-duck');
  if (!still || !window.requestAnimationFrame) return;
  var group = document.createElementNS('http://www.w3.org/2000/svg', 'g'), part = {};
  [['y', '#FCCC00', 'round', 0], ['n', '#172C68', 'round', 0], ['edge', 'var(--bg, #fff)', 'butt', GAP],
    ['overY', '#FCCC00', 'butt', 0], ['overN', '#172C68', 'butt', 0]].forEach(function (p) {
    var path = part[p[0]] = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('style', 'fill:none;stroke-linejoin:round;stroke:' + p[1] + ';stroke-linecap:' + p[2] + ';stroke-width:' + (WIDTH + p[3]));
    group.appendChild(path);
  });
  still.parentNode.insertBefore(group, still);

  var letter = svg.querySelector('.logo-y'), own = 0, before = 0, shown = -1;
  function clock(now) {
    var a = letter && letter.getAnimations && letter.getAnimations()[0];
    if (a && a.currentTime !== null) return a.currentTime / 1000 % ROUND;
    if (svg.classList.contains('on')) own += Math.min(100, now - before);
    before = now;
    return own / 1000 % ROUND;
  }
  function draw(now) {
    var s = stage(clock(now));
    if (s !== shown) {
      if (s < 1) { var p = picture(s); for (var k in p) part[k].setAttribute('d', p[k]); }
      still.style.visibility = s < 1 ? 'hidden' : '';
      group.style.visibility = s < 1 ? '' : 'hidden';
      shown = s;
    }
    window.requestAnimationFrame(draw);
  }
  window.requestAnimationFrame(draw);
})();
