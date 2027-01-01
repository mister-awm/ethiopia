// ============================================================
// Mister's Exam Website — calm, organised exam practice.
// Static site (GitHub Pages). No build step, no libraries, no web fonts.
//
// HOW THIS FILE IS ORGANISED (for anyone updating it):
//   1. Constants + helpers ... subjects, sections, modes, scoring
//   2. AI tutor (offline+live) hints, explanations, study plans
//   3. Browser state ......... settings, custom quizzes, session
//      (NO history is kept: old attempt/history keys deleted on load;
//       only an in-progress session is saved so it can be continued)
//   4. Icons + provenance .... one SVG set; honest source labels
//   5. Views ................. Home, Units, Entrance, Setup,
//                              Session, Result, Manage, AI Tutor
//   6. Boot .................. load data/index.json, first render
//
// DATA (separate from code, easy to update):
//   data/index.json ................ coverage map: every course/unit,
//                                    status ready|coming, question counts
//   data/g{grade}/{subject}/u{nn}.json  one ready unit's questions
//   quizzes.js ..................... built-in sets (incl. collected
//                                    entrance questions by subject)
// Subjects are ONLY Maths / Physics / Chemistry / Biology.
// Honesty labels: Review = textbook questions (some items converted
// to MCQ/short; the unit source note in setup says which). MCQ
// Practice = written from the unit. Entrance = real collected past
// questions with year + full source; small sets are selected
// questions from a paper, not the full paper, and say so.
// Entrance-style = written, never a past paper. Sets a student adds,
// imports or generates are always their own practice/written sets:
// they can never be labelled Real entrance or Book review.
// See README.md for the full update guide.
// ============================================================
"use strict";

/* ---------- 1. Constants + helpers ---------- */
const SUBJECTS = ["Maths", "Physics", "Chemistry", "Biology"];
// Question-set kinds inside a unit (data field: section). "Category" in
// older data means the same thing; it is never a separate axis in the UI.
const SECTIONS = ["Review", "MCQ Practice", "Entrance", "Entrance-style"];
const SECTION_LABELS = {
  "Review": "Book review",
  "MCQ Practice": "MCQ Practice",
  "Entrance": "Real entrance",
  "Entrance-style": "Entrance-style (written)"
};
const SECTION_INFO = {
  "Review": "The textbook's own review questions, with answers. Some matching/fill-in/figure items are converted to MCQ or short answer — the source note below says which.",
  "MCQ Practice": "Extra questions written from the unit content.",
  "Entrance": "Real collected past entrance questions selected for this unit, each with year and source on the question.",
  "Entrance-style": "Harder questions written in entrance format. Written by pika — not a past paper."
};
// Kinds a student-made / imported / AI-generated set may claim. Real
// entrance and Book review are provenance claims only built-in
// collected/book data may make, so they are not offered here.
const CUSTOM_KINDS = ["MCQ Practice", "Entrance-style"];
const CUSTOM_KIND_LABELS = {
  "MCQ Practice": "My practice questions (written)",
  "Entrance-style": "Entrance-style (written, not a past paper)"
};
function isAiGenerated(quiz) {
  return !!quiz && Array.isArray(quiz.tags) &&
    quiz.tags.some(function (t) { return /^AI generated$/i.test(String(t).trim()); });
}
function kindLabel(quiz) {
  if (quiz && quiz.source === "custom") {
    const base = CUSTOM_KIND_LABELS[quiz.category] || CUSTOM_KIND_LABELS["MCQ Practice"];
    // A saved AI set keeps its specific label everywhere kindLabel is
    // shown (Manage, setup, session provenance, result, copy text).
    return isAiGenerated(quiz) ? base + " · AI generated" : base;
  }
  return SECTION_LABELS[quiz && quiz.category] || (quiz && quiz.category) || "";
}
function fmtNum(n) { return Number(n || 0).toLocaleString("en-US"); }
function questionWord(n) { return Number(n) === 1 ? "question" : "questions"; }
function qCount(n) { return n + " " + questionWord(n); }
// Join label parts, dropping empties so an empty unit never prints
// a double separator ("Maths · · 1 questions").
function joinParts(parts) {
  return parts.map(function (p) { return String(p == null ? "" : p).trim(); })
    .filter(Boolean).join(" · ");
}
// How complete is a collected entrance set? Full papers run to about
// 50 questions, so anything well under that is selected questions
// from the paper — never presented as the paper itself.
function entranceSetStatus(count) {
  if (count >= 45) return { key: "large", label: "Large set",
    detail: count + " collected questions from this paper" };
  if (count >= 30) return { key: "partial", label: "Partial set — may not be the full paper",
    detail: "Selected questions from this paper — not the full paper" };
  return { key: "selected", label: "Selected questions — not the full paper",
    detail: "Selected questions from this paper — not the full paper" };
}
// A source note repeated twice (Cells) or claiming a section the unit
// does not have must not reach the student as-is.
function cleanSourceNote(note, sectionsPresent) {
  let text = String(note || "").trim();
  if (!text) return "";
  // Split on sentence ends only (not "pp. 44" / "p. 39").
  const splitSentences = function (t) {
    return t.split(/(?<=[.!?])\s+(?=[A-Z])/).map(function (x) { return x.trim(); }).filter(Boolean);
  };
  const trimmed = splitSentences(text);
  if (trimmed.length % 2 === 0) {
    const half = trimmed.length / 2;
    if (trimmed.slice(0, half).join(" ") === trimmed.slice(half).join(" "))
      text = trimmed.slice(0, half).join(" ");
  }
  const kept = splitSentences(text)
    .filter(function (sentence) {
      if (/already on the website|contains only MCQ Practice/i.test(sentence)) return false;
      if (sectionsPresent && !sectionsPresent.includes("Review") &&
          /^Review questions verbatim/i.test(sentence)) return false;
      return true;
    });
  return kept.join(" ");
}
const GRADES = ["9", "10", "11", "12", "Entrance"];
const LETTERS = ["A", "B", "C", "D"];
const CUSTOM_KEY = "misterExamCustomQuizzes";
const SETTINGS_KEY = "misterExamSettings";
const AI_KEY = "misterExamAiSettings";
const SESSION_KEY = "misterExamCurrentSession";
// Mode keys are stable (saved sessions use them); labels say the job.
const MODES = {
  exam:     { label: "Timed exam",            desc: "Timer on. No answers or explanations until you submit." },
  practice: { label: "Practice with answers", desc: "Check each answer straight away, with the explanation." },
  review:   { label: "Study cards",           desc: "See the answer, then mark Know / Still learning." },
  entrance: { label: "Entrance rules",        desc: "Timed, multiple-choice only. Optional -0.25 for a wrong answer." }
};

