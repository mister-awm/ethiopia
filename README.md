# Mister's Exam Website

Advanced static exam website — **HTML, CSS and JavaScript only**.
No server, libraries, CDN or build step. It runs on GitHub Pages exactly as it is,
and works offline after it loads. Attempts and your own quizzes are saved in
this browser only (`localStorage`); nothing is sent to a server.

## Organisation

Every quiz has a **category**, **subject** and **grade**, and the library can
filter by all three plus search, with counts, clear-filters and sorting
(subject / grade / newest / best score).

- **Categories:** Exam · Exercise · Review · Entrance · MCQ Practice
- **Subjects:** Biology · Chemistry · Physics · Maths · English · Agriculture · Other
- **Grades:** 9 · 10 · 11 · 12 · Entrance

### Default quizzes included (verified, locked)

| Category | Quiz | Questions |
| --- | --- | --- |
| Review (also tagged MCQ Practice) | Biology — Cells, Grade 9 Unit 3 | 15 (12 MCQ + 3 short answer) |
| Exercise (also tagged MCQ Practice) | Chemistry — Solutions, Grade 10 Unit 2 | 15 MCQ |

### Empty categories — honestly

**Exam** and **Entrance** start empty. No textbook exercise, entrance paper or
official exam has been invented or copied in without a verified source and
checked answers. Each empty category is present in the library with an
"add one in Manage / ask pika for a verified set" message, so new sets can be
added unit by unit without rebuilding the site.

## Modes

Choose a mode before starting any quiz:

1. **Exam** — timed (10/15/20/30 min or untimed), auto-submit at zero,
   navigator, flag for review, progress, no answers until submit.
2. **Practice / MCQ** — check each question instantly with the explanation;
   short answers show the model answer + keyword assistance.
3. **Review** — study cards: flip for the answer, mark Know / Don't know,
   with a known/total summary at the end.
4. **Entrance** — timed MCQ only, optional negative marking (0 or −0.25 per
   wrong answer; blanks score 0), and a section summary in the results.

Marking assistance in every scored mode: instant MCQ marking, score/%/time,
per-question review (your answer, correct answer, explanation), short-answer
model answer + keyword check (assistance, not a final mark), self-mark
Got it / Partly / Missed, **Copy answers for pika**, weak topics, retake the
whole quiz or retake only the missed questions. Keyboard: A–D / 1–4, arrows, F to flag.

**Dashboard:** total quizzes/questions, attempts, average %, best score, day
streak, last attempt, weak topics across attempts, and retake/start suggestions.

## Manage (no server needed)

Open **Manage** to:

- Add your own quiz (title, category, subject, grade, unit, tags, MCQ and/or
  short-answer questions with correct answer + explanation / model answer).
- Edit or delete your quizzes; **duplicate** a locked default to edit your copy.
- **Import** quizzes as JSON (paste or file — one quiz, a list, or
  `{"quizzes":[...]}`), with validation and clear error messages.
- **Export** one quiz, all your quizzes, or your attempts/history as JSON.
- Reset your custom quizzes (defaults are never touched).

Default quizzes are labelled **Default · locked**; yours are **My quiz**.

## Adding the next verified set

Either use Manage → Add/Import in the browser, or (for a permanent default)
add one object to `quizzes.js` — copy an existing quiz and change `id`,
`title`, `subject`, `grade`, `category`, `unit`, `tags` and `questions`.
Only add a set when every question and answer is verified from its source;
do not label anything "book" or "official" without that check. Then push —
GitHub Pages updates automatically.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure, sticky header + mobile bottom nav |
| `style.css` | Responsive styling, dark/light, 360px-safe, reduced-motion |
| `app.js` | Dashboard, library, 4 modes, marking, manage/import/export, history |
| `quizzes.js` | The verified default quizzes |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Deploy to GitHub Pages

1. Connect GitHub to Muse (or create the repo yourself), suggested name
   `exam-website`.
2. Upload `index.html`, `style.css`, `app.js`, `quizzes.js`, `README.md`,
   `.nojekyll` to the repository root.
3. **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait about a minute, then open `https://mister-awm.github.io/exam-website/`
   and test one quiz on your phone (timer, submit, marking, history).

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
