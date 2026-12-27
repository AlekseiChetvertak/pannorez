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

copyEmailBtn.addEventListener('click', async () => {
    const email = 'studio@pannorez.art';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback для старых браузеров / не-HTTPS
        const tempInput = document.createElement('input');
        tempInput.value = email;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      copyEmailLabel.textContent = 'Скопировано ✓';
      setTimeout(() => {
        copyEmailLabel.textContent = email;
      }, 2000);
    } catch (err) {
      // Если совсем не удалось — хотя бы показываем email крупнее
      copyEmailLabel.textContent = email;
    }
  });

  window.PANNOREZ = window.PANNOREZ || {};
  window.PANNOREZ.openIslandDrawer  = openIslandDrawer;
  window.PANNOREZ.closeIslandDrawer = closeIslandDrawer;
  window.PANNOREZ.islandDrawer      = islandDrawer;
})();