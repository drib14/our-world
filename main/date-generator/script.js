(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const DATE_VIBES = [
    {
      label: 'Outdoors',
      rules: {
        start: '$setting, $treat, and $moment together.',
        setting: 'A sunset picnic | A slow botanical park stroll | Stargazing on a quiet blanket | Catching an early sunrise walk | An evening lakeside bench sit',
        treat: 'strawberry drinks | iced lattes | warm pastries | shared milk tea | cold fruit smoothies',
        moment: 'taking silly pictures | trading favorite songs | holding hands without checking the clock | laughing at cloudy shapes',
      },
      detailRules: {
        start: 'Bring $prop and $extra, beh.',
        prop: 'a cozy blanket | an extra hoodie | a disposable or phone camera',
        extra: 'save the goofiest shots at the end | let the evening stretch slowly | take the scenic route back',
      },
    },
    {
      label: 'Sweet & Food',
      rules: {
        start: '$activity with $treat, and $moment.',
        activity: 'A neighborhood bakery crawl | Cooking homemade pasta from scratch | A blind snack taste-test night | A late-night dessert run | A quiet corner cafe date',
        treat: 'strawberry shortcake | warm croissants | two scoops of ice cream | cinnamon pastries | hot chocolate',
        moment: 'splitting everything fifty-fifty | rating every bite like strict judges | singing along in the kitchen | letting beh pick the final treat',
      },
      detailRules: {
        start: 'Zero rush today, beh — $extra.',
        extra: 'taste-testing along the way is mandatory | whoever picks the best bite wins a hug | calories officially do not count on Drib & beh dates',
      },
    },
    {
      label: 'Cozy',
      rules: {
        start: '$setting, $treat, and $moment.',
        setting: 'A rainy-day blanket fort | A quiet bookstore wander | An at-home face mask and spa night | A lazy Sunday living room campout',
        treat: 'warm ramen bowls | spiced tea | homemade popcorn | freshly baked cookies',
        moment: 'a favorite movie marathon | reading side by side in comfort | talking until we get sleepy | extra shoulder massages for beh',
      },
      detailRules: {
        start: 'Phones set aside on silent, $extra.',
        extra: 'extra pillows stacked high, beh | unlimited cuddles included | no plans except resting together',
      },
    },
    {
      label: 'Playful',
      rules: {
        start: '$activity, $treat, and $moment.',
        activity: 'An arcade rematch | Painting mini canvases side by side | A mini aquarium or museum wander | A classic photo booth strip hunt',
        treat: 'berry milkshakes | crispy fries | sweet iced tea | shared sundaes',
        moment: 'serious poses strictly banned on the last frame | loser buys snacks and gives a long hug | inventing dramatic backstories for everything we see',
      },
      detailRules: {
        start: 'Only one rule, beh: $extra.',
        extra: 'have fun and do not hold back on silly ideas | collect at least one tiny keepsake from today | smile wide for the photo booth',
      },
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
  };

  let currentRotation = 0;
  let spinning = false;
  let skyNote = '';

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

  function generateDate(firstLoad = false) {
    if (firstLoad) {
      dom.dateCategory.textContent = 'OUTDOORS';
      dom.dateIdea.textContent = 'A sunset picnic, strawberry drinks, and taking silly pictures together.';
      dom.dateDetail.textContent = 'Bring a cozy blanket, find warm evening light, and save the goofy shots, beh.';
      return;
    }

    const rng = window.BehGen.createRng();
    const vibe = rng.pick(DATE_VIBES);
    dom.dateCategory.textContent = vibe.label;
    dom.dateIdea.textContent = window.BehGen.capitalizeFirst(
      window.BehGen.expandGrammar(vibe.rules)
    );
    const detailText = window.BehGen.expandGrammar(vibe.detailRules);
    dom.dateDetail.textContent = skyNote ? `${detailText} (${skyNote})` : detailText;
  }

  function spinForDate() {
    if (spinning) return;
    spinning = true;
    const rng = window.BehGen.createRng();
    const extraTurns = 720 + rng.int(60, 540);
    currentRotation += extraTurns;
    dom.wheel.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
      generateDate(false);
      spinning = false;
    }, 850);
  }

  async function init() {
    buildWheel();
    generateDate(true);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.spinBtn.addEventListener('click', spinForDate);
    dom.anotherBtn.addEventListener('click', spinForDate);

    const sky = await window.BehGen.fetchOpenSky();
    if (sky) {
      skyNote = `Today’s sky: ${sky.label.toLowerCase()}, ${sky.temp}°C`;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
