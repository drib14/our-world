(() => {
  'use strict';

  const LETTERS = [
    {
      tone: 'sweet',
      tag: 'Sweet Note',
      salutation: 'My dearest Shien,',
      paragraphs: [
        'I was thinking about you today in the middle of doing ordinary things, and it hit me again how effortlessly you make my life warmer just by being in it.',
        'There is something so gentle and steady about the way you care, beh. Even when days get busy or noisy, talking to you feels like stepping into a quiet room where everything finally makes sense.',
        'Thank you for being my favorite person to share small updates with, my safest calm, and the brightest part of every week.'
      ],
      closing: 'Always thinking of you,',
      ps: 'P.S. I still smile whenever your name pops up on my screen, beh.'
    },
    {
      tone: 'playful',
      tag: 'Playful Note',
      salutation: 'Hey beh,',
      paragraphs: [
        'Just putting this in writing so you cannot deny it later: you are unfairly cute, and it honestly gets distracting when I am trying to act normal around you.',
        'Whether you are laughing at a terrible joke, getting focused on something tiny, or making one of your classic faces, I end up falling for you all over again without any warning.',
        'Consider this an official reminder that you owe me a hug the next time I see you—and probably a snack run too.'
      ],
      closing: 'Your biggest fan,',
      ps: 'P.S. Yes, I checked. You are still the prettiest girl in the world, Shien.'
    },
    {
      tone: 'latenight',
      tag: 'Late Night',
      salutation: 'To my sweet beh,',
      paragraphs: [
        'Whenever the night gets quiet and everything slows down, my favorite thought is always you. I hope today was gentle on your heart, and if anything made you tired, I wish I could take half of it off your shoulders.',
        'You do not ever have to be strong every single second with me, Shien. On the heavy days and the easy ones alike, I want to be the place where you can rest and just be yourself.',
        'Sleep softly tonight, okay? Tomorrow is another day I get to love you.'
      ],
      closing: 'Holding you close in thought,',
      ps: 'P.S. Text me when you wake up, even if it is just a sleepy message.'
    },
    {
      tone: 'grateful',
      tag: 'Grateful Heart',
      salutation: 'Dear Shien,',
      paragraphs: [
        'I do not think I say thank you nearly enough for the patience, warmth, and small kindnesses you give without even realizing it.',
        'You notice things other people overlook. You check in, you listen, and you make me want to show up better every day—not out of pressure, just because loving you makes everything worth the effort, beh.',
        'Out of every path life could have taken, I am endlessly grateful mine brought me to you.'
      ],
      closing: 'With all my gratitude and love,',
      ps: 'P.S. Thank you for choosing me back, Shien.'
    },
    {
      tone: 'sweet',
      tag: 'Sweet Note',
      salutation: 'Beh,',
      paragraphs: [
        'If I could bottle one feeling and hand it to you whenever you doubted yourself, it would be how happy I get the moment I see you.',
        'You carry so much grace, softness, and quiet strength inside you, Shien. Watching you grow, laugh, and chase the things you care about makes me so proud to be beside you.',
        'Never forget how deeply loved you are—not only for everything you do, just simply for being you.'
      ],
      closing: 'Yours completely,',
      ps: 'P.S. Remember to drink water and relax your shoulders right now.'
    },
    {
      tone: 'playful',
      tag: 'Playful Note',
      salutation: 'My favorite troublemaker, Shien,',
      paragraphs: [
        'I tried making a list of all the reasons I like you, and halfway through I realized it basically turned into a list of every tiny habit you have.',
        'From the way you react when you get excited about food to how dramatic you get when you are sleepy, every version of beh is somehow my favorite.',
        'No refunds, no exchanges—you are stuck with me cheering for you forever.'
      ],
      closing: 'Smiling while writing this,',
      ps: 'P.S. Send a selfie soon so I can brag to myself again.'
    },
    {
      tone: 'latenight',
      tag: 'Late Night',
      salutation: 'My calmest place, Shien,',
      paragraphs: [
        'At the end of a long day, I do not want anything complicated—just your voice, your hand in mine, and nowhere we have to rush to.',
        'If your mind feels crowded tonight, beh, set all the worries down for a bit. You are doing enough, you are more than enough, and you are never walking alone.',
        'Close your eyes and let the world wait until morning.'
      ],
      closing: 'Always in your corner,',
      ps: 'P.S. One big virtual hug delivered right before bed.'
    },
    {
      tone: 'grateful',
      tag: 'Grateful Heart',
      salutation: 'Dearest beh,',
      paragraphs: [
        'Looking back at our memories together, the ones I treasure most are not even the big milestones—they are the ordinary moments where we laughed until our cheeks hurt over nothing at all.',
        'Thank you for bringing so much color, laughter, and steadiness into my days, Shien. Everything feels richer when I get to experience it with you.',
        'Here is to a hundred more ordinary days we get to turn into favorites.'
      ],
      closing: 'Always yours,',
      ps: 'P.S. Let us take more silly photos together soon.'
    }
  ];

  // Dynamic mix-and-match builder for endless fresh letters
  const DYNAMIC_PARTS = {
    sweet: {
      tag: 'Sweet Note',
      salutations: ['My dearest Shien,', 'Hey beh,', 'To my sweet Shien,'],
      openers: [
        'Every time I slow down for a minute, my mind somehow drifts straight back to you.',
        'Even on the busiest days, having you in my life makes everything feel lighter and softer.',
        'Sometimes I catch myself smiling at nothing, and nine times out of ten it is because of you, beh.'
      ],
      middles: [
        'You have this quiet way of making ordinary moments feel safe, warm, and genuinely unforgettable.',
        'I love how thoughtful you are, how gently you care, and how easy it feels to just be real with you, Shien.',
        'No matter what kind of week we are having, your warmth always feels like home to me.'
      ],
      closers: [
        'I hope you feel how cherished you are today and every day after this.',
        'I am always going to choose you, protect your peace, and cheer the loudest for you, beh.',
        'Thank you for being the sweetest chapter of my life.'
      ],
      signoffs: ['All my love,', 'Yours always,', 'Forever in your corner,'],
      psList: [
        'P.S. You looked extra pretty in my thoughts today, beh.',
        'P.S. Saving a long hug for the next moment I get to hold you.',
        'P.S. Do not forget how proud I am of you, Shien.'
      ]
    },
    playful: {
      tag: 'Playful Note',
      salutations: ['Hey cutest girl,', 'Excuse me, beh,', 'Attention Shien,'],
      openers: [
        'Quick update from my heart: you are still completely unfair and way too adorable for my focus.',
        'I tried thinking about productive things today and somehow ended up thinking about your smile instead.',
        'Official warning, beh: hanging out with you has permanently raised my standards for happiness.'
      ],
      middles: [
        'Even when you are teasing me or pretending to be grumpy, I just end up wanting to pinch your cheeks and hug you.',
        'Honestly, Shien, even doing errands or sitting in silence with you beats going anywhere else without you.',
        'You have a talent for making me laugh until I forget whatever I was stressed about.'
      ],
      closers: [
        'Whenever you are ready, I owe you strawberry drinks, silly pictures, and way too many kisses.',
        'Stay this wonderful, beh—and keep saving those cute smiles for me.',
        'You win every single day without even trying.'
      ],
      signoffs: ['Your silly admirer,', 'Smitten as ever,', 'Proudly yours,'],
      psList: [
        'P.S. 100% chance of hugs still in effect today.',
        'P.S. You are cute even when you are half asleep, beh.',
        'P.S. Tell me what you are craving next time we go out!'
      ]
    },
    latenight: {
      tag: 'Late Night',
      salutations: ['My sweet beh,', 'Hey Shien,', 'Under quiet skies, beh,'],
      openers: [
        'As tonight winds down, I just wanted to tuck one soft reminder into your hands before you rest.',
        'If today asked a little too much from you, let this be your permission to finally exhale.',
        'Nighttime always makes me extra thankful I get to end every day knowing you are in my life, Shien.'
      ],
      middles: [
        'You carried yourself through today with so much heart, even in the moments nobody else saw.',
        'Whenever things feel heavy, beh, remember you never have to figure everything out all by yourself—I am right here.',
        'You deserve gentle sleep, warm blankets, and zero worries following you into tomorrow.'
      ],
      closers: [
        'Rest well tonight, my love. I will be right here cheering for you in the morning.',
        'Sending you the softest goodnight kiss across the distance, Shien.',
        'Sweet dreams, beh—tomorrow brings another chance to smile together.'
      ],
      signoffs: ['Holding you close,', 'Softly yours,', 'Goodnight with love,'],
      psList: [
        'P.S. Put your phone down after reading this and get cozy, okay?',
        'P.S. Dream about something happy tonight, beh.',
        'P.S. I love you more than words can fit on one page.'
      ]
    },
    grateful: {
      tag: 'Grateful Heart',
      salutations: ['Dear Shien,', 'To my wonderful beh,', 'My dearest Shien,'],
      openers: [
        'I took a moment today to look back at how much brighter things have been since you came into my life.',
        'Gratitude feels easy whenever I think about the patience and love you bring into our days, beh.',
        'There are a hundred tiny ways you make my world kinder that I never want to take for granted.'
      ],
      middles: [
        'Thank you for listening to my stories, encouraging me when I doubt myself, and laughing through the messy days with me.',
        'Being loved by you, Shien, feels calm, honest, and endlessly comforting.',
        'You inspire me to be softer, steadier, and better every single week, beh.'
      ],
      closers: [
        'I am so thankful for every memory we already share and every one waiting ahead of us.',
        'Thank you for being you—no masks, no pretending, just the person I adore most.',
        'I will always appreciate you more than I know how to say.'
      ],
      signoffs: ['Endlessly thankful,', 'With all my heart,', 'Gratefully yours,'],
      psList: [
        'P.S. Really, truly, thank you for being in my life, beh.',
        'P.S. You deserve the softest flowers and the warmest mornings.',
        'P.S. Cannot wait to make our next favorite memory together.'
      ]
    }
  };

  const dom = {
    envelopeWrap: document.getElementById('envelope-wrap'),
    openEnvelopeBtn: document.getElementById('open-envelope-btn'),
    letterSheet: document.getElementById('letter-sheet'),
    letterTag: document.getElementById('letter-tag'),
    letterDate: document.getElementById('letter-date'),
    letterSalutation: document.getElementById('letter-salutation'),
    letterBody: document.getElementById('letter-body'),
    letterClosing: document.getElementById('letter-closing'),
    letterPs: document.getElementById('letter-ps'),
    newLetterBtn: document.getElementById('new-letter-btn'),
    sealBtn: document.getElementById('seal-btn'),
    toneBtns: document.querySelectorAll('.tone-btn'),
  };

  let currentTone = 'all';
  let lastLetterSignature = '';

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function buildLetter(tone) {
    const activeTone =
      tone === 'all' ? pick(['sweet', 'playful', 'latenight', 'grateful']) : tone;

    // 50% curated whole letter, 50% fresh dynamic composition for endless variety
    const matchingCurated = LETTERS.filter((l) => l.tone === activeTone);
    if (Math.random() < 0.5 && matchingCurated.length) {
      const chosen = pick(matchingCurated);
      if (chosen.salutation + chosen.paragraphs[0] !== lastLetterSignature) {
        return chosen;
      }
    }

    const pool = DYNAMIC_PARTS[activeTone];
    return {
      tone: activeTone,
      tag: pool.tag,
      salutation: pick(pool.salutations),
      paragraphs: [pick(pool.openers), pick(pool.middles), pick(pool.closers)],
      closing: pick(pool.signoffs),
      ps: pick(pool.psList),
    };
  }

  function formatDate() {
    try {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date());
    } catch (_) {
      return '';
    }
  }

  function renderLetter(animateSwap = false) {
    const letter = buildLetter(currentTone);
    lastLetterSignature = letter.salutation + letter.paragraphs[0];

    const apply = () => {
      dom.letterTag.textContent = letter.tag;
      dom.letterDate.textContent = formatDate();
      dom.letterSalutation.textContent = letter.salutation;
      dom.letterClosing.textContent = letter.closing;
      dom.letterPs.textContent = letter.ps;

      dom.letterBody.innerHTML = '';
      letter.paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        dom.letterBody.appendChild(p);
      });
    };

    if (animateSwap) {
      dom.letterSheet.classList.add('is-refreshing');
      setTimeout(() => {
        apply();
        dom.letterSheet.classList.remove('is-refreshing');
      }, 150);
    } else {
      apply();
    }
  }

  function openEnvelope() {
    renderLetter(false);
    dom.envelopeWrap.classList.add('is-hidden');
    dom.letterSheet.classList.remove('is-hidden');
  }

  function sealEnvelope() {
    dom.letterSheet.classList.add('is-hidden');
    dom.envelopeWrap.classList.remove('is-hidden');
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    dom.openEnvelopeBtn.addEventListener('click', openEnvelope);
    dom.sealBtn.addEventListener('click', sealEnvelope);
    dom.newLetterBtn.addEventListener('click', () => renderLetter(true));

    dom.toneBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTone = btn.dataset.tone;
        dom.toneBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (!dom.letterSheet.classList.contains('is-hidden')) {
          renderLetter(true);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
