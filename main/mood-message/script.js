(() => {
  'use strict';

  const MOODS = [
    {
      id: 'tired',
      label: 'Tired',
      icon: 'battery-low',
      tipRules: {
        start: 'Gentle reminder: $action and $rest.',
        action: 'drink a full glass of water | drop your shoulders | close your eyes for a quiet minute',
        rest: 'let tomorrow’s chores wait for tomorrow, beh | give yourself full permission to recharge | curl up somewhere cozy',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'You have been carrying so much without complaining, beh. | Even running on low battery, you still gave today your best effort, beh. | Your eyes and mind earned a real pause right now, beh.',
        comfort: 'Resting is not falling behind—it is how I keep the girl I adore healthy and gentle on herself. | Let everything else pause for tonight and let yourself breathe softly. | You never have to prove your worth by pushing past exhaustion.',
        wrap: 'Drib is saving a warm hug and quiet evening just for you.',
      },
    },
    {
      id: 'overwhelmed',
      label: 'Overwhelmed',
      icon: 'cloud-rain',
      tipRules: {
        start: 'Try this right now: $breath — $focus.',
        breath: 'inhale slowly for four seconds and exhale longer | unclench your jaw and drop your hands',
        focus: 'just the very next tiny step, beh | nothing else needs solving in this exact minute',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'When everything feels noisy all at once, beh, step back for five quiet minutes. | You do not have to carry the whole week on your shoulders tonight, beh. | If your chest feels crowded with too many tasks, slow down right here with me.',
        comfort: 'I wish I could sit right beside you and take half of your list off your hands. | Break it into one small thing at a time, and lean on me whenever it gets heavy. | Nothing going on today changes how capable and loved you are.',
        wrap: 'Always you and me against the noise, beh.',
      },
    },
    {
      id: 'missing',
      label: 'Missing you',
      icon: 'heart',
      tipRules: {
        start: '$prompt — $promise.',
        prompt: 'Close your eyes for three seconds and picture a tight embrace | Hold onto something warm right now',
        promise: 'I am counting the hours until I hold you again, beh | saving extra forehead kisses for our next hug',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'I miss you too, beh—honestly way more than I usually let on during the day. | Every quiet pause in my schedule makes me wish I could reach out and hold your hand. | Busy days are unfair when all I want is five minutes next to you.',
        comfort: 'My favorite place in the world is still right beside you, laughing over nothing. | Even across separate rooms, you stay right at the front of my mind all day.',
        wrap: 'Sending a hundred tiny hugs straight to you right now, beh.',
      },
    },
    {
      id: 'sad',
      label: 'Down or Sad',
      icon: 'cloud',
      tipRules: {
        start: '$permission — $care.',
        permission: 'You never have to force a smile for me, beh | It is completely okay to feel quiet or teary today',
        care: 'wrap up in something soft and take it slow | let yourself feel what you feel gently',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'Hey beh. Whatever hurt your heart today, I am sitting right beside you in spirit. | You do not have to rush into feeling cheerful for anyone’s sake. | Even on days when heavy clouds linger, you are never walking through them alone.',
        comfort: 'You give away so much kindness effortlessly—let yourself receive softness today too. | Whenever you want to talk, vent, or just sit in quiet company, Drib is right here.',
        wrap: 'Holding your heart gently today, beh.',
      },
    },
    {
      id: 'anxious',
      label: 'Anxious',
      icon: 'wind',
      tipRules: {
        start: 'Anchor check: $ground, beh.',
        ground: 'feel both feet on the floor and notice three calm things nearby | take two slow breaths out longer than you breathe in',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'If your thoughts are spinning ahead into worst-case stories, beh, come back right here to this moment. | Whatever feels uncertain right now does not get to steal your peace tonight, beh.',
        comfort: 'You are safe, you are deeply loved, and we will figure out every step together. | Remember how many hard days you already walked through and survived before this one.',
        wrap: 'My hand stays right in yours until your breathing slows down, beh.',
      },
    },
    {
      id: 'happy',
      label: 'Happy',
      icon: 'sun',
      tipRules: {
        start: '$note',
        note: 'Save a screenshot of this feeling—and tell Drib every single detail later, beh!',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'Hearing that you feel happy instantly flips my whole mood bright too, beh! | Nothing beats watching you glow when something good lands in your day.',
        comfort: 'You deserve a thousand more mornings and afternoons just as light as this one. | Keep smiling like that and save a piece of that joy for our next talk.',
        wrap: 'Celebrating right alongside you today, beh!',
      },
    },
    {
      id: 'proud',
      label: 'Proud',
      icon: 'award',
      tipRules: {
        start: '$note',
        note: 'Do not shrink your win—treat yourself to something sweet today, beh!',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'YES, BEH! I knew you had it in you, and I am clapping the loudest over here. | Watching you push through challenges and win makes me admire you even more.',
        comfort: 'You earned every ounce of that pride through quiet persistence nobody else saw. | Never brush past how brilliant and hardworking you are.',
        wrap: 'So proud to be cheering beside you, beh.',
      },
    },
    {
      id: 'sleepless',
      label: 'Can’t sleep',
      icon: 'moon',
      tipRules: {
        start: '$tip',
        tip: 'Lower your screen brightness, relax your jaw, and let tomorrow wait until daylight, beh.',
      },
      msgRules: {
        start: '$ack $comfort $wrap',
        ack: 'Still wide awake, beh? Pretend I am lying right beside you playing softly with your hair. | Let every unfinished thought park itself outside the door until morning.',
        comfort: 'The night is quiet, you are safe, and nothing needs fixing while you rest. | Close your eyes gently and let warmth settle in.',
        wrap: 'Sweetest dreams tonight, beh — Drib loves you.',
      },
    },
  ];

  const dom = {
    moodGrid: document.getElementById('mood-grid'),
    selectedMoodLabel: document.getElementById('selected-mood-label'),
    messageBody: document.getElementById('message-body'),
    careTip: document.getElementById('care-tip'),
    quoteWhisper: document.getElementById('quote-whisper'),
    nextNoteBtn: document.getElementById('next-note-btn'),
  };

  let currentMood = MOODS[0];
  let fetchNonce = 0;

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

  async function generateForMood() {
    if (!currentMood) return;
    fetchNonce++;
    const reqId = fetchNonce;

    dom.selectedMoodLabel.textContent = currentMood.label;
    dom.messageBody.textContent = window.BehGen.expandGrammar(currentMood.msgRules);
    dom.careTip.textContent = window.BehGen.expandGrammar(currentMood.tipRules);
    dom.quoteWhisper.hidden = true;

    const quote = await window.BehGen.fetchOpenQuote();
    if (reqId === fetchNonce && quote) {
      dom.quoteWhisper.textContent = `“${quote.quote}” — ${quote.author}`;
      dom.quoteWhisper.hidden = false;
    }
  }

  function selectMood(id) {
    const mood = MOODS.find((m) => m.id === id);
    if (!mood) return;
    currentMood = mood;
    dom.moodGrid.querySelectorAll('.mood-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.moodId === id);
    });
    generateForMood();
  }

  function init() {
    renderMoodButtons();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // Auto-pick a gentle initial mood on load
    const rng = window.BehGen.createRng();
    selectMood(rng.pick(MOODS).id);

    dom.nextNoteBtn.addEventListener('click', generateForMood);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
