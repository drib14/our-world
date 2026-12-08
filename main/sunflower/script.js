(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeOutBack = (t) => {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, val] of Object.entries(attrs)) {
      el.setAttribute(key, String(val));
    }
    return el;
  }

  function evalCubicBezier(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    const x =
      mt2 * mt * p0.x +
      3 * mt2 * t * p1.x +
      3 * mt * t2 * p2.x +
      t2 * t * p3.x;
    const y =
      mt2 * mt * p0.y +
      3 * mt2 * t * p1.y +
      3 * mt * t2 * p2.y +
      t2 * t * p3.y;
    return { x, y };
  }

  const dom = {
    app: document.getElementById('garden-app'),
    stageFrame: document.getElementById('sunflower-3d-frame'),
    svg: document.getElementById('sunflower-svg'),
    soilSpecks: document.getElementById('soil-specks'),
    soilHydration: document.getElementById('soil-hydration-overlay'),
    rootsGroup: document.getElementById('roots-group'),
    seedGroup: document.getElementById('seed-group'),
    seedPrompt: document.getElementById('seed-prompt'),
    stemMainPath: document.getElementById('stem-main-path'),
    stemShadowPath: document.getElementById('stem-shadow-path'),
    stemHighlightPath: document.getElementById('stem-highlight-path'),
    cotyledonsGroup: document.getElementById('cotyledons-group'),
    leavesGroup: document.getElementById('leaves-group'),
    surfaceGrass: document.getElementById('surface-grass'),
    headGroup: document.getElementById('head-group'),
    bloomHalo: document.getElementById('bloom-halo'),
    sepalsBack: document.getElementById('sepals-back'),
    sepalsFront: document.getElementById('sepals-front'),
    petalsOuter: document.getElementById('petals-outer'),
    petalsMid: document.getElementById('petals-mid'),
    petalsInner: document.getElementById('petals-inner'),
    diskBase: document.getElementById('disk-base'),
    floretsGroup: document.getElementById('florets-group'),
    actionsBar: document.getElementById('garden-actions'),
    waterBtn: document.getElementById('water-btn'),
    sunBtn: document.getElementById('sun-btn'),
    replayBtn: document.getElementById('replay-btn'),
    moodToggle: document.getElementById('mood-toggle'),
    celestialOrb: document.getElementById('celestial-orb'),
    fxCanvas: document.getElementById('fx-canvas'),
    threeBackdrop: document.getElementById('three-backdrop'),
  };

  const state = {
    planted: false,
    growth: 0.0,
    targetBoost: 0.0,
    playing: false,
    waterLevel: 0.45,
    sunLevel: 0.6,
    mood: 'day',
    sunXNorm: 0.78,
    sunYNorm: 0.18,
    pointerXNorm: 0.5,
    pointerYNorm: 0.5,
    windImpulse: 0,
    windVelocity: 0,
    headBounce: 0,
    headBounceVel: 0,
    sunBoostTimer: 0,
    bloomCelebrated: false,
    time: 0,
  };

  const sceneRefs = {
    roots: [],
    seedLeft: null,
    seedRight: null,
    cotyledons: [],
    leaves: [],
    grassBlades: [],
    sepalsBack: [],
    sepalsFront: [],
    petalsOuter: [],
    petalsMid: [],
    petalsInner: [],
    florets: [],
  };

  const FALLBACK_ICONS = {
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function setButtonIcon(btn, iconName) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      btn.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      refreshIcons();
    } else if (FALLBACK_ICONS[iconName]) {
      btn.innerHTML = FALLBACK_ICONS[iconName];
    }
  }

  // --- Botanical Geometry Builders ---
  function buildSoilDetails() {
    const rand = seededRandom(4219);
    for (let i = 0; i < 65; i++) {
      const cx = lerp(58, 542, rand());
      const cy = lerp(598, 736, rand());
      const rx = lerp(1.1, 3.6, rand());
      const ry = rx * lerp(0.55, 0.95, rand());
      const isLight = rand() > 0.55;
      dom.soilSpecks.appendChild(
        createSvgEl('ellipse', {
          cx: cx.toFixed(1),
          cy: cy.toFixed(1),
          rx: rx.toFixed(1),
          ry: ry.toFixed(1),
          fill: isLight ? '#9c7856' : '#1b0f08',
          opacity: lerp(0.35, 0.8, rand()).toFixed(2),
        })
      );
    }
  }

  function buildSeed() {
    const left = createSvgEl('g', { id: 'seed-half-left' });
    left.appendChild(
      createSvgEl('path', {
        d: 'M 0 -13 C -7 -10 -10 1 -7 10 C -4 14 0 15 0 15 L 0 -13 Z',
        fill: 'url(#seedShellGrad)',
      })
    );
    left.appendChild(
      createSvgEl('path', {
        d: 'M -2 -10 C -6 -6 -6 3 -4 11',
        fill: 'none',
        stroke: '#e5d4be',
        'stroke-width': '1.6',
        'stroke-linecap': 'round',
        opacity: '0.82',
      })
    );

    const right = createSvgEl('g', { id: 'seed-half-right' });
    right.appendChild(
      createSvgEl('path', {
        d: 'M 0 -13 C 7 -10 10 1 7 10 C 4 14 0 15 0 15 L 0 -13 Z',
        fill: 'url(#seedShellGrad)',
      })
    );
    right.appendChild(
      createSvgEl('path', {
        d: 'M 2 -10 C 6 -6 6 3 4 11',
        fill: 'none',
        stroke: '#e5d4be',
        'stroke-width': '1.6',
        'stroke-linecap': 'round',
        opacity: '0.82',
      })
    );

    dom.seedGroup.appendChild(left);
    dom.seedGroup.appendChild(right);
    sceneRefs.seedLeft = left;
    sceneRefs.seedRight = right;
  }

  function buildRoots() {
    const rootDefs = [
      {
        d: 'M 300 622 C 298 648 306 678 299 706 C 296 720 301 730 303 738',
        width: 4.2,
        start: 0.03,
        end: 0.56,
      },
      {
        d: 'M 300 634 C 282 642 264 654 244 672 C 234 680 226 686 218 692',
        width: 2.6,
        start: 0.08,
        end: 0.45,
      },
      {
        d: 'M 301 640 C 320 648 340 660 360 676 C 371 685 379 692 388 698',
        width: 2.5,
        start: 0.1,
        end: 0.48,
      },
      {
        d: 'M 301 654 C 280 664 264 684 252 706 C 246 716 242 722 236 728',
        width: 2.1,
        start: 0.16,
        end: 0.54,
      },
      {
        d: 'M 302 662 C 325 674 344 692 358 714 C 364 723 368 729 374 735',
        width: 2.1,
        start: 0.19,
        end: 0.58,
      },
      {
        d: 'M 262 657 C 254 672 252 686 244 700',
        width: 1.4,
        start: 0.24,
        end: 0.58,
      },
      {
        d: 'M 342 662 C 350 676 355 692 365 704',
        width: 1.4,
        start: 0.26,
        end: 0.6,
      },
      {
        d: 'M 300 682 C 286 694 278 712 272 729',
        width: 1.6,
        start: 0.29,
        end: 0.64,
      },
      {
        d: 'M 300 690 C 316 702 325 717 332 732',
        width: 1.6,
        start: 0.31,
        end: 0.66,
      },
      {
        d: 'M 278 680 C 260 685 244 692 228 708',
        width: 1.2,
        start: 0.35,
        end: 0.68,
      },
      {
        d: 'M 328 686 C 348 692 365 700 382 714',
        width: 1.2,
        start: 0.37,
        end: 0.7,
      },
    ];

    rootDefs.forEach((def) => {
      const path = createSvgEl('path', {
        d: def.d,
        fill: 'none',
        stroke: 'url(#rootGrad)',
        'stroke-width': def.width,
        'stroke-linecap': 'round',
        opacity: '0',
      });
      dom.rootsGroup.appendChild(path);
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      sceneRefs.roots.push({ el: path, len, start: def.start, end: def.end });
    });
  }

  function buildCotyledons() {
    [-1, 1].forEach((dir) => {
      const g = createSvgEl('g', { opacity: '0' });
      const leaf = createSvgEl('path', {
        d: `M 0 0 C ${dir * 8} -10 ${dir * 26} -12 ${dir * 31} -2 C ${dir * 33} 6 ${dir * 16} 10 0 2 Z`,
        fill: 'url(#cotyledonGrad)',
        stroke: '#3c7738',
        'stroke-width': '0.9',
      });
      const vein = createSvgEl('path', {
        d: `M 0 0 Q ${dir * 15} -4 ${dir * 26} -2`,
        fill: 'none',
        stroke: 'rgba(235, 252, 212, 0.55)',
        'stroke-width': '1',
        'stroke-linecap': 'round',
      });
      g.appendChild(leaf);
      g.appendChild(vein);
      dom.cotyledonsGroup.appendChild(g);
      sceneRefs.cotyledons.push({ el: g, dir });
    });
  }

  function buildTrueLeaves() {
    const leafConfigs = [
      { stemFrac: 0.18, emergeG: 0.25, dir: -1, scale: 0.82, angle: -24 },
      { stemFrac: 0.3, emergeG: 0.33, dir: 1, scale: 0.96, angle: 22 },
      { stemFrac: 0.43, emergeG: 0.41, dir: -1, scale: 1.08, angle: -18 },
      { stemFrac: 0.56, emergeG: 0.48, dir: 1, scale: 1.02, angle: 17 },
      { stemFrac: 0.68, emergeG: 0.55, dir: -1, scale: 0.86, angle: -16 },
      { stemFrac: 0.79, emergeG: 0.62, dir: 1, scale: 0.7, angle: 15 },
    ];

    leafConfigs.forEach((cfg) => {
      const g = createSvgEl('g', { opacity: '0' });
      const d = cfg.dir;

      const petiole = createSvgEl('path', {
        d: `M 0 0 Q ${d * 14} -8 ${d * 24} -6`,
        fill: 'none',
        stroke: '#478b49',
        'stroke-width': '4.2',
        'stroke-linecap': 'round',
      });

      const blade = createSvgEl('path', {
        d: `M ${d * 22} -6
            C ${d * 26} -28 ${d * 56} -36 ${d * 86} -20
            C ${d * 102} -11 ${d * 114} 2 ${d * 124} 10
            C ${d * 108} 19 ${d * 88} 26 ${d * 62} 24
            C ${d * 38} 22 ${d * 22} 10 ${d * 22} -6 Z`,
        fill: 'url(#leafBodyGrad)',
        stroke: '#2c5e31',
        'stroke-width': '1.2',
        'stroke-linejoin': 'round',
      });

      const veins = createSvgEl('path', {
        d: `M ${d * 23} -5 Q ${d * 72} -4 ${d * 119} 9
            M ${d * 46} -4 Q ${d * 58} -18 ${d * 72} -21
            M ${d * 68} -2 Q ${d * 82} -12 ${d * 94} -12
            M ${d * 48} -2 Q ${d * 58} 12 ${d * 74} 17
            M ${d * 72} 1 Q ${d * 84} 12 ${d * 98} 14`,
        fill: 'none',
        stroke: 'rgba(208, 245, 180, 0.5)',
        'stroke-width': '1.25',
        'stroke-linecap': 'round',
      });

      g.appendChild(petiole);
      g.appendChild(blade);
      g.appendChild(veins);
      dom.leavesGroup.appendChild(g);
      sceneRefs.leaves.push({ el: g, ...cfg });
    });
  }

  function buildSurfaceGrass() {
    const rand = seededRandom(8871);
    for (let i = 0; i < 20; i++) {
      const x = lerp(52, 548, i / 19) + lerp(-8, 8, rand());
      const distFromCenter = Math.abs(x - 300);
      const baseY = 584 + Math.pow(distFromCenter / 260, 2) * 6;
      const h = lerp(12, 28, rand()) * (distFromCenter < 24 ? 0.65 : 1);
      const curve = lerp(-10, 10, rand());
      const blade = createSvgEl('path', {
        d: `M ${x.toFixed(1)} ${baseY.toFixed(1)} Q ${(x + curve * 0.5).toFixed(1)} ${(baseY - h * 0.55).toFixed(1)} ${(x + curve).toFixed(1)} ${(baseY - h).toFixed(1)}`,
        fill: 'none',
        stroke: rand() > 0.45 ? '#558b46' : '#73ab58',
        'stroke-width': lerp(1.6, 2.8, rand()).toFixed(1),
        'stroke-linecap': 'round',
      });
      dom.surfaceGrass.appendChild(blade);
      sceneRefs.grassBlades.push({
        el: blade,
        x,
        baseY,
        h,
        curve,
        phase: rand() * Math.PI * 2,
      });
    }
  }

  function buildFlowerHead() {
    const rand = seededRandom(1618);

    const numSepals = 14;
    for (let i = 0; i < numSepals; i++) {
      const angle = (i / numSepals) * 360 + lerp(-4, 4, rand());
      const sepalBack = createSvgEl('path', {
        d: 'M 0 0 C -9 -18 -8 -40 0 -54 C 8 -40 9 -18 0 0 Z',
        fill: 'url(#sepalGrad)',
        stroke: '#255227',
        'stroke-width': '0.9',
      });
      dom.sepalsBack.appendChild(sepalBack);
      sceneRefs.sepalsBack.push({ el: sepalBack, angle, scaleOffset: lerp(0.92, 1.08, rand()) });

      const sepalFront = createSvgEl('path', {
        d: 'M 0 4 C -10 -12 -8 -30 0 -42 C 8 -30 10 -12 0 4 Z',
        fill: 'url(#sepalGrad)',
        stroke: '#255227',
        'stroke-width': '0.9',
      });
      dom.sepalsFront.appendChild(sepalFront);
      sceneRefs.sepalsFront.push({ el: sepalFront, angle });
    }

    const makePetalRing = (container, list, count, gradId, baseLen, baseWidth, angleOffset, delay) => {
      for (let i = 0; i < count; i++) {
        const baseAngle = (i / count) * 360 + angleOffset + lerp(-2.6, 2.6, rand());
        const len = baseLen * lerp(0.92, 1.09, rand());
        const w = baseWidth * lerp(0.9, 1.1, rand());
        const tipShift = lerp(-2.2, 2.2, rand());

        const g = createSvgEl('g');
        const petal = createSvgEl('path', {
          d: `M 0 0
              C ${(-w * 0.95).toFixed(1)} ${(-len * 0.28).toFixed(1)} ${(-w * 0.72).toFixed(1)} ${(-len * 0.76).toFixed(1)} ${tipShift.toFixed(1)} ${(-len).toFixed(1)}
              C ${(w * 0.72).toFixed(1)} ${(-len * 0.76).toFixed(1)} ${(w * 0.95).toFixed(1)} ${(-len * 0.28).toFixed(1)} 0 0 Z`,
          fill: `url(#${gradId})`,
          stroke: 'rgba(180, 83, 9, 0.32)',
          'stroke-width': '0.7',
        });

        const crease = createSvgEl('path', {
          d: `M 0 ${(-len * 0.14).toFixed(1)} Q ${(tipShift * 0.5).toFixed(1)} ${(-len * 0.52).toFixed(1)} ${(tipShift * 0.85).toFixed(1)} ${(-len * 0.86).toFixed(1)}`,
          fill: 'none',
          stroke: 'rgba(255, 251, 235, 0.35)',
          'stroke-width': '1',
          'stroke-linecap': 'round',
        });

        g.appendChild(petal);
        g.appendChild(crease);
        container.appendChild(g);
        list.push({
          el: g,
          angle: baseAngle,
          delay,
          phase: rand() * Math.PI * 2,
        });
      }
    };

    makePetalRing(dom.petalsOuter, sceneRefs.petalsOuter, 20, 'petalOuterGrad', 96, 13, 0, 0.0);
    makePetalRing(dom.petalsMid, sceneRefs.petalsMid, 18, 'petalMidGrad', 84, 11.5, 10, 0.05);
    makePetalRing(dom.petalsInner, sceneRefs.petalsInner, 16, 'petalInnerGrad', 70, 10, 4, 0.1);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const totalFlorets = 210;
    const maxDiskR = 40;

    for (let i = 0; i < totalFlorets; i++) {
      const frac = Math.sqrt((i + 0.5) / totalFlorets);
      const r = frac * maxDiskR;
      const theta = i * goldenAngle;
      const x = Math.cos(theta) * r;
      const y = Math.sin(theta) * r;
      const floretRadius = lerp(1.5, 2.9, frac);

      const dot = createSvgEl('circle', {
        cx: x.toFixed(2),
        cy: y.toFixed(2),
        r: '0',
        fill: '#2c180a',
      });
      dom.floretsGroup.appendChild(dot);
      sceneRefs.florets.push({
        el: dot,
        frac,
        maxR: floretRadius,
      });
    }
  }

  // --- Three.js 3D Depth Particle Field ---
  const threeField = {
    renderer: null,
    scene: null,
    camera: null,
    points: null,
    velocities: [],
    init() {
      if (!window.THREE || !dom.threeBackdrop) return;
      try {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        dom.threeBackdrop.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(55, width / height, 1, 1000);
        camera.position.z = 320;

        const count = 110;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const velocities = [];

        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 680;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 460;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 320;

          colors[i * 3] = 1.0;
          colors[i * 3 + 1] = 0.88;
          colors[i * 3 + 2] = 0.48;

          velocities.push({
            vx: (Math.random() - 0.5) * 0.14,
            vy: 0.08 + Math.random() * 0.2,
            phase: Math.random() * Math.PI * 2,
          });
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 64;
        spriteCanvas.height = 64;
        const sctx = spriteCanvas.getContext('2d');
        const grad = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.35, 'rgba(255, 245, 196, 0.7)');
        grad.addColorStop(1, 'rgba(255, 245, 196, 0)');
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, 64, 64);

        const texture = new THREE.CanvasTexture(spriteCanvas);
        const material = new THREE.PointsMaterial({
          size: 13,
          map: texture,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          vertexColors: true,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.points = points;
        this.velocities = velocities;
      } catch (err) {
        this.renderer = null;
      }
    },
    resize() {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    },
    update(dt, t) {
      if (!this.renderer || !this.points) return;
      const posAttr = this.points.geometry.getAttribute('position');
      const arr = posAttr.array;
      const windPush = state.windImpulse * 1.8;

      for (let i = 0; i < this.velocities.length; i++) {
        const v = this.velocities[i];
        const idx = i * 3;
        arr[idx] += (v.vx + windPush + Math.sin(t * 0.7 + v.phase) * 0.16) * dt * 35;
        arr[idx + 1] += v.vy * dt * 28;

        if (arr[idx + 1] > 240) {
          arr[idx + 1] = -240;
          arr[idx] = (Math.random() - 0.5) * 680;
        }
        if (arr[idx] > 350) arr[idx] = -350;
        if (arr[idx] < -350) arr[idx] = 350;
      }
      posAttr.needsUpdate = true;

      const targetCamX = (state.pointerXNorm - 0.5) * 26;
      const targetCamY = -(state.pointerYNorm - 0.5) * 16;
      this.camera.position.x = lerp(this.camera.position.x, targetCamX, 0.05);
      this.camera.position.y = lerp(this.camera.position.y, targetCamY, 0.05);
      this.camera.lookAt(0, 0, 0);

      this.points.material.opacity = state.mood === 'night' ? 0.8 : 0.52;
      this.renderer.render(this.scene, this.camera);
    },
  };

  // --- 2D Canvas FX ---
  const fx = {
    ctx: dom.fxCanvas.getContext('2d'),
    drops: [],
    ripples: [],
    pollen: [],
    sunRays: [],
    width: 0,
    height: 0,
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      dom.fxCanvas.width = Math.floor(this.width * dpr);
      dom.fxCanvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    getSoilScreenPos() {
      const rect = dom.svg.getBoundingClientRect();
      return {
        cx: rect.left + rect.width * 0.5,
        soilY: rect.top + rect.height * (584 / 760),
        seedY: rect.top + rect.height * (616 / 760),
        spread: rect.width * 0.28,
      };
    },
    getHeadScreenPos() {
      const rect = dom.svg.getBoundingClientRect();
      const headTransform = dom.headGroup.getAttribute('transform') || '';
      const match = /translate\(([-\d.]+),\s*([-\d.]+)\)/.exec(headTransform);
      const svgX = match ? parseFloat(match[1]) : 300;
      const svgY = match ? parseFloat(match[2]) : 250;
      return {
        x: rect.left + (svgX / 600) * rect.width,
        y: rect.top + (svgY / 760) * rect.height,
      };
    },
    spawnRain() {
      const { cx, soilY, spread } = this.getSoilScreenPos();
      for (let i = 0; i < 28; i++) {
        this.drops.push({
          x: cx + (Math.random() - 0.5) * spread * 1.4,
          y: Math.max(40, soilY - 260 - Math.random() * 190),
          vy: 380 + Math.random() * 190,
          vx: -12 + Math.random() * 24,
          len: 12 + Math.random() * 10,
          targetY: soilY + (Math.random() - 0.5) * 10,
        });
      }
    },
    spawnSunbeams() {
      const orbRect = dom.celestialOrb.getBoundingClientRect();
      const ox = orbRect.left + orbRect.width * 0.5;
      const oy = orbRect.top + orbRect.height * 0.5;
      const head = this.getHeadScreenPos();
      for (let i = 0; i < 5; i++) {
        this.sunRays.push({
          ox,
          oy,
          tx: head.x + (i - 2) * 44,
          ty: head.y + 40,
          width: 24 + i * 8,
          life: 1.0,
        });
      }
    },
    spawnPollenBurst(count = 24, origin = null) {
      const pos = origin || this.getHeadScreenPos();
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 28 + Math.random() * 88;
        this.pollen.push({
          x: pos.x + (Math.random() - 0.5) * 26,
          y: pos.y + (Math.random() - 0.5) * 26,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 24,
          size: 2 + Math.random() * 3.4,
          life: 1.0,
          decay: 0.45 + Math.random() * 0.4,
        });
      }
    },
    update(dt) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      for (let i = this.sunRays.length - 1; i >= 0; i--) {
        const r = this.sunRays[i];
        r.life -= dt * 0.72;
        if (r.life <= 0) {
          this.sunRays.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(r.life * Math.PI) * 0.22;
        const grad = ctx.createLinearGradient(r.ox, r.oy, r.tx, r.ty);
        grad.addColorStop(0, `rgba(254, 240, 138, ${alpha * 1.4})`);
        grad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = r.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(r.ox, r.oy);
        ctx.lineTo(r.tx, r.ty);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = this.drops.length - 1; i >= 0; i--) {
        const d = this.drops[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y >= d.targetY) {
          this.ripples.push({ x: d.x, y: d.targetY, r: 2, life: 1.0 });
          this.drops.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.78)';
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.vx * 0.025, d.y + d.len);
        ctx.stroke();
      }

      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += dt * 42;
        rp.life -= dt * 1.8;
        if (rp.life <= 0) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(147, 197, 253, ${rp.life * 0.55})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = this.pollen.length - 1; i >= 0; i--) {
        const p = this.pollen[i];
        p.vx += state.windImpulse * dt * 45;
        p.vy += 12 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          this.pollen.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(253, 224, 71, ${p.life * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  };

  // --- Botanical Render Pass ---
  function renderSunflower(g, t) {
    const baseBreeze = Math.sin(t * 1.15) * 0.32 + Math.sin(t * 2.4 + 0.8) * 0.14;
    const wind = baseBreeze + state.windImpulse;

    sceneRefs.roots.forEach((root) => {
      const p = easeOutCubic(smoothstep(root.start, root.end, g));
      root.el.style.strokeDashoffset = `${(root.len * (1 - p)).toFixed(2)}`;
      root.el.setAttribute('opacity', p > 0.01 ? clamp(p * 1.25, 0, 0.92).toFixed(3) : '0');
    });

    const idleNudge = !state.planted ? Math.sin(t * 2.4) * 0.035 : 0;
    const seedSwell = 0.94 + idleNudge + smoothstep(0.0, 0.12, g) * 0.18;
    const crackOpen = smoothstep(0.09, 0.24, g);
    const seedFade = 1 - smoothstep(0.28, 0.45, g);
    const seedRise = smoothstep(0.11, 0.24, g) * 20;
    dom.seedGroup.setAttribute(
      'transform',
      `translate(300, ${(616 - seedRise).toFixed(2)}) scale(${seedSwell.toFixed(3)})`
    );
    dom.seedGroup.setAttribute('opacity', seedFade.toFixed(3));
    if (sceneRefs.seedLeft && sceneRefs.seedRight) {
      sceneRefs.seedLeft.setAttribute(
        'transform',
        `translate(${(-crackOpen * 5).toFixed(2)}, 0) rotate(${(-crackOpen * 26).toFixed(2)})`
      );
      sceneRefs.seedRight.setAttribute(
        'transform',
        `translate(${(crackOpen * 5).toFixed(2)}, 0) rotate(${(crackOpen * 26).toFixed(2)})`
      );
    }

    const stemFrac = smoothstep(0.08, 0.82, g);
    const maxStemHeight = 392;
    const archPhase = Math.sin(smoothstep(0.09, 0.28, g) * Math.PI);

    const swayTip = wind * stemFrac * 24;
    const p0 = { x: 300, y: 615 };
    const p3 = {
      x: 300 + swayTip + archPhase * 17,
      y: 615 - stemFrac * maxStemHeight + archPhase * 14,
    };
    const p1 = {
      x: 300 + swayTip * 0.22 - stemFrac * 6,
      y: lerp(p0.y, p3.y, 0.34),
    };
    const p2 = {
      x: 300 + swayTip * 0.68 + stemFrac * 6 + archPhase * 22,
      y: lerp(p0.y, p3.y, 0.68) - archPhase * 10,
    };

    const stemD = `M ${p0.x} ${p0.y} C ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}, ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`;
    const stemWidth = lerp(4.2, 13.0, stemFrac);
    const stemVisible = g > 0.085 ? 1 : 0;

    [dom.stemMainPath, dom.stemShadowPath, dom.stemHighlightPath].forEach((el) => {
      el.setAttribute('d', stemD);
      el.setAttribute('opacity', String(stemVisible));
    });
    dom.stemMainPath.setAttribute('stroke-width', stemWidth.toFixed(2));
    dom.stemShadowPath.setAttribute('stroke-width', (stemWidth + 3.2).toFixed(2));
    dom.stemHighlightPath.setAttribute('stroke-width', (stemWidth * 0.28).toFixed(2));

    const cotEmergence = easeOutBack(smoothstep(0.16, 0.3, g));
    const cotMatureShrink = 1 - smoothstep(0.65, 0.96, g) * 0.38;
    const cotFracOnStem = stemFrac > 0.01 ? clamp(0.11 / stemFrac, 0.15, 0.88) : 0.5;
    const cotPt = evalCubicBezier(p0, p1, p2, p3, cotFracOnStem);

    sceneRefs.cotyledons.forEach((cot) => {
      const s = cotEmergence * cotMatureShrink;
      const rot = cot.dir * lerp(28, 4, cotEmergence) + wind * 4;
      cot.el.setAttribute(
        'transform',
        `translate(${cotPt.x.toFixed(2)}, ${cotPt.y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(3)})`
      );
      cot.el.setAttribute('opacity', cotEmergence > 0.02 ? '1' : '0');
    });

    sceneRefs.leaves.forEach((leaf) => {
      const localGrow = easeOutBack(smoothstep(leaf.emergeG, leaf.emergeG + 0.19, g));
      if (localGrow <= 0.01 || stemFrac <= 0.05) {
        leaf.el.setAttribute('opacity', '0');
        return;
      }
      const tPos = clamp(leaf.stemFrac / stemFrac, 0.08, 0.93);
      const pt = evalCubicBezier(p0, p1, p2, p3, tPos);
      const s = leaf.scale * localGrow;
      const unfurlAngle = lerp(leaf.dir * 38, 0, clamp(localGrow, 0, 1));
      const leafFlutter = wind * (3.5 + leaf.stemFrac * 5.5) * Math.sin(t * 2 + leaf.stemFrac * 6);
      const rot = leaf.angle + unfurlAngle + leafFlutter;
      leaf.el.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(3)})`
      );
      leaf.el.setAttribute('opacity', clamp(localGrow * 1.4, 0, 1).toFixed(3));
    });

    sceneRefs.grassBlades.forEach((b) => {
      const sway = wind * 5.5 + Math.sin(t * 1.8 + b.phase) * 1.8;
      const endX = b.x + b.curve + sway;
      const ctrlX = b.x + b.curve * 0.45 + sway * 0.4;
      b.el.setAttribute(
        'd',
        `M ${b.x.toFixed(1)} ${b.baseY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${(b.baseY - b.h * 0.55).toFixed(1)} ${endX.toFixed(1)} ${(b.baseY - b.h).toFixed(1)}`
      );
    });

    const headAppear = smoothstep(0.45, 0.52, g);
    const budSize = smoothstep(0.45, 0.68, g);
    const bloomOpen = smoothstep(0.66, 0.96, g);

    const budNod = Math.sin(smoothstep(0.48, 0.72, g) * Math.PI) * 16;
    const sunTrack = (state.sunXNorm - 0.5) * 28 * smoothstep(0.6, 0.9, g);
    const pointerTrack = (state.pointerXNorm - 0.5) * 10 * bloomOpen;
    const headTilt = budNod + wind * 8 + sunTrack + pointerTrack + state.headBounce * 4;

    const headScale =
      lerp(0.24, 1.0, easeOutCubic(smoothstep(0.45, 0.88, g))) *
      (1 + Math.abs(state.headBounce) * 0.025);
    dom.headGroup.setAttribute(
      'transform',
      `translate(${p3.x.toFixed(2)}, ${p3.y.toFixed(2)}) rotate(${headTilt.toFixed(2)}) scale(${headScale.toFixed(3)})`
    );
    dom.headGroup.setAttribute('opacity', headAppear.toFixed(3));

    const haloAlpha = smoothstep(0.82, 0.99, g) * (0.72 + Math.sin(t * 2) * 0.14);
    dom.bloomHalo.setAttribute('opacity', haloAlpha.toFixed(3));

    const frontCalyxOpacity = budSize * (1 - smoothstep(0.68, 0.86, g));
    sceneRefs.sepalsFront.forEach((sep) => {
      const peelAngle = sep.angle + bloomOpen * 26;
      const spreadY = -6 - bloomOpen * 28;
      sep.el.setAttribute(
        'transform',
        `rotate(${peelAngle.toFixed(2)}) translate(0, ${spreadY.toFixed(2)}) scale(${lerp(0.6, 1.0, budSize).toFixed(3)})`
      );
      sep.el.setAttribute('opacity', frontCalyxOpacity.toFixed(3));
    });

    sceneRefs.sepalsBack.forEach((sep) => {
      const flare = lerp(0.5, 1.12, easeOutCubic(smoothstep(0.55, 0.85, g))) * sep.scaleOffset;
      sep.el.setAttribute(
        'transform',
        `rotate(${sep.angle.toFixed(2)}) scale(${flare.toFixed(3)})`
      );
      sep.el.setAttribute('opacity', budSize.toFixed(3));
    });

    const updatePetalRing = (ring, ringStartG) => {
      ring.forEach((pt) => {
        const localOpen = easeOutBack(
          smoothstep(ringStartG + pt.delay, ringStartG + pt.delay + 0.2, g)
        );
        if (localOpen <= 0.01) {
          pt.el.setAttribute('opacity', '0');
          return;
        }
        const flutter =
          (wind * 2.6 + Math.sin(t * 2.2 + pt.phase) * 1.4) * clamp(localOpen, 0, 1);
        const radiusPush = lerp(-8, -32, clamp(localOpen, 0, 1));
        const sx = lerp(0.35, 1.0, clamp(localOpen, 0, 1));
        const sy = clamp(localOpen, 0, 1.05);
        pt.el.setAttribute(
          'transform',
          `rotate(${(pt.angle + flutter).toFixed(2)}) translate(0, ${radiusPush.toFixed(2)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
        );
        pt.el.setAttribute('opacity', clamp(localOpen * 1.35, 0, 1).toFixed(3));
      });
    };

    updatePetalRing(sceneRefs.petalsOuter, 0.65);
    updatePetalRing(sceneRefs.petalsMid, 0.68);
    updatePetalRing(sceneRefs.petalsInner, 0.71);

    const diskRadius = lerp(12, 43, easeOutCubic(smoothstep(0.48, 0.88, g)));
    dom.diskBase.setAttribute('r', diskRadius.toFixed(2));

    const diskScale = diskRadius / 43;
    dom.floretsGroup.setAttribute('transform', `scale(${diskScale.toFixed(3)})`);

    const pollenWave = smoothstep(0.74, 1.0, g);
    sceneRefs.florets.forEach((floret) => {
      const pop = smoothstep(
        0.54 + (1 - floret.frac) * 0.14,
        0.78 + (1 - floret.frac) * 0.12,
        g
      );
      floret.el.setAttribute('r', (floret.maxR * pop).toFixed(2));

      const isPollenRing = floret.frac > 0.45 && floret.frac < 0.94;
      const ringReveal = smoothstep(
        1.0 - floret.frac,
        1.0 - floret.frac + 0.25,
        pollenWave * 1.05
      );
      if (isPollenRing && ringReveal > 0.25) {
        floret.el.setAttribute('fill', ringReveal > 0.68 ? '#fbbf24' : '#b45309');
      } else if (floret.frac >= 0.94 && pollenWave > 0.5) {
        floret.el.setAttribute('fill', '#92400e');
      } else {
        floret.el.setAttribute('fill', floret.frac < 0.3 ? '#241206' : '#3d200d');
      }
    });

    const rx = (0.5 - state.pointerYNorm) * 6 + state.headBounce * 0.6;
    const ry = (state.pointerXNorm - 0.5) * 8 + wind * 1.2;
    dom.stageFrame.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    dom.soilHydration.style.opacity = (0.08 + state.waterLevel * 0.45).toFixed(2);
  }

  function setSunPosition(xNorm, yNorm) {
    state.sunXNorm = clamp(xNorm, 0.1, 0.9);
    state.sunYNorm = clamp(yNorm, 0.08, 0.44);
    dom.app.style.setProperty('--sun-x', `${(state.sunXNorm * 100).toFixed(1)}%`);
    dom.app.style.setProperty('--sun-y', `${(state.sunYNorm * 100).toFixed(1)}%`);
  }

  function plantSeed() {
    if (state.planted) return;
    state.planted = true;
    state.playing = true;
    state.growth = 0.01;
    dom.seedPrompt.classList.add('is-hidden');
    dom.actionsBar.classList.remove('is-hidden');

    const pos = fx.getSoilScreenPos();
    fx.spawnPollenBurst(16, { x: pos.cx, y: pos.seedY });
  }

  function resetToSeed() {
    state.planted = false;
    state.playing = false;
    state.growth = 0;
    state.targetBoost = 0;
    state.bloomCelebrated = false;
    state.waterLevel = 0.45;
    state.sunLevel = 0.6;
    dom.seedPrompt.classList.remove('is-hidden');
    dom.actionsBar.classList.add('is-hidden');
  }

  // --- Events ---
  dom.seedPrompt.addEventListener('click', plantSeed);
  dom.seedPrompt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      plantSeed();
    }
  });

  dom.waterBtn.addEventListener('click', () => {
    if (!state.planted) plantSeed();
    state.waterLevel = clamp(state.waterLevel + 0.28, 0, 1);
    fx.spawnRain();
    if (state.growth < 1) {
      state.targetBoost = Math.min(1 - state.growth, state.targetBoost + 0.09);
    } else {
      state.headBounceVel += 3.2;
    }
  });

  dom.sunBtn.addEventListener('click', () => {
    if (!state.planted) plantSeed();
    state.sunLevel = clamp(state.sunLevel + 0.28, 0, 1);
    state.sunBoostTimer = 1.5;
    dom.app.classList.add('is-sun-boosted');
    fx.spawnSunbeams();
    if (state.growth < 1) {
      state.targetBoost = Math.min(1 - state.growth, state.targetBoost + 0.09);
    } else {
      state.headBounceVel += 2.6;
      fx.spawnPollenBurst(18);
    }
  });

  dom.replayBtn.addEventListener('click', resetToSeed);

  dom.headGroup.addEventListener('click', () => {
    if (!state.planted) return;
    state.headBounceVel += 5.2;
    state.windVelocity += 2.2;
    if (state.growth > 0.62) {
      fx.spawnPollenBurst(24);
    }
  });

  dom.moodToggle.addEventListener('click', () => {
    state.mood = state.mood === 'day' ? 'night' : 'day';
    dom.app.setAttribute('data-mood', state.mood);
    setButtonIcon(dom.moodToggle, state.mood === 'day' ? 'moon' : 'sun');
  });

  let draggingOrb = false;
  dom.celestialOrb.addEventListener('pointerdown', (e) => {
    draggingOrb = true;
    dom.celestialOrb.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    const xNorm = clamp(e.clientX / Math.max(window.innerWidth, 1), 0, 1);
    const yNorm = clamp(e.clientY / Math.max(window.innerHeight, 1), 0, 1);
    state.pointerXNorm = xNorm;
    state.pointerYNorm = yNorm;
    if (draggingOrb) {
      setSunPosition(xNorm, yNorm);
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (draggingOrb) {
      draggingOrb = false;
      try {
        dom.celestialOrb.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  });

  window.addEventListener('resize', () => {
    fx.resize();
    threeField.resize();
  });

  // --- Loop ---
  let lastFrame = performance.now();

  function tick(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    state.time += dt;

    if (state.planted && state.playing && state.growth < 1) {
      const nurtureFactor = 0.85 + state.waterLevel * 0.25 + state.sunLevel * 0.25;
      state.growth = Math.min(1, state.growth + (dt / 15) * nurtureFactor);
    }

    if (state.targetBoost > 0.0005 && state.growth < 1) {
      const step = Math.min(state.targetBoost, dt * 0.28);
      state.growth = Math.min(1, state.growth + step);
      state.targetBoost -= step;
    }

    state.waterLevel = Math.max(0.18, state.waterLevel - dt * 0.015);
    state.sunLevel = Math.max(0.22, state.sunLevel - dt * 0.012);

    if (state.sunBoostTimer > 0) {
      state.sunBoostTimer -= dt;
      if (state.sunBoostTimer <= 0) {
        dom.app.classList.remove('is-sun-boosted');
      }
    }

    const springK = 14;
    const damping = 3.2;
    state.windVelocity += (-springK * state.windImpulse - damping * state.windVelocity) * dt;
    state.windImpulse += state.windVelocity * dt;

    state.headBounceVel += (-26 * state.headBounce - 4.8 * state.headBounceVel) * dt;
    state.headBounce += state.headBounceVel * dt;

    if (state.growth >= 1 && !state.bloomCelebrated) {
      state.bloomCelebrated = true;
      state.playing = false;
      state.headBounceVel += 3.5;
      fx.spawnPollenBurst(36);
    }

    if (state.growth > 0.9 && Math.random() < dt * 1.2) {
      fx.spawnPollenBurst(1);
    }

    renderSunflower(state.growth, state.time);
    fx.update(dt);
    threeField.update(dt, state.time);

    requestAnimationFrame(tick);
  }

  function init() {
    buildSoilDetails();
    buildSeed();
    buildRoots();
    buildCotyledons();
    buildTrueLeaves();
    buildSurfaceGrass();
    buildFlowerHead();
    setSunPosition(state.sunXNorm, state.sunYNorm);
    fx.resize();
    threeField.init();
    refreshIcons();
    renderSunflower(0, 0);
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
