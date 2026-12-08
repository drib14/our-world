(() => {
  'use strict';

  const MOODS = [
    {
      id: 'tired',
      label: 'Tired',
      icon: 'battery-low',
      tip: 'Small check-in: drink a glass of water, drop your shoulders, and give yourself permission to rest, beh.',
      notes: [
        'You have been carrying so much without complaining, Shien. You do not need to be productive every hour of the day—resting is part of taking care of the girl I love.',
        'If your eyelids feel heavy, let everything wait until tomorrow, beh. Right now the only job you have is getting comfortable and letting yourself recharge.',
        'Even when you are running on low battery, you are still doing your best—and I am so proud of you, beh.'
      ],
    },
    {
      id: 'overwhelmed',
      label: 'Overwhelmed',
      icon: 'cloud-rain',
      tip: 'Try one slow inhale for four seconds, hold for four, and breathe out softly. One thing at a time.',
      notes: [
        'Beh, when everything feels loud all at once, step back for five quiet minutes. You do not have to solve the whole week tonight—just the very next tiny step.',
        'I wish I could sit beside you and take half your to-do list off your shoulders, Shien. Lean on me whenever things feel too crowded.',
        'Nothing happening today changes how deeply loved, capable, and safe you are with me.'
      ],
    },
    {
      id: 'missing',
      label: 'Missing you',
      icon: 'heart',
      tip: 'Close your eyes for a second and picture the tightest, warmest hug waiting for you.',
      notes: [
        'I miss you too, beh—probably way more than I let on during the day. Every quiet pause makes me wish I could just reach over and hold your hand.',
        'Distance and busy hours are annoying, Shien, because my favorite place in the world is right next to you.',
        'Sending you a hundred tiny hugs right now, beh. Count down with me until the next time we see each other.'
      ],
    },
    {
      id: 'sad',
      label: 'Down or Sad',
      icon: 'cloud',
      tip: 'You never have to force a smile for me. It is completely okay to feel quiet or teary today.',
      notes: [
        'Hey beh. Whatever hurt your heart today, I am right here—not trying to rush you into feeling better, just sitting with you through it.',
        'You deserve gentleness especially on the days you feel fragile, Shien. Take all the time you need, and let me hold you whenever you are ready.',
        'Even when dark clouds linger for a bit, you are never walking through them by yourself, beh. Always me and you.'
      ],
    },
    {
      id: 'anxious',
      label: 'Anxious',
      icon: 'wind',
      tip: 'Look around the room and name three calm things you can see right now. You are safe right here.',
      notes: [
        'Your mind might be racing ahead to worst-case stories right now, beh, so let me anchor you back here: you are okay, you are loved, and we will handle whatever comes together.',
        'No matter what you are overthinking about, Shien, my hand is not letting go of yours. Breathe easy.',
        'You have survived 100% of your hardest days before this one, beh—and now you also have me in your corner every step.'
      ],
    },
    {
      id: 'happy',
      label: 'Happy',
      icon: 'sun',
      tip: 'Hold onto this bright moment—tell me everything about what made you smile today!',
      notes: [
        'Seeing or hearing that you are happy literally turns my whole day around, Shien! Tell me every detail so I can celebrate with you.',
        'Nothing makes me fall harder than watching beh glow when something goes right. You deserve a thousand more days just like this.',
        'Save a tiny piece of that bright smile for me, okay? I love seeing you happy, Shien.'
      ],
    },
    {
      id: 'proud',
      label: 'Proud of myself',
      icon: 'award',
      tip: 'Do not brush past your wins—you worked hard for this, beh!',
      notes: [
        'YES, BEH! I knew you could do it, and I am clapping the loudest over here. Celebrate yourself properly today, Shien!',
        'Watching you push through challenges and win makes me admire you even more every single time. You earned every ounce of that pride.',
        'Never shrink your own accomplishments—you are brilliant, hardworking, and honestly amazing, Shien.'
      ],
    },
    {
      id: 'sleepless',
      label: 'Can’t sleep',
      icon: 'moon',
      tip: 'Dim the screen brightness, loosen your jaw, and let your mind drift somewhere warm and quiet.',
      notes: [
        'Still awake, beh? Pretend I am right next to you playing softly with your hair until your eyes finally feel heavy.',
        'Let tomorrow worry about tomorrow, Shien. Right now the night is quiet, you are safe, and Drib is wishing you the gentlest sleep.',
        'If thoughts keep wandering, park them here for tonight—they can wait until morning sunlight, beh.'
      ],
    },
  ];

  const dom = {
    moodGrid: document.getElementById('mood-grid'),
    messageCard: document.getElementById('message-card'),
    selectedMoodLabel: document.getElementById('selected-mood-label'),
    messageBody: document.getElementById('message-body'),
    careTip: document.getElementById('care-tip'),
    nextNoteBtn: document.getElementById('next-note-btn'),
  };

  let currentMood = null;
  let noteCursor = 0;

  function renderMoodButtons() {
    MOODS.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-pill';
      btn.dataset.moodId = m.id;
      btn.innerHTML = `<i data-lucide="${m.icon}" aria-hidden="true"></i><span>${m.label}</span>`;
      btn.addEventListener('click', () => selectMood(m.id));
      dom.moodGrid.appendChild(btn);
    });
  }

  function selectMood(id) {
    const mood = MOODS.find((m) => m.id === id);
    if (!mood) return;

    currentMood = mood;
    noteCursor = 0;

    dom.moodGrid.querySelectorAll('.mood-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.moodId === id);
    });

    showCurrentNote();
  }

  function showCurrentNote() {
    if (!currentMood) return;
    dom.selectedMoodLabel.textContent = currentMood.label;
    dom.messageBody.textContent = currentMood.notes[noteCursor % currentMood.notes.length];
    dom.careTip.textContent = currentMood.tip;
    dom.messageCard.classList.remove('is-hidden');
  }

  function init() {
    renderMoodButtons();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.nextNoteBtn.addEventListener('click', () => {
      if (!currentMood) return;
      noteCursor = (noteCursor + 1) % currentMood.notes.length;
      showCurrentNote();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
