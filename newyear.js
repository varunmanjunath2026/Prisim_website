// New Year 2027 add-on for the whole site. Everything festive lives in this one file:
// fireworks and drifting confetti, a string of golden lights along the top, a party hat
// on the home page heading, a countdown to midnight on 1 January, and a small greeting
// with a fireworks on/off switch.
// It only adds elements outside the page content, so the orange-and-black site is untouched.
//
// To switch it off: set ENABLED to false below, or remove the newyear.js line
// from site-base.js (and the <script> tag in 404.html).
(() => {
  const ENABLED = true;
  if (!ENABLED || window.__prisimNewYear) return;
  window.__prisimNewYear = true;

  const YEAR = "2027";
  const ORANGE = "#ff991c";
  const GOLD = "#ffc46b";
  const AMBER = "#ffe2ad";
  const WHITE = "#ffffff";
  const CORAL = "#ff5a3c";
  const PALETTE = [ORANGE, GOLD, WHITE, AMBER];
  const GOLD_TEXT = `background:linear-gradient(100deg,${ORANGE} 0%,${AMBER} 35%,#fff 50%,${AMBER} 65%,${ORANGE} 100%) 0 0/220% 100%;` +
    "-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:ny-shine 2.8s linear infinite";
  const session = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  const css = `
    #ny-sky{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147480000}
    #ny-lights{position:fixed;top:0;left:0;right:0;height:26px;pointer-events:none;z-index:2147480500;overflow:hidden}
    #ny-lights svg{display:block;width:100%;height:26px}
    #ny-lights .b{animation:ny-twinkle 2.6s ease-in-out infinite}
    #ny-lights .b:nth-child(3n){animation-delay:-.9s}
    #ny-lights .b:nth-child(3n+1){animation-delay:-1.7s}
    #ny-lights .b:nth-child(4n){animation-duration:3.4s}
    @keyframes ny-twinkle{0%,100%{opacity:1}50%{opacity:.35}}

    #ny-greet{position:fixed;left:22px;bottom:22px;z-index:2147482000;display:flex;align-items:center;gap:10px;
      font:600 14px/1.2 Inter,"Inter Placeholder",system-ui,sans-serif;color:#fff}
    #ny-greet .pill{display:flex;align-items:center;gap:8px;padding:10px 14px 10px 12px;border-radius:999px;font-size:15px;cursor:pointer;
      background:rgba(10,10,10,.88);border:1px solid rgba(255,153,28,.8);box-shadow:0 8px 24px rgba(0,0,0,.35);
      -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:ny-glow 2.4s ease-in-out infinite}
    #ny-greet .pill b{color:${ORANGE};font-weight:700}
    #ny-greet .yr{font-weight:900;font-size:1.3em;letter-spacing:.02em;vertical-align:-.06em;${GOLD_TEXT}}
    @keyframes ny-shine{to{background-position:-220% 0}}
    @keyframes ny-glow{0%,100%{box-shadow:0 8px 24px rgba(0,0,0,.35),0 0 0 rgba(255,153,28,0)}
      50%{box-shadow:0 8px 24px rgba(0,0,0,.35),0 0 20px rgba(255,153,28,.6)}}

    /* big "Happy New Year 2027" moment in the middle of the screen */
    #ny-splash{position:fixed;inset:0;z-index:2147479500;display:flex;align-items:center;justify-content:center;pointer-events:none;
      background:radial-gradient(ellipse at center,rgba(0,0,0,.94) 0%,rgba(0,0,0,.9) 40%,rgba(0,0,0,.55) 70%,rgba(0,0,0,.25) 100%);
      animation:ny-splash-fade 5.2s ease forwards}
    #ny-splash .in{display:flex;flex-direction:column;align-items:center;text-align:center;
      font-family:Inter,"Inter Placeholder",system-ui,sans-serif;animation:ny-splash-zoom 5.2s cubic-bezier(.2,.8,.2,1) forwards}
    #ny-splash .top{font-weight:800;font-size:clamp(20px,3.4vw,46px);letter-spacing:.32em;margin-right:-.32em;text-transform:uppercase;
      color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.8)}
    #ny-splash .yr{font-weight:900;font-size:min(clamp(110px,25vw,330px),40vh);line-height:.95;letter-spacing:-.02em;
      filter:drop-shadow(0 0 28px rgba(255,153,28,.55));${GOLD_TEXT}}
    #ny-splash .by{font-weight:700;font-size:clamp(13px,1.6vw,22px);letter-spacing:.24em;margin-right:-.24em;text-transform:uppercase;
      color:${ORANGE};margin-top:.7em;text-shadow:0 2px 12px rgba(0,0,0,.8)}
    @keyframes ny-splash-fade{0%{opacity:0}12%,82%{opacity:1}100%{opacity:0}}
    @keyframes ny-splash-zoom{0%{transform:scale(.8)}12%{transform:scale(1)}82%{transform:scale(1.04)}100%{transform:scale(1.1)}}
    #ny-greet .ico{font-size:18px;line-height:1}
    #ny-greet button{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;
      width:40px;height:40px;border-radius:50%;background:rgba(10,10,10,.82);border:1px solid rgba(255,153,28,.55);
      box-shadow:0 8px 24px rgba(0,0,0,.35);transition:transform .2s ease}
    #ny-greet button:hover{transform:scale(1.08)}
    #ny-greet button:focus-visible{outline:2px solid ${ORANGE};outline-offset:2px}
    #ny-greet button svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round}
    #ny-greet button[aria-pressed="false"] svg{stroke:rgba(255,255,255,.45)}
    #ny-greet .x{width:22px;height:22px;margin-left:2px;border:0;background:none;box-shadow:none;opacity:.6}
    #ny-greet .x svg{width:14px;height:14px}
    /* countdown to midnight, above the greeting */
    #ny-count{position:fixed;left:22px;bottom:78px;z-index:2147482000;padding:12px 14px 13px;border-radius:18px;
      font-family:Inter,"Inter Placeholder",system-ui,sans-serif;color:#fff;text-align:center;
      background:rgba(10,10,10,.9);border:1px solid rgba(255,153,28,.8);box-shadow:0 8px 24px rgba(0,0,0,.35);
      -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:ny-glow 2.4s ease-in-out infinite}
    #ny-count .hd{padding:0 18px;display:flex;align-items:center;justify-content:center;gap:6px;margin-bottom:9px;
      font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${AMBER}}
    #ny-count .hd .yr{font-weight:900;font-size:1.25em;letter-spacing:.02em;${GOLD_TEXT}}
    #ny-count .row{display:flex;gap:6px;justify-content:center}
    #ny-count .u{min-width:48px;padding:7px 4px 6px;border-radius:10px;background:rgba(255,153,28,.12);border:1px solid rgba(255,153,28,.35)}
    #ny-count .n{display:block;font-weight:800;font-size:22px;line-height:1;font-variant-numeric:tabular-nums;color:#fff}
    #ny-count .l{display:block;margin-top:4px;font-weight:600;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.6)}
    #ny-count .done{padding:2px 20px 0 6px;font-weight:900;font-size:22px;${GOLD_TEXT}}
    #ny-count .x{all:unset;position:absolute;top:6px;right:8px;cursor:pointer;opacity:.6;width:18px;height:18px;
      display:flex;align-items:center;justify-content:center}
    #ny-count .x:hover{opacity:1}
    #ny-count .x:focus-visible{outline:2px solid ${ORANGE};outline-offset:2px;border-radius:4px}
    #ny-count .x svg{width:12px;height:12px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round}
    @media (max-width:809.98px){
      #ny-count{left:16px;bottom:66px;padding:10px 11px 11px;border-radius:15px}
      #ny-count .u{min-width:40px;padding:6px 3px 5px}
      #ny-count .n{font-size:18px}
      #ny-count .hd{font-size:11px;margin-bottom:7px}
    }
    @media (max-width:809.98px){
      #ny-greet{left:16px;bottom:16px}
      #ny-greet .pill{font-size:13px;padding:9px 12px 9px 10px}
      #ny-lights,#ny-lights svg{height:20px}
    }
    @media (max-width:480px){#ny-greet .pill .long{display:none}}
    @media (prefers-reduced-motion:reduce){
      #ny-lights .b,#ny-greet .pill,#ny-greet .yr,#ny-splash .in,#ny-splash .yr,#ny-count,#ny-count .yr,#ny-count .done{animation:none}
      #ny-greet .yr,#ny-splash .yr,#ny-count .yr,#ny-count .done{background-position:50% 0}
    }
  `;

  // ---------- string of golden lights ----------
  function buildLights() {
    const wrap = document.createElement("div");
    wrap.id = "ny-lights";
    wrap.setAttribute("aria-hidden", "true");
    const draw = () => {
      const w = Math.max(320, window.innerWidth);
      const span = w < 810 ? 46 : 58;
      const n = Math.ceil(w / span);
      let wire = "M0 3";
      let bulbs = "";
      for (let i = 0; i < n; i++) {
        const x0 = i * span, x1 = x0 + span, mid = x0 + span / 2;
        wire += ` Q${mid} 13 ${x1} 3`;
        const c = PALETTE[i % PALETTE.length];
        bulbs += `<g class="b"><rect x="${mid - 2.5}" y="7" width="5" height="4" rx="1" fill="#3a3a3a"/>` +
          `<ellipse cx="${mid}" cy="15.5" rx="4" ry="5.5" fill="${c}" style="filter:drop-shadow(0 0 4px ${c})"/></g>`;
      }
      wrap.innerHTML = `<svg viewBox="0 0 ${w} 26" preserveAspectRatio="none"><path d="${wire}" stroke="#2b2b2b" stroke-width="1.5" fill="none"/>${bulbs}</svg>`;
    };
    draw();
    let t;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 150); });
    return wrap;
  }

  // ---------- fireworks + confetti ----------
  function buildSky() {
    const canvas = document.createElement("canvas");
    canvas.id = "ny-sky";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, running = false, raf = 0, last = 0, nextLaunch = 0;
    let confetti = [];
    const rockets = [], sparks = [];
    const MAX_SPARKS = 1200;

    const count = () => Math.round(Math.min(60, Math.max(18, (W * H) / 30000)));
    const makeConfetti = (top) => ({
      x: Math.random() * W, y: top ? -10 - Math.random() * H * 0.2 : Math.random() * H,
      w: Math.random() * 4 + 4, h: Math.random() * 3 + 2,
      vy: Math.random() * 0.55 + 0.35, phase: Math.random() * Math.PI * 2, sway: Math.random() * 0.7 + 0.3,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.06,
      o: Math.random() * 0.4 + 0.4, c: pick(PALETTE),
    });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = count();
      while (confetti.length < want) confetti.push(makeConfetti(false));
      confetti.length = want;
    };

    const launch = (force) => {
      if (!force && rockets.length >= (W < 810 ? 4 : 7)) return;
      const ty = H * (0.1 + Math.random() * 0.36);
      rockets.push({
        x: W * (0.06 + Math.random() * 0.88), y: H + 8, ty,
        vx: (Math.random() - 0.5) * 1.2, vy: -(Math.sqrt(H - ty) * 0.42 + 3.5), c: pick([ORANGE, GOLD, AMBER, CORAL, WHITE]),
      });
    };
    // a burst is either a plain flower or a "cracker" whose sparks pop into white glitter as they die
    const burst = (x, y, c) => {
      const n = W < 810 ? 42 : 76;
      const power = Math.random() * 1.8 + (W < 810 ? 3.2 : 4.4);
      const crackle = Math.random() < 0.45;
      for (let i = 0; i < n && sparks.length < MAX_SPARKS; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.2;
        const v = power * (Math.random() * 0.7 + 0.3);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.035, drag: 0.028, k: crackle,
          life: 1, decay: Math.random() * 0.008 + 0.011, r: Math.random() * 1.1 + 1.3, c: Math.random() < 0.75 ? c : WHITE });
      }
    };

    const frame = (now) => {
      const dt = Math.min(48, now - (last || now)) / 16.7;
      last = now;
      ctx.clearRect(0, 0, W, H);

      // confetti: small paper pieces that flutter as they fall
      for (const f of confetti) {
        f.phase += 0.02 * dt;
        f.rot += f.vr * dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.sway * 0.6 * dt;
        if (f.y > H + 8) Object.assign(f, makeConfetti(true));
        if (f.x > W + 8) f.x = -8; else if (f.x < -8) f.x = W + 8;
        const cos = Math.cos(f.rot) * dpr, sin = Math.sin(f.rot) * dpr;
        const flip = Math.abs(Math.cos(f.phase * 2.2)) * 0.85 + 0.15;
        ctx.setTransform(cos, sin, -sin, cos, f.x * dpr, f.y * dpr);
        ctx.globalAlpha = f.o;
        ctx.fillStyle = f.c;
        ctx.fillRect(-f.w / 2, (-f.h * flip) / 2, f.w, f.h * flip);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // fireworks
      if (!nextLaunch) nextLaunch = now + 900;
      if (now >= nextLaunch) {
        const volley = Math.random() < 0.3 ? 3 : 1;
        for (let i = 0; i < volley; i++) launch();
        nextLaunch = now + (W < 810 ? 1300 : 700) + Math.random() * (W < 810 ? 1500 : 1200);
      }
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.085 * dt;
        if (sparks.length < MAX_SPARKS) {
          sparks.push({ x: r.x, y: r.y, vx: (Math.random() - 0.5) * 0.3, vy: Math.random() * 0.5 + 0.2, g: 0.01, drag: 0,
            life: 0.7, decay: 0.035, r: 1.2, c: GOLD });
        }
        ctx.globalAlpha = 1; ctx.fillStyle = WHITE;
        ctx.beginPath(); ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2); ctx.fill();
        if (r.y <= r.ty || r.vy >= -0.6) { burst(r.x, r.y, r.c); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          if (s.k && Math.random() < 0.7 && sparks.length < MAX_SPARKS) {
            sparks.push({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6, g: 0.02, drag: 0,
              life: 0.6, decay: 0.05, r: 1, c: WHITE });
          }
          continue;
        }
        const k = 1 - s.drag * dt;
        s.vx *= k; s.vy = s.vy * k + s.g * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        ctx.globalAlpha = Math.min(1, s.life * 1.2); ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (0.55 + 0.45 * s.life), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(frame);
    };

    const api = {
      el: canvas,
      start() {
        if (running || reduceMotion) return;
        running = true; canvas.style.display = ""; last = 0; nextLaunch = 0; raf = requestAnimationFrame(frame);
      },
      stop() {
        running = false; cancelAnimationFrame(raf); raf = 0;
        rockets.length = 0; sparks.length = 0;
        ctx.clearRect(0, 0, W, H); canvas.style.display = "none";
      },
      on: () => running,
      // several rockets in quick succession
      volley(n) {
        for (let i = 0; i < n; i++) setTimeout(() => { if (running && !document.hidden) launch(true); }, i * 220);
      },
    };
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { if (running) { cancelAnimationFrame(raf); raf = 0; } }
      else if (running && !raf) { last = 0; nextLaunch = 0; raf = requestAnimationFrame(frame); }
    });
    // a little golden glitter follows the mouse on desktop
    if (finePointer && !reduceMotion) {
      let lastSpark = 0;
      window.addEventListener("pointermove", (e) => {
        if (!running || e.timeStamp - lastSpark < 45 || sparks.length > MAX_SPARKS - 40) return;
        lastSpark = e.timeStamp;
        sparks.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.6, vy: Math.random() * 0.6 + 0.3, g: 0, drag: 0,
          life: 1, decay: 0.022, r: Math.random() * 1.6 + 0.8, c: Math.random() < 0.5 ? ORANGE : GOLD });
      }, { passive: true });
    }
    return api;
  }

  // ---------- big "Happy New Year 2027" in the middle of the screen, with a volley of fireworks ----------
  // Shows for about five seconds and never blocks clicks.
  function showSplash(sky) {
    if (document.getElementById("ny-splash")) return;
    const el = document.createElement("div");
    el.id = "ny-splash";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="in"><span class="top">Happy New Year</span><span class="yr">${YEAR}</span><span class="by">from Prisim</span></div>`;
    document.body.appendChild(el);
    el.addEventListener("animationend", (e) => { if (e.target === el) el.remove(); });
    setTimeout(() => el.remove(), 6500);
    sky.volley(window.innerWidth < 810 ? 5 : 8);
  }

  // ---------- greeting + fireworks switch ----------
  function buildGreeting(sky) {
    const box = document.createElement("div");
    box.id = "ny-greet";
    const burstIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5M5.3 5.3l3.5 3.5M15.2 15.2l3.5 3.5M5.3 18.7l3.5-3.5M15.2 8.8l3.5-3.5"/></svg>';
    const showPill = store.get("prisim-ny-greet") !== "closed";
    box.innerHTML =
      (reduceMotion ? "" : `<button type="button" class="t" aria-label="Fireworks" title="Turn fireworks and confetti on or off">${burstIcon}</button>`) +
      (showPill ? `<div class="pill" role="note"><span class="ico" aria-hidden="true">🎉</span><span><b>Happy New Year <span class="yr">${YEAR}</span></b><span class="long"> from Prisim</span></span>` +
        `<button type="button" class="x" aria-label="Close greeting"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>` : "");
    const t = box.querySelector(".t");
    const sync = () => t && t.setAttribute("aria-pressed", String(sky.on()));
    if (t) t.addEventListener("click", () => {
      if (sky.on()) { sky.stop(); store.set("prisim-ny-fx", "off"); }
      else { sky.start(); store.set("prisim-ny-fx", "on"); }
      sync();
    });
    const x = box.querySelector(".x");
    if (x) x.addEventListener("click", (e) => { e.stopPropagation(); box.querySelector(".pill").remove(); store.set("prisim-ny-greet", "closed"); });
    // clicking the greeting replays the big 2027 moment
    const pill = box.querySelector(".pill");
    if (pill) pill.addEventListener("click", () => showSplash(sky));
    box.sync = sync;
    return box;
  }

  // ---------- countdown to midnight on 1 January, in the visitor's own time zone ----------
  // Shows only before midnight. At zero it says "It's 2027!", plays the big 2027 moment, then goes away.
  // Closing it hides it for the rest of the visit.
  function buildCountdown(sky) {
    const target = new Date(Number(YEAR), 0, 1, 0, 0, 0).getTime();
    if (Date.now() >= target || session.get("prisim-ny-count") === "closed") return null;
    const box = document.createElement("div");
    box.id = "ny-count";
    box.setAttribute("role", "timer");
    box.setAttribute("aria-label", `Countdown to ${YEAR}`);
    const unit = (k, label) => `<span class="u"><span class="n" data-k="${k}">00</span><span class="l">${label}</span></span>`;
    box.innerHTML =
      `<button type="button" class="x" aria-label="Close countdown"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>` +
      `<div class="hd"><span aria-hidden="true">⏳</span><span>Countdown to <span class="yr">${YEAR}</span></span></div>` +
      `<div class="row">${unit("d", "Days")}${unit("h", "Hrs")}${unit("m", "Min")}${unit("s", "Sec")}</div>`;
    const cells = {};
    box.querySelectorAll("[data-k]").forEach((el) => { cells[el.dataset.k] = el; });
    const pad = (n) => String(n).padStart(2, "0");
    let timer = 0;
    const tick = () => {
      const left = Math.max(0, target - Date.now());
      const s = Math.floor(left / 1000);
      cells.d.textContent = pad(Math.floor(s / 86400));
      cells.h.textContent = pad(Math.floor((s % 86400) / 3600));
      cells.m.textContent = pad(Math.floor((s % 3600) / 60));
      cells.s.textContent = pad(s % 60);
      if (left > 0) { timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5); return; }
      box.querySelector(".hd").remove();
      box.querySelector(".row").outerHTML = `<div class="done">It's ${YEAR}! 🎉</div>`;
      showSplash(sky);
      setTimeout(() => box.remove(), 12000);
    };
    box.querySelector(".x").addEventListener("click", () => {
      clearTimeout(timer); box.remove(); session.set("prisim-ny-count", "closed");
    });
    tick();
    return box;
  }

  // ---------- party hat on the last "e" of "Software" in the home page heading ----------
  // Drawn outside the page content and kept in place over the letter, so the heading itself is untouched.
  function buildHat() {
    const hat = document.createElement("div");
    hat.id = "ny-hat";
    hat.setAttribute("aria-hidden", "true");
    hat.innerHTML =
      '<svg viewBox="0 0 100 100" width="100%" height="100%">' +
      '<defs><clipPath id="ny-hat-cone"><path d="M50 12 L84 88 H16 Z"/></clipPath></defs>' +
      '<path d="M50 12 L84 88 H16 Z" fill="#ff991c"/>' +
      '<g clip-path="url(#ny-hat-cone)">' +
      '<path d="M10 40 L90 20 M4 62 L96 39 M0 84 L100 59" stroke="#ffe2ad" stroke-width="8"/>' +
      '<path d="M50 12 L84 88 H62 Z" fill="#000" opacity=".16"/>' +
      '<circle cx="45" cy="52" r="3" fill="#fff"/><circle cx="60" cy="72" r="3" fill="#fff"/><circle cx="34" cy="76" r="3" fill="#fff"/>' +
      "</g>" +
      '<rect x="10" y="82" width="80" height="12" rx="6" fill="#fff"/>' +
      '<path d="M50 12 L42 2 M50 12 L50 0 M50 12 L58 2 M50 12 L38 9 M50 12 L62 9" stroke="#ffc46b" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="50" cy="12" r="6" fill="#fff"/>' +
      "</svg>";
    Object.assign(hat.style, {
      position: "absolute", left: "0", top: "0", width: "0", height: "0", pointerEvents: "none",
      zIndex: "2147479000", transformOrigin: "50% 90%", transform: "rotate(14deg)", display: "none",
      filter: "drop-shadow(0 3px 4px rgba(0,0,0,.45))",
    });

    let word = null;
    const findWord = () => {
      const main = document.getElementById("main") || document.body;
      for (const p of main.querySelectorAll("p, span, h1")) {
        if (p.childElementCount === 0 && p.textContent.trim() === "Software") {
          const r = p.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) return p;
        }
      }
      return null;
    };
    const place = () => {
      if (!word || !word.isConnected || !word.getClientRects().length) word = findWord();
      if (!word) { hat.style.display = "none"; return; }
      const text = word.firstChild;
      if (!text || text.nodeType !== 3) { hat.style.display = "none"; return; }
      const end = text.textContent.replace(/\s+$/, "").length;
      const range = document.createRange();
      range.setStart(text, end - 1);
      range.setEnd(text, end);
      const r = range.getBoundingClientRect();
      if (!r.width) { hat.style.display = "none"; return; }
      const w = r.width * 1.15;
      const h = w;
      // the "e" starts roughly a third of the way down the line box
      const letterTop = r.top + r.height * 0.3;
      hat.style.display = "block";
      hat.style.width = w + "px";
      hat.style.height = h + "px";
      hat.style.left = r.left + window.scrollX + r.width / 2 - w * 0.46 + "px";
      hat.style.top = letterTop + window.scrollY - h * 0.86 + "px";
    };
    return { el: hat, place };
  }

  const mount = () => {
    if (document.getElementById("ny-sky")) return;
    const style = document.createElement("style");
    style.id = "ny-style";
    style.textContent = css;
    document.head.appendChild(style);
    const sky = buildSky();
    document.body.appendChild(sky.el);
    document.body.appendChild(buildLights());
    const greet = buildGreeting(sky);
    document.body.appendChild(greet);
    if (store.get("prisim-ny-fx") === "off" || reduceMotion) sky.stop(); else sky.start();
    greet.sync();
    const count = buildCountdown(sky);
    if (count) document.body.appendChild(count);

    // the big 2027 moment plays once per visit, not on every page
    if (session.get("prisim-ny-splash") !== "shown") {
      session.set("prisim-ny-splash", "shown");
      setTimeout(() => showSplash(sky), 700);
    }

    const hat = buildHat();
    document.body.appendChild(hat.el);
    // follow the heading while it animates in, then keep it lined up on resize and layout changes
    const t0 = performance.now();
    const follow = () => {
      hat.place();
      if (performance.now() - t0 < 6000) requestAnimationFrame(follow);
      else if (hat.el.style.display === "block") setInterval(hat.place, 700); // only on pages that have the word
    };
    requestAnimationFrame(follow);
    window.addEventListener("resize", hat.place);
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
