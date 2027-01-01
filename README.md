# Mister's Exam Website

Calm, organised exam practice for Ethiopian Grades 9–12 — Maths,
Physics, Chemistry and Biology only. Book review questions, MCQ
practice, real collected entrance questions by year, and
entrance-style practice, organised unit by unit.

**Live:** https://mister-awm.github.io/ethiopia/
**Stack:** static HTML/CSS/JavaScript only. No build step, no libraries,
no web fonts (system font stack), no server, no accounts.
Hosted on GitHub Pages.

## How a student uses it (3 taps)

Bottom navigation (phone) / top navigation (desktop):
**Home · Entrance · Manage · AI Tutor**.

1. **Home, Step 1 — Grade:** pick 9, 10, 11 or 12 (remembered).
2. **Home, Step 2 — Subject:** four subject cards with true ready
   counts. A subject with no ready units says "Not ready yet" and
   offers working alternatives instead of an empty room. A collapsed
   "Shortcut" list below offers the same ready units for a direct
   jump — it is a shortcut, not a second structure.
3. **Unit:** tap a ready unit, choose a section, choose how to
   practise, start. Defaults are pre-picked (MCQ Practice +
   Practice with answers for units; Entrance rules + suggested time
   only for large collected entrance sets of 30+ questions — small
   selected sets default to Practice) — never "all questions mixed"
   by default. **Retry wrong only** always includes every missed
   question from every section, labelled by the retry subset's own
   size (retrying 3 wrong questions from a large entrance set is a
   3-question selected retry, not still a "Large set"; a unit retry
   never claims the unit has no Book review section just because no
   missed question came from Review); **Retake this set** reopens the
   exact section/mode/minutes that were taken.

Inside a ready unit, sections are clearly separated and honestly
labelled (a unit shows only the sections it really has, with counts):

| Section | What it is |
|---|---|
| **Book review** | The textbook's own end-of-unit review questions, answered with explanations. Matching/fill-in/figure items may be converted to MCQ or short answer; the unit's source note (shown in setup) says which, so "verbatim" is never overclaimed. Book errors are flagged "Book slip:" and answered correctly. |
| **MCQ Practice** | Extra questions written from the unit content — usually 15 MCQ. Exceptions are stated in setup, not hidden (see below). |
| **Real entrance** | Real collected past entrance-exam questions selected for the unit. Every question shows year + full source; an unofficial reconstruction says so plainly in the source and is never shortened away. |
| **Entrance-style (written)** | 10 harder questions written in entrance-exam format, with a visibly different label. Never passed off as past papers. |

A unit shows only the sections it really has. Two honest exceptions
today: **Grade 9 Biology Unit 3 (Cells)** has no Book review section
yet — setup says so plainly — and its MCQ Practice set is 30
questions (27 MCQ + 3 short answer), labelled as such. **Grade 10
Chemistry Unit 2 (Solutions)** is one 15-question MCQ Practice set
only, with a provenance note saying it is neither book review nor
collected entrance. Grade 12 Physics Unit 1 has no Real entrance
section. Setup always lists the sections present with counts and
shows the unit source note (book pages, conversions).

Modes: **Timed exam** (timer, answers hidden until submit),
**Practice with answers** (instant check + explanation),
**Study cards** (see answer, mark Know / Still learning),
**Entrance rules** (timed MCQ only, optional −0.25 penalty — the
penalty and timer controls only appear when they apply).

Session: one question per screen, quiet exam hall (no bottom nav),
provenance chip on every question, progress bar + "Q n of N", fixed
bottom Flag / Previous / Next (Check answer in Practice), question
navigator with All / Unanswered / Flagged filters, and a submit
confirmation with answered / unanswered / flagged counts.
Keyboard: A–D / 1–4, arrow keys, F to flag. Tap targets ≥48px.

Results: score + honest one-liner, score-by-section weakest-first
with named weak sections, **Review wrong** and **Retry wrong only**
first, review filter All / Wrong / Skipped / Flagged, and
Copy answers for pika (with section/year/source per question).
No streaks, XP, fake rank or score count-up animation.

**Entrance tab:** year-first library (year → subject counts → set)
with a By subject view of the same sets. Sets are grouped by
subject + year + full source, so two papers from one year (for
example a common paper and a natural-stream paper) are never merged
silently, and row titles carry version/round/stream + publisher so
same-year sets are distinguishable. **Coverage is incomplete and
says so:** most small sets are selected/preview questions from a
paper, not the full paper, and each row/setup/session/result labels
them "Selected questions — not the full paper" (30–44: "Partial
set"; 45+: "Large set"; no set is claimed to be a complete official
paper). Physics 2012–2014 E.C. has none collected yet, and several
subject-years are very small (e.g. Maths 2012: 1 question) — the
Entrance page lists missing and thin cells instead of omitting
them. Maths 2012/2013 year labels may overlap (the same items were
found labelled 2012 by one source and 2013 by another); the site
keeps each source's label and warns about it. Provenance (year,
source, selected/full status, topic when known) follows the set
into setup, the session, the result review and the copy-for-pika
text.

