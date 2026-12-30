# Mister's Exam Website

Simple, comfortable, animated exam practice for Ethiopian Grades 9–12 —
book review questions, MCQ practice, and collected university entrance
questions, organised unit by unit.

**Live:** https://mister-awm.github.io/ethiopia/
**Stack:** static HTML/CSS/JavaScript only. No build step, no libraries,
no web fonts, no server, no accounts. Hosted on GitHub Pages.

## How a student uses it (3 taps)

1. **Grade** — pick 9, 10, 11 or 12 (remembered on the device).
2. **Subject** — cards show units ready and question counts.
3. **Unit** — tap a ready unit, choose a section, choose a mode, start.

Inside every ready unit there are four clearly separated sections:

| Section | What it is |
|---|---|
| **Review** | The textbook's own end-of-unit review questions, verbatim, answered with explanations. Book errors are flagged "Book slip:" and answered correctly. |
| **MCQ Practice** | 15 extra multiple-choice questions written from the unit content. |
| **Entrance** | Real collected past entrance-exam questions that match the unit, each labelled with source and year, every answer verified. |
| **Entrance-style** | 10 harder questions written in entrance-exam format. Labelled as written — never passed off as past papers. |

Modes: **Exam** (timed), **Practice** (instant check), **Review** (study
cards), **Entrance** (timed MCQ, optional −0.25 penalty). One question per
screen, progress bar, flag-for-review, question navigator, keyboard
(A–D / 1–4, arrows, F), instant results with a score-by-section breakdown
and a full explained review. **No history is kept** — attempts are never
stored; only settings, your own custom quizzes, your AI key (browser
only), and an in-progress session so you can continue.

## Project structure

```
index.html          page shell (header, nav, app mount point)
style.css           all styling + design tokens (colours, radius, motion)
app.js              the whole app, organised in commented sections:
                    constants/helpers → AI tutor → storage → views → boot
quizzes.js          built-in sets: starter quizzes + collected entrance
                    questions by subject (Maths/Physics/Chemistry/Biology)
data/
  index.json        coverage map: 16 courses, 100 units (Grades 9–12, Maths/Physics/Chemistry/Biology only),
                    each unit status ready|coming, question count, path
  g9/ g10/ g11/ g12/
    {subject}/u{nn}.json   one ready unit's questions (lazy-loaded)
.nojekyll           serve files as-is on GitHub Pages
README.md           this guide
```

Data is kept separate from code on purpose: updating questions never
means touching the app, and updating the app never risks the questions.

## How to add or update a unit (for maintainers)

1. Create `data/g{grade}/{subject}/u{nn}.json` using the schema below
   (copy an existing unit file as a template).
2. In `data/index.json`, find that course/unit and set:
   `"status": "ready"`, `"questions": <count>`, `"category": "Review"`,
   `"quizId": <unique number>`, `"path": "data/g{grade}/{subject}/u{nn}.json"`.
   Update the top-level `readyUnits` / `readyQuestions` totals.
3. Commit and push to `main`. GitHub Pages republishes automatically.

### Unit file schema

```json
{
  "id": 16,
  "title": "Introduction to Trigonometry",
  "subject": "Maths",
  "grade": "9",
  "category": "Review",
  "tags": ["Review", "MCQ Practice", "Entrance"],
  "unit": "Grade 9 Unit 5",
  "unitTitle": "Introduction to Trigonometry",
  "source": "default",
  "sourceNote": "Where the questions came from, book pages, conversions.",
  "questions": [
    { "type": "mcq", "section": "Review",
      "text": "Question text…",
      "options": ["…", "…", "…", "…"],
      "correct": "B",
      "explanation": "Why B is right and why the others are wrong." },
    { "type": "short", "section": "Review",
      "text": "Question text…",
      "modelAnswer": "Full model answer with working." }
  ]
}
```

Rules that keep the bank trustworthy:

- **Review questions are verbatim from the MoE textbook** (new
  curriculum), with book page numbers in `sourceNote`. Matching,
  fill-in and figure questions may be converted to MCQ/short — say so
  in `sourceNote`. Never invent a question and label it book review.
- **Entrance questions are collected, not written**: each carries
  `source`, `sourceUrl`, `year` and `topic`, and its explanation starts
  "Collected entrance question (year, source)". Verify every answer
  yourself; past-paper keys online are often wrong.
- **Entrance-style means written by us** in entrance format. The label
  is the honesty line — keep it.
- Plain text only in questions (no HTML/LaTeX): write `x^2`, `sqrt(3)`,
  `sin 30°`, `H2O`, `Na+`.
- Exactly one correct option per MCQ; explanations say why the correct
  option is right and why the main wrong options are wrong.

## Manage page (in the app)

Students can add their own quizzes (form, JSON import/export, or
AI-generated with preview), duplicate a built-in set to edit their copy,
and see the question-bank summary. Custom quizzes live only in that
browser. Exports never include the AI key or any secret.

## AI Tutor

Works offline with built-in hints/explanations. Live AI is optional and
uses the student's own API key, stored only in their browser — never in
this repository.

## Design principles

Simple first: fit-the-screen, comfortable tap targets, alive motion
(with an off switch), instantly understandable. New features must earn
their place without making the 3-tap path longer.
