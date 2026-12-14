
/* =========================================
   LEE CAVALCANTI / 09
   GLOBAL INTERACTIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -----------------------------------------
     THEME: DAY / NIGHT
  ----------------------------------------- */

  const savedTheme = localStorage.getItem("lee-theme");

  const preferredTheme = window.matchMedia(
    "(prefers-color-scheme: light)"
  ).matches ? "light" : "dark";

  let currentTheme = savedTheme || preferredTheme;

  function applyTheme(theme) {
    currentTheme = theme;

    document.body.dataset.theme = theme;

    localStorage.setItem("lee-theme", theme);

    updateThemeButton();
  }

  function updateThemeButton() {
    const button = document.getElementById("themeToggle");

    if (!button) return;

    const icon = button.querySelector(".theme-icon");
    const label = button.querySelector(".theme-label");

    if (currentTheme === "dark") {
      icon.textContent = "☼";
      label.textContent = "Day mode";
      button.setAttribute("aria-label", "Switch to day mode");
    } else {
      icon.textContent = "☾";
      label.textContent = "Night mode";
      button.setAttribute("aria-label", "Switch to night mode");
    }
  }

  function createThemeButton() {
    if (document.getElementById("themeToggle")) return;

    const button = document.createElement("button");

    button.id = "themeToggle";
    button.className = "theme-toggle";
    button.type = "button";

    button.setAttribute("aria-label", "Change color theme");

    button.innerHTML = `
      <span class="theme-icon" aria-hidden="true">☼</span>
      <span class="theme-label">Day mode</span>
    `;

    button.addEventListener("click", () => {
      const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);
    });

    document.body.appendChild(button);

    updateThemeButton();
  }

  applyTheme(currentTheme);
  createThemeButton();


  /* -----------------------------------------
     REAL-TIME CLOCK
  ----------------------------------------- */

  function updateClock() {
    const now = new Date();

    const clock = document.getElementById("clock");
    const date = document.getElementById("date");

    if (clock) {
      clock.textContent = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    if (date) {
      date.textContent = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    }
  }

  updateClock();
  setInterval(updateClock, 1000);


  /* -----------------------------------------
     CURSOR FLASHLIGHT
  ----------------------------------------- */

  const supportsFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (supportsFinePointer && !prefersReducedMotion) {

    document.body.classList.add("flashlight-enabled");

    document.addEventListener("pointermove", (event) => {
      document.documentElement.style.setProperty(
        "--cursor-x",
        `${event.clientX}px`
      );

      document.documentElement.style.setProperty(
        "--cursor-y",
        `${event.clientY}px`
      );
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      document.documentElement.style.setProperty(
        "--cursor-x",
        "50vw"
      );

      document.documentElement.style.setProperty(
        "--cursor-y",
        "50vh"
      );
    });

  }

});
