/**
 * Display settings: the one place that decides how the site is shown.
 *
 * Each setting follows the visitor's own choice, then their device, then the site default, and the result is
 * written to <html> as a data attribute (data-text, data-contrast, data-font, data-links, data-motion, data-cursor).
 * Styles read those attributes (src/styles/display-settings.css); scripts use src/scripts/display.ts.
 *
 * Base.astro loads this as a plain blocking script in <head>, so saved choices apply before the first paint.
 * It is served as written, not compiled, so keep it to browser-ready JavaScript with no imports.
 */
(() => {
  const KEY = "display-settings";
  /* The first value of each setting is the site default. */
  const OPTIONS = {
    text: ["default", "large", "larger"],
    contrast: ["default", "high"],
    font: ["default", "readable"],
    links: ["default", "underline"],
    motion: ["on", "off"],
    cursor: ["custom", "standard"],
  };
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const moreContrast = window.matchMedia("(prefers-contrast: more)");

  const fromDevice = (name) => {
    if (name === "motion" && reducedMotion.matches) {
      return "off";
    }
    if (name === "contrast" && moreContrast.matches) {
      return "high";
    }
    return undefined;
  };

  const parse = (json) => {
    try {
      const saved = JSON.parse(json) ?? {};
      return Object.fromEntries(Object.entries(saved).filter(([name, value]) => OPTIONS[name]?.includes(value)));
    } catch {
      return {};
    }
  };

  /* When storage is blocked, the tab's own name carries the choices from page to page for this visit. */
  const TAB_PREFIX = `${KEY}:`;
  const load = () => {
    if (window.name.startsWith(TAB_PREFIX)) {
      return parse(window.name.slice(TAB_PREFIX.length));
    }
    try {
      return parse(localStorage.getItem(KEY));
    } catch {
      return {};
    }
  };
  const save = () => {
    const empty = Object.keys(choices).length === 0;
    try {
      if (empty) {
        localStorage.removeItem(KEY);
      } else {
        localStorage.setItem(KEY, JSON.stringify(choices));
      }
      if (window.name.startsWith(TAB_PREFIX)) {
        window.name = "";
      }
    } catch {
      window.name = empty ? "" : TAB_PREFIX + JSON.stringify(choices);
    }
  };

  /* Only what the visitor explicitly chose. */
  let choices = load();

  const get = (name) => choices[name] ?? fromDevice(name) ?? OPTIONS[name][0];

  const apply = () => {
    for (const name of Object.keys(OPTIONS)) {
      root.dataset[name] = get(name);
    }
    window.dispatchEvent(new Event("displaychange"));
  };
  const reload = () => {
    choices = load();
    apply();
  };

  window.displaySettings = {
    get,
    set(name, value) {
      choices = { ...choices, [name]: value };
      save();
      apply();
    },
    reset() {
      choices = {};
      save();
      apply();
    },
  };

  apply();
  reducedMotion.addEventListener("change", apply);
  moreContrast.addEventListener("change", apply);
  /* Keep up with choices made in another tab, or on a later page before pressing Back. */
  window.addEventListener("storage", (event) => {
    if (event.key === KEY || event.key === null) {
      reload();
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      reload();
    }
  });
})();
