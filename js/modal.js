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

  function openArtworkModal(index) {
    const art = ARTWORKS[index];
    currentModalArtwork = art;

    modalImage.src  = art.imageUrl;
    modalImage.alt  = art.title;
    modalSeries.textContent = `${art.num} / 07 · ${art.series}`;
    modalTitle.textContent  = art.title;
    modalSpecs.textContent  = `${art.materials} • ${art.dimensions}`;
    modalDesc.textContent   = art.desc;

    artworkModal.classList.add('is-open');
  }

  function closeArtworkModal() {
    artworkModal.classList.remove('is-open');
  }

  closeModalBtn.addEventListener('click', closeArtworkModal);
  artworkModal.addEventListener('click', (e) => {
    if (e.target === artworkModal) closeArtworkModal();
  });

  modalInquireBtn.addEventListener('click', () => {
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