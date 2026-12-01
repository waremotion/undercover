"use strict";

(() => {
  const LANGUAGE_KEY = "sketchy_language_v1";
  const translations = {
    fr: window.SKETCHY_TRANSLATIONS_FR,
    en: window.SKETCHY_TRANSLATIONS_EN
  };
  const listeners = new Set();
  let currentLanguage = "fr";

  function isSupported(language) {
    return language === "fr" || language === "en";
  }

  function readStoredLanguage() {
    try {
      const language = localStorage.getItem(LANGUAGE_KEY);
      if (isSupported(language)) return language;
    } catch {}
    return navigator.language?.toLowerCase().startsWith("en") ? "en" : "fr";
  }

  function t(key, vars = {}) {
    const template = translations[currentLanguage][key] ?? translations.fr[key] ?? key;
    return template.replace(/\{(\w+)\}/g, (placeholder, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : placeholder
    );
  }

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(element => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
      element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-lang]").forEach(button => {
      const active = button.dataset.lang === currentLanguage;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function setLanguage(language, { persist = true, notify = true } = {}) {
    if (!isSupported(language)) return false;
    const changed = currentLanguage !== language;
    currentLanguage = language;
    if (persist) {
      try { localStorage.setItem(LANGUAGE_KEY, language); } catch {}
    }
    applyLanguage();
    if (changed && notify) listeners.forEach(listener => listener(language));
    return true;
  }

  function init() {
    currentLanguage = readStoredLanguage();
    applyLanguage();
  }

  window.SketchyI18n = {
    init,
    t,
    setLanguage,
    getLanguage: () => currentLanguage,
    onChange: listener => listeners.add(listener)
  };
})();
