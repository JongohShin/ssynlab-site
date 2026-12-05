/* Home page hero animation.

   Particles gather into four shapes in turn: a microbe, a ring of genome-scale data, a neural network
   and a DNA helix. That is the lab's cycle: start from a microbe, measure, learn, build.
   Everything is drawn here on a <canvas>; no image, video or library is loaded.

   Markup: index.html (#hero). Styles: "Home hero" in assets/css/style.css.
   To adjust: COUNT (particles), HOLD (seconds per shape), COLORS, and the four blocks inside target().
   Each shape lives in a box of about -1.3..1.3 across and -1.05..1.05 down, with (0, 0) at its center.

   It plays for every visitor, whatever the device's "reduce motion" setting (the owner's decision, 2026-12-05:
   on many Windows PCs that setting is off for speed and the picture simply looked broken).
   Whoever wants it still can stop it with the pause button, which is always shown. */
(function () {
  'use strict';

  var hero = document.getElementById('hero');
  if (!hero) return;
  var canvas = hero.querySelector('.hero-canvas');
  var stage = hero.querySelector('.hero-stage');
  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !stage) return;
  var steps = Array.prototype.slice.call(hero.querySelectorAll('[data-step]'));
  var pauseBtn = hero.querySelector('.hero-pause');

  var TAU = Math.PI * 2;
  var HOLD = 5.6;
  var SMALL = hero.clientWidth < 700;
  var COUNT = SMALL ? 1500 : 2800;
  var DUST = SMALL ? 60 : 120;
  var COLORS = ['236,241,255', '172,196,255', '118,154,255'];   // white, ice blue, blue (r,g,b)

  /* Seeded random numbers, so the picture is the same on every visit. */
  var seed = 20261204;
  function rnd() {
    seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) / 2; }   // about -1..1, bell shaped
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function pick(fractions) {
    var r = rnd(), acc = 0;
    for (var k = 0; k < fractions.length; k++) { acc += fractions[k]; if (r < acc) return k; }
    return fractions.length - 1;
  }

  /* ---------- Particles ---------- */
  var px = new Float32Array(COUNT), py = new Float32Array(COUNT), pz = new Float32Array(COUNT);
  var vx = new Float32Array(COUNT), vy = new Float32Array(COUNT), vz = new Float32Array(COUNT);
  var lx = new Float32Array(COUNT), ly = new Float32Array(COUNT);        // last position on screen, for streaks
  var size = new Float32Array(COUNT), alpha = new Float32Array(COUNT), tw = new Float32Array(COUNT), om = new Float32Array(COUNT);
  var switchAt = new Float32Array(COUNT), since = new Float32Array(COUNT);
  var cur = new Uint8Array(COUNT), glow = new Uint8Array(COUNT), spark = new Uint8Array(COUNT);
  var hueStart = [0, Math.round(COUNT * 0.5), Math.round(COUNT * 0.82), COUNT];
  var kind = [], A = [], B = [], C = [];

  /* ---------- Shape 0: microbe (a rod with a double membrane, a chromosome, plasmids, flagella and pili) ---------- */
  var ML = 0.42, MR = 0.27, MX = 0.30, MTILT = -0.28;
  var MP = 4 * ML + TAU * MR;
  var oX = 0, oY = 0;
  function capsule(u, off) {            // point u (0..1) along the outline, pushed outward by off
    var d = u * MP, r = MR + off, a;
    if (d < 2 * ML) { oX = -ML + d; oY = -r; return; }
    d -= 2 * ML;
    if (d < Math.PI * MR) { a = -Math.PI / 2 + d / MR; oX = ML + r * Math.cos(a); oY = r * Math.sin(a); return; }
    d -= Math.PI * MR;
    if (d < 2 * ML) { oX = ML - d; oY = r; return; }
    d -= 2 * ML;
    a = Math.PI / 2 + d / MR; oX = -ML + r * Math.cos(a); oY = r * Math.sin(a);
  }
  function inside(margin) {            // random point inside the rod
    var x, y, dx, r = MR - margin;
    do {
      x = (rnd() * 2 - 1) * (ML + r); y = (rnd() * 2 - 1) * r;
      dx = Math.max(Math.abs(x) - ML, 0);
    } while (dx * dx + y * y > r * r);
    oX = x; oY = y;
  }
  var ribo = [];
  for (var q = 0; q < 16; q++) { inside(0.1); ribo.push([oX, oY]); }

  /* ---------- Shape 2: neural network ---------- */
  var LAYERS = [4, 6, 6, 3], LAYER_X = [-0.84, -0.28, 0.28, 0.84];
  var nodes = [], edges = [], first = [];
  LAYERS.forEach(function (n, l) {
    first.push(nodes.length);
    for (var j = 0; j < n; j++) {
      nodes.push({ x: LAYER_X[l], y: (j - (n - 1) / 2) * 0.3, z: (hash(l * 9 + j) - 0.5) * 0.3, l: l, h: hash(l * 31 + j * 7 + 3) });
    }
  });
  for (var l0 = 0; l0 < LAYERS.length - 1; l0++) {
    for (var i0 = 0; i0 < LAYERS[l0]; i0++) {
      for (var j0 = 0; j0 < LAYERS[l0 + 1]; j0++) edges.push([first[l0] + i0, first[l0 + 1] + j0]);
    }
  }

  /* How the particles are shared out between the parts of each shape. */
  var SHARE = [
    [0.34, 0.10, 0.22, 0.06, 0.16, 0.07, 0.05],          // membrane, cytoplasm, chromosome, plasmids, flagella, pili, ribosomes
    [0.20, 0.06, 0.28, 0.16, 0.12, 0.08, 0.03, 0.07],    // genome ring, ticks, bars, wave track, dots, links, core, halo
    [0.25, 0.12, 0.49, 0.07, 0.07],                      // node rings, node cores, edges, inputs, outputs
    [0.29, 0.29, 0.26, 0.08, 0.08]                       // strand, strand, base pairs, editing ring, free nucleotides
  ];

  function role(s, k, i) {
    var a = 0, b = 0, c = 0, n;
    if (s === 0) {
      if (k === 0) { a = rnd(); b = (rnd() < 0.5 ? 0 : -0.05) + gauss() * 0.006; c = gauss() * 0.05; }
      else if (k === 1) { inside(0.08); a = oX; b = oY; c = gauss() * 0.08; }
      else if (k === 2) { a = rnd() * TAU; b = gauss() * 0.012; c = gauss() * 0.05; }
      else if (k === 3) { a = rnd() * TAU; b = rnd() < 0.55 ? 0 : 1; c = gauss() * 0.006; }
      else if (k === 4) { a = rnd(); b = Math.floor(rnd() * 3); c = gauss() * 0.008; }
      else if (k === 5) { a = rnd(); b = 0.03 + rnd() * 0.08; c = rnd(); }
      else { n = ribo[Math.floor(rnd() * ribo.length)]; a = n[0] + gauss() * 0.014; b = n[1] + gauss() * 0.014; c = rnd() * TAU; }
    } else if (s === 1) {
      if (k === 0) { a = rnd() * TAU; b = (rnd() < 0.5 ? 0.86 : 0.815) + gauss() * 0.005; c = gauss() * 0.02; }
      else if (k === 1) { a = Math.floor(rnd() * 48); b = rnd(); }
      else if (k === 2) { a = Math.floor(rnd() * 96); b = rnd(); c = gauss() * 0.006; }
      else if (k === 3) { a = rnd() * TAU; b = gauss() * 0.006; c = gauss() * 0.02; }
      else if (k === 4) { a = Math.floor(rnd() * 40); b = Math.sqrt(rnd()) * 0.02; c = rnd() * TAU; }
      else if (k === 5) { a = Math.floor(rnd() * 6); b = rnd(); c = gauss() * 0.006; }
      else if (k === 6) { a = Math.sqrt(rnd()) * 0.07; b = rnd() * TAU; c = gauss() * 0.03; }
      else { a = rnd() * TAU; b = 0.96 + rnd() * 0.3; c = gauss() * 0.12; }
    } else if (s === 2) {
      if (k === 0) { a = Math.floor(rnd() * nodes.length); b = rnd() * TAU; c = 0.062 + gauss() * 0.004; }
      else if (k === 1) { a = Math.floor(rnd() * nodes.length); b = rnd() * TAU; c = Math.sqrt(rnd()) * 0.036; }
      else if (k === 2) { a = Math.floor(rnd() * edges.length); b = rnd(); c = gauss() * 0.006; }
      else if (k === 3) { a = Math.floor(rnd() * LAYERS[0]); b = rnd(); c = gauss() * 0.02; }
      else { a = Math.floor(rnd() * LAYERS[3]); b = rnd(); c = gauss() * 0.02; }
    } else {
      if (k < 2) { a = rnd(); b = gauss() * 0.01; c = gauss() * 0.008; }
      else if (k === 2) { a = Math.floor(rnd() * 26); b = 0.08 + rnd() * 0.84; c = gauss() * 0.006; }
      else if (k === 3) { a = rnd() * TAU; b = gauss() * 0.07; c = 0.40 + gauss() * 0.015; }
      else { a = rnd() * 2.4 - 1.2; b = rnd() * TAU; c = 0.45 + rnd() * 0.45; }
    }
    A[s][i] = a; B[s][i] = b; C[s][i] = c;
  }

  for (var s0 = 0; s0 < 4; s0++) {
    kind[s0] = new Uint8Array(COUNT); A[s0] = new Float32Array(COUNT); B[s0] = new Float32Array(COUNT); C[s0] = new Float32Array(COUNT);
    for (var p0 = 0; p0 < COUNT; p0++) { kind[s0][p0] = pick(SHARE[s0]); role(s0, kind[s0][p0], p0); }
  }
  for (var p1 = 0; p1 < COUNT; p1++) {
    glow[p1] = rnd() < 0.2 ? 1 : 0;
    size[p1] = glow[p1] ? 1.1 + rnd() * 0.9 : 0.5 + rnd() * rnd() * 0.9;
    alpha[p1] = 0.45 + rnd() * 0.55;
    tw[p1] = 0.6 + rnd() * 2.4;
    om[p1] = 4 + rnd() * 4;
    spark[p1] = glow[p1] && rnd() < 0.035 ? 1 : 0;
    px[p1] = gauss() * 1.9; py[p1] = gauss() * 1.3; pz[p1] = gauss() * 0.6;
    lx[p1] = ly[p1] = -1e6;
  }

  var dustX = new Float32Array(DUST), dustY = new Float32Array(DUST), dustV = new Float32Array(DUST), dustA = new Float32Array(DUST), dustS = new Float32Array(DUST);
  for (var d0 = 0; d0 < DUST; d0++) {
    dustX[d0] = rnd(); dustY[d0] = rnd(); dustV[d0] = 0.002 + rnd() * 0.006; dustA[d0] = 0.12 + rnd() * 0.38; dustS[d0] = 0.8 + rnd() * 1.2;
  }

  /* ---------- Where particle i belongs in shape s at time t. Result in tX, tY, tZ and its brightness tG. ---------- */
  var tX = 0, tY = 0, tZ = 0, tG = 1;
  function target(s, i, t) {
    var k = kind[s][i], a = A[s][i], b = B[s][i], c = C[s][i];
    var x = 0, y = 0, z = 0, g = 1, th, r, u, n, m, e, ca, sa, ax;
    if (s === 0) {
      switch (k) {
        case 0: capsule(a, b); x = oX; y = oY; z = c; g = 1.05; break;
        case 1: x = a + 0.012 * Math.sin(t * 0.7 + c * 40); y = b + 0.012 * Math.cos(t * 0.6 + c * 31); z = c; g = 0.45; break;
        case 2: th = a + t * 0.22;
          x = 0.27 * Math.cos(th) + 0.05 * Math.cos(3 * th + 0.6) + b * Math.cos(th * 7);
          y = 0.115 * Math.sin(th) + 0.045 * Math.sin(2 * th + 1.3) + 0.028 * Math.sin(5 * th) + b * Math.sin(th * 7);
          z = c + 0.04 * Math.sin(3 * th); g = 0.95; break;
        case 3: th = a + t * (b ? -0.9 : 0.7); r = (b ? 0.05 : 0.062) + c;
          x = (b ? -0.50 : 0.52) + r * Math.cos(th); y = (b ? -0.05 : 0.04) + r * Math.sin(th); z = 0.02; g = 1.1; break;
        case 4: u = a * 0.72; th = Math.PI + (b - 1) * 0.42;
          n = (0.015 + 0.075 * a) * Math.sin(a * 9.5 - t * 5 + b * 2.1) + c;
          x = -(ML + MR) + u * Math.cos(th) - n * Math.sin(th); y = u * Math.sin(th) + n * Math.cos(th);
          z = 0.05 * Math.sin(a * 6 - t * 3 + b); g = 0.9 - 0.35 * a; break;
        case 5: capsule(a, c * b); x = oX; y = oY; g = 0.55 * (1 - c * 0.6); break;
        default: x = a + 0.01 * Math.cos(t * 1.4 + c); y = b + 0.01 * Math.sin(t * 1.4 + c); z = 0.03; g = 1.25;
      }
      ca = Math.cos(MTILT); sa = Math.sin(MTILT);
      th = x * ca - y * sa + MX; y = x * sa + y * ca + 0.02 * Math.sin(t * 1.1); x = th;
    } else if (s === 1) {
      var spin = t * 0.07;
      switch (k) {
        case 0: th = a + spin; x = b * Math.cos(th); y = b * Math.sin(th); z = c; break;
        case 1: th = a / 48 * TAU + spin; r = 0.895 + b * ((a % 4 === 0) ? 0.085 : 0.045);
          x = r * Math.cos(th); y = r * Math.sin(th); g = 0.7; break;
        case 2: th = a / 96 * TAU + spin + c;
          n = 0.04 + 0.2 * hash(a) * (0.62 + 0.38 * Math.sin(t * 0.9 + a * 1.7));
          r = 0.775 - b * n; x = r * Math.cos(th); y = r * Math.sin(th); g = 0.55 + 0.6 * hash(a + 50); break;
        case 3: th = a - spin * 1.5;
          r = 0.47 + 0.05 * Math.sin(a * 9 + t * 0.7) + 0.028 * Math.sin(a * 23 + 1) + b;
          x = r * Math.cos(th); y = r * Math.sin(th); z = c; g = 0.85; break;
        case 4: th = a / 40 * TAU + spin * 2;
          x = 0.335 * Math.cos(th) + b * Math.cos(c); y = 0.335 * Math.sin(th) + b * Math.sin(c);
          e = 0.5 + 0.5 * Math.sin(t * 1.3 + a * 2.4); g = 0.35 + e * e; break;
        case 5: u = (b + t * 0.1) % 1; m = 1 - u;
          th = hash(a + 7) * TAU + spin * 2; e = th + 1.6 + hash(a + 19) * 2.6;
          x = 0.3 * (m * m * Math.cos(th) + u * u * Math.cos(e)) + c; y = 0.3 * (m * m * Math.sin(th) + u * u * Math.sin(e)) + c;
          g = 0.75 * Math.sin(Math.PI * u); break;
        case 6: x = a * Math.cos(b + t); y = a * Math.sin(b + t); z = c; g = 1.4; break;
        default: th = a + t * 0.03; x = b * Math.cos(th); y = b * Math.sin(th); z = c; g = 0.35;
      }
      ca = Math.cos(0.62); sa = Math.sin(0.62);                // tip the disc away from the viewer
      th = y * ca - z * sa; z = y * sa + z * ca; y = th;
    } else if (s === 2) {
      switch (k) {
        case 0: n = nodes[a]; x = n.x + c * Math.cos(b); y = n.y + c * Math.sin(b); z = n.z; g = 0.95; break;
        case 1: n = nodes[a]; e = Math.sin(t * 1.7 - n.l * 1.1 + n.h * TAU); e = e > 0 ? e * e : 0;
          x = n.x + c * Math.cos(b); y = n.y + c * Math.sin(b); z = n.z; g = 0.25 + 1.25 * e; break;
        case 2: e = edges[a]; n = nodes[e[0]]; m = nodes[e[1]]; u = (b + t * 0.16) % 1;
          x = n.x + (m.x - n.x) * u; y = n.y + (m.y - n.y) * u + c; z = n.z + (m.z - n.z) * u;
          g = (0.6 + 0.6 * hash(a * 3 + 1)) * Math.min(1, 3 * Math.sin(Math.PI * u)); break;
        case 3: n = nodes[a]; u = (b + t * 0.22) % 1;
          x = -1.3 + (n.x + 1.3) * u; y = n.y + c * (1 - u) * 3; z = n.z; g = 0.9 * Math.sin(Math.PI * u); break;
        default: n = nodes[first[3] + a]; u = (b + t * 0.22) % 1;
          x = n.x + (1.3 - n.x) * u; y = n.y + c * u * 3; z = n.z; g = 0.9 * Math.sin(Math.PI * u);
      }
    } else {
      var ph = t * 0.75, R = 0.27, turns = 2.3;
      switch (k) {
        case 0: case 1: th = TAU * turns * a + ph + (k ? 2.35 : 0); ax = (a - 0.5) * 2.1 + c; r = R + b;
          y = r * Math.cos(th); z = r * Math.sin(th); g = 1.05; break;
        case 2: u = (a + 0.5) / 26; th = TAU * turns * u + ph; ax = (u - 0.5) * 2.1 + c;
          y = R * (Math.cos(th) * (1 - b) + Math.cos(th + 2.35) * b); z = R * (Math.sin(th) * (1 - b) + Math.sin(th + 2.35) * b);
          g = (a >= 10 && a <= 15) ? 1.35 : 0.5; break;                      // the brighter middle is the designed insert
        case 3: th = a - t * 1.3; ax = b; y = c * Math.cos(th); z = c * Math.sin(th); g = 0.9; break;
        default: ax = ((a + t * 0.05 + 1.2) % 2.4) - 1.2; th = b + t * 0.1; y = c * Math.cos(th); z = c * Math.sin(th);
          g = 0.3 * Math.sin(Math.PI * (ax + 1.2) / 2.4);
      }
      ca = Math.cos(-0.5); sa = Math.sin(-0.5);
      x = ax * ca - y * sa; y = ax * sa + y * ca;
    }
    tX = x; tY = y; tZ = z; tG = g;
  }

  /* ---------- Drawing ---------- */
  function sprite(rgb) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(' + rgb + ',1)');
    gr.addColorStop(0.14, 'rgba(' + rgb + ',0.85)');
    gr.addColorStop(0.3, 'rgba(' + rgb + ',0.2)');
    gr.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return c;
  }
  var sprites = COLORS.map(sprite);
  var spX = new Float32Array(48), spY = new Float32Array(48), spA = new Float32Array(48), spR = new Float32Array(48);

  var cw = 0, ch = 0, DPR = 1, cx = 0, cy = 0, S = 100;
  var T = 0, shape = 0, shapeT = 0;
  var ptx = 0, pty = 0, tptx = 0, tpty = 0;

  function measure() {
    var hr = hero.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.round(hr.width * DPR)), h = Math.max(1, Math.round(hr.height * DPR));
    if (w !== cw || h !== ch) { cw = canvas.width = w; ch = canvas.height = h; }
    cx = (sr.left - hr.left + sr.width / 2) * DPR;
    cy = (sr.top - hr.top + sr.height / 2) * DPR;
    S = Math.min(sr.width / 2.3, sr.height / 1.95) * DPR;
  }

  function draw(dt) {
    var ry = 0.2 * Math.sin(T * 0.33) + ptx * 0.25, rx = pty * 0.16;
    var cyv = Math.cos(ry), syv = Math.sin(ry), cxv = Math.cos(rx), sxv = Math.sin(rx);
    var i, h, s, w, dx, dy, dz, X, Y, Z, p, sx, sy, r, al, d, nSpark = 0, far = 60 * DPR, near = 3 * DPR;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = 'lighter';

    ctx.fillStyle = 'rgb(' + COLORS[1] + ')';
    for (i = 0; i < DUST; i++) {
      ctx.globalAlpha = dustA[i] * (0.6 + 0.4 * Math.sin(T * 0.8 + i * 1.7));
      r = dustS[i] * DPR;
      ctx.fillRect(((dustX[i] + T * dustV[i]) % 1) * cw, dustY[i] * ch, r, r);
    }

    ctx.beginPath();                                   // streaks of fast particles, stroked after the loop
    for (h = 0; h < 3; h++) {
      ctx.fillStyle = 'rgb(' + COLORS[h] + ')';
      for (i = hueStart[h]; i < hueStart[h + 1]; i++) {
        s = cur[i];
        if (s !== shape && T >= switchAt[i]) {         // leave for the next shape with a sideways push, so the cloud swirls
          cur[i] = s = shape; since[i] = T;
          d = Math.sqrt(px[i] * px[i] + py[i] * py[i]) + 0.3;
          vx[i] += -py[i] / d * 1.5 + (Math.random() - 0.5) * 0.9;
          vy[i] += px[i] / d * 1.5 + (Math.random() - 0.5) * 0.9;
          vz[i] += (Math.random() - 0.5) * 1.2;
        }
        target(s, i, T);
        dx = tX - px[i]; dy = tY - py[i]; dz = tZ - pz[i];
        if (dt > 0) {
          if (T - since[i] > 2.5 && dx * dx + dy * dy + dz * dz > 0.12) {   // its place jumped (a flow started over): follow at once
            px[i] = tX; py[i] = tY; pz[i] = tZ; vx[i] = vy[i] = vz[i] = 0; lx[i] = -1e6;
          } else {
            w = om[i];
            vx[i] += (dx * w * w - vx[i] * 1.5 * w) * dt;
            vy[i] += (dy * w * w - vy[i] * 1.5 * w) * dt;
            vz[i] += (dz * w * w - vz[i] * 1.5 * w) * dt;
            px[i] += vx[i] * dt; py[i] += vy[i] * dt; pz[i] += vz[i] * dt;
          }
        }
        X = px[i] * cyv + pz[i] * syv; Z = pz[i] * cyv - px[i] * syv;
        Y = py[i] * cxv - Z * sxv; Z = py[i] * sxv + Z * cxv;
        p = 1 / (1 - Z * 0.28);
        sx = cx + X * S * p; sy = cy + Y * S * p;
        al = alpha[i] * tG * (0.75 + Z * 0.8) * (0.82 + 0.18 * Math.sin(T * tw[i] + i));
        if (al > 0.02) {
          if (al > 1) al = 1;
          r = size[i] * p * DPR;
          dx = sx - lx[i]; dy = sy - ly[i]; d = dx * dx + dy * dy;
          if (d > near * near && d < far * far) { ctx.moveTo(lx[i], ly[i]); ctx.lineTo(sx, sy); }
          ctx.globalAlpha = al;
          if (glow[i]) ctx.drawImage(sprites[h], sx - r * 4.5, sy - r * 4.5, r * 9, r * 9);
          else ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
          if (spark[i] && nSpark < 48) {
            spX[nSpark] = sx; spY[nSpark] = sy; spR[nSpark] = r;
            spA[nSpark++] = al * (0.5 + 0.5 * Math.sin(T * 2.2 + i));
          }
        }
        lx[i] = sx; ly[i] = sy;
      }
    }
    ctx.globalAlpha = 0.2; ctx.strokeStyle = 'rgb(' + COLORS[1] + ')'; ctx.lineWidth = DPR; ctx.stroke();

    ctx.strokeStyle = 'rgb(' + COLORS[0] + ')'; ctx.lineWidth = DPR * 0.9; ctx.lineCap = 'round';
    for (i = 0; i < nSpark; i++) {                     // four-point glints on a few bright particles
      d = spR[i] * (4 + 7 * spA[i]);
      ctx.globalAlpha = spA[i];
      ctx.beginPath();
      ctx.moveTo(spX[i] - d, spY[i]); ctx.lineTo(spX[i] + d, spY[i]);
      ctx.moveTo(spX[i], spY[i] - d); ctx.lineTo(spX[i], spY[i] + d);
      ctx.stroke();
    }
  }

  function settle() {                                  // put every particle straight into the current shape
    for (var i = 0; i < COUNT; i++) {
      cur[i] = shape; since[i] = T - 10; target(shape, i, T);
      px[i] = tX; py[i] = tY; pz[i] = tZ; vx[i] = vy[i] = vz[i] = 0; lx[i] = -1e6;
    }
  }

  /* ---------- Running, pausing, changing shape ---------- */
  var running = false, raf = 0, last = 0, inView = true, paused = false;

  function go(next, byUser) {
    shape = next; shapeT = T;
    for (var i = 0; i < COUNT; i++) switchAt[i] = T + Math.random() * (byUser ? 0.25 : 0.55);
    steps.forEach(function (b, k) {
      if (k === next) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.style.setProperty('--p', '0');
    });
    if (!running) { settle(); draw(0); }
  }

  function loop(now) {
    raf = 0;
    if (!running) return;
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    T += dt;
    ptx += (tptx - ptx) * Math.min(1, dt * 4); pty += (tpty - pty) * Math.min(1, dt * 4);
    if (T - shapeT > HOLD) go((shape + 1) % 4, false);
    if (steps[shape]) steps[shape].style.setProperty('--p', String(Math.min(1, (T - shapeT) / HOLD)));
    draw(dt);
    raf = window.requestAnimationFrame(loop);
  }

  function update() {
    var want = inView && !paused && !document.hidden;
    if (want && !running) { running = true; last = window.performance.now(); raf = window.requestAnimationFrame(loop); }
    else if (!want && running) { running = false; if (raf) window.cancelAnimationFrame(raf); raf = 0; }
  }

  steps.forEach(function (b, k) { b.addEventListener('click', function () { go(k, true); }); });
  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      hero.classList.toggle('paused', paused);
      pauseBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      update();
    });
  }
  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var sr = stage.getBoundingClientRect();
    tptx = Math.max(-1, Math.min(1, (e.clientX - sr.left - sr.width / 2) / (sr.width || 1)));
    tpty = Math.max(-1, Math.min(1, (e.clientY - sr.top - sr.height / 2) / (sr.height || 1)));
  });
  hero.addEventListener('pointerleave', function () { tptx = tpty = 0; });
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { inView = entries[entries.length - 1].isIntersecting; update(); }).observe(hero);
  }
  function resized() { measure(); if (!running) draw(0); }
  if ('ResizeObserver' in window) new ResizeObserver(resized).observe(hero); else window.addEventListener('resize', resized);

  hero.classList.add('live');
  measure();
  update();        // starts the loop
  go(0, true);     // running: the scattered particles gather into the microbe. Not running: draws it once, still.
})();
