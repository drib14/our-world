(() => {
  'use strict';

  const REELS = [
    [
      'The way you laugh over tiny things',
      'Every time your eyes light up',
      'The quiet kindness in your voice',
      'Watching you focus on what you care about',
      'The softness you carry everywhere',
      'Even your sleepy morning voice',
      'That cute little smile you try to hide',
      'How genuinely you listen',
      'The effortless warmth you bring',
      'Simply sitting beside you',
    ],
    [
      'makes an ordinary afternoon feel special',
      'turns my whole mood around in seconds',
      'makes me feel like the luckiest person alive',
      'reminds me why I adore you endlessly',
      'makes every room softer and brighter',
      'catches my heart completely off guard',
      'proves nobody in the world compares to you',
      'turns simple days into favorite memories',
      'makes me want to hold you even closer',
      'feels like the safest warmth on earth',
    ],
    [
      '—and honestly, I am obsessed with you, beh.',
      '—never stop being this wonderful, Shien.',
      '—you have my whole heart, beh.',
      '—yes, even when you are acting shy.',
      '—and Drib falls harder every single day.',
      '—you are genuinely one in a million, Shien.',
      '—10/10 cutest girl confirmed.',
      '—and I hope you never doubt that, beh.',
      '—thank you for shining so brightly.',
      '—always yours, no exceptions.',
    ],
  ];

  const dom = {
    windows: [
      document.getElementById('reel-0'),
      document.getElementById('reel-1'),
      document.getElementById('reel-2'),
    ],
    holdBtns: document.querySelectorAll('.hold-btn'),
    combinedLine: document.getElementById('combined-line'),
    spinBtn: document.getElementById('spin-btn'),
  };

  const state = {
    indices: [0, 0, 0],
    held: [false, false, false],
    spinning: false,
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderCombo() {
    const parts = state.indices.map((idx, col) => REELS[col][idx]);
    parts.forEach((text, col) => {
      dom.windows[col].textContent = text;
    });
    dom.combinedLine.textContent = `${parts[0]} ${parts[1]} ${parts[2]}`;
  }

  function spin() {
    if (state.spinning) return;
    if (state.held.every(Boolean)) {
      // Release holds if all 3 are locked so spin does something playful
      state.held = [false, false, false];
      updateHoldButtons();
    }

    state.spinning = true;
    dom.spinBtn.disabled = true;

    const target = state.indices.map((cur, col) => {
      if (state.held[col]) return cur;
      let next;
      do {
        next = Math.floor(Math.random() * REELS[col].length);
      } while (next === cur && REELS[col].length > 1);
      return next;
    });

    const durations = [380, 560, 740];
    let finished = 0;

    [0, 1, 2].forEach((col) => {
      if (state.held[col]) {
        finished++;
        if (finished === 3) finishSpin();
        return;
      }

      const winEl = dom.windows[col];
      winEl.classList.add('is-spinning');
      const interval = setInterval(() => {
        const tempIdx = Math.floor(Math.random() * REELS[col].length);
        winEl.textContent = REELS[col][tempIdx];
      }, 65);

      setTimeout(() => {
        clearInterval(interval);
        state.indices[col] = target[col];
        winEl.textContent = REELS[col][target[col]];
        winEl.classList.remove('is-spinning');
        finished++;
        if (finished === 3) finishSpin();
      }, durations[col]);
    });
  }

  function finishSpin() {
    renderCombo();
    state.spinning = false;
    dom.spinBtn.disabled = false;
  }

  function updateHoldButtons() {
    dom.holdBtns.forEach((btn) => {
      const col = Number(btn.dataset.reel);
      const isHeld = state.held[col];
      btn.classList.toggle('is-held', isHeld);
      btn.setAttribute('aria-pressed', String(isHeld));
      btn.innerHTML = `<i data-lucide="${isHeld ? 'lock' : 'lock-open'}" aria-hidden="true"></i><span>${isHeld ? 'Held' : 'Hold'}</span>`;
      dom.windows[col].classList.toggle('is-locked', isHeld);
    });
    refreshIcons();
  }

  function init() {
    state.indices = REELS.map((list) => Math.floor(Math.random() * list.length));
    renderCombo();
    refreshIcons();

    dom.spinBtn.addEventListener('click', spin);

    dom.holdBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.spinning) return;
        const col = Number(btn.dataset.reel);
        state.held[col] = !state.held[col];
        updateHoldButtons();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
