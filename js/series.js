/**
 * Страница серии работ.
 * Читает slug из <body data-series-slug="...">,
 * находит серию в SERIES_DATA, рендерит hero + работы + CTA.
 *
 * Зависит от: data.js (generateTexture), series-data.js (SERIES_DATA).
 */
(function () {
  'use strict';

  const slug = document.body.dataset.seriesSlug;
  if (!slug) {
    console.warn('[series] data-series-slug не задан на <body>');
    return;
  }

  const series = window.PANNOREZ?.SERIES_DATA?.[slug];
  if (!series) {
    console.warn(`[series] серия "${slug}" не найдена в SERIES_DATA`);
    return;
  }

  // ---------- Ленивая генерация текстур для работ серии ----------
  series.works.forEach((w) => {
    if (!w.imageUrl && w.style && window.PANNOREZ.generateTexture) {
      w.imageUrl = window.PANNOREZ.generateTexture(w.style, 720, 960);
    }
  });

  // ---------- Утилиты ----------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }

  // ---------- Title ----------
  document.title = `${series.name} — серия — PANNOREZ`;

  // ---------- Hero ----------
  document.getElementById('seriesEyebrow').textContent = 'Серия';
  document.getElementById('seriesName').textContent = series.name;
  document.getElementById('seriesSubtitle').textContent = series.subtitle;
  document.getElementById('seriesConcept').textContent = series.concept;
  document.getElementById('seriesMaterials').textContent = series.materials;
  document.getElementById('seriesYear').textContent = series.year;
  document.getElementById('seriesCount').textContent =
    `${series.works.length} ${plural(series.works.length, 'работа', 'работы', 'работ')}`;

  // ---------- Works ----------
  const worksEl = document.getElementById('seriesWorks');
  worksEl.innerHTML = series.works.map((w) => `
    <article class="series-work">
      <div class="series-work__image">
        <img src="${escapeHtml(w.imageUrl)}" alt="${escapeHtml(w.title)}" loading="lazy" decoding="async" />
      </div>
      <div class="series-work__caption">
        <div class="series-work__meta">
          <span>${escapeHtml(w.num)}</span>
          <span>${escapeHtml(w.dimensions)}</span>
        </div>
        <h3 class="series-work__title">${escapeHtml(w.title)}</h3>
        <p class="series-work__materials">${escapeHtml(w.materials)}</p>
        <p class="series-work__desc">${escapeHtml(w.desc)}</p>
      </div>
    </article>
  `).join('');

  // ---------- CTA ----------
  const ctaEl = document.getElementById('seriesCta');
  if (ctaEl) {
    ctaEl.innerHTML = `
      <h2 class="series-cta__title">Хочу подобное</h2>
      <p class="series-cta__text">Обсудим материалы, масштаб и сроки. Напишите или позвоните.</p>
      <div class="series-cta__actions">
        <a href="mailto:studio@pannorez.art" class="series-cta__btn series-cta__btn--primary">studio@pannorez.art</a>
        <a href="https://t.me/" target="_blank" rel="noopener" class="series-cta__btn series-cta__btn--ghost">Telegram</a>
      </div>
    `;
  }
})();