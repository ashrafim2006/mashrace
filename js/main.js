// مدیریت منوی موبایل و تغییر تم (نئون / روز / شب) در تمام صفحات
(function () {
  const THEMES = [
    { id: "neon", label: "تم نئون" },
    { id: "day", label: "تم روز" },
    { id: "classic", label: "تم کلاسیک" },
    { id: "night", label: "تم شب" },
    { id: "black", label: "تم مشکی" }
  ];

  const savedTheme = localStorage.getItem("mashrace-theme") || "neon";
  document.documentElement.setAttribute("data-theme", savedTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navInner = document.querySelector(".nav-inner");

    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (navInner) {
      const themeBtn = document.createElement("button");
      themeBtn.type = "button";
      themeBtn.className = "theme-btn";
      themeBtn.setAttribute("aria-label", "تغییر تم سایت");

      function updateThemeLabel(themeId) {
        const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
        themeBtn.textContent = found.label;
      }

      updateThemeLabel(savedTheme);

      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "neon";
        const idx = THEMES.findIndex((t) => t.id === current);
        const next = THEMES[(idx + 1) % THEMES.length];
        document.documentElement.setAttribute("data-theme", next.id);
        localStorage.setItem("mashrace-theme", next.id);
        updateThemeLabel(next.id);
      });

      navInner.appendChild(themeBtn);
    }
  });
})();
