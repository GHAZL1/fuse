{
  /* animated background (same as the real site) */
  const c = document.getElementById("bg"), x = c.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0; const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const blobs = [[53,227,198,.15,.2,.42,0],[138,77,255,.85,.3,.48,2],[70,110,255,.55,.85,.5,4],[53,227,198,.9,.95,.32,1]];
  const sparks = Array.from({ length: 46 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: .4 + Math.random() * 1.4, v: .00002 + Math.random() * .00005, t: i }));
  const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener("resize", size);
  const draw = t => {
    x.fillStyle = "#06070f"; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "lighter";
    for (const b of blobs) { const bx = w * (b[3] + .08 * Math.sin(t * .0007 + b[6])), by = h * (b[4] + .08 * Math.cos(t * .0006 + b[6])), r = Math.max(w, h) * b[5], g = x.createRadialGradient(bx, by, 0, bx, by, r); g.addColorStop(0, `rgba(${b[0]},${b[1]},${b[2]},.17)`); g.addColorStop(1, `rgba(${b[0]},${b[1]},${b[2]},0)`); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    x.globalCompositeOperation = "source-over"; x.strokeStyle = "rgba(255,255,255,.025)"; const gs = 64, off = (t * .004) % gs; x.beginPath();
    for (let gx = -gs + off; gx < w; gx += gs) { x.moveTo(gx, 0); x.lineTo(gx, h); } for (let gy = -gs + off; gy < h; gy += gs) { x.moveTo(0, gy); x.lineTo(w, gy); } x.stroke();
    for (const s of sparks) { const yy = ((s.y - t * s.v) % 1 + 1) % 1; x.fillStyle = `rgba(200,240,255,${.18 + .25 * (.5 + .5 * Math.sin(t * .001 + s.t))})`; x.beginPath(); x.arc(s.x * w, yy * h, s.s, 0, 7); x.fill(); }
    const vg = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .8); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.55)"); x.fillStyle = vg; x.fillRect(0, 0, w, h);
    if (!reduce) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  /* preview videos play when visible */
  const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .35 });
  document.querySelectorAll("video[data-pv]").forEach(v => vo.observe(v));
  /* hero monitor cycles the previews */
  const hv = document.querySelector("video[data-hero]");
  if (hv) { const clips = JSON.parse(hv.dataset.hero); let i = 0; const dots = document.querySelectorAll("[data-dot]"); const go = k => { i = k; hv.src = clips[i]; hv.play().catch(() => {}); dots.forEach((d, j) => d.className = j === i ? "h-1.5 rounded-full transition-all w-6 bg-teal-300" : "h-1.5 rounded-full transition-all w-2 bg-white/30"); document.querySelectorAll("[data-side]").forEach((el, j) => el.className = j === i ? "rounded-xl border px-3 py-2 text-xs font-bold border-teal-400/50 bg-teal-400/10 text-teal-200" : "rounded-xl border px-3 py-2 text-xs font-bold border-white/5 bg-white/[.03] text-slate-400"); }; hv.addEventListener("ended", () => go((i + 1) % clips.length)); dots.forEach((d, j) => d.addEventListener("click", () => go(j))); go(0); }
  /* gallery filter */
  const tagBtns = document.querySelectorAll("[data-tag]");
  tagBtns.forEach(b => b.addEventListener("click", () => { const t = b.dataset.tag; tagBtns.forEach(o => o.classList.toggle("is-on", o === b)); document.querySelectorAll("figure[data-tagv]").forEach(f => f.style.display = t === "الكل" || f.dataset.tagv === t ? "" : "none"); }));
  /* plan picker + copy buttons on the checkout preview */
  document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.copy); const o = b.textContent; b.textContent = "✓ اتنسخ"; setTimeout(() => b.textContent = o, 1500); } catch {} }));
  document.querySelectorAll("form").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); const n = document.getElementById("pvNote"); if (n) { n.hidden = false; n.scrollIntoView({ block: "center" }); } }));
}
