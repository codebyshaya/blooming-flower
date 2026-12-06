/* Blooming timeline (Web Animations API) + floating particles */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root   = document.body;
  const flower = document.getElementById("flowerInner");
  const title  = document.getElementById("title");
  const petals = [...document.querySelectorAll(".petal")];
  const heart  = document.querySelector(".heart img");
  const stam   = document.querySelector(".stamens");

  // Order of opening: top petals first, then clockwise, like a real lily.
  const order = [0, 1, 2, 3, 4, 5].sort(
    (a, b) => window.BLOOM.petals[a].angle - window.BLOOM.petals[b].angle
  );
  // start at the upper-left petal (-110deg) and go clockwise
  const startAt = order.findIndex(i => window.BLOOM.petals[i].angle > -120);
  const seq = order.slice(startAt).concat(order.slice(0, startAt));

  const EASE_OUT = "cubic-bezier(.16,.84,.24,1)";
  const T = { heart: 700, firstPetal: 1400, gap: 520, petalDur: 3000 };

  const imgs = [...document.images];
  const ready = Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve()));

  function play() {
    root.classList.add("is-playing");
    if (reduce) { finish(true); return; }

    // dark throat appears first, like the bud's core
    heart.animate(
      [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: 1800, delay: T.heart, easing: "ease-out", fill: "forwards" }
    );

    let lastEnd = 0;
    seq.forEach((idx, n) => {
      const el  = petals[idx];
      const img = el.querySelector("img");
      const dir = n % 2 ? 1 : -1;                     // alternate curl direction
      const a   = window.BLOOM.petals[idx].angle;
      // petals start folded back over the centre, tilted and slightly twisted
      const fold = 0.10;
      const delay = T.firstPetal + n * T.gap;
      const dur = T.petalDur;
      lastEnd = Math.max(lastEnd, delay + dur);

      img.animate([
        { opacity: 0,   offset: 0,
          transform: `rotate(${dir * 38}deg) scale(${fold})`, filter: "brightness(.5) saturate(.85)" },
        { opacity: .85, offset: .22,
          transform: `rotate(${dir * 24}deg) scale(${fold + .28})`, filter: "brightness(.62) saturate(.9)" },
        { opacity: 1,   offset: .72,
          transform: `rotate(${-dir * 3}deg) scale(1.055)`, filter: "brightness(.95) saturate(1.02)" },
        { opacity: 1,   offset: 1,
          transform: "rotate(0deg) scale(1)", filter: "brightness(1) saturate(1)" }
      ], { duration: dur, delay, easing: EASE_OUT, fill: "both" });

      // a soft "unfurl": the petal also rotates about the flower centre
      el.animate([
        { transform: `rotate(${dir * -12}deg)` },
        { transform: "rotate(0deg)" }
      ], { duration: dur, delay, easing: EASE_OUT, fill: "backwards" });
    });

    // stamens rise from the throat once the petals are mostly open
    const stDelay = T.firstPetal + 3.4 * T.gap;
    const stDur = 2600;
    stam.querySelector("img").animate([
      { opacity: 0, transform: "scale(.15) rotate(8deg)" },
      { opacity: 1, transform: "scale(1.03) rotate(-1deg)", offset: .75 },
      { opacity: 1, transform: "scale(1) rotate(0deg)" }
    ], { duration: stDur, delay: stDelay, easing: EASE_OUT, fill: "both" });
    lastEnd = Math.max(lastEnd, stDelay + stDur);

    setTimeout(() => finish(false), lastEnd - 400);
  }

  function finish(instant) {
    if (instant) {
      document.querySelectorAll(".petal img,.heart img,.stamens img").forEach(e => e.style.opacity = 1);
    }
    title.classList.add("show");
    setTimeout(() => {
      root.classList.add("is-done");
      if (reduce) return;
      flower.classList.add("breathe");
      petals.forEach((p, i) => {
        p.style.setProperty("--sd", (6 + (i % 3) * 1.1) + "s");
        p.style.setProperty("--sdl", (-i * 0.9) + "s");
        p.style.setProperty("--sa", ((i % 2 ? 1 : -1) * (0.7 + (i % 3) * 0.25)) + "deg");
        p.classList.add("sway");
      });
      stam.classList.add("sway");
      title.classList.add("float");
    }, instant ? 300 : 2300);
  }

  /* -------------------------------------------------- particles */
  const cv = document.getElementById("particles");
  const ctx = cv.getContext("2d");
  let W, H, DPR, dots = [];
  const COLORS = ["92,15,38", "140,28,58", "190,150,110"];

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    const count = Math.round(Math.min(70, innerWidth * innerHeight / 18000));
    dots = Array.from({ length: count }, () => spawn(true));
  }
  function spawn(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 20,
      r: (Math.random() * 2.2 + .6) * DPR,
      vy: -(Math.random() * .22 + .06) * DPR,
      sw: Math.random() * Math.PI * 2,
      sp: Math.random() * .008 + .003,
      amp: (Math.random() * 18 + 6) * DPR,
      a: Math.random() * .35 + .12,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      x0: 0
    };
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      d.sw += d.sp; d.y += d.vy;
      if (!d.x0) d.x0 = d.x;
      const x = d.x0 + Math.sin(d.sw) * d.amp;
      const tw = .65 + .35 * Math.sin(d.sw * 2.3);
      const g = ctx.createRadialGradient(x, d.y, 0, x, d.y, d.r * 3.2);
      g.addColorStop(0, `rgba(${d.c},${d.a * tw})`);
      g.addColorStop(1, `rgba(${d.c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, d.y, d.r * 3.2, 0, 6.2832); ctx.fill();
      if (d.y < -20) Object.assign(d, spawn(false), { x0: 0 });
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize);
  resize();
  if (!reduce) tick();

  // wait for all layers to be decoded, plus a short calm beat on the empty page
  Promise.race([ready, new Promise(r => setTimeout(r, 4000))])
    .then(() => setTimeout(play, 700));
})();
