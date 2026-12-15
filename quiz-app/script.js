/* Quizly — app logic (no build step, no dependencies) */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = 'quizly.scores.v1';
  const DIFFICULTY_TIME = { easy: 25, medium: 20, hard: 15 };
  const DIFFICULTY_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard', mixed: 'Mixed' };
  const LETTERS = ['A', 'B', 'C', 'D'];
  const OPTION_KEYS = ['1', '2', '3', '4', 'a', 'b', 'c', 'd'];

  const dom = {
    screens: Array.from(document.querySelectorAll('.screen')),
    navButtons: Array.from(document.querySelectorAll('.nav-btn')),
    setupForm: $('setup-form'),
    nameInput: $('player-name'),
    subjectSelect: $('subject-select'),
    difficultySelect: $('difficulty-select'),
    countSelect: $('count-select'),
    availableCount: $('available-count'),
    poolNote: $('pool-note'),

    quizSubject: $('quiz-subject'),
    quizDifficulty: $('quiz-difficulty'),
    qCurrent: $('q-current'),
    qTotal: $('q-total'),
    progressTrack: $('progress-track'),
    progressFill: $('progress-fill'),
    timerText: $('timer-text'),
    timerFill: $('timer-fill'),
    qSubjectLabel: $('q-subject-label'),
    questionText: $('question-text'),
    options: $('options'),
    feedback: $('feedback'),
    nextBtn: $('next-btn'),

    scoreRing: $('score-ring'),
    scorePercent: $('score-percent'),
    resultsTitle: $('results-title'),
    resultsSubtitle: $('results-subtitle'),
    statCorrect: $('stat-correct'),
    statWrong: $('stat-wrong'),
    statPoints: $('stat-points'),
    statTime: $('stat-time'),
    breakdown: $('breakdown'),
    reviewList: $('review-list'),
    againBtn: $('again-btn'),
    setupBtn: $('setup-btn'),

    boardFilter: $('board-filter'),
    leaderboardList: $('leaderboard-list'),
    clearBtn: $('clear-btn'),
    toast: $('toast'),
  };

  const state = {
    screen: 'setup',
    settings: null,
    questions: [],
    index: 0,
    answers: [],
    timeRemaining: 0,
    timerTotal: 0,
    timerId: null,
    lastTick: 0,
    startedAt: 0,
  };

  /* ------------------------------ Helpers -------------------------------- */

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function subjectName(id) {
    const found = (window.SUBJECTS || []).find((s) => s.id === id);
    return found ? found.name : id;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  let toastTimer = null;
  function toast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 3200);
  }

  function getPool(subject, difficulty) {
    return (window.QUIZ_BANK || []).filter((q) =>
      (subject === 'all' || q.subject === subject) &&
      (difficulty === 'mixed' || q.difficulty === difficulty)
    );
  }

  function readScores() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function writeScores(scores) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores.slice(0, 50)));
    } catch (error) {
      toast('Could not save the score in this browser.');
    }
  }

  /* ------------------------------ Setup ---------------------------------- */

  function populateSubjects() {
    const all = document.createElement('option');
    all.value = 'all';
    all.textContent = 'All subjects';
    dom.subjectSelect.appendChild(all);

    (window.SUBJECTS || []).forEach((subject) => {
      const option = document.createElement('option');
      option.value = subject.id;
      option.textContent = `${subject.icon}  ${subject.name}`;
      dom.subjectSelect.appendChild(option);
    });

    dom.boardFilter.appendChild(all.cloneNode(true));
  }

  function updateAvailability() {
    const subject = dom.subjectSelect.value;
    const difficulty = dom.difficultySelect.value;
    const requested = Number(dom.countSelect.value);
    const pool = getPool(subject, difficulty);
    const usable = Math.min(requested, pool.length);

    dom.availableCount.textContent = `${pool.length} available`;
    if (pool.length === 0) {
      dom.poolNote.textContent = 'No questions match these filters — try another combination.';
    } else if (pool.length < requested) {
      dom.poolNote.textContent = `Only ${usable} will be used for this quiz.`;
    } else {
      dom.poolNote.textContent = `${requested} questions will be selected at random.`;
    }
  }

  function startQuiz(event) {
    if (event) event.preventDefault();
    const subject = dom.subjectSelect.value;
    const difficulty = dom.difficultySelect.value;
    const requested = Number(dom.countSelect.value);
    const pool = getPool(subject, difficulty);

    if (!pool.length) {
      toast('No questions match those filters.');
      return;
    }

    const name = dom.nameInput.value.trim() || 'Anonymous Student';
    state.settings = { name, subject, difficulty, count: Math.min(requested, pool.length) };
    state.questions = shuffle(pool).slice(0, state.settings.count);
    state.index = 0;
    state.answers = new Array(state.questions.length);
    state.startedAt = Date.now();

    dom.quizSubject.textContent = subject === 'all' ? 'All subjects' : subjectName(subject);
    dom.quizDifficulty.textContent = DIFFICULTY_LABEL[difficulty];
    dom.qTotal.textContent = String(state.questions.length);

    showScreen('quiz');
    renderQuestion();
  }

  /* ------------------------------ Quiz ----------------------------------- */

  function renderQuestion() {
    const question = state.questions[state.index];
    const difficulty = question.difficulty;
    dom.qSubjectLabel.textContent = `${subjectName(question.subject)} · ${DIFFICULTY_LABEL[difficulty]}`;
    dom.questionText.textContent = question.question;
    dom.qCurrent.textContent = String(state.index + 1);
    dom.progressFill.style.width = `${((state.index + 1) / state.questions.length) * 100}%`;
    dom.progressTrack.setAttribute('aria-valuenow', String(Math.round(((state.index + 1) / state.questions.length) * 100)));

    dom.options.replaceChildren();
    question.options.forEach((text, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option';
      button.dataset.index = String(index);

      const key = document.createElement('span');
      key.className = 'option-key';
      key.textContent = LETTERS[index];

      const label = document.createElement('span');
      label.className = 'option-text';
      label.textContent = text;

      const mark = document.createElement('span');
      mark.className = 'option-mark';
      mark.setAttribute('aria-hidden', 'true');

      button.append(key, label, mark);
      button.addEventListener('click', () => selectAnswer(index));
      dom.options.appendChild(button);
    });

    dom.feedback.hidden = true;
    dom.feedback.textContent = '';
    dom.nextBtn.disabled = true;
    dom.nextBtn.innerHTML = state.index === state.questions.length - 1
      ? 'See results <span aria-hidden="true">→</span>'
      : 'Next question <span aria-hidden="true">→</span>';

    startTimer(DIFFICULTY_TIME[difficulty]);
    if (state.screen === 'quiz') {
      requestAnimationFrame(() => {
        const first = dom.options.querySelector('.option');
        if (first) first.focus({ preventScroll: true });
      });
    }
  }

  function clearTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI() {
    const ratio = Math.max(0, Math.min(1, state.timeRemaining / state.timerTotal));
    dom.timerText.textContent = `${Math.max(0, Math.ceil(state.timeRemaining))}s`;
    dom.timerFill.style.width = `${ratio * 100}%`;
    dom.timerFill.classList.toggle('good', ratio > 0.5);
    dom.timerFill.classList.toggle('warn', ratio <= 0.5 && ratio > 0.25);
    dom.timerFill.classList.toggle('danger', ratio <= 0.25);
  }

  function startTimer(seconds) {
    clearTimer();
    state.timerTotal = seconds;
    state.timeRemaining = seconds;
    state.lastTick = Date.now();
    updateTimerUI();

    state.timerId = setInterval(() => {
      const now = Date.now();
      if (document.hidden) {
        state.lastTick = now;
        return;
      }
      state.timeRemaining -= (now - state.lastTick) / 1000;
      state.lastTick = now;

      if (state.timeRemaining <= 0) {
        state.timeRemaining = 0;
        updateTimerUI();
        handleTimeout();
        return;
      }
      updateTimerUI();
    }, 100);
  }

  function lockOptions(question, selected) {
    Array.from(dom.options.children).forEach((button) => {
      const index = Number(button.dataset.index);
      button.disabled = true;
      button.classList.add('is-dimmed');
      if (index === question.answer) {
        button.classList.remove('is-dimmed');
        button.classList.add('is-correct');
        button.querySelector('.option-mark').textContent = '✓';
      }
      if (index === selected) {
        button.classList.remove('is-dimmed');
        button.classList.add('is-wrong');
        button.querySelector('.option-mark').textContent = '✕';
      }
    });
  }

  function showFeedback(question, correct, timedOut) {
    dom.feedback.hidden = false;
    dom.feedback.className = `feedback ${correct ? 'success' : 'error'}`;
    dom.feedback.replaceChildren();

    const headline = document.createElement('strong');
    headline.textContent = timedOut
      ? `Time’s up! The answer was: ${question.options[question.answer]}`
      : correct ? 'Correct — nice work!' : `Not quite. The answer was: ${question.options[question.answer]}`;
    const explanation = document.createElement('span');
    explanation.textContent = question.explanation;
    dom.feedback.append(headline, explanation);
  }

  function selectAnswer(index) {
    if (state.screen !== 'quiz' || state.answers[state.index]) return;
    const question = state.questions[state.index];
    clearTimer();
    const correct = index === question.answer;
    const bonus = correct ? Math.round(50 * (state.timeRemaining / state.timerTotal)) : 0;

    state.answers[state.index] = {
      questionId: question.id,
      selected: index,
      correct,
      points: correct ? 100 + bonus : 0,
      timedOut: false,
      timeUsed: Math.round(state.timerTotal - state.timeRemaining),
    };

    lockOptions(question, correct ? -1 : index);
    if (correct) {
      const chosen = dom.options.children[index];
      chosen.classList.remove('is-wrong', 'is-dimmed');
      chosen.classList.add('is-correct');
      chosen.querySelector('.option-mark').textContent = '✓';
    }
    showFeedback(question, correct, false);
    dom.nextBtn.disabled = false;
    dom.nextBtn.focus({ preventScroll: true });
  }

  function handleTimeout() {
    if (state.answers[state.index]) return;
    const question = state.questions[state.index];
    state.answers[state.index] = {
      questionId: question.id,
      selected: null,
      correct: false,
      points: 0,
      timedOut: true,
      timeUsed: state.timerTotal,
    };
    lockOptions(question, null);
    showFeedback(question, false, true);
    dom.nextBtn.disabled = false;
    dom.nextBtn.focus({ preventScroll: true });
  }

  function nextQuestion() {
    if (!state.answers[state.index]) return;
    if (state.index < state.questions.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  /* ------------------------------ Results --------------------------------- */

  function finishQuiz() {
    clearTimer();
    const correct = state.answers.filter((a) => a && a.correct).length;
    const points = state.answers.reduce((sum, a) => sum + (a ? a.points : 0), 0);
    const total = state.questions.length;
    const percent = Math.round((correct / total) * 100);
    const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const subjectLabel = state.settings.subject === 'all' ? 'All subjects' : subjectName(state.settings.subject);

    let title = 'Keep going!';
    let subtitle = 'Every quiz is a study session. Review the answers below and try again.';
    if (percent >= 90) { title = 'Outstanding!'; subtitle = 'You’re ready for the exam. Seriously impressive work.'; }
    else if (percent >= 70) { title = 'Great job!'; subtitle = 'Solid performance — check the misses and you’re golden.'; }
    else if (percent >= 50) { title = 'Good effort!'; subtitle = 'You’ve got the basics. Review the explanations and run it back.'; }

    dom.scorePercent.textContent = `${percent}%`;
    dom.scoreRing.style.setProperty('--pct', String(percent));
    dom.resultsTitle.textContent = title;
    dom.resultsSubtitle.textContent = `${subtitle} · ${subjectLabel} · ${DIFFICULTY_LABEL[state.settings.difficulty]}`;
    dom.statCorrect.textContent = String(correct);
    dom.statWrong.textContent = String(total - correct);
    dom.statPoints.textContent = String(points);
    dom.statTime.textContent = durationSec >= 60
      ? `${Math.floor(durationSec / 60)}m ${durationSec % 60}s`
      : `${durationSec}s`;

    renderBreakdown();
    renderReview();

    saveScore({
      name: state.settings.name,
      subject: subjectLabel,
      difficulty: DIFFICULTY_LABEL[state.settings.difficulty],
      correct,
      total,
      percent,
      points,
      durationSec,
      date: new Date().toISOString(),
    });

    showScreen('results');
  }

  function renderBreakdown() {
    const grouped = new Map();
    state.questions.forEach((question, index) => {
      const answer = state.answers[index];
      const key = state.settings.subject === 'all'
        ? subjectName(question.subject)
        : DIFFICULTY_LABEL[question.difficulty];
      if (!grouped.has(key)) grouped.set(key, { correct: 0, total: 0 });
      const group = grouped.get(key);
      group.total += 1;
      if (answer && answer.correct) group.correct += 1;
    });

    dom.breakdown.replaceChildren();
    grouped.forEach((group, label) => {
      const pct = Math.round((group.correct / group.total) * 100);
      const row = document.createElement('div');
      row.className = 'break-row';

      const meta = document.createElement('div');
      meta.className = 'break-meta';
      const name = document.createElement('span');
      name.textContent = label;
      const value = document.createElement('span');
      value.textContent = `${group.correct}/${group.total} · ${pct}%`;
      meta.append(name, value);

      const track = document.createElement('div');
      track.className = 'break-track';
      const fill = document.createElement('div');
      fill.className = 'break-fill';
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      row.append(meta, track);
      dom.breakdown.appendChild(row);
    });
  }

  function renderReview() {
    dom.reviewList.replaceChildren();
    state.questions.forEach((question, index) => {
      const answer = state.answers[index];
      const details = document.createElement('details');
      details.className = 'review';

      const summary = document.createElement('summary');
      const badge = document.createElement('span');
      badge.className = `review-badge ${answer.correct ? 'ok' : 'no'}`;
      badge.textContent = answer.correct ? '✓' : '✕';
      const title = document.createElement('span');
      title.textContent = `${index + 1}. ${question.question}`;
      summary.append(badge, title);

      const body = document.createElement('div');
      body.className = 'review-body';

      const yours = document.createElement('p');
      const yoursLabel = document.createElement('strong');
      yoursLabel.textContent = 'Your answer: ';
      yours.appendChild(yoursLabel);
      const yoursValue = document.createElement('span');
      if (answer.timedOut) {
        yoursValue.className = 'timeout';
        yoursValue.textContent = 'No answer (timed out)';
      } else {
        yoursValue.className = answer.correct ? 'ok-text' : 'no-text';
        yoursValue.textContent = question.options[answer.selected];
      }
      yours.appendChild(yoursValue);

      const right = document.createElement('p');
      const rightLabel = document.createElement('strong');
      rightLabel.textContent = 'Correct answer: ';
      const rightValue = document.createElement('span');
      rightValue.className = 'ok-text';
      rightValue.textContent = question.options[question.answer];
      right.append(rightLabel, rightValue);

      const why = document.createElement('p');
      const whyLabel = document.createElement('strong');
      whyLabel.textContent = 'Why: ';
      why.append(whyLabel, document.createTextNode(question.explanation));

      body.append(yours, right, why);
      details.append(summary, body);
      dom.reviewList.appendChild(details);
    });
  }

  /* ------------------------------ Leaderboard ----------------------------- */

  function saveScore(entry) {
    const scores = readScores();
    scores.push(entry);
    scores.sort((a, b) =>
      (b.percent - a.percent) || (b.points - a.points) || new Date(a.date) - new Date(b.date)
    );
    writeScores(scores);
  }

  function formatDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function renderLeaderboard() {
    const filter = dom.boardFilter.value;
    const scores = readScores()
      .filter((entry) => filter === 'all' || entry.subject === filter)
      .slice(0, 10);

    dom.leaderboardList.replaceChildren();
    if (!scores.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = '<span class="empty-icon" aria-hidden="true">🏆</span><h3>No scores yet</h3><p>Finish a quiz and your result will show up here.</p>';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn';
      button.textContent = 'Take a quiz';
      button.addEventListener('click', () => showScreen('setup'));
      empty.appendChild(button);
      dom.leaderboardList.appendChild(empty);
      return;
    }

    scores.forEach((entry, index) => {
      const row = document.createElement('div');
      row.className = 'board-row';

      const rank = document.createElement('span');
      rank.className = `rank ${index < 3 ? 'top' : ''}`;
      rank.textContent = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : String(index + 1);

      const student = document.createElement('div');
      student.className = 'student';
      const avatar = document.createElement('span');
      avatar.className = 'avatar';
      avatar.textContent = escapeHTML(String(entry.name || '?').charAt(0).toUpperCase());
      const name = document.createElement('strong');
      name.textContent = entry.name || 'Anonymous Student';
      student.append(avatar, name);

      const quiz = document.createElement('span');
      quiz.className = 'quiz-label';
      quiz.textContent = `${entry.subject} · ${entry.difficulty}`;

      const score = document.createElement('span');
      score.className = 'score-cell';
      score.textContent = `${entry.correct}/${entry.total}`;
      const detail = document.createElement('small');
      detail.textContent = `${entry.percent}% · ${entry.points} pts`;
      score.appendChild(detail);

      const date = document.createElement('span');
      date.className = 'date-cell';
      date.textContent = formatDate(entry.date);

      row.append(rank, student, quiz, score, date);
      dom.leaderboardList.appendChild(row);
    });
  }

  /* ------------------------------ Navigation ----------------------------- */

  function showScreen(name) {
    if (state.screen === 'quiz' && name !== 'quiz') clearTimer();

    state.screen = name;
    dom.screens.forEach((screen) => {
      const active = screen.id === `screen-${name}`;
      screen.hidden = !active;
      screen.classList.toggle('is-active', active);
    });
    dom.navButtons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.screen === name);
    });

    if (name === 'leaderboard') renderLeaderboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (name === 'quiz') return; // renderQuestion() manages focus inside the quiz.
    requestAnimationFrame(() => {
      const heading = $(name === 'setup' ? 'setup-title' : name === 'results' ? 'results-title' : 'leaderboard-title');
      if (heading) heading.focus({ preventScroll: true });
    });
  }

  function bindEvents() {
    dom.setupForm.addEventListener('submit', startQuiz);
    [dom.subjectSelect, dom.difficultySelect, dom.countSelect].forEach((select) => {
      select.addEventListener('change', updateAvailability);
    });

    dom.nextBtn.addEventListener('click', nextQuestion);
    dom.againBtn.addEventListener('click', startQuiz);
    dom.setupBtn.addEventListener('click', () => showScreen('setup'));
    dom.boardFilter.addEventListener('change', renderLeaderboard);
    dom.clearBtn.addEventListener('click', () => {
      if (!readScores().length) { toast('There are no scores to clear.'); return; }
      if (!window.confirm('Clear all saved quiz scores? This cannot be undone.')) return;
      writeScores([]);
      renderLeaderboard();
      toast('Leaderboard history cleared.');
    });

    document.querySelectorAll('[data-screen]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        const target = button.dataset.screen;
        if (state.screen === 'quiz' && target !== 'quiz' &&
            state.answers.some((answer) => !answer) &&
            !window.confirm('Leave this quiz in progress?')) return;
        showScreen(target);
      });
    });

    document.addEventListener('visibilitychange', () => {
      state.lastTick = Date.now();
    });

    document.addEventListener('keydown', (event) => {
      if (state.screen !== 'quiz') return;
      const key = event.key.toLowerCase();

      if (OPTION_KEYS.includes(key)) {
        event.preventDefault();
        selectAnswer(OPTION_KEYS.indexOf(key) % 4);
        return;
      }

      if (event.key === 'Enter' && !dom.nextBtn.disabled && document.activeElement !== dom.nextBtn) {
        event.preventDefault();
        nextQuestion();
      }
    });
  }

  /* ------------------------------ Init ------------------------------------ */

  populateSubjects();
  updateAvailability();
  bindEvents();
  renderLeaderboard();
})();
