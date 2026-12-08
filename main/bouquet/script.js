(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const WRAPS = {
    kraft: {
      back: '#b99972',
      frontLeft: '#d9bf9c',
      frontRight: '#ccb08a',
      stroke: '#8b6f4e',
      ribbon: '#a44332',
      ribbonDark: '#7a2e21',
    },
    sage: {
      back: '#8ea58a',
      frontLeft: '#c2d3be',
      frontRight: '#b1c4ad',
      stroke: '#647a61',
      ribbon: '#c98e3a',
      ribbonDark: '#9e6c24',
    },
    blush: {
      back: '#cb9fa6',
      frontLeft: '#f0d6da',
      frontRight: '#e3c3c8',
      stroke: '#9e747b',
      ribbon: '#8a3c4b',
      ribbonDark: '#642934',
    },
    ink: {
      back: '#282d27',
      frontLeft: '#424940',
      frontRight: '#363c35',
      stroke: '#1d211c',
      ribbon: '#d4a041',
      ribbonDark: '#a57929',
    },
  };

  const MEANINGS = {
    sunflower: 'warmth & devotion',
    peony: 'soft romance',
    tulip: 'bright cheer',
    lavender: 'quiet calm',
    daisy: 'sweet sincerity',
  };

  const dom = {
    svg: document.getElementById('bouquet-svg'),
    wrapBack: document.getElementById('wrap-back'),
    stemsLayer: document.getElementById('stems-layer'),
    foliageLayer: document.getElementById('foliage-layer'),
    flowersLayer: document.getElementById('flowers-layer'),
    wrapFront: document.getElementById('wrap-front'),
    ribbonLayer: document.getElementById('ribbon-layer'),
    note: document.getElementById('bouquet-note'),
    chips: document.querySelectorAll('.chip'),
    swatches: document.querySelectorAll('.swatch'),
    arrangeBtn: document.getElementById('arrange-btn'),
  };

  let activeFlowers = new Set(['sunflower', 'peony', 'tulip', 'lavender', 'daisy']);
  let activeWrap = 'kraft';

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function drawSunflower(x, y, scale, rot) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot}) scale(${scale})` });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 360;
      g.appendChild(
        svgEl('ellipse', {
          cx: '0',
          cy: '-24',
          rx: '5.6',
          ry: '16',
          fill: 'url(#petalSun)',
          stroke: 'rgba(180,83,9,0.28)',
          'stroke-width': '0.6',
          transform: `rotate(${a})`,
        })
      );
    }
    g.appendChild(svgEl('circle', { r: '14', fill: '#3f220e' }));
    g.appendChild(svgEl('circle', { r: '9.5', fill: '#5d3417', opacity: '0.7' }));
    g.appendChild(svgEl('circle', { r: '12', fill: 'none', stroke: '#fbbf24', 'stroke-width': '1.2', 'stroke-dasharray': '2 3' }));
    return g;
  }

  function drawPeony(x, y, scale, rot) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot}) scale(${scale})` });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 360;
      g.appendChild(
        svgEl('circle', {
          cx: Math.cos((a * Math.PI) / 180) * 14,
          cy: Math.sin((a * Math.PI) / 180) * 14,
          r: '15',
          fill: 'url(#petalPeony)',
          stroke: 'rgba(186, 79, 114, 0.25)',
          'stroke-width': '0.8',
        })
      );
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * 360 + 18;
      g.appendChild(
        svgEl('circle', {
          cx: Math.cos((a * Math.PI) / 180) * 7,
          cy: Math.sin((a * Math.PI) / 180) * 7,
          r: '11',
          fill: '#f7b2c7',
          stroke: 'rgba(186, 79, 114, 0.28)',
          'stroke-width': '0.7',
        })
      );
    }
    g.appendChild(svgEl('circle', { r: '5.5', fill: '#fde047', opacity: '0.85' }));
    return g;
  }

  function drawTulip(x, y, scale, rot) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot}) scale(${scale})` });
    g.appendChild(
      svgEl('path', {
        d: 'M -16 -6 C -18 -24 -6 -32 0 -30 C 6 -32 18 -24 16 -6 C 14 10 6 14 0 14 C -6 14 -14 10 -16 -6 Z',
        fill: 'url(#tulipGrad)',
        stroke: '#b54632',
        'stroke-width': '0.9',
      })
    );
    g.appendChild(
      svgEl('path', {
        d: 'M -8 -20 C -4 -10 -2 2 0 13 M 8 -20 C 4 -10 2 2 0 13',
        fill: 'none',
        stroke: 'rgba(255, 244, 232, 0.45)',
        'stroke-width': '1.2',
        'stroke-linecap': 'round',
      })
    );
    return g;
  }

  function drawLavender(x, y, scale, rot) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot}) scale(${scale})` });
    g.appendChild(
      svgEl('line', {
        x1: '0',
        y1: '18',
        x2: '0',
        y2: '-42',
        stroke: '#597a4f',
        'stroke-width': '2.4',
        'stroke-linecap': 'round',
      })
    );
    for (let row = 0; row < 7; row++) {
      const yy = -6 - row * 5.2;
      const spread = row > 5 ? 0 : row % 2 === 0 ? -4 : 4;
      g.appendChild(
        svgEl('ellipse', {
          cx: spread,
          cy: yy,
          rx: '4',
          ry: '5.5',
          fill: row % 2 === 0 ? '#8c72b8' : '#a389cf',
          transform: `rotate(${spread * 4} ${spread} ${yy})`,
        })
      );
    }
    return g;
  }

  function drawDaisy(x, y, scale, rot) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot}) scale(${scale})` });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 360;
      g.appendChild(
        svgEl('ellipse', {
          cx: '0',
          cy: '-16',
          rx: '4.5',
          ry: '11',
          fill: '#fffdf8',
          stroke: 'rgba(130, 125, 110, 0.25)',
          'stroke-width': '0.7',
          transform: `rotate(${a})`,
        })
      );
    }
    g.appendChild(svgEl('circle', { r: '7.5', fill: '#f4b434' }));
    return g;
  }

  function drawEucalyptus(x, y, rot, len) {
    const g = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rot})` });
    g.appendChild(
      svgEl('path', {
        d: `M 0 0 Q 6 ${-len * 0.5} 0 ${-len}`,
        fill: 'none',
        stroke: '#4e7552',
        'stroke-width': '2.2',
        'stroke-linecap': 'round',
      })
    );
    for (let i = 1; i <= 4; i++) {
      const yy = -i * (len / 5);
      const side = i % 2 === 0 ? 1 : -1;
      g.appendChild(
        svgEl('ellipse', {
          cx: side * 11,
          cy: yy,
          rx: '10',
          ry: '6.5',
          fill: i % 2 === 0 ? '#6f9b71' : '#5b865d',
          transform: `rotate(${side * 25} ${side * 11} ${yy})`,
        })
      );
    }
    return g;
  }

  function renderBouquet() {
    const wrap = WRAPS[activeWrap];
    const flowerPool = Array.from(activeFlowers);

    dom.wrapBack.innerHTML = '';
    dom.stemsLayer.innerHTML = '';
    dom.foliageLayer.innerHTML = '';
    dom.flowersLayer.innerHTML = '';
    dom.wrapFront.innerHTML = '';
    dom.ribbonLayer.innerHTML = '';

    // Back paper cone
    dom.wrapBack.appendChild(
      svgEl('path', {
        d: 'M 142 238 L 260 198 L 378 238 L 312 456 Q 260 472 208 456 Z',
        fill: wrap.back,
        stroke: wrap.stroke,
        'stroke-width': '1.6',
        'stroke-linejoin': 'round',
      })
    );

    // Foliage sprigs behind flowers
    const foliageSpots = [
      { x: 215, y: 270, rot: -38, len: 130 },
      { x: 305, y: 270, rot: 38, len: 130 },
      { x: 242, y: 245, rot: -16, len: 145 },
      { x: 278, y: 245, rot: 16, len: 145 },
      { x: 190, y: 295, rot: -52, len: 110 },
      { x: 330, y: 295, rot: 52, len: 110 },
    ];
    foliageSpots.forEach((f) => {
      dom.foliageLayer.appendChild(
        drawEucalyptus(f.x + rand(-6, 6), f.y + rand(-6, 6), f.rot + rand(-5, 5), f.len)
      );
    });

    // Balanced bouquet coordinates (back row to front row)
    const slots = [
      { x: 260, y: 150, s: 1.02 },
      { x: 196, y: 174, s: 0.94 },
      { x: 324, y: 174, s: 0.94 },
      { x: 158, y: 222, s: 0.88 },
      { x: 362, y: 222, s: 0.88 },
      { x: 230, y: 208, s: 1.05 },
      { x: 294, y: 212, s: 1.0 },
      { x: 198, y: 254, s: 0.92 },
      { x: 324, y: 254, s: 0.92 },
      { x: 260, y: 258, s: 1.06 },
    ];

    const usedTypes = new Set();
    slots.forEach((slot, idx) => {
      const x = slot.x + rand(-9, 9);
      const y = slot.y + rand(-8, 8);
      const rot = rand(-18, 18);
      const scale = slot.s * rand(0.92, 1.08);
      const type = idx < flowerPool.length ? flowerPool[idx] : pick(flowerPool);
      usedTypes.add(type);

      // Stem down to tied waist (260, 386)
      const waistX = 260 + rand(-10, 10);
      dom.stemsLayer.appendChild(
        svgEl('path', {
          d: `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${((x + waistX) / 2).toFixed(1)} 325 ${waistX.toFixed(1)} 502`,
          fill: 'none',
          stroke: '#4e7a4b',
          'stroke-width': '4.4',
          'stroke-linecap': 'round',
        })
      );

      if (type === 'sunflower') {
        dom.flowersLayer.appendChild(drawSunflower(x, y, scale, rot));
      } else if (type === 'peony') {
        dom.flowersLayer.appendChild(drawPeony(x, y, scale, rot));
      } else if (type === 'tulip') {
        dom.flowersLayer.appendChild(drawTulip(x, y, scale, rot));
      } else if (type === 'lavender') {
        dom.flowersLayer.appendChild(drawLavender(x, y, scale, rot));
      } else {
        dom.flowersLayer.appendChild(drawDaisy(x, y, scale, rot));
      }
    });

    // Front paper folds
    dom.wrapFront.appendChild(
      svgEl('path', {
        d: 'M 142 238 L 266 364 L 288 458 L 208 458 Z',
        fill: wrap.frontLeft,
        stroke: wrap.stroke,
        'stroke-width': '1.6',
        'stroke-linejoin': 'round',
      })
    );
    dom.wrapFront.appendChild(
      svgEl('path', {
        d: 'M 378 238 L 244 374 L 232 458 L 312 458 Z',
        fill: wrap.frontRight,
        stroke: wrap.stroke,
        'stroke-width': '1.6',
        'stroke-linejoin': 'round',
      })
    );

    // Ribbon wrap + bow + gift tag
    dom.ribbonLayer.appendChild(
      svgEl('rect', {
        x: '220',
        y: '382',
        width: '80',
        height: '13',
        rx: '5',
        fill: wrap.ribbon,
      })
    );
    dom.ribbonLayer.appendChild(
      svgEl('path', {
        d: 'M 260 388 C 234 370 220 386 244 398 Z M 260 388 C 286 370 300 386 276 398 Z',
        fill: wrap.ribbon,
        stroke: wrap.ribbonDark,
        'stroke-width': '1.2',
      })
    );
    dom.ribbonLayer.appendChild(
      svgEl('path', {
        d: 'M 256 393 L 240 434 M 264 393 L 282 432',
        fill: 'none',
        stroke: wrap.ribbon,
        'stroke-width': '5.5',
        'stroke-linecap': 'round',
      })
    );
    dom.ribbonLayer.appendChild(svgEl('circle', { cx: '260', cy: '389', r: '6.5', fill: wrap.ribbonDark }));

    // Gift Tag
    const tag = svgEl('g', { transform: 'translate(292, 412) rotate(11)' });
    tag.appendChild(
      svgEl('line', {
        x1: '0',
        y1: '0',
        x2: '-28',
        y2: '-18',
        stroke: '#7c6a55',
        'stroke-width': '1.2',
      })
    );
    tag.appendChild(
      svgEl('rect', {
        x: '-4',
        y: '-2',
        width: '84',
        height: '38',
        rx: '4',
        fill: '#fffcf4',
        stroke: '#cbbba2',
        'stroke-width': '1.2',
      })
    );
    const t1 = svgEl('text', {
      x: '38',
      y: '14',
      'text-anchor': 'middle',
      'font-family': 'Fraunces, Georgia, serif',
      'font-size': '10.5',
      fill: '#241f1a',
    });
    t1.textContent = 'For Shien';
    const t2 = svgEl('text', {
      x: '38',
      y: '27',
      'text-anchor': 'middle',
      'font-family': 'Plus Jakarta Sans, sans-serif',
      'font-size': '8.5',
      fill: '#676c5e',
    });
    t2.textContent = 'Love, Drib';
    tag.appendChild(t1);
    tag.appendChild(t2);
    dom.ribbonLayer.appendChild(tag);

    const meanings = Array.from(usedTypes).map((t) => MEANINGS[t]);
    dom.note.textContent = `Arranged for beh with ${meanings.join(', ')}.`;
  }

  function shuffleWithPop() {
    dom.svg.classList.add('is-shuffling');
    setTimeout(() => {
      renderBouquet();
      dom.svg.classList.remove('is-shuffling');
    }, 150);
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const type = chip.dataset.flower;
        if (activeFlowers.has(type)) {
          if (activeFlowers.size === 1) return; // keep at least one bloom type
          activeFlowers.delete(type);
          chip.classList.remove('is-active');
          chip.setAttribute('aria-pressed', 'false');
        } else {
          activeFlowers.add(type);
          chip.classList.add('is-active');
          chip.setAttribute('aria-pressed', 'true');
        }
        shuffleWithPop();
      });
    });

    dom.swatches.forEach((sw) => {
      sw.addEventListener('click', () => {
        activeWrap = sw.dataset.wrap;
        dom.swatches.forEach((s) => s.classList.toggle('is-active', s === sw));
        renderBouquet();
      });
    });

    dom.arrangeBtn.addEventListener('click', shuffleWithPop);

    renderBouquet();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
