(() => {
  'use strict';

  const CAPSULE_ARCHETYPES = [
    {
      color: '#e9b2c1',
      type: 'Love Coupon',
      titleRules: {
        start: '$qty $reward',
        qty: 'Unlimited | One Free | Anytime | Priority',
        reward: 'Forehead Kisses | Shoulder Massage | Craving Delivery | Movie Pick Veto | Tight Bear Hug',
      },
      textRules: {
        start: 'Redeemable by beh $timing — $note.',
        timing: 'anytime you want | whenever today feels long | right away on your signal',
        note: 'zero expiry and zero excuses, delivered promptly by Drib | no questions asked, beh | valid forever with interest',
      },
    },
    {
      color: '#f4d478',
      type: 'Sweet Promise',
      titleRules: {
        start: '$prefix $theme',
        prefix: 'Always | Steady | Quietly | Forever',
        theme: 'On Your Team | Holding Your Hand | Cheering For You | Waiting With Warmth',
      },
      textRules: {
        start: 'No matter $situation, beh, I promise $vow.',
        situation: 'how busy the week gets | how tired your heart feels | what tomorrow brings',
        vow: 'to listen first and keep you warm | to stay in your corner through every high and low | to keep making ordinary days feel golden together',
      },
    },
    {
      color: '#b7d2b5',
      type: 'Secret Dare',
      titleRules: {
        start: '$kind Dare',
        kind: 'Tiny Sweet | Cozy Check-In | Selfie | Hug Debt',
      },
      textRules: {
        start: '$prompt right now, beh — $reward.',
        prompt: 'Send Drib one cute emoji | Text Drib your current snack craving | Drop one goofy selfie whenever you feel like it',
        reward: 'instant compliment and hug voucher unlocked | bonus affection delivered immediately | redeemable for one extra kiss next meetup',
      },
    },
    {
      color: '#c8c1df',
      type: 'Gentle Reminder',
      titleRules: {
        start: '$tone For Beh',
        tone: 'Soft Truth | Quiet Note | Love Check-In | Heart Memo',
      },
      textRules: {
        start: 'Just in case nobody reminded you yet today, beh: $truth.',
        truth: 'you are deeply cherished without needing to prove a thing | resting is allowed and you are doing wonderfully | you make Drib proud every single day simply by being you',
      },
    },
  ];

  const dom = {
    dispenserSvg: document.getElementById('dispenser-svg'),
    dispenseBtn: document.getElementById('dispense-btn'),
    capsuleCard: document.getElementById('capsule-card'),
    capTop: document.getElementById('cap-top'),
    capsuleType: document.getElementById('capsule-type'),
    capsuleTitle: document.getElementById('capsule-title'),
    capsuleText: document.getElementById('capsule-text'),
    openedShelf: document.getElementById('opened-shelf'),
    shelfDots: document.getElementById('shelf-dots'),
  };

  let busy = false;

  function buildDynamicCapsule() {
    const rng = window.BehGen.createRng();
    const arch = rng.pick(CAPSULE_ARCHETYPES);
    return {
      color: arch.color,
      type: arch.type,
      title: window.BehGen.expandGrammar(arch.titleRules),
      text: window.BehGen.expandGrammar(arch.textRules),
    };
  }

  function showCapsule(item) {
    dom.capTop.style.background = item.color;
    dom.capsuleType.textContent = item.type;
    dom.capsuleTitle.textContent = item.title;
    dom.capsuleText.textContent = item.text;
    dom.capsuleCard.classList.add('is-opened');
  }

  function addHistoryDot(item) {
    dom.openedShelf.hidden = false;
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'shelf-dot';
    dot.style.background = item.color;
    dot.title = item.title;
    dot.setAttribute('aria-label', `Reopen capsule: ${item.title}`);
    dot.addEventListener('click', () => showCapsule(item));
    dom.shelfDots.appendChild(dot);
  }

  function dispense() {
    if (busy) return;
    busy = true;
    const item = buildDynamicCapsule();

    dom.dispenserSvg.classList.add('is-shaking');
    dom.capsuleCard.classList.add('is-popping');

    setTimeout(() => {
      dom.dispenserSvg.classList.remove('is-shaking');
      dom.capsuleCard.classList.remove('is-popping');
      showCapsule(item);
      addHistoryDot(item);
      busy = false;
    }, 430);
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // Auto-generate and open first mystery capsule on load
    const first = buildDynamicCapsule();
    showCapsule(first);
    addHistoryDot(first);

    dom.dispenseBtn.addEventListener('click', dispense);
    dom.dispenserSvg.addEventListener('click', dispense);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