function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fmtTime(s) {
  s = Math.max(0, Math.round(s || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function normalizeQuestion(q) {
  q = q || {};
  // Keep provenance (year/source/sourceUrl/topic) — dropping it is how an
  // entrance question loses its year.
  const out = {
    type: q.type === "short" ? "short" : "mcq",
    text: String(q.text || ""),
    section: SECTIONS.includes(q.section) ? q.section : (q.section || ""),
    year: q.year || "", source: q.source || "",
    sourceUrl: q.sourceUrl || "", topic: q.topic || ""
  };
  if (out.type === "short") out.modelAnswer = String(q.modelAnswer || "");
  else {
    out.options = Array.isArray(q.options) ? q.options.map(String) : [];
    out.correct = LETTERS.includes(q.correct) ? q.correct : "A";
    out.explanation = String(q.explanation || "");
  }
  return out;
}
function normalizeQuiz(q, source) {
  q = q || {};
  const legacy = { "Exercise": "MCQ Practice", "Exam": "MCQ Practice" };
  const origin = source || q.source || "custom";
  const custom = origin === "custom";
  let category = SECTIONS.includes(q.category) ? q.category : (legacy[q.category] || "MCQ Practice");
  let grade = GRADES.includes(String(q.grade)) ? String(q.grade) : "9";
  // A student-made/imported/AI set can never carry collected/book
  // provenance, however it was saved or imported in the past.
  if (custom && !CUSTOM_KINDS.includes(category)) category = "MCQ Practice";
  if (custom && grade === "Entrance") grade = "9";
  let questions = (Array.isArray(q.questions) ? q.questions : []).map(normalizeQuestion);
  if (custom) {
    questions = questions.map(function (x) {
      return Object.assign({}, x, {
        section: CUSTOM_KINDS.includes(x.section) ? x.section : "",
        year: "", source: "", sourceUrl: ""
      });
    });
  }
  let sourceNote = String(q.sourceNote || "");
  if (!custom && questions.length && questions.every(function (x) { return !x.section; })) {
    // Unsectioned built-in set (Grade 10 Chemistry Unit 2, Solutions):
    // present it truthfully as the practice set it is.
    questions = questions.map(function (x) { return Object.assign({}, x, { section: "MCQ Practice" }); });
    if (!sourceNote) sourceNote = "Practice questions for this unit, written for this website. " +
      "They are not textbook review questions and not collected entrance questions, " +
      "so this unit shows one MCQ Practice section only.";
  }
  return {
    id: q.id,
    title: String(q.title || "Untitled quiz"),
    subject: SUBJECTS.includes(q.subject) ? q.subject : "Biology",
    grade: grade,
    category: category,
    tags: Array.isArray(q.tags) ? q.tags.map(String) : [],
    unit: String(q.unit || ""), unitTitle: String(q.unitTitle || ""),
    sourceNote: sourceNote,
    source: origin,
    year: String(q.year || ""),
    // Entrance set size/status is a collected-data claim: a custom set
    // never carries it. Retry-subset context survives a session resume.
    setStatus: custom ? "" : String(q.setStatus || ""),
    setCount: custom ? 0 : Number(q.setCount) || 0,
    retrySubset: !!q.retrySubset,
    retryFromCount: Number(q.retryFromCount) || 0,
    retryFromStatus: custom ? "" : String(q.retryFromStatus || ""),
    createdAt: q.createdAt || null,
    questions: questions
  };
}
function validateQuiz(raw) {
  const errors = [];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { quiz: null, errors: ["Quiz must be an object."] };
  if (!String(raw.title || "").trim()) errors.push("Title is required.");
  if (raw.subject && !SUBJECTS.includes(raw.subject)) errors.push("Subject must be one of: " + SUBJECTS.join(", ") + ".");
  if (raw.category && !CUSTOM_KINDS.includes(raw.category) && !["Exercise", "Exam"].includes(raw.category))
    errors.push("Kind must be a practice/written kind (" + CUSTOM_KINDS.join(", ") +
      "). Added, imported and AI-generated sets cannot be labelled Real entrance or Book review.");
  if (raw.grade != null && raw.grade !== "" && !["9", "10", "11", "12"].includes(String(raw.grade)))
    errors.push("Grade must be 9, 10, 11 or 12 for your own set.");
  if (!Array.isArray(raw.questions) || !raw.questions.length) errors.push("Add at least one question.");
  (raw.questions || []).forEach(function (q, i) {
    const n = "Question " + (i + 1) + ": ";
    if (!q || !String(q.text || "").trim()) errors.push(n + "text is required.");
    if (q && q.type === "short") {
      if (!String(q.modelAnswer || "").trim()) errors.push(n + "model answer is required.");
    } else if (q && q.type === "mcq") {
      if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(function (o) { return !String(o || "").trim(); }))
        errors.push(n + "needs exactly 4 non-empty options.");
      if (!LETTERS.includes(q.correct)) errors.push(n + "correct must be A, B, C or D.");
      if (!String(q.explanation || "").trim()) errors.push(n + "explanation is required.");
    } else errors.push(n + "type must be mcq or short.");
  });
  if (errors.length) return { quiz: null, errors: errors };
  const quiz = normalizeQuiz(raw, "custom");
  quiz.title = quiz.title.trim(); quiz.unit = quiz.unit.trim();
  quiz.questions = raw.questions.map(function (q) {
    const base = normalizeQuestion(q);
    if (!CUSTOM_KINDS.includes(base.section)) base.section = "";
    base.year = ""; base.source = ""; base.sourceUrl = "";
    base.text = base.text.trim();
    if (base.type === "short") base.modelAnswer = base.modelAnswer.trim();
    else {
      base.options = base.options.map(function (o) { return o.trim(); });
      base.explanation = base.explanation.trim();
    }
    return base;
  });
  return { quiz: quiz, errors: [] };
}
function scoreAttempt(questions, answers, penalty) {
  penalty = Number(penalty) || 0;
  let mcqCorrect = 0, mcqTotal = 0, mcqWrong = 0, shortPoints = 0, shortTotal = 0;
  questions.forEach(function (q, i) {
    const e = answers[i] || {};
    if (q.type === "mcq") {
      mcqTotal++;
      if (e.answer === q.correct) mcqCorrect++;
      else if (e.answer) mcqWrong++;
    } else {
      shortTotal++;
      if (e.selfMark === "got") shortPoints += 1;
      if (e.selfMark === "partly") shortPoints += 0.5;
    }
  });
  const total = questions.length;
  const points = Math.round((mcqCorrect + shortPoints - mcqWrong * penalty) * 100) / 100;
  return { mcqCorrect, mcqTotal, mcqWrong, shortPoints, shortTotal, points, total,
    percent: total ? Math.max(0, Math.round((points / total) * 100)) : 0, penalty };
}
function isAnswered(q, e) { return !!e && (q.type === "mcq" ? !!e.answer : !!(e.answer && e.answer.trim())); }
function isMissed(q, e) { return q.type === "mcq" ? !e || e.answer !== q.correct : !e || e.selfMark !== "got"; }
const STOP = new Set("the and for with that this from into are was were has have had not but any two one each she her they them then than when what which would will can all also its their there been".split(" "));
function keywordCheck(model, answer) {
  const seen = new Set(), keys = [];
  (String(model).toLowerCase().match(/[a-z][a-z-]{2,}/g) || []).forEach(function (w) {
    w = w.replace(/^-+|-+$/g, "");
    if (w.length >= 4 && !STOP.has(w) && !seen.has(w)) { seen.add(w); keys.push(w); }
  });
  const text = String(answer || "").toLowerCase();
  return keys.slice(0, 14).map(function (k) {
    const stem = k.slice(0, Math.max(4, k.length - 2));
    return { keyword: k, found: text.includes(k) || text.includes(stem) };
  });
}
// Exports never include secrets: strip any key-like field at any depth.
function stripSecrets(value) {
  if (Array.isArray(value)) return value.map(stripSecrets);
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach(function (k) {
      if (/api[-_]?key|token|secret|authorization|password|bearer|private[-_]?key/i.test(k)) return;
      out[k] = stripSecrets(value[k]);
    });
    return out;
  }
  return value;
}
function buildExportPayload(kind, data) {
  return stripSecrets(kind === "quizzes" ? { quizzes: data } : data);
}
// One honest provenance line. Full source, never shortened: the Abrari
// "unofficial reconstruction" wording must survive everywhere.
function provenanceText(q, quiz) {
  q = q || {};
  if (quiz && quiz.source === "custom")
    return "Your quiz · " + kindLabel(quiz) + " — not collected entrance, not book review";
  if (q.section === "Entrance" || q.year || q.source) {
    const parts = ["Real entrance"];
    if (q.year) parts.push(q.year);
    if (quiz && quiz.subject) parts.push(quiz.subject);
    if (q.source) parts.push("Source: " + q.source);
    if (q.topic && q.topic !== "General") parts.push("Topic: " + q.topic);
    return parts.join(" · ");
  }
  if (q.section === "Entrance-style") return "Entrance-style · written by pika, not a past paper";
  if (q.section === "Review") return "Book review · textbook question (conversions noted in setup)";
  if (q.section === "MCQ Practice") return "MCQ Practice · written from the unit content";
  return quiz && quiz.unit ? "Questions from " + quiz.unit : "Questions from this set";
}
function isUnofficial(q) { return /unofficial/i.test((q && q.source) || ""); }

/* ---------- 2. AI tutor (offline + bring-your-own-key live) ---------- */
// Locked = timed exam/entrance session not yet submitted. Then every AI
// path except a hint is refused (offline and live) and the correct
// answer never enters the prompt.
const LOCKED_MSG = "Timed mode: I can give a hint now, but I will not reveal, explain or mark answers until you submit.";
function offlineMarkShort(question, answer) {
  const checks = keywordCheck(question.modelAnswer || "", answer || "");
  const found = checks.filter(function (c) { return c.found; });
  const missing = checks.filter(function (c) { return !c.found; });
  const ratio = checks.length ? found.length / checks.length : 0;
  const suggested = !String(answer || "").trim() ? 0 : ratio >= 0.65 ? 1 : ratio >= 0.3 ? 0.5 : 0;
  return { checks: checks, found: found, missing: missing, suggested: suggested,
    text: "Marking assistance (offline keyword check — not a final mark)\n" +
      "Suggested score: " + suggested + " / 1\n" +
      "Key ideas found: " + (found.map(function (c) { return c.keyword; }).join(", ") || "none yet") + "\n" +
      "Key ideas missing: " + (missing.map(function (c) { return c.keyword; }).join(", ") || "none") + "\n" +
      "Model answer: " + (question.modelAnswer || "") + "\n" +
      (suggested === 1 ? "Good — your answer covers the main ideas. Check the exact wording against the model answer."
        : suggested === 0.5 ? "Partly there — add the missing key ideas above, in your own words."
        : "Not yet — read the model answer, cover it, then write the key ideas from memory.") };
}
function offlineHint(question, quiz) {
  const topic = quiz ? quiz.subject + " · " + quiz.title + (quiz.unit ? " (" + quiz.unit + ")" : "") : "this topic";
  if (!question) return "Open a quiz first, then ask for a hint on the question you are stuck on.";
  if (question.type === "short") {
    return "Hint (answer not given):\n• This is from " + topic + ".\n" +
      "• Plan 2–3 short points before you write: what it is, why/how it happens, and an example if the question asks for one.\n" +
      "• Use the exact key words from the question in your first sentence.\n" +
      "• After you submit, use Mark my short answer to compare with the model answer.";
  }
  const words = (String(question.text).toLowerCase().match(/[a-z][a-z-]{3,}/g) || [])
    .filter(function (w) { return !STOP.has(w); }).slice(0, 5);
  return "Hint (answer not given):\n• This is from " + topic + ".\n" +
    "• Key words in the question: " + (words.join(", ") || "read it slowly, twice") + ".\n" +
    "• Say the definition of each key word in your head, then eliminate options that contradict it.\n" +
    "• Watch for trap words: NOT, only, always, never, rate vs amount, inside vs outside.\n" +
    "• If two options remain, choose the one that matches the definition exactly — not the one that merely sounds familiar.";
}
function offlineExplain(question, quiz, entry) {
  if (!question) return "Open a quiz or a result first, then ask me to explain that question.";
  if (question.type === "short") {
    return "Explanation\nQuestion: " + question.text + "\nModel answer: " + question.modelAnswer +
      "\n\nLearn it as key ideas, not word-for-word: cover the model answer and say the main points out loud.";
  }
  const correctText = question.correct + ". " + question.options[LETTERS.indexOf(question.correct)];
  let head = "Explanation\nCorrect answer: " + correctText + "\n" + question.explanation;
  if (entry && entry.answer && entry.answer !== question.correct) {
    head = "Why you missed this\nYou chose " + entry.answer + ". " +
      question.options[LETTERS.indexOf(entry.answer)] + "\nCorrect answer: " + correctText +
      "\n" + question.explanation +
      "\n\nTrap to remember: compare your option with the correct one word by word — the difference is usually one key word.";
  } else if (entry && entry.answer === question.correct) {
    head += "\n\nYou got this right. Keep the reason, not just the letter.";
  }
  return head;
}
function offlinePractice(ctx) {
  const quiz = ctx && ctx.quiz;
  if (quiz && Array.isArray(quiz.questions) && quiz.questions.length) {
    const pool = quiz.questions.filter(function (q) { return !ctx.question || q.text !== ctx.question.text; });
    const picked = (pool.length ? pool : quiz.questions).slice(0, 5);
    return "Practice questions from this quiz (offline tutor — real questions from " + quiz.title +
      ", answers are in Study cards / your results):\n" +
      picked.map(function (q, i) {
        return (i + 1) + ". " + q.text + (q.type === "mcq"
          ? "\n   " + q.options.map(function (o, oi) { return LETTERS[oi] + ". " + o; }).join("  ") : "");
      }).join("\n") +
      "\n\nAnswer them on paper first, then check in Study cards. For brand-new AI-written questions, add your own free Gemini key in AI settings and use Manage, Generate with AI.";
  }
  const topic = (ctx && ctx.topic) || "your topic";
  return "Offline study prompts for " + topic + " (these are study prompts, not AI-generated questions):\n" +
    "1. Define the key terms of " + topic + " in your own words.\n" +
    "2. Give one example and one non-example, and say why.\n" +
    "3. Compare the two ideas students mix up most in " + topic + ".\n" +
    "4. Explain why the main process in " + topic + " happens, step by step.\n" +
    "5. Apply it: invent a real-life situation and solve it using " + topic + ".\n" +
    "For AI-written MCQ with answers, add your own free Gemini key and use Manage, Generate with AI.";
}
function offlineStudyPlan(ctx) {
  const weak = (ctx && ctx.weakTopics) || [];
  if (!weak.length) {
    return "Study plan (offline tutor)\nNo weak topics recorded yet. Take one quiz in Timed exam mode, then come back — " +
      "the questions you miss will become your plan. Until then: Study cards for one unit, then a timed retake.";
  }
  return "Study plan (offline tutor)\nYour weak topics, most missed first:\n" +
    weak.map(function (w, i) { return (i + 1) + ". " + w.text + " (missed " + w.count + "x)"; }).join("\n") +
    "\n\nDay 1: Study cards on these questions only — flip, say the reason out loud, mark Know / Still learning.\n" +
    "Day 2: Retry wrong only, timed. Read every explanation, even for ones you now get right.\n" +
    "Day 3: Full quiz in Timed exam mode, then copy answers to pika for marking together.";
}
function offlineTutorAnswer(action, ctx) {
  ctx = ctx || {};
  if (ctx.locked && action !== "hint") return LOCKED_MSG;
  if (action === "hint") return offlineHint(ctx.question, ctx.quiz);
  if (action === "explain" || action === "missed" || action === "why") return offlineExplain(ctx.question, ctx.quiz, ctx.entry);
  if (action === "mark") {
    if (!ctx.question || ctx.question.type !== "short") return "Open a short-answer question or result, then ask me to mark it.";
    return offlineMarkShort(ctx.question, ctx.entry && ctx.entry.answer).text;
  }
  if (action === "practice") return offlinePractice(ctx);
  if (action === "plan") return offlineStudyPlan(ctx);
  if (ctx.question) return offlineExplain(ctx.question, ctx.quiz, ctx.entry) +
    "\n\n(Offline tutor: I answer from this site's own explanations. Add your own AI key in AI settings for free chat with a live model.)";
  return "I am the offline tutor — I use this site's own explanations, model answers and your weak topics, with no AI model and no internet.\n" +
    "Try a quick action above, or open a quiz/result first so I know which question you mean.\n" +
    "For free chat with a live AI model, add your own free Gemini key in AI settings. Your key stays in this browser only.";
}
function aiContextText(ctx) {
  if (!ctx) return "";
  const lines = [];
  if (ctx.quiz) lines.push("Quiz: " + joinParts([ctx.quiz.subject, ctx.quiz.title, ctx.quiz.unit,
    "Grade " + ctx.quiz.grade, kindLabel(ctx.quiz)]));
  if (ctx.question) {
    lines.push("Provenance: " + provenanceText(ctx.question, ctx.quiz));
    lines.push("Question: " + ctx.question.text);
    if (ctx.question.type === "mcq") {
      lines.push("Options: " + ctx.question.options.map(function (o, i) { return LETTERS[i] + ". " + o; }).join(" | "));
      if (!ctx.locked) lines.push("Correct: " + ctx.question.correct + " — " + ctx.question.explanation);
    } else if (!ctx.locked) lines.push("Model answer: " + ctx.question.modelAnswer);
  }
  if (ctx.entry && ctx.entry.answer) lines.push("Student answer: " + ctx.entry.answer);
  if (ctx.attempt) lines.push("Result: " + ctx.attempt.points + "/" + ctx.attempt.total + " (" + ctx.attempt.percent + "%)");
  if (ctx.weakTopics && ctx.weakTopics.length)
    lines.push("Weak topics: " + ctx.weakTopics.map(function (w) { return w.text; }).join("; "));
  return lines.join("\n");
}
function buildAiPrompt(action, ctx, userText) {
  ctx = ctx || {};
  if (ctx.locked) action = "hint"; // whatever was asked, hint only
  const base = "You are a kind, clear tutor for an Ethiopian secondary-school student (Grades 9-12). " +
    "Use simple English, short steps, and the textbook idea. Never invent exam-board rules. " +
    "Label scores as marking assistance, not a final mark.\n\nContext:\n" + aiContextText(ctx) + "\n\n";
  const asks = {
    hint: "Give a hint only. Do NOT reveal or name the correct answer. Guide the student to eliminate options / plan points.",
    explain: "Explain this question step by step: why the correct answer is correct and why each other option is wrong (or, for short answer, the key ideas).",
    why: "Explain why the student missed this: their trap, the correct idea, and a memory rule so they do not miss it again.",
    mark: "Mark the student's short answer against the model answer. Give a suggested score out of 1 (0, 0.5 or 1), key ideas found, key ideas missing, and a corrected version in simple English. Say this is marking assistance, not a final mark.",
    practice: "Make 5 new practice questions on this topic (mix MCQ with A-D options and short answer), with answers and short explanations at the end, separated so the student can try first.",
    plan: "Make a short 3-day study plan from the weak topics and result. Specific, realistic, 30-45 minutes a day."
  };
  return base + (asks[action] || ("Answer the student's message helpfully.\nStudent: " + String(userText || "")));
}
function parseAiQuizJson(text, meta) {
  meta = meta || {};
  let raw = String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
  if (start >= 0 && end > start) raw = raw.slice(start, end + 1);
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch (e) { return { quiz: null, errors: ["AI did not return valid JSON: " + e.message] }; }
  const candidate = Array.isArray(parsed) ? { questions: parsed } : (parsed.quiz || parsed);
  const merged = Object.assign({}, candidate, {
    title: meta.title || candidate.title, subject: meta.subject || candidate.subject,
    grade: meta.grade || candidate.grade,
    category: CUSTOM_KINDS.includes(meta.category) ? meta.category : "MCQ Practice",
    unit: meta.unit || candidate.unit || meta.topic || "",
    tags: Array.isArray(candidate.tags) ? candidate.tags : ["AI generated"]
  });
  const result = validateQuiz(stripSecrets(merged));
  if (result.errors.length) return { quiz: null, errors: result.errors };
  result.quiz.tags = Array.from(new Set(result.quiz.tags.concat(["AI generated"])));
  return result;
}
function extractGeminiText(data) {
  const parts = data && data.candidates && data.candidates[0] &&
    data.candidates[0].content && data.candidates[0].content.parts;
  return Array.isArray(parts) ? parts.map(function (p) { return p.text || ""; }).join("").trim() : "";
}
function extractOpenAiText(data) {
  const msg = data && data.choices && data.choices[0] && data.choices[0].message;
  return msg && msg.content ? String(msg.content).trim() : "";
}
function aiErrorMessage(status, detail) {
  if (status === 400) return "The provider rejected the request (400). Check the model name and try again. " + (detail || "");
  if (status === 401 || status === 403) return "That API key was not accepted (" + status + "). Check you pasted the whole key, with no spaces, for the provider you selected.";
  if (status === 404) return "Model or endpoint not found (404). Check the model name / endpoint in AI settings.";
  if (status === 429) return "Quota / rate limit reached (429). Wait a bit, or check your free quota with the provider. The offline tutor still works.";
  if (!status) return "Could not reach the AI provider — network or browser (CORS) problem. Check your internet, then try again. The offline tutor still works.";
  return "AI provider error (" + status + "). " + (detail || "Try again, or use the offline tutor.");
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { SUBJECTS, SECTIONS, GRADES, CUSTOM_KINDS, validateQuiz, scoreAttempt, keywordCheck,
    normalizeQuiz, normalizeQuestion, stripSecrets, buildExportPayload, offlineTutorAnswer,
    offlineMarkShort, offlineHint, buildAiPrompt, aiContextText, provenanceText,
    parseAiQuizJson, extractGeminiText, extractOpenAiText, aiErrorMessage,
    entranceSetStatus, cleanSourceNote, kindLabel, fmtNum, qCount, joinParts,
    isAiGenerated, entranceSetTitle, retryQuiz };
}

/* ---------- 3. Browser state ---------- */
const $app = document.getElementById("app");
let view = "home", lastView = "";
let coverage = null, coverageError = "";
let selectedGrade = "9", selectedSubject = null, entranceView = "year";
let session = null, result = null, setup = null, timerId = null;
let resultFilter = "all";
let aiChat = [], aiBusy = false, aiAbort = null, aiReturn = null, aiContextKey = "";
let manageDraft = null, managePanel = "", importMessage = "", generatorPreview = null;

function deleteOldHistory() {
  const exact = ["misterExamAttempts", "misterExamHistory", "examAttempts", "examHistory", "attempts", "history"];
  try {
    exact.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(localStorage).forEach(function (k) {
      if (/attempt|history/i.test(k)) localStorage.removeItem(k);
    });
  } catch (e) {}
}
function loadJSON(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; }
  catch (e) { return fallback; }
}
function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
function settings() {
  const saved = loadJSON(SETTINGS_KEY, {});
  const prefersDark = typeof window !== "undefined" && window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  // Only theme + grade are settings. (An old half-removed motion setting
  // is dropped here; calm motion + prefers-reduced-motion cover it.)
  return {
    theme: saved.theme === "dark" || saved.theme === "light" ? saved.theme : (prefersDark ? "dark" : "light"),
    grade: ["9", "10", "11", "12"].includes(String(saved.grade)) ? String(saved.grade) : "9"
  };
}
function saveSettings(patch) {
  const s = Object.assign(settings(), patch);
  saveJSON(SETTINGS_KEY, s); applySettings(); return s;
}
function applySettings() {
  const s = settings();
  document.body.classList.toggle("dark", s.theme === "dark");
  selectedGrade = s.grade;
  const t = document.getElementById("theme-toggle");
  if (t) {
    t.innerHTML = icon(s.theme === "dark" ? "sun" : "moon") +
      '<span class="theme-label">' + (s.theme === "dark" ? "Light" : "Dark") + "</span>";
    t.setAttribute("aria-label", s.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
}
function toast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2400);
}
function loadCustom() {
  const a = loadJSON(CUSTOM_KEY, []);
  return Array.isArray(a) ? a.map(function (q) { return normalizeQuiz(q, "custom"); }) : [];
}
function defaultQuizzes() {
  return (typeof QUIZZES !== "undefined" ? QUIZZES : []).map(function (q) { return normalizeQuiz(q, "default"); });
}
function allQuizzes() { return defaultQuizzes().concat(loadCustom()); }
function findQuiz(id) { return allQuizzes().find(function (q) { return String(q.id) === String(id); }); }
function coursesFor(grade) {
  return coverage ? coverage.courses.filter(function (c) { return String(c.grade) === String(grade); }) : [];
}
function readyCount(course) { return course.units.filter(function (u) { return u.status === "ready"; }).length; }
function questionCount(course) { return course.units.reduce(function (n, u) { return n + (u.questions || 0); }, 0); }

async function loadCoverage() {
  try {
    const r=await fetch("data/index.json",{cache:"no-cache"});
    if(!r.ok)throw new Error("index "+r.status);
    coverage=await r.json();
    coverageError = "";
  } catch (e) {
    coverageError = "The unit list could not load (you may be offline, or the page was opened as a file). Entrance, Manage and AI Tutor still work.";
    coverage = { totalCourses: 16, totalUnits: 100, readyUnits: 29, readyQuestions: 1587, courses: [] };
  }
}
async function loadUnitQuiz(course, unit) {
  if (unit.path) {
    try{const r=await fetch(unit.path,{cache:"no-cache"});if(r.ok){const q=await r.json();return normalizeQuiz(q,"default")}}catch(e){}
  }
  return findQuiz(unit.quizId);
}

/* ---------- 4. Icons + provenance chips ---------- */
// One SVG system: 24px grid, 2px stroke, always paired with a label.
const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  spark: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  written: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 15 4.5-4.5 2 2L11 17H9z"/>',
  maths: '<path d="M18 4H6l6 8-6 8h12"/>',
  physics: '<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>',
  chemistry: '<path d="M10 2v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V2"/><path d="M8.5 2h7"/><path d="M7 15h10"/>',
  biology: '<path d="M12 22V8"/><path d="M12 8C12 4 9 2 4.5 2c0 4.5 2.5 7 7.5 6z"/><path d="M12 13c0-4 3-6 7.5-6 0 4.5-2.5 7-7.5 6z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  cross: '<path d="M18 6 6 18M6 6l12 12"/>',
  flag: '<path d="M4 22V4c4-2 8 2 12 0v10c-4 2-8-2-12 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  retry: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
  play: '<path d="m6 4 14 8-14 8z"/>',
  exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  alert: '<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'
};
function icon(name, cls) {
  return '<span class="icon ' + (cls || "") + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    (ICON_PATHS[name] || "") + "</svg></span>";
}
function subjectIcon(subject) { return icon(String(subject || "").toLowerCase(), "subj-icon"); }
function fillStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICON_PATHS[el.dataset.icon] || "") + "</svg>";
  });
}
// Visible provenance chip; real entrance and written sets look different.
function provenanceChip(q, quiz) {
  const custom = quiz && quiz.source === "custom";
  const kind = custom || (q && q.section === "Entrance-style") ? "written"
    : (q && (q.section === "Entrance" || q.year || q.source)) ? "real" : "";
  // The full source already carries the unofficial-reconstruction
  // wording, so no second chip repeats it. A selected/partial set
  // does get its own chip: that fact is not in the source string.
  const status = quiz && quiz.setStatus && !/^Large set/.test(quiz.setStatus)
    ? '<span class="chip-tag unofficial">' + esc(quiz.setStatus) + "</span>" : "";
  return '<div class="provenance"><span class="chip-tag ' + kind + '">' +
    esc(provenanceText(q, quiz)) + "</span>" + status + "</div>";
}
function emptyState(iconName, title, text, actionsHtml) {
  return '<section class="card empty-state">' + icon(iconName) + "<h2>" + esc(title) + "</h2><p>" +
    esc(text) + "</p>" + (actionsHtml ? '<div class="toolbar">' + actionsHtml + "</div>" : "") + "</section>";
}

