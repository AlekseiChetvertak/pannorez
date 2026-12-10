/**
 * Dynamic Island: drawer открытия/закрытия + копирование email.
 * Экспортирует: window.PANNOREZ.openIslandDrawer / closeIslandDrawer
 */
(function () {
  'use strict';

  const DEFAULT_NOTE = "Монументальные резные панно из массива дерева и металла под архитектуру вашего пространства.";

  const islandToggleBtn   = document.getElementById('islandToggleBtn');
  const islandDrawer      = document.getElementById('islandDrawer');
  const closeDrawerBtn    = document.getElementById('closeDrawerBtn');
  const drawerContextNote = document.getElementById('drawerContextNote');
  const copyEmailBtn      = document.getElementById('copyEmailBtn');
  const copyEmailLabel    = document.getElementById('copyEmailLabel');

  function openIslandDrawer(customNote) {
    drawerContextNote.textContent = customNote || DEFAULT_NOTE;
    islandDrawer.classList.add('is-open');
  }

  function closeIslandDrawer() {
    islandDrawer.classList.remove('is-open');
  }

  islandToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (islandDrawer.classList.contains('is-open')) {
      closeIslandDrawer();
    } else {
      openIslandDrawer();
    }
  });

  closeDrawerBtn.addEventListener('click', closeIslandDrawer);

  copyEmailBtn.addEventListener('click', () => {
    const tempInput = document.createElement('input');
    tempInput.value = 'studio@pannorez.art';
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    copyEmailLabel.textContent = 'Скопировано ✓';
    setTimeout(() => {
      copyEmailLabel.textContent = 'studio@pannorez.art';
    }, 2000);
  });

  window.PANNOREZ = window.PANNOREZ || {};
  window.PANNOREZ.openIslandDrawer  = openIslandDrawer;
  window.PANNOREZ.closeIslandDrawer = closeIslandDrawer;
  window.PANNOREZ.islandDrawer      = islandDrawer;
})();