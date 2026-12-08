(() => {
  'use strict';

  const CAPSULES = [
    {
      color: '#e9b2c1',
      type: 'Love Coupon',
      title: 'Unlimited Forehead Kisses',
      text: 'Redeemable by Shien anytime—zero expiration date, zero limits, delivered immediately by Drib.',
    },
    {
      color: '#f4d478',
      type: 'Sweet Promise',
      title: 'Always On Your Team',
      text: 'No matter how loud or messy a day gets, beh, I promise to listen first, hold your hand, and stand right beside you.',
    },
    {
      color: '#b7d2b5',
      type: 'Love Coupon',
      title: 'Surprise Craving Run',
      text: 'Good for one drink, dessert, or midnight snack of your choice—just say the word, Shien.',
    },
    {
      color: '#f3c497',
      type: 'Secret Dare',
      title: 'One-Emoji Check-In',
      text: 'Send Drib a single cute emoji right now to claim a spontaneous voice note or extra-sweet compliment.',
    },
    {
      color: '#c8c1df',
      type: 'Gentle Reminder',
      title: 'You Are Enough, Beh',
      text: 'You do not have to earn rest or affection by doing more. You are deeply loved simply for being you, Shien.',
    },
    {
      color: '#e9b2c1',
      type: 'Love Coupon',
      title: 'Movie Pick Veto Power',
      text: 'Next movie night, you pick whatever we watch—even if we have already seen it three times, beh.',
    },
    {
      color: '#f4d478',
      type: 'Little Memory',
      title: 'My Favorite View',
      text: 'Truth inside this capsule: watching you get happy over small things will never stop being my favorite sight.',
    },
    {
      color: '#b7d2b5',
      type: 'Love Coupon',
      title: 'Five-Minute Shoulder Massage',
      text: 'Present this capsule whenever your neck or back feels tired after studying or working, Shien.',
    },
    {
      color: '#f3c497',
      type: 'Sweet Promise',
      title: 'More Silly Photos Ahead',
      text: 'I promise we are going to keep filling albums with goofy selfies, sunset walks, and ordinary days turned golden.',
    },
    {
      color: '#c8c1df',
      type: 'Mystery Note',
      title: '100% Smitten',
      text: 'Just in case nobody told you yet today, beh: you are breathtaking, kind-hearted, and endlessly special to me.',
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

  let remainingIndices = CAPSULES.map((_, i) => i);
  const openedHistory = [];
  let busy = false;

  function showCapsule(item) {
    dom.capTop.style.background = item.color;
    dom.capsuleType.textContent = item.type;
    dom.capsuleTitle.textContent = item.title;
    dom.capsuleText.textContent = item.text;
    dom.capsuleCard.classList.add('is-opened');
  }

  function addHistoryDot(item) {
    openedHistory.push(item);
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

    if (remainingIndices.length === 0) {
      remainingIndices = CAPSULES.map((_, i) => i);
    }
    const pickPos = Math.floor(Math.random() * remainingIndices.length);
    const chosenIndex = remainingIndices.splice(pickPos, 1)[0];
    const item = CAPSULES[chosenIndex];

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
    dom.dispenseBtn.addEventListener('click', dispense);
    dom.dispenserSvg.addEventListener('click', dispense);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
