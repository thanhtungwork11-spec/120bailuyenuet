(function () {
  "use strict";

  // Always-on Starlit Pine Dark Mode + Noel Winter Layout (no toggles)
  document.documentElement.setAttribute("data-theme", "dark");
  document.documentElement.setAttribute("data-noel", "on");

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function isIdeOpen() {
    const ide = document.getElementById("codingIdeView");
    const portal = document.getElementById("codingPortal");
    if (!ide || !portal) return false;
    return !portal.classList.contains("hidden") && !ide.classList.contains("hidden");
  }

  function syncIdeBodyFlag() {
    const active = isIdeOpen();
    document.body.classList.toggle("ide-active-mode", active);
    syncSnowEngine();
  }

  // ==================== LIGHTWEIGHT NORDIC SNOWFALL CANVAS ====================
  const snowCanvas = document.getElementById("noelSnowCanvas");
  const snowCtx = snowCanvas ? snowCanvas.getContext("2d") : null;
  let snowRafId = null;
  let snowFlakes = [];
  let snowWidth = 0;
  let snowHeight = 0;
  let lastFrameTs = 0;

  function createFlake(randomY) {
    const radius = 1.3 + Math.random() * 2.5;
    return {
      x: Math.random() * (snowWidth || window.innerWidth || 1280),
      y: randomY ? Math.random() * (snowHeight || window.innerHeight || 800) : -8,
      r: radius,
      speedY: 14 + radius * 7.5 + Math.random() * 8,
      driftAmp: 10 + Math.random() * 18,
      driftFreq: 0.4 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.24 + Math.random() * 0.36,
      isStar: radius > 3.1 && Math.random() > 0.45,
    };
  }

  function resizeSnowCanvas() {
    if (!snowCanvas || !snowCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    snowWidth = window.innerWidth;
    snowHeight = window.innerHeight;
    snowCanvas.width = Math.floor(snowWidth * dpr);
    snowCanvas.height = Math.floor(snowHeight * dpr);
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = snowWidth < 640 ? 22 : 36;
    if (snowFlakes.length === 0) {
      for (let i = 0; i < targetCount; i++) {
        snowFlakes.push(createFlake(true));
      }
    } else if (snowFlakes.length > targetCount) {
      snowFlakes.length = targetCount;
    } else {
      while (snowFlakes.length < targetCount) {
        snowFlakes.push(createFlake(true));
      }
    }
  }

  function drawFlake(f) {
    if (!snowCtx) return;
    const fill = `rgba(226, 240, 236, ${f.alpha.toFixed(2)})`;
    const highlight = `rgba(230, 184, 92, ${(f.alpha * 0.62).toFixed(2)})`;

    snowCtx.save();
    snowCtx.translate(f.x, f.y);
    if (f.isStar) {
      snowCtx.strokeStyle = highlight;
      snowCtx.lineWidth = 1;
      const arm = f.r * 1.35;
      snowCtx.beginPath();
      snowCtx.moveTo(-arm, 0);
      snowCtx.lineTo(arm, 0);
      snowCtx.moveTo(0, -arm);
      snowCtx.lineTo(0, arm);
      const diag = arm * 0.7;
      snowCtx.moveTo(-diag, -diag);
      snowCtx.lineTo(diag, diag);
      snowCtx.moveTo(diag, -diag);
      snowCtx.lineTo(-diag, diag);
      snowCtx.stroke();
    } else {
      snowCtx.fillStyle = fill;
      snowCtx.beginPath();
      snowCtx.arc(0, 0, f.r, 0, Math.PI * 2);
      snowCtx.fill();
    }
    snowCtx.restore();
  }

  function shouldRunSnow() {
    return (
      Boolean(snowCanvas && snowCtx) &&
      !isIdeOpen() &&
      !document.hidden &&
      !prefersReducedMotion()
    );
  }

  function stopSnow() {
    if (snowRafId !== null) {
      window.cancelAnimationFrame(snowRafId);
      snowRafId = null;
    }
    lastFrameTs = 0;
    if (snowCtx && snowCanvas) {
      snowCtx.clearRect(0, 0, snowWidth || snowCanvas.width, snowHeight || snowCanvas.height);
    }
  }

  function snowTick(ts) {
    if (!snowCtx || !shouldRunSnow()) {
      stopSnow();
      return;
    }
    const dt = lastFrameTs ? Math.min(0.05, (ts - lastFrameTs) / 1000) : 0.016;
    lastFrameTs = ts;

    snowCtx.clearRect(0, 0, snowWidth, snowHeight);
    const t = ts * 0.001;

    for (let i = 0; i < snowFlakes.length; i++) {
      const f = snowFlakes[i];
      f.y += f.speedY * dt;
      f.x += Math.sin(t * f.driftFreq + f.phase) * f.driftAmp * dt;
      if (f.y > snowHeight + 10) {
        snowFlakes[i] = createFlake(false);
        continue;
      }
      if (f.x < -12) f.x = snowWidth + 10;
      if (f.x > snowWidth + 12) f.x = -10;
      drawFlake(f);
    }

    snowRafId = window.requestAnimationFrame(snowTick);
  }

  function syncSnowEngine() {
    if (shouldRunSnow()) {
      if (snowWidth === 0) resizeSnowCanvas();
      if (snowRafId === null) {
        lastFrameTs = 0;
        snowRafId = window.requestAnimationFrame(snowTick);
      }
    } else {
      stopSnow();
    }
  }

  window.addEventListener("resize", () => {
    resizeSnowCanvas();
  });

  document.addEventListener("visibilitychange", () => {
    syncSnowEngine();
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      syncSnowEngine();
    });
  }

  if (typeof MutationObserver === "function") {
    const ideObserver = new MutationObserver(() => {
      syncIdeBodyFlag();
    });
    const ideEl = document.getElementById("codingIdeView");
    const portalEl = document.getElementById("codingPortal");
    if (ideEl) {
      ideObserver.observe(ideEl, { attributes: true, attributeFilter: ["class"] });
    }
    if (portalEl) {
      ideObserver.observe(portalEl, { attributes: true, attributeFilter: ["class"] });
    }
  }

  syncIdeBodyFlag();
})();
