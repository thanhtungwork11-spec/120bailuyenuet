(function () {
  "use strict";

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function isAuthLocked() {
    return document.body.classList.contains("auth-locked");
  }

  function isIdeOpen() {
    return document.body.classList.contains("ide-active-mode");
  }

  function isActiveStudyView() {
    const ids = ["exerciseView", "examView", "midtermView"];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains("hidden")) return true;
    }
    return false;
  }

  // ============================================================================
  // 1. ANIMATE UI HOLE BACKGROUND (Auth Gate / Login Menu)
  //    Tunnel of descending elliptical rings + radial warp lines + rising particles
  // ============================================================================
  const holeCanvas = document.getElementById("noelHoleCanvas");
  const holeCtx = holeCanvas ? holeCanvas.getContext("2d") : null;
  let holeRaf = null;
  let holeState = null;

  function easeInExpo(x) {
    return x === 0 ? 0 : Math.pow(2, 10 * x - 10);
  }

  function initHoleState() {
    if (!holeCanvas || !holeCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    holeCanvas.width = Math.floor(w * dpr);
    holeCanvas.height = Math.floor(h * dpr);
    holeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const startDisc = {
      x: w * 0.5,
      y: h * 0.44,
      w: w * 0.82,
      h: h * 0.82,
    };
    const endDisc = {
      x: w * 0.5,
      y: h * 0.94,
      w: 0,
      h: 0,
    };

    const totalDiscs = 40;
    const discs = [];
    for (let i = 0; i < totalDiscs; i++) {
      discs.push({ p: i / totalDiscs });
    }

    const numLines = 44;
    const particles = [];
    const particleCount = w < 640 ? 45 : 78;
    const palette = [
      [56, 181, 147],  // Nordic Pine Mint
      [245, 200, 91],  // Warm Candlelight Gold
      [232, 247, 242], // Snow White
      [240, 106, 116], // Soft Holly Crimson
    ];
    for (let i = 0; i < particleCount; i++) {
      const col = palette[i % palette.length];
      particles.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: Math.random() * h,
        vy: 0.35 + Math.random() * 0.95,
        r: 0.9 + Math.random() * 1.9,
        alpha: 0.25 + Math.random() * 0.55,
        rgb: col,
      });
    }

    holeState = { w, h, startDisc, endDisc, discs, numLines, particles };
  }

  function tweenDisc(st, p) {
    const e = easeInExpo(p);
    const x = st.startDisc.x + (st.endDisc.x - st.startDisc.x) * e;
    const y = st.startDisc.y + (st.endDisc.y - st.startDisc.y) * e;
    const rw = (st.startDisc.w + (st.endDisc.w - st.startDisc.w) * e) * 0.5;
    const rh = (st.startDisc.h + (st.endDisc.h - st.startDisc.h) * e) * 0.5;
    return { x, y, rw, rh, e };
  }

  function renderHoleFrame(step) {
    if (!holeCtx || !holeState) return;
    const st = holeState;
    const { w, h, discs, numLines, particles } = st;

    holeCtx.clearRect(0, 0, w, h);

    // Subtle shifting Nordic Christmas Aurora behind the tunnel
    const t = performance.now() * 0.00025;
    const auraX = w * (0.5 + Math.sin(t) * 0.08);
    const auraY = h * (0.48 + Math.cos(t * 1.3) * 0.05);
    const aura = holeCtx.createRadialGradient(auraX, auraY, 18, auraX, auraY, Math.max(w, h) * 0.62);
    aura.addColorStop(0, "rgba(230, 184, 92, 0.20)");
    aura.addColorStop(0.28, "rgba(42, 168, 134, 0.18)");
    aura.addColorStop(0.62, "rgba(184, 50, 59, 0.09)");
    aura.addColorStop(1, "rgba(7, 16, 17, 0)");
    holeCtx.fillStyle = aura;
    holeCtx.fillRect(0, 0, w, h);

    // Advance descending rings
    if (step) {
      for (let i = 0; i < discs.length; i++) {
        discs[i].p = (discs[i].p + 0.00145) % 1;
      }
    }

    // Build sorted ring geometry for radial lines
    const sorted = discs.slice().sort((a, b) => a.p - b.p);
    const ringGeom = sorted.map((d) => tweenDisc(st, d.p));

    // Draw perspective radial tunnel lines
    holeCtx.save();
    holeCtx.lineWidth = 0.85;
    holeCtx.strokeStyle = "rgba(130, 198, 180, 0.13)";
    const samples = [0.02, 0.16, 0.34, 0.54, 0.72, 0.88, 0.99];
    const sampleRings = samples.map((p) => tweenDisc(st, p));
    for (let li = 0; li < numLines; li++) {
      const ang = (li / numLines) * Math.PI * 2;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      holeCtx.beginPath();
      for (let si = 0; si < sampleRings.length; si++) {
        const rg = sampleRings[si];
        const px = rg.x + cosA * rg.rw;
        const py = rg.y + sinA * rg.rh;
        if (si === 0) holeCtx.moveTo(px, py);
        else holeCtx.lineTo(px, py);
      }
      holeCtx.stroke();
    }
    holeCtx.restore();

    // Draw descending elliptical rings
    holeCtx.save();
    holeCtx.lineWidth = 1;
    for (let i = 0; i < ringGeom.length; i++) {
      const rg = ringGeom[i];
      if (rg.rw < 2 || rg.rh < 2) continue;
      const fade = Math.sin(sorted[i].p * Math.PI);
      const alpha = Math.max(0.03, Math.min(0.28, fade * 0.28));
      holeCtx.strokeStyle =
        i % 5 === 0
          ? `rgba(230, 184, 92, ${(alpha * 0.9).toFixed(3)})`
          : `rgba(116, 196, 174, ${alpha.toFixed(3)})`;
      holeCtx.beginPath();
      holeCtx.ellipse(rg.x, rg.y, rg.rw, rg.rh, 0, 0, Math.PI * 2);
      holeCtx.stroke();
    }
    holeCtx.restore();

    // Draw rising light particles inside the vortex
    holeCtx.save();
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      if (step) {
        pt.y -= pt.vy;
        if (pt.y < -8) {
          pt.y = h + 6;
          pt.x = w * (0.14 + Math.random() * 0.72);
        }
      }
      const distCenter = Math.abs(pt.x - w * 0.5) / (w * 0.5);
      const verticalFade = Math.sin(Math.max(0, Math.min(1, pt.y / h)) * Math.PI);
      const a = pt.alpha * verticalFade * (1 - distCenter * 0.55);
      if (a <= 0.02) continue;
      holeCtx.fillStyle = `rgba(${pt.rgb[0]}, ${pt.rgb[1]}, ${pt.rgb[2]}, ${a.toFixed(3)})`;
      holeCtx.beginPath();
      holeCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      holeCtx.fill();
    }
    holeCtx.restore();

    // Soft dark vignette to keep the login card crystal clear
    const vig = holeCtx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      Math.min(w, h) * 0.16,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    vig.addColorStop(0, "rgba(7, 16, 17, 0.10)");
    vig.addColorStop(1, "rgba(5, 11, 12, 0.72)");
    holeCtx.fillStyle = vig;
    holeCtx.fillRect(0, 0, w, h);
  }

  function holeTick() {
    if (!shouldRunHole()) {
      stopHole();
      return;
    }
    renderHoleFrame(true);
    holeRaf = window.requestAnimationFrame(holeTick);
  }

  function shouldRunHole() {
    return Boolean(holeCanvas && holeCtx) && isAuthLocked() && !document.hidden && !prefersReducedMotion();
  }

  function stopHole() {
    if (holeRaf !== null) {
      window.cancelAnimationFrame(holeRaf);
      holeRaf = null;
    }
  }

  // ============================================================================
  // 2. ANIMATE UI GLYPH BACKGROUND (Main Menu / Hub)
  //    Monospace character grid lit by drifting glows, pointer trail & click waves
  // ============================================================================
  const glyphCanvas = document.getElementById("noelGlyphCanvas");
  const glyphCtx = glyphCanvas ? glyphCanvas.getContext("2d") : null;
  let glyphRaf = null;
  let glyphState = null;

  const GLYPH_CHARS = "01+*·:/\\<>={}[]#~❄✦◦";
  const pointerTrail = [];
  const clickWaves = [];

  function initGlyphState() {
    if (!glyphCanvas || !glyphCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    glyphCanvas.width = Math.floor(w * dpr);
    glyphCanvas.height = Math.floor(h * dpr);
    glyphCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cellW = w < 640 ? 28 : 26;
    const cellH = w < 640 ? 28 : 26;
    const cols = Math.ceil(w / cellW) + 1;
    const rows = Math.ceil(h / cellH) + 1;
    const total = cols * rows;
    const chars = new Array(total);
    const seeds = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      chars[i] = GLYPH_CHARS[Math.floor(Math.random() * GLYPH_CHARS.length)];
      seeds[i] = Math.random() * Math.PI * 2;
    }

    const glows = [
      { x: w * 0.14, y: h * 0.25, vx: 0.22, vy: 0.14, r: 290, rgb: [56, 181, 147] },  // Pine Emerald
      { x: w * 0.86, y: h * 0.30, vx: -0.18, vy: 0.16, r: 270, rgb: [245, 200, 91] }, // Candle Gold
      { x: w * 0.50, y: h * 0.82, vx: 0.15, vy: -0.13, r: 250, rgb: [240, 106, 116] }, // Soft Holly
    ];

    glyphState = { w, h, cellW, cellH, cols, rows, chars, seeds, glows };
  }

  function renderGlyphFrame(step) {
    if (!glyphCtx || !glyphState) return;
    const st = glyphState;
    const { w, h, cellW, cellH, cols, rows, chars, seeds, glows } = st;
    const now = performance.now();

    glyphCtx.clearRect(0, 0, w, h);

    // Move drifting ambient glows
    if (step) {
      for (let g = 0; g < glows.length; g++) {
        const gl = glows[g];
        gl.x += gl.vx;
        gl.y += gl.vy;
        if (gl.x < -60 || gl.x > w + 60) gl.vx *= -1;
        if (gl.y < -60 || gl.y > h + 60) gl.vy *= -1;
      }

      // Decay pointer trail
      for (let i = pointerTrail.length - 1; i >= 0; i--) {
        pointerTrail[i].life -= 0.028;
        if (pointerTrail[i].life <= 0) pointerTrail.splice(i, 1);
      }

      // Expand click waves
      for (let i = clickWaves.length - 1; i >= 0; i--) {
        clickWaves[i].radius += 5.4;
        clickWaves[i].life -= 0.018;
        if (clickWaves[i].life <= 0) clickWaves.splice(i, 1);
      }

      // Subtle random glyph flicker (~4 chars per frame)
      for (let f = 0; f < 4; f++) {
        const idx = Math.floor(Math.random() * chars.length);
        chars[idx] = GLYPH_CHARS[Math.floor(Math.random() * GLYPH_CHARS.length)];
      }
    }

    // Center-column calm attenuation so menu/exam content stays effortless to read
    const centerHalfW = Math.min(540, w * 0.44);
    const calmFactor = isActiveStudyView() ? 0.45 : 1.0;

    glyphCtx.font = "500 12px 'Source Code Pro', Consolas, monospace";
    glyphCtx.textAlign = "center";
    glyphCtx.textBaseline = "middle";

    const timeSec = now * 0.0012;

    for (let r = 0; r < rows; r++) {
      const py = r * cellH + cellH * 0.5;
      for (let c = 0; c < cols; c++) {
        const px = c * cellW + cellW * 0.5;
        const idx = r * cols + c;

        // Soft margin focus: outer edges are slightly brighter than behind the central cards
        const dxCenter = Math.abs(px - w * 0.5);
        const edgeBoost = dxCenter > centerHalfW ? 1.15 : 0.48;

        // Base ambient visibility (whisper-quiet so never noisy)
        let energy = (0.045 + 0.025 * Math.sin(timeSec + seeds[idx])) * edgeBoost;
        let red = 132;
        let green = 194;
        let blue = 178;

        // Drifting glows contribution
        for (let g = 0; g < glows.length; g++) {
          const gl = glows[g];
          const dx = px - gl.x;
          const dy = py - gl.y;
          const d2 = dx * dx + dy * dy;
          const r2 = gl.r * gl.r;
          if (d2 < r2) {
            const k = 1 - Math.sqrt(d2) / gl.r;
            const add = k * k * 0.36 * (dxCenter > centerHalfW ? 1.18 : 0.62);
            if (add > 0.02) {
              const mix = Math.min(1, add * 2.4);
              red = red + (gl.rgb[0] - red) * mix;
              green = green + (gl.rgb[1] - green) * mix;
              blue = blue + (gl.rgb[2] - blue) * mix;
              energy += add;
            }
          }
        }

        // Pointer trail wake
        for (let p = 0; p < pointerTrail.length; p++) {
          const pt = pointerTrail[p];
          const dx = px - pt.x;
          const dy = py - pt.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            const k = (1 - dist / 115) * pt.life;
            energy += k * 0.52;
            red = red + (245 - red) * k * 0.7;
            green = green + (214 - green) * k * 0.7;
            blue = blue + (120 - blue) * k * 0.7;
          }
        }

        // Click wave ripples
        for (let wv = 0; wv < clickWaves.length; wv++) {
          const cw = clickWaves[wv];
          const dist = Math.hypot(px - cw.x, py - cw.y);
          const band = Math.abs(dist - cw.radius);
          if (band < 34) {
            const k = (1 - band / 34) * cw.life;
            energy += k * 0.58;
            red = red + (92 - red) * k * 0.6;
            green = green + (232 - green) * k * 0.6;
            blue = blue + (192 - blue) * k * 0.6;
          }
        }

        const alpha = Math.min(0.68, energy * calmFactor);
        if (alpha < 0.022) continue;

        glyphCtx.fillStyle = `rgba(${Math.round(red)}, ${Math.round(green)}, ${Math.round(blue)}, ${alpha.toFixed(3)})`;
        glyphCtx.fillText(chars[idx], px, py);
      }
    }
  }

  function glyphTick() {
    if (!shouldRunGlyph()) {
      stopGlyph();
      return;
    }
    renderGlyphFrame(true);
    glyphRaf = window.requestAnimationFrame(glyphTick);
  }

  function shouldRunGlyph() {
    return (
      Boolean(glyphCanvas && glyphCtx) &&
      !isAuthLocked() &&
      !isIdeOpen() &&
      !document.hidden &&
      !prefersReducedMotion()
    );
  }

  function stopGlyph() {
    if (glyphRaf !== null) {
      window.cancelAnimationFrame(glyphRaf);
      glyphRaf = null;
    }
  }

  // ============================================================================
  // MODE COORDINATOR (Auth Gate -> Hole | Main Menu -> Glyph | IDE -> Both Off)
  // ============================================================================
  function syncBackgroundEngines() {
    const auth = isAuthLocked();
    const ide = isIdeOpen();
    const reduced = prefersReducedMotion();

    if (holeCanvas) {
      holeCanvas.style.display = auth ? "block" : "none";
    }
    if (glyphCanvas) {
      glyphCanvas.style.display = !auth && !ide ? "block" : "none";
    }

    if (auth) {
      stopGlyph();
      if (!holeState) initHoleState();
      if (reduced) {
        stopHole();
        renderHoleFrame(false);
      } else if (shouldRunHole() && holeRaf === null) {
        holeRaf = window.requestAnimationFrame(holeTick);
      }
    } else if (ide) {
      stopHole();
      stopGlyph();
    } else {
      stopHole();
      if (!glyphState) initGlyphState();
      if (reduced) {
        stopGlyph();
        renderGlyphFrame(false);
      } else if (shouldRunGlyph() && glyphRaf === null) {
        glyphRaf = window.requestAnimationFrame(glyphTick);
      }
    }
  }

  // Pointer trail & click waves for Glyph Background
  let lastTrailTs = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!shouldRunGlyph()) return;
      const now = performance.now();
      if (now - lastTrailTs < 28) return;
      lastTrailTs = now;
      pointerTrail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (pointerTrail.length > 14) pointerTrail.shift();
    },
    { passive: true }
  );

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (!shouldRunGlyph()) return;
      clickWaves.push({ x: e.clientX, y: e.clientY, radius: 10, life: 1 });
      if (clickWaves.length > 4) clickWaves.shift();
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    if (holeCanvas) initHoleState();
    if (glyphCanvas) initGlyphState();
    syncBackgroundEngines();
  });

  document.addEventListener("visibilitychange", () => {
    syncBackgroundEngines();
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      syncBackgroundEngines();
    });
  }

  if (typeof MutationObserver === "function") {
    new MutationObserver(() => {
      syncBackgroundEngines();
    }).observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  // Boot
  initHoleState();
  initGlyphState();
  syncBackgroundEngines();

  window.UET_ANIMATE_BG = {
    sync: syncBackgroundEngines,
  };
})();
