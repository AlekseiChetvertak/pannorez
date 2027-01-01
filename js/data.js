/**
 * Данные работ + генератор кэшированных текстур.
 * Экспортирует: window.PANNOREZ.ARTWORKS
 */
(function () {
  'use strict';

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const ARTWORKS = [
    {
      id: 0,
      num: "01",
      series: "Серия «Монолит»",
      title: "Солнечное затмение",
      materials: "Обожжённый дуб, латунь",
      dimensions: "190 × 130 × 7 см",
      desc: "Радиальная ручная резьба по глубоко обожжённому массиву дуба с инкрустацией диска из тёплой брашированной латуни.",
      imageUrl: "assets/works/001-md.webp"
    },
    {
      id: 1,
      num: "02",
      series: "Серия «Разлом»",
      title: "Тектонический шов",
      materials: "Морёный ясень, воронёная сталь",
      dimensions: "220 × 110 × 6 см",
      desc: "Вертикальные каньоны, выбранные стамеской вручную, рассечены диагональной вставкой из холодной стали.",
      imageUrl: "assets/works/002-md.webp"
    },
    {
      id: 2,
      num: "03",
      series: "Серия «Кора»",
      title: "Горизонт событий",
      materials: "Карагач, патинированная медь",
      dimensions: "160 × 160 × 8 см",
      desc: "Слоистый рельеф, передающий фактуру застывшей лавы и древесной коры, с медным ядром в центре композиции.",
      imageUrl: "assets/works/003-md.webp"
    },
    {
      id: 3,
      num: "04",
      series: "Серия «Геометрия»",
      title: "Тотем IV",
      materials: "Термоясень, чернёная бронза",
      dimensions: "200 × 95 × 5.5 см",
      desc: "Ритмичные ступенчатые грани, создающие жёсткую графику светотени при боковом архитектурном освещении.",
      imageUrl: "assets/works/004-md.webp"
    },
    {
      id: 4,
      num: "05",
      series: "Серия «Стихия»",
      title: "Чёрный прилив",
      materials: "Дуб Якисуги, титан",
      dimensions: "185 × 125 × 6.5 см",
      desc: "Волнообразная выборка массива с металлическим гребнем, переливающимся холодным серебром.",
      imageUrl: "assets/works/005-md.webp"
    },
    {
      id: 5,
      num: "06",
      series: "Серия «Монолит»",
      title: "Осколок метеорита",
      materials: "Орех, кованое железо",
      dimensions: "150 × 150 × 9 см",
      desc: "Контраст бархатного тёмного ореха и грубой фактуры кованого железа с глубокими кратерами.",
      imageUrl: "assets/works/006-md.webp"
    },
    {
      id: 6,
      num: "07",
      series: "Серия «Сакральное»",
      title: "Золотое сечение",
      materials: "Старый дуб, сусальная латунь",
      dimensions: "210 × 140 × 6 см",
      desc: "Архитектурное панно с глубокими концентрическими бороздами и золотистыми прожилками металла.",
      imageUrl: "assets/works/007-md.webp"
    }
  ];

  /**
   * Генерирует текстуру один раз при загрузке и возвращает data-URL.
   */
  function generateCachedTexture(style, width = 720, height = 960) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const baseGrad = ctx.createLinearGradient(0, 0, width, height);
    baseGrad.addColorStop(0, '#181310');
    baseGrad.addColorStop(0.5, '#0c0a09');
    baseGrad.addColorStop(1, '#1c1511');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    // Волокна дерева
    for (let i = 0; i < 150; i++) {
      const y = (height / 150) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= width; x += 30) {
        const wave = Math.sin(x * 0.012 + i * 0.25) * 6 + Math.cos(i * 0.4) * 3;
        ctx.lineTo(x, y + wave);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(0,0,0,0.65)' : 'rgba(65, 47, 33, 0.24)';
      ctx.lineWidth = (i % 4 === 0) ? 3 : 1.2;
      ctx.stroke();
    }

    ctx.save();
    if (style === 'radial-brass') {
      const cx = width * 0.52, cy = height * 0.46;
      for (let r = 270; r > 45; r -= 16) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = r % 32 === 0 ? 'rgba(0,0,0,0.82)' : 'rgba(98, 70, 45, 0.35)';
        ctx.lineWidth = 5.5;
        ctx.stroke();
      }
      const metalGrad = ctx.createLinearGradient(cx - 100, cy - 100, cx + 100, cy + 100);
      metalGrad.addColorStop(0, '#e6c292');
      metalGrad.addColorStop(0.45, '#9d7444');
      metalGrad.addColorStop(1, '#4a331b');
      ctx.beginPath();
      ctx.arc(cx, cy, 102, 0, Math.PI * 2);
      ctx.fillStyle = metalGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.9)';
      ctx.shadowBlur = 28;
      ctx.fill();
    } else if (style === 'vertical-steel') {
      for (let x = 20; x < width; x += 20) {
        ctx.fillStyle = x % 40 === 0 ? 'rgba(0,0,0,0.78)' : 'rgba(72, 54, 40, 0.25)';
        ctx.fillRect(x, 0, 8, height);
      }
      ctx.translate(width * 0.5, height * 0.5);
      ctx.rotate(-0.32);
      const steelGrad = ctx.createLinearGradient(-45, -height, 45, height);
      steelGrad.addColorStop(0, '#5a6068');
      steelGrad.addColorStop(0.5, '#c2cad2');
      steelGrad.addColorStop(1, '#292d33');
      ctx.fillStyle = steelGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.95)';
      ctx.shadowBlur = 32;
      ctx.fillRect(-38, -height, 76, height * 2);
    } else if (style === 'strata-copper') {
      for (let y = 35; y < height; y += 26) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(width * 0.3, y - 40, width * 0.7, y + 40, width, y);
        ctx.strokeStyle = 'rgba(0,0,0,0.85)';
        ctx.lineWidth = 9;
        ctx.stroke();
      }
      const copper = ctx.createLinearGradient(width * 0.25, height * 0.3, width * 0.75, height * 0.7);
      copper.addColorStop(0, '#db8b65');
      copper.addColorStop(0.5, '#8c4427');
      copper.addColorStop(1, '#3b190d');
      ctx.fillStyle = copper;
      ctx.fillRect(width * 0.28, height * 0.34, width * 0.44, height * 0.32);
    } else if (style === 'totem-bronze') {
      for (let k = 0; k < 6; k++) {
        const pad = 52 + k * 42;
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(0,0,0,0.85)' : 'rgba(125, 92, 58, 0.34)';
        ctx.lineWidth = 11;
        ctx.strokeRect(pad, pad * 1.2, width - pad * 2, height - pad * 2.4);
      }
      ctx.fillStyle = '#b88c5a';
      ctx.fillRect(width * 0.46, height * 0.18, width * 0.08, height * 0.64);
    } else if (style === 'waves-titanium') {
      for (let y = 0; y < height; y += 18) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
          const yy = y + Math.sin(x * 0.014 + y * 0.02) * 20;
          if (x === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.78)';
        ctx.lineWidth = 6;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(width * 0.62, height * 0.5, 175, 0.6, Math.PI * 1.65);
      ctx.strokeStyle = '#d3dae2';
      ctx.lineWidth = 20;
      ctx.stroke();
    } else if (style === 'crater-iron') {
      const iron = ctx.createRadialGradient(width * 0.5, height * 0.5, 25, width * 0.5, height * 0.5, 240);
      iron.addColorStop(0, '#72767c');
      iron.addColorStop(0.6, '#2b2d30');
      iron.addColorStop(1, '#111214');
      ctx.fillStyle = iron;
      ctx.fillRect(width * 0.22, height * 0.26, width * 0.56, height * 0.48);
      ctx.strokeStyle = '#c59b6d';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(width * 0.22, height * 0.26, width * 0.56, height * 0.48);
        } else if (style === 'moon-phases') {
      for (let i = 0; i < 3; i++) {
        const cx = width * (0.3 + i * 0.2);
        const cy = height * (0.4 + i * 0.1);
        ctx.beginPath();
        ctx.arc(cx, cy, 100 + i * 40, 0, Math.PI * 2);
        ctx.fillStyle = i === 1 ? '#c59b6d' : 'rgba(40, 30, 20, 0.6)';
        ctx.fill();
      }
    } else if (style === 'orbital') {
      const cx = width * 0.5, cy = height * 0.5;
      for (let i = 0; i < 4; i++) {
        const dx = Math.cos(i * 1.7) * 40;
        const dy = Math.sin(i * 1.7) * 40;
        ctx.beginPath();
        ctx.ellipse(cx + dx, cy + dy, 130 - i * 20, 180 - i * 30, i * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = i === 0 ? '#c59b6d' : 'rgba(0, 0, 0, 0.75)';
        ctx.lineWidth = i === 0 ? 4 : 10;
        ctx.stroke();
      }
    } else if (style === 'fault-lines') {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(width * (0.1 + i * 0.3), 0);
        for (let y = 0; y <= height; y += 40) {
          const x = width * (0.1 + i * 0.3) + Math.sin(y * 0.02 + i) * 40 + (y * 0.1);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === 1 ? '#c85a32' : 'rgba(0, 0, 0, 0.85)';
        ctx.lineWidth = i === 1 ? 6 : 14;
        ctx.stroke();
      }
    } else if (style === 'starfield') {
      for (let i = 0; i < 180; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random() * 2 + 0.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = Math.random() > 0.8 ? '#e6c292' : 'rgba(255, 240, 220, 0.35)';
        ctx.fill();
      }
    } else if (style === 'wavelength') {
      for (let i = 0; i < 20; i++) {
        const y0 = (height / 20) * i;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 8) {
          const y = y0 + Math.sin(x * 0.02 + i * 0.5) * 18;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 5 === 0 ? '#c59b6d' : 'rgba(0, 0, 0, 0.6)';
        ctx.lineWidth = i % 5 === 0 ? 3 : 8;
        ctx.stroke();
      }
    } else if (style === 'slab') {
      for (let i = 0; i < 6; i++) {
        const y = (height / 6) * i;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(30, 22, 16, 0.9)' : 'rgba(60, 45, 30, 0.55)';
        ctx.fillRect(0, y, width, height / 6);
        ctx.strokeStyle = i === 2 ? '#c59b6d' : 'rgba(0, 0, 0, 0.9)';
        ctx.lineWidth = i === 2 ? 6 : 3;
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }
    } else if (style === 'nested') {
      for (let i = 0; i < 8; i++) {
        const p = 30 + i * 32;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(0, 0, 0, 0.8)' : 'rgba(197, 155, 109, 0.4)';
        ctx.lineWidth = i === 4 ? 5 : 2;
        ctx.strokeRect(p, p, width - p * 2, height - p * 2);
      }
    } else {
      for (let i = 0; i < 9; i++) {
        ctx.beginPath();
        ctx.moveTo(width * (0.15 + i * 0.08), 0);
        ctx.lineTo(width * (0.25 + i * 0.07), height);
        ctx.strokeStyle = i === 4 ? '#ddb580' : 'rgba(0,0,0,0.82)';
        ctx.lineWidth = i === 4 ? 7 : 14;
        ctx.stroke();
      }
    }
    ctx.restore();

    const lightOverlay = ctx.createLinearGradient(0, 0, width, height);
    lightOverlay.addColorStop(0, 'rgba(255, 232, 204, 0.14)');
    lightOverlay.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
    lightOverlay.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
    ctx.fillStyle = lightOverlay;
    ctx.fillRect(0, 0, width, height);

    return canvas.toDataURL('image/jpeg', 0.9);
  }

   // Предгенерируем и кэшируем все текстуры при старте (только если imageUrl не задан)
  ARTWORKS.forEach((art) => {
    if (!art.imageUrl && art.style) {
      art.imageUrl = generateCachedTexture(art.style, 720, 960);
    }
  });

  window.PANNOREZ = window.PANNOREZ || {};
  window.PANNOREZ.ARTWORKS = ARTWORKS;
  window.PANNOREZ.generateTexture = generateCachedTexture
})();