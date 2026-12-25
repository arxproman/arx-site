/* ARXProman visuals: three original procedural modules.
 * Observatory / Silicon meets life / Earth builds, Sky dreams.
 * Canvas only, theme-aware, no external assets, no text tracking.
 */
(function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mq = still ? null : matchMedia("(prefers-reduced-motion: reduce)");
  if (mq && mq.addEventListener) mq.addEventListener("change", function (e) { still = e.matches; });
  var canvases = [], raf = 0, t0 = performance.now();

  function css(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  function fit(c) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = c.clientWidth || 600, h = c.clientHeight || 380;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    }
    var g = c.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function glow(g, x, y, r, color) {
    var gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, color); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  function bg(g, w, h, a, b) {
    var gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, "rgba(6,9,24,.92)"); gr.addColorStop(.55, a + "0e"); gr.addColorStop(1, b + "16");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }

  /* 01 — The Observatory: engraved rings, three disciplines, one quiet light. */
  function drawLab(c, t) {
    var f = fit(c), g = f.g, w = f.w, h = f.h, cx = w * .5, cy = h * .52;
    var a = css("--a", "#ffb86b"), b = css("--b", "#b07cff"), ice = "#8ad8ff";
    g.clearRect(0, 0, w, h);
    bg(g, w, h, b, a);
    glow(g, cx, cy, h * .5, b + "22");
    // far dust
    for (var d = 0; d < 46; d++) {
      var dx = (d * 157 + 29) % w, dy = (d * 89 + 17) % h;
      g.fillStyle = "rgba(220,235,255," + (.08 + .24 * Math.abs(Math.sin(t * .35 + d))) + ")";
      g.fillRect(dx, dy, 1.2, 1.2);
    }
    // engraved astrolabe rings with minute ticks
    var radii = [h * .16, h * .27, h * .38];
    radii.forEach(function (R, i) {
      g.save(); g.translate(cx, cy); g.rotate(t * (i % 2 ? -.025 : .018) + i * .4);
      g.strokeStyle = i === 1 ? a + "44" : "rgba(190,215,255,.18)";
      g.lineWidth = 1; g.beginPath(); g.ellipse(0, 0, R * 1.28, R, 0, 0, Math.PI * 2); g.stroke();
      for (var k = 0; k < 48; k++) {
        var ang = k / 48 * Math.PI * 2, major = k % 4 === 0;
        var r0 = R * (major ? .96 : .985), r1 = R * 1.015;
        g.strokeStyle = major ? a + "66" : "rgba(190,215,255,.18)";
        g.beginPath();
        g.moveTo(Math.cos(ang) * r0 * 1.28, Math.sin(ang) * r0);
        g.lineTo(Math.cos(ang) * r1 * 1.28, Math.sin(ang) * r1);
        g.stroke();
      }
      g.restore();
    });
    // meridian and horizon axes
    g.strokeStyle = "rgba(160,200,255,.12)"; g.lineWidth = 1;
    g.beginPath(); g.moveTo(cx, h * .06); g.lineTo(cx, h * .94);
    g.moveTo(w * .08, cy); g.lineTo(w * .92, cy); g.stroke();
    // three slow orbital markers, restrained
    var labels = ["AI", "CS", "BIO"], cols = [a, ice, b];
    labels.forEach(function (label, i) {
      var ang = t * (.12 + i * .035) + i * 2.094;
      var R = radii[i], px = cx + Math.cos(ang) * R * 1.28, py = cy + Math.sin(ang) * R;
      glow(g, px, py, 22, cols[i] + "66");
      g.strokeStyle = cols[i] + "bb"; g.lineWidth = 1.2;
      g.beginPath(); g.arc(px, py, 4, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "rgba(235,240,255,.65)"; g.font = "600 9px ui-monospace,monospace";
      g.textAlign = "center"; g.fillText(label, px, py - 11);
    });
    // luminous heart and a single veil of light
    var beam = g.createLinearGradient(cx, cy - h * .45, cx, cy);
    beam.addColorStop(0, "rgba(255,220,175,0)"); beam.addColorStop(1, "rgba(255,220,175,.18)");
    g.fillStyle = beam; g.beginPath();
    g.moveTo(cx - 2, cy - h * .45); g.lineTo(cx + 2, cy - h * .45);
    g.lineTo(cx + 16, cy); g.lineTo(cx - 16, cy); g.closePath(); g.fill();
    glow(g, cx, cy, h * .18, "rgba(255,214,165,.32)");
    g.fillStyle = "#fff6e8"; g.beginPath(); g.arc(cx, cy, 4 + Math.sin(t * .8) * .5, 0, Math.PI * 2); g.fill();
  }

  /* 02 — Silicon meets life: crystal lattice on one side, living filaments on the other. */
  function drawHalves(c, t) {
    var f = fit(c), g = f.g, w = f.w, h = f.h, mx = w * .5;
    var a = css("--a", "#ffb86b"), b = css("--b", "#b07cff"), ice = "#8ad8ff";
    g.clearRect(0, 0, w, h);
    bg(g, w, h, a, b);
    // left: perspective crystalline grid
    g.save(); g.beginPath(); g.rect(0, 0, mx - 8, h); g.clip();
    var step = h * .105;
    for (var row = -3; row < 14; row++) {
      for (var col = -2; col < 10; col++) {
        var x = col * step * 1.15 + (row % 2 ? step * .57 : 0);
        var y = row * step;
        var fade = Math.max(0, 1 - Math.abs(x - mx * .52) / (mx * .65));
        g.strokeStyle = "rgba(255,211,154," + (.07 + .17 * fade) + ")";
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(x, y - step * .55); g.lineTo(x + step * .57, y);
        g.lineTo(x, y + step * .55); g.lineTo(x - step * .57, y); g.closePath(); g.stroke();
        if ((row + col) % 7 === 0) {
          g.fillStyle = a + "99"; g.fillRect(x - 1.5, y - 1.5, 3, 3);
        }
      }
    }
    g.restore();
    // right: organic flowing filaments
    g.save(); g.beginPath(); g.rect(mx + 8, 0, w - mx, h); g.clip();
    g.lineCap = "round";
    for (var k = 0; k < 16; k++) {
      var y0 = h * (.08 + k * .056);
      var sway = Math.sin(t * .45 + k * .7) * h * .035;
      g.strokeStyle = k % 3 ? b + "58" : ice + "55";
      g.lineWidth = .7 + (k % 3) * .35;
      g.beginPath(); g.moveTo(mx + 10, y0);
      g.bezierCurveTo(mx + w * .14, y0 + sway, mx + w * .24, y0 - sway * 1.4, w * 1.02, y0 + Math.sin(k * 1.9) * h * .12);
      g.stroke();
      var px = mx + w * (.16 + .18 * ((k * 7) % 10) / 10), py = y0 + sway * .6;
      var pr = .4 + .6 * Math.abs(Math.sin(t * .7 + k));
      glow(g, px, py, 12 * pr, k % 2 ? b + "aa" : ice + "aa");
    }
    g.restore();
    // luminous seam with a slow exchange of sparks
    var sg = g.createLinearGradient(0, h * .04, 0, h * .96);
    sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(.5, "rgba(255,236,210,.8)"); sg.addColorStop(1, "rgba(255,255,255,0)");
    g.strokeStyle = sg; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(mx, h * .04); g.lineTo(mx, h * .96); g.stroke();
    glow(g, mx, h * .5, h * .22, "rgba(255,225,190,.16)");
    for (var s = 0; s < 7; s++) {
      var ph = (t * .16 + s / 7) % 1, y = h * (.12 + ph * .76);
      var dir = s % 2 ? 1 : -1;
      var x = mx + dir * Math.sin(ph * Math.PI) * w * .09;
      g.fillStyle = dir > 0 ? ice + "cc" : a + "cc";
      g.beginPath(); g.arc(x, y, 1.8, 0, Math.PI * 2); g.fill();
    }
  }

  /* 03 — Earth builds, Sky dreams: a dark ocean below, a cosmic field above. */
  function drawWorlds(c, t) {
    var f = fit(c), g = f.g, w = f.w, h = f.h, horizon = h * .57;
    var a = css("--a", "#ffb86b"), b = css("--b", "#b07cff");
    g.clearRect(0, 0, w, h);
    bg(g, w, h, b, a);
    // sky: nebula haze, distant galaxy and converging rivers
    glow(g, w * .28, h * .24, h * .4, b + "2a");
    glow(g, w * .76, h * .2, h * .3, a + "1f");
    var gx = w * .72, gy = h * .27;
    g.save(); g.translate(gx, gy); g.rotate(-.35);
    for (var r = 0; r < 2; r++) {
      g.strokeStyle = r ? "rgba(180,150,255,.3)" : "rgba(255,215,160,.35)";
      g.lineWidth = 1.2;
      g.beginPath();
      for (var p = 0; p < 60; p++) {
        var u = p / 60 * 4.2, rr = 3 + u * h * .035;
        var px = Math.cos(u + r * Math.PI) * rr, py = Math.sin(u + r * Math.PI) * rr * .5;
        p ? g.lineTo(px, py) : g.moveTo(px, py);
      }
      g.stroke();
    }
    glow(g, 0, 0, h * .05, "rgba(255,230,190,.65)"); g.restore();
    for (var i = 0; i < 36; i++) {
      var sx = (i * 97 + 13) % w, sy = (i * 53) % (horizon * .9);
      g.fillStyle = "rgba(230,240,255," + (.15 + .4 * Math.abs(Math.sin(t * .5 + i))) + ")";
      g.fillRect(sx, sy, 1.2, 1.2);
    }
    for (var k = 0; k < 5; k++) {
      var ex = w * (.06 + k * .22), ey = h * (.08 + (k % 2) * .12);
      g.strokeStyle = k % 2 ? b + "33" : "rgba(130,210,255,.2)"; g.lineWidth = .8;
      g.beginPath(); g.moveTo(ex, ey);
      g.quadraticCurveTo((ex + gx) * .5, (ey + gy) * .5 - h * .05, gx, gy); g.stroke();
    }
    // distant low shore at the horizon
    g.fillStyle = "rgba(9,13,28,.9)";
    g.beginPath(); g.moveTo(0, horizon);
    for (var q = 0; q <= 24; q++) {
      var qx = q / 24 * w, qy = horizon - (Math.sin(q * 1.4) * .5 + .5) * h * .018;
      g.lineTo(qx, qy);
    }
    g.lineTo(w, horizon); g.closePath(); g.fill();
    g.strokeStyle = a + "77"; g.lineWidth = 1;
    g.beginPath(); g.moveTo(w * .04, horizon); g.lineTo(w * .96, horizon); g.stroke();
    // ocean: long slow swells and two great ships
    var sea = g.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "rgba(28,48,82,.45)"); sea.addColorStop(1, "rgba(5,10,24,.9)");
    g.fillStyle = sea; g.fillRect(0, horizon, w, h - horizon);
    for (var s = 0; s < 14; s++) {
      var y = horizon + (s + 1) / 15 * (h - horizon);
      var off = Math.sin(t * .3 + s) * 8;
      g.strokeStyle = "rgba(150,195,240," + (.04 + .07 * (s / 14)) + ")";
      g.lineWidth = 1; g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(w * .3 + off, y - 3, w * .7 - off, y + 3, w, y);
      g.stroke();
    }
    function ship(x, y, L, H) {
      g.fillStyle = "rgba(5,9,20,.95)";
      g.beginPath(); g.moveTo(x - L / 2, y); g.lineTo(x + L / 2, y);
      g.lineTo(x + L * .4, y + H); g.lineTo(x - L * .42, y + H); g.closePath(); g.fill();
      g.fillRect(x - L * .14, y - H * .75, L * .24, H * .75);
      glow(g, x - L * .14, y - H * .75, 9, "rgba(255,205,150,.5)");
    }
    ship(w * .28, horizon + (h - horizon) * .3, w * .11, 6);
    ship(w * .76, horizon + (h - horizon) * .16, w * .07, 4);
  }

  var DRAW = { worlds: drawWorlds, halves: drawHalves, lab: drawLab };
  var visible = null;
  function frame(now) {
    var t = Math.max(0, (now - t0) / 1000);
    if (visible && visible.length) visible.forEach(function (c) { DRAW[c.dataset.viz](c, still ? 0 : t); });
    raf = still ? 0 : requestAnimationFrame(frame);
  }
  function observe() {
    if (!("IntersectionObserver" in window)) { visible = canvases; return; }
    visible = [];
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var i = visible.indexOf(e.target);
        if (e.isIntersecting && i < 0) visible.push(e.target);
        if (!e.isIntersecting && i >= 0) visible.splice(i, 1);
      });
    }, { rootMargin: "120px" });
    canvases.forEach(function (c) { io.observe(c); });
  }
  function start() {
    cancelAnimationFrame(raf); raf = 0; t0 = performance.now();
    if (still) { frame(t0); return; }
    if (!document.hidden) raf = requestAnimationFrame(frame);
  }
  window.ArxVisuals = {
    init: function () {
      canvases = [].slice.call(document.querySelectorAll("canvas[data-viz]"));
      if (!canvases.length) return false;
      observe();
      if (window.ResizeObserver) {
        var ro = new ResizeObserver(function () { if (still) frame(performance.now()); });
        canvases.forEach(function (c) { ro.observe(c); });
      }
      document.addEventListener("visibilitychange", start);
      start();
      return true;
    },
    redraw: start,
    list: function () { return canvases.map(function (c) { return c.dataset.viz; }); }
  };
  addEventListener("arx:world", start);
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", window.ArxVisuals.init);
  else window.ArxVisuals.init();
})();
