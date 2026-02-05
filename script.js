const swatches = document.querySelectorAll(".swatch");
const body = document.body;
const storageKey = "medition-theme";

const applyTheme = (theme) => {
  if (!theme) return;
  body.dataset.theme = theme;
  swatches.forEach((btn) => {
    const isActive = btn.dataset.theme === theme;
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // ignore storage errors
  }
};

const storedTheme = (() => {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
})();

if (storedTheme) {
  applyTheme(storedTheme);
}

swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.dataset.theme);
  });
});

const revealGroups = [
  { selector: ".kit-grid .kit-card", step: 90 },
  { selector: ".image-grid img", step: 80 },
  { selector: ".phone-grid .phone", step: 90 },
  { selector: ".feature-grid .feature-card", step: 90 },
  { selector: ".hero-metrics .metric", step: 80 },
];

const revealSingles = [
  ".hero-text",
  ".hero-visual",
  ".section-header",
  ".diagram-card",
  ".cta-card",
  ".footer",
];

const revealSet = new Set();

const addReveal = (element, delay = 0) => {
  element.classList.add("reveal");
  if (delay) {
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  }
  revealSet.add(element);
};

revealGroups.forEach((group) => {
  const items = document.querySelectorAll(group.selector);
  items.forEach((item, index) => {
    addReveal(item, index * group.step);
  });
});

revealSingles.forEach((selector) => {
  document.querySelectorAll(selector).forEach((element) => {
    addReveal(element);
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  revealSet.forEach((element) => observer.observe(element));
} else {
  revealSet.forEach((element) => element.classList.add("is-visible"));
}
