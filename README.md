# Mister's Exam Website

Advanced static exam website — **HTML, CSS and JavaScript only**.
No server, libraries, CDN or build step. It runs on GitHub Pages exactly as it is,
and works offline after it loads. Attempts and your own quizzes are saved in
this browser only (`localStorage`). The offline AI tutor sends nothing anywhere;
live AI (optional) sends only your prompt, directly from your browser to the
provider you chose, using your own key.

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

## AI Tutor (embedded)

Tap **✨ AI Tutor** (top nav, mobile bottom nav, or the floating button). It
knows the current quiz/question/result and offers quick actions: explain this
question, give a hint (not the answer), mark my short answer, explain why I
missed this, make 5 practice questions, and weak-topics study plan. Results
also have **Ask AI to mark** / **Ask AI why I missed this** buttons.

Two engines, clearly labelled on every reply:

1. **Offline tutor** — works with no key and no internet. It answers from this
   site's own explanations, model answers, keyword marking and your weak
   topics. Honest label: it is not an AI model, and practice questions offline
   come from the current quiz or as study prompts — never faked as AI-written.
2. **Live AI (bring your own key)** — optional. Provider choice: **Gemini**
   (default model `gemini-2.0-flash`) or an **OpenAI-compatible** endpoint
   (default `https://api.openai.com/v1/chat/completions`, model `gpt-4o-mini`).
   Requests go directly from your browser to that provider. Bad key, quota,
   network/CORS errors are shown plainly and the offline tutor answers instead.

### Get a free Gemini key

1. Go to <https://aistudio.google.com/apikey> and sign in.
2. Create an API key and copy it.
3. In this site: **AI Tutor → AI settings**, paste the key, **Save**, then
   **Test connection**.

### Key security — read this

- **Never put an API key in this code, in `quizzes.js`, in the README, or in
  GitHub.** This is a public static site; anything committed is public.
- Your key is saved only in your browser (`localStorage`), shown as a password
  field, and is **never included in quiz/history JSON exports** (exports strip
  key/secret fields, and imports strip them too).
- Never share your key in chat or screenshots. Use **Clear key** on a shared
  device. If a key ever leaks, delete/regenerate it with the provider.

### AI quiz generator (Manage)

Manage → **AI quiz generator**: topic, subject, grade, category, count and
type → generate with live AI → preview every question and answer → **Save as
My quiz** only after you confirm. Generated quizzes are tagged `AI generated`
and validated before saving; invalid AI output is rejected with the reason.
Without a key, generation is refused (not faked) — use the offline template
and write questions yourself, or ask pika for a verified set. Always check
AI-generated answers before trusting them; AI marking is assistance, not a
final mark. **Copy answers for pika** still works for marking together.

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
| `app.js` | Dashboard, library, 4 modes, marking, AI tutor (offline + BYOK live), AI generator, manage/import/export, history |
| `quizzes.js` | The verified default quizzes |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Deploy to GitHub Pages

1. Upload `index.html`, `style.css`, `app.js`, `quizzes.js`, `README.md`,
   `.nojekyll` to the repository root (current repo: `mister-awm/ethiopia`).
   **No API key in any file — ever.**
2. **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait about a minute, then open `https://mister-awm.github.io/ethiopia/`
   and test one quiz plus the AI Tutor on your phone.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