/* ---------- Navigation shell ---------- */
function setNav() {
  const map = { home: "home", units: "home", setup: "home", session: "home",
    result: "home", entrance: "entrance", manage: "manage", ai: "ai" };
  let active = map[view] || "home";
  if ((view === "setup" || view === "session" || view === "result") &&
      ((setup && setup.quiz.grade === "Entrance") ||
       (session && session.quiz.grade === "Entrance") ||
       (result && result.quiz.grade === "Entrance"))) active = "entrance";
  document.querySelectorAll("[data-nav]").forEach(function (b) {
    b.classList.toggle("active", b.dataset.nav === active);
  });
  document.body.classList.toggle("in-session", view === "session");
}
function go(next) {
  // The timer is NOT stopped by navigation: a timed session auto-
  // submits at expiry even from AI Tutor or Home.
  view = next; render(); window.scrollTo(0, 0);
}
function shell(html, keepScroll) {
  const y = keepScroll ? window.scrollY : 0;
  const enter = view !== lastView;
  $app.innerHTML = '<div class="' + (enter ? "view-enter" : "") + '">' + html + "</div>";
  lastView = view;
  setNav();
  if (keepScroll) window.scrollTo(0, y);
}
function crumbs(parts) {
  return '<nav class="crumbs" aria-label="Breadcrumb"><button type="button" data-nav="home">Home</button>' +
    parts.map(function (p) {
      return '<span class="sep" aria-hidden="true">/</span>' +
        (p.nav ? '<button type="button" data-nav="' + p.nav + '">' + esc(p.label) + "</button>"
               : "<span>" + esc(p.label) + "</span>");
    }).join("") + "</nav>";
}
function bindStarts(scope) {
  (scope || document).querySelectorAll("[data-start]").forEach(function (b) {
    b.onclick = function () { const q = findQuiz(b.dataset.start); if (q) openSetup(q); };
  });
}

/* ---------- Entrance sets (grouped by paper, never merged) ---------- */
// Group by subject + year + full source, so two papers from one year
// (e.g. Maths 2016 common + natural stream) stay two labelled sets.
function entranceSets() {
  const sets = {};
  defaultQuizzes().filter(function (q) { return q.category === "Entrance"; }).forEach(function (quiz) {
    quiz.questions.forEach(function (q) {
      const year = q.year || "Mixed years";
      const source = q.source || "Source not stated";
      const key = quiz.subject + "|" + year + "|" + source;
      if (!sets[key]) sets[key] = { subject: quiz.subject, year: year, source: source, questions: [] };
      sets[key].questions.push(q);
    });
  });
  return Object.values(sets).sort(function (a, b) {
    return String(b.year).localeCompare(String(a.year)) ||
      a.subject.localeCompare(b.subject) || a.source.localeCompare(b.source);
  });
}
function entranceTotal() {
  return entranceSets().reduce(function (n, s) { return n + s.questions.length; }, 0);
}
// Row titles must tell same-year papers apart: version / round /
// stream / region from the source, plus the publisher.
function entranceSetTitle(set) {
  const src = set.source || "";
  const bits = [];
  const version = src.match(/version\s*(\d+)/i);
  const round = src.match(/round\s*(\d+)/i);
  if (version) bits.push("Version " + version[1]);
  else if (round) bits.push("Round " + round[1]);
  // Keep the source's own stream phrase: "natural stream" and
  // "natural science stream" are two different Maths 2016 sets and
  // must not collapse to one identical title.
  if (/both streams/i.test(src)) bits.push("Both streams");
  else if (/natural science stream/i.test(src)) bits.push("Natural science stream");
  else if (/natural stream/i.test(src)) bits.push("Natural stream");
  else if (/natural science/i.test(src)) bits.push("Natural science");
  else if (/natural/i.test(src)) bits.push("Natural");
  else if (/social science stream/i.test(src)) bits.push("Social science stream");
  else if (/social stream/i.test(src)) bits.push("Social stream");
  else if (/social science/i.test(src)) bits.push("Social science");
  else if (/social/i.test(src)) bits.push("Social");
  else if (/\bcommon\b/i.test(src)) bits.push("Common");
  if (/tigray/i.test(src)) bits.push("Tigray");
  if (/selected questions/i.test(src)) bits.push("Selected questions");
  const sample = src.match(/sample question\s*(\d+)/i);
  if (sample) bits.push("Sample question " + sample[1]);
  const publisher = /temari/i.test(src) ? "Temari.et"
    : /danulearn/i.test(src) ? "Danulearn"
    : /welearn/i.test(src) ? "WeLearn"
    : /abrari/i.test(src) ? "Abrari"
    : /gobezoch/i.test(src) ? "Gobezoch" : "";
  if (publisher) bits.push(publisher);
  return set.subject + " " + set.year + (bits.length ? " — " + bits.join(" · ") : " — Entrance");
}
function openEntranceSet(set) {
  const status = entranceSetStatus(set.questions.length);
  openSetup({
    id: "entrance-" + set.subject + "-" + set.year + "-" + set.source,
    title: entranceSetTitle(set),
    subject: set.subject, grade: "Entrance", category: "Entrance",
    tags: ["Entrance"], source: "default", year: set.year,
    setStatus: status.label, setCount: set.questions.length,
    unit: set.year + " · Source: " + set.source,
    unitTitle: "", sourceNote: set.source,
    questions: set.questions
  });
}
function entranceSetRow(set, index) {
  const status = entranceSetStatus(set.questions.length);
  return '<button type="button" class="card tap-card unit-row subj-' + set.subject.toLowerCase() +
    '" data-entrance-set="' + index + '">' +
    '<span class="unit-num year-num">' + esc(String(set.year).replace(" E.C.", "")) + "</span>" +
    '<span class="grow"><h3>' + esc(entranceSetTitle(set)) + "</h3>" +
    '<span class="row-detail">' + set.questions.length + " real collected " +
    questionWord(set.questions.length) + " · " +
    esc(status.label) + " · Source: " + esc(set.source) + "</span></span>" +
    '<span class="row-chevron">' + icon("chevron") + "</span></button>";
}

/* ---------- 5. Views: Home ---------- */
function continueCardHtml() {
  const saved = loadJSON(SESSION_KEY, null);
  if (!saved || !(saved.questions && saved.questions.length) && !saved.quizId) return "";
  const modeLabel = MODES[saved.mode] ? MODES[saved.mode].label : "Practice";
  const sectionLabel = saved.section && saved.section !== "All"
    ? (SECTION_LABELS[saved.section] || saved.section) : "All questions";
  const left = saved.endsAt ? Math.max(0, Math.round((saved.endsAt - Date.now()) / 1000)) : 0;
  return '<section class="card continue-card"><div><h2>Continue where you left off</h2>' +
    '<p class="muted">' + esc(saved.title || "Quiz") + " · " + esc(sectionLabel) + " · " + esc(modeLabel) +
    " · Question " + ((saved.index || 0) + 1) + " of " + (saved.questions ? saved.questions.length : saved.total || "?") +
    (saved.endsAt ? " · " + fmtTime(left) + " left on the timer" : "") + "</p>" +
    '<p class="muted small">This is only your in-progress session, saved on this device. No history is kept.</p></div>' +
    '<div class="toolbar"><button type="button" class="btn primary" id="continue-btn">' + icon("play") + "Continue</button>" +
    '<button type="button" class="btn quiet" id="discard-btn">Discard</button></div></section>';
}
function renderHome() {
  selectedGrade = settings().grade;
  const courses = coursesFor(selectedGrade);
  const readyUnits = courses.flatMap(function (c) {
    return c.units.filter(function (u) { return u.status === "ready"; })
      .map(function (u) { return { c: c, u: u }; });
  });
  const readyTotal = coverage ? coverage.readyUnits : 29;
  const questionTotal = coverage ? coverage.readyQuestions : 1587;
  shell(
    '<section class="hero"><h1>Exam practice, organised.</h1>' +
    "<p>Maths, Physics, Chemistry and Biology for Grades 9–12. " + readyTotal +
    " units are ready to practise (" + fmtNum(questionTotal) + " unit questions), plus " + fmtNum(entranceTotal()) +
    " real collected entrance questions. Each ready unit shows only the sections it really has — " +
    "book review, MCQ practice, real entrance, entrance-style — with true counts. " +
    "Small entrance sets are labelled selected questions, not full papers.</p></section>" +
    continueCardHtml() +
    (coverageError
      ? '<section class="card mt"><h2>Unit list did not load</h2><p class="muted">' + esc(coverageError) + "</p>" +
        '<div class="toolbar"><button type="button" class="btn primary" id="retry-coverage">' + icon("retry") +
        'Retry</button><button type="button" class="btn" data-nav="entrance">' + icon("target") +
        "Entrance questions</button></div></section>"
      : "") +
    '<div class="section-head"><div><span class="step-label">Step 1</span><h2>Your grade</h2></div></div>' +
    '<div class="segmented" role="group" aria-label="Choose grade">' +
    ["9", "10", "11", "12"].map(function (g) {
      const n = coursesFor(g).reduce(function (sum, c) { return sum + readyCount(c); }, 0);
      return '<button type="button" class="' + (g === selectedGrade ? "active" : "") + '" data-grade="' + g +
        '" aria-pressed="' + (g === selectedGrade) + '">Grade ' + g + "<small>" + n + " units ready</small></button>";
    }).join("") + "</div>" +
    '<div class="section-head"><div><span class="step-label">Step 2</span><h2>Choose a subject — Grade ' +
    esc(selectedGrade) + "</h2></div></div>" +
    (courses.length
      ? '<div class="grid">' + courses.map(function (c) {
          const ready = readyCount(c);
          return '<button type="button" class="card tap-card subject-card subj-' + esc(c.slug) +
            '" data-subject="' + esc(c.slug) + '">' +
            '<span class="subject-top">' + subjectIcon(c.subject) + "<h3>" + esc(c.subject) + "</h3></span>" +
            (ready
              ? '<p class="subject-state">' + ready + " units ready · " + qCount(questionCount(c)) + "</p>"
              : '<p class="subject-state not-ready">Not ready yet in Grade ' + c.grade + "</p>") +
            '<span class="row-detail">' + (ready ? "Tap to see its units" : "Tap to see what you can do instead") +
            "</span></button>";
        }).join("") + "</div>"
      : emptyState("alert", "No subjects to show", "The unit list did not load. Retry above, or open Entrance.",
          '<button type="button" class="btn primary" data-nav="entrance">' + icon("target") + "Entrance</button>")) +
    (readyUnits.length
      ? '<details class="panel mt"><summary>' + icon("list") +
        "Shortcut: jump straight to a ready unit — Grade " + esc(selectedGrade) +
        " (" + readyUnits.length + ' units, same as Step 2 above)</summary>' +
        '<div class="unit-list mt">' + readyUnits.map(function (item) {
          return '<button type="button" class="card tap-card unit-row subj-' + esc(item.c.slug) +
            '" data-ready-unit="' + esc(item.c.slug) + ":" + item.u.n + '">' +
            '<span class="unit-num">' + item.u.n + '</span><span class="grow"><h3>' + esc(unitDisplayTitle(item.c, item.u)) + "</h3>" +
            '<span class="row-detail">' + esc(item.c.subject) + " · Unit " + item.u.n + " · " +
            qCount(item.u.questions) + '</span></span><span class="row-chevron">' + icon("chevron") +
            "</span></button>";
        }).join("") + "</div></details>"
      : emptyState("book", "No ready units in Grade " + selectedGrade + " yet",
          "Nothing is hidden or invented here. Try another grade above, or practise real entrance questions.",
          '<button type="button" class="btn primary" data-nav="entrance">' + icon("target") +
          'Entrance questions</button><button type="button" class="btn" data-nav="manage">' +
          icon("layers") + "Add your own quiz</button>"))
  );
  document.querySelectorAll("[data-grade]").forEach(function (b) {
    b.onclick = function () { saveSettings({ grade: b.dataset.grade }); renderHome(); };
  });
  document.querySelectorAll("[data-subject]").forEach(function (b) {
    b.onclick = function () {
      selectedSubject = courses.find(function (c) { return c.slug === b.dataset.subject; });
      go("units");
    };
  });
  document.querySelectorAll("[data-ready-unit]").forEach(function (b) {
    b.onclick = function () {
      const parts = b.dataset.readyUnit.split(":");
      const c = courses.find(function (x) { return x.slug === parts[0]; });
      selectedSubject = c;
      openUnit(c, c.units[Number(parts[1]) - 1]);
    };
  });
  const cb = document.getElementById("continue-btn");
  if (cb) cb.onclick = resumeSession;
  const db = document.getElementById("discard-btn");
  if (db) db.onclick = function () {
    if (!confirm("Discard the in-progress session? Your answers in it will be deleted.")) return;
    stopTimer(); session = null;
    localStorage.removeItem(SESSION_KEY); toast("Session discarded"); renderHome();
  };
  const rc = document.getElementById("retry-coverage");
  if (rc) rc.onclick = async function () { await loadCoverage(); renderHome(); };
}

/* ---------- Views: Units ---------- */
// Four index titles differ from the unit file's own title; the file
// title wins everywhere so Home/Units and Setup never disagree.
// (Presentation-only fix; data files are not edited here.)
const UNIT_TITLE_OVERRIDES = {
  "10|Biology|1": "Sub-Fields of Biology",
  "11|Chemistry|1": "Atomic Structure and Periodic Properties of the Elements",
  "12|Physics|2": "Two-Dimensional Motion",
  "12|Biology|1": "Applications of Biology"
};
function unitDisplayTitle(course, unit) {
  return UNIT_TITLE_OVERRIDES[course.grade + "|" + course.subject + "|" + unit.n] || unit.title;
}
function renderUnits() {
  const c = selectedSubject;
  if (!c) { go("home"); return; }
  const ready = c.units.filter(function (u) { return u.status === "ready"; });
  const coming = c.units.length - ready.length;
  const alternatives = coursesFor(c.grade).filter(function (x) { return x.slug !== c.slug && readyCount(x) > 0; });
  shell(crumbs([{ label: "Grade " + c.grade, nav: "home" }, { label: c.subject }]) +
    '<div class="subject-head subj-' + esc(c.slug) + '">' + subjectIcon(c.subject) +
    "<div><h1>" + esc(c.subject) + " — Grade " + c.grade + "</h1>" +
    '<p class="muted">' + (ready.length
      ? ready.length + " units ready · " + qCount(questionCount(c)) + ". Tap a unit, choose a section, start."
      : "No verified units are ready here yet.") + "</p></div></div>" +
    (ready.length
      ? '<div class="unit-list">' + ready.map(function (u) {
          return '<button type="button" class="card tap-card unit-row subj-' + esc(c.slug) +
            '" data-unit="' + u.n + '"><span class="unit-num">' + u.n +
            '</span><span class="grow"><h3>' + esc(unitDisplayTitle(c, u)) + "</h3>" +
            '<span class="row-detail">Unit ' + u.n + " · " + qCount(u.questions) +
            ' · sections and counts shown inside</span></span>' +
            '<span class="row-chevron">' + icon("chevron") + "</span></button>";
        }).join("") + "</div>" +
        (coming ? '<p class="muted small mt">' + coming + " more unit" + (coming > 1 ? "s" : "") +
          " in this subject will be added when verified — nothing unfinished is shown as ready.</p>" : "")
      : emptyState("book", c.subject + " Grade " + c.grade + " is not ready yet",
          "Verified questions for this subject have not been added yet, and we do not invent book questions. " +
          "Practise a ready subject in Grade " + c.grade + ", real entrance questions, or add your own set.",
          alternatives.map(function (x) {
            return '<button type="button" class="btn" data-alt-subject="' + esc(x.slug) + '">' +
              icon(x.slug) + esc(x.subject) + " (" + readyCount(x) + " ready)</button>";
          }).join("") +
          '<button type="button" class="btn primary" data-nav="entrance">' + icon("target") + "Entrance</button>" +
          '<button type="button" class="btn" data-nav="manage">' + icon("layers") + "Add your own quiz</button>"))
  );
  document.querySelectorAll("[data-unit]").forEach(function (b) {
    b.onclick = function () { openUnit(c, c.units[Number(b.dataset.unit) - 1]); };
  });
  document.querySelectorAll("[data-alt-subject]").forEach(function (b) {
    b.onclick = function () {
      selectedSubject = coursesFor(c.grade).find(function (x) { return x.slug === b.dataset.altSubject; });
      renderUnits(); window.scrollTo(0, 0);
    };
  });
}
async function openUnit(course, unit) {
  if (!unit) { toast("That unit is not here"); return; }
  if (unit.status !== "ready") {
    shell(crumbs([{ label: "Grade " + course.grade, nav: "home" },
      { label: course.subject, nav: "units" }, { label: "Unit " + unit.n }]) +
      emptyState("book", "Unit " + unit.n + ": " + unitDisplayTitle(course, unit),
        "This unit has its place here, but verified questions are not added yet. We do not invent book questions.",
        '<button type="button" class="btn primary" data-nav="manage">' + icon("layers") + "Add your own set</button>" +
        '<button type="button" class="btn" data-nav="entrance">' + icon("target") + "Entrance questions</button>" +
        '<button type="button" class="btn" id="back-units">' + icon("back") + "Back to units</button>"));
    document.getElementById("back-units").onclick = function () { go("units"); };
    return;
  }
  $app.innerHTML = '<div class="loading" role="status"><p>Loading Unit ' + unit.n + ": " +
    esc(unitDisplayTitle(course, unit)) + '…</p><div class="skeleton" aria-hidden="true"><i></i><i></i></div></div>';
  const quiz = await loadUnitQuiz(course, unit);
  if (quiz) openSetup(quiz);
  else { toast("Could not load this unit — check your connection and try again"); go("units"); }
}

