/**
 * Koda — Password Strength Checker
 * script.js
 *
 * Evaluates passwords in real time and updates the UI:
 *  - Strength meter bar (colour + width)
 *  - Strength badge label
 *  - Individual criteria checklist
 *  - Dynamic suggestions
 *  - Score counter & character count
 */

(() => {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────── */
  const input       = document.getElementById('password-input');
  const toggleBtn   = document.getElementById('toggle-btn');
  const toggleIcon  = document.getElementById('toggle-icon');
  const meterBar    = document.getElementById('meter-bar');
  const meterBadge  = document.getElementById('meter-badge');
  const scoreValue  = document.getElementById('score-value');
  const charCount   = document.getElementById('char-count');
  const suggList    = document.getElementById('suggestions-list');

  /* Criteria elements keyed by id suffix */
  const criteria = {
    length:  document.getElementById('crit-length'),
    upper:   document.getElementById('crit-upper'),
    lower:   document.getElementById('crit-lower'),
    number:  document.getElementById('crit-number'),
    special: document.getElementById('crit-special'),
  };

  /* ── Strength level config ───────────────────────── */
  const LEVELS = [
    { score: 0, label: '—',      cls: '',       pct: 0   },
    { score: 1, label: 'Weak',   cls: 'weak',   pct: 20  },
    { score: 2, label: 'Fair',   cls: 'fair',   pct: 45  },
    { score: 3, label: 'Good',   cls: 'good',   pct: 68  },
    { score: 4, label: 'Strong', cls: 'strong', pct: 85  },
    { score: 5, label: 'Strong', cls: 'strong', pct: 100 },
  ];

  /* ── Criteria icon helpers ───────────────────────── */
  const ICON_MET  = '<i class="fa-solid fa-circle-check"></i>';
  const ICON_FAIL = '<i class="fa-solid fa-circle-xmark"></i>';

  function setCriterion(el, met) {
    el.setAttribute('data-met', met ? 'true' : 'false');
    el.querySelector('.crit-icon').innerHTML = met ? ICON_MET : ICON_FAIL;
  }

  /* ── Main evaluation ─────────────────────────────── */
  function evaluate(password) {
    const len     = password.length;
    const hasMin  = len >= 8;
    const hasUp   = /[A-Z]/.test(password);
    const hasLow  = /[a-z]/.test(password);
    const hasNum  = /[0-9]/.test(password);
    const hasSpc  = /[^A-Za-z0-9]/.test(password);

    /* Score = number of criteria met (0–5) */
    const score = [hasMin, hasUp, hasLow, hasNum, hasSpc].filter(Boolean).length;

    /* Update criteria list */
    setCriterion(criteria.length,  hasMin);
    setCriterion(criteria.upper,   hasUp);
    setCriterion(criteria.lower,   hasLow);
    setCriterion(criteria.number,  hasNum);
    setCriterion(criteria.special, hasSpc);

    /* Update meter */
    const level = LEVELS[score];
    const allClasses = ['weak', 'fair', 'good', 'strong'];

    meterBar.style.width = len === 0 ? '0%' : level.pct + '%';
    meterBar.className   = 'meter-bar ' + (len === 0 ? '' : level.cls);
    meterBadge.className = 'meter-badge ' + (len === 0 ? '' : level.cls);
    meterBadge.textContent = len === 0 ? '—' : level.label;

    /* Update score pill */
    scoreValue.textContent = len === 0 ? '0' : score;

    /* Update char count */
    charCount.textContent = len === 1 ? '1 character' : `${len} characters`;

    /* Build suggestions */
    buildSuggestions(password, { hasMin, hasUp, hasLow, hasNum, hasSpc, score });
  }

  /* ── Suggestions ─────────────────────────────────── */
  function buildSuggestions(password, { hasMin, hasUp, hasLow, hasNum, hasSpc, score }) {
    const tips = [];

    if (password.length === 0) {
      tips.push('Start typing to receive personalised suggestions.');
    } else {
      if (!hasMin)  tips.push(`Add ${8 - password.length} more character${8 - password.length !== 1 ? 's' : ''} to reach the minimum length.`);
      if (!hasUp)   tips.push('Include at least one uppercase letter (e.g. A, B, C).');
      if (!hasLow)  tips.push('Include at least one lowercase letter (e.g. a, b, c).');
      if (!hasNum)  tips.push('Add a number (0–9) to increase entropy.');
      if (!hasSpc)  tips.push('Use a special character such as !, @, #, $, % or &.');

      /* Extra tips for near-perfect passwords */
      if (score === 5 && password.length < 12)
        tips.push('Great password! Making it 12+ characters would make it even harder to crack.');
      if (score === 5 && password.length >= 12)
        tips.push(''); // handled below as all-good
    }

    /* Render */
    suggList.innerHTML = '';

    if (score === 5 && password.length >= 12) {
      /* All criteria met and long — celebrate */
      const li = document.createElement('li');
      li.className = 'suggestion-item all-good';
      li.textContent = 'Excellent! Your password meets all security criteria.';
      suggList.appendChild(li);
    } else {
      tips.forEach(tip => {
        if (!tip) return;
        const li = document.createElement('li');
        li.className = 'suggestion-item';
        li.textContent = tip;
        suggList.appendChild(li);
      });
    }
  }

  /* ── Toggle visibility ───────────────────────────── */
  toggleBtn.addEventListener('click', () => {
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    toggleIcon.className = isHidden
      ? 'fa-solid fa-eye-slash'
      : 'fa-solid fa-eye';
    toggleBtn.title = isHidden ? 'Hide password' : 'Show password';
    input.focus();
  });

  /* ── Live evaluation ─────────────────────────────── */
  input.addEventListener('input', () => evaluate(input.value));

  /* ── Initial state ───────────────────────────────── */
  evaluate('');

})();
