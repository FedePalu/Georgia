/* =========================================
   VALENTINE'S PAGE — MAIN JS
   Scroll reveal, interactions & geography quiz
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------
     SCROLL REVEAL
  ------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  /* ------------------------------------------
     PARALLAX ON HERO
  ------------------------------------------ */
  const hero = document.getElementById('hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const heroHeight = hero.offsetHeight;
      if (scrolled < heroHeight) {
        const hc = hero.querySelector('.hero-content');
        if (hc) {
          hc.style.transform = `translateY(${scrolled * 0.3}px)`;
          hc.style.opacity = 1 - (scrolled / heroHeight) * 1.2;
        }
      }
    }, { passive: true });
  }

  /* ------------------------------------------
     SMOOTH IMAGE LOADING
  ------------------------------------------ */
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.6s ease';
    if (img.complete) { img.style.opacity = '1'; }
    else {
      img.addEventListener('load', () => { img.style.opacity = '1'; });
      img.addEventListener('error', () => {
        img.style.opacity = '1';
        img.parentElement.style.background = 'linear-gradient(135deg, #e8f0ec, #d4c08e)';
        img.parentElement.style.minHeight = '250px';
        img.style.display = 'none';
      });
    }
  });

  /* ------------------------------------------
     FLOATING HEARTS IN FINALE
  ------------------------------------------ */
  const finale = document.getElementById('valentine');
  if (finale) {
    const s = document.createElement('style');
    s.textContent = `@keyframes floatHeart{0%{transform:translateY(0) rotate(0deg) scale(1);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateY(-400px) rotate(35deg) scale(.5);opacity:0}}`;
    document.head.appendChild(s);
    const createHeart = () => {
      const h = document.createElement('div');
      h.innerHTML = '&#10084;';
      h.style.cssText = `position:absolute;font-size:${Math.random()*16+10}px;color:rgba(197,165,90,${Math.random()*0.15+0.05});left:${Math.random()*100}%;bottom:-20px;pointer-events:none;animation:floatHeart ${Math.random()*4+5}s linear forwards;`;
      finale.appendChild(h);
      h.addEventListener('animationend', () => h.remove());
    };
    const hObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target._hi = setInterval(createHeart, 600);
        else if (e.target._hi) clearInterval(e.target._hi);
      });
    }, { threshold: 0.2 });
    hObs.observe(finale);
  }

  /* ------------------------------------------
     GALLERY HOVER TILT
  ------------------------------------------ */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const r = item.getBoundingClientRect();
      const rx = ((e.clientY - r.top) - r.height/2) / (r.height/2) * -5;
      const ry = ((e.clientX - r.left) - r.width/2) / (r.width/2) * 5;
      item.style.transform = `perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`;
    });
    item.addEventListener('mouseleave', () => { item.style.transform = ''; });
  });

  /* ==========================================
     GEOGRAPHY QUIZ
  ========================================== */

  // ---- 16-bit Pixel Art Chick ----
  function chickSVG() {
    return `<svg viewBox="0 0 18 18" width="58" height="58" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <!-- Top of head (highlight) -->
      <rect x="6" y="0" width="1" height="1" fill="#FFE680"/>
      <rect x="7" y="0" width="1" height="1" fill="#FFF3B0"/>
      <rect x="8" y="0" width="1" height="1" fill="#FFF3B0"/>
      <rect x="9" y="0" width="1" height="1" fill="#FFE680"/>
      <!-- Row 1 -->
      <rect x="4" y="1" width="1" height="1" fill="#FFE680"/>
      <rect x="5" y="1" width="1" height="1" fill="#FFF3B0"/>
      <rect x="6" y="1" width="1" height="1" fill="#FFF3B0"/>
      <rect x="7" y="1" width="1" height="1" fill="#FFFDD0"/>
      <rect x="8" y="1" width="1" height="1" fill="#FFFDD0"/>
      <rect x="9" y="1" width="1" height="1" fill="#FFF3B0"/>
      <rect x="10" y="1" width="1" height="1" fill="#FFE680"/>
      <rect x="11" y="1" width="1" height="1" fill="#FFE680"/>
      <!-- Row 2 -->
      <rect x="3" y="2" width="1" height="1" fill="#FFE680"/>
      <rect x="4" y="2" width="1" height="1" fill="#FFF3B0"/>
      <rect x="5" y="2" width="1" height="1" fill="#FFFDD0"/>
      <rect x="6" y="2" width="1" height="1" fill="#FFFDD0"/>
      <rect x="7" y="2" width="1" height="1" fill="#FFF3B0"/>
      <rect x="8" y="2" width="1" height="1" fill="#FFF3B0"/>
      <rect x="9" y="2" width="1" height="1" fill="#FFE680"/>
      <rect x="10" y="2" width="1" height="1" fill="#FFE680"/>
      <rect x="11" y="2" width="1" height="1" fill="#FFD43B"/>
      <rect x="12" y="2" width="1" height="1" fill="#FFD43B"/>
      <!-- Row 3 -->
      <rect x="2" y="3" width="1" height="1" fill="#FFE680"/>
      <rect x="3" y="3" width="1" height="1" fill="#FFE680"/>
      <rect x="4" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="5" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="6" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="7" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="8" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="9" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="10" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="11" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="12" y="3" width="1" height="1" fill="#FFD43B"/>
      <rect x="13" y="3" width="1" height="1" fill="#FFD43B"/>
      <!-- Row 4 — eyes -->
      <rect x="2" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="3" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="4" y="4" width="2" height="2" fill="#222"/>
      <rect x="5" y="4" width="1" height="1" fill="#fff"/>
      <rect x="6" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="7" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="8" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="9" y="4" width="2" height="2" fill="#222"/>
      <rect x="10" y="4" width="1" height="1" fill="#fff"/>
      <rect x="11" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="12" y="4" width="1" height="1" fill="#FFD43B"/>
      <rect x="13" y="4" width="1" height="1" fill="#FFD43B"/>
      <!-- Row 5 -->
      <rect x="2" y="5" width="2" height="1" fill="#FFD43B"/>
      <rect x="6" y="5" width="3" height="1" fill="#FFD43B"/>
      <rect x="11" y="5" width="3" height="1" fill="#FFD43B"/>
      <!-- Row 6 — beak -->
      <rect x="2" y="6" width="12" height="1" fill="#FFD43B"/>
      <rect x="14" y="6" width="2" height="1" fill="#FF8C00"/>
      <rect x="16" y="6" width="1" height="1" fill="#E67300"/>
      <!-- Row 7 — beak lower + blush -->
      <rect x="2" y="7" width="12" height="1" fill="#FFD43B"/>
      <rect x="4" y="7" width="2" height="1" fill="#FFB7B7"/>
      <rect x="10" y="7" width="2" height="1" fill="#FFB7B7"/>
      <rect x="14" y="7" width="2" height="1" fill="#E67300"/>
      <!-- Row 8 -->
      <rect x="2" y="8" width="12" height="1" fill="#FFD43B"/>
      <!-- Row 9 — wing shadow -->
      <rect x="3" y="9" width="10" height="1" fill="#FFD43B"/>
      <rect x="3" y="9" width="1" height="1" fill="#E6B800"/>
      <rect x="4" y="9" width="4" height="1" fill="#DAA520"/>
      <rect x="8" y="9" width="1" height="1" fill="#E6B800"/>
      <!-- Row 10 -->
      <rect x="3" y="10" width="10" height="1" fill="#FFD43B"/>
      <!-- Row 11 — lower body shadow -->
      <rect x="4" y="11" width="8" height="1" fill="#E6B800"/>
      <!-- Row 12 -->
      <rect x="5" y="12" width="6" height="1" fill="#E6B800"/>
      <!-- Row 13 -->
      <rect x="6" y="13" width="4" height="1" fill="#DAA520"/>
      <!-- Feet row 14 -->
      <rect x="4" y="14" width="2" height="1" fill="#FF8C00"/>
      <rect x="10" y="14" width="2" height="1" fill="#FF8C00"/>
      <!-- Feet toes row 15 -->
      <rect x="3" y="15" width="1" height="1" fill="#FF8C00"/>
      <rect x="6" y="15" width="1" height="1" fill="#FF8C00"/>
      <rect x="9" y="15" width="1" height="1" fill="#FF8C00"/>
      <rect x="12" y="15" width="1" height="1" fill="#FF8C00"/>
      <!-- Toe tips row 16 -->
      <rect x="2" y="16" width="1" height="1" fill="#E67300"/>
      <rect x="7" y="16" width="1" height="1" fill="#E67300"/>
      <rect x="8" y="16" width="1" height="1" fill="#E67300"/>
      <rect x="13" y="16" width="1" height="1" fill="#E67300"/>
    </svg>`;
  }

  // ---- Italy Silhouette SVG (more realistic) ----
  const italySVG = `<svg viewBox="0 0 240 400" width="150" height="250" xmlns="http://www.w3.org/2000/svg">
    <!-- Mainland Italy -->
    <path d="
      M 55,58 C 65,48 80,38 100,30 C 120,24 142,22 160,26 C 172,30 182,38 190,50
      L 184,56 L 176,52 L 170,48 L 164,52
      C 162,60 160,70 158,82
      C 156,94 154,106 152,118
      C 150,126 150,132 154,138
      C 158,142 164,146 168,148
      C 166,154 162,156 156,154
      C 152,152 148,148 146,150
      C 142,158 138,168 134,180
      C 132,188 134,194 140,200
      C 146,206 154,210 162,214
      C 168,218 174,224 176,232
      C 174,238 168,240 160,236
      C 154,232 148,226 140,224
      C 132,222 126,226 120,234
      C 114,242 106,252 98,262
      C 92,270 84,278 78,284
      C 72,290 66,294 62,300
      C 66,306 72,308 78,304
      C 84,298 88,290 92,282
      C 94,276 94,268 92,260
      C 90,248 86,236 82,224
      C 78,208 74,192 70,176
      C 66,160 62,144 60,128
      C 58,112 56,96 54,82
      C 52,70 52,62 55,58 Z
    " fill="#333"/>
    <!-- Sicily -->
    <path d="
      M 56,318 C 62,310 74,304 88,302
      C 100,302 112,306 118,314
      C 120,320 116,328 106,334
      C 94,338 78,338 66,332
      C 58,328 54,324 56,318 Z
    " fill="#333"/>
    <!-- Sardinia -->
    <path d="
      M 18,150 C 22,138 30,132 38,134
      C 44,136 48,144 48,156
      C 48,168 44,180 38,188
      C 32,192 24,190 20,182
      C 14,172 14,160 18,150 Z
    " fill="#333"/>
  </svg>`;

  // ---- Quiz Data ----
  const quizData = [
    {
      question: 'Which one is the flag of Georgia?',
      type: 'flags',
      options: [
        { html: '<img src="https://flagcdn.com/w160/ge.png" alt="Flag">', label: 'Georgia', correct: true },
        { html: '<img src="https://flagcdn.com/w160/ch.png" alt="Flag">', label: 'Switzerland' },
        { html: '<img src="https://flagcdn.com/w160/dk.png" alt="Flag">', label: 'Denmark' },
        { html: '<img src="https://flagcdn.com/w160/gb-eng.png" alt="Flag">', label: 'England' }
      ]
    },
    {
      question: 'What is the capital of Lithuania?',
      type: 'text',
      options: [
        { text: 'Riga' },
        { text: 'Vilnius', correct: true },
        { text: 'Tallinn' },
        { text: 'Warsaw' }
      ]
    },
    {
      question: 'Which country is this?',
      type: 'silhouette',
      media: italySVG,
      options: [
        { text: 'Italy', correct: true },
        { text: 'Greece' },
        { text: 'Croatia' },
        { text: 'Portugal' }
      ]
    },
    {
      question: 'What is the only country where Coca-Cola is not sold?',
      type: 'text',
      options: [
        { text: 'Cuba', correct: true },
        { text: 'Venezuela' },
        { text: 'Iran' },
        { text: 'Russia' }
      ]
    },
    {
      question: 'Which of these countries has just one syllable in its name?',
      type: 'text',
      options: [
        { text: 'Spain', correct: true },
        { text: 'Italy' },
        { text: 'Germany' },
        { text: 'Portugal' }
      ]
    }
  ];

  // ---- Quiz State ----
  let quizLives = 3;
  let quizCurrent = 0;

  const overlay   = document.getElementById('quizOverlay');
  const quizBody  = document.getElementById('quizBody');
  const livesEl   = document.getElementById('quizLives');
  const progressEl = document.getElementById('quizProgress');
  const startBtn  = document.getElementById('startQuizBtn');
  const closeBtn  = document.getElementById('quizCloseBtn');

  // Fisher-Yates shuffle
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Render 3 chick lives
  function renderLives() {
    livesEl.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const c = document.createElement('div');
      c.className = 'chick-container' + (i >= quizLives ? ' dead' : '');
      c.innerHTML = chickSVG();
      livesEl.appendChild(c);
    }
  }

  // Render current question
  function renderQuestion() {
    if (quizCurrent >= quizData.length) { showResult(true); return; }

    const q = quizData[quizCurrent];
    progressEl.textContent = `Question ${quizCurrent + 1} / ${quizData.length}`;

    let mediaHTML = '';
    if (q.type === 'silhouette' && q.media) {
      mediaHTML = `<div class="quiz-media">${q.media}</div>`;
    }

    const shuffled = shuffle(q.options);

    let opts = '<div class="quiz-options">';
    shuffled.forEach((opt, i) => {
      const correct = opt.correct ? 'true' : 'false';
      if (q.type === 'flags') {
        opts += `<button class="quiz-option" data-correct="${correct}">${opt.html}</button>`;
      } else {
        opts += `<button class="quiz-option" data-correct="${correct}">${opt.text}</button>`;
      }
    });
    opts += '</div>';

    quizBody.innerHTML = `<p class="quiz-question">${q.question}</p>${mediaHTML}${opts}`;

    quizBody.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', handleAnswer);
    });
  }

  // Handle answer — DON'T advance on wrong, only block that option
  function handleAnswer(e) {
    const btn = e.currentTarget;
    if (btn.classList.contains('disabled')) return;

    const isCorrect = btn.dataset.correct === 'true';

    if (isCorrect) {
      // Correct! Disable all, highlight correct, advance
      quizBody.querySelectorAll('.quiz-option').forEach(b => b.classList.add('disabled'));
      btn.classList.add('correct');

      setTimeout(() => {
        quizCurrent++;
        renderQuestion();
      }, 1000);
    } else {
      // Wrong — block only this button, lose a life
      btn.classList.add('wrong', 'disabled');
      btn.style.pointerEvents = 'none';
      quizLives--;
      renderLives();

      // Shake animation on wrong button
      btn.style.animation = 'shake 0.4s ease';
      setTimeout(() => { btn.style.animation = ''; }, 400);

      if (quizLives <= 0) {
        // Disable all remaining buttons, show game over
        quizBody.querySelectorAll('.quiz-option').forEach(b => b.classList.add('disabled'));
        setTimeout(() => showResult(false), 800);
      }
      // Otherwise, question stays — player can try remaining options
    }
  }

  // Show result screen
  function showResult(won) {
    const title = won ? 'YOU WIN!' : 'GAME OVER';
    const cls   = won ? 'win' : 'lose';
    const imgId = won ? '1zFSREjuPNhRxMLCT8PrvTv4N6Ty08rYe' : '10vkE-C800kkRpM-jYImqE1a5NLKn5X3r';
    const msg   = won
      ? 'Geography master! You really are a chicken.'
      : 'Better luck next time! You are not a chicken.';

    quizBody.innerHTML = `
      <div class="quiz-result">
        <p class="quiz-result-title ${cls}">${title}</p>
        <img class="quiz-result-img" src="https://drive.google.com/thumbnail?id=${imgId}&sz=w800" alt="${title}">
        <p class="quiz-result-msg">${msg}</p>
        <button class="quiz-play-again" id="playAgainBtn">Play Again</button>
      </div>`;

    document.getElementById('playAgainBtn').addEventListener('click', startQuiz);
  }

  // Start / restart quiz
  function startQuiz() {
    quizLives = 3;
    quizCurrent = 0;
    renderLives();
    renderQuestion();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close quiz
  function closeQuiz() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Shake animation for wrong answers
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // Event listeners
  if (startBtn) startBtn.addEventListener('click', startQuiz);
  if (closeBtn) closeBtn.addEventListener('click', closeQuiz);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeQuiz(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeQuiz();
  });

  /* ------------------------------------------
     CONSOLE EASTER EGG
  ------------------------------------------ */
  console.log('%c❤️ Made with love for you ❤️', 'font-size: 20px; color: #11553c; font-family: cursive;');
});
