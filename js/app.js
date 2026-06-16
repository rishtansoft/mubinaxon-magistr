/* =========================================================
   app.js — Navigatsiya, test logikasi, natija va render
   ========================================================= */

(() => {
  'use strict';

  /* =====================================================
     Yordamchi funksiyalar
     ===================================================== */
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================
     Render — Bosh sahifa ikonkalari va medalyon
     ===================================================== */
  $('#hc1').innerHTML = SHAPE.uchburchak();
  $('#hc2').innerHTML = SHAPE.qushDaraxt();
  $('#hc3').innerHTML = SHAPE.shar();
  $('#medallion').innerHTML = SHAPE.medallion();

  /* =====================================================
     Render — O'rganish bo'limi kartalari
     ===================================================== */
  $('#learnGrid').innerHTML = LEARN.map(l => {
    const clickable = !!l.lessonId;
    const tag = clickable ? 'button' : 'article';
    const attrs = clickable
      ? `class="lcard lcard-link" data-lesson="${l.lessonId}" aria-label="${l.title} mavzusini batafsil o'rganish"`
      : 'class="lcard"';
    const cta = clickable
      ? `<span class="lcard-cta" aria-hidden="true">Batafsil o'rganish →</span>`
      : '';
    return `
      <${tag} ${attrs}>
        <div class="art" aria-hidden="true">${l.svg}</div>
        <div class="lcard-text">
          <h3>${l.title}</h3>
          <p>${l.text}</p>
          ${cta}
        </div>
      </${tag}>
    `;
  }).join('');

  /* =====================================================
     Render — Mavzu tanlash kartalari
     ===================================================== */
  const allCount = TOPICS.reduce((s, t) => s + t.questions.length, 0);

  const topicCardsHTML = TOPICS.map((t, i) => `
    <button class="topic ${t.cls}" data-topic="${t.id}" aria-label="${t.name} mavzusidagi testni boshlash">
      <span class="tnum">Mavzu ${i + 1}</span>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <span class="cnt">${t.questions.length} ta savol</span>
      <div class="tco" aria-hidden="true">${t.co}</div>
    </button>
  `).join('') + `
    <button class="topic t-all" data-topic="all" aria-label="Aralash testni boshlash">
      <span class="tnum">Hammasi</span>
      <h3>Aralash test</h3>
      <p>Barcha mavzular birgalikda</p>
      <span class="cnt">${allCount} ta savol</span>
      <div class="tco" aria-hidden="true">${SHAPE.yulduz('#ffffff')}</div>
    </button>
  `;

  $('#topicGrid').innerHTML = topicCardsHTML;

  /* =====================================================
     Navigatsiya — ekranlar almashish
     ===================================================== */
  function go(id) {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const target = $('#' + id);
    if (!target) return;
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

    // Fokusni mantiqiy yo'naltirish
    const heading = target.querySelector('h1, h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
  window.go = go;

  /* Bog'lash: data-go / data-topic / data-lesson atributli barcha tugmalar */
  document.addEventListener('click', (e) => {
    const goBtn = e.target.closest('[data-go]');
    if (goBtn) {
      go(goBtn.dataset.go);
      return;
    }
    const topicBtn = e.target.closest('[data-topic]');
    if (topicBtn) {
      startQuiz(topicBtn.dataset.topic);
      return;
    }
    const lessonBtn = e.target.closest('[data-lesson]');
    if (lessonBtn) {
      openLesson(lessonBtn.dataset.lesson);
      return;
    }
  });

  $('#quitBtn').addEventListener('click', () => quitQuiz());
  $('#nextBtn').addEventListener('click', () => nextQuestion());

  /* =====================================================
     LESSON — Mavzu chuqur o'rganish sahifasini render qilish
     ===================================================== */
  function openLesson(lessonId) {
    const L = LESSONS[lessonId];
    if (!L) return;

    $('#lessonTitle').textContent = L.title;

    const sectionsHTML = L.sections.map(s => {
      const bulletsHTML = s.bullets && s.bullets.length
        ? `<ul>${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`
        : '';

      const compareHTML = s.compare
        ? `
          <table class="compare-table">
            <thead>
              <tr>${s.compare.head.map(h => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${s.compare.rows.map(r =>
                `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`
              ).join('')}
            </tbody>
          </table>
        `
        : '';

      const lifeHTML = s.life && s.life.length
        ? `
          <div class="life-examples">
            <h3>🌍 Hayotda qayerda uchraydi?</h3>
            <div class="life-grid">
              ${s.life.map(it =>
                `<div class="life-item">
                  <span class="life-ic" aria-hidden="true">${it.ic}</span>
                  <span class="life-txt">${it.txt}</span>
                </div>`
              ).join('')}
            </div>
          </div>
        `
        : '';

      return `
        <section class="lesson-section">
          <h2><span class="ls-num">${s.n}</span> ${s.title}</h2>
          <div class="ls-body">
            <div class="ls-art" aria-hidden="true">${s.svg}</div>
            <div class="ls-text">
              <p>${s.body}</p>
              ${bulletsHTML}
              ${compareHTML}
            </div>
          </div>
          ${lifeHTML}
        </section>
      `;
    }).join('');

    const keyFactHTML = L.keyFact
      ? `
        <div class="lesson-key">
          <div class="lk-ic" aria-hidden="true">${L.keyFact.icon}</div>
          <div>
            <strong>${L.keyFact.title}</strong>
            <p>${L.keyFact.body}</p>
          </div>
        </div>
      `
      : '';

    const tryHTML = L.try
      ? `
        <div class="try-box">
          <h3>${L.try.title}</h3>
          <p>${L.try.body}</p>
        </div>
      `
      : '';

    $('#lessonBody').innerHTML = `
      <header class="lesson-hero">
        <div class="lh-text">
          <span class="lh-pill">${L.pill}</span>
          <h1>${L.title}</h1>
          <p class="lh-sub">${L.intro}</p>
        </div>
        <div class="lh-art" aria-hidden="true">${L.heroSvg}</div>
      </header>

      ${keyFactHTML}

      ${sectionsHTML}

      ${tryHTML}
    `;

    // "Mavzu testini yechish" tugmasi — har gal mos topicId ga bog'lansin
    const qBtn = $('#lessonQuizBtn');
    qBtn.textContent = (L.quizTopicId === 'all')
      ? "🎯 Aralash testni boshlash →"
      : "🎯 Shu mavzudagi testni yechish →";
    qBtn.onclick = () => startQuiz(L.quizTopicId);

    go('lesson');
  }
  window.openLesson = openLesson;

  /* =====================================================
     Quiz state
     ===================================================== */
  let quiz = null;
  let quizStartTime = 0;

  function buildQuestions(topicId) {
    if (topicId === 'all') {
      const arr = [];
      TOPICS.forEach(t => t.questions.forEach(q => arr.push({ ...q, _topic: t.name })));
      return arr;
    }
    const t = TOPICS.find(t => t.id === topicId);
    return t.questions.map(q => ({ ...q, _topic: t.name }));
  }

  function startQuiz(topicId) {
    const title = topicId === 'all'
      ? "Aralash test"
      : TOPICS.find(t => t.id === topicId).name;

    quiz = {
      topicId,
      title,
      items: buildQuestions(topicId),
      idx: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      answers: [], // {questionIdx, picked, correct}
      answered: false,
    };
    quizStartTime = Date.now();

    $('#quizTitle').textContent = title;
    go('quiz');
    renderQuestion();
  }

  function quitQuiz() {
    quiz = null;
    go('topics');
  }

  /* =====================================================
     Savolni ekranga chiqarish
     ===================================================== */
  function renderQuestion() {
    const q = quiz.items[quiz.idx];
    quiz.answered = false;

    // Sarlavha — progress va hisoblar
    $('#qcount').textContent = `${quiz.idx + 1} / ${quiz.items.length}`;
    $('#starCount').textContent = `⭐ ${quiz.score}`;
    $('#prog').style.width = (quiz.idx / quiz.items.length * 100) + '%';

    // Streak
    const streakEl = $('#streakCount');
    if (quiz.streak >= 2) {
      streakEl.hidden = false;
      streakEl.textContent = `🔥 ${quiz.streak}`;
    } else {
      streakEl.hidden = true;
    }

    // Savol matni
    $('#qprompt').textContent = q.prompt;

    // Katta illustratsiya (media)
    const media = $('#qmedia');
    if (q.media) {
      media.hidden = false;
      media.innerHTML = q.media;
    } else {
      media.hidden = true;
      media.innerHTML = '';
    }

    // Variantlar
    const opts = $('#opts');
    opts.className = 'opts' + (q.cols ? ' cols' : '');
    opts.innerHTML = q.options.map((o, i) => {
      const inside = o.svg
        ? o.svg
        : `<span>${o.t}</span>`;
      return `
        <button class="opt" data-i="${i}" role="radio" aria-checked="false"
          aria-label="${i + 1}-variant${o.t ? ': ' + o.t : ''}">
          <span class="opt-num" aria-hidden="true">${i + 1}</span>
          ${inside}
        </button>
      `;
    }).join('');

    // Variant tugmalariga hodisa
    $$('#opts .opt').forEach(btn => {
      btn.addEventListener('click', () => answer(parseInt(btn.dataset.i, 10)));
    });

    // Izoh panelini yashirish
    const fb = $('#feedback');
    fb.className = 'feedback';

    // Birinchi variantga fokus
    const firstOpt = $('#opts .opt');
    if (firstOpt && !prefersReducedMotion()) {
      setTimeout(() => firstOpt.focus({ preventScroll: true }), 60);
    }
  }

  /* =====================================================
     Javob berish
     ===================================================== */
  function answer(i) {
    if (!quiz || quiz.answered) return;
    quiz.answered = true;

    const q = quiz.items[quiz.idx];
    const correct = q.correct;
    const buttons = $$('#opts .opt');

    // Variantlarni bloklash
    buttons.forEach(b => {
      b.disabled = true;
      b.setAttribute('aria-checked', b.dataset.i == i ? 'true' : 'false');
    });
    buttons[correct].classList.add('correct');

    const isCorrect = (i === correct);

    if (!isCorrect) {
      buttons[i].classList.add('wrong');
      buttons.forEach((b, bi) => {
        if (bi !== correct && bi !== i) b.classList.add('dim');
      });
      quiz.streak = 0;
    } else {
      buttons.forEach((b, bi) => {
        if (bi !== correct) b.classList.add('dim');
      });
      quiz.score++;
      quiz.streak++;
      if (quiz.streak > quiz.bestStreak) quiz.bestStreak = quiz.streak;

      // Yulduz hisobini "ramka"
      const sc = $('#starCount');
      sc.textContent = `⭐ ${quiz.score}`;
      sc.classList.add('bump');
      setTimeout(() => sc.classList.remove('bump'), 400);

      // Streakni yangilash
      const streakEl = $('#streakCount');
      if (quiz.streak >= 2) {
        streakEl.hidden = false;
        streakEl.textContent = `🔥 ${quiz.streak}`;
      }

      rewardStars();

      // Streak signalligi
      if (quiz.streak === 3) toast("Zo'r! 3 ta ketma-ket to'g'ri 🔥");
      else if (quiz.streak === 5) toast("Ajoyib zanjir! 5 ta to'g'ri 🌟");
      else if (quiz.streak === 7) toast("Aql bovar qilmas! 7 ta ketma-ket 🚀");
    }

    // Javobni eslab qolish (xato javoblarni keyin ko'rsatish uchun)
    quiz.answers.push({ qIdx: quiz.idx, picked: i, correct, isCorrect });

    // Izoh panelini chiqarish
    const fb = $('#feedback');
    const fhead = $('#fhead');
    const fbody = $('#fbody');
    const isLast = quiz.idx === quiz.items.length - 1;
    $('#nextBtn').textContent = isLast ? "Natijani ko'rish 🎉" : "Keyingi savol →";

    if (isCorrect) {
      fb.className = 'feedback ok show';
      fhead.innerHTML = "✅ To'g'ri javob!";
      fbody.textContent = q.ok;
    } else {
      fb.className = 'feedback no show';
      fhead.innerHTML = "💡 Keling, birga ko'ramiz";
      fbody.textContent = q.no;
    }

    // "Keyingi" tugmasiga fokus
    setTimeout(() => $('#nextBtn').focus({ preventScroll: false }), 100);

    fb.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  /* =====================================================
     Keyingi savol / natija
     ===================================================== */
  function nextQuestion() {
    if (!quiz) return;
    if (quiz.idx < quiz.items.length - 1) {
      quiz.idx++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else {
      showResult();
    }
  }

  /* =====================================================
     Rag'bat — uchuvchi yulduzlar
     ===================================================== */
  function rewardStars() {
    if (prefersReducedMotion()) return;
    const layer = $('#reward');
    const cx = window.innerWidth / 2;
    const cy = Math.min(window.innerHeight * 0.4, 320);
    for (let k = 0; k < 8; k++) {
      const s = document.createElement('div');
      s.className = 'rstar';
      s.textContent = (k % 3 === 0) ? '⭐' : (k % 3 === 1 ? '✨' : '🌟');
      s.style.left = (cx + (Math.random() * 240 - 120)) + 'px';
      s.style.top  = (cy + (Math.random() * 50 - 25)) + 'px';
      s.style.fontSize = (16 + Math.random() * 20) + 'px';
      s.style.animationDelay = (Math.random() * 0.18) + 's';
      layer.appendChild(s);
      setTimeout(() => s.remove(), 1400);
    }
  }

  /* =====================================================
     Toast (yumshoq bildirishnoma)
     ===================================================== */
  let toastTimer = null;
  function toast(message) {
    const t = $('#toast');
    t.textContent = message;
    t.hidden = false;
    requestAnimationFrame(() => t.classList.add('show'));
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => { t.hidden = true; }, 280);
    }, 2200);
  }

  /* =====================================================
     Natija ekrani
     ===================================================== */
  function showResult() {
    const total = quiz.items.length;
    const score = quiz.score;
    const pct = score / total;
    const elapsed = Math.max(0, Math.round((Date.now() - quizStartTime) / 1000));

    $('#prog').style.width = '100%';

    // 0..3 yulduzli baho
    const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct >= 0.3 ? 1 : 0;
    $('#rStars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    $('#rStars').setAttribute('aria-label', `${stars} dan 3 ta yulduz`);
    $('#rScore').textContent = `${total} tadan ${score} ta to'g'ri`;

    // Sarlavha va xabar
    let title, msg;
    if (pct === 1) {
      title = "Ajoyib! 🏆";
      msg = "Barcha savollarga to'g'ri javob berding. Sen haqiqiy geometriya bilimdonisan!";
    } else if (pct >= 0.6) {
      title = "Barakalla! 🌟";
      msg = "Juda yaxshi natija. Yana bir bor mashq qilsang, hammasi a'lo bo'ladi!";
    } else if (pct >= 0.3) {
      title = "Yaxshi harakat! 💪";
      msg = "Sen yaxshi boshlading. Avval 'O'rganish' bo'limini ko'rib, qaytadan urinib ko'r.";
    } else {
      title = "Hechqisi yo'q! 🙂";
      msg = "Xato qilish — o'rganishning bir qismi. 'O'rganish' bo'limidan boshlasang, albatta uddalaysan!";
    }

    $('#rTitle').textContent = title;
    $('#rMsg').textContent = msg;
    $('#badge').innerHTML = SHAPE.resultBadge(score);

    // Statistikalar
    $('#rPct').textContent  = Math.round(pct * 100) + '%';
    $('#rBest').textContent = quiz.bestStreak;
    $('#rTime').textContent = formatTime(elapsed);

    // Xato javoblar (review)
    const wrongs = quiz.answers.filter(a => !a.isCorrect);
    const reviewBtn = $('#reviewBtn');
    const reviewBox = $('#reviewBox');
    reviewBox.hidden = true;

    if (wrongs.length > 0) {
      reviewBtn.hidden = false;
      reviewBtn.textContent = `👀 Xatolarni ko'rib chiqish (${wrongs.length})`;
      reviewBtn.onclick = () => {
        const isOpen = !reviewBox.hidden;
        if (isOpen) {
          reviewBox.hidden = true;
          reviewBtn.textContent = `👀 Xatolarni ko'rib chiqish (${wrongs.length})`;
        } else {
          renderReview(wrongs);
          reviewBox.hidden = false;
          reviewBtn.textContent = `🔼 Xatolarni yashirish`;
          reviewBox.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        }
      };
    } else {
      reviewBtn.hidden = true;
    }

    // "Qaytadan yechish" tugmasi
    const rt = quiz.topicId;
    $('#retryBtn').onclick = () => startQuiz(rt);

    go('result');
    if (pct >= 0.6) setTimeout(rewardStars, 350);
  }

  /* Xato javoblar ro'yxati */
  function renderReview(wrongs) {
    const list = $('#reviewList');
    list.innerHTML = wrongs.map(w => {
      const q = quiz.items[w.qIdx];
      const pickedText = textOfOption(q.options[w.picked]);
      const correctText = textOfOption(q.options[q.correct]);
      return `
        <div class="review-item">
          <div class="ri-q">❓ ${q.prompt}</div>
          <div class="ri-w">Sizning javobingiz: ${pickedText}</div>
          <div class="ri-a">To'g'ri javob: <b>${correctText}</b></div>
          <div class="ri-x">${q.no}</div>
        </div>
      `;
    }).join('');
  }

  function textOfOption(opt) {
    if (!opt) return '—';
    if (opt.t) return opt.t;
    return 'rasmli variant';
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* =====================================================
     Klaviatura yorliqlari
       1–9 : variantlardan birini tanlash
       Enter / Space : keyingi savol (agar javob berilgan bo'lsa)
       Esc  : orqaga qaytish (test → mavzular, mavzular → bosh sahifa)
     ===================================================== */
  document.addEventListener('keydown', (e) => {
    const activeScreen = $('.screen.active');
    if (!activeScreen) return;
    const id = activeScreen.id;

    // Esc — orqaga
    if (e.key === 'Escape') {
      if (id === 'quiz') quitQuiz();
      else if (id === 'topics' || id === 'learn' || id === 'lesson') go('home');
      else if (id === 'result') go('topics');
      return;
    }

    if (id !== 'quiz') return;

    // Raqamli klavishlar — javob variantlari
    if (/^[1-9]$/.test(e.key)) {
      if (quiz && !quiz.answered) {
        const idx = parseInt(e.key, 10) - 1;
        const buttons = $$('#opts .opt');
        if (idx >= 0 && idx < buttons.length) {
          e.preventDefault();
          answer(idx);
        }
      }
      return;
    }

    // Enter / Space — keyingisi
    if ((e.key === 'Enter' || e.key === ' ') && quiz && quiz.answered) {
      // Agar fokus tugmada bo'lsa, dasturning o'zi click bilan ushlaydi
      if (document.activeElement && document.activeElement.id === 'nextBtn') return;
      e.preventDefault();
      nextQuestion();
    }
  });

  /* =====================================================
     Boshlash xabari (faqat ilk safar)
     ===================================================== */
  // Konsol uchun yengil signatura (DevTools'da xato yo'q ekanini bildiradi)
  // eslint-disable-next-line no-console
  console.log('%cGeometriya olami', 'font:600 16px Fredoka,sans-serif;color:#0E7585',
    '— sayt yuklandi va ishlamoqda. Yaxshi dars tilaymiz!');
})();
