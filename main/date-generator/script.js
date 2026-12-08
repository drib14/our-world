(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const DATES = [
    {
      cat: 'outdoors',
      label: 'Outdoors',
      idea: 'A sunset picnic, strawberry drinks, and taking silly pictures together.',
      detail: 'Bring a cozy blanket, find an open spot with warm evening light, and save the goofy shots.',
    },
    {
      cat: 'sweet',
      label: 'Sweet & Food',
      idea: 'A bakery crawl to share three different pastries and rate them seriously.',
      detail: 'Half of each croissant or tart each—bonus points for strawberry or matcha finds, beh.',
    },
    {
      cat: 'cozy',
      label: 'Cozy',
      idea: 'A rainy-day blanket fort, warm noodles, and a favorite childhood movie marathon.',
      detail: 'Phones set aside on silent, extra pillows stacked high, and unlimited cuddles.',
    },
    {
      cat: 'playful',
      label: 'Playful',
      idea: 'An arcade afternoon where whoever loses the air hockey match buys ice cream.',
      detail: 'Photo booth strip required at the end—serious poses banned on the last frame.',
    },
    {
      cat: 'outdoors',
      label: 'Outdoors',
      idea: 'A slow morning walk at the botanical park with iced coffee in hand.',
      detail: 'Pick out flowers for each other and look for the quietest shaded bench to talk on.',
    },
    {
      cat: 'sweet',
      label: 'Sweet & Food',
      idea: 'Cooking a homemade dinner together from scratch with music playing in the kitchen.',
      detail: 'Taste-testing along the way is mandatory, even if we make a little mess.',
    },
    {
      cat: 'cozy',
      label: 'Cozy',
      idea: 'Bookstore browsing where we each secretly pick one small book or postcard for the other.',
      detail: 'Read our picks side by side over warm drinks right after.',
    },
    {
      cat: 'playful',
      label: 'Playful',
      idea: 'Painting tiny canvases or clay trinkets together without following any tutorials.',
      detail: 'Swap canvases every ten minutes or gift each other the finished piece, beh.',
    },
    {
      cat: 'outdoors',
      label: 'Outdoors',
      idea: 'Stargazing on a quiet evening with warm hoodies, snacks, and a shared playlist.',
      detail: 'Try spotting Constellation Shien before finding the actual constellations.',
    },
    {
      cat: 'sweet',
      label: 'Sweet & Food',
      idea: 'A late-night dessert run just for fries, sundaes, and singing in the car.',
      detail: 'Zero rush, windows cracked slightly, and taking the scenic way back.',
    },
    {
      cat: 'cozy',
      label: 'Cozy',
      idea: 'An at-home spa and skincare night with face masks, tea, and gentle massages.',
      detail: 'Extra shoulder rub included for Shien after a long week.',
    },
    {
      cat: 'playful',
      label: 'Playful',
      idea: 'A mini museum or aquarium visit followed by inventing dramatic backstories for everything we see.',
      detail: 'Hold hands through the quiet galleries and snap candid shots.',
    },
    {
      cat: 'outdoors',
      label: 'Outdoors',
      idea: 'Catching an early morning sunrise with warm pandesal or pastries and sleepy hugs.',
      detail: 'Worth waking up early just to watch the morning light hit your face, beh.',
    },
    {
      cat: 'sweet',
      label: 'Sweet & Food',
      idea: 'A blind taste-test snack night with five favorite treats and five brand-new ones.',
      detail: 'Score each snack together and crown an official Drib & Shien favorite.',
    },
  ];

  const WHEEL_COLORS = [
    '#f4d58d',
    '#edd2c0',
    '#d9e2cb',
    '#f6e4bc',
    '#e4c9c3',
    '#d4ded6',
    '#f0cb83',
    '#e9dfd0',
  ];

  const WHEEL_LABELS = ['Picnic', 'Sweets', 'Cozy', 'Photos', 'Walk', 'Cafe', 'Stars', 'Crafts'];

  const dom = {
    wheel: document.getElementById('date-wheel'),
    segments: document.getElementById('wheel-segments'),
    spinBtn: document.getElementById('spin-btn'),
    anotherBtn: document.getElementById('another-date-btn'),
    dateCategory: document.getElementById('date-category'),
    dateIdea: document.getElementById('date-idea'),
    dateDetail: document.getElementById('date-detail'),
    filterBtns: document.querySelectorAll('.filter-btn'),
  };

  let currentCat = 'all';
  let currentRotation = 0;
  let lastIdea = '';
  let spinning = false;

  function buildWheel() {
    const cx = 160;
    const cy = 160;
    const r = 152;
    const n = WHEEL_COLORS.length;
    const slice = (Math.PI * 2) / n;

    for (let i = 0; i < n; i++) {
      const a0 = i * slice - Math.PI / 2;
      const a1 = (i + 1) * slice - Math.PI / 2;
      const x1 = cx + Math.cos(a0) * r;
      const y1 = cy + Math.sin(a0) * r;
      const x2 = cx + Math.cos(a1) * r;
      const y2 = cy + Math.sin(a1) * r;

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute(
        'd',
        `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
      );
      path.setAttribute('fill', WHEEL_COLORS[i]);
      path.setAttribute('stroke', '#2f261f');
      path.setAttribute('stroke-width', '1.4');
      dom.segments.appendChild(path);

      const midAngle = (a0 + a1) / 2;
      const lx = cx + Math.cos(midAngle) * (r * 0.64);
      const ly = cy + Math.sin(midAngle) * (r * 0.64);
      const txt = document.createElementNS(SVG_NS, 'text');
      txt.setAttribute('x', lx.toFixed(1));
      txt.setAttribute('y', ly.toFixed(1));
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('dominant-baseline', 'middle');
      txt.setAttribute('font-family', 'Fraunces, Georgia, serif');
      txt.setAttribute('font-size', '12.5');
      txt.setAttribute('fill', '#241f1a');
      txt.setAttribute(
        'transform',
        `rotate(${((midAngle * 180) / Math.PI + 90).toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`
      );
      txt.textContent = WHEEL_LABELS[i];
      dom.segments.appendChild(txt);
    }
  }

  function pickDateItem(preferFirst = false) {
    const pool =
      currentCat === 'all' ? DATES : DATES.filter((d) => d.cat === currentCat);
    if (preferFirst && pool.length) return pool[0];

    let chosen = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1) {
      let guard = 0;
      while (chosen.idea === lastIdea && guard < 10) {
        chosen = pool[Math.floor(Math.random() * pool.length)];
        guard++;
      }
    }
    return chosen;
  }

  function showDate(item) {
    lastIdea = item.idea;
    dom.dateCategory.textContent = item.label;
    dom.dateIdea.textContent = item.idea;
    dom.dateDetail.textContent = item.detail;
  }

  function spinForDate() {
    if (spinning) return;
    spinning = true;
    const extraTurns = 720 + Math.floor(Math.random() * 540);
    currentRotation += extraTurns;
    dom.wheel.style.transform = `rotate(${currentRotation}deg)`;

    const picked = pickDateItem(false);
    setTimeout(() => {
      showDate(picked);
      spinning = false;
    }, 850);
  }

  function init() {
    buildWheel();
    showDate(pickDateItem(true));

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.spinBtn.addEventListener('click', spinForDate);
    dom.anotherBtn.addEventListener('click', spinForDate);

    dom.filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCat = btn.dataset.cat;
        dom.filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        spinForDate();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
