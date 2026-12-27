/**
 * Горизонтальная лента панно: рендер, drag, wheel, инерция, счётчик.
 * Зависит от: data.js (ARTWORKS), modal.js (openArtworkModal).
 */
(function () {
  'use strict';

  const ARTWORKS       = window.PANNOREZ.ARTWORKS;
  const ribbonViewport = document.getElementById('ribbonViewport');
  const ribbonTrack    = document.getElementById('ribbonTrack');
  const ribbonCounter  = document.getElementById('ribbonCounter');
  const ribbonTotal    = document.getElementById('ribbonTotal');
  const ribbonPrevBtn  = document.getElementById('ribbonPrevBtn');
  const ribbonNextBtn  = document.getElementById('ribbonNextBtn');

  const panelElements = [];

  // ---------- Рендер карточек ----------
  ARTWORKS.forEach((art, idx) => {
    const item = document.createElement('article');
    item.className = 'panel-item';
    item.dataset.index = idx;

    item.innerHTML = `
      <div class="panel-frame">
        <img src="${art.imageUrl}" alt="${art.title}" loading="lazy" />
        <div class="panel-sheen"></div>
      </div>
      <div class="panel-plaque">
        <div class="flex items-center justify-between font-mono-tech text-[11px] text-[#c59b6d] mb-1">
          <span>${art.num} / ${ARTWORKS.length}</span>
          <span>${art.dimensions}</span>
        </div>
        <h3 class="font-syne text-lg font-bold text-[#f4f3f1] leading-snug">${art.title}</h3>
        <p class="font-editorial italic text-base text-zinc-400">${art.materials}</p>
      </div>
    `;

    ribbonTrack.appendChild(item);
    panelElements.push(item);

    item.addEventListener('mouseenter', () => {
      if (ribbonState.isDragging) return;
      ribbonState.isHovered = true;
      ribbonTrack.classList.add('has-focus');
      panelElements.forEach(el => el.classList.remove('is-focused'));
      item.classList.add('is-focused');
      ribbonCounter.textContent = art.num;
    });

    item.addEventListener('mouseleave', () => {
      ribbonState.isHovered = false;
      ribbonTrack.classList.remove('has-focus');
      item.classList.remove('is-focused');
    });

    item.addEventListener('click', () => {
      if (ribbonState.dragMoved > 8) return;
      window.PANNOREZ.openArtworkModal(idx);
    });
  });

  // ---------- Физика ленты ----------
const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ribbonState = {
    currentX: 0,
    targetX: 0,
    maxScroll: 0,
    isHovered: false,
    isDragging: false,
    dragStartX: 0,
    dragStartTargetX: 0,
    dragMoved: 0,
    autoDirection: -1,
    autoSpeed: prefersReducedMotion ? 0 : 0.45
  };

  function recalcBounds() {
    const trackWidth = ribbonTrack.scrollWidth;
    const viewWidth  = ribbonViewport.clientWidth;
    ribbonState.maxScroll = Math.max(0, trackWidth - viewWidth);
    ribbonState.targetX = Math.max(-ribbonState.maxScroll, Math.min(0, ribbonState.targetX));
  }

window.addEventListener('resize', recalcBounds);
recalcBounds();

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(recalcBounds);
}
  if (ribbonTotal) {
  ribbonTotal.textContent = String(ARTWORKS.length).padStart(2, '0');
}

  // ---------- Drag ----------
  ribbonViewport.addEventListener('pointerdown', (e) => {
    ribbonState.isDragging = true;
    ribbonState.dragStartX = e.clientX;
    ribbonState.dragStartTargetX = ribbonState.targetX;
    ribbonState.dragMoved = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!ribbonState.isDragging) return;
    const dx = e.clientX - ribbonState.dragStartX;
    ribbonState.dragMoved = Math.abs(dx);
    ribbonState.targetX = Math.max(
      -ribbonState.maxScroll,
      Math.min(0, ribbonState.dragStartTargetX + dx * 1.25)
    );
  });

  window.addEventListener('pointerup', () => {
    ribbonState.isDragging = false;
  });

  // ---------- Wheel ----------
  ribbonViewport.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const delta = e.deltaX || e.deltaY;
      ribbonState.targetX = Math.max(-ribbonState.maxScroll, Math.min(0, ribbonState.targetX - delta));
    }
  }, { passive: false });

  // ---------- Prev / Next ----------
  function stepRibbon(direction) {
    const first = panelElements[0];
    const second = panelElements[1];
    const stepSize = (first && second)
      ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
      : (first ? first.offsetWidth : 336);
    ribbonState.targetX = Math.max(
      -ribbonState.maxScroll,
      Math.min(0, ribbonState.targetX - direction * stepSize)
    );
  }

  ribbonPrevBtn.addEventListener('click', () => stepRibbon(-1));
  ribbonNextBtn.addEventListener('click', () => stepRibbon(1));

  // ---------- 60 FPS тикер ----------
  gsap.ticker.add(() => {
    if (ribbonState.maxScroll <= 0) recalcBounds();

    if (!ribbonState.isHovered && !ribbonState.isDragging && ribbonState.maxScroll > 0) {
      ribbonState.targetX += ribbonState.autoSpeed * ribbonState.autoDirection;
      if (ribbonState.targetX <= -ribbonState.maxScroll) {
        ribbonState.targetX = -ribbonState.maxScroll;
        ribbonState.autoDirection = 1;
      } else if (ribbonState.targetX >= 0) {
        ribbonState.targetX = 0;
        ribbonState.autoDirection = -1;
      }
    }

    ribbonState.currentX += (ribbonState.targetX - ribbonState.currentX) * 0.085;
    ribbonTrack.style.transform = `translate3d(${ribbonState.currentX.toFixed(2)}px, 0, 0)`;

    if (!ribbonState.isHovered && ribbonState.maxScroll > 0) {
      const progress = Math.abs(ribbonState.currentX) / ribbonState.maxScroll;
      const activeIdx = Math.min(ARTWORKS.length - 1, Math.round(progress * (ARTWORKS.length - 1)));
      ribbonCounter.textContent = ARTWORKS[activeIdx].num;
    }
  });
})();