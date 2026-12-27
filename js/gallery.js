/**
 * Страница галереи всех работ (/works.html).
 * Читает ARTWORKS (data.js) + SCATTERED_ARTWORKS (scattered.js),
 * нормализует в единый список, рендерит сетку с фильтром по сериям и лайтбоксом.
 *
 * Зависит от: data.js (ARTWORKS + generateTexture), scattered.js (SCATTERED_ARTWORKS).
 * Не зависит от modal.js / island.js — у галереи свой лайтбокс.
 */
(function () {
  'use strict';

  // ---------- Нормализация данных ----------
  function normalizeWorks() {
    const works = [];

    // ARTWORKS из data.js
    if (window.PANNOREZ.ARTWORKS) {
      window.PANNOREZ.ARTWORKS.forEach((w, i) => {
        works.push({
          id: w.id ?? `a-${i}`,
          num: w.num,
          title: w.title,
          series: w.series || 'Без серии',
          materials: w.materials,
          dimensions: w.dimensions,
          desc: w.desc || '',
          imageUrl: w.imageUrl,
          style: w.style
        });
      });
    }

    // SCATTERED_ARTWORKS из scattered.js
    if (window.PANNOREZ.SCATTERED_ARTWORKS) {
      window.PANNOREZ.SCATTERED_ARTWORKS.forEach((w, i) => {
        works.push({
          id: w.id ?? `s-${i}`,
          num: w.num,
          title: w.title,
          series: w.series || 'Серия «Отражения»',
          materials: w.materials,
          dimensions: w.dimensions,
          desc: w.desc || '',
          imageUrl: w.imageUrl,
          style: w.style
        });
      });
    }

    // Серии (series-data.js), если файл подключён
    if (window.PANNOREZ.SERIES_DATA) {
      Object.values(window.PANNOREZ.SERIES_DATA).forEach((series) => {
        (series.works || []).forEach((w, i) => {
          works.push({
            id: w.id ?? `series-${series.slug}-${i}`,
            num: w.num,
            title: w.title,
            series: `Серия «${series.name}»`,
            materials: w.materials,
            dimensions: w.dimensions,
            desc: w.desc || '',
            imageUrl: w.imageUrl,
            style: w.style,
            seriesSlug: series.slug
          });
        });
      });
    }

    // Ленивая генерация текстур для работ, у которых ещё нет imageUrl
    // (временная мера — потом заменяется на реальные фото)
    works.forEach((w) => {
      if (!w.imageUrl && w.style && window.PANNOREZ.generateTexture) {
        w.imageUrl = window.PANNOREZ.generateTexture(w.style, 720, 960);
      }
    });

    return works;
  }

  const WORKS = normalizeWorks();
  let activeSeries = 'all';
  let visibleWorks = [];

  // ---------- DOM ----------
  const gridEl      = document.getElementById('galleryGrid');
  const filtersEl   = document.getElementById('galleryFilters');
  const countEl     = document.getElementById('galleryCount');
  const lightbox    = document.getElementById('galleryLightbox');
  const lightboxClose = document.getElementById('galleryLightboxClose');
  const lbImage     = document.getElementById('galleryLbImage');
  const lbSeries    = document.getElementById('galleryLbSeries');
  const lbTitle     = document.getElementById('galleryLbTitle');
  const lbSpecs     = document.getElementById('galleryLbSpecs');
  const lbDesc      = document.getElementById('galleryLbDesc');

  if (!gridEl) {
    console.warn('[gallery] #galleryGrid не найден');
    return;
  }

  // ---------- Фильтры ----------
  function getSeriesList() {
    const set = new Set();
    WORKS.forEach((w) => set.add(w.series));
    return Array.from(set);
  }

  function shortSeriesName(s) {
    return s
      .replace(/^Серия\s*/i, '')
      .replace(/[«»"]/g, '')
      .trim();
  }

  function renderFilters() {
    const seriesList = getSeriesList();

    const buttons = [
      `<button type="button" class="gallery-filter${activeSeries === 'all' ? ' is-active' : ''}" data-series="all">Все</button>`,
      ...seriesList.map((s) => {
        const active = activeSeries === s ? ' is-active' : '';
        return `<button type="button" class="gallery-filter${active}" data-series="${escapeAttr(s)}">${escapeHtml(shortSeriesName(s))}</button>`;
      })
    ];

    filtersEl.innerHTML = buttons.join('');

    filtersEl.querySelectorAll('.gallery-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSeries = btn.dataset.series;
        renderFilters();
        renderGrid();
      });
    });
  }

  // ---------- Сетка ----------
  function renderGrid() {
    visibleWorks = activeSeries === 'all'
      ? WORKS
      : WORKS.filter((w) => w.series === activeSeries);

    if (countEl) {
      countEl.innerHTML = `<span>${visibleWorks.length}</span> / ${WORKS.length} работ`;
    }

    if (visibleWorks.length === 0) {
      gridEl.innerHTML = `<div class="gallery-empty">В этой серии пока нет работ</div>`;
      return;
    }

    gridEl.innerHTML = visibleWorks.map((w, idx) => `
      <article class="gallery-card" data-index="${idx}" tabindex="0" role="button" aria-label="${escapeAttr(w.title)}">
        <div class="gallery-card__image">
          <img src="${escapeAttr(w.imageUrl)}" alt="${escapeAttr(w.title)}" loading="lazy" decoding="async" />
        </div>
        <div class="gallery-card__caption">
          <div class="gallery-card__meta">
            <span>${escapeHtml(w.num)}</span>
            <span>${escapeHtml(w.dimensions)}</span>
          </div>
          <div class="gallery-card__title">${escapeHtml(w.title)}</div>
        </div>
      </article>
    `).join('');

    const cards = gridEl.querySelectorAll('.gallery-card');

    // Reveal через IntersectionObserver
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    cards.forEach((card) => io.observe(card));

    // Клик + Enter/Space
    cards.forEach((card) => {
      const idx = parseInt(card.dataset.index, 10);
      const open = () => openLightbox(visibleWorks[idx]);

      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---------- Лайтбокс ----------
  let previouslyFocused = null;

  function openLightbox(work) {
    lbImage.src = work.imageUrl;
    lbImage.alt = work.title;
    lbSeries.textContent = `${work.num} · ${work.series}`;
    lbTitle.textContent = work.title;
    lbSpecs.textContent = `${work.materials} · ${work.dimensions}`;

    if (work.desc) {
      lbDesc.textContent = work.desc;
      lbDesc.style.display = '';
    } else {
      lbDesc.style.display = 'none';
    }

    previouslyFocused = document.activeElement;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    if (previouslyFocused && previouslyFocused.focus) {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }

    // Focus trap
    if (e.key === 'Tab') {
      const focusable = lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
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
    }
  });

  // ---------- Утилиты экранирования ----------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // ---------- Init ----------
  renderFilters();
  renderGrid();
})();