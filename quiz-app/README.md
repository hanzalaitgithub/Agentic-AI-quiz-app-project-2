# Quizly — College Quiz App

A dependency-free quiz app for college students. Pick a subject, choose a difficulty, answer against the clock, review explanations, and track your best scores on a local leaderboard.

## Run it

Open `index.html` in any modern browser. No install, build step, or server required.

## Features

- **8 subjects** — Computer Science, Mathematics, Biology, Physics, History, Economics, Psychology, Literature (120 questions total).
- **3 difficulty levels** — Easy, Medium, Hard, plus Mixed.
- **Per-question timer** — 25s / 20s / 15s; the bar changes colour as time runs out. Timeouts are recorded and shown in review.
- **Scoring** — 100 points per correct answer plus a speed bonus of up to 50 points. Accuracy is always shown as correct/total.
- **Instant feedback** — Correct answer plus a short explanation after every question.
- **Review mode** — Expandable answer-by-answer recap on the results screen.
- **Performance breakdown** — Grouped by subject (mixed quizzes) or difficulty (single-subject quizzes).
- **Leaderboard + history** — Top 10 scores saved with `localStorage`, filterable by subject, with a clear-history option.
- **Keyboard support** — `1`–`4` or `A`–`D` to answer, `Enter` for next question.
- **Accessible & responsive** — Semantic markup, ARIA live regions, visible focus states, reduced-motion support, and layouts for mobile through desktop.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App structure and all four screens (setup, quiz, results, leaderboard). |
| `styles.css` | Design system, layout, animations, and responsive rules. |
| `questions.js` | Question bank and subject list. |
| `script.js` | Quiz flow, timers, scoring, storage, and navigation. |

## Add your own questions

Edit `questions.js` and add another `add(subject, difficulty, question, options, answerIndex, explanation)` call. `answerIndex` is zero-based (`0` = first option). Add new subjects to `window.SUBJECTS` with the same `id` used by the questions.