**No history is kept** — attempts and scores are never stored. Only
settings (theme, grade), your own custom quizzes, your AI key
(browser only), and one in-progress session snapshot (the exact
question list you started, so Continue resumes the same questions)
are saved on the device. The snapshot is deleted on submit and can
be discarded from Home.

## Project structure

```
index.html          page shell (header, bottom nav, app mount point)
style.css           design system: colour/type/spacing/radius/motion
                    tokens, light + dark (#0F141A), reduced-motion,
                    hover gated behind (hover: hover)
app.js              the whole app, organised in commented sections:
                    constants/helpers → AI tutor → browser state →
                    icons/provenance → views → boot
quizzes.js          built-in sets: starter quizzes + collected
                    entrance questions by subject
data/
  index.json        coverage map: 16 courses, 100 units
                    (Grades 9–12 × Maths/Physics/Chemistry/Biology),
                    each unit status ready|coming, question count, path
  g9/ g10/ g11/ g12/
    {subject}/u{nn}.json   one ready unit's questions (lazy-loaded)
README.md           this guide
```

Current bank: 29 ready units, 1,587 unit questions, 746 collected
entrance questions across 2012–2018 E.C. (Maths 161, Physics 127,
Chemistry 222, Biology 236; the 290 entrance questions inside unit
files are part of that 746). That is not full 4-subject × 7-year
coverage: Physics 2012–2014 is missing entirely and several cells
are only a handful of selected questions. Data is separate from code on purpose: updating
questions never means touching the app, and updating the app never
risks the questions.

Design rules: one action colour; subject colours (Maths indigo,
Physics blue, Chemistry plum, Biology leaf) are identity cues only;
green/red mean correct/wrong and always come with an icon + label,
never colour alone; one inline-SVG icon set (24px grid, 2px stroke,
icon + label), no emoji chrome; motion 150/250/200ms,
`cubic-bezier(0.2,0,0,1)`, transform/opacity only.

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
      "modelAnswer": "Full model answer with working." },
    { "type": "mcq", "section": "Entrance",
      "text": "Collected question text…",
      "options": ["…", "…", "…", "…"], "correct": "A",
      "explanation": "Collected entrance question (year, source). …",
      "year": "2016 E.C.", "source": "Full source string, unshortened",
      "sourceUrl": "https://…", "topic": "Topic or General" }
  ]
}
```

Rules that keep the bank trustworthy:

- **Review questions come from the MoE textbook** (new curriculum),
  with book page numbers in `sourceNote` (rendered in setup).
  Matching, fill-in and figure questions may be converted to
  MCQ/short — say so in `sourceNote`, and the UI softens the chip to
  "textbook question (conversions noted in setup)". Never invent a
  question and label it book review. If a unit has no Review section
  yet, setup states that plainly instead of implying four sections.
- **Entrance questions are collected, not written**: each carries
  `source`, `sourceUrl`, `year` and `topic`, and its explanation
  starts "Collected entrance question (year, source)". Keep the full
  source string — including "unofficial reconstruction, not official
  EAES paper/key" where that applies. Verify every answer yourself;
  past-paper keys online are often wrong.
- **Entrance-style means written by us** in entrance format. The label
  is the honesty line — keep it.
- Plain text only in questions (no HTML/LaTeX): write `x^2`, `sqrt(3)`,
  `sin 30°`, `H2O`, `Na+`.
- Exactly one correct option per MCQ; explanations say why the correct
  option is right and why the main wrong options are wrong.

## Manage page (in the app)

Your quizzes first, then three tools — Add a quiz, Generate with AI
(preview before saving), Import / export (JSON). Custom quizzes live
only in that browser. **Honesty gate:** added, imported and
AI-generated sets may only be labelled practice/written kinds — the
Kind dropdowns never offer Real entrance or Book review, validation
rejects those labels, and any older saved set claiming them is
displayed as your own practice set with provenance claims stripped.
Setup never prints "answers verified" for a custom set. Exports
never include the AI key or any secret. Built-in units and entrance
sets are reached from Home and Entrance, not duplicated in Manage.

## AI Tutor

Works offline with built-in hints/explanations, labelled "Offline
tutor". Live AI is optional, labelled with its provider, and uses
the student's own API key, stored only in their browser — never in
this repository. In Timed exam and Entrance rules modes the tutor
gives hints only until submit: every other AI path (chat, explain,
mark, why, practice, plan) is refused, the correct answer is never
sent in a live prompt, and starting (or resuming) a timed session
clears the AI chat so old explanations cannot be read during it.
The timer auto-submits at expiry even from the AI Tutor or Home
screen, and leaving a session via the brand/nav asks for
confirmation first (the session is saved; a running timer keeps
running).

## Design principles

Simple first: fit-the-screen, comfortable tap targets, calm motion,
instantly understandable, honest counts and labels. New features
must earn their place without making the 3-tap path longer.
