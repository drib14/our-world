(() => {
  'use strict';

  const EDITIONS = [
    {
      deck: 'Independent witnesses confirm she effortlessly brightens every room she walks into, even on ordinary mornings.',
      articleTitle: 'Why Every Ordinary Day Feels Better With Shien',
      paragraphs: [
        'Local observers have long wondered how one person can shift the entire mood of an afternoon just by showing up. After reviewing the evidence—from the way her eyes light up at small surprises to the calm warmth she carries through busy weeks—the conclusion is unanimous.',
        'It rarely comes from grand gestures. It lives in the quiet details: the way beh listens closely, the laughs that arrive right when they are needed most, and the genuine kindness she shares without expecting anything in return.',
        'Even on slower days, having Shien in the picture turns plain hours into memories worth keeping. Our editorial desk can confirm her charm remains completely undefeated.'
      ],
      weatherNote: 'Gentle morning warmth with stray forehead kisses and zero chance of going unappreciated.',
      warmth: 'Steady & endless',
      outlook: 'Extra cuddles tonight',
      announcement: 'Reminder for today, beh: no matter how busy things feel, I am always proud of you, rooting for you, and right in your corner.'
    },
    {
      deck: 'Breaking reports indicate one smile from Shien continues to reset entire bad moods in under five seconds.',
      articleTitle: 'Science Still Cannot Explain Her Laugh',
      paragraphs: [
        'Researchers studying happiness metrics have once again stumbled upon an unexpected shortcut: hearing Shien laugh over something small. Data collected across countless conversations confirms it has an immediate stabilizing effect on everyone nearby.',
        'Friends and close sources note that even her tired voice at the end of a long day carries more comfort than most people manage on their best mornings. Simply checking in with beh remains the highest-rated part of the day.',
        'Analysts advise pacing yourself when she looks up and smiles unexpectedly—full heart recovery may take several minutes.'
      ],
      weatherNote: 'Sunny skies centered around your smile, followed by lingering closeness well past dusk.',
      warmth: 'Above average',
      outlook: 'Long warm embrace',
      announcement: 'Beh, whatever is on your plate today, take it one breath at a time. You do not have to carry everything at once—I am here.'
    },
    {
      deck: 'Morning dispatch: beh remains officially unmatched in sweetness, thoughtfulness, and quiet charm.',
      articleTitle: 'How She Turns Small Moments Into Favorites',
      paragraphs: [
        'While most headlines chase dramatic events, today’s front page highlights a quieter phenomenon: Shien turning completely ordinary routines into favorite memories just by being herself.',
        'Whether it is a late message, a passing joke, or the tiny expressions she makes when focused on something she cares about, nothing around her ever feels dull. Every detail stays memorable.',
        'Sources close to the author report that even waiting to talk to her at the end of the day feels like something worth looking forward to.'
      ],
      weatherNote: 'Soft afternoon breeze carrying sweet thoughts and high probability of hand-holding.',
      warmth: 'Cozy all day',
      outlook: 'Soft evening talks',
      announcement: 'Special bulletin for Shien: drink some water, rest your shoulders, and remember how deeply loved you are today.'
    },
    {
      deck: 'Citywide survey shows thinking of Shien remains the fastest cure for a tiring afternoon.',
      articleTitle: 'A Closer Look at the Kindest Heart Around',
      paragraphs: [
        'In an era where people rush past one another, Shien stands out for how genuinely she cares. Those closest to her note that beh notices when someone is quiet, remembers the little things people mention in passing, and shows up with patience.',
        'Her warmth is never loud or forced—it simply makes people feel safe enough to breathe and be honest. That kind of gentleness is rare and endlessly appreciated.',
        'The Daily Gazette formally awards her top honors for making the world feel softer just by existing in it.'
      ],
      weatherNote: 'Clear skies of reassurance with heavy pockets of affection rolling in after sunset.',
      warmth: 'Pure & gentle',
      outlook: 'Uninterrupted peace',
      announcement: 'Beh, you deserve every bit of softness you give away so easily. Let me spoil you a little more soon.'
    },
    {
      deck: 'Latest bulletin: Shien spotted looking effortless yet again, causing immediate heart flutters.',
      articleTitle: 'Still the Best Part of Every Single Day',
      paragraphs: [
        'Reporters checking in on long-term happiness trends found no surprises at the top of the list: Shien still holds first place without any serious competition.',
        'Even on days packed with errands, deadlines, or quiet exhaustion, one message from beh shifts the whole atmosphere. She has a gift for making ordinary life feel lighter and far more meaningful.',
        'Readers are reminded not to take a single moment with her for granted—especially the quiet ones.'
      ],
      weatherNote: 'Warm golden light all afternoon with zero resistance to spontaneous hugs.',
      warmth: 'High & steady',
      outlook: 'Sweet goodnight wish',
      announcement: 'Hey Shien—if today gets noisy, remember you are my favorite place to come back to. Always.'
    },
    {
      deck: 'Special report: beh’s patience, warmth, and cute expressions continue breaking all known records.',
      articleTitle: 'In Praise of Everything That Makes Her, Her',
      paragraphs: [
        'People often ask what makes someone truly unforgettable. According to today’s feature, the answer is simple: all the unscripted, natural pieces of Shien that show up when she is just being herself.',
        'From the thoughtful questions she asks to the cute way she reacts when teased slightly, every side of beh brings a kind of joy that never gets old.',
        'As this issue goes to print, admiration levels remain at an all-time high with no slowdown projected for tomorrow.'
      ],
      weatherNote: 'Crisp comfort in the air and guaranteed warmth whenever you need to lean on someone.',
      warmth: 'Full bloom',
      outlook: 'Smiling before sleep',
      announcement: 'Official notice from Drib: you are doing better than you think, beh. Take pride in how far you have come.'
    },
    {
      deck: 'Weekend & weekday desk agrees: life is simply warmer whenever Shien is near.',
      articleTitle: 'Why Loving Her Feels Like the Easiest Thing',
      paragraphs: [
        'Some stories take pages to explain, yet this one stays remarkably clear: caring about Shien never feels like work. It arrives naturally in small check-ins, shared laughter, and wanting to see her happy.',
        'Every time beh shares a thought, a photo, or a tiny piece of her day, it feels like receiving something precious. She makes devotion feel effortless.',
        'Our forecast team predicts many more shared meals, late-night talks, and silly photos well into the future.'
      ],
      weatherNote: 'Gentle sunbeams followed by cozy blankets and unlimited patience.',
      warmth: 'Safe & bright',
      outlook: 'Sweet dreams ahead',
      announcement: 'Dear Shien, thank you for being exactly who you are. No matter what today brings, I choose you every single time.'
    }
  ];

  function getLocalDayIndex() {
    const now = new Date();
    const utcMidnight = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const epochStart = Date.UTC(2026, 0, 1);
    return Math.max(0, Math.floor((utcMidnight - epochStart) / 86400000));
  }

  function formatTodayDate() {
    try {
      return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
        .format(new Date())
        .toUpperCase();
    } catch (_) {
      return 'MORNING EDITION';
    }
  }

  function renderDailyEdition() {
    const dayNumber = getLocalDayIndex();
    const edition = EDITIONS[dayNumber % EDITIONS.length];
    const issueStr = String(dayNumber + 1).padStart(2, '0');

    document.getElementById('edition-issue').textContent = `VOL. I · NO. ${issueStr}`;
    document.getElementById('edition-date').textContent = formatTodayDate();
    document.getElementById('edition-deck').textContent = edition.deck;
    document.getElementById('article-heading').textContent = edition.articleTitle;
    document.getElementById('weather-note').textContent = edition.weatherNote;
    document.getElementById('weather-warmth').textContent = edition.warmth;
    document.getElementById('weather-outlook').textContent = edition.outlook;
    document.getElementById('announcement-text').textContent = edition.announcement;

    const bodyEl = document.getElementById('article-body');
    bodyEl.innerHTML = '';
    edition.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      bodyEl.appendChild(p);
    });
  }

  function init() {
    renderDailyEdition();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
