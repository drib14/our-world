(() => {
  'use strict';

  // Addressing uses Shien; inside the letter body/closing/P.S. uses endearment "beh"
  const SALUTATION_RULES = {
    start: '$salutation',
    salutation: 'My dearest Shien, | Dear Shien, | Dearest Shien, | To my lovely Shien,',
  };

  const OPENER_RULES = {
    start: '$moment $feeling',
    moment: 'I paused in the middle of today thinking about you, beh, | Even while everything around me stays busy, my mind always wanders back to you, | Whenever the day slows down for a second, | Sometimes out of nowhere, beh,',
    feeling: 'and it hit me again how warmly you fill every quiet space in my life. | and I cannot help smiling at how lucky I am to know your heart. | and I just wanted to put into words how deeply I adore you. | and everything instantly feels softer just remembering your laugh.',
  };

  const CORE_RULES = {
    start: '$notice $reassurance',
    notice: 'You have this gentle, unforced way of turning ordinary hours into something worth remembering. | I love how closely you listen, how brightly your eyes light up over little surprises, and how safe it feels to be completely real with you. | Even on days when you feel tired or quiet, beh, your warmth speaks louder than anything else in the room. | Every tiny habit of yours—from your sleepy voice to the way you smile mid-laugh—stays on my mind.',
    reassurance: 'I hope you never doubt how much joy you bring into my world, beh. | You never have to earn gentleness with me—I am always cheering for you. | Whenever anything feels heavy, beh, remember you always have my hand.',
  };

  const CLOSING_PARA_RULES = {
    start: '$wish $promise',
    wish: 'I hope today treats your heart kindly and leaves you plenty of moments to smile, beh. | Wherever your thoughts wander tonight, I hope you feel wrapped in peace and warmth. | Take care of yourself gently today, beh, and let good things meet you halfway.',
    promise: 'Here is to a hundred more silly photos, sunset walks, and quiet nights still ahead of us. | No matter how busy life gets, I will always choose you without hesitation. | Until I get to hold you in person again, keep this little note close.',
  };

  const SIGNOFF_RULES = {
    start: '$signoff',
    signoff: 'Always yours, | Holding you close, | Endlessly grateful for you, | Smitten as ever,',
  };

  const PS_RULES = {
    start: 'P.S. $psline',
    psline: 'I still smile every time your name shows up on my phone, beh. | Saving an extra-long forehead kiss for the next time I see you. | Drink some water, drop your shoulders, and remember I adore you, beh. | 100% chance of hugs still applies whenever you want one.',
  };

  const dom = {
    envelopeWrap: document.getElementById('envelope-wrap'),
    openEnvelopeBtn: document.getElementById('open-envelope-btn'),
    letterSheet: document.getElementById('letter-sheet'),
    letterDate: document.getElementById('letter-date'),
    letterSalutation: document.getElementById('letter-salutation'),
    letterBody: document.getElementById('letter-body'),
    verseEpigraph: document.getElementById('verse-epigraph'),
    letterClosing: document.getElementById('letter-closing'),
    letterPs: document.getElementById('letter-ps'),
    newLetterBtn: document.getElementById('new-letter-btn'),
    sealBtn: document.getElementById('seal-btn'),
  };

  let generationNonce = 0;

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

  async function renderLetter(animateSwap = false) {
    generationNonce++;
    const currentGen = generationNonce;

    const generateContent = () => {
      const salutation = window.BehGen.expandGrammar(SALUTATION_RULES);
      const paragraphs = [
        window.BehGen.expandGrammar(OPENER_RULES),
        window.BehGen.expandGrammar(CORE_RULES),
        window.BehGen.expandGrammar(CLOSING_PARA_RULES),
      ];
      const closing = window.BehGen.expandGrammar(SIGNOFF_RULES);
      const ps = window.BehGen.expandGrammar(PS_RULES);

      dom.letterDate.textContent = formatDate();
      dom.letterSalutation.textContent = salutation;
      dom.letterClosing.textContent = closing;
      dom.letterPs.textContent = ps;
      dom.verseEpigraph.hidden = true;

      dom.letterBody.innerHTML = '';
      paragraphs.forEach((txt) => {
        const p = document.createElement('p');
        p.textContent = txt;
        dom.letterBody.appendChild(p);
      });
    };

    if (animateSwap) {
      dom.letterSheet.classList.add('is-refreshing');
      await new Promise((r) => setTimeout(r, 150));
      generateContent();
      dom.letterSheet.classList.remove('is-refreshing');
    } else {
      generateContent();
    }

    // Pull a brief classic poetic verse dynamically from open-source PoetryDB
    const poem = await window.BehGen.fetchOpenPoem();
    if (currentGen === generationNonce && poem && poem.excerpt.length <= 200) {
      dom.verseEpigraph.textContent = `“${poem.excerpt}” — ${poem.author}`;
      dom.verseEpigraph.hidden = false;
    }
  }

  function openEnvelope() {
    dom.envelopeWrap.classList.add('is-hidden');
    dom.letterSheet.classList.remove('is-hidden');
  }

  function sealEnvelope() {
    dom.letterSheet.classList.add('is-hidden');
    dom.envelopeWrap.classList.remove('is-hidden');
    renderLetter(false);
  }

  function init() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // Auto-generate a letter immediately on load
    renderLetter(false);

    dom.openEnvelopeBtn.addEventListener('click', openEnvelope);
    dom.sealBtn.addEventListener('click', sealEnvelope);
    dom.newLetterBtn.addEventListener('click', () => renderLetter(true));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
