let currentLang = "ar";

function applyLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[currentLang][key];
  });

  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
}

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  applyLanguage();
}

document.addEventListener("DOMContentLoaded", applyLanguage);
