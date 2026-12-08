(() => {
  'use strict';

  const DECK_RULES = {
    start: '$lead beh $effect across every ordinary hour today.',
    lead: 'Fresh morning reports confirm | Independent sources verify | Today’s front desk notes | Daily dispatches agree',
    effect: 'continues brightening rooms effortlessly | resets every tired afternoon in seconds | remains undefeated in quiet charm | keeps turning plain moments into favorites',
  };

  const TITLE_RULES = {
    start: '$prefix $subject',
    prefix: 'Why Every Day Feels Softer With | How Simple Moments Turn Golden Around | Daily Dispatch: In Praise Of | Front Page Review: The Magic Of',
    subject: 'Beh Nearby | Beh’s Warmth | Beh’s Laugh | Having Beh',
  };

  const PARA_1_RULES = {
    start: '$intro $evidence $result',
    intro: 'Observers checking in this morning noticed | Recent journals quietly documented | Everyday witnesses could not help noticing | Close sources on the scene confirmed',
    evidence: 'how effortlessly beh shifts the atmosphere just by showing up. | the way beh listens with patience and lights up at tiny surprises. | how one unscripted smile from beh steadies the entire afternoon. | the calm, genuine care beh brings into even the busiest weeks.',
    result: 'Across every corner of the day, the consensus remains completely clear. | Not a single critic could find a flaw in the findings. | Even sleepy mornings look warmer once beh is part of them.',
  };

  const PARA_2_RULES = {
    start: '$focus $detail $close',
    focus: 'What stands out most is rarely loud or dramatic. | Happiness metrics continue pointing to the smallest habits. | Those closest to the story emphasize the little things.',
    detail: 'It lives in the tiny details: the jokes shared over snacks, the thoughtful check-ins, and the warmth beh shares without asking for credit. | It shows up whenever beh gets excited over something sweet, laughs mid-sentence, or stays gentle when things get tiring. | It comes from the effortless grace beh carries through both quiet evenings and hurried days.',
    close: 'Simply hearing from beh remains the highest-rated highlight of the whole schedule. | No grand gesture has ever outperformed five minutes of her company.',
  };

  const PARA_3_RULES = {
    start: '$forecast $closing',
    forecast: 'Even when an afternoon starts off slow or cloudy, beh turns ordinary hours into memories worth keeping. | Looking ahead, admiration levels show zero sign of dipping anytime soon. | Analysts advise savoring every quiet pause, silly photo, and late-night conversation.',
    closing: 'Today’s edition proudly awards beh top honors once again.',
  };

  const WEATHER_RULES = {
    start: '$breeze paired with $care and $bonus.',
    breeze: 'Soft morning light | Gentle afternoon breeze | Warm golden air | Cozy twilight calm',
    care: 'unlimited forehead kisses | steady hand-holding | zero shortage of patience | warm embraces on standby',
    bonus: 'zero chance of going unappreciated | guaranteed smiles before tonight | extra sweetness all evening',
  };

  const ANNOUNCEMENT_RULES = {
    start: '$greeting $reminder $promise',
    greeting: 'Reminder for today, beh: | Quick bulletin for you, beh: | From my desk to your heart, beh: | Good morning, beh —',
    reminder: 'no matter how noisy or busy today gets, you are doing better than you think. | take a slow breath, drink some water, and drop your shoulders. | you never have to carry everything alone.',
    promise: 'I am endlessly proud of you and always right in your corner. | You are deeply loved every single hour, today and tomorrow. | Saving my warmest hug for the moment I get to hold you.',
  };

  function formatTodayDate(date) {
    try {
      return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
        .format(date)
        .toUpperCase();
    } catch (_) {
      return 'MORNING EDITION';
    }
  }

  async function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    const { now, daySeed, issueNumber } = window.BehGen.getLocalDayInfo();
    const rng = window.BehGen.createRng(daySeed);

    document.getElementById('edition-issue').textContent = `VOL. I · NO. ${String(issueNumber).padStart(2, '0')}`;
    document.getElementById('edition-date').textContent = formatTodayDate(now);

    document.getElementById('edition-deck').textContent = window.BehGen.expandGrammar(DECK_RULES, daySeed + 1);
    document.getElementById('article-heading').textContent = window.BehGen.expandGrammar(TITLE_RULES, daySeed + 2);
    document.getElementById('weather-note').textContent = window.BehGen.expandGrammar(WEATHER_RULES, daySeed + 3);
    document.getElementById('weather-warmth').textContent = rng.pick([
      'Steady & endless',
      'Cozy all day',
      'Pure & gentle',
      'Warm & golden',
    ]);
    document.getElementById('weather-outlook').textContent = rng.pick([
      'Extra cuddles tonight',
      'Sweet talks later',
      'Long warm embrace',
      'Peaceful evening',
    ]);
    document.getElementById('announcement-text').textContent = window.BehGen.expandGrammar(
      ANNOUNCEMENT_RULES,
      daySeed + 4
    );

    const paragraphs = [
      window.BehGen.expandGrammar(PARA_1_RULES, daySeed + 5),
      window.BehGen.expandGrammar(PARA_2_RULES, daySeed + 6),
      window.BehGen.expandGrammar(PARA_3_RULES, daySeed + 7),
    ];

    const bodyEl = document.getElementById('article-body');
    bodyEl.innerHTML = '';
    paragraphs.forEach((txt) => {
      const p = document.createElement('p');
      p.textContent = txt;
      bodyEl.appendChild(p);
    });

    // Optional live Open-Meteo sky watch update (zero API key)
    const sky = await window.BehGen.fetchOpenSky();
    if (sky) {
      document.getElementById('weather-outlook').textContent = `${sky.label} · ${sky.temp}°C`;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
