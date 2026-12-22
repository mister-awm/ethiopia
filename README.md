# Mister's Exam Website

Simple, comfortable, animated exam/review practice for Ethiopian Grades 9–12.
Static HTML/CSS/JavaScript only — no build step, no libraries, no web fonts.
Live: https://mister-awm.github.io/ethiopia/

## Start in 3 taps
Home remembers your grade → subject grid with counts → unit list → Start.
One question per screen, big answer buttons, progress bar, flag, timer,
instant marking help, and motion you can turn down or off.

## All Review structure (Grades 9–12)
- `data/index.json` — the coverage map: **42 courses, 328 units**
  (Grade 9: 11 subjects/84 units, Grade 10: 11/82, Grade 11: 10/83, Grade 12: 10/79).
  Unit titles follow the MoE 2023 curriculum structure from the 2026-12-21
  deep research report. Titles only — textbook questions are not republished.
- Ready units lazy-load from `data/g{grade}/{subject}/u{nn}.json`.
- Verified ready now (2 units, 30 questions):
  - Grade 9 Biology Unit 3 Cells — Review, 15 questions
  - Grade 10 Chemistry Unit 2 Solutions — Exercise, 15 MCQ
- Every other unit is honestly **Coming soon** in the coverage map.
  That is how "all review" fills up: verified set by verified set,
  never invented questions labelled as book review.
- Categories: Review, Exercise, Exam, Entrance, MCQ Practice.
- Modes: Exam (timed), Practice (instant check), Review (study cards),
  Entrance (timed MCQ, optional −0.25).

## Entrance
Organised by stream — Natural: English, Maths, Scholastic Aptitude, Physics,
Chemistry, Biology. Social: English, Maths, Scholastic Aptitude, Geography,
History, Economics. No verified paper is added yet, and per-paper counts/times
are not shown as official until verified.

## No history
There is no History page and no attempts history. On load, the site deletes
old attempt/history keys from the browser. Kept only: settings
(theme/motion/grade), your custom quizzes, your AI key (browser only),
and a current in-progress session so you can continue.

## AI Tutor (embedded)
- **Offline tutor** — no key, no internet. Explain, hint, mark short answers,
  why-you-missed, practice from real questions, study plan.
  In Exam mode it gives hints only until you submit.
- **Live AI, bring your own key** — Gemini (free key:
  https://aistudio.google.com/apikey) or OpenAI-compatible.
  Paste the key in AI Tutor → AI settings. It is saved **only in your
  browser**, sent directly to the provider, never put in this code or GitHub,
  and exports strip secrets. Never share your key.
- **AI quiz generator** in Manage: preview and check every question before saving.

## Manage
Add/edit/delete your own quizzes, duplicate a default to edit it,
import/export JSON (secrets stripped), reset custom quizzes.
Defaults are locked and unchanged.

## Add a verified unit set
1. Create `data/g9/biology/u03.json` style file:
   `{id,title,subject,grade,category,tags,unit,unitTitle,source:"default",questions:[...]}`
   MCQ: `{type:"mcq",text,options:[A,B,C,D],correct:"B",explanation}`
   Short: `{type:"short",text,modelAnswer}`
2. In `data/index.json`, set that unit to
   `"status":"ready","questions":<count>,"category":"Review","quizId":<id>,"path":"data/g9/biology/u03.json"`.
3. Check every answer against its source before publishing. Do not copy
   textbook questions without rights/verification.

## Deploy (GitHub Pages)
Repo: `mister-awm/ethiopia`. Push all files including `data/` to `main`,
then Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
No service worker is used, so updated quizzes are never served stale.

## Files
- `index.html`, `style.css`, `app.js` — the site
- `quizzes.js` — verified default quizzes (fallback if data fetch fails)
- `data/index.json` + `data/g*/.../u*.json` — coverage + lazy unit sets
- `.nojekyll` — GitHub Pages
