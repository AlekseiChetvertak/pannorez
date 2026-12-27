/**
 * Интро-сцена + scroll-морфинг PANNOREZ в Dynamic Island.
 * Зависит от: data.js (ARTWORKS), gsap + ScrollTrigger.
 */
(function () {
  'use strict';

  //gsap.registerPlugin(ScrollTrigger);

  const ARTWORKS = window.PANNOREZ.ARTWORKS;

  const heroFeatured  = document.getElementById('heroFeatured');
  const heroVignette  = document.getElementById('heroVignette');
  const heroCaption   = document.getElementById('heroCaption');
  const brandShell    = document.getElementById('brandShell');
  const brandTitle    = document.getElementById('brandTitle');
  const brandChars    = document.querySelectorAll('.brand-char');
  const islandActions = document.getElementById('islandActions');
  const satellites    = document.querySelectorAll('.intro-satellite');

  // ---------- Hero featured image ----------
  const featuredImg = document.createElement('img');
  featuredImg.src = ARTWORKS[0].imageUrl;
  featuredImg.alt = ARTWORKS[0].title;
  heroFeatured.prepend(featuredImg);

  // ---------- Satellites ----------
  satellites.forEach((sat, idx) => {
    const img = document.createElement('img');
    const art = ARTWORKS[(idx + 1) % ARTWORKS.length];
    img.src = art.imageUrl;
    img.alt = art.title;
    sat.appendChild(img);
  });

  // ---------- Начальные состояния ----------
  gsap.set(brandShell, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
  gsap.set(heroFeatured, { scale: 0.74, opacity: 0, y: 40 });
  gsap.set(satellites[0], { x: -240, y: -110, rotation: -10, opacity: 0 });
  gsap.set(satellites[1], { x:  240, y:  -95, rotation:   9, opacity: 0 });
  gsap.set(satellites[2], { x: -210, y:  130, rotation:   7, opacity: 0 });
  gsap.set(satellites[3], { x:  225, y:  120, rotation:  -8, opacity: 0 });

    // ---------- Интро-таймлайн ----------
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Без анимации — сразу в конечное состояние
    gsap.set(brandChars, { opacity: 1, y: 0 });
    gsap.set(heroFeatured, {
      opacity: 1, scale: 1, width: "100vw", height: "100vh",
      borderRadius: "0px", y: 0
    });
    gsap.set(heroVignette, { opacity: 1 });
    gsap.set(heroCaption, { opacity: 1, y: -6 });
  } else {
    const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    introTl.to(brandChars, {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.045
      }, 0.15)
      .to(satellites, {
        x: 0, y: 0, opacity: 0.9, duration: 1.2, stagger: 0.07
      }, 0.32)
      .to(heroFeatured, {
        opacity: 1, scale: 0.88, y: 0, duration: 1.1
      }, 0.38)
      .to(satellites, {
        opacity: 0, scale: 1.22, duration: 0.85, ease: "power2.inOut"
      }, 1.7)
      .to(heroFeatured, {
        width: "100vw", height: "100vh", borderRadius: "0px", scale: 1,
        duration: 1.2, ease: "expo.inOut"
      }, 1.75)
      .to(heroVignette, {
        opacity: 1, duration: 1.0
      }, 1.95)
      .to(heroCaption, {
        opacity: 1, y: -6, duration: 0.75
      }, 2.35);
  }


  // ---------- Scroll-морфинг в Dynamic Island ----------
  const isMobile = () => window.innerWidth < 640;

  ScrollTrigger.create({
    trigger: "#heroSection",
    start: "top top",
    end: "bottom top",
    scrub: 0.5,
    onUpdate: (self) => {
      brandShell.classList.toggle('is-island', self.progress > 0.35);
    }
  });

  const islandScrollTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#heroSection",
      start: "top top",
      end: "bottom top",
      scrub: 0.5
    }
  });

  islandScrollTl
    .to(heroCaption, { opacity: 0, y: -16, duration: 0.2 }, 0)
        .to(brandShell, {
      // На мобильном — чуть выше и компактнее по горизонтали,
      // чтобы хватило места под PANNOREZ + кнопку
      top: isMobile() ? "12px" : "18px",
      yPercent: 0,   // -50% → 0: элемент «прилипает» верхним краем к top
      // y убран: он перебивал yPercent и ломал центрирование
      padding: isMobile()
        ? "6px 8px 6px 14px"
        : "8px 10px 8px 20px",
      duration: 1,
      ease: "power2.inOut"
    }, 0.05)
    .to(brandTitle, {
      fontSize: isMobile() ? "0.95rem" : "1.1rem",
      letterSpacing: "0.08em",
      duration: 1, ease: "power2.inOut"
    }, 0.05)
        .to(islandActions, {
      maxWidth: isMobile() ? "110px" : "150px",
      opacity: 1,
      marginLeft: isMobile() ? "10px" : "14px",
      duration: 0.55,
      ease: "power2.out"
    }, 0.45);
})();