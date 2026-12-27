/**
 * Lightbox: открытие/закрытие карточки работы.
 * Зависит от: data.js (ARTWORKS), island.js (openIslandDrawer).
 * Экспортирует: window.PANNOREZ.openArtworkModal / closeArtworkModal
 */
(function () {
  'use strict';

  const ARTWORKS = window.PANNOREZ.ARTWORKS;

  const artworkModal   = document.getElementById('artworkModal');
  const modalImage     = document.getElementById('modalImage');
  const modalSeries    = document.getElementById('modalSeries');
  const modalTitle     = document.getElementById('modalTitle');
  const modalSpecs     = document.getElementById('modalSpecs');
  const modalDesc      = document.getElementById('modalDesc');
  const closeModalBtn  = document.getElementById('closeModalBtn');
  const modalInquireBtn = document.getElementById('modalInquireBtn');

  let currentModalArtwork = null;

  let previouslyFocused = null;

function openArtworkModal(index) {
    const art = ARTWORKS[index];
    currentModalArtwork = art;

    modalImage.src  = art.imageUrl;
    modalImage.alt  = art.title;
    modalSeries.textContent = `${art.num} / ${String(ARTWORKS.length).padStart(2, '0')} · ${art.series}`;
    modalTitle.textContent  = art.title;
    modalSpecs.textContent  = `${art.materials} • ${art.dimensions}`;
    modalDesc.textContent   = art.desc;

    previouslyFocused = document.activeElement;
    artworkModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Фокус на кнопку закрытия — чтобы Tab не ушёл в фоновую страницу
    closeModalBtn.focus();
  }

  function closeArtworkModal() {
    artworkModal.classList.remove('is-open');
    document.body.style.overflow = '';

    // Вернуть фокус туда, где он был до открытия
    if (previouslyFocused && previouslyFocused.focus) {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  closeModalBtn.addEventListener('click', closeArtworkModal);
  // Focus trap: Tab не выходит за пределы модалки
artworkModal.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  if (!artworkModal.classList.contains('is-open')) return;

  const focusable = artworkModal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

  artworkModal.addEventListener('click', (e) => {
    if (e.target === artworkModal) closeArtworkModal();
  });

  modalInquireBtn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    const art = currentModalArtwork;
    closeArtworkModal();
    const note = art
      ? `Запрос по работе «${art.title}» (${art.materials} · ${art.dimensions}).`
      : null;
    window.PANNOREZ.openIslandDrawer(note);
  });

  window.PANNOREZ.openArtworkModal  = openArtworkModal;
  window.PANNOREZ.closeArtworkModal = closeArtworkModal;
})();