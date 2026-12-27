/**
 * Переключатель темы (dark / light).
 * Тема хранится в localStorage; если нет — берётся из системы.
 * Анти-FOUC скрипт в <head> ставит data-theme до рендера.
 */
(function () {
  'use strict';

  const root = document.documentElement;
  const btn  = document.getElementById('themeToggle');

  function apply(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
    if (btn) {
      btn.setAttribute('aria-label',
        theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему');
    }
  }

  if (btn) {
    btn.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      apply(next);
    });
  }
})();