/* Tox Check Quiz — Safe or Toxic? (Toxic Truth Campaign) */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
   * Products
   * Each card shows a photo from /images/<name>.(jpg|png|webp|avif) if one
   * is listed in images/manifest.json (built at deploy time), otherwise the
   * matching SVG from /images/illustrations/.
   * ------------------------------------------------------------------ */
  const PRODUCTS = {
    bleach:   { name: 'Bleach',                  ar: 'كلور / كلوركس',      formula: 'NaOCl',   art: 'bleach',            photos: ['bleach', 'clorox'] },
    toilet:   { name: 'Acidic Toilet Cleaner',   ar: 'فلاش / منظف تواليت', formula: 'HCl',     art: 'toilet-cleaner',    photos: ['toilet-cleaner', 'flash', 'harpic'] },
    dish:     { name: 'Dish Soap',               ar: 'بريل / صابون مواعين', formula: 'R–SO3^-', art: 'dish-soap',         photos: ['dish-soap', 'pril', 'fairy'] },
    vinegar:  { name: 'White Vinegar',           ar: 'خل أبيض',            formula: 'CH3COOH', art: 'vinegar',           photos: ['vinegar', 'white-vinegar'] },
    alcohol:  { name: 'Rubbing Alcohol 70%',     ar: 'كحول 70%',           formula: 'C2H5OH',  art: 'alcohol',           photos: ['alcohol', 'rubbing-alcohol'] },
    glass:    { name: 'Glass Cleaner (Ammonia)', ar: 'ملمع زجاج / جلانس',  formula: 'NH3',     art: 'glass-cleaner',     photos: ['glass-cleaner', 'glance', 'ammonia'] },
    soda:     { name: 'Baking Soda',             ar: 'كربوناتو',           formula: 'NaHCO3',  art: 'baking-soda',       photos: ['baking-soda'] },
    peroxide: { name: 'Hydrogen Peroxide',       ar: 'ماء أكسجين',         formula: 'H2O2',    art: 'hydrogen-peroxide', photos: ['hydrogen-peroxide', 'peroxide'] },
    cold:     { name: 'Cold Water',              ar: 'ماء بارد',           formula: 'H2O',     art: 'water-cold',        photos: ['water-cold', 'cold-water'] },
    warm:     { name: 'Warm Water',              ar: 'ماء دافئ',           formula: 'H2O',     art: 'water-warm',        photos: ['water-warm', 'warm-water'] },
  };

  /* Formulas use plain digits for subscripts and ^+ / ^- for charges. */
  const QUESTIONS = [
    {
      mix: ['bleach', 'vinegar'],
      scenario: 'Mold in the shower, so you add vinegar to bleach for “extra power.”',
      answer: 'toxic',
      headline: 'Releases chlorine gas (Cl2)',
      body: 'Acid lowers the pH of bleach and turns hypochlorite into chlorine gas. Even small amounts burn the eyes, throat and lungs.',
      eq: 'OCl^- + Cl^- + 2H^+ → Cl2 + H2O',
      tip: 'Never combine bleach with any acid. Use one product, rinse, then the other.',
    },
    {
      mix: ['bleach', 'toilet'],
      scenario: 'Toilet stains won’t budge, so you pour bleach on top of the toilet cleaner.',
      answer: 'toxic',
      headline: 'Rapid chlorine gas (Cl2) release',
      body: 'Hydrochloric acid in toilet cleaners reacts fast with bleach and can fill a small, closed bathroom with chlorine gas in seconds.',
      eq: 'NaOCl + 2HCl → Cl2 + NaCl + H2O',
      tip: 'If a label mentions acid or HCl, keep it far from bleach. Flush between products.',
    },
    {
      mix: ['bleach', 'glass'],
      scenario: 'You add bleach to your glass-cleaner spray to clean and disinfect in one go.',
      answer: 'toxic',
      headline: 'Releases toxic chloramine gas',
      body: 'Bleach and ammonia form chloramine vapors that cause coughing, chest pain and shortness of breath, and in high doses, fluid in the lungs.',
      eq: 'NaOCl + NH3 → NH2Cl + NaOH',
      tip: 'Many glass cleaners contain ammonia. Store and use them away from bleach.',
    },
    {
      mix: ['bleach', 'alcohol'],
      scenario: 'Making a “super disinfectant” spray for your dorm desk and phone.',
      answer: 'toxic',
      headline: 'Forms chloroform (CHCl3)',
      body: 'Bleach oxidizes and chlorinates alcohol, producing chloroform and other chlorinated compounds that can cause dizziness, nausea and organ damage.',
      eq: 'C2H5OH + NaOCl → … → CHCl3',
      tip: 'Disinfect with one product at a time. Doubling up adds danger, not protection.',
    },
    {
      mix: ['dish', 'warm'],
      scenario: 'Washing the dishes or wiping down the kitchen counter.',
      answer: 'safe',
      headline: 'No reaction. Just clean.',
      body: 'Nothing reacts. Soap molecules grab grease at one end and water at the other, so the dirt simply rinses away.',
      eq: 'grease + soap → micelles → rinse away',
      tip: 'Your safest everyday cleaner. It handles most kitchen and bathroom jobs.',
    },
    {
      mix: ['vinegar', 'soda'],
      scenario: 'Unclogging a slow sink with the classic fizzy DIY combo.',
      answer: 'safe',
      headline: 'Neutralizes into CO2 + water',
      body: 'An acid–base reaction: the fizz is harmless carbon dioxide, leaving mostly water and sodium acetate. Safe, but it also cancels out most of the cleaning power.',
      eq: 'NaHCO3 + CH3COOH → CH3COONa + H2O + CO2',
      tip: 'Never seal the mix in a closed bottle. The gas builds pressure and can burst it.',
    },
    {
      mix: ['bleach', 'cold'],
      scenario: 'Diluting a capful of bleach in a bucket of cold water to mop the floor.',
      answer: 'safe',
      headline: 'Simple, safe dilution',
      body: 'Water doesn’t react with bleach; it only lowers the concentration. Cool water keeps it stable, while hot water speeds up breakdown and fumes.',
      eq: 'NaOCl (concentrated) + H2O → NaOCl (dilute)',
      tip: 'Add bleach to water (not the reverse), keep the room ventilated, and mix a fresh batch daily.',
    },
    {
      mix: ['peroxide', 'vinegar'],
      scenario: 'You combine both in one spray bottle for a “green” disinfectant.',
      answer: 'toxic',
      headline: 'Forms corrosive peracetic acid',
      body: 'Together they form peracetic acid, a corrosive that can irritate or burn the eyes, skin and lungs.',
      eq: 'CH3COOH + H2O2 ⇌ CH3COOOH + H2O',
      tip: 'Use them separately and wipe in between. Never mix or store them in one bottle.',
    },
  ];

  const TOTAL = QUESTIONS.length;
  const IMG_DIR = 'images/';
  const ART_DIR = 'images/illustrations/';

  const TIERS = [
    { min: 7, id: 'safe', label: 'Lab-Grade Safe', msg: 'Sharp eye. You can spot a dangerous mix before it spots you. Share this with your roommates.' },
    { min: 5, id: 'caution', label: 'Proceed with Caution', msg: 'Good instincts, but a couple of mixes slipped past you. Review them below before your next clean.' },
    { min: 0, id: 'hazmat', label: 'Hazmat Alert', msg: 'Some of these combos can land you in the hospital. Learn the golden rule below before you clean again.' },
  ];

  /* ------------------------------------------------------------------
   * Icons (inline SVG, stroke = currentColor)
   * ------------------------------------------------------------------ */
  const svg = (d, extra = '') =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
  const ICON = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>'),
    hazard: svg('<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', ' stroke-width="3"'),
    cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', ' stroke-width="3"'),
    bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1V16h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>'),
    aid: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>'),
    phone: svg('<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.4 10.9a16 16 0 0 0 4.7 4.7l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    share: svg('<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13"/>'),
    retake: svg('<path d="M3 12a9 9 0 1 0 2.7-6.4L3 8"/><path d="M3 3v5h5"/>'),
  };
  const DIAMOND = {
    safe: '<path d="M20 28.5l5.6 5.6L36.5 23" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    caution: '<path d="M28 19v11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="36.5" r="2.5" fill="currentColor"/>',
    hazmat: '<path d="M28 17.5c-5.8 0-9.8 3.9-9.8 9 0 2.9 1.3 5.1 3.5 6.3v3.7h12.6v-3.7c2.2-1.2 3.5-3.4 3.5-6.3 0-5.1-4-9-9.8-9z" fill="currentColor"/><circle cx="24.4" cy="27.4" r="2.4" fill="#fff"/><circle cx="31.6" cy="27.4" r="2.4" fill="#fff"/><path d="M26.2 36.5v-2.6M29.8 36.5v-2.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
  };
  const diamond = (tier) =>
    `<svg class="tier-diamond" viewBox="0 0 56 56" aria-hidden="true"><rect x="10" y="10" width="36" height="36" rx="4" transform="rotate(45 28 28)" fill="#fff" stroke="currentColor" stroke-width="4"/>${DIAMOND[tier]}</svg>`;

  /* ------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion.matches ? 0 : ms));
  const pad = (n) => String(n).padStart(2, '0');

  /* "CH3COOH" → CH<sub>3</sub>COOH, "OCl^-" → OCl<sup>−</sup> */
  const chem = (s) => s
    .replace(/\^(\d*)([+-])/g, (_, n, sign) => `<sup>${n}${sign === '-' ? '−' : '+'}</sup>`)
    .replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ------------------------------------------------------------------
   * Product photos (optional): images/manifest.json → { files: [...] }
   * ------------------------------------------------------------------ */
  let photoIndex = null;
  fetch(IMG_DIR + 'manifest.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.files)) return;
      photoIndex = new Map();
      for (const file of data.files) {
        const base = file.replace(/\.[^.]+$/, '').toLowerCase();
        if (!photoIndex.has(base)) photoIndex.set(base, file);
      }
      preload();
    })
    .catch(() => {});

  function imageFor(p) {
    if (photoIndex) {
      for (const name of p.photos) {
        const file = photoIndex.get(name);
        if (file) return { src: IMG_DIR + encodeURIComponent(file), photo: true };
      }
    }
    return { src: `${ART_DIR}${p.art}.svg`, photo: false };
  }

  function preload() {
    const run = () => Object.values(PRODUCTS).forEach((p) => { new Image().src = imageFor(p).src; });
    (window.requestIdleCallback || ((fn) => setTimeout(fn, 400)))(run);
  }

  /* Swap a failed photo back to its illustration. */
  function wireImages(root) {
    root.querySelectorAll('img[data-fallback]').forEach((img) => {
      const fallback = () => {
        const fb = img.dataset.fallback;
        if (img.getAttribute('src') === fb) return;
        img.closest('.is-photo')?.classList.remove('is-photo');
        img.src = fb;
      };
      img.addEventListener('error', fallback, { once: true });
      if (img.complete && img.naturalWidth === 0) fallback();
    });
  }

  const productImg = (p) => {
    const { src, photo } = imageFor(p);
    return { html: `<img src="${src}" data-fallback="${ART_DIR}${p.art}.svg" alt="" width="120" height="140" decoding="async">`, photo };
  };

  /* ------------------------------------------------------------------
   * State + DOM
   * ------------------------------------------------------------------ */
  const main = $('#main');
  const counter = $('#counter');
  const progress = $('#progress');
  const toastEl = $('#toast');

  const state = { order: [], i: 0, answers: [], locked: false };

  function setChrome(mode) {
    const inQuiz = mode === 'quiz';
    counter.hidden = !inQuiz;
    progress.hidden = !inQuiz;
    if (!inQuiz) return;
    counter.innerHTML = `<span class="sr-only">Mix </span><b>${state.i + 1}</b> / ${TOTAL}`;
    if (progress.children.length !== TOTAL) progress.innerHTML = '<span></span>'.repeat(TOTAL);
    [...progress.children].forEach((seg, idx) => {
      const a = state.answers[idx];
      seg.className = a ? (a.correct ? 'is-correct' : 'is-wrong') : idx === state.i ? 'is-current' : '';
    });
  }

  async function show(html, mode) {
    const old = main.firstElementChild;
    if (old && old.classList.contains('view')) {
      old.classList.add('is-leaving');
      await wait(150);
    }
    main.innerHTML = html;
    const view = main.firstElementChild;
    setChrome(mode);
    wireImages(view);
    window.scrollTo(0, 0);
    $('[data-focus]', view)?.focus({ preventScroll: true });
    return view;
  }

  /* ------------------------------------------------------------------
   * Screens
   * ------------------------------------------------------------------ */
  function renderIntro() {
    const teaser = productImg(PRODUCTS.bleach);
    return show(`
      <section class="view intro" aria-labelledby="intro-title">
        <div class="hero">
          <div class="hazard" aria-hidden="true"></div>
          <p class="hero-kicker">Toxic Truth Campaign</p>
          <h1 class="hero-title" id="intro-title" tabindex="-1" data-focus>Safe or <span>Toxic?</span></h1>
          <p class="hero-sub">Tox Check Quiz</p>
          <div class="hero-mix" aria-hidden="true">
            <div class="hero-tile">${teaser.html}</div>
            <span class="hero-plus">+</span>
            <div class="hero-tile hero-tile--q">?</div>
            <p class="hero-tag">Mix it?<b>Think twice.</b></p>
          </div>
        </div>
        <p class="lead">Some everyday cleaning combos are harmless. Others release <strong>toxic gas in seconds</strong>. Can you tell which is which?</p>
        <ul class="stats">
          <li><b>08</b><span>Common mixes</span></li>
          <li><b>60s</b><span>To finish</span></li>
          <li><b>0</b><span>Sign-ups</span></li>
        </ul>
        <button class="btn btn-cta" type="button" data-action="start">Start the quiz ${ICON.arrow}</button>
      </section>`, 'intro');
  }

  function productCard(key) {
    const p = PRODUCTS[key];
    const img = productImg(p);
    return `
      <figure class="product">
        <div class="product-art${img.photo ? ' is-photo' : ''}">${img.html}</div>
        <figcaption>
          <div class="product-name">${p.name}</div>
          <div class="product-ar" lang="ar" dir="rtl">${p.ar.replace(/(\d+%)/g, '<bdi dir="ltr">$1</bdi>')}</div>
        </figcaption>
        <span class="product-formula">${chem(p.formula)}</span>
      </figure>`;
  }

  function renderQuestion() {
    state.locked = false;
    const q = QUESTIONS[state.order[state.i]];
    const [a, b] = q.mix.map((k) => PRODUCTS[k]);
    return show(`
      <section class="view question">
        <h2 class="sr-only" tabindex="-1" data-focus>Mix ${state.i + 1} of ${TOTAL}: ${a.name} plus ${b.name}</h2>
        <p class="q-eyebrow" aria-hidden="true">Mix ${pad(state.i + 1)}</p>
        <div class="mix">
          ${productCard(q.mix[0])}
          <span class="mix-plus" aria-hidden="true">+</span>
          ${productCard(q.mix[1])}
        </div>
        <p class="scenario">${q.scenario}</p>
        <div class="answer-zone">
          <p class="prompt">Is this mix safe or toxic?</p>
          <div class="choices">
            <button class="choice choice--safe" type="button" data-answer="safe">${ICON.shield}Safe</button>
            <button class="choice choice--toxic" type="button" data-answer="toxic">${ICON.hazard}Toxic</button>
          </div>
        </div>
      </section>`, 'quiz');
  }

  function feedbackHTML(q, choice, correct) {
    const verdict = q.answer === 'safe' ? 'Safe' : 'Toxic';
    const picked = choice === 'safe' ? 'Safe' : 'Toxic';
    const last = state.i === TOTAL - 1;
    return `
      <div class="feedback ${correct ? 'is-correct' : 'is-wrong'}" role="status">
        <div class="fb-head">
          <span class="fb-icon">${correct ? ICON.check : ICON.cross}</span>
          <div>
            <p class="fb-result">${correct ? 'Correct!' : 'Not quite.'}</p>
            <p class="fb-pick">You said ${picked}${correct ? '' : `. It's ${verdict}.`}</p>
          </div>
          <span class="verdict verdict--${q.answer}">${verdict}</span>
        </div>
        <h3 class="fb-headline">${chem(q.headline)}</h3>
        <p class="fb-body">${chem(q.body)}</p>
        <div class="fb-eq">${chem(q.eq)}</div>
        <div class="fb-tip">${ICON.bulb}<p><strong>Safety tip:</strong> ${chem(q.tip)}</p></div>
        <button class="btn btn-primary" type="button" data-action="next">${last ? 'See my results' : 'Next mix'} ${ICON.arrow}</button>
      </div>`;
  }

  async function answer(choice) {
    if (state.locked) return;
    state.locked = true;
    const q = QUESTIONS[state.order[state.i]];
    const correct = choice === q.answer;
    state.answers.push({ q, choice, correct });
    if (navigator.vibrate) navigator.vibrate(correct ? 12 : [18, 50, 18]);

    const zone = $('.answer-zone', main);
    const choices = $('.choices', zone);
    choices.querySelectorAll('.choice').forEach((btn) => {
      btn.disabled = true;
      btn.classList.add(btn.dataset.answer === choice ? 'is-picked' : 'is-dimmed');
    });
    setChrome('quiz');

    await wait(260);
    choices.classList.add('is-out');
    $('.prompt', zone)?.classList.add('is-out');
    await wait(150);

    zone.innerHTML = feedbackHTML(q, choice, correct);
    const next = $('[data-action="next"]', zone);
    next.focus({ preventScroll: true });

    // Bring the whole card into view without overshooting the products.
    requestAnimationFrame(() => {
      const rect = zone.getBoundingClientRect();
      const overflow = rect.bottom - window.innerHeight + 16;
      if (overflow > 0) {
        const delta = Math.min(overflow, rect.top - 12);
        window.scrollBy({ top: delta, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    });
  }

  function tierFor(score) {
    return TIERS.find((t) => score >= t.min);
  }

  async function renderResults() {
    const score = state.answers.filter((a) => a.correct).length;
    const tier = tierFor(score);
    const R = 56;
    const C = +(2 * Math.PI * R).toFixed(2);

    const recap = state.answers.map(({ q, correct }) => {
      const [a, b] = q.mix.map((k) => PRODUCTS[k].name);
      return `
        <li>
          <span class="recap-mark ${correct ? 'ok' : 'no'}" aria-label="${correct ? 'Correct' : 'Incorrect'}">${correct ? ICON.check : ICON.cross}</span>
          <span class="recap-name">${a} + ${b}</span>
          <span class="verdict verdict--${q.answer}">${q.answer === 'safe' ? 'Safe' : 'Toxic'}</span>
        </li>`;
    }).join('');

    const view = await show(`
      <section class="view results">
        <div class="score tier-${tier.id}">
          <div class="ring">
            <svg viewBox="0 0 136 136" aria-hidden="true">
              <circle class="ring-track" cx="68" cy="68" r="${R}"/>
              <circle class="ring-fill" cx="68" cy="68" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}"/>
            </svg>
            <div class="ring-text"><strong data-count>0</strong><span>of ${TOTAL} correct</span></div>
          </div>
          <div class="tier-badge">
            ${diamond(tier.id)}
            <div class="tier-text">
              <span class="tier-kicker">Your badge</span>
              <h1 class="tier-label" tabindex="-1" data-focus>${tier.label}</h1>
            </div>
          </div>
          <p class="score-msg">${tier.msg}</p>
          <p class="sr-only">You scored ${score} out of ${TOTAL}.</p>
        </div>

        <div class="rule">
          <span class="rule-kicker">The golden rule</span>
          <p>Never mix bleach with <em>anything but water.</em></p>
        </div>

        <section class="exposure" aria-labelledby="exposure-title">
          <div class="exposure-head">${ICON.aid}<h2 id="exposure-title">In Case of Exposure</h2></div>
          <ol class="steps">
            <li><span class="step-num">1</span><div><strong>Move to fresh air immediately.</strong><span>Leave the room and open windows. Don’t go back in.</span></div></li>
            <li><span class="step-num">2</span><div><strong>Rinse eyes and skin with running water for 15 minutes.</strong><span>Remove contaminated clothing.</span></div></li>
            <li><span class="step-num">3</span><div><strong>Call Emergency 123 or Poison Control.</strong><span>Especially if you cough, wheeze or feel chest tightness.</span></div></li>
          </ol>
          <a class="btn btn-danger" href="tel:123">${ICON.phone} Call 123</a>
        </section>

        <div class="actions">
          <button class="btn btn-primary" type="button" data-action="retake">${ICON.retake} Retake Quiz</button>
          <button class="btn btn-ghost" type="button" data-action="share" aria-label="Share the quiz">${ICON.share} Share</button>
        </div>

        <section class="recap" aria-labelledby="recap-title">
          <h2 id="recap-title">Your answers</h2>
          <ul>${recap}</ul>
        </section>
      </section>`, 'results');

    // Animate ring + count-up after first paint.
    const fill = $('.ring-fill', view);
    const num = $('[data-count]', view);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.strokeDashoffset = String(C * (1 - score / TOTAL));
    }));
    if (reduceMotion.matches || score === 0) { num.textContent = score; return; }
    const start = performance.now() + 200;
    const dur = 900;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      num.textContent = Math.round(score * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
   * Actions
   * ------------------------------------------------------------------ */
  function startQuiz() {
    state.order = shuffle(QUESTIONS.map((_, i) => i));
    state.i = 0;
    state.answers = [];
    renderQuestion();
  }

  function next() {
    state.i += 1;
    if (state.i < TOTAL) renderQuestion();
    else renderResults();
  }

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
  }

  async function share() {
    const score = state.answers.filter((a) => a.correct).length;
    const url = location.origin + location.pathname;
    const text = `I scored ${score}/${TOTAL} on the Tox Check Quiz. Can you tell which cleaning mixes are safe and which are toxic? #ToxicTruth`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Tox Check Quiz', text, url }); } catch (_) { /* dismissed */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      toast('Link copied. Share it!');
    } catch (_) {
      toast(url);
    }
  }

  main.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-answer]');
    if (pick) { answer(pick.dataset.answer); return; }
    const act = e.target.closest('[data-action]');
    if (!act) return;
    switch (act.dataset.action) {
      case 'start':
      case 'retake': startQuiz(); break;
      case 'next': next(); break;
      case 'share': share(); break;
    }
  });

  // Keyboard shortcuts on desktop: S = Safe, T = Toxic.
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || state.locked) return;
    if (!$('.question .choices', main)) return;
    const k = e.key.toLowerCase();
    if (k === 's') answer('safe');
    else if (k === 't') answer('toxic');
  });

  renderIntro();
  preload();
})();
