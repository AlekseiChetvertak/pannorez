/**
 * Рассеянная вертикальная галерея: рендер, reveal, параллакс, CTA.
 * Зависит от: data.js (ARTWORKS + generateTexture), island.js.
 */
(function () {
  'use strict';

  const generateTexture = window.PANNOREZ.generateTexture;

  // ---------- 7 новых работ (текстуры генерируются лениво) ----------
  const SCATTERED_ARTWORKS = [
    { num: "08", title: "Пепел",        materials: "Обожжённый ясень, окисленное серебро", dimensions: "175 × 120 × 6 см",   imageUrl: "assets/works/008-md.webp" },
    { num: "09", title: "Гравитация",   materials: "Морёный дуб, латунь",                  dimensions: "140 × 140 × 7 см",   imageUrl: "assets/works/009-md.webp" },
    { num: "10", title: "Разлом",       materials: "Термоясень, воронёная сталь",          dimensions: "200 × 100 × 5.5 см", imageUrl: "assets/works/010-md.webp"},
    { num: "11", title: "Ночное поле",  materials: "Чёрный орех, сусальное золото",        dimensions: "160 × 120 × 6 см",   imageUrl: "assets/works/011-md.webp" },
    { num: "12", title: "Пульс",        materials: "Дуб, патинированная медь",             dimensions: "180 × 110 × 7 см",   imageUrl: "assets/works/012-md.webp"},
    { num: "13", title: "Слой",         materials: "Карагач, кованое железо",              dimensions: "150 × 150 × 8 см",   imageUrl: "assets/works/013-md.webp"},
    { num: "14", title: "Вложенность",  materials: "Старый дуб, бронза",                   dimensions: "190 × 130 × 6 см",   imageUrl: "assets/works/014-md.webp"}
  ];

  // ---------- Сценарий: чередование мотто и работ ----------
  // speed — коэффициент параллакса, rot — статичный поворот, pos — пресет позиции
  const SEQUENCE = [
    { type: 'motto', text: 'Форма — это молчание материала.' },
    { type: 'art', idx: 0, size: 'lg', pos: 'center', rot: -3, speed: 0.25 },

    { type: 'dual', items: [
      { idx: 1, size: 'md', pos: 'left',  rot: -7, speed: -0.15 },
      { idx: 2, size: 'sm', pos: 'right', rot:  6, speed:  0.35 }
    ]},

    { type: 'motto', text: 'Дерево помнит огонь. Металл — руку.' },
    { type: 'art',  idx: 3, size: 'md', pos: 'center', rot: 4, speed: -0.1 },

    { type: 'motto', text: 'Рельеф — это тень, которой дали форму.' },
    { type: 'art',  idx: 4, size: 'lg', pos: 'right', rot: -4, speed: 0.2 },

    { type: 'dual', items: [
      { idx: 5, size: 'sm', pos: 'tl', rot: -6, speed:  0.3 },
      { idx: 6, size: 'md', pos: 'br', rot:  5, speed: -0.2 }
    ]},

    { type: 'motto', text: 'Резьба начинается там, где заканчивается спешка.' }
  ];

  const section = document.getElementById('scatteredSection');
  const stage   = document.getElementById('scatteredStage');
  let rendered  = false;

  // ---------- Ленивая генерация текстур ----------
  function ensureTextures() {
    SCATTERED_ARTWORKS.forEach((a) => {
      if (!a.imageUrl) a.imageUrl = generateTexture(a.style, 720, 960);
    });
  }

  // ---------- Хелпер для одной карточки ----------
  function buildArtHTML(art, opts) {
    return `
      <div class="scatter-art scatter-art--pos-${opts.pos} scatter-art--size-${opts.size}"
           data-speed="${opts.speed}">
        <div class="scatter-art__card" style="--rot: ${opts.rot}deg;">
          <img src="${art.imageUrl}" alt="${art.title}" loading="lazy" />
        </div>
        <div class="scatter-art__plaque">
          <div class="scatter-art__plaque__top">
            <span>${art.num} / 14</span>
            <span>${art.dimensions}</span>
          </div>
          <h4>${art.title}</h4>
          <p>${art.materials}</p>
        </div>
      </div>
    `;
  }

  // ---------- Рендер ----------
  function render() {
    if (rendered) return;
    rendered = true;
    ensureTextures();

    stage.innerHTML = SEQUENCE.map((m) => {
      if (m.type === 'motto') {
        return `
          <div class="scatter-moment scatter-moment--motto">
            <blockquote class="scatter-motto">
              <p>«${m.text}»</p>
              <span class="scatter-motto__author">— PANNOREZ</span>
            </blockquote>
          </div>
        `;
      }
      if (m.type === 'art') {
        return `
          <div class="scatter-moment">
            ${buildArtHTML(SCATTERED_ARTWORKS[m.idx], m)}
          </div>
        `;
      }
      if (m.type === 'dual') {
        return `
          <div class="scatter-moment">
            ${m.items.map((it) => buildArtHTML(SCATTERED_ARTWORKS[it.idx], it)).join('')}
          </div>
        `;
      }
      return '';
    }).join('');

    attachAnimations();
  }

  // ---------- Reveal + параллакс ----------
  function attachAnimations() {
    // Reveal через IntersectionObserver (без конфликта с GSAP)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    stage.querySelectorAll('.scatter-art, .scatter-motto').forEach((el) => io.observe(el));

    // Параллакс через GSAP ScrollTrigger
    stage.querySelectorAll('.scatter-art').forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0;
      if (!speed) return;
      gsap.to(el, {
        y: () => speed * 280,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });
  }

  // ---------- Ленивый запуск при подходе к секции ----------
  if (section) {
    const trigger = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          render();
          trigger.disconnect();
        }
      });
    }, { rootMargin: '600px' });
    trigger.observe(section);
  }

  // ---------- CTA: «Все работы» — оверлей-каталог ----------
  const seeAllBtn        = document.getElementById('seeAllBtn');
  const requestCallBtn   = document.getElementById('requestCallBtn');
  const allWorksOverlay  = document.getElementById('allWorksOverlay');
  const allWorksGrid     = document.getElementById('allWorksGrid');
  const closeAllWorksBtn = document.getElementById('closeAllWorksBtn');

  function openAllWorks() {
    if (allWorksGrid.children.length === 0) {
      ensureTextures();
      const all = [...window.PANNOREZ.ARTWORKS, ...SCATTERED_ARTWORKS];
      allWorksGrid.innerHTML = all.map((a) => `
        <figure class="all-works-overlay__item">
          <img src="${a.imageUrl}" alt="${a.title}" loading="lazy" />
          <figcaption class="all-works-overlay__item-caption">
            <span>${a.num}</span>
            <h4>${a.title}</h4>
          </figcaption>
        </figure>
      `).join('');
    }
    allWorksOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllWorks() {
    allWorksOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  seeAllBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    openAllWorks();
  });

  closeAllWorksBtn?.addEventListener('click', closeAllWorks);
  allWorksOverlay?.addEventListener('click', (e) => {
    if (e.target === allWorksOverlay) closeAllWorks();
  });

  // ---------- CTA: «Заявка на звонок» — открывает drawer ----------
  requestCallBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    window.PANNOREZ.openIslandDrawer(
      'Заявка на звонок с автором мастерской — обсудим ваше пространство, породу дерева и масштаб панно.'
    );
  });

  // ESC закрывает оверлей
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && allWorksOverlay?.classList.contains('is-open')) {
      closeAllWorks();
    }
  });
  window.PANNOREZ = window.PANNOREZ || {};
  window.PANNOREZ.SCATTERED_ARTWORKS = SCATTERED_ARTWORKS;
})();