/* ---------- Views: Entrance library (year-first + by subject) ---------- */
function renderEntrance() {
  const sets = entranceSets();
  const total = sets.reduce(function (n, s) { return n + s.questions.length; }, 0);
  const years = Array.from(new Set(sets.map(function (s) { return s.year; })))
    .sort(function (a, b) { return String(b).localeCompare(String(a)); });
  let body = "";
  if (!sets.length) {
    body = emptyState("target", "No entrance questions loaded",
      "Collected entrance questions could not be read. Go home and try again.",
      '<button type="button" class="btn primary" data-nav="home">' + icon("home") + "Home</button>");
  } else if (entranceView === "year") {
    body = years.map(function (year) {
      const mine = sets.filter(function (s) { return s.year === year; });
      const counts = SUBJECTS.map(function (sub) {
        const n = mine.filter(function (s) { return s.subject === sub; })
          .reduce(function (sum, s) { return sum + s.questions.length; }, 0);
        return n ? sub + " " + n : sub + " — not collected yet";
      }).join(" · ");
      return '<div class="section-head"><h2>' + esc(year) + '</h2><span class="muted">' + esc(counts) + "</span></div>" +
        '<div class="unit-list">' + mine.map(function (s) {
          return entranceSetRow(s, sets.indexOf(s));
        }).join("") + "</div>";
    }).join("");
  } else {
    body = SUBJECTS.map(function (sub) {
      const mine = sets.filter(function (s) { return s.subject === sub; });
      if (!mine.length) {
        return '<div class="section-head subj-' + sub.toLowerCase() + '"><h2>' + subjectIcon(sub) + " " +
          sub + '</h2></div>' + emptyState("target", "No " + sub + " entrance sets yet",
            "No collected " + sub + " past questions are loaded. Try another subject or year.",
            '<button type="button" class="btn" id="entrance-by-year-2">' + icon("list") + "Browse by year</button>");
      }
      const subTotal = mine.reduce(function (n, s) { return n + s.questions.length; }, 0);
      const missingYears = years.filter(function (y) {
        return !mine.some(function (s) { return s.year === y; });
      }).reverse(); // oldest first
      return '<div class="section-head subj-' + sub.toLowerCase() + '"><h2>' + subjectIcon(sub) + " " + sub +
        '</h2><span class="muted">' + qCount(subTotal) + '</span></div>' +
        (missingYears.length
          ? '<p class="muted small">' + sub + " " + missingYears.join(", ") +
            ": none collected yet.</p>" : "") +
        '<div class="unit-list">' +
        mine.map(function (s) { return entranceSetRow(s, sets.indexOf(s)); }).join("") + "</div>";
    }).join("");
  }
  const coverageNote = (function () {
    if (!sets.length) return "";
    const missing = [], thin = [];
    SUBJECTS.forEach(function (sub) {
      const none = years.filter(function (y) {
        return !sets.some(function (x) { return x.subject === sub && x.year === y; });
      }).reverse(); // oldest first
      if (none.length) missing.push(sub + " " + none.join(", ") + ": none collected yet");
    });
    years.forEach(function (y) {
      SUBJECTS.forEach(function (sub) {
        const n = sets.filter(function (x) { return x.subject === sub && x.year === y; })
          .reduce(function (sum, x) { return sum + x.questions.length; }, 0);
        if (n > 0 && n < 10) thin.push(sub + " " + y + " (" + n + ")");
      });
    });
    return '<div class="provenance-block"><p><strong>Coverage is incomplete — read the labels.</strong> ' +
      "Most small sets are selected/preview questions from a paper, not the full paper; each row says so. " +
      "Only large sets (45+ questions) are close to paper length, and no set here is claimed to be a complete official paper.</p>" +
      (missing.length ? "<p>Missing: " + esc(missing.join(" · ")) + ".</p>" : "") +
      (thin.length ? "<p>Very small so far: " + esc(thin.join(" · ")) + ".</p>" : "") +
      "<p>Year labels are as stated by each source. Careful with Maths 2012/2013: " +
      "collection found the same items labelled 2012 by one source and 2013 by another, " +
      "so those two year labels may overlap.</p></div>";
  })();
  shell(crumbs([{ label: "Entrance" }]) +
    "<h1>Entrance exam questions</h1>" +
    '<p class="muted">' + fmtNum(total) + " real collected past questions so far · 4 subjects · " +
    esc(years[years.length - 1] || "") + " to " + esc(years[0] || "") +
    ", but not every subject in every year (see coverage note). " +
    "Every set shows its year, size, selected/full status and full source. " +
    "Sets from an unofficial reconstruction say so plainly in the source. Nothing here is written by us — " +
    "entrance-style practice lives inside each unit and is labelled as written.</p>" +
    coverageNote +
    '<div class="segmented two" role="group" aria-label="Browse entrance questions">' +
    '<button type="button" class="' + (entranceView === "year" ? "active" : "") +
    '" data-entrance-view="year" aria-pressed="' + (entranceView === "year") + '">By year</button>' +
    '<button type="button" class="' + (entranceView === "subject" ? "active" : "") +
    '" data-entrance-view="subject" aria-pressed="' + (entranceView === "subject") + '">By subject</button></div>' +
    body);
  document.querySelectorAll("[data-entrance-view]").forEach(function (b) {
    b.onclick = function () { entranceView = b.dataset.entranceView; renderEntrance(); };
  });
  const byYear = document.getElementById("entrance-by-year-2");
  if (byYear) byYear.onclick = function () { entranceView = "year"; renderEntrance(); };
  document.querySelectorAll("[data-entrance-set]").forEach(function (b) {
    b.onclick = function () { openEntranceSet(sets[Number(b.dataset.entranceSet)]); };
  });
}

/* ---------- Views: Setup ---------- */
function quizSections(quiz) {
  const counts = {};
  quiz.questions.forEach(function (x) { if (x.section) counts[x.section] = (counts[x.section] || 0) + 1; });
  return SECTIONS.filter(function (s) { return counts[s]; })
    .map(function (s) { return { name: s, count: counts[s] }; });
}
function isEntranceSet(quiz) {
  // Provenance gate: only built-in collected data may present as a
  // real entrance set. A custom/imported/AI set never can.
  return !!quiz && quiz.source === "default" &&
    quiz.grade === "Entrance" && quiz.category === "Entrance";
}
// The wrong-only retry subset. Its size/status are recomputed from
// the missed questions themselves — retrying 3 wrong questions from
// a 45-question entrance set is a 3-question retry, never still a
// "Large set" — while the original set's size/status are kept as
// context. A unit retry likewise describes only the missed subset,
// so setup must not claim the unit has no Book review section just
// because no missed question came from Review.
function retryQuiz(quiz, missed, takenCount) {
  const entrance = isEntranceSet(quiz);
  const originalCount = takenCount || quiz.questions.length;
  const title = /\(wrong only\)\s*$/.test(quiz.title || "")
    ? quiz.title : quiz.title + " (wrong only)";
  return Object.assign({}, quiz, {
    id: String(quiz.id) + "-missed",
    title: title,
    questions: missed,
    retrySubset: true,
    retryFromCount: originalCount,
    retryFromStatus: entrance
      ? entranceSetStatus(quiz.setCount || originalCount).label : "",
    setCount: entrance ? missed.length : 0,
    setStatus: entrance ? entranceSetStatus(missed.length).label : ""
  });
}
// Status for display: a retry subset is sized by its own questions,
// never by the original set's count.
function entranceStatusFor(quiz) {
  return entranceSetStatus(quiz.retrySubset
    ? quiz.questions.length : (quiz.setCount || quiz.questions.length));
}
function suggestedMinutes(count) {
  if (count <= 10) return 10;
  if (count <= 20) return 20;
  if (count <= 30) return 30;
  if (count <= 45) return 45;
  return 60;
}
function openSetup(quiz, opts) {
  opts = opts || {};
  const sections = quizSections(quiz);
  let section = "All", mode = "practice", minutes = 0, penalty = 0;
  if (isEntranceSet(quiz) && quiz.questions.length >= 30) {
    // A large collected set starts as an exam, not casual practice.
    // A small selected set defaults to Practice: a 1-6 question
    // fragment is not a timed penalised paper.
    mode = "entrance"; penalty = 0.25; minutes = suggestedMinutes(quiz.questions.length);
  } else if (sections.length === 1) {
    section = sections[0].name;
  } else if (sections.length > 1) {
    // Sensible first path, not "everything mixed": MCQ Practice if the
    // unit has it, otherwise its first section.
    section = sections.some(function (s) { return s.name === "MCQ Practice"; })
      ? "MCQ Practice" : sections[0].name;
  }
  // Retry-wrong / Retake pass the exact set that was taken: section,
  // mode and penalty are preserved, never silently narrowed. Retake
  // also passes the minutes actually chosen (0 = No timer), which
  // must not be reset to the suggested value.
  if (opts.section) section = opts.section;
  if (opts.mode) mode = opts.mode;
  if (opts.penalty != null) penalty = opts.penalty;
  if (opts.minutes != null) minutes = opts.minutes;
  if ((mode === "exam" || mode === "entrance") && !minutes && opts.minutes == null)
    minutes = suggestedMinutes(quiz.questions.length);
  setup = { quiz: quiz, mode: mode, minutes: minutes, penalty: penalty, section: section,
    minutesExplicit: opts.minutes != null };
  go("setup");
}
function setupQuestions() {
  const q = setup.quiz;
  let questions = q.questions.slice();
  if (setup.section && setup.section !== "All")
    questions = questions.filter(function (x) { return (x.section || "") === setup.section; });
  const beforeMode = questions.length;
  if (setup.mode === "entrance")
    questions = questions.filter(function (x) { return x.type === "mcq"; });
  return { questions: questions, excludedShort: beforeMode - questions.length };
}
function sectionDetail(quiz, name) {
  const mine = quiz.questions.filter(function (x) { return x.section === name; });
  if (name === "Entrance") {
    const years = Array.from(new Set(mine.map(function (x) { return x.year; }).filter(Boolean))).sort();
    const sources = Array.from(new Set(mine.map(function (x) { return x.source; }).filter(Boolean)));
    const yearText = !years.length ? "" : years.length === 1 ? years[0]
      : years[0] + " to " + years[years.length - 1] + " (" + years.length + " years)";
    return mine.length + " real " + questionWord(mine.length) +
      (quiz.retrySubset ? " you missed from this unit" : " selected for this unit") +
      (yearText ? " · " + yearText : "") +
      (sources.length ? " · " + sources.length + " source" + (sources.length > 1 ? "s" : "") +
        " (full source on each question)" : "") +
      (mine.some(isUnofficial) ? " · includes unofficial reconstruction" : "");
  }
  if (name === "MCQ Practice") {
    const short = mine.filter(function (x) { return x.type === "short"; }).length;
    return qCount(mine.length) + " written from the unit content" +
      (short ? " (" + (mine.length - short) + " MCQ + " + short + " short answer)" : "") +
      (!quiz.retrySubset && mine.length !== 15
        ? " — this unit's set is " + mine.length + ", not the usual 15" : "") + ".";
  }
  return SECTION_INFO[name] || "";
}
function renderSetup() {
  if (!setup) { go("home"); return; }
  const q = setup.quiz;
  const sections = quizSections(q);
  if (setup.section !== "All" && !sections.some(function (s) { return s.name === setup.section; }))
    setup.section = sections.length ? sections[0].name : "All";
  const entrance = isEntranceSet(q);
  const sectionIcons = { "Review": "book", "MCQ Practice": "pencil", "Entrance": "target", "Entrance-style": "written" };
  const sectionRows = sections.length > 1
    ? '<div class="section-head"><div><span class="step-label">Step 1</span><h2>Choose questions</h2></div></div>' +
      '<div class="choice-list">' +
      sections.map(function (s) {
        return '<button type="button" class="choice-row' + (setup.section === s.name ? " selected" : "") +
          '" data-section="' + esc(s.name) + '" aria-pressed="' + (setup.section === s.name) + '">' +
          '<span class="choice-icon">' + icon(sectionIcons[s.name]) + '</span>' +
          '<span class="grow"><strong>' + esc(SECTION_LABELS[s.name]) + "</strong>" +
          '<span class="muted small">' + esc(sectionDetail(q, s.name)) + "</span></span>" +
          '<span class="choice-count">' + s.count + "</span></button>";
      }).join("") +
      '<button type="button" class="choice-row' + (setup.section === "All" ? " selected" : "") +
      '" data-section="All" aria-pressed="' + (setup.section === "All") + '">' +
      '<span class="choice-icon">' + icon("layers") + '</span>' +
      '<span class="grow"><strong>All questions together</strong>' +
      '<span class="muted small">Every section above in one sitting — a long set. Choose it only when you want that.</span></span>' +
      '<span class="choice-count">' + q.questions.length + "</span></button></div>"
    : "";
  const status = entrance ? entranceStatusFor(q) : null;
  const retryNote = q.retrySubset
    ? "<p><strong>Wrong-only retry:</strong> only the " + qCount(q.questions.length) +
      " you missed" + (q.retryFromCount ? " from the " + qCount(q.retryFromCount) +
        " you took" : "") +
      (entrance && q.retryFromStatus
        ? " (original set: " + esc(q.retryFromStatus) + "). This retry set itself is " +
          "labelled by its own size above, not by the original set's size."
        : q.source === "custom" ? "."
        : ". The sections listed are the sections in this retry set, not the whole unit.") +
      "</p>"
    : "";
  const mathsYearNote = entrance && q.subject === "Maths" && /2012|2013/.test(q.year || "")
    ? "<p>Year label as stated by the source. Collection found the same Maths items " +
      "labelled 2012 by one source and 2013 by another, so treat this year label with care.</p>" : "";
  const sourceNote = cleanSourceNote(q.sourceNote, sections.map(function (x) { return x.name; }));
  const provenanceBlock = entrance
    ? '<div class="provenance-block"><p><strong>Real collected past questions</strong> · ' +
      esc(status.label) + "</p>" +
      // Full source printed once, here; the subtitle carries only
      // subject · year · count.
      "<p>Source: " + esc(q.sourceNote || q.unit) + "</p>" + retryNote +
      (q.retrySubset ? ""
        : status.key === "selected"
          ? "<p>This is not the full paper, so it starts in Practice with answers. " +
            "You can still choose Entrance rules below if you want timed practice.</p>"
          : status.key === "partial"
            ? "<p>Enough questions for timed Entrance rules, but still not claimed as the full paper.</p>"
            : "") +
      mathsYearNote + "</div>"
    : q.source === "custom"
      ? '<div class="provenance-block"><p><strong>Your quiz</strong> · ' + esc(kindLabel(q)) + "</p>" +
        (isAiGenerated(q)
          ? "<p>AI-generated questions. Not collected entrance questions " +
            "and not textbook review questions.</p>"
          : "<p>Written by you or imported. Not collected entrance questions " +
            "and not textbook review questions.</p>") + retryNote + "</div>"
      : '<div class="provenance-block"><p><strong>Sections in this ' +
        (q.retrySubset ? "retry set" : "unit") + ':</strong> ' +
        (sections.length
          ? sections.map(function (x) {
              return esc(SECTION_LABELS[x.name]) + " (" + x.count + ")";
            }).join(" · ")
          : qCount(q.questions.length)) + "</p>" + retryNote +
        // Only the actual unit setup may say the unit has no Book
        // review section (e.g. Cells); a wrong-only subset without a
        // missed Review question says nothing about the unit.
        (!q.retrySubset && sections.length > 1 &&
            !sections.some(function (x) { return x.name === "Review"; })
          ? "<p><strong>No Book review section in this unit yet.</strong> " +
            "The sections below are what really exists — nothing is hidden or renamed to look complete.</p>"
          : "") +
        (sections.length === 1
          ? "<p>" + esc(sectionDetail(q, sections[0].name)) + "</p>" : "") +
        (sourceNote
          ? '<p class="muted small"><strong>Where these came from:</strong> ' + esc(sourceNote) + "</p>"
          : "") + "</div>";
  shell(crumbs([
      { label: entrance ? "Entrance" : "Grade " + q.grade, nav: entrance ? "entrance" : "home" },
      { label: q.subject }, { label: q.title }]) +
    '<div class="subject-head subj-' + esc(String(q.subject).toLowerCase()) + '">' + subjectIcon(q.subject) +
    "<div><h1>" + esc(q.title) + '</h1><p class="muted">' +
    esc(joinParts([q.subject, entrance ? q.year : q.unit, qCount(q.questions.length)])) +
    "</p></div></div>" +
    provenanceBlock + sectionRows +
    '<div class="section-head"><div><span class="step-label">' + (sections.length > 1 ? "Step 2" : "Step 1") +
    "</span><h2>Choose how to practise</h2></div></div>" +
    '<div class="choice-list">' + Object.keys(MODES).map(function (m) {
      return '<button type="button" class="choice-row' + (setup.mode === m ? " selected" : "") +
        '" data-mode="' + m + '" aria-pressed="' + (setup.mode === m) + '">' +
        '<span class="choice-icon">' + icon(m === "entrance" ? "target" : m === "exam" ? "clock" : m === "review" ? "layers" : "pencil") + "</span>" +
        '<span class="grow"><strong>' + MODES[m].label + '</strong><span class="muted small">' +
        MODES[m].desc + "</span></span></button>";
    }).join("") + "</div>" +
    '<div id="setup-options"></div>' +
    '<p class="muted small" id="setup-note"></p>' +
    '<button type="button" class="btn primary big" id="start-btn"></button>');
  // Options + Start update in place: no full re-render, no fade replay.
  function refresh() {
    document.querySelectorAll("[data-section]").forEach(function (b) {
      const on = b.dataset.section === setup.section;
      b.classList.toggle("selected", on); b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll("[data-mode]").forEach(function (b) {
      const on = b.dataset.mode === setup.mode;
      b.classList.toggle("selected", on); b.setAttribute("aria-pressed", on);
    });
    const timed = setup.mode === "exam" || setup.mode === "entrance";
    const picked = setupQuestions();
    if (timed && !setup.minutes && !setup.minutesExplicit)
      setup.minutes = suggestedMinutes(picked.questions.length);
    const minuteOptions = [0, 10, 15, 20, 30, 45, 60];
    if (!minuteOptions.includes(setup.minutes)) minuteOptions.push(setup.minutes);
    document.getElementById("setup-options").innerHTML = timed
      ? '<div class="form-grid"><div class="field"><label for="minutes">Time</label><select id="minutes">' +
        minuteOptions.sort(function (a, b) { return a - b; }).map(function (m) {
          return '<option value="' + m + '"' + (setup.minutes === m ? " selected" : "") + ">" +
            (m ? m + " minutes" + (m === suggestedMinutes(picked.questions.length) ? " (suggested)" : "") : "No timer") +
            "</option>";
        }).join("") + "</select></div>" +
        (setup.mode === "entrance"
          ? '<div class="field"><label for="penalty">Wrong-answer penalty</label><select id="penalty">' +
            '<option value="0"' + (setup.penalty === 0 ? " selected" : "") + ">None</option>" +
            '<option value="0.25"' + (setup.penalty === 0.25 ? " selected" : "") + ">-0.25 each wrong answer</option>" +
            "</select></div>"
          : "") + "</div>"
      : "";
    const minutesEl = document.getElementById("minutes");
    if (minutesEl) minutesEl.onchange = function (e) {
      setup.minutes = Number(e.target.value); setup.minutesExplicit = true; };
    const penaltyEl = document.getElementById("penalty");
    if (penaltyEl) penaltyEl.onchange = function (e) { setup.penalty = Number(e.target.value); };
    document.getElementById("setup-note").textContent =
      (picked.excludedShort
        ? picked.excludedShort + " short-answer question(s) are left out in Entrance rules mode. "
        : "") +
      (timed ? "Answers stay hidden until you submit. The AI Tutor gives hints only."
             : "You will see each answer and explanation as you go.");
    const start = document.getElementById("start-btn");
    start.innerHTML = icon("play") + "Start — " + qCount(picked.questions.length) + " · " + MODES[setup.mode].label;
    start.disabled = !picked.questions.length;
  }
  document.querySelectorAll("[data-section]").forEach(function (b) {
    b.onclick = function () { setup.section = b.dataset.section; refresh(); };
  });
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.onclick = function () { setup.mode = b.dataset.mode; refresh(); };
  });
  document.getElementById("start-btn").onclick = function () {
    const picked = setupQuestions();
    if (!picked.questions.length) { toast("No questions in this section for this mode"); return; }
    const timed = setup.mode === "exam" || setup.mode === "entrance";
    if (timed) { aiChat = []; aiContextKey = ""; } // no old explanations in a timed session
    session = {
      quiz: q, questions: picked.questions, section: setup.section,
      mode: setup.mode, minutes: timed ? setup.minutes : 0,
      penalty: setup.mode === "entrance" ? setup.penalty : 0,
      index: 0, answers: {}, flags: {}, checked: {}, known: {},
      navOpen: false, navFilter: "all", confirmSubmit: false,
      startedAt: Date.now(),
      endsAt: timed && setup.minutes ? Date.now() + setup.minutes * 60000 : 0
    };
    saveSession(); go("session"); startTimer();
  };
  refresh();
}

