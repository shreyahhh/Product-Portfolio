/**
 * The hero field: dots of "user signal" that cluster around the cursor.
 * Click to find the insight.
 */
import { clamp, pad } from "../lib/utils.js";
import { html, nomo } from "../lib/env.js";
import { mouse } from "../core/cursor.js";

const WORDS = [
  "pain point",
  "workaround",
  "unmet need",
  "insight",
  "job to be done",
  "friction",
  "quote",
  "pattern",
];
const TAU = 6.283;
const rand = (a, b) => a + Math.random() * (b - a);

export function initField(cv) {
  const ctx = cv.getContext("2d");
  let W = 0;
  let H = 0;
  let dots = [];
  let visible = true;
  let last = 0;
  let ink = "#14182b";
  let accent = "#2f4bff";
  let mono = "monospace";
  let frameN = 0;
  const clusters = [];

  const readColors = () => {
    const cs = getComputedStyle(html);
    ink = cs.getPropertyValue("--ink").trim() || ink;
    accent = cs.getPropertyValue("--accent").trim() || accent;
    mono = cs.getPropertyValue("--font-mono").trim() || mono;
  };

  function resize() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const r = cv.getBoundingClientRect();
    W = r.width;
    H = r.height;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp((W * H) / 8500, 60, 190));
    dots = Array.from({ length: n }, () => ({
      x: rand(0, W),
      y: rand(0, H),
      vx: 0,
      vy: 0,
      a: rand(0, 6.28),
      s: rand(1.6, 4.4),
      sq: Math.random() < 0.5,
      c: null,
      ring: 0,
      ang: 0,
    }));
    readColors();
    draw();
  }

  function local(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function insight(x, y) {
    if (clusters.length > 3) {
      clusters.shift().dots.forEach((d) => {
        d.c = null;
      });
    }
    const near = dots.filter((d) => !d.c && Math.hypot(d.x - x, d.y - y) < 260).slice(0, 24);
    if (!near.length) return;
    const c = {
      x,
      y,
      t: performance.now(),
      label: `Insight ${pad(Math.floor(rand(1, 99)))} · ${WORDS[Math.floor(Math.random() * WORDS.length)]}`,
      dots: near,
    };
    near.forEach((d, i) => {
      d.c = c;
      d.ring = rand(46, 92);
      d.ang = (i / near.length) * TAU + rand(-0.1, 0.1);
    });
    clusters.push(c);
  }

  function step(t) {
    const m = local({ clientX: mouse.x, clientY: mouse.y });
    for (let i = clusters.length - 1; i >= 0; i--) {
      if (t - clusters[i].t > 4800) {
        clusters[i].dots.forEach((d) => {
          d.c = null;
          d.vx += rand(-3, 3);
          d.vy += rand(-3, 3);
        });
        clusters.splice(i, 1);
      }
    }
    for (const d of dots) {
      d.a += 0.004;
      if (d.c) {
        const tx = d.c.x + Math.cos(d.ang + t * 0.0004) * d.ring;
        const ty = d.c.y + Math.sin(d.ang + t * 0.0004) * d.ring;
        d.vx += (tx - d.x) * 0.018;
        d.vy += (ty - d.y) * 0.018;
      } else {
        d.vx += Math.cos(d.a) * 0.012;
        d.vy += Math.sin(d.a * 1.3) * 0.012;
        const dx = m.x - d.x;
        const dy = m.y - d.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 200) {
          const f = (1 - dist / 200) * 0.07;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        if (dist < 30) {
          d.vx -= (dx / dist) * 0.25;
          d.vy -= (dy / dist) * 0.25;
        }
      }
      d.vx *= 0.93;
      d.vy *= 0.93;
      d.x += d.vx;
      d.y += d.vy;
      // wrap around the edges
      if (d.x < -10) d.x = W + 10;
      if (d.x > W + 10) d.x = -10;
      if (d.y < -10) d.y = H + 10;
      if (d.y > H + 10) d.y = -10;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const c of clusters) {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      for (const d of c.dots) {
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = accent;
      ctx.font = `500 10px ${mono}`;
      ctx.fillText(c.label.toUpperCase(), c.x + 12, c.y - 12);
      ctx.beginPath();
      ctx.arc(c.x, c.y, 3, 0, TAU);
      ctx.fill();
    }
    for (const d of dots) {
      ctx.globalAlpha = d.c ? 1 : 0.5;
      ctx.fillStyle = d.c ? accent : ink;
      if (d.sq) {
        ctx.fillRect(d.x - d.s / 2, d.y - d.s / 2, d.s, d.s);
      } else {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.s / 2, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    requestAnimationFrame(loop);
    if (!visible || document.hidden || nomo()) return;
    if (t - last < 14) return;
    last = t;
    if (++frameN % 40 === 0) readColors();
    step(t);
    draw();
  }

  addEventListener("click", (e) => {
    if (scrollY < innerHeight * 0.9 && !e.target.closest("a,button,header")) {
      const p = local(e);
      insight(p.x, p.y);
      if (nomo()) draw();
    }
  });
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }).observe(cv);
  addEventListener("themechange", () => {
    readColors();
    draw();
  });
  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(loop);
}
