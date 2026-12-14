
/* =========================================================
   LEE CAVALCANTI® — 09
   MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const root = document.documentElement;

  /* 01. THEME SWITCHER */

  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const themeLabel = document.querySelector(".theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const getSavedTheme = () => {
    try {
      return localStorage.getItem("lee-theme");
    } catch (error) {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem("lee-theme", theme);
    } catch (error) {
      // The theme remains functional if storage is unavailable.
    }
  };

  const applyTheme = (theme) => {
    const selectedTheme = theme === "day" ? "day" : "night";
    const isDay = selectedTheme === "day";

    root.setAttribute("data-theme", selectedTheme);
    root.style.colorScheme = isDay ? "light" : "dark";

    if (themeButton) {
      themeButton.setAttribute(
        "aria-label",
        isDay ? "Switch to night mode" : "Switch to day mode"
      );

      themeButton.setAttribute(
        "aria-pressed",
        String(isDay)
      );
    }

    if (themeIcon) {
      themeIcon.textContent = isDay ? "☾" : "☼";
    }

    if (themeLabel) {
      themeLabel.textContent = isDay ? "NIGHT MODE" : "DAY MODE";
    }

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        isDay ? "#e9e9e1" : "#050505"
      );
    }
  };

  const savedTheme = getSavedTheme();

  applyTheme(
    savedTheme === "day" || savedTheme === "night"
      ? savedTheme
      : "night"
  );

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme");
      const nextTheme = currentTheme === "day" ? "night" : "day";

      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  /* 02. LOCAL CLOCK */

  const clock = document.getElementById("clock");

  const updateClock = () => {
    if (!clock) return;

    try {
      clock.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "America/Bahia",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    } catch (error) {
      clock.textContent = "--:--:--";
    }
  };

  updateClock();

  if (clock) {
    window.setInterval(updateClock, 1000);
  }

  /* 03. AUTOMATIC COPYRIGHT YEAR */

  const yearElements = document.querySelectorAll("#year");
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });

  /* 04. PROJECT FILTERS */

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".work-card");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filters.forEach((filter) => {
        const isActive = filter === button;

        filter.classList.toggle("active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const category = card.dataset.kind;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.hidden = !shouldShow;
      });
    });
  });

  /* 05. SUBTLE CURSOR LIGHT */

  const cursorLight = document.querySelector(".cursor-light");

  const supportsFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (cursorLight && supportsFinePointer) {
    window.addEventListener("pointermove", (event) => {
      cursorLight.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      cursorLight.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );
    });
  }

  /* 06. PRINT / SAVE PDF */

  const printButton = document.querySelector("[data-print]");

  if (printButton) {
    printButton.addEventListener("click", () => {
      window.print();
    });
  }

  /* 07. SMOOTH INTERNAL NAVIGATION */

  const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

      if (history.replaceState) {
        history.replaceState(null, "", targetId);
      }
    });
  });
});
