/* Per-channel mouse + click effects (user, 2026-12-21).
   body.vy → Vyliria: glowing ring, sparkle-star trail, petal burst on click.
   body.nv → NERVED: green targeting reticle with coordinates, scan trail,
             red "classified" stamp + square pulse on click.
   Trail and custom cursor only on mouse/pen (fine pointer); clicks work on touch too.
   Reduced motion: nothing runs. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var VY = document.body.classList.contains("vy"), NV = document.body.classList.contains("nv");
  if (!VY && !NV) return;
  var fine = matchMedia("(pointer: fine)").matches;

  var cv = document.createElement("canvas");
  cv.className = "fx-canvas";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener("resize", size);

  var parts = [], mx = -999, my = -999, cx = -999, cy = -999, seen = false, hot = false, down = 0;
  var rnd = function (a, b) { return a + Math.random() * (b - a); };

  // ---------- particles ----------
  var VY_COL = ["#d9b8ff", "#ff9cc6", "#ffc6a0", "#ffffff", "#b38cff"];
  function star(x, y, r, rot) { // 4-point sparkle
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = rot + i * Math.PI / 4, rr = i % 2 ? r * 0.28 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }
  function petal(x, y, r, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  function emitMove(x, y) {
    if (VY) {
      parts.push({ k: "star", x: x + rnd(-4, 4), y: y + rnd(-4, 4), vx: rnd(-0.3, 0.3), vy: rnd(-0.9, -0.2),
        r: rnd(2.5, 6), rot: rnd(0, 6.28), vr: rnd(-0.05, 0.05), life: 1, dec: rnd(0.018, 0.03), c: VY_COL[(Math.random() * VY_COL.length) | 0] });
    } else {
      parts.push({ k: "px", x: Math.round(x / 6) * 6, y: Math.round(y / 6) * 6, life: 1, dec: 0.04, r: 3 });
    }
  }
  var STAMPS = ["CLASSIFIED", "REDACTED", "TOP SECRET", "CONFIRMED", "EVIDENCE"];
  function emitClick(x, y) {
    if (VY) {
      parts.push({ k: "ring", x: x, y: y, r: 6, life: 1, dec: 0.03 });
      for (var i = 0; i < 16; i++) {
        var a = i / 16 * Math.PI * 2 + rnd(-0.2, 0.2), s = rnd(2, 5.5);
        parts.push({ k: i % 3 ? "petal" : "star", x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, g: 0.08,
          r: rnd(4, 8), rot: rnd(0, 6.28), vr: rnd(-0.15, 0.15), life: 1, dec: rnd(0.014, 0.022), c: VY_COL[(Math.random() * VY_COL.length) | 0] });
      }
    } else {
      parts.push({ k: "pulse", x: x, y: y, r: 10, life: 1, dec: 0.035 });
      parts.push({ k: "stamp", x: x, y: y, t: STAMPS[(Math.random() * STAMPS.length) | 0], rot: rnd(-0.22, 0.12), s: 1.8, life: 1, dec: 0.018 });
    }
  }

  // ---------- input ----------
  var lastX = 0, lastY = 0;
  addEventListener("pointermove", function (e) {
    mx = e.clientX; my = e.clientY;
    if (!seen) { cx = mx; cy = my; lastX = mx; lastY = my; seen = true; }
    if (!fine || e.pointerType === "touch") return;
    var d = Math.hypot(mx - lastX, my - lastY);
    if (d > (VY ? 9 : 14)) { emitMove(mx, my); lastX = mx; lastY = my; }
    hot = !!(e.target.closest && e.target.closest("a, button, [role=button]"));
  }, { passive: true });
  addEventListener("pointerdown", function (e) { emitClick(e.clientX, e.clientY); down = 1; });
  document.addEventListener("mouseleave", function () { seen = false; mx = my = cx = cy = -999; });
  if (fine) document.documentElement.classList.add("fx-cursor");

  // ---------- render ----------
  function cursor() {
    if (!fine || !seen) return;
    cx += (mx - cx) * (VY ? 0.2 : 0.35); cy += (my - cy) * (VY ? 0.2 : 0.35);
    down *= 0.88;
    if (VY) {
      var r = (hot ? 22 : 14) - down * 5;
      ctx.save();
      ctx.shadowColor = "#c49bff"; ctx.shadowBlur = 16;
      ctx.strokeStyle = hot ? "rgba(255,156,198,0.95)" : "rgba(217,184,255,0.9)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      var s = (hot ? 20 : 14) - down * 6, g = 6;
      ctx.save();
      ctx.strokeStyle = hot ? "#ffd84a" : "#8dff4f"; ctx.lineWidth = 1.5;
      ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 8;
      ctx.beginPath(); // corner brackets
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        ctx.moveTo(cx + q[0] * s, cy + q[1] * (s - g)); ctx.lineTo(cx + q[0] * s, cy + q[1] * s); ctx.lineTo(cx + q[0] * (s - g), cy + q[1] * s);
      });
      ctx.moveTo(mx - 5, my); ctx.lineTo(mx + 5, my); ctx.moveTo(mx, my - 5); ctx.lineTo(mx, my + 5); // crosshair
      ctx.stroke();
      ctx.shadowBlur = 0; ctx.fillStyle = "rgba(141,255,79,0.85)"; ctx.font = "10px 'IBM Plex Mono', monospace";
      ctx.fillText("X:" + String(Math.round(mx)).padStart(4, "0") + " Y:" + String(Math.round(my + scrollY)).padStart(5, "0"), cx + s + 6, cy + s + 2);
      ctx.restore();
    }
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.life -= p.dec;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(p.life, 0);
      if (p.vx !== undefined) { p.x += p.vx; p.y += p.vy; if (p.g) p.vy += p.g; p.vx *= 0.98; }
      if (p.vr) p.rot += p.vr;
      if (p.k === "star") { ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 10; star(p.x, p.y, p.r * (0.6 + p.life * 0.4), p.rot); ctx.shadowBlur = 0; }
      else if (p.k === "petal") { ctx.fillStyle = p.c; petal(p.x, p.y, p.r, p.rot); }
      else if (p.k === "ring") { p.r += 3.2; ctx.strokeStyle = "rgba(217,184,255,0.9)"; ctx.lineWidth = 2 * p.life; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke(); }
      else if (p.k === "px") { ctx.fillStyle = "#8dff4f"; ctx.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r); }
      else if (p.k === "pulse") { p.r += 4; ctx.strokeStyle = "#8dff4f"; ctx.lineWidth = 1.5; ctx.strokeRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
      else if (p.k === "stamp") {
        p.s += (1 - p.s) * 0.35;
        ctx.save(); ctx.translate(p.x, p.y - 34); ctx.rotate(p.rot); ctx.scale(p.s, p.s);
        ctx.font = "22px 'Special Elite', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        var w = ctx.measureText(p.t).width + 22;
        ctx.strokeStyle = "#d8343a"; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -17, w, 34);
        ctx.fillStyle = "#d8343a"; ctx.fillText(p.t, 0, 1);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    if (parts.length > 400) parts.splice(0, parts.length - 400);
    cursor();
    // Sleep once everything has settled; any input wakes it again.
    running = parts.length > 0 || (seen && (Math.abs(mx - cx) > 0.3 || Math.abs(my - cy) > 0.3 || down > 0.01));
    if (running) requestAnimationFrame(frame);
  }
  var running = false;
  function wake() { if (!running) { running = true; requestAnimationFrame(frame); } }
  ["pointermove", "pointerdown", "resize"].forEach(function (t) { addEventListener(t, wake, { passive: true }); });
  document.addEventListener("mouseleave", wake);
})();
