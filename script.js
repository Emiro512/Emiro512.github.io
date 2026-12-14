/* ===== EDIT: roles shown in the typing animation ===== */
const ROLES = [
  "Senior JavaScript Engineer",
  "React & Next.js Developer",
  "React Native Mobile Developer",
  "Open to new opportunities"
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* loader */
const hideLoader = () => $("#loader").classList.add("done");
addEventListener("load", () => setTimeout(hideLoader, 500));
setTimeout(hideLoader, 2500); // fallback if fonts/network are slow
$("#year").textContent = new Date().getFullYear();

/* typing effect */
(function typing() {
  const el = $("#typed");
  if (reduce) { el.textContent = ROLES[0]; return; }
  let r = 0, i = 0, del = false;
  (function tick() {
    const word = ROLES[r];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i === 0) { del = false; r = (r + 1) % ROLES.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

/* scroll: nav state + progress bar */
addEventListener("scroll", () => {
  $("#nav").classList.toggle("scrolled", scrollY > 30);
  const h = document.documentElement;
  $("#progress").style.width = (scrollY / (h.scrollHeight - h.clientHeight)) * 100 + "%";
}, { passive: true });

/* reveal on scroll (+ stagger, counters, skill bars) */
$$(".reveal").forEach((el, i) => el.style.setProperty("--d", (i % 4) * 0.08 + "s"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("show");
    const c = $("[data-count]", el); if (c) countUp(c);
    const b = $("[data-level]", el); if (b) b.style.width = b.dataset.level + "%";
    io.unobserve(el);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach(el => io.observe(el));

function countUp(el) {
  const to = +el.dataset.count, suffix = el.dataset.suffix || "";
  if (reduce) { el.textContent = to + suffix; return; }
  const t0 = performance.now(), dur = 1600;
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* cursor glow */
const glow = $("#cursorGlow");
addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

/* 3D tilt on cards + spotlight */
$$(".tilt").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(800px) rotateY(${(x - .5) * 12}deg) rotateX(${(.5 - y) * 12}deg) translateY(-6px)`;
    card.style.setProperty("--mx", x * 100 + "%"); card.style.setProperty("--my", y * 100 + "%");
  });
  card.addEventListener("pointerleave", () => card.style.transform = "");
});

/* magnetic buttons */
$$(".magnetic").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
  });
  b.addEventListener("pointerleave", () => b.style.transform = "");
});

/* particle network background */
(function particles() {
  if (reduce) return;
  const cv = $("#particles"), ctx = cv.getContext("2d");
  let w, h, pts = [];
  const mouse = { x: -999, y: -999 };
  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  function size() {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(90, Math.floor(w * h / 18000)) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
  }
  addEventListener("resize", size); size();
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.fillStyle = "rgba(160,170,255,.7)";
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(108,92,231,${(1 - d / 130) * .35})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 160) { ctx.strokeStyle = `rgba(0,210,255,${(1 - dm / 160) * .6})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
})();

/* mobile burger menu */
(function menu() {
  const nav = $("#nav"), btn = $("#burger");
  const set = open => {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  matchMedia("(min-width: 801px)").addEventListener("change", e => { if (e.matches) set(false); });
})();
