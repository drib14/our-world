(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const STARS = [
    {
      id: 0,
      code: 'SHN-01',
      name: 'First Smile',
      coords: 'RA 08h 14m · MAG 1.1',
      x: 112,
      y: 256,
      r: 5.5,
      meaning:
        'Named for the moment you smiled and made everything around you feel instantly lighter, Shien. Even in a sky full of billions of stars, this one stays brightest.',
    },
    {
      id: 1,
      code: 'SHN-02',
      name: 'Beh’s Laugh',
      coords: 'RA 10h 02m · MAG 1.4',
      x: 196,
      y: 174,
      r: 6.2,
      meaning:
        'A warm golden star dedicated to your laugh—especially the genuine, unguarded one that shows up over silly jokes and makes my whole week.',
    },
    {
      id: 2,
      code: 'SHN-03',
      name: 'Quiet Kindness',
      coords: 'RA 11h 45m · MAG 1.8',
      x: 248,
      y: 266,
      r: 5.0,
      meaning:
        'For all the gentle things you notice and care about without ever asking for praise. Your heart makes the world softer just by being in it.',
    },
    {
      id: 3,
      code: 'SHN-04',
      name: 'Heart Core',
      coords: 'RA 13h 20m · MAG 0.8',
      x: 326,
      y: 194,
      r: 7.4,
      meaning:
        'The anchor star at the center of Constellation Shien. No matter how far apart or busy a day feels, everything in this sky orbits around how loved you are, beh.',
    },
    {
      id: 4,
      code: 'SHN-05',
      name: 'Late Night Peace',
      coords: 'RA 15h 11m · MAG 1.6',
      x: 378,
      y: 108,
      r: 5.2,
      meaning:
        'Dedicated to our quiet late-night talks when the rest of the world is asleep and every worry gets a little easier to carry together.',
    },
    {
      id: 5,
      code: 'SHN-06',
      name: 'Golden Hour',
      coords: 'RA 17h 04m · MAG 1.3',
      x: 454,
      y: 176,
      r: 6.0,
      meaning:
        'Named after the soft evening glow that always reminds me of sunset walks, strawberry drinks, and taking silly pictures together.',
    },
    {
      id: 6,
      code: 'SHN-07',
      name: 'Gentle Strength',
      coords: 'RA 18h 38m · MAG 1.5',
      x: 526,
      y: 132,
      r: 5.4,
      meaning:
        'For how bravely you keep showing up even on tiring days, Shien. I am endlessly proud of who you are and everything you are becoming.',
    },
    {
      id: 7,
      code: 'SHN-08',
      name: 'Warm Embrace',
      coords: 'RA 20h 19m · MAG 1.7',
      x: 472,
      y: 282,
      r: 5.2,
      meaning:
        'A cozy star standing in for every long hug waiting for you whenever your battery runs low, beh.',
    },
    {
      id: 8,
      code: 'SHN-09',
      name: 'Always Tomorrow',
      coords: 'RA 22h 06m · MAG 1.2',
      x: 356,
      y: 318,
      r: 5.8,
      meaning:
        'For every memory we have not made yet—all the ordinary mornings, inside jokes, and quiet years still ahead for Drib and Shien.',
    },
  ];

  // Constellation edges connecting the stars gracefully
  const EDGES = [
    [0, 1],
    [1, 2],
    [2, 3],
    [1, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [3, 5],
    [5, 7],
    [7, 8],
    [8, 2],
    [8, 3],
  ];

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
    shootingStarBtn: document.getElementById('shooting-star-btn'),
  };

  let selectedId = 3; // Start on Heart Core
  let pointerX = 0.5;
  let pointerY = 0.5;
  const starNodes = [];

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function buildConstellation() {
    EDGES.forEach(([a, b]) => {
      const sa = STARS[a];
      const sb = STARS[b];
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

    STARS.forEach((star) => {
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
        r: star.r,
        fill: '#fef08a',
      });

      const label = svgEl('text', {
        class: 'star-label',
        x: star.x,
        y: star.y + star.r + 16,
        'text-anchor': 'middle',
      });
      label.textContent = star.name;

      // Invisible bigger click target
      const hit = svgEl('circle', {
        cx: star.x,
        cy: star.y,
        r: '22',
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
  }

  function selectStar(id) {
    selectedId = id;
    const star = STARS.find((s) => s.id === id) || STARS[0];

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

  // Three.js Background Starfield + Shooting Stars on 2D Canvas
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
    buildConstellation();
    selectStar(3);
    skyFx.resize();
    threeSky.init();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.nextStarBtn.addEventListener('click', () => {
      const next = (selectedId + 1) % STARS.length;
      selectStar(next);
    });

    dom.shootingStarBtn.addEventListener('click', () => {
      skyFx.spawnMeteor();
    });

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