/* ---------- Session save / resume / timer ---------- */
// The snapshot stores the exact question list that was started (section
// filter included), so Continue rebuilds the same session for every
// unit, entrance paper and retry-wrong set. It is session recovery
// only: deleted on submit, never a history or a stored score.
function saveSession() {
  if (!session) return;
  saveJSON(SESSION_KEY, {
    v: 2,
    title: session.quiz.subject + " — " + session.quiz.title,
    quiz: session.quiz, questions: session.questions, section: session.section,
    index: session.index, mode: session.mode, minutes: session.minutes,
    penalty: session.penalty, answers: session.answers, flags: session.flags,
    checked: session.checked, known: session.known,
    endsAt: session.endsAt, startedAt: session.startedAt
  });
}
function resumeSession() {
  const s = loadJSON(SESSION_KEY, null);
  if (!s) return;
  if (Array.isArray(s.questions) && s.questions.length && s.quiz) {
    session = {
      quiz: normalizeQuiz(s.quiz, s.quiz.source), questions: s.questions.map(normalizeQuestion),
      section: s.section || "All", mode: s.mode || "practice",
      minutes: s.minutes || 0, penalty: s.penalty || 0,
      index: Math.min(Math.max(0, s.index || 0), s.questions.length - 1),
      answers: s.answers || {}, flags: s.flags || {}, checked: s.checked || {},
      known: s.known || {}, navOpen: false, navFilter: "all", confirmSubmit: false,
      startedAt: s.startedAt || Date.now(), endsAt: s.endsAt || 0
    };
    if (session.mode === "exam" || session.mode === "entrance") { aiChat = []; aiContextKey = ""; }
    go("session"); startTimer(); return;
  }
  // Older saved shape (quizId only): best effort, then clear it.
  const q = findQuiz(s.quizId);
  if (!q) {
    localStorage.removeItem(SESSION_KEY);
    toast("That saved session is no longer here"); renderHome(); return;
  }
  let questions = q.questions.slice();
  if (s.mode === "entrance") questions = questions.filter(function (x) { return x.type === "mcq"; });
  session = {
    quiz: q, questions: questions, section: "All", mode: s.mode || "practice",
    minutes: s.minutes || 0, penalty: s.penalty || 0,
    index: Math.min(s.index || 0, questions.length - 1),
    answers: s.answers || {}, flags: s.flags || {}, checked: s.checked || {},
    known: s.known || {}, navOpen: false, navFilter: "all", confirmSubmit: false,
    startedAt: s.startedAt || Date.now(), endsAt: s.endsAt || 0
  };
  saveSession(); go("session"); startTimer();
}
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
function startTimer() {
  stopTimer();
  if (!session || !session.endsAt) return;
  timerId = setInterval(function () {
    if (!session || !session.endsAt) { stopTimer(); return; }
    const left = Math.max(0, Math.round((session.endsAt - Date.now()) / 1000));
    const el = document.getElementById("timer-value");
    if (el) el.textContent = fmtTime(left);
    const wrap = document.getElementById("timer");
    if (wrap) wrap.classList.toggle("low", left < 60);
    // Expiry submits even if the student is on AI Tutor or Home.
    if (left <= 0) { stopTimer(); toast("Time finished — submitting"); submitSession(true); }
  }, 500);
}
function aiLocked() {
  return !!session && (session.mode === "exam" || session.mode === "entrance");
}

/* ---------- Views: Session (quiet exam hall) ---------- */
function renderSession(keepScroll) {
  if (!session) { go("home"); return; }
  const q = session.questions[session.index];
  const entry = session.answers[session.index] || {};
  const total = session.questions.length;
  const answered = session.questions.filter(function (x, i) { return isAnswered(x, session.answers[i]); }).length;
  const flagged = session.questions.filter(function (x, i) { return session.flags[i]; }).length;
  const checked = !!session.checked[session.index];
  const showAnswer = (session.mode === "practice" || session.mode === "review") && checked;
  const locked = aiLocked();
  let body = "";
  if (q.type === "mcq") {
    body = '<div class="options" role="radiogroup" aria-label="Answers">' + q.options.map(function (o, i) {
      const L = LETTERS[i];
      let cls = "option", verdict = "";
      if (entry.answer === L) cls += " selected";
      if (showAnswer && L === q.correct) {
        cls += " correct";
        verdict = '<span class="verdict">' + icon("check") + "Correct</span>";
      } else if (showAnswer && entry.answer === L) {
        cls += " wrong";
        verdict = '<span class="verdict">' + icon("cross") + "Your answer</span>";
      }
      return '<button type="button" class="' + cls + '" data-answer="' + L + '" role="radio" aria-checked="' +
        (entry.answer === L) + '"' + (showAnswer ? " disabled" : "") +
        '><span class="letter">' + L + '</span><span class="opt-text">' + esc(o) +
        "</span>" + verdict + "</button>";
    }).join("") + "</div>";
  } else {
    body = '<div class="field"><label for="short-answer">Your answer</label>' +
      '<textarea id="short-answer" placeholder="Write your answer here…"' +
      (showAnswer ? " disabled" : "") + ">" + esc(entry.answer || "") +
      "</textarea></div>";
  }
  if (showAnswer) {
    const right = q.type === "mcq" && entry.answer === q.correct;
    body += '<div class="explain ' + (q.type === "mcq" ? (right ? "good" : "bad") : "") + '"><strong>' +
      (q.type === "mcq"
        ? (right ? "Correct" : "Correct answer: " + q.correct + ". " + esc(q.options[LETTERS.indexOf(q.correct)]))
        : "Model answer") + "</strong><p>" +
      esc(q.type === "mcq" ? q.explanation : q.modelAnswer) + "</p>" +
      (q.type === "short" ? keywordHtml(q, entry.answer) + selfMarkHtml(entry) : "") + "</div>";
  }
  const navIndexes = session.questions.map(function (x, i) { return i; }).filter(function (i) {
    if (session.navFilter === "unanswered") return !isAnswered(session.questions[i], session.answers[i]);
    if (session.navFilter === "flagged") return !!session.flags[i];
    return true;
  });
  const navigatorHtml = session.navOpen
    ? '<section class="navigator-sheet" aria-label="Question navigator">' +
      '<div class="toolbar" role="group" aria-label="Navigator filter">' +
      [["all", "All (" + total + ")"], ["unanswered", "Unanswered (" + (total - answered) + ")"],
       ["flagged", "Flagged (" + flagged + ")"]].map(function (f) {
        return '<button type="button" class="chip' + (session.navFilter === f[0] ? " active" : "") +
          '" data-nav-filter="' + f[0] + '">' + f[1] + "</button>";
      }).join("") + "</div>" +
      (navIndexes.length
        ? '<nav class="navigator" aria-label="Questions">' + navIndexes.map(function (i) {
            return '<button type="button" class="nav-q' +
              (isAnswered(session.questions[i], session.answers[i]) ? " answered" : "") +
              (i === session.index ? " current" : "") + '" data-jump="' + i +
              '" aria-label="Question ' + (i + 1) +
              (isAnswered(session.questions[i], session.answers[i]) ? ", answered" : ", unanswered") +
              (session.flags[i] ? ", flagged" : "") + '">' + (i + 1) +
              (session.flags[i] ? '<span class="flag-dot">' + icon("flag") + "</span>" : "") + "</button>";
          }).join("") + "</nav>"
        : '<p class="muted">No questions in this filter.</p>') +
      '<button type="button" class="btn primary big" id="submit-btn">' + icon("check") + "Submit answers</button>" +
      "</section>"
    : "";
  const primary = session.mode === "practice" && !checked
    ? '<button type="button" class="btn primary" id="check-btn">' + icon("check") + "Check answer</button>"
    : session.mode === "review" && !checked
      ? '<button type="button" class="btn primary" id="check-btn">' + icon("book") + "Show answer</button>"
      : session.index < total - 1
        ? '<button type="button" class="btn primary" id="next-btn">Next' + icon("chevron") + "</button>"
        : '<button type="button" class="btn primary" id="finish-btn">' + icon("check") + "Finish and submit</button>";
  shell(
    '<div class="session-head"><div class="exam-head">' +
    '<span class="q-count">Q ' + (session.index + 1) + " of " + total + "</span>" +
    '<span class="muted small">' + answered + " answered" + (flagged ? " · " + flagged + " flagged" : "") + "</span>" +
    (session.endsAt
      ? '<span class="timer" id="timer">' + icon("clock") + '<span id="timer-value">' +
        fmtTime(Math.max(0, Math.round((session.endsAt - Date.now()) / 1000))) + "</span></span>"
      : "") +
    '<button type="button" class="btn quiet" id="exit-btn">' + icon("exit") + "Exit</button></div>" +
    '<div class="progress" role="progressbar" aria-label="Questions answered" aria-valuenow="' + answered +
    '" aria-valuemin="0" aria-valuemax="' + total + '"><i style="transform:scaleX(' +
    (total ? answered / total : 0) + ')"></i></div></div>' +
    '<p class="muted small">' + esc(session.quiz.subject) + " · " + esc(session.quiz.title) + " · " +
    esc(MODES[session.mode].label) + "</p>" +
    '<section class="card question">' + provenanceChip(q, session.quiz) +
    "<h2>" + esc(q.text) + "</h2>" + body +
    (session.mode === "review" && checked
      ? '<div class="toolbar"><button type="button" class="btn good" data-known="yes">' + icon("check") +
        'I know this</button><button type="button" class="btn danger" data-known="no">' + icon("cross") +
        "Still learning</button></div>"
      : "") +
    '<div class="toolbar"><button type="button" class="btn" id="ai-help">' + icon("spark") +
    (locked ? "AI hint only" : "AI help") + "</button>" +
    '<button type="button" class="btn" id="navigator-btn" aria-expanded="' + session.navOpen + '">' +
    icon("list") + "Questions (" + answered + "/" + total + " answered)</button></div></section>" +
    navigatorHtml +
    '<p class="keyboard-hint">Keyboard: A–D or 1–4 to answer, arrow keys to move, F to flag.</p>' +
    '<div class="action-bar"><div class="action-bar-inner">' +
    '<button type="button" class="btn flag-btn" id="flag-btn" aria-pressed="' + !!session.flags[session.index] + '">' +
    icon("flag") + (session.flags[session.index] ? "Flagged" : "Flag") + "</button>" +
    '<button type="button" class="btn" id="prev-btn"' + (session.index === 0 ? " disabled" : "") + ">" +
    icon("back") + "Previous</button>" + primary + "</div></div>" +
    (session.confirmSubmit ? submitConfirmHtml(answered, total - answered, flagged) : ""),
    keepScroll
  );
  document.querySelectorAll("[data-answer]").forEach(function (b) {
    b.onclick = function () {
      session.answers[session.index] = {
        answer: b.dataset.answer,
        selfMark: (session.answers[session.index] || {}).selfMark
      };
      saveSession(); renderSession(true);
      const again = document.querySelector('[data-answer="' + b.dataset.answer + '"]');
      if (again && !again.disabled) again.focus();
    };
  });
  const ta = document.getElementById("short-answer");
  if (ta) ta.oninput = function () {
    session.answers[session.index] = {
      answer: ta.value, selfMark: (session.answers[session.index] || {}).selfMark
    };
    saveSession();
  };
  const check = document.getElementById("check-btn");
  if (check) check.onclick = function () {
    session.checked[session.index] = true; saveSession(); renderSession(true);
  };
  document.querySelectorAll("[data-known]").forEach(function (b) {
    b.onclick = function () { session.known[session.index] = b.dataset.known; saveSession(); move(1); };
  });
  document.getElementById("flag-btn").onclick = function () {
    session.flags[session.index] = !session.flags[session.index];
    saveSession(); renderSession(true);
    const fb = document.getElementById("flag-btn");
    if (fb) fb.focus();
  };
  document.getElementById("ai-help").onclick = function () { aiReturn = "session"; go("ai"); };
  document.getElementById("navigator-btn").onclick = function () {
    session.navOpen = !session.navOpen; renderSession(true);
  };
  document.querySelectorAll("[data-nav-filter]").forEach(function (b) {
    b.onclick = function () { session.navFilter = b.dataset.navFilter; renderSession(true); };
  });
  document.querySelectorAll("[data-jump]").forEach(function (b) {
    b.onclick = function () {
      session.index = Number(b.dataset.jump); session.navOpen = false;
      saveSession(); renderSession(); window.scrollTo(0, 0);
    };
  });
  const prev = document.getElementById("prev-btn");
  if (prev) prev.onclick = function () { move(-1); };
  const next = document.getElementById("next-btn");
  if (next) next.onclick = function () { move(1); };
  const finish = document.getElementById("finish-btn");
  if (finish) finish.onclick = function () { session.confirmSubmit = true; renderSession(true); };
  const sub = document.getElementById("submit-btn");
  if (sub) sub.onclick = function () { session.confirmSubmit = true; renderSession(true); };
  const cancel = document.getElementById("submit-cancel");
  if (cancel) cancel.onclick = function () { session.confirmSubmit = false; renderSession(true); };
  const confirmBtn = document.getElementById("submit-confirm");
  if (confirmBtn) { confirmBtn.onclick = function () { submitSession(false); }; confirmBtn.focus(); }
  document.getElementById("exit-btn").onclick = function () {
    saveSession();
    toast(session.endsAt
      ? "Saved — continue from Home. The timer keeps running."
      : "Saved — continue from Home whenever you are ready.");
    go("home");
  };
  bindSelfMark();
  startTimer();
}
function submitConfirmHtml(answered, unanswered, flagged) {
  return '<div class="modal-scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="submit-title">' +
    '<h2 id="submit-title">Submit answers?</h2>' +
    '<div class="counts">' +
    "<div><span>Answered</span><strong>" + answered + "</strong></div>" +
    "<div><span>Unanswered</span><strong>" + unanswered + "</strong></div>" +
    "<div><span>Flagged for review</span><strong>" + flagged + "</strong></div></div>" +
    (unanswered ? '<p class="muted">Unanswered questions score 0. You can go back and answer them first.</p>' : "") +
    '<div class="toolbar"><button type="button" class="btn" id="submit-cancel">' + icon("back") + "Keep answering</button>" +
    '<button type="button" class="btn primary" id="submit-confirm">' + icon("check") + "Submit</button></div>" +
    "</div></div>";
}
function move(d) {
  if (!session) return;
  const n = session.index + d;
  if (n < 0) return;
  if (n >= session.questions.length) { session.confirmSubmit = true; renderSession(true); return; }
  session.index = n; saveSession(); renderSession(); window.scrollTo(0, 0);
}
function keywordHtml(q, answer) {
  const checks = keywordCheck(q.modelAnswer || "", answer || "");
  if (!checks.length) return "";
  return "<p><strong>Key ideas:</strong> " + checks.map(function (c) {
    return '<span class="kw ' + (c.found ? "found" : "missing") + '">' +
      (c.found ? "Found: " : "Missing: ") + esc(c.keyword) + "</span>";
  }).join("") + '</p><p class="muted small">Marking assistance only — not a final mark.</p>';
}
function selfMarkHtml(entry) {
  return '<div class="toolbar" aria-label="Self mark"><span><strong>Self-mark:</strong></span>' +
    [["got", "Got it"], ["partly", "Partly"], ["missed", "Missed"]].map(function (x) {
      return '<button type="button" class="chip' + (entry.selfMark === x[0] ? " active" : "") +
        '" data-selfmark="' + x[0] + '">' + x[1] + "</button>";
    }).join("") + "</div>";
}
function bindSelfMark() {
  document.querySelectorAll("[data-selfmark]").forEach(function (b) {
    b.onclick = function () {
      const card = b.closest("[data-result-index]");
      const i = card ? Number(card.dataset.resultIndex) : session.index;
      const target = result && view === "result" ? result.answers : session.answers;
      target[i] = Object.assign({}, target[i], { selfMark: b.dataset.selfmark });
      if (view === "result") renderResult(true);
      else { saveSession(); renderSession(true); }
    };
  });
}
function submitSession(auto) {
  if (!session) return;
  stopTimer();
  const score = scoreAttempt(session.questions, session.answers, session.penalty);
  result = {
    quiz: session.quiz, questions: session.questions, section: session.section,
    answers: JSON.parse(JSON.stringify(session.answers)),
    flags: Object.assign({}, session.flags),
    mode: session.mode, penalty: session.penalty, minutes: session.minutes || 0,
    seconds: Math.round((Date.now() - session.startedAt) / 1000),
    auto: !!auto, known: session.known
  };
  Object.assign(result, score);
  resultFilter = "all";
  localStorage.removeItem(SESSION_KEY);
  session = null;
  go("result");
}

/* ---------- Views: Result ---------- */
function weakSectionsFromResult() {
  // Weak topics first (real topic when known), else section name.
  const by = {};
  result.questions.forEach(function (q, i) {
    if (!isMissed(q, result.answers[i])) return;
    const name = q.topic && q.topic !== "General" ? q.topic
      : q.section ? (SECTION_LABELS[q.section] || q.section) : "This set";
    by[name] = (by[name] || 0) + 1;
  });
  return Object.keys(by).map(function (name) { return { text: name, count: by[name] }; })
    .sort(function (a, b) { return b.count - a.count; });
}
function sectionBreakdownHtml() {
  const by = {};
  result.questions.forEach(function (q, i) {
    const s = q.section || "Questions";
    by[s] = by[s] || { total: 0, points: 0, mcq: 0, mcqRight: 0, short: 0 };
    const e = result.answers[i] || {};
    by[s].total++;
    if (q.type === "mcq") {
      by[s].mcq++;
      if (e.answer === q.correct) { by[s].mcqRight++; by[s].points += 1; }
      else if (e.answer && result.penalty) by[s].points -= result.penalty;
    } else {
      by[s].short++;
      if (e.selfMark === "got") by[s].points += 1;
      if (e.selfMark === "partly") by[s].points += 0.5;
    }
  });
  const rows = Object.keys(by).map(function (s) {
    const b = by[s];
    return { name: s, label: SECTION_LABELS[s] || s, b: b,
      pct: b.total ? Math.max(0, Math.round((b.points / b.total) * 100)) : 0 };
  }).sort(function (a, b) { return a.pct - b.pct; }); // weakest first
  if (rows.length <= 1) return ""; // one section: headline already says it
  return '<section class="card mt"><h2>Score by section — weakest first</h2>' +
    rows.map(function (r) {
      const detail = [];
      if (r.b.mcq) detail.push(r.b.mcqRight + "/" + r.b.mcq + " MCQ correct");
      if (r.b.short) detail.push(r.b.short + " short answer(s), self-marked");
      return '<div class="breakdown-row"><span class="breakdown-name">' + esc(r.label) + "</span>" +
        '<span class="breakdown-bar"><i style="transform:scaleX(' + (r.pct / 100) + ')"></i></span>' +
        '<span class="breakdown-num">' + r.pct + "% · " + esc(detail.join(" · ")) + "</span></div>";
    }).join("") +
    '<p class="muted small">The headline score counts MCQ correct answers plus self-marked short answers' +
    (result.penalty ? ", minus " + result.penalty + " for each wrong MCQ" : "") + ".</p></section>";
}
function resultOneLiner(score, missedCount) {
  if (!missedCount) return "Nothing missed. Read the explanations once to keep the reasons, not just the letters.";
  if (score.percent >= 85) return "Strong. Fix the " + missedCount + " missed question(s) below and this set is yours.";
  if (score.percent >= 60) return "Good start. The missed questions below are the fastest way to raise this score.";
  if (score.percent >= 40) return "This set needs another pass. Review the wrong answers, then retry only those.";
  return "Hard set. Start with Review wrong below, one explanation at a time, then retry wrong only.";
}
function renderResult(keepScroll) {
  if (!result) { go("home"); return; }
  const score = scoreAttempt(result.questions, result.answers, result.penalty);
  Object.assign(result, score);
  const missed = result.questions.filter(function (q, i) { return isMissed(q, result.answers[i]); });
  const weak = weakSectionsFromResult();
  const entrance = isEntranceSet(result.quiz);
  const filters = [
    ["all", "All (" + result.questions.length + ")"],
    ["wrong", "Wrong (" + missed.length + ")"],
    ["skipped", "Skipped (" + result.questions.filter(function (q, i) {
      return !isAnswered(q, result.answers[i]); }).length + ")"],
    ["flagged", "Flagged (" + result.questions.filter(function (q, i) {
      return result.flags && result.flags[i]; }).length + ")"]
  ];
  const visible = result.questions.map(function (q, i) { return i; }).filter(function (i) {
    const q = result.questions[i], e = result.answers[i];
    if (resultFilter === "wrong") return isMissed(q, e);
    if (resultFilter === "skipped") return !isAnswered(q, e);
    if (resultFilter === "flagged") return !!(result.flags && result.flags[i]);
    return true;
  });
  shell(crumbs([{ label: entrance ? "Entrance" : "Grade " + result.quiz.grade,
      nav: entrance ? "entrance" : "home" },
    { label: result.quiz.subject }, { label: "Result" }]) +
    '<section class="card score-card"><p class="muted">' + esc(result.quiz.subject) + " — " +
    esc(result.quiz.title) + " · " + esc(MODES[result.mode].label) +
    (result.auto ? " · time finished" : "") + "</p>" +
    (entrance
      ? '<p class="muted small">Real collected past questions · ' +
        esc(entranceStatusFor(result.quiz).label) +
        " · " + esc(result.quiz.unit) + "</p>"
      : result.quiz.source === "custom"
        ? '<p class="muted small">Your quiz · ' + esc(kindLabel(result.quiz)) + "</p>" : "") +
    '<div class="score-big">' + score.percent + "%</div>" +
    "<p><strong>" + score.points + " / " + score.total + "</strong> · " + score.mcqCorrect +
    " MCQ correct" + (score.mcqWrong ? " · " + score.mcqWrong + " wrong" : "") +
    (score.shortTotal ? " · " + score.shortPoints + "/" + score.shortTotal + " short-answer points (self-marked)" : "") +
    " · " + fmtTime(result.seconds) + "</p>" +
    "<p>" + esc(resultOneLiner(score, missed.length)) + "</p>" +
    (weak.length > 1
      ? '<p class="muted">Weakest first: ' + weak.map(function (w) {
          return esc(w.text) + " (" + w.count + " missed)"; }).join(" · ") + "</p>"
      : "") +
    '<div class="toolbar center">' +
    (missed.length
      ? '<button type="button" class="btn primary" id="review-wrong-btn">' + icon("book") +
        "Review wrong (" + missed.length + ")</button>" +
        '<button type="button" class="btn" id="retry-wrong-btn">' + icon("retry") + "Retry wrong only</button>"
      : '<button type="button" class="btn primary" id="retake-btn">' + icon("retry") + "Retake this set</button>") +
    "</div>" +
    '<div class="toolbar center">' +
    (missed.length ? '<button type="button" class="btn quiet" id="retake-btn">' + icon("retry") + "Retake this set</button>" : "") +
    '<button type="button" class="btn quiet" id="copy-btn">' + icon("copy") + "Copy answers for pika</button>" +
    '<button type="button" class="btn quiet" id="ai-plan-btn">' + icon("spark") + "AI study plan</button>" +
    '<button type="button" class="btn quiet" data-nav="home">' + icon("home") + "Home</button></div></section>" +
    sectionBreakdownHtml() +
    '<div class="section-head"><h2 id="review-heading">Review questions</h2></div>' +
    '<div class="toolbar" role="group" aria-label="Review filter">' + filters.map(function (f) {
      return '<button type="button" class="chip' + (resultFilter === f[0] ? " active" : "") +
        '" data-result-filter="' + f[0] + '">' + f[1] + "</button>";
    }).join("") + "</div>" +
    (visible.length ? visible.map(function (i) { return resultCardHtml(i); }).join("")
      : emptyState("check", "Nothing in this filter",
          "No questions match. Choose All to see the full review.",
          '<button type="button" class="btn primary" data-result-filter="all">' + icon("list") + "Show all</button>")),
    keepScroll);
  document.querySelectorAll("[data-result-filter]").forEach(function (b) {
    b.onclick = function () { resultFilter = b.dataset.resultFilter; renderResult(true); };
  });
  const reviewWrong = document.getElementById("review-wrong-btn");
  if (reviewWrong) reviewWrong.onclick = function () {
    resultFilter = "wrong"; renderResult(true);
    const h = document.getElementById("review-heading");
    if (h) h.scrollIntoView();
  };
  const retryWrong = document.getElementById("retry-wrong-btn");
  if (retryWrong) retryWrong.onclick = function () {
    // ALL missed questions, whatever section each came from, sized
    // and labelled as the subset they are (see retryQuiz).
    const quiz = retryQuiz(result.quiz, missed, result.questions.length);
    const hasShort = missed.some(function (q) { return q.type === "short"; });
    openSetup(quiz, {
      section: "All",
      mode: result.mode === "entrance" && hasShort ? "practice" : result.mode,
      penalty: result.mode === "entrance" && !hasShort ? result.penalty : 0
    });
  };
  const retake = document.getElementById("retake-btn");
  if (retake) retake.onclick = function () {
    openSetup(result.quiz, { section: result.section || "All",
      mode: result.mode, penalty: result.penalty || 0,
      minutes: result.minutes || 0 });
  };
  document.getElementById("copy-btn").onclick = async function () {
    const text = copyText();
    try { await navigator.clipboard.writeText(text); toast("Copied — paste it to pika"); }
    catch (e) { prompt("Copy your answers:", text); }
  };
  document.getElementById("ai-plan-btn").onclick = function () {
    aiReturn = "result"; go("ai");
    sendAi("plan", "Weak topics / study plan");
  };
  document.querySelectorAll("[data-ai-why]").forEach(function (b) {
    b.onclick = function () { aiFeedback(Number(b.dataset.aiWhy), "why"); };
  });
  document.querySelectorAll("[data-ai-mark]").forEach(function (b) {
    b.onclick = function () { aiFeedback(Number(b.dataset.aiMark), "mark"); };
  });
  bindSelfMark();
}
function resultCardHtml(i) {
  const q = result.questions[i];
  const e = result.answers[i] || {};
  const right = q.type === "mcq" && e.answer === q.correct;
  const skipped = !isAnswered(q, e);
  const verdict = q.type === "mcq"
    ? '<span class="chip-tag ' + (right ? "correct" : "wrong") + '">' + icon(right ? "check" : "cross") +
      (right ? "Correct" : skipped ? "Skipped" : "Wrong") + "</span>"
    : '<span class="chip-tag">Short answer' +
      (e.selfMark ? " · self-marked: " + esc(e.selfMark) : " · not self-marked yet") + "</span>";
  return '<article class="card result-card" data-result-index="' + i + '">' +
    '<div class="provenance"><span class="chip-tag">Q ' + (i + 1) + "</span>" + verdict +
    (result.flags && result.flags[i]
      ? '<span class="chip-tag unofficial">' + icon("flag") + "Flagged</span>" : "") + "</div>" +
    provenanceChip(q, result.quiz) +
    "<h3>" + esc(q.text) + "</h3>" +
    (q.type === "mcq"
      ? "<p>Your answer: <strong>" +
        esc(e.answer ? e.answer + ". " + q.options[LETTERS.indexOf(e.answer)] : "Skipped") +
        "</strong><br>Correct answer: <strong>" + q.correct + ". " +
        esc(q.options[LETTERS.indexOf(q.correct)]) + "</strong></p>" +
        '<div class="explain ' + (right ? "good" : "bad") + '"><p>' + esc(q.explanation) + "</p></div>" +
        (!right
          ? '<button type="button" class="btn" data-ai-why="' + i + '">' + icon("spark") +
            'Ask AI why I missed this</button><div class="ai-feedback" id="ai-fb-' + i + '"></div>'
          : "")
      : "<p>Your answer: " + esc(e.answer || "Skipped") + "</p>" +
        '<div class="explain"><strong>Model answer</strong><p>' + esc(q.modelAnswer) + "</p>" +
        keywordHtml(q, e.answer) + selfMarkHtml(e) + "</div>" +
        '<button type="button" class="btn" data-ai-mark="' + i + '">' + icon("spark") +
        'Ask AI to mark</button><div class="ai-feedback" id="ai-fb-' + i + '"></div>') +
    "</article>";
}
function copyText() {
  if (!result) return "";
  const lines = [
    "Mister's exam answers — " + result.quiz.subject + " " + result.quiz.title +
      (result.quiz.unit ? " (" + result.quiz.unit + ")" : ""),
    "Mode: " + MODES[result.mode].label + " · Score: " + result.points + "/" + result.total +
      " (" + result.percent + "%) · Time: " + fmtTime(result.seconds),
    isEntranceSet(result.quiz)
      ? "Real collected past questions · " +
        entranceStatusFor(result.quiz).label +
        " · " + result.quiz.unit
      : result.quiz.source === "custom"
        ? "Your quiz · " + kindLabel(result.quiz)
        : "Section: " + (result.section === "All" ? "All questions" : (SECTION_LABELS[result.section] || result.section || "")),
    ""
  ];
  result.questions.forEach(function (q, i) {
    const e = result.answers[i] || {};
    lines.push("Q" + (i + 1) + ". [" + provenanceText(q, result.quiz) + "]" +
      (result.flags && result.flags[i] ? " [Flagged]" : ""));
    lines.push(q.text);
    if (q.type === "mcq") lines.push("My answer: " + (e.answer || "Skipped") + " · Correct: " + q.correct);
    else lines.push("My answer: " + (e.answer || "Skipped") + "\nModel answer: " + q.modelAnswer);
    lines.push("");
  });
  lines.push("Pika, please mark my short answers and explain my mistakes.");
  return lines.join("\n");
}

/* ---------- Views: Manage (your quizzes + tools) ---------- */
function blankDraft() {
  return { title: "", subject: "Biology", grade: "9", category: "MCQ Practice", unit: "", tags: [],
    questions: [{ type: "mcq", text: "", options: ["", "", "", ""], correct: "A", explanation: "", section: "" }] };
}
function renderManage() {
  const custom = loadCustom();
  if (!manageDraft) manageDraft = blankDraft();
  const d = manageDraft;
  if (!CUSTOM_KINDS.includes(d.category)) d.category = "MCQ Practice";
  if (!["9", "10", "11", "12"].includes(String(d.grade))) d.grade = "9";
  const panelBtn = function (name, iconName, label) {
    return '<button type="button" class="chip' + (managePanel === name ? " active" : "") +
      '" data-manage-panel="' + name + '" aria-expanded="' + (managePanel === name) + '">' +
      icon(iconName) + label + "</button>";
  };
  let panel = "";
  if (managePanel === "add") {
    panel = '<section class="card mt"><h2>' + (d.id ? "Edit quiz" : "Add a quiz") + "</h2>" +
      '<div class="form-grid">' +
      field("Title", "m-title", d.title) +
      selectField("Subject", "m-subject", SUBJECTS, d.subject) +
      selectField("Grade", "m-grade", ["9", "10", "11", "12"], String(d.grade)) +
      selectField("Kind", "m-category", CUSTOM_KINDS, d.category, CUSTOM_KIND_LABELS) +
      field("Unit (e.g. Grade 9 Unit 3)", "m-unit", d.unit) + "</div>" +
      '<p class="muted small">Your set is always labelled as your own written/practice questions. ' +
      "It can never be shown as real collected entrance questions or textbook book review.</p>" +
      '<div id="q-editors">' + d.questions.map(function (q, i) { return questionEditor(q, i); }).join("") + "</div>" +
      '<div class="toolbar"><button type="button" class="btn" id="add-mcq">Add MCQ question</button>' +
      '<button type="button" class="btn" id="add-short">Add short question</button><span class="spacer"></span>' +
      '<button type="button" class="btn quiet" id="clear-draft">Clear form</button>' +
      '<button type="button" class="btn primary" id="save-draft">' + icon("check") + "Save quiz</button></div></section>";
  } else if (managePanel === "generate") {
    panel = '<section class="card mt"><h2>Generate with AI</h2>' +
      '<p class="muted">Needs your own live AI key (AI Tutor, AI settings). ' +
      "You preview every question before anything is saved. Generated questions are written questions, " +
      "labelled AI generated — never real entrance or book review.</p>" +
      '<div class="form-grid">' +
      field("Topic", "g-topic", "") +
      selectField("Subject", "g-subject", SUBJECTS, "Biology") +
      selectField("Grade", "g-grade", ["9", "10", "11", "12"], "9") +
      selectField("Kind", "g-category", CUSTOM_KINDS, "MCQ Practice", CUSTOM_KIND_LABELS) +
      '<div class="field"><label for="g-count">Questions</label>' +
      '<input id="g-count" type="number" min="1" max="30" value="10"></div></div>' +
      '<button type="button" class="btn primary" id="generate-btn">' + icon("spark") + "Generate preview</button>" +
      '<div id="generator-out">' + (generatorPreview ? generatorHtml() : "") + "</div></section>";
  } else if (managePanel === "import") {
    panel = '<section class="card mt"><h2>Import / export</h2>' +
      '<p class="muted">Exports contain only your quizzes — never your AI key or any secret.</p>' +
      '<div class="toolbar"><button type="button" class="btn" id="export-btn">' + icon("download") +
      'Export my quizzes (JSON)</button><button type="button" class="btn danger" id="reset-btn">' +
      "Delete all my quizzes</button></div>" +
      '<div class="field"><label for="import-text">Paste quiz JSON</label>' +
      '<textarea id="import-text" placeholder="Paste quiz JSON here"></textarea></div>' +
      '<div class="toolbar"><button type="button" class="btn primary" id="import-btn">Import pasted JSON</button>' +
      '<label class="btn">Import file<input id="import-file" type="file" accept=".json,application/json" hidden></label></div></section>';
  }
  shell(crumbs([{ label: "Manage" }]) +
    "<h1>Manage quizzes</h1>" +
    '<p class="muted">Your own quizzes live only in this browser. Built-in units are on Home; ' +
    "real collected entrance questions are on Entrance — most sets there are " +
    "selected questions from a paper, not the full paper. No history is kept.</p>" +
    (importMessage
      ? '<p class="' + (importMessage.startsWith("Saved") || importMessage.startsWith("Imported")
          ? "success-box" : "error-box") + '">' + esc(importMessage) + "</p>"
      : "") +
    '<div class="section-head"><h2>Your quizzes (' + custom.length + ")</h2></div>" +
    (custom.length
      ? '<div class="grid">' + custom.map(function (q) {
          return '<article class="card subj-' + q.subject.toLowerCase() + '">' +
            '<div class="subject-top">' + subjectIcon(q.subject) + "<h3>" + esc(q.title) + "</h3></div>" +
            '<p class="muted">' + esc(q.subject) + " · Grade " + esc(q.grade) + " · " +
            esc(kindLabel(q)) +
            (q.unit ? " · " + esc(q.unit) : "") + " · " + qCount(q.questions.length) + "</p>" +
            '<div class="card-actions"><button type="button" class="btn primary" data-start="' + esc(q.id) + '">' +
            icon("play") + 'Start</button><button type="button" class="btn" data-edit="' + esc(q.id) + '">' +
            icon("pencil") + 'Edit</button><button type="button" class="btn" data-duplicate="' + esc(q.id) + '">' +
            icon("copy") + 'Duplicate</button><button type="button" class="btn danger" data-delete="' +
            esc(q.id) + '">Delete</button></div></article>';
        }).join("") + "</div>"
      : emptyState("layers", "No quizzes of your own yet",
          "Use Tools below to add one, import JSON, or generate a preview with AI. It will appear here straight away.")) +
    '<div class="section-head"><h2>Tools</h2></div>' +
    '<div class="toolbar">' + panelBtn("add", "pencil", d.id ? "Edit quiz" : "Add a quiz") +
    panelBtn("generate", "spark", "Generate with AI") +
    panelBtn("import", "download", "Import / export") + "</div>" +
    panel);
  bindStarts();
  document.querySelectorAll("[data-manage-panel]").forEach(function (b) {
    b.onclick = function () {
      managePanel = managePanel === b.dataset.managePanel ? "" : b.dataset.managePanel;
      renderManage();
    };
  });
  document.querySelectorAll("[data-edit]").forEach(function (b) {
    b.onclick = function () {
      const q = custom.find(function (x) { return String(x.id) === b.dataset.edit; });
      manageDraft = JSON.parse(JSON.stringify(q));
      managePanel = "add"; renderManage();
    };
  });
  document.querySelectorAll("[data-duplicate]").forEach(function (b) {
    b.onclick = function () {
      const q = custom.find(function (x) { return String(x.id) === b.dataset.duplicate; });
      if (!q) return;
      manageDraft = Object.assign(JSON.parse(JSON.stringify(q)), { id: null, title: q.title + " (my copy)" });
      managePanel = "add"; renderManage(); toast("Copy ready to edit");
    };
  });
  document.querySelectorAll("[data-delete]").forEach(function (b) {
    b.onclick = function () {
      if (!confirm("Delete this quiz?")) return;
      saveJSON(CUSTOM_KEY, loadCustom().filter(function (q) { return String(q.id) !== b.dataset.delete; }));
      toast("Quiz deleted"); renderManage();
    };
  });
  if (managePanel === "add") bindDraft();
  if (managePanel === "generate") {
    document.getElementById("generate-btn").onclick = generateWithAi;
    const gs = document.getElementById("gen-save");
    if (gs) gs.onclick = saveGenerated;
    const gd = document.getElementById("gen-discard");
    if (gd) gd.onclick = function () { generatorPreview = null; renderManage(); };
  }
  if (managePanel === "import") {
    document.getElementById("export-btn").onclick = function () {
      download("my-quizzes.json", JSON.stringify(buildExportPayload("quizzes", loadCustom()), null, 2));
      toast("Exported — no key included");
    };
    document.getElementById("reset-btn").onclick = function () {
      if (!confirm("Delete all your custom quizzes? Built-in units stay.")) return;
      localStorage.removeItem(CUSTOM_KEY);
      manageDraft = blankDraft(); toast("Your quizzes deleted"); renderManage();
    };
    document.getElementById("import-btn").onclick = function () {
      importJson(document.getElementById("import-text").value);
    };
    document.getElementById("import-file").onchange = function (e) {
      const f = e.target.files[0];
      if (f) f.text().then(importJson);
    };
  }
}
function field(label, id, value) {
  return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id +
    '" value="' + esc(value || "") + '"></div>';
}
function selectField(label, id, values, value, labels) {
  return '<div class="field"><label for="' + id + '">' + label + '</label><select id="' + id + '">' +
    values.map(function (v) {
      return '<option value="' + esc(v) + '"' + (v === value ? " selected" : "") + ">" +
        esc(labels && labels[v] ? labels[v] : v) + "</option>";
    }).join("") + "</select></div>";
}
function questionEditor(q, i) {
  return '<div class="q-editor" data-q="' + i + '"><div class="toolbar"><strong>Question ' + (i + 1) +
    '</strong><span class="chip-tag">' + (q.type === "mcq" ? "MCQ" : "Short answer") +
    '</span><span class="spacer"></span><button type="button" class="btn danger" data-remove-q="' + i +
    '">Remove</button></div>' +
    '<div class="field"><label>Question</label><textarea data-qtext>' + esc(q.text) + "</textarea></div>" +
    (q.type === "mcq"
      ? q.options.map(function (o, oi) {
          return '<div class="field"><label>Option ' + LETTERS[oi] + '</label><input data-qopt="' + oi +
            '" value="' + esc(o) + '"></div>';
        }).join("") +
        '<div class="form-grid"><div class="field"><label>Correct</label><select data-qcorrect>' +
        LETTERS.map(function (L) {
          return "<option" + (L === q.correct ? " selected" : "") + ">" + L + "</option>";
        }).join("") + '</select></div><div class="field"><label>Explanation</label>' +
        '<input data-qexplain value="' + esc(q.explanation || "") + '"></div></div>'
      : '<div class="field"><label>Model answer</label><textarea data-qmodel>' +
        esc(q.modelAnswer || "") + "</textarea></div>") + "</div>";
}
function readDraft() {
  const d = manageDraft;
  d.title = document.getElementById("m-title").value;
  d.subject = document.getElementById("m-subject").value;
  d.grade = document.getElementById("m-grade").value;
  d.category = document.getElementById("m-category").value;
  d.unit = document.getElementById("m-unit").value;
  d.questions = Array.from(document.querySelectorAll("[data-q]")).map(function (el, i) {
    const old = d.questions[i] || { type: "mcq" };
    // Merge over the old question so provenance survives an edit.
    if (old.type === "short") {
      return Object.assign({}, old, {
        type: "short", text: el.querySelector("[data-qtext]").value,
        modelAnswer: el.querySelector("[data-qmodel]").value
      });
    }
    return Object.assign({}, old, {
      type: "mcq", text: el.querySelector("[data-qtext]").value,
      options: Array.from(el.querySelectorAll("[data-qopt]")).map(function (x) { return x.value; }),
      correct: el.querySelector("[data-qcorrect]").value,
      explanation: el.querySelector("[data-qexplain]").value
    });
  });
  return d;
}
function bindDraft() {
  document.getElementById("add-mcq").onclick = function () {
    readDraft();
    manageDraft.questions.push({ type: "mcq", text: "", options: ["", "", "", ""], correct: "A", explanation: "", section: "" });
    renderManage();
  };
  document.getElementById("add-short").onclick = function () {
    readDraft();
    manageDraft.questions.push({ type: "short", text: "", modelAnswer: "", section: "" });
    renderManage();
  };
  document.querySelectorAll("[data-remove-q]").forEach(function (b) {
    b.onclick = function () {
      readDraft();
      manageDraft.questions.splice(Number(b.dataset.removeQ), 1);
      if (!manageDraft.questions.length)
        manageDraft.questions.push({ type: "mcq", text: "", options: ["", "", "", ""], correct: "A", explanation: "", section: "" });
      renderManage();
    };
  });
  document.getElementById("clear-draft").onclick = function () {
    manageDraft = blankDraft(); importMessage = ""; renderManage();
  };
  document.getElementById("save-draft").onclick = function () {
    const raw = readDraft();
    const v = validateQuiz(raw);
    if (v.errors.length) { importMessage = v.errors.join("\n"); renderManage(); return; }
    const quiz = v.quiz;
    quiz.id = raw.id || ("custom-" + Date.now());
    quiz.source = "custom";
    const custom = loadCustom().filter(function (q) { return String(q.id) !== String(quiz.id); });
    custom.unshift(quiz);
    saveJSON(CUSTOM_KEY, custom);
    manageDraft = blankDraft(); managePanel = "";
    importMessage = "Saved: " + quiz.subject + " — " + quiz.title;
    toast("Quiz saved"); renderManage();
  };
}
function importJson(text) {
  try {
    const parsed = stripSecrets(JSON.parse(text));
    const list = Array.isArray(parsed) ? parsed : (parsed.quizzes || [parsed]);
    const custom = loadCustom();
    let added = 0;
    const errors = [];
    list.forEach(function (raw, i) {
      const v = validateQuiz(raw);
      if (v.errors.length) { errors.push("Set " + (i + 1) + ": " + v.errors.join("; ")); return; }
      v.quiz.id = "custom-" + Date.now() + "-" + i;
      v.quiz.source = "custom";
      custom.unshift(v.quiz); added++;
    });
    saveJSON(CUSTOM_KEY, custom);
    importMessage = (added ? "Imported " + added + " quiz(zes). " : "Nothing imported. ") +
      (errors.length ? errors.join("\n") : "");
  } catch (e) { importMessage = "Import failed: " + e.message; }
  renderManage();
}
function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.download = name; a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
}
function generatorHtml() {
  const q = generatorPreview;
  return '<div class="explain"><strong>Preview — not saved yet:</strong> ' + esc(q.subject) + " — " +
    esc(q.title) + " · " + esc(kindLabel(Object.assign({}, q, { source: "custom" }))) +
    " · " + qCount(q.questions.length) + "<ol>" +
    q.questions.map(function (x) {
      return "<li>" + esc(x.text) + (x.type === "mcq" ? " <strong>(" + x.correct + ")</strong>" : "") + "</li>";
    }).join("") +
    '</ol><div class="toolbar"><button type="button" class="btn primary" id="gen-save">' + icon("check") +
    'Save as my quiz</button><button type="button" class="btn" id="gen-discard">Discard</button></div></div>';
}
async function generateWithAi() {
  const meta = {
    topic: document.getElementById("g-topic").value,
    subject: document.getElementById("g-subject").value,
    grade: document.getElementById("g-grade").value,
    category: document.getElementById("g-category").value,
    count: Number(document.getElementById("g-count").value) || 10
  };
  const out = document.getElementById("generator-out");
  if (!meta.topic.trim()) { out.innerHTML = '<p class="error-box">Write a topic first.</p>'; return; }
  if (!aiSettings().apiKey) {
    out.innerHTML = '<p class="error-box">Live AI needs your own key first — open AI Tutor, AI settings. ' +
      "The offline tutor cannot invent a new quiz.</p>";
    return;
  }
  out.innerHTML = '<div class="loading" role="status"><p>Generating preview…</p>' +
    '<div class="skeleton" aria-hidden="true"><i></i></div></div>';
  try {
    const prompt = "Create " + meta.count + " written practice questions (" +
      (CUSTOM_KIND_LABELS[meta.category] || meta.category) +
      "; these are new written questions, not past-paper questions) for Ethiopian Grade " +
      meta.grade + " " + meta.subject + ", topic: " + meta.topic +
      '. Reply with ONLY JSON: {"title":"...","unit":"...","questions":[{"type":"mcq","text":"...",' +
      '"options":["...","...","...","..."],"correct":"A","explanation":"..."}]}. ' +
      "Every MCQ needs 4 options, one correct letter, and a clear explanation.";
    const text = await callLiveAi(prompt);
    const parsed = parseAiQuizJson(text, meta);
    if (parsed.errors.length) throw new Error(parsed.errors.join("; "));
    generatorPreview = parsed.quiz;
    generatorPreview.tags = ["AI generated"];
    renderManage(); toast("Preview ready — check it before saving");
  } catch (e) { out.innerHTML = '<p class="error-box">' + esc(e.message) + "</p>"; }
}
function saveGenerated() {
  if (!generatorPreview) return;
  const q = generatorPreview;
  q.id = "custom-" + Date.now(); q.source = "custom";
  const custom = loadCustom();
  custom.unshift(q); saveJSON(CUSTOM_KEY, custom);
  generatorPreview = null; managePanel = "";
  importMessage = "Saved: " + q.title;
  toast("AI quiz saved"); renderManage();
}

