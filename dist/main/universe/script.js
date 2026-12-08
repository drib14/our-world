(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const STAR_NAME_RULES = {
    start: '$adj $noun',
    adj: 'Quiet | Golden | Gentle | Warm | Soft | Bright | Midnight | Endless | Honey | Amber',
    noun: 'Laugh | Ember | Promise | Horizon | Smile | Embrace | Kindness | Light | Heart | Morning',
  };

  const STAR_MEANING_RULES = {
    start: '$origin $effect $close',
    origin: 'Born from the way beh lights up ordinary rooms without trying. | Named for every soft laugh beh drops into quiet evenings. | Charted after the warmth beh leaves behind in small moments. | Dedicated to how safe it feels simply being near beh.',
    effect: 'Even among billions of distant lights, this star always stays focused on you. | Whenever a week feels noisy or tired, this corner of the sky holds steady calm.',
    close: 'Always shining for beh, from Drib.',
  };

  const dom = {
    threeSky: document.getElementById('three-sky'),
    skyFx: document.getElementById('sky-fx'),
    linesGroup: document.getElementById('constellation-lines'),
    starsGroup: document.getElementById('constellation-stars'),
    starCode: document.getElementById('star-code'),
    starCoords: document.getElementById('star-coords'),
    starName: document.getElementById('star-name'),
    starMeaning: document.getElementById('star-meaning'),
    nextStarBtn: document.getElementById('next-star-btn'),
    newSkyBtn: document.getElementById('new-sky-btn'),
    shootingStarBtn: document.getElementById('shooting-star-btn'),
  };

  let starsData = [];
  let starNodes = [];
  let selectedId = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function generateConstellation() {
    const rng = window.BehGen.createRng();
    const count = 8;
    const usedNames = new Set();
    const generated = [];

    // Spread points across well-spaced sectors so labels never pile up
    const sectorAngles = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7]);
    for (let i = 0; i < count; i++) {
      let x;
      let y;
      if (i === 0) {
        x = 320 + rng.int(-24, 24);
        y = 205 + rng.int(-18, 18);
      } else {
        const angle = (sectorAngles[i] / 8) * Math.PI * 2 + (rng.float() - 0.5) * 0.4;
        const rx = rng.int(115, 225);
        const ry = rng.int(80, 145);
        x = Math.round(320 + Math.cos(angle) * rx);
        y = Math.round(205 + Math.sin(angle) * ry);
      }

      let starName = window.BehGen.expandGrammar(STAR_NAME_RULES);
      let guard = 0;
      while (usedNames.has(starName) && guard < 10) {
        starName = window.BehGen.expandGrammar(STAR_NAME_RULES);
        guard++;
      }
      usedNames.add(starName);

      const raH = String(rng.int(1, 23)).padStart(2, '0');
      const raM = String(rng.int(10, 58)).padStart(2, '0');
      const mag = (0.7 + rng.float() * 1.4).toFixed(1);

      generated.push({
        id: i,
        code: `BEH-0${i + 1}`,
        name: starName,
        coords: `RA ${raH}h ${raM}m · MAG ${mag}`,
        x,
        y,
        r: i === 0 ? 7.2 : 4.8 + rng.float() * 1.8,
        meaning: window.BehGen.expandGrammar(STAR_MEANING_RULES),
      });
    }

    // Build minimum spanning tree + 2 gentle loop edges for clean constellation lines
    const edges = [];
    const connected = new Set([0]);
    while (connected.size < generated.length) {
      let bestPair = null;
      let bestDist = Infinity;
      for (const a of connected) {
        for (let b = 0; b < generated.length; b++) {
          if (connected.has(b)) continue;
          const dx = generated[a].x - generated[b].x;
          const dy = generated[a].y - generated[b].y;
          const d = dx * dx + dy * dy;
          if (d < bestDist) {
            bestDist = d;
            bestPair = [a, b];
          }
        }
      }
      if (!bestPair) break;
      edges.push(bestPair);
      connected.add(bestPair[1]);
    }

    starsData = generated;
    dom.linesGroup.innerHTML = '';
    dom.starsGroup.innerHTML = '';
    starNodes = [];

    edges.forEach(([a, b]) => {
      const sa = starsData[a];
      const sb = starsData[b];
      dom.linesGroup.appendChild(
        svgEl('line', {
          x1: sa.x,
          y1: sa.y,
          x2: sb.x,
          y2: sb.y,
          stroke: 'rgba(203, 213, 225, 0.34)',
          'stroke-width': '1.3',
        })
      );
    });

    starsData.forEach((star) => {
      const g = svgEl('g', {
        class: 'star-node',
        tabindex: '0',
        role: 'button',
        'aria-label': `Select star ${star.name}`,
      });

      const halo = svgEl('circle', {
        class: 'star-halo',
        cx: star.x,
        cy: star.y,
        r: star.r * 2.5,
        fill: 'rgba(252, 211, 77, 0.25)',
        opacity: '0.35',
      });

      const core = svgEl('circle', {
        cx: star.x,
        cy: star.y,
        r: star.r.toFixed(2),
        fill: '#fef08a',
      });

      const label = svgEl('text', {
        class: 'star-label',
        x: star.x,
        y: star.y + star.r + 16,
        'text-anchor': 'middle',
      });
      label.textContent = star.name;

      const hit = svgEl('circle', {
        cx: star.x,
        cy: star.y,
        r: '24',
        fill: 'transparent',
      });

      g.appendChild(halo);
      g.appendChild(core);
      g.appendChild(label);
      g.appendChild(hit);
      g.addEventListener('click', () => selectStar(star.id));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectStar(star.id);
        }
      });

      dom.starsGroup.appendChild(g);
      starNodes.push({ g, halo, core, star });
    });

    selectStar(0);
  }

  function selectStar(id) {
    selectedId = id;
    const star = starsData.find((s) => s.id === id) || starsData[0];
    if (!star) return;

    dom.starCode.textContent = star.code;
    dom.starCoords.textContent = star.coords;
    dom.starName.textContent = star.name;
    dom.starMeaning.textContent = star.meaning;

    starNodes.forEach(({ g, halo, core, star: s }) => {
      const active = s.id === id;
      g.classList.toggle('is-selected', active);
      halo.setAttribute('r', String(active ? s.r * 3.8 : s.r * 2.4));
      halo.setAttribute('opacity', active ? '0.85' : '0.3');
      core.setAttribute('fill', active ? '#ffffff' : '#fef08a');
    });
  }

  const threeSky = {
    renderer: null,
    scene: null,
    camera: null,
    stars: null,
    init() {
      if (!window.THREE || !dom.threeSky) return;
      try {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        dom.threeSky.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, w / h, 1, 1200);
        camera.position.z = 360;

        const count = 420;
        const pos = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 900;
          pos[i * 3 + 1] = (Math.random() - 0.5) * 650;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 450;
          const warm = Math.random() > 0.65;
          colors[i * 3] = 1;
          colors[i * 3 + 1] = warm ? 0.92 : 0.96;
          colors[i * 3 + 2] = warm ? 0.72 : 1;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
          size: 2.3,
          transparent: true,
          opacity: 0.75,
          vertexColors: true,
        });
        const points = new THREE.Points(geo, mat);
        scene.add(points);

        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.stars = points;
      } catch (_) {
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
    update(dt) {
      if (!this.renderer || !this.stars) return;
      this.stars.rotation.y += dt * 0.015;
      const tx = (pointerX - 0.5) * 28;
      const ty = -(pointerY - 0.5) * 18;
      this.camera.position.x += (tx - this.camera.position.x) * 0.04;
      this.camera.position.y += (ty - this.camera.position.y) * 0.04;
      this.camera.lookAt(0, 0, 0);
      this.renderer.render(this.scene, this.camera);
    },
  };

  const skyFx = {
    ctx: dom.skyFx.getContext('2d'),
    w: 0,
    h: 0,
    meteors: [],
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      dom.skyFx.width = Math.floor(this.w * dpr);
      dom.skyFx.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    spawnMeteor() {
      this.meteors.push({
        x: this.w * (0.15 + Math.random() * 0.55),
        y: this.h * (0.05 + Math.random() * 0.25),
        vx: 460 + Math.random() * 220,
        vy: 180 + Math.random() * 140,
        life: 1.0,
      });
    },
    update(dt) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      for (let i = this.meteors.length - 1; i >= 0; i--) {
        const m = this.meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life -= dt * 1.1;
        if (m.life <= 0) {
          this.meteors.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
        grad.addColorStop(0, `rgba(254, 240, 138, ${m.life})`);
        grad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
        ctx.stroke();
      }
    },
  };

  let last = performance.now();
  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    threeSky.update(dt);
    skyFx.update(dt);
    requestAnimationFrame(tick);
  }

  function init() {
    generateConstellation();
    skyFx.resize();
    threeSky.init();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.nextStarBtn.addEventListener('click', () => {
      if (!starsData.length) return;
      selectStar((selectedId + 1) % starsData.length);
    });

    dom.newSkyBtn.addEventListener('click', generateConstellation);
    dom.shootingStarBtn.addEventListener('click', () => skyFx.spawnMeteor());

    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX / Math.max(window.innerWidth, 1);
      pointerY = e.clientY / Math.max(window.innerHeight, 1);
    });

    window.addEventListener('resize', () => {
      skyFx.resize();
      threeSky.resize();
    });

    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
