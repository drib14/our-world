(() => {
  'use strict';

  const FORTUNE_RULES = {
    start: '$lead $promise, beh.',
    lead: 'Something small and unexpected | A quiet moment this afternoon | Good news on its way | One warm laugh before tonight | A sweet surprise waiting nearby',
    promise: 'will brighten your whole mood | will remind you how deeply loved you are | will turn an ordinary hour into a favorite | will make everything feel softer | will leave you smiling twice',
  };

  const OMEN_RULES = {
    start: '$omen',
    omen: 'An extra-long hug from Drib | Warm tea or your favorite drink | Silly pictures together soon | Golden afternoon light | A spontaneous sweet message | Cozy blankets tonight | Two favorite songs in a row',
  };

  const dom = {
    cookieBtn: document.getElementById('cookie-btn'),
    cookieHint: document.getElementById('cookie-hint'),
    fortuneSlip: document.getElementById('fortune-slip'),
    fortuneKicker: document.getElementById('fortune-kicker'),
    fortuneMessage: document.getElementById('fortune-message'),
    fortuneAdvice: document.getElementById('fortune-advice'),
    luckyNumbers: document.getElementById('lucky-numbers'),
    luckyOmen: document.getElementById('lucky-omen'),
    fortuneActions: document.getElementById('fortune-actions'),
    anotherBtn: document.getElementById('another-btn'),
  };

  let isCracked = false;
  let crackCount = 0;

  function makeLuckyNumbers(seedVal) {
    const rng = window.BehGen.createRng(seedVal);
    const nums = new Set();
    while (nums.size < 4) {
      nums.add(rng.int(1, 49));
    }
    return Array.from(nums)
      .sort((a, b) => a - b)
      .join(' · ');
  }

  async function crackCookie(useDaily) {
    crackCount++;
    const currentCrack = crackCount;
    const { daySeed } = window.BehGen.getLocalDayInfo();
    const seed = useDaily ? daySeed : null;

    dom.cookieBtn.classList.add('is-cracked');
    dom.cookieHint.textContent = 'From Drib to beh, with luck.';
    dom.fortuneKicker.textContent = useDaily ? 'TODAY’S FORTUNE' : 'FRESH FORTUNE';
    dom.fortuneMessage.textContent = window.BehGen.expandGrammar(FORTUNE_RULES, seed);
    dom.luckyOmen.textContent = window.BehGen.expandGrammar(OMEN_RULES, seed ? seed + 7 : null);
    dom.luckyNumbers.textContent = makeLuckyNumbers(seed ? seed + 33 : Math.floor(Math.random() * 99999));
    dom.fortuneAdvice.hidden = true;

    dom.fortuneSlip.classList.remove('is-hidden');
    dom.fortuneActions.classList.remove('is-hidden');
    isCracked = true;

    // Fetch live open-source advice slip without API key
    const slip = await window.BehGen.fetchOpenAdvice();
    if (currentCrack === crackCount && slip) {
      dom.fortuneAdvice.textContent = `“${slip}”`;
      dom.fortuneAdvice.hidden = false;
    }
  }

  function crackAnother() {
    dom.cookieBtn.classList.remove('is-cracked');
    dom.fortuneSlip.classList.add('is-hidden');
    setTimeout(() => {
      crackCookie(false);
    }, 240);
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.cookieBtn.addEventListener('click', () => {
      if (!isCracked) crackCookie(true);
      else crackAnother();
    });

    dom.anotherBtn.addEventListener('click', crackAnother);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
