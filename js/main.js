/**
 * Оркестратор: связывает разрозненные модули.
 * Здесь только wiring — никакой бизнес-логики.
 */
(function () {
  'use strict';

  const footerOrderBtn = document.getElementById('footerOrderBtn');
  const islandDrawer   = window.PANNOREZ.islandDrawer;
  const brandShell     = document.getElementById('brandShell');

  // Кнопка "Связаться с автором" в футере → к началу страницы + открыть drawer
  // footerOrderBtn.addEventListener('click', () => {
  //   window.scrollTo({ top: 0, behavior: 'smooth' });
  //   setTimeout(() => window.PANNOREZ.openIslandDrawer(), 450);
  // });

footerOrderBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const open = () => window.PANNOREZ.openIslandDrawer();

  if ('onscrollend' in window) {
    const fallback = setTimeout(open, 1400);
    window.addEventListener('scrollend', () => {
      clearTimeout(fallback);
      open();
    }, { once: true });
  } else {
    setTimeout(open, 1400);
  }
});

  // Esc закрывает и модалку, и drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.PANNOREZ.closeArtworkModal();
      window.PANNOREZ.closeIslandDrawer();
    }
  });

  // Клик вне drawer → закрыть
document.addEventListener('click', (e) => {
  if (e.target.closest('#islandDrawer')) return;
  if (e.target.closest('#brandShell'))    return;
  if (e.target.closest('[data-drawer-open]')) return;   // любой триггер
  window.PANNOREZ.closeIslandDrawer();
});
})();