/* ---------- Views: AI Tutor ---------- */
// The visitor's key lives only in their browser localStorage and
// requests go directly from their browser to the provider they chose.
function aiSettings() {
  return Object.assign({ provider: "gemini", model: "", apiKey: "", engine: "auto" }, loadJSON(AI_KEY, {}));
}
function saveAiSettings(patch) { saveJSON(AI_KEY, Object.assign(aiSettings(), patch)); }
function aiContext() {
  if (session) {
    return {
      quiz: session.quiz, question: session.questions[session.index],
      entry: session.answers[session.index], mode: session.mode, locked: aiLocked(),
      topic: session.quiz.subject + " " + session.quiz.title
    };
  }
  if (result) {
    return {
      quiz: result.quiz, attempt: result, locked: false,
      weakTopics: weakSectionsFromResult(),
      topic: result.quiz.subject + " " + result.quiz.title
    };
  }
  return { topic: "Grades 9-12 review", locked: false };
}
async function callLiveAi(prompt) {
  const s = aiSettings();
  if (!s.apiKey) throw new Error("No AI key saved in this browser.");
  aiAbort = new AbortController();
  let response;
  try {
    if (s.provider === "gemini") {
      const model = s.model || "gemini-2.0-flash";
      response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(model) + ":generateContent", {
        method: "POST", signal: aiAbort.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": s.apiKey },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
    } else {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", signal: aiAbort.signal,
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + s.apiKey },
        body: JSON.stringify({ model: s.model || "gpt-4o-mini", messages: [{ role: "user", content: prompt }] })
      });
    }
  } catch (e) {
    if (e.name === "AbortError") throw new Error("Cancelled.");
    throw new Error("Network or CORS problem — check internet, or use the offline tutor.");
  }
  const data = await response.json().catch(function () { return {}; });
  if (!response.ok) throw new Error(aiErrorMessage(response.status, JSON.stringify(data).slice(0, 300)));
  const text = s.provider === "gemini" ? extractGeminiText(data) : extractOpenAiText(data);
  if (!text) throw new Error("AI returned an empty answer.");
  return text;
}
// Returns {text, engine} so every answer says where it came from.
async function askAi(action, userText) {
  const ctx = aiContext();
  if (ctx.locked && action !== "hint") return { text: LOCKED_MSG, engine: "Offline tutor" };
  const s = aiSettings();
  const wantLive = s.engine === "live" || (s.engine === "auto" && s.apiKey);
  if (wantLive) {
    try {
      const text = await callLiveAi(buildAiPrompt(action, ctx, userText));
      return { text: text, engine: "Live AI (" + (s.provider === "gemini" ? "Gemini" : "OpenAI") + ", your key)" };
    } catch (e) {
      return {
        text: "Live AI could not answer (" + e.message + ")\n\nOffline tutor instead:\n" +
          offlineTutorAnswer(action, ctx),
        engine: "Offline tutor"
      };
    }
  }
  return { text: offlineTutorAnswer(action, ctx), engine: "Offline tutor" };
}
async function aiFeedback(index, kind) {
  const box = document.getElementById("ai-fb-" + index);
  if (!box || !result) return;
  box.innerHTML = '<div class="loading" role="status"><p>Asking the tutor…</p>' +
    '<div class="skeleton" aria-hidden="true"><i></i></div></div>';
  const q = result.questions[index];
  const entry = result.answers[index] || {};
  const ctx = { quiz: result.quiz, question: q, entry: entry, attempt: result, locked: false,
    topic: result.quiz.subject + " " + result.quiz.title };
  let text, engine = "Offline tutor";
  const s = aiSettings();
  if (s.apiKey && s.engine !== "offline") {
    try {
      text = await callLiveAi(buildAiPrompt(kind === "mark" ? "mark" : "why", ctx, ""));
      engine = "Live AI (" + (s.provider === "gemini" ? "Gemini" : "OpenAI") + ", your key)";
    } catch (e) {
      text = "Live AI failed (" + e.message + "). Offline:\n" +
        (kind === "mark" ? offlineMarkShort(q, entry.answer).text : offlineExplain(q, result.quiz, entry));
    }
  } else {
    text = kind === "mark" ? offlineMarkShort(q, entry.answer).text : offlineExplain(q, result.quiz, entry);
  }
  box.innerHTML = '<div class="explain"><strong>AI marking assistance</strong> ' +
    '<span class="muted small">(' + esc(engine) + " · not a final mark)</span><p>" + esc(text) + "</p></div>";
}
function aiQuickActions(ctx) {
  if (ctx.locked) return [["hint", "Give me a hint"]];
  const actions = [];
  if (session && ctx.question) {
    actions.push(["hint", "Give me a hint"]);
    if (session.checked[session.index]) actions.push(["explain", "Explain this question"]);
    if (ctx.question.type === "short" && session.checked[session.index])
      actions.push(["mark", "Mark my short answer"]);
    if (ctx.entry && ctx.entry.answer && ctx.question.type === "mcq" &&
        ctx.entry.answer !== ctx.question.correct && session.checked[session.index])
      actions.push(["why", "Why did I miss this?"]);
    actions.push(["practice", "Make 5 practice questions"]);
  } else if (result) {
    actions.push(["plan", "Weak topics / study plan"]);
    actions.push(["practice", "Make 5 practice questions"]);
  } else {
    actions.push(["plan", "Weak topics / study plan"]);
    actions.push(["practice", "Make 5 practice questions"]);
  }
  return actions;
}
function renderAi() {
  const s = aiSettings();
  const ctx = aiContext();
  const contextKey = (session ? "session:" + session.quiz.id + ":" + session.index
    : result ? "result:" + result.quiz.id : "general");
  if (aiChat.length && aiContextKey && aiContextKey !== contextKey) {
    aiChat.push({ role: "tutor", engine: "Offline tutor",
      text: "New context: " + (ctx.topic || "Grades 9-12 review") +
        (session ? " · Q " + (session.index + 1) + " of " + session.questions.length : "") + "." });
  }
  aiContextKey = contextKey;
  const engineLabel = s.engine === "offline" || !s.apiKey
    ? "Offline tutor is on. It uses this site's own explanations — no key, no internet."
    : "Live AI is on with your own key (" + (s.provider === "gemini" ? "Gemini" : "OpenAI") +
      "), kept only in this browser.";
  shell(crumbs([{ label: "AI Tutor" }]) +
    "<h1>AI Tutor</h1>" +
    '<p class="muted">Context: ' + esc(ctx.topic || "Grades 9-12 review") +
    (session ? " · Q " + (session.index + 1) + " of " + session.questions.length +
      " · " + esc(MODES[session.mode].label) : "") + ". " + esc(engineLabel) +
    (ctx.locked ? " In this timed mode I give hints only until you submit." : "") + "</p>" +
    (aiReturn === "session"
      ? '<button type="button" class="btn primary" id="ai-back">' + icon("back") + "Back to my question</button>"
      : aiReturn === "result"
        ? '<button type="button" class="btn primary" id="ai-back">' + icon("back") + "Back to my result</button>"
        : "") +
    '<div class="toolbar">' + aiQuickActions(ctx).map(function (x) {
      return '<button type="button" class="chip" data-ai-action="' + x[0] + '">' + x[1] + "</button>";
    }).join("") + "</div>" +
    '<div class="chat" id="chat">' +
    (aiChat.length
      ? aiChat.map(function (m) {
          return '<div class="chat-msg ' + m.role + '"><strong>' +
            (m.role === "user" ? "You" : "AI Tutor") + "</strong>" +
            (m.engine ? ' <span class="engine">' + esc(m.engine) + "</span>" : "") +
            "<p>" + esc(m.text) + "</p></div>";
        }).join("")
      : '<div class="chat-msg tutor"><strong>AI Tutor</strong> <span class="engine">Offline tutor</span>' +
        "<p>Ask me anything, or tap a quick action above. In timed modes I give hints only until you submit.</p></div>") +
    (aiBusy ? '<div class="chat-msg tutor"><strong>AI Tutor</strong><p>Thinking…</p></div>' : "") +
    "</div>" +
    '<div class="key-row"><input id="ai-input" placeholder="' +
    (ctx.locked ? "Ask for a hint…" : "Ask the tutor…") + '" aria-label="Ask the tutor">' +
    '<button type="button" class="btn primary" id="ai-send">Send</button>' +
    (aiBusy ? '<button type="button" class="btn danger" id="ai-cancel">Cancel</button>' : "") + "</div>" +
    '<details class="panel mt"><summary>' + icon("spark") + "AI settings (your own key, optional)</summary>" +
    '<p class="muted small">The offline tutor works without a key. Live AI uses your own key, ' +
    "stored only in this browser — never in GitHub, never in exports.</p>" +
    '<div class="form-grid">' +
    selectField("Engine", "ai-engine", ["auto", "offline", "live"], s.engine,
      { auto: "Auto (live if a key is saved)", offline: "Offline tutor only", live: "Live AI" }) +
    selectField("Provider", "ai-provider", ["gemini", "openai"], s.provider,
      { gemini: "Gemini", openai: "OpenAI" }) +
    field("Model (blank = default)", "ai-model", s.model) + "</div>" +
    '<div class="field"><label for="ai-key">Your API key' +
    (s.apiKey ? " (saved in this browser — paste a new one to replace)" : "") + "</label>" +
    '<div class="key-row"><input id="ai-key" type="password" autocomplete="off" placeholder="' +
    (s.apiKey ? "Saved — hidden" : "Paste your key here") +
    '"><button type="button" class="btn" id="ai-show">Show</button></div></div>' +
    '<p class="muted small">Free Gemini key: <a href="https://aistudio.google.com/apikey" ' +
    'target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Never put a key in GitHub or share it.</p>' +
    '<div class="toolbar"><button type="button" class="btn primary" id="ai-save">Save settings</button>' +
    '<button type="button" class="btn" id="ai-test">Test connection</button>' +
    '<button type="button" class="btn danger" id="ai-clear-key">Clear key</button>' +
    '<button type="button" class="btn" id="ai-clear-chat">Clear chat</button></div>' +
    '<p id="ai-settings-msg" class="muted" role="status"></p></details>');
  const chat = document.getElementById("chat");
  chat.scrollTop = chat.scrollHeight;
  const back = document.getElementById("ai-back");
  if (back) back.onclick = function () {
    const target = aiReturn;
    aiReturn = null;
    go(target === "result" ? "result" : "session");
    if (target === "session") startTimer();
  };
  document.querySelectorAll("[data-ai-action]").forEach(function (b) {
    b.onclick = function () { sendAi(b.dataset.aiAction, b.textContent.trim()); };
  });
  const send = function () {
    const v = document.getElementById("ai-input").value.trim();
    if (v) sendAi("chat", v);
  };
  document.getElementById("ai-send").onclick = send;
  document.getElementById("ai-input").onkeydown = function (e) { if (e.key === "Enter") send(); };
  const cancel = document.getElementById("ai-cancel");
  if (cancel) cancel.onclick = function () { if (aiAbort) aiAbort.abort(); };
  document.getElementById("ai-show").onclick = function (e) {
    const k = document.getElementById("ai-key");
    k.type = k.type === "password" ? "text" : "password";
    e.target.textContent = k.type === "password" ? "Show" : "Hide";
  };
  document.getElementById("ai-save").onclick = function () {
    const key = document.getElementById("ai-key").value.trim();
    saveAiSettings({
      engine: document.getElementById("ai-engine").value,
      provider: document.getElementById("ai-provider").value,
      model: document.getElementById("ai-model").value.trim(),
      apiKey: key || aiSettings().apiKey
    });
    toast("AI settings saved in this browser"); renderAi();
  };
  document.getElementById("ai-clear-key").onclick = function () {
    saveAiSettings({ apiKey: "" }); toast("Key cleared"); renderAi();
  };
  document.getElementById("ai-clear-chat").onclick = function () { aiChat = []; renderAi(); };
  document.getElementById("ai-test").onclick = async function () {
    const msg = document.getElementById("ai-settings-msg");
    msg.textContent = "Testing…";
    const key = document.getElementById("ai-key").value.trim();
    if (key) saveAiSettings({ apiKey: key,
      provider: document.getElementById("ai-provider").value,
      model: document.getElementById("ai-model").value.trim() });
    try {
      const t = await callLiveAi("Reply with exactly: OK");
      msg.textContent = "Live AI works: " + t.slice(0, 80);
    } catch (e) { msg.textContent = e.message; }
  };
}
async function sendAi(action, label) {
  if (aiBusy) return;
  if (view !== "ai") { aiReturn = aiReturn || (result ? "result" : null); }
  aiChat.push({ role: "user", text: label });
  aiBusy = true;
  if (view === "ai") renderAi();
  try {
    const answer = await askAi(action, action === "chat" ? label : "");
    aiChat.push({ role: "tutor", text: answer.text, engine: answer.engine });
  } catch (e) {
    aiChat.push({ role: "tutor", text: "Sorry — " + e.message, engine: "Offline tutor" });
  }
  aiBusy = false;
  if (view === "ai") renderAi();
}

/* ---------- 6. Render + boot ---------- */
function render() {
  const views = { home: renderHome, units: renderUnits, entrance: renderEntrance,
    setup: renderSetup, session: renderSession, result: renderResult,
    manage: renderManage, ai: renderAi };
  (views[view] || renderHome)();
}
// One delegated nav handler (no double binding).
document.addEventListener("click", function (e) {
  const b = e.target.closest("[data-nav]");
  if (!b) return;
  if (view === "session" && session && b.dataset.nav !== "ai") {
    // Brand / nav exit mid-session: same save treatment as Exit.
    const leave = confirm(session.endsAt
      ? "Leave this timed session? It is saved and you can continue from Home, but the timer keeps running and will auto-submit."
      : "Leave this session? It is saved — continue from Home whenever you are ready.");
    if (!leave) return;
    saveSession();
  }
  if (view === "session" && b.dataset.nav === "ai") aiReturn = "session";
  if (b.dataset.nav !== "ai" && view !== "session") aiReturn = null;
  go(b.dataset.nav);
});
document.getElementById("theme-toggle").onclick = function () {
  saveSettings({ theme: settings().theme === "dark" ? "light" : "dark" });
  toast(settings().theme === "dark" ? "Dark theme" : "Light theme");
};
document.addEventListener("keydown", function (e) {
  if (view === "session" && session && session.confirmSubmit) {
    if (e.key === "Escape") { session.confirmSubmit = false; renderSession(true); }
    if (e.key === "Tab") {
      const btns = Array.from(document.querySelectorAll(".modal button"));
      if (btns.length) {
        const first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    return;
  }
  if (view !== "session" || !session) return;
  const tag = document.activeElement && document.activeElement.tagName;
  if (/INPUT|TEXTAREA|SELECT/.test(tag || "")) return;
  const q = session.questions[session.index];
  if (q.type === "mcq" && !session.checked[session.index] && /^[a-d1-4]$/i.test(e.key)) {
    const L = /[1-4]/.test(e.key) ? LETTERS[Number(e.key) - 1] : e.key.toUpperCase();
    session.answers[session.index] = {
      answer: L, selfMark: (session.answers[session.index] || {}).selfMark
    };
    saveSession(); renderSession(true);
  } else if (e.key === "ArrowRight") move(1);
  else if (e.key === "ArrowLeft") move(-1);
  else if (e.key.toLowerCase() === "f") {
    session.flags[session.index] = !session.flags[session.index];
    saveSession(); renderSession(true);
  }
});
(async function init() {
  deleteOldHistory();
  fillStaticIcons();
  applySettings();
  await loadCoverage();
  render();
})();
