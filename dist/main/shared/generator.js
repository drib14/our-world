(() => {
  'use strict';

  function getLocalDayInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const daySeed = y * 10000 + m * 100 + d;
    const utcMidnight = Date.UTC(y, m - 1, d);
    const epochStart = Date.UTC(2026, 0, 1);
    const issueNumber = Math.max(1, Math.floor((utcMidnight - epochStart) / 86400000) + 1);
    return { now, daySeed, issueNumber };
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createRng(seed = null) {
    if (typeof window.Chance === 'function') {
      const ch = seed !== null ? new window.Chance(seed) : new window.Chance();
      return {
        float: () => ch.floating({ min: 0, max: 1, fixed: 6 }),
        int: (min, max) => ch.integer({ min, max }),
        pick: (arr) => ch.pickone(arr),
        shuffle: (arr) => ch.shuffle(arr.slice()),
      };
    }

    const nextRand = seed !== null ? mulberry32(seed) : () => Math.random();
    return {
      float: () => nextRand(),
      int: (min, max) => Math.floor(nextRand() * (max - min + 1)) + min,
      pick: (arr) => arr[Math.floor(nextRand() * arr.length)],
      shuffle: (arr) => {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(nextRand() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      },
    };
  }

  function fallbackExpand(rules, startKey, rng) {
    const resolve = (expr, depth = 0) => {
      if (depth > 16) return expr;
      return expr.replace(/\$([A-Za-z_0-9]+)/g, (_, sym) => {
        const raw = rules[sym];
        if (!raw) return '';
        const options = String(raw)
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
        if (!options.length) return '';
        return resolve(rng.pick(options), depth + 1);
      });
    };
    return resolve(rules[startKey] || '', 0).replace(/\s+/g, ' ').trim();
  }

  function expandGrammar(rules, seed = null) {
    if (window.RiTa && typeof window.RiTa.grammar === 'function') {
      try {
        window.RiTa.SILENT = true;
        if (seed !== null && typeof window.RiTa.randomSeed === 'function') {
          window.RiTa.randomSeed(seed);
        } else if (typeof window.RiTa.randomSeed === 'function') {
          window.RiTa.randomSeed(Math.floor(Math.random() * 10000000));
        }
        const g = window.RiTa.grammar(rules);
        const out = g.expand();
        if (out && !out.includes('$')) {
          return out.replace(/\s+/g, ' ').trim();
        }
      } catch (_) {}
    }
    return fallbackExpand(rules, 'start', createRng(seed));
  }

  function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  async function fetchJson(url, timeoutMs = 2800) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, { signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchOpenQuote() {
    const data = await fetchJson('https://dummyjson.com/quotes/random');
    if (!data || !data.quote) return null;
    return { quote: data.quote, author: data.author || 'Unknown' };
  }

  async function fetchOpenAdvice() {
    const data = await fetchJson('https://api.adviceslip.com/advice');
    if (!data || !data.slip || !data.slip.advice) return null;
    return data.slip.advice;
  }

  async function fetchOpenPoem() {
    const data = await fetchJson('https://poetrydb.org/random/1');
    if (!Array.isArray(data) || !data[0] || !Array.isArray(data[0].lines)) return null;
    const lines = data[0].lines.map((l) => l.trim()).filter(Boolean).slice(0, 4);
    if (!lines.length) return null;
    return {
      title: data[0].title || 'Untitled',
      author: data[0].author || 'Poet',
      excerpt: lines.join(' / '),
    };
  }

  async function fetchOpenSky() {
    const data = await fetchJson(
      'https://api.open-meteo.com/v1/forecast?latitude=14.5995&longitude=120.9842&current=temperature_2m,weather_code'
    );
    if (!data || !data.current) return null;
    const code = Number(data.current.weather_code);
    const temp = Math.round(Number(data.current.temperature_2m));
    let label = 'Gentle skies';
    if (code === 0) label = 'Clear sunlit sky';
    else if (code <= 3) label = 'Soft drifting clouds';
    else if (code >= 51 && code <= 67) label = 'Cozy passing rain';
    else if (code >= 80) label = 'Fresh shower breeze';
    return { temp, label };
  }

  async function fetchOpenFact() {
    const data = await fetchJson('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en');
    if (!data || !data.text) return null;
    return data.text;
  }

  window.BehGen = {
    getLocalDayInfo,
    createRng,
    expandGrammar,
    capitalizeFirst,
    fetchOpenQuote,
    fetchOpenAdvice,
    fetchOpenPoem,
    fetchOpenSky,
    fetchOpenFact,
  };
})();
