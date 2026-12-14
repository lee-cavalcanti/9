
/* =========================================
   LEE CAVALCANTI / 09
   GLOBAL INTERACTIONS
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* -----------------------------------------
     THEME: DAY / NIGHT
  ----------------------------------------- */

  const THEME_KEY = "lee-theme";
  const VALID_THEMES = ["dark", "light"];

  const themeToggle = document.getElementById("themeToggle");

  const getPreferredTheme = () => {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  };

  const getSavedTheme = () => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);

      return VALID_THEMES.includes(savedTheme)
        ? savedTheme
        : null;
    } catch (error) {
      return null;
    }
  };

  let currentTheme = getSavedTheme() || getPreferredTheme();

  function updateThemeButton() {
    const button = document.getElementById("themeToggle");

    if (!button) return;

    const icon = button.querySelector(".theme-icon");
    const label = button.querySelector(".theme-label");

    const isDark = currentTheme === "dark";

    if (icon) {
      icon.textContent = isDark ? "☼" : "☾";
    }

    if (label) {
      label.textContent = isDark ? "Day mode" : "Night mode";
    }

    button.setAttribute(
      "aria-label",
      isDark ? "Switch to day mode" : "Switch to night mode"
    );

    button.setAttribute("aria-pressed", String(!isDark));
  }

  function applyTheme(theme, save = true) {
    if (!VALID_THEMES.includes(theme)) {
      theme = "dark";
    }

    currentTheme = theme;

    document.body.dataset.theme = currentTheme;

    if (save) {
      try {
        localStorage.setItem(THEME_KEY, currentTheme);
      } catch (error) {
        // Theme still works when storage is unavailable.
      }
    }

    updateThemeButton();
  }

  function createThemeButton() {
    let button = document.getElementById("themeToggle");

    if (!button) {
      button = document.createElement("button");

      button.id = "themeToggle";
      button.className = "theme-toggle";
      button.type = "button";

      button.innerHTML = `
        <span class="theme-icon" aria-hidden="true"></span>
        <span class="theme-label"></span>
      `;

      document.body.appendChild(button);
    }

    button.addEventListener("click", () => {
      const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);
    });

    updateThemeButton();
  }

  applyTheme(currentTheme);
  createThemeButton();


  /* -----------------------------------------
     REAL-TIME CLOCK
     BAHIA / BRAZIL
  ----------------------------------------- */

  const TIME_ZONE = "America/Bahia";

  const clock = document.getElementById("clock");
  const date = document.getElementById("date");

  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  function updateClock() {
    const now = new Date();

    if (clock) {
      clock.textContent = timeFormatter.format(now);
    }

    if (date) {
      date.textContent = dateFormatter.format(now);
    }
  }

  if (clock || date) {
    updateClock();

    setInterval(updateClock, 1000);
  }


  /* -----------------------------------------
     CURSOR FLASHLIGHT
  ----------------------------------------- */

  const supportsFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const canUseFlashlight = () => {
    return supportsFinePointer.matches &&
      !prefersReducedMotion.matches;
  };

  function enableFlashlight() {
    if (!canUseFlashlight()) {
      document.body.classList.remove("flashlight-enabled");
      return;
    }

    document.body.classList.add("flashlight-enabled");
  }

  function updateFlashlight(event) {
    if (!canUseFlashlight()) return;

    document.documentElement.style.setProperty(
      "--cursor-x",
      `${event.clientX}px`
    );

    document.documentElement.style.setProperty(
      "--cursor-y",
      `${event.clientY}px`
    );
  }

  function resetFlashlight() {
    document.documentElement.style.setProperty(
      "--cursor-x",
      "50vw"
    );

    document.documentElement.style.setProperty(
      "--cursor-y",
      "50vh"
    );
  }

  enableFlashlight();

  document.addEventListener(
    "pointermove",
    updateFlashlight,
    { passive: true }
  );

  document.addEventListener(
    "pointerleave",
    resetFlashlight
  );

  supportsFinePointer.addEventListener(
    "change",
    enableFlashlight
  );

  prefersReducedMotion.addEventListener(
    "change",
    enableFlashlight
  );


  /* -----------------------------------------
     CURRENT YEAR
  ----------------------------------------- */

  const yearElements = document.querySelectorAll("[data-year]");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

});
