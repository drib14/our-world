(() => {
  'use strict';

  const FORTUNES = [
    {
      text: 'Something small and unexpected will make you smile twice today, beh.',
      omen: 'An extra sweet message from Drib',
    },
    {
      text: 'Good news is quietly making its way toward you—stay patient and keep being kind to yourself, Shien.',
      omen: 'Warm tea or your favorite drink',
    },
    {
      text: 'Someone who adores you is already thinking about how to make your evening softer.',
      omen: '100% chance of forehead kisses later',
    },
    {
      text: 'Whatever felt heavy yesterday will feel half as loud by tonight, beh.',
      omen: 'A long, unhurried hug',
    },
    {
      text: 'A silly moment you almost forgot will turn into your favorite laugh this week.',
      omen: 'Silly pictures together soon',
    },
    {
      text: 'Your effort is planting seeds you cannot fully see yet—keep going, Shien.',
      omen: 'Golden afternoon sunlight',
    },
    {
      text: 'Today rewards slowing down for five quiet minutes and letting yourself breathe.',
      omen: 'Cozy blankets tonight',
    },
    {
      text: 'The person cheering the loudest for you (Drib) has zero plans of ever stopping.',
      omen: 'A random snack craving fulfilled',
    },
    {
      text: 'A sweet surprise is hiding in an ordinary day—watch for the little details, beh.',
      omen: 'Two songs in a row you love',
    },
    {
      text: 'Even on sleepy mornings, you carry a glow that makes people glad you walked in.',
      omen: 'Compliments coming your way',
    },
    {
      text: 'You are closer to one of your quiet wishes than you think, Shien.',
      omen: 'Peaceful sleep tonight',
    },
    {
      text: 'Happiness will find you through a good meal, a warm laugh, and someone holding your hand.',
      omen: 'Strawberry drinks on a sunny day',
    },
  ];

  const dom = {
    cookieBtn: document.getElementById('cookie-btn'),
    cookieHint: document.getElementById('cookie-hint'),
    fortuneSlip: document.getElementById('fortune-slip'),
    fortuneKicker: document.getElementById('fortune-kicker'),
    fortuneMessage: document.getElementById('fortune-message'),
    luckyNumbers: document.getElementById('lucky-numbers'),
    luckyOmen: document.getElementById('lucky-omen'),
    fortuneActions: document.getElementById('fortune-actions'),
    anotherBtn: document.getElementById('another-btn'),
  };

  let isCracked = false;
  let lastIndex = -1;

  function getDailySeedIndex() {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return Math.abs(day) % FORTUNES.length;
  }

  function makeLuckyNumbers(seedVal) {
    let s = (seedVal + 17) * 9301 + 49297;
    const nums = new Set();
    while (nums.size < 4) {
      s = (s * 9301 + 49297) % 233280;
      nums.add(1 + (s % 49));
    }
    return Array.from(nums).sort((a, b) => a - b).join(' · ');
  }

  function crackCookie(useDaily) {
    let idx;
    if (useDaily) {
      idx = getDailySeedIndex();
    } else {
      do {
        idx = Math.floor(Math.random() * FORTUNES.length);
      } while (idx === lastIndex && FORTUNES.length > 1);
    }
    lastIndex = idx;
    const item = FORTUNES[idx];

    dom.cookieBtn.classList.add('is-cracked');
    dom.cookieHint.textContent = 'From Drib to beh, with luck.';
    dom.fortuneKicker.textContent = useDaily ? 'TODAY’S FORTUNE' : 'BONUS FORTUNE';
    dom.fortuneMessage.textContent = item.text;
    dom.luckyOmen.textContent = item.omen;
    dom.luckyNumbers.textContent = makeLuckyNumbers(
      useDaily ? getDailySeedIndex() + 100 : Math.floor(Math.random() * 9000)
    );

    dom.fortuneSlip.classList.remove('is-hidden');
    dom.fortuneActions.classList.remove('is-hidden');
    isCracked = true;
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
      if (!isCracked) {
        crackCookie(true);
      } else {
        crackAnother();
      }
    });

    dom.anotherBtn.addEventListener('click', crackAnother);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
