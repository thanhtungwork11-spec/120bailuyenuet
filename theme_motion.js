(function () {
  "use strict";

  const THEME_KEY = "py_uet_theme_v1";

  function getTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "dark" ? "dark" : "light";
  }

  function updateToggleButtons(theme) {
    const isDark = theme === "dark";
    const label = isDark
      ? "Chuyển sang giao diện sáng"
      : "Chuyển sang giao diện tối";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function applyTheme(nextTheme, animate = true) {
    const theme = nextTheme === "dark" ? "dark" : "light";
    if (animate) {
      document.documentElement.classList.add("theme-transitioning");
      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transitioning");
      }, 240);
    }
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
    updateToggleButtons(theme);
  }

  function toggleTheme() {
    applyTheme(getTheme() === "dark" ? "light" : "dark", true);
  }

  function ensureAuthGateThemeButton() {
    const gate = document.getElementById("authGateView");
    if (!gate || gate.classList.contains("hidden")) return;
    if (gate.querySelector("[data-theme-toggle]")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-theme-toggle auth-gate-theme-btn";
    btn.setAttribute("data-theme-toggle", "");
    btn.innerHTML =
      '<span class="theme-icon-slot" aria-hidden="true">' +
      '<span class="material-symbols-outlined theme-icon-sun">light_mode</span>' +
      '<span class="material-symbols-outlined theme-icon-moon">dark_mode</span>' +
      "</span>";
    gate.appendChild(btn);
    updateToggleButtons(getTheme());
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    toggleTheme();
  });

  // Keep Auth Gate toggle mounted whenever authGateView is rendered
  const gateEl = document.getElementById("authGateView");
  if (gateEl && typeof MutationObserver === "function") {
    const obs = new MutationObserver(() => {
      ensureAuthGateThemeButton();
    });
    obs.observe(gateEl, { childList: true, attributes: true, attributeFilter: ["class"] });
  }

  updateToggleButtons(getTheme());
  ensureAuthGateThemeButton();

  window.UET_THEME = {
    getTheme,
    applyTheme,
    toggleTheme,
  };
})();
