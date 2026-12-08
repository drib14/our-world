(() => {
  'use strict';

  const REEL_GRAMMARS = [
    {
      start: '$lead $detail',
      lead: 'The way you | Seeing you | Hearing how you | Just watching you',
      detail: 'laugh over tiny things | light up when excited | listen with so much patience | smile mid-sentence | bring calm into noisy days | tilt your head when thinking | care about little details | shine without even trying',
    },
    {
      start: '$verb $impact',
      verb: 'makes',
      impact: 'ordinary afternoons feel golden | my entire mood turn bright in seconds | me feel like the luckiest person alive | every quiet hour feel worth keeping | me fall harder every single time | every room feel softer and warmer | even tired evenings feel safe and gentle',
    },
    {
      start: '— $tag',
      tag: 'and honestly, I am endlessly smitten, beh. | never stop being this wonderful, beh. | you hold my whole heart, beh. | 10 out of 10 cutest girl confirmed, beh. | and Drib adores every piece of you, beh. | thank you for being my favorite view, beh. | always yours, beh.',
    },
  ];

  const dom = {
    windows: [
      document.getElementById('reel-0'),
      document.getElementById('reel-1'),
      document.getElementById('reel-2'),
    ],
    combinedLine: document.getElementById('combined-line'),
    spinBtn: document.getElementById('spin-btn'),
  };

  let spinning = false;
  let currentParts = ['', '', ''];

  function generateParts() {
    return REEL_GRAMMARS.map((rules, idx) => {
      const txt = window.BehGen.expandGrammar(rules);
      return idx === 0 ? window.BehGen.capitalizeFirst(txt) : txt;
    });
  }

  function renderParts(parts) {
    currentParts = parts;
    parts.forEach((text, col) => {
      dom.windows[col].textContent = text;
    });
    dom.combinedLine.textContent = `${parts[0]} ${parts[1]} ${parts[2]}`;
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    dom.spinBtn.disabled = true;

    const finalParts = generateParts();
    const durations = [360, 540, 720];
    let finished = 0;

    [0, 1, 2].forEach((col) => {
      const winEl = dom.windows[col];
      winEl.classList.add('is-spinning');
      const timer = setInterval(() => {
        winEl.textContent = window.BehGen.expandGrammar(REEL_GRAMMARS[col]);
      }, 70);

      setTimeout(() => {
        clearInterval(timer);
        winEl.textContent = finalParts[col];
        winEl.classList.remove('is-spinning');
        finished++;
        if (finished === 3) {
          renderParts(finalParts);
          spinning = false;
          dom.spinBtn.disabled = false;
        }
      }, durations[col]);
    });
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    renderParts(generateParts());
    dom.spinBtn.addEventListener('click', spin);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
