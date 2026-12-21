// ============================================================
// Mister's Exam Website — advanced static app
// HTML/CSS/JavaScript only. No server, libraries or CDN.
// Library: Exam / Exercise / Review / Entrance / MCQ Practice
// Modes: Exam, Practice, Review, Entrance. Manage + import/export.
// Attempts + custom quizzes live in this browser (localStorage).
// ============================================================
"use strict";

const CATEGORIES = ["Exam", "Exercise", "Review", "Entrance", "MCQ Practice"];
const SUBJECTS = ["Biology", "Chemistry", "Physics", "Maths", "English", "Agriculture", "Other"];
const GRADES = ["9", "10", "11", "12", "Entrance"];
const LETTERS = ["A", "B", "C", "D"];
const ATTEMPTS_KEY = "misterExamAttempts";
const CUSTOM_KEY = "misterExamCustomQuizzes";
const THEME_KEY = "misterExamTheme";
// AI key is stored separately (misterExamAiSettings) and never exported.
const MODES = {
  exam: { label: "Exam", help: "Timed. No answers shown until you submit." },
  practice: { label: "Practice / MCQ", help: "Check each question instantly, with the explanation." },
  review: { label: "Review", help: "Study cards: question, flip for answer, mark Know / Don't know." },
  entrance: { label: "Entrance", help: "Timed MCQ only, optional negative marking, section summary." }
};

/* ---------- Pure helpers (also tested in Node) ---------- */
function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fmtTime(s) {
  s = Math.max(0, Math.round(s || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function fmtDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function normalizeQuiz(q, source) {
  q = q || {};
  return {
    id: q.id, title: String(q.title || "Untitled"), subject: SUBJECTS.includes(q.subject) ? q.subject : "Other",
    grade: GRADES.includes(String(q.grade)) ? String(q.grade) : "9",
    category: CATEGORIES.includes(q.category) ? q.category : "Exercise",
    tags: Array.isArray(q.tags) ? q.tags.map(String) : [],
    unit: String(q.unit || ""), source: source || q.source || "custom",
    createdAt: q.createdAt || null,
    questions: Array.isArray(q.questions) ? q.questions : []
  };
}
function validateQuiz(raw) {
  const errors = [];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { quiz: null, errors: ["Quiz must be an object."] };
  if (!String(raw.title || "").trim()) errors.push("Title is required.");
  if (raw.subject && !SUBJECTS.includes(raw.subject)) errors.push("Subject must be one of: " + SUBJECTS.join(", ") + ".");
  if (raw.category && !CATEGORIES.includes(raw.category)) errors.push("Category must be one of: " + CATEGORIES.join(", ") + ".");
  if (raw.grade != null && raw.grade !== "" && !GRADES.includes(String(raw.grade))) errors.push("Grade must be 9, 10, 11, 12 or Entrance.");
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
    return q.type === "short"
      ? { type: "short", text: String(q.text).trim(), modelAnswer: String(q.modelAnswer).trim(), section: q.section || "" }
      : { type: "mcq", text: String(q.text).trim(), options: q.options.map(function (o) { return String(o).trim(); }),
          correct: q.correct, explanation: String(q.explanation).trim(), section: q.section || "" };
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
function bestForQuiz(id, attempts) {
  const mine = attempts.filter(function (a) { return String(a.quizId) === String(id) && !a.retakeMissed; });
  return mine.length ? mine.reduce(function (b, a) { return a.percent > b.percent ? a : b; }, mine[0]) : null;
}
function filterQuizzes(quizzes, f, attempts) {
  attempts = attempts || [];
  let out = quizzes.filter(function (q) {
    const hay = (q.title + " " + q.subject + " " + q.unit + " " + q.category + " " + q.tags.join(" ")).toLowerCase();
    return (f.category === "All" || q.category === f.category || q.tags.includes(f.category)) &&
      (f.subject === "All" || q.subject === f.subject) &&
      (f.grade === "All" || q.grade === f.grade) &&
      (!f.search || hay.includes(f.search.toLowerCase()));
  });
  const by = {
    subject: function (a, b) { return a.subject.localeCompare(b.subject) || a.title.localeCompare(b.title); },
    grade: function (a, b) { return GRADES.indexOf(a.grade) - GRADES.indexOf(b.grade) || a.title.localeCompare(b.title); },
    newest: function (a, b) { return String(b.createdAt || b.id).localeCompare(String(a.createdAt || a.id)); },
    best: function (a, b) {
      const ba = bestForQuiz(a.id, attempts), bb = bestForQuiz(b.id, attempts);
      return ((bb && bb.percent) || -1) - ((ba && ba.percent) || -1);
    }
  };
  return out.sort(by[f.sort] || by.subject);
}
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
function dashboardStats(quizzes, attempts) {
  const totalQ = quizzes.reduce(function (n, q) { return n + q.questions.length; }, 0);
  const avg = attempts.length ? Math.round(attempts.reduce(function (n, a) { return n + (a.percent || 0); }, 0) / attempts.length) : null;
  const best = attempts.length ? Math.max.apply(null, attempts.map(function (a) { return a.percent || 0; })) : null;
  // Streak: consecutive days with an attempt, ending today or yesterday.
  const days = new Set(attempts.map(function (a) { return new Date(a.date).toDateString(); }));
  let streak = 0; const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) { streak++; d.setDate(d.getDate() - 1); }
  const weak = {};
  attempts.forEach(function (a) {
    (a.missedTexts || []).forEach(function (t) { weak[t] = (weak[t] || 0) + 1; });
  });
  const weakTopics = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; }).slice(0, 6)
    .map(function (t) { return { text: t, count: weak[t] }; });
  return { totalQuizzes: quizzes.length, totalQ, attempts: attempts.length, avg, best, streak,
    last: attempts[0] || null, weakTopics };
}

/* ---------- AI tutor: pure helpers (also tested in Node) ---------- */
// SECURITY: no API key is ever in this code. Live AI is bring-your-own-key:
// the visitor's key lives only in their browser localStorage and requests
// go directly from their browser to the provider they chose.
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
  // Exports NEVER include AI settings or keys.
  return stripSecrets(kind === "attempts" ? { attempts: data } : kind === "quizzes" ? { quizzes: data } : data);
}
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
      ", answers are in Review mode / your results):\n" +
      picked.map(function (q, i) {
        return (i + 1) + ". " + q.text + (q.type === "mcq"
          ? "\n   " + q.options.map(function (o, oi) { return LETTERS[oi] + ". " + o; }).join("  ") : "");
      }).join("\n") +
      "\n\nAnswer them on paper first, then check in Review mode. For brand-new AI-written questions, add your own free Gemini key below and use Manage → AI quiz generator.";
  }
  const topic = (ctx && ctx.topic) || "your topic";
  return "Offline study prompts for " + topic + " (these are study prompts, not AI-generated questions):\n" +
    "1. Define the key terms of " + topic + " in your own words.\n" +
    "2. Give one example and one non-example, and say why.\n" +
    "3. Compare the two ideas students mix up most in " + topic + ".\n" +
    "4. Explain why the main process in " + topic + " happens, step by step.\n" +
    "5. Apply it: invent a real-life situation and solve it using " + topic + ".\n" +
    "For AI-written MCQ with answers, add your own free Gemini key and use Manage → AI quiz generator.";
}
function offlineStudyPlan(ctx) {
  const weak = (ctx && ctx.weakTopics) || [];
  if (!weak.length) {
    return "Study plan (offline tutor)\nNo weak topics recorded yet. Take one quiz in Exam mode, then come back — " +
      "the questions you miss will become your plan. Until then: Review mode for one unit, then a timed retake.";
  }
  return "Study plan (offline tutor)\nYour weak topics, most missed first:\n" +
    weak.map(function (w, i) { return (i + 1) + ". " + w.text + " (missed " + w.count + "×)"; }).join("\n") +
    "\n\nDay 1: Review mode on these questions only — flip, say the reason out loud, mark Know / Don't know.\n" +
    "Day 2: Retake only missed, timed. Read every explanation, even for ones you now get right.\n" +
    "Day 3: Full quiz in Exam mode. Aim to beat your best score, then copy answers to pika for marking together.";
}
function offlineTutorAnswer(action, ctx) {
  ctx = ctx || {};
  if (action === "hint") return offlineHint(ctx.question, ctx.quiz);
  if (action === "explain" || action === "missed") return offlineExplain(ctx.question, ctx.quiz, ctx.entry);
  if (action === "mark") {
    if (!ctx.question || ctx.question.type !== "short") return "Open a short-answer question or result, then ask me to mark it.";
    return offlineMarkShort(ctx.question, ctx.entry && ctx.entry.answer).text;
  }
  if (action === "practice") return offlinePractice(ctx);
  if (action === "plan") return offlineStudyPlan(ctx);
  if (ctx.question) return offlineExplain(ctx.question, ctx.quiz, ctx.entry) +
    "\n\n(Offline tutor: I answer from this site's own explanations. Add your own AI key below for free chat with a live model.)";
  return "I am the offline tutor — I use this site's own explanations, model answers and your weak topics, with no AI model and no internet.\n" +
    "Try a quick action above, or open a quiz/result first so I know which question you mean.\n" +
    "For free chat with a live AI model, add your own free Gemini key in AI settings below. Your key stays in this browser only.";
}
function aiContextText(ctx) {
  if (!ctx) return "";
  const lines = [];
  if (ctx.quiz) lines.push("Quiz: " + ctx.quiz.subject + " · " + ctx.quiz.title + " · " + ctx.quiz.unit +
    " · Grade " + ctx.quiz.grade + " · " + ctx.quiz.category);
  if (ctx.question) {
    lines.push("Question: " + ctx.question.text);
    if (ctx.question.type === "mcq") {
      lines.push("Options: " + ctx.question.options.map(function (o, i) { return LETTERS[i] + ". " + o; }).join(" | "));
      lines.push("Correct: " + ctx.question.correct + " — " + ctx.question.explanation);
    } else lines.push("Model answer: " + ctx.question.modelAnswer);
  }
  if (ctx.entry && ctx.entry.answer) lines.push("Student answer: " + ctx.entry.answer);
  if (ctx.attempt) lines.push("Result: " + ctx.attempt.points + "/" + ctx.attempt.total + " (" + ctx.attempt.percent + "%)");
  if (ctx.weakTopics && ctx.weakTopics.length)
    lines.push("Weak topics: " + ctx.weakTopics.map(function (w) { return w.text; }).join("; "));
  return lines.join("\n");
}
function buildAiPrompt(action, ctx, userText) {
  const base = "You are a kind, clear tutor for an Ethiopian secondary-school student (Grades 9-12). " +
    "Use simple English, short steps, and the textbook idea. Never invent exam-board rules. " +
    "Label scores as marking assistance, not a final mark.\n\nContext:\n" + aiContextText(ctx) + "\n\n";
  const asks = {
    hint: "Give a hint only. Do NOT reveal or name the correct answer. Guide the student to eliminate options / plan points.",
    explain: "Explain this question step by step: why the correct answer is correct and why each other option is wrong (or, for short answer, the key ideas).",
    missed: "Explain why the student missed this: their trap, the correct idea, and a memory rule so they do not miss it again.",
    mark: "Mark the student's short answer against the model answer. Give a suggested score out of 1 (0, 0.5 or 1), key ideas found, key ideas missing, and a corrected version in simple English. Say this is marking assistance, not a final mark.",
    practice: "Make 5 new practice questions on this topic (mix MCQ with A-D options and short answer), with answers and short explanations at the end, separated so the student can try first.",
    plan: "Make a short 3-day study plan from the weak topics and result. Specific, realistic, 30-45 minutes a day."
  };
  return base + (asks[action] || ("Answer the student's message helpfully.\nStudent: " + String(userText || "")));
}
function parseAiQuizJson(text, meta) {
  meta = meta || {};
  let raw = String(text || "").trim()
    .replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
  if (start >= 0 && end > start) raw = raw.slice(start, end + 1);
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch (e) { return { quiz: null, errors: ["AI did not return valid JSON: " + e.message] }; }
  const candidate = Array.isArray(parsed) ? { questions: parsed } : (parsed.quiz || parsed);
  const merged = Object.assign({}, candidate, {
    title: meta.title || candidate.title, subject: meta.subject || candidate.subject,
    grade: meta.grade || candidate.grade, category: meta.category || candidate.category,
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
  module.exports = { CATEGORIES, SUBJECTS, GRADES, validateQuiz, scoreAttempt, filterQuizzes, keywordCheck, dashboardStats, normalizeQuiz, stripSecrets, buildExportPayload, offlineTutorAnswer, offlineMarkShort, offlineHint, buildAiPrompt, parseAiQuizJson, extractGeminiText, extractOpenAiText, aiErrorMessage };
}

/* ---------- Browser app ---------- */
if (typeof document !== "undefined") {
const $app = document.getElementById("app");
let view = "dashboard";
let filters = { category: "All", subject: "All", grade: "All", search: "", sort: "subject" };
let session = null;       // exam/practice/entrance session
let review = null;        // review-mode session
let setup = null;         // {quiz, mode, minutes, penalty}
let draft = null;         // manage editor draft
let manageMsg = "";
let timerId = null;

function loadJSON(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; }
  catch (e) { return fallback; }
}
function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
const loadAttempts = function () { const a = loadJSON(ATTEMPTS_KEY, []); return Array.isArray(a) ? a : []; };
const loadCustom = function () { const a = loadJSON(CUSTOM_KEY, []); return Array.isArray(a) ? a.map(function (q) { return normalizeQuiz(q, "custom"); }) : []; };
function allQuizzes() {
  const defaults = (typeof QUIZZES !== "undefined" ? QUIZZES : []).map(function (q) { return normalizeQuiz(q, "default"); });
  return defaults.concat(loadCustom());
}
function findQuiz(id) { return allQuizzes().find(function (q) { return String(q.id) === String(id); }); }
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
function setNav() {
  document.querySelectorAll("[data-nav]").forEach(function (b) {
    b.classList.toggle("active", b.getAttribute("data-nav") === view);
  });
}
function go(next) { if (next !== "ai") { stopTimer(); session = null; review = null; } view = next; render(); window.scrollTo(0, 0); }
function badges(q) {
  return '<div class="badges"><span class="badge cat">' + esc(q.category) + '</span>' +
    '<span class="badge">' + esc(q.subject) + '</span><span class="badge">Grade ' + esc(q.grade) + '</span>' +
    '<span class="badge ' + (q.source === "default" ? "default" : "custom") + '">' +
    (q.source === "default" ? "Default · locked" : "My quiz") + "</span>" +
    q.tags.filter(function (t) { return t !== q.category; }).map(function (t) {
      return '<span class="badge">' + esc(t) + "</span>"; }).join("") + "</div>";
}
function quizCard(q, attempts) {
  const mcq = q.questions.filter(function (x) { return x.type === "mcq"; }).length;
  const best = bestForQuiz(q.id, attempts);
  const mine = attempts.filter(function (a) { return String(a.quizId) === String(q.id); }).length;
  return '<article class="card quiz-card">' + badges(q) + "<h3>" + esc(q.title) + "</h3>" +
    '<p class="muted">' + esc(q.unit) + " · " + q.questions.length + " questions (" + mcq + " MCQ" +
    (q.questions.length - mcq ? " + " + (q.questions.length - mcq) + " short" : "") + ")<br>" +
    mine + (mine === 1 ? " attempt" : " attempts") + (best ? " · Best " + best.percent + "%" : " · Not attempted yet") + "</p>" +
    '<div class="card-actions"><button class="btn primary" data-action="setup" data-id="' + esc(q.id) + '">Start</button>' +
    '<button class="btn" data-action="quick-review" data-id="' + esc(q.id) + '">Review</button>' +
    '<button class="btn" data-action="duplicate" data-id="' + esc(q.id) + '">Duplicate</button></div></article>';
}
function categoryCounts(quizzes) {
  const c = {}; CATEGORIES.forEach(function (cat) {
    c[cat] = quizzes.filter(function (q) { return q.category === cat || q.tags.includes(cat); }).length;
  }); return c;
}

/* ----- Dashboard ----- */
function renderDashboard() {
  const quizzes = allQuizzes(), attempts = loadAttempts(), s = dashboardStats(quizzes, attempts);
  const counts = categoryCounts(quizzes);
  const suggestions = quizzes.filter(function (q) { return !bestForQuiz(q.id, attempts); }).slice(0, 3);
  const retry = quizzes.map(function (q) { return { q: q, best: bestForQuiz(q.id, attempts) }; })
    .filter(function (x) { return x.best && x.best.percent < 85; })
    .sort(function (a, b) { return a.best.percent - b.best.percent; }).slice(0, 3);
  $app.innerHTML =
    '<section class="hero"><h1>Exam, Exercise, Review & Entrance</h1>' +
    "<p>All your quizzes in one organised place. Pick a category, choose a mode — Exam, Practice, Review or Entrance — and get marking assistance instantly.</p>" +
    '<div class="toolbar"><button class="btn primary" data-nav="library">Open library</button>' +
    '<button class="btn" data-nav="manage">Add / manage quizzes</button>' +
    '<button class="btn" data-nav="ai">✨ AI Tutor</button></div></section>' +
    '<section class="stats" aria-label="Your progress">' +
    [["Quizzes", s.totalQuizzes], ["Questions", s.totalQ], ["Attempts", s.attempts],
     ["Average", s.avg == null ? "—" : s.avg + "%"], ["Best", s.best == null ? "—" : s.best + "%"],
     ["Day streak", s.streak]].map(function (x) {
      return '<div class="stat"><strong>' + x[1] + "</strong><span>" + x[0] + "</span></div>"; }).join("") + "</section>" +
    '<section class="card"><h2>Categories</h2><div class="filter-row">' +
    CATEGORIES.map(function (cat) {
      return '<button class="chip" data-action="cat" data-cat="' + cat + '">' + cat + " (" + counts[cat] + ")</button>";
    }).join("") + "</div>" +
    (counts.Entrance === 0 ? '<p class="muted">No Entrance quizzes yet — add one in Manage, or ask pika to add a verified set. Same for any empty category: the shelf is ready, nothing is invented.</p>' : "") +
    "</section>" +
    '<section class="card" style="margin-top:16px"><h2>Weak topics</h2>' +
    (s.weakTopics.length ? "<ul>" + s.weakTopics.map(function (w) {
        return "<li>" + esc(w.text) + ' <span class="muted">(missed ' + w.count + "×)</span></li>"; }).join("") + "</ul>"
      : '<p class="muted">No weak topics yet. Finish a quiz and the questions you miss will collect here.</p>') + "</section>" +
    (s.last ? '<section class="card" style="margin-top:16px"><h2>Last attempt</h2><p>' +
      esc(s.last.subject) + " · " + esc(s.last.quizTitle) + " — <strong>" + s.last.percent + "%</strong> · " +
      fmtDate(s.last.date) + '</p><button class="btn" data-nav="history">See history</button></section>' : "") +
    "<h2 style='margin-top:24px'>" + (retry.length ? "Retake to improve" : "Start here") + "</h2>" +
    '<section class="grid">' +
    (retry.length ? retry.map(function (x) { return quizCard(x.q, attempts); }).join("")
      : suggestions.map(function (q) { return quizCard(q, attempts); }).join("") ||
        '<div class="card empty">Every quiz attempted. Add a new set in Manage.</div>') + "</section>";
}

/* ----- Library ----- */
function chipRow(label, values, key, counts) {
  return '<div class="filter-row"><strong>' + label + "</strong>" + values.map(function (v) {
    const n = counts && counts[v] != null ? " (" + counts[v] + ")" : "";
    return '<button class="chip' + (filters[key] === v ? " active" : "") + '" data-action="filter" data-key="' +
      key + '" data-value="' + esc(v) + '">' + esc(v) + n + "</button>";
  }).join("") + "</div>";
}
function renderLibrary() {
  const quizzes = allQuizzes(), attempts = loadAttempts();
  const shown = filterQuizzes(quizzes, filters, attempts);
  const emptyCat = filters.category !== "All" && !shown.length;
  $app.innerHTML = '<section class="hero"><h1>Quiz library</h1><p>Filter by category, subject and grade. ' +
    "Default quizzes are locked and verified; your own quizzes are labelled “My quiz”.</p></section>" +
    '<section class="filters" aria-label="Filters">' +
    chipRow("Category", ["All"].concat(CATEGORIES), "category", categoryCounts(quizzes)) +
    chipRow("Subject", ["All"].concat(SUBJECTS), "subject") +
    chipRow("Grade", ["All"].concat(GRADES), "grade") +
    '<div class="form-grid"><div class="field"><label for="search">Search</label>' +
    '<input id="search" type="search" placeholder="Cells, Solutions, Unit 2…" value="' + esc(filters.search) + '"></div>' +
    '<div class="field"><label for="sort">Sort by</label><select id="sort">' +
    [["subject", "Subject"], ["grade", "Grade"], ["newest", "Newest"], ["best", "Best score"]].map(function (o) {
      return '<option value="' + o[0] + '"' + (filters.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
    }).join("") + "</select></div></div>" +
    '<div class="toolbar"><span class="muted">' + shown.length + " of " + quizzes.length + ' quizzes</span><span class="spacer"></span>' +
    '<button class="btn" data-action="clear-filters">Clear filters</button></div></section>' +
    (shown.length ? '<section class="grid">' + shown.map(function (q) { return quizCard(q, attempts); }).join("") + "</section>"
      : '<section class="card empty"><h2>' + (emptyCat ? "No " + esc(filters.category) + " quizzes yet" : "Nothing matches") + "</h2>" +
        "<p>" + (emptyCat
          ? "Add one in Manage, import a verified JSON set, or ask pika to add a verified set. Nothing here is invented or labelled official without a source."
          : "Try clearing a filter or changing your search.") + '</p><div class="toolbar" style="justify-content:center">' +
        '<button class="btn primary" data-nav="manage">Go to Manage</button>' +
        '<button class="btn" data-action="clear-filters">Clear filters</button></div></section>');
  const search = document.getElementById("search");
  search.addEventListener("input", function () {
    filters.search = search.value;
    const pos = search.selectionStart; renderLibrary();
    const again = document.getElementById("search"); again.focus(); again.setSelectionRange(pos, pos);
  });
  document.getElementById("sort").addEventListener("change", function (e) { filters.sort = e.target.value; renderLibrary(); });
}

/* ----- Setup + modes ----- */
function renderSetup() {
  const q = setup.quiz;
  const mcqCount = q.questions.filter(function (x) { return x.type === "mcq"; }).length;
  $app.innerHTML = '<section class="card">' + badges(q) + "<h1>" + esc(q.subject) + " · " + esc(q.title) + "</h1>" +
    '<p class="muted">' + esc(q.unit) + " · " + q.questions.length + " questions (" + mcqCount + " MCQ)</p>" +
    "<h2>Choose a mode</h2><div class='mode-grid'>" +
    Object.keys(MODES).map(function (m) {
      const disabled = m === "entrance" && mcqCount === 0;
      return '<button class="mode-card' + (setup.mode === m ? " selected" : "") + '" data-action="mode" data-mode="' + m + '"' +
        (disabled ? " disabled" : "") + "><strong>" + MODES[m].label + "</strong>" + MODES[m].help +
        (disabled ? "<br>No MCQ in this quiz." : "") + "</button>";
    }).join("") + "</div>" +
    (setup.mode !== "review" ?
      '<div class="form-grid"><div class="field"><label for="minutes">Time limit</label><select id="minutes">' +
      [10, 15, 20, 30, 0].map(function (m) {
        return '<option value="' + m + '"' + (setup.minutes === m ? " selected" : "") + ">" +
          (m ? m + " minutes" : "Untimed") + "</option>"; }).join("") + "</select></div>" +
      (setup.mode === "entrance" ?
        '<div class="field"><label for="penalty">Negative marking</label><select id="penalty">' +
        '<option value="0"' + (setup.penalty === 0 ? " selected" : "") + ">Off (0)</option>" +
        '<option value="0.25"' + (setup.penalty === 0.25 ? " selected" : "") + ">−0.25 per wrong answer</option></select></div>" : "") +
      "</div>" : "") +
    '<div class="toolbar"><button class="btn primary" data-action="begin">Begin ' + MODES[setup.mode].label + "</button>" +
    '<button class="btn" data-nav="library">Back to library</button></div>' +
    '<p class="muted">Keyboard: A–D or 1–4 to answer, ← → to move, F to flag.</p></section>';
}
function beginSession(quiz, questions, mode, minutes, penalty, retakeMissed) {
  stopTimer();
  if (mode === "review") {
    review = { quiz, questions, index: 0, flipped: false, marks: questions.map(function () { return ""; }) };
    view = "review"; render(); return;
  }
  session = { quiz, questions, mode, minutes, penalty: penalty || 0, retakeMissed: !!retakeMissed,
    index: 0, answers: questions.map(function () { return { answer: "", selfMark: "" }; }),
    flags: questions.map(function () { return false; }), checked: questions.map(function () { return false; }),
    startedAt: Date.now(), secondsLeft: minutes ? minutes * 60 : null };
  view = "exam"; render();
  timerId = setInterval(function () {
    if (!session) return stopTimer();
    if (session.secondsLeft != null) {
      session.secondsLeft--;
      const el = document.getElementById("timer");
      if (el) { el.textContent = fmtTime(session.secondsLeft); el.classList.toggle("low", session.secondsLeft < 60); }
      if (session.secondsLeft <= 0) submitSession(true);
    }
  }, 1000);
}
function renderExam() {
  const s = session, q = s.questions[s.index], e = s.answers[s.index];
  const answered = s.questions.filter(function (x, i) { return isAnswered(x, s.answers[i]); }).length;
  let body = "";
  if (q.type === "mcq") {
    body = '<div class="options" role="radiogroup" aria-label="Answer choices">' + q.options.map(function (opt, i) {
      const letter = LETTERS[i];
      let cls = "option" + (e.answer === letter ? " selected" : "");
      if (s.mode === "practice" && s.checked[s.index]) {
        if (letter === q.correct) cls += " correct";
        else if (e.answer === letter) cls += " wrong";
      }
      return '<button class="' + cls + '" data-action="answer" data-letter="' + letter + '" aria-checked="' +
        (e.answer === letter) + '"><span class="letter">' + letter + "</span><span>" + esc(opt) + "</span></button>";
    }).join("") + "</div>";
    if (s.mode === "practice") {
      body += s.checked[s.index]
        ? '<div class="explain' + (e.answer === q.correct ? "" : " bad") + '"><strong>' +
          (e.answer === q.correct ? "Correct. " : "Not quite — correct answer is " + q.correct + ". ") +
          "</strong>" + esc(q.explanation) + "</div>"
        : '<button class="btn" data-action="check"' + (e.answer ? "" : " disabled") + ">Check answer</button>";
    }
  } else {
    body = '<div class="field"><label for="short-answer">Your answer</label>' +
      '<textarea id="short-answer" placeholder="Write in your own words…">' + esc(e.answer) + "</textarea></div>";
    if (s.mode === "practice") {
      body += s.checked[s.index]
        ? '<div class="explain"><strong>Model answer:</strong> ' + esc(q.modelAnswer) + keywordHtml(q, e) + "</div>"
        : '<button class="btn" data-action="check">Show model answer + keyword check</button>';
    }
  }
  $app.innerHTML = '<section class="card"><div class="exam-head"><div>' + badges(s.quiz) +
    "<h1>" + esc(s.quiz.title) + " — " + MODES[s.mode].label + (s.retakeMissed ? " (missed retake)" : "") + "</h1>" +
    '<p class="muted">Question ' + (s.index + 1) + " of " + s.questions.length + " · " + answered + " answered" +
    (s.mode === "entrance" && s.penalty ? " · −" + s.penalty + " per wrong" : "") + "</p></div>" +
    (s.secondsLeft != null ? '<div class="timer" id="timer" aria-label="Time left">' + fmtTime(s.secondsLeft) + "</div>"
      : '<div class="timer">Untimed</div>') + "</div>" +
    '<div class="progress" aria-hidden="true"><i style="width:' + Math.round(answered / s.questions.length * 100) + '%"></i></div>' +
    '<nav class="navigator" aria-label="Question navigator">' + s.questions.map(function (x, i) {
      return '<button class="nav-q' + (isAnswered(x, s.answers[i]) ? " answered" : "") +
        (i === s.index ? " current" : "") + (s.flags[i] ? " flagged" : "") +
        '" data-action="goto" data-index="' + i + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("") + "</nav>" +
    "<h2>" + esc(q.text) + "</h2>" + body +
    '<div class="toolbar"><button class="btn" data-action="prev"' + (s.index === 0 ? " disabled" : "") + ">← Previous</button>" +
    '<button class="btn" data-action="flag">' + (s.flags[s.index] ? "⚑ Flagged" : "⚑ Flag for review") + "</button>" +
    '<span class="spacer"></span>' +
    (s.index < s.questions.length - 1
      ? '<button class="btn primary" data-action="next">Next →</button>'
      : '<button class="btn good" data-action="submit">Submit</button>') +
    '<button class="btn" data-action="submit">Submit now</button>' +
    '<button class="btn" data-nav="ai">✨ Ask AI Tutor</button></div></section>';
  const ta = document.getElementById("short-answer");
  if (ta) ta.addEventListener("input", function () { s.answers[s.index].answer = ta.value; });
}
function keywordHtml(q, e) {
  const checks = keywordCheck(q.modelAnswer, e.answer);
  return '<p><strong>Keyword assistance</strong> <span class="muted">(assistance, not a final mark)</span><br>' +
    checks.map(function (c) {
      return '<span class="kw ' + (c.found ? "found" : "missing") + '">' + (c.found ? "✓ " : "✗ ") + esc(c.keyword) + "</span>";
    }).join("") + "</p>";
}
function submitSession(auto) {
  if (!session) return;
  const s = session;
  const unanswered = s.questions.filter(function (q, i) { return !isAnswered(q, s.answers[i]); }).length;
  if (!auto && unanswered && !window.confirm(unanswered + " question(s) unanswered. Submit anyway?")) return;
  stopTimer();
  const score = scoreAttempt(s.questions, s.answers, s.penalty);
  const attempt = {
    id: "a" + Date.now(), quizId: s.quiz.id, quizTitle: s.quiz.title, subject: s.quiz.subject,
    unit: s.quiz.unit, category: s.quiz.category, grade: s.quiz.grade, mode: s.mode, penalty: s.penalty,
    date: new Date().toISOString(), timeLimitMinutes: s.minutes,
    timeTakenSeconds: Math.round((Date.now() - s.startedAt) / 1000), autoSubmitted: !!auto,
    retakeMissed: s.retakeMissed, answers: s.answers, questions: s.questions,
    missedTexts: s.questions.filter(function (q, i) { return isMissed(q, s.answers[i]); })
      .map(function (q) { return q.text; }),
    points: score.points, total: score.total, percent: score.percent
  };
  const attempts = loadAttempts(); attempts.unshift(attempt); saveJSON(ATTEMPTS_KEY, attempts);
  const quiz = s.quiz, questions = s.questions; session = null;
  view = "results"; renderResults(quiz, questions, attempt);
}
function sectionSummary(quiz, questions, attempt) {
  const groups = {};
  questions.forEach(function (q, i) {
    const key = q.section || quiz.subject + " · " + quiz.unit;
    groups[key] = groups[key] || { correct: 0, total: 0 };
    if (q.type === "mcq") { groups[key].total++; if ((attempt.answers[i] || {}).answer === q.correct) groups[key].correct++; }
  });
  return Object.keys(groups).filter(function (k) { return groups[k].total; }).map(function (k) {
    return "<li>" + esc(k) + ": " + groups[k].correct + "/" + groups[k].total + "</li>"; }).join("");
}
function renderResults(quiz, questions, attempt) {
  const score = scoreAttempt(questions, attempt.answers, attempt.penalty || 0);
  attempt.points = score.points; attempt.total = score.total; attempt.percent = score.percent;
  attempt.missedTexts = questions.filter(function (q, i) { return isMissed(q, attempt.answers[i]); })
    .map(function (q) { return q.text; });
  const attempts = loadAttempts();
  const ix = attempts.findIndex(function (a) { return a.id === attempt.id; });
  if (ix >= 0) { attempts[ix] = attempt; saveJSON(ATTEMPTS_KEY, attempts); }
  const missed = questions.map(function (q, i) { return isMissed(q, attempt.answers[i]) ? i : -1; })
    .filter(function (i) { return i >= 0; });
  $app.innerHTML = '<section class="card"><p class="muted">' + esc(quiz.subject) + " · " + esc(quiz.unit) +
    " · " + MODES[attempt.mode || "exam"].label + "</p><h1>" + esc(quiz.title) + " — results</h1>" +
    '<p class="score-big">' + score.points + "/" + score.total + " · " + score.percent + "%</p>" +
    "<p>MCQ " + score.mcqCorrect + "/" + score.mcqTotal +
    (score.shortTotal ? " · Short-answer self-mark " + score.shortPoints + "/" + score.shortTotal : "") +
    (attempt.penalty ? " · Negative marking −" + attempt.penalty + " × " + score.mcqWrong + " wrong" : "") +
    "<br>Time taken " + fmtTime(attempt.timeTakenSeconds) + (attempt.autoSubmitted ? " · Time ran out, submitted for you." : "") + "</p>" +
    (attempt.mode === "entrance" ? "<h3>Section summary</h3><ul>" + sectionSummary(quiz, questions, attempt) + "</ul>" : "") +
    '<div class="toolbar"><button class="btn primary" data-action="retake" data-id="' + esc(quiz.id) + '">Retake quiz</button>' +
    (missed.length ? '<button class="btn" data-action="retake-missed">Retake only missed (' + missed.length + ")</button>" : "") +
    '<button class="btn" data-action="copy">Copy answers for pika</button>' +
    '<button class="btn" data-nav="ai">✨ AI Tutor</button>' +
    '<button class="btn" data-nav="library">Library</button><button class="btn" data-nav="history">History</button></div>' +
    '<p id="copy-msg" class="muted" role="status"></p></section>' +
    (missed.length ? '<section class="card" style="margin-top:16px"><h2>Weak topics — review these</h2><ul>' +
      missed.map(function (i) { return "<li>" + esc(questions[i].text) + "</li>"; }).join("") + "</ul></section>" : "") +
    questions.map(function (q, i) {
      const e = attempt.answers[i] || {};
      if (q.type === "mcq") {
        const ok = e.answer === q.correct;
        return '<article class="card" style="margin-top:14px"><h3>' + (i + 1) + ". " + esc(q.text) + "</h3>" +
          "<p>Your answer: <strong>" + (e.answer ? e.answer + ". " + esc(q.options[LETTERS.indexOf(e.answer)]) : "— blank") +
          "</strong><br>Correct: <strong>" + q.correct + ". " + esc(q.options[LETTERS.indexOf(q.correct)]) + "</strong></p>" +
          '<div class="explain' + (ok ? "" : " bad") + '">' + esc(q.explanation) + "</div>" +
          (ok ? "" : '<div class="toolbar"><button class="btn" data-ai-action="explain-missed" data-index="' + i + '">✨ Ask AI why I missed this</button></div>') +
          (aiMarkFeedback[i] ? '<div class="explain ai-feedback">' + esc(aiMarkFeedback[i]) + "</div>" : "") + "</article>";
      }
      return '<article class="card" style="margin-top:14px"><h3>' + (i + 1) + ". " + esc(q.text) + "</h3>" +
        "<p><strong>Your answer:</strong> " + esc(e.answer || "— blank") + "</p>" +
        '<div class="explain"><strong>Model answer:</strong> ' + esc(q.modelAnswer) + keywordHtml(q, e) + "</div>" +
        '<div class="toolbar" aria-label="Self mark">' +
        [["got", "Got it (1)"], ["partly", "Partly (½)"], ["missed", "Missed (0)"]].map(function (m) {
          return '<button class="chip' + (e.selfMark === m[0] ? " active" : "") +
            '" data-action="selfmark" data-index="' + i + '" data-mark="' + m[0] + '">' + m[1] + "</button>";
        }).join("") + '<button class="chip" data-ai-action="mark-short" data-index="' + i + '">✨ Ask AI to mark</button></div>' +
        (aiMarkFeedback[i] ? '<div class="explain ai-feedback">' + esc(aiMarkFeedback[i]) + "</div>" : "") + "</article>";
    }).join("");
  $app.dataset.quizId = quiz.id;
  window._lastResult = { quiz: quiz, questions: questions, attempt: attempt, missed: missed };
}
function copyForPika() {
  const r = window._lastResult; if (!r) return;
  const score = scoreAttempt(r.questions, r.attempt.answers, r.attempt.penalty || 0);
  const lines = ["Mister's exam answers — " + r.quiz.subject + " · " + r.quiz.title + " (" + r.quiz.unit + ")",
    "Mode: " + (r.attempt.mode || "exam") + " · Score: " + score.points + "/" + score.total + " (" + score.percent +
    "%) · Time: " + fmtTime(r.attempt.timeTakenSeconds), ""];
  r.questions.forEach(function (q, i) {
    const e = r.attempt.answers[i] || {};
    lines.push((i + 1) + ". " + q.text);
    if (q.type === "mcq") lines.push("   Mine: " + (e.answer || "blank") + " · Correct: " + q.correct);
    else { lines.push("   Mine: " + (e.answer || "blank")); lines.push("   Model: " + q.modelAnswer);
      lines.push("   Self-mark: " + (e.selfMark || "unmarked")); }
  });
  const text = lines.join("\n");
  const done = function () { const m = document.getElementById("copy-msg"); if (m) m.textContent = "Copied — paste it to pika for marking together."; };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
  else { fallbackCopy(text); done(); }
}
function fallbackCopy(text) {
  const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
  ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove();
}

/* ----- Review mode ----- */
function renderReview() {
  const r = review, q = r.questions[r.index];
  const known = r.marks.filter(function (m) { return m === "know"; }).length;
  const done = r.marks.filter(Boolean).length;
  if (r.index >= r.questions.length) {
    $app.innerHTML = '<section class="card empty"><h1>Review finished</h1><p class="score-big">' +
      known + "/" + r.questions.length + " known</p><p>" + (r.questions.length - known) +
      ' to revise again.</p><div class="toolbar" style="justify-content:center">' +
      '<button class="btn primary" data-action="review-again">Review again</button>' +
      '<button class="btn" data-nav="library">Library</button></div></section>';
    return;
  }
  const answer = q.type === "mcq"
    ? "<strong>" + q.correct + ". " + esc(q.options[LETTERS.indexOf(q.correct)]) + "</strong><p>" + esc(q.explanation) + "</p>"
    : "<strong>Model answer:</strong> " + esc(q.modelAnswer);
  $app.innerHTML = '<section class="card flip"><p class="muted">' + esc(r.quiz.title) + " · Review · Card " +
    (r.index + 1) + " of " + r.questions.length + " · " + done + " marked · " + known + " known</p>" +
    '<div class="progress"><i style="width:' + Math.round(done / r.questions.length * 100) + '%"></i></div>' +
    "<h2>" + esc(q.text) + "</h2>" +
    (q.type === "mcq" ? "<ol type='A'>" + q.options.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ol>" : "") +
    (r.flipped ? '<div class="explain">' + answer + "</div>" +
      '<div class="toolbar"><button class="btn good" data-action="know">✓ I know this</button>' +
      '<button class="btn danger" data-action="dontknow">✗ Don\'t know yet</button></div>'
      : '<div class="toolbar"><button class="btn primary" data-action="flip">Flip — show answer</button>' +
        '<button class="btn" data-nav="ai">✨ Ask AI Tutor</button></div>') +
    '<div class="toolbar"><button class="btn" data-action="review-prev"' + (r.index === 0 ? " disabled" : "") +
    '>← Previous</button><button class="btn" data-nav="library">Exit review</button></div></section>';
}

/* ----- Manage ----- */
function blankQuestion(type) {
  return type === "short"
    ? { type: "short", text: "", modelAnswer: "" }
    : { type: "mcq", text: "", options: ["", "", "", ""], correct: "A", explanation: "" };
}
function newDraft() {
  return { id: null, title: "", subject: "Biology", grade: "9", category: "Exercise",
    unit: "", tags: [], questions: [blankQuestion("mcq")] };
}
function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
}
function renderManage() {
  const quizzes = allQuizzes();
  if (!draft) draft = newDraft();
  const d = draft;
  const sel = function (id, values, value) {
    return '<select id="' + id + '">' + values.map(function (v) {
      return '<option' + (String(v) === String(value) ? " selected" : "") + ">" + esc(v) + "</option>";
    }).join("") + "</select>";
  };
  $app.innerHTML = '<section class="hero"><h1>Manage quizzes</h1><p>Add your own Exam, Exercise, Review, ' +
    "Entrance or MCQ sets. They save in this browser and appear in the library immediately. Default quizzes stay locked — duplicate one to edit your copy.</p></section>" +
    (manageMsg ? '<p class="' + (manageMsg.startsWith("Error") ? "error" : "success") + '">' + esc(manageMsg) + "</p>" : "") +
    '<section class="card"><h2>All quizzes (' + quizzes.length + ")</h2>" +
    quizzes.map(function (q) {
      return '<div class="toolbar">' + badges(q) + "<strong>" + esc(q.title) + "</strong><span class='muted'>" +
        q.questions.length + " Qs</span><span class='spacer'></span>" +
        '<button class="btn" data-action="duplicate" data-id="' + esc(q.id) + '">Duplicate</button>' +
        '<button class="btn" data-action="export-one" data-id="' + esc(q.id) + '">Export</button>' +
        (q.source === "custom"
          ? '<button class="btn" data-action="edit" data-id="' + esc(q.id) + '">Edit</button>' +
            '<button class="btn danger" data-action="delete" data-id="' + esc(q.id) + '">Delete</button>'
          : '<span class="muted">Locked</span>') + "</div>";
    }).join("") +
    '<div class="toolbar"><button class="btn" data-action="export-all">Export my quizzes (JSON)</button>' +
    '<button class="btn" data-action="export-attempts">Export attempts/history</button>' +
    '<button class="btn danger" data-action="reset-custom">Reset my quizzes</button></div></section>' +
    aiGeneratorHtml() +
    '<section class="card" style="margin-top:16px"><h2>Import quizzes</h2>' +
    '<p class="muted">Paste JSON (one quiz, a list, or {"quizzes":[...]}) or choose a file. Every question is validated; bad sets are rejected with the reason.</p>' +
    '<div class="field"><label for="import-text">Paste JSON</label><textarea id="import-text" placeholder=\'{"title":"…","subject":"Biology","grade":"9","category":"Entrance","unit":"…","questions":[…]}\'></textarea></div>' +
    '<div class="toolbar"><button class="btn primary" data-action="import-paste">Import pasted JSON</button>' +
    '<label class="btn">Import file <input id="import-file" type="file" accept=".json,application/json" hidden></label></div></section>' +
    '<section class="card" style="margin-top:16px"><h2>' + (d.id ? "Edit my quiz" : "Add a quiz") + "</h2>" +
    '<div class="form-grid">' +
    '<div class="field"><label>Title</label><input id="f-title" value="' + esc(d.title) + '"></div>' +
    '<div class="field"><label>Category</label>' + sel("f-category", CATEGORIES, d.category) + "</div>" +
    '<div class="field"><label>Subject</label>' + sel("f-subject", SUBJECTS, d.subject) + "</div>" +
    '<div class="field"><label>Grade</label>' + sel("f-grade", GRADES, d.grade) + "</div>" +
    '<div class="field"><label>Unit</label><input id="f-unit" value="' + esc(d.unit) + '" placeholder="Grade 11 Unit 1"></div>' +
    '<div class="field"><label>Tags (comma separated)</label><input id="f-tags" value="' + esc(d.tags.join(", ")) + '"></div></div>' +
    d.questions.map(function (q, i) {
      return '<div class="q-editor" data-q="' + i + '"><div class="toolbar"><strong>Question ' + (i + 1) + "</strong>" +
        '<select class="q-type" aria-label="Question type"><option value="mcq"' + (q.type === "mcq" ? " selected" : "") +
        '>MCQ</option><option value="short"' + (q.type === "short" ? " selected" : "") + ">Short answer</option></select>" +
        '<span class="spacer"></span><button class="btn danger" data-action="remove-q" data-index="' + i + '">Remove</button></div>' +
        '<div class="field"><label>Question text</label><textarea class="q-text">' + esc(q.text) + "</textarea></div>" +
        (q.type === "mcq"
          ? LETTERS.map(function (letter, oi) {
              return '<div class="field"><label>Option ' + letter + '</label><input class="q-opt" value="' +
                esc(q.options[oi] || "") + '"></div>'; }).join("") +
            '<div class="form-grid"><div class="field"><label>Correct</label><select class="q-correct">' +
            LETTERS.map(function (l) { return "<option" + (q.correct === l ? " selected" : "") + ">" + l + "</option>"; }).join("") +
            '</select></div><div class="field"><label>Section (optional, for Entrance summary)</label>' +
            '<input class="q-section" value="' + esc(q.section || "") + '"></div></div>' +
            '<div class="field"><label>Explanation</label><textarea class="q-explain">' + esc(q.explanation || "") + "</textarea></div>"
          : '<div class="field"><label>Model answer</label><textarea class="q-model">' + esc(q.modelAnswer || "") + "</textarea></div>") +
        "</div>";
    }).join("") +
    '<div class="toolbar"><button class="btn" data-action="add-q" data-type="mcq">+ MCQ question</button>' +
    '<button class="btn" data-action="add-q" data-type="short">+ Short question</button><span class="spacer"></span>' +
    '<button class="btn" data-action="new-draft">Clear form</button>' +
    '<button class="btn primary" data-action="save-quiz">Save quiz</button></div></section>';
  document.getElementById("import-file").addEventListener("change", function (e) {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(function (text) { importQuizzes(text); });
  });
  $app.querySelectorAll(".q-type").forEach(function (select, i) {
    select.addEventListener("change", function () {
      syncDraft(); const old = draft.questions[i];
      draft.questions[i] = Object.assign(blankQuestion(select.value), { text: old.text });
      renderManage();
    });
  });
}
function syncDraft() {
  if (!document.getElementById("f-title")) return;
  draft.title = document.getElementById("f-title").value;
  draft.category = document.getElementById("f-category").value;
  draft.subject = document.getElementById("f-subject").value;
  draft.grade = document.getElementById("f-grade").value;
  draft.unit = document.getElementById("f-unit").value;
  draft.tags = document.getElementById("f-tags").value.split(",").map(function (t) { return t.trim(); }).filter(Boolean);
  draft.questions = Array.from($app.querySelectorAll(".q-editor")).map(function (box) {
    const type = box.querySelector(".q-type").value;
    const text = box.querySelector(".q-text").value;
    if (type === "short") return { type, text, modelAnswer: box.querySelector(".q-model").value };
    return { type, text, options: Array.from(box.querySelectorAll(".q-opt")).map(function (o) { return o.value; }),
      correct: box.querySelector(".q-correct").value, explanation: box.querySelector(".q-explain").value,
      section: box.querySelector(".q-section").value };
  });
}
function saveDraft() {
  syncDraft();
  const result = validateQuiz(draft);
  if (result.errors.length) { manageMsg = "Error — fix these:\n• " + result.errors.join("\n• "); renderManage(); return; }
  const custom = loadCustom();
  const quiz = result.quiz;
  if (draft.id) {
    quiz.id = draft.id;
    const ix = custom.findIndex(function (q) { return String(q.id) === String(draft.id); });
    if (ix >= 0) custom[ix] = quiz; else custom.push(quiz);
  } else {
    quiz.id = "custom-" + Date.now(); quiz.createdAt = new Date().toISOString(); custom.push(quiz);
  }
  saveJSON(CUSTOM_KEY, custom);
  manageMsg = "Saved “" + quiz.title + "” in " + quiz.category + ". It is now in the library.";
  draft = newDraft(); renderManage();
}
function importQuizzes(text) {
  let parsed;
  try { parsed = JSON.parse(text); }
  catch (e) { manageMsg = "Error — that is not valid JSON: " + e.message; renderManage(); return; }
  const clean = stripSecrets(parsed);
  const list = Array.isArray(clean) ? clean : (clean.quizzes || [clean]);
  const custom = loadCustom(); const errors = []; let added = 0;
  list.forEach(function (raw, i) {
    const r = validateQuiz(raw);
    if (r.errors.length) { errors.push("Quiz " + (i + 1) + ": " + r.errors.join(" ")); return; }
    r.quiz.id = "custom-" + Date.now() + "-" + i; r.quiz.createdAt = new Date().toISOString();
    custom.push(r.quiz); added++;
  });
  if (added) saveJSON(CUSTOM_KEY, custom);
  manageMsg = (errors.length ? "Error — imported " + added + ", rejected " + errors.length + ":\n• " + errors.join("\n• ")
    : "Imported " + added + " quiz(zes). They are now in the library.");
  renderManage();
}

/* ----- History ----- */
function renderHistory() {
  const attempts = loadAttempts();
  $app.innerHTML = '<section class="hero"><h1>My attempts</h1><p>Saved in this browser only. ' +
    "Export them from Manage if you want a backup.</p></section>" +
    (attempts.length
      ? attempts.map(function (a) {
          return '<article class="card" style="margin-bottom:12px"><div class="toolbar"><div><strong>' +
            esc(a.subject) + " · " + esc(a.quizTitle) + "</strong>" + (a.retakeMissed ? " (missed retake)" : "") +
            '<br><span class="muted">' + esc(a.category || "") + " · " + esc(a.unit || "") + " · " +
            MODES[a.mode || "exam"].label + " · " + fmtDate(a.date) + " · Time " + fmtTime(a.timeTakenSeconds) +
            '</span></div><span class="spacer"></span><strong>' + a.points + "/" + a.total + " · " + a.percent + "%</strong>" +
            '<button class="btn" data-action="review-attempt" data-id="' + esc(a.id) + '">Review</button></div></article>';
        }).join("") +
        '<div class="toolbar"><button class="btn danger" data-action="clear-history">Clear history</button></div>'
      : '<section class="card empty"><h2>No attempts yet</h2><p>Take a quiz and your score will be saved here.</p>' +
        '<button class="btn primary" data-nav="library">Open library</button></section>');
}


/* ----- AI Tutor (offline + bring-your-own-key live AI) ----- */
const AI_SETTINGS_KEY = "misterExamAiSettings";
let aiMessages = [];
let aiBusy = false;
let aiAbort = null;
let aiEngine = "auto"; // auto | offline | live
let aiSettingsMsg = "";
let aiMarkFeedback = {};
let aiGenerated = null;
let aiGenMsg = "";

function loadAiSettings() {
  const s = loadJSON(AI_SETTINGS_KEY, {}) || {};
  return {
    provider: s.provider === "openai" ? "openai" : "gemini",
    model: String(s.model || (s.provider === "openai" ? "gpt-4o-mini" : "gemini-2.0-flash")),
    endpoint: String(s.endpoint || "https://api.openai.com/v1/chat/completions"),
    apiKey: String(s.apiKey || "")
  };
}
function saveAiSettings(s) { saveJSON(AI_SETTINGS_KEY, s); }
function aiContext() {
  const stats = dashboardStats(allQuizzes(), loadAttempts());
  if (session) return { quiz: session.quiz, question: session.questions[session.index],
    entry: session.answers[session.index], mode: session.mode, weakTopics: stats.weakTopics };
  if (review && review.questions[review.index]) return { quiz: review.quiz,
    question: review.questions[review.index], entry: null, mode: "review", weakTopics: stats.weakTopics };
  if (window._lastResult) {
    const r = window._lastResult;
    const missedIx = r.missed && r.missed.length ? r.missed[0] : 0;
    return { quiz: r.quiz, question: r.questions[missedIx], entry: r.attempt.answers[missedIx],
      attempt: r.attempt, mode: "results", weakTopics: stats.weakTopics };
  }
  return { quiz: null, question: null, entry: null, weakTopics: stats.weakTopics };
}
function aiSettingsHtml() {
  const s = loadAiSettings();
  return '<section class="card ai-settings"><h2>AI settings — your own key</h2>' +
    '<div class="explain bad"><strong>Keep your key secret.</strong> Never share it, never put it in GitHub or chat. ' +
    "It is saved only in this browser (localStorage), sent only from your browser to the provider you choose, " +
    "and it is never included in quiz/history exports. Use Clear key on a shared device.</div>" +
    (aiSettingsMsg ? '<p class="' + (aiSettingsMsg.startsWith("Error") ? "error" : "success") + '">' + esc(aiSettingsMsg) + "</p>" : "") +
    '<p class="muted">Status: <strong>' + (s.apiKey ? "Key saved in this browser" : "No key — offline tutor only") +
    "</strong> · Provider: " + (s.provider === "gemini" ? "Gemini" : "OpenAI-compatible") + " · Model: " + esc(s.model) + "</p>" +
    '<div class="form-grid">' +
    '<div class="field"><label>Provider</label><select class="ai-provider">' +
    '<option value="gemini"' + (s.provider === "gemini" ? " selected" : "") + ">Gemini (Google AI Studio, free key)</option>" +
    '<option value="openai"' + (s.provider === "openai" ? " selected" : "") + ">OpenAI-compatible</option></select></div>" +
    '<div class="field"><label>Model</label><input class="ai-model" value="' + esc(s.model) + '" autocomplete="off"></div>' +
    '<div class="field"><label>Endpoint (OpenAI-compatible only)</label><input class="ai-endpoint" value="' + esc(s.endpoint) + '" autocomplete="off"></div>' +
    '<div class="field"><label>Your API key</label><div class="key-row">' +
    '<input class="ai-key" type="password" autocomplete="off" placeholder="' +
    (s.apiKey ? "Key saved — paste a new key to replace it" : "Paste your own key here") + '">' +
    '<button type="button" class="btn" data-ai-action="toggle-key" aria-label="Show or hide key">Show</button></div></div></div>' +
    '<div class="toolbar"><button class="btn primary" data-ai-action="save-settings">Save AI settings</button>' +
    '<button class="btn" data-ai-action="test-ai">Test connection</button>' +
    '<button class="btn danger" data-ai-action="clear-key">Clear key</button></div>' +
    '<p class="muted">No key yet? Get a free Gemini key at ' +
    '<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a> ' +
    "— sign in, create a key, paste it above. The offline tutor below works with no key and no internet.</p></section>";
}
function readAiSettingsForm(box) {
  const current = loadAiSettings();
  const provider = box.querySelector(".ai-provider").value;
  const typedKey = box.querySelector(".ai-key").value.trim();
  return {
    provider: provider,
    model: box.querySelector(".ai-model").value.trim() ||
      (provider === "gemini" ? "gemini-2.0-flash" : "gpt-4o-mini"),
    endpoint: box.querySelector(".ai-endpoint").value.trim() || "https://api.openai.com/v1/chat/completions",
    apiKey: typedKey || current.apiKey
  };
}
async function callLiveAi(prompt) {
  const s = loadAiSettings();
  if (!s.apiKey) throw new Error("No API key saved. Add your own key in AI settings, or use the offline tutor.");
  aiAbort = typeof AbortController !== "undefined" ? new AbortController() : null;
  const signal = aiAbort ? aiAbort.signal : undefined;
  let response;
  try {
    if (s.provider === "gemini") {
      response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(s.model) + ":generateContent", {
        method: "POST", signal: signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": s.apiKey },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 } })
      });
    } else {
      response = await fetch(s.endpoint, {
        method: "POST", signal: signal,
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + s.apiKey },
        body: JSON.stringify({ model: s.model, temperature: 0.4, max_tokens: 1200,
          messages: [{ role: "user", content: prompt }] })
      });
    }
  } catch (e) {
    if (e && e.name === "AbortError") throw new Error("Cancelled.");
    throw new Error(aiErrorMessage(0));
  }
  const text = await response.text();
  let data = null;
  try { data = JSON.parse(text); } catch (e) {}
  if (!response.ok) {
    const detail = data && data.error && (data.error.message || data.error.status) || "";
    throw new Error(aiErrorMessage(response.status, detail));
  }
  const out = s.provider === "gemini" ? extractGeminiText(data) : extractOpenAiText(data);
  if (!out) throw new Error("The AI replied with no text. Try again, or use the offline tutor.");
  return out;
}
function useLiveAi() {
  if (aiEngine === "offline") return false;
  if (aiEngine === "live") return true;
  return !!loadAiSettings().apiKey;
}
async function aiAnswer(action, userText, ctxOverride) {
  const ctx = ctxOverride || aiContext();
  if (ctx.mode === "exam" && (action === "explain" || action === "missed" || action === "mark")) {
    return { engine: "Offline tutor", text: "You are in Exam mode, so I will not reveal answers until you submit. " +
      "Use “Give me a hint” now, then Explain / Mark after submitting." };
  }
  if (!useLiveAi()) return { engine: "Offline tutor", text: offlineTutorAnswer(action, ctx) };
  try {
    const text = await callLiveAi(buildAiPrompt(action, ctx, userText));
    return { engine: "Live AI (" + loadAiSettings().provider + ")", text: text };
  } catch (e) {
    if (e.message === "Cancelled.") throw e;
    return { engine: "Offline tutor (live AI failed)", text: "Live AI problem: " + e.message +
      "\n\nOffline answer instead:\n" + offlineTutorAnswer(action, ctx) };
  }
}
function renderAi() {
  const ctx = aiContext();
  const hasKey = !!loadAiSettings().apiKey;
  const quick = [
    ["explain", "Explain this question"], ["hint", "Give me a hint (not the answer)"],
    ["mark", "Mark my short answer"], ["missed", "Explain why I missed this"],
    ["practice", "Make 5 practice questions"], ["plan", "Weak topics / study plan"]
  ];
  $app.innerHTML = '<section class="hero"><h1>AI Tutor</h1><p>Two engines: an offline tutor that uses this site\'s ' +
    "own explanations with no key and no internet, and optional live AI with your own key.</p></section>" +
    '<section class="card"><h2>Current context</h2>' +
    (ctx.quiz ? "<p><strong>" + esc(ctx.quiz.subject) + " · " + esc(ctx.quiz.title) + "</strong> · " + esc(ctx.quiz.unit) +
      (ctx.question ? "<br>" + esc(ctx.question.text) : "") + "</p>"
      : '<p class="muted">No quiz open. Open a quiz or a result and I will know which question you mean — or ask for a study plan.</p>') +
    '<div class="field"><label for="ai-engine">Engine</label><select id="ai-engine">' +
    '<option value="auto"' + (aiEngine === "auto" ? " selected" : "") + ">Auto — live AI if a key is saved, else offline</option>" +
    '<option value="offline"' + (aiEngine === "offline" ? " selected" : "") + ">Offline tutor only (no key, no internet)</option>" +
    '<option value="live"' + (aiEngine === "live" ? " selected" : "") + ">Live AI only (needs your key)</option></select></div>" +
    '<p class="muted">' + (hasKey ? "Live AI is ready with your saved key." : "No key saved — offline tutor is active.") + "</p>" +
    '<div class="filter-row" aria-label="Quick actions">' + quick.map(function (q) {
      return '<button class="chip" data-ai-action="quick" data-quick="' + q[0] + '"' + (aiBusy ? " disabled" : "") + ">" + q[1] + "</button>";
    }).join("") + "</div>" +
    '<div class="chat" aria-live="polite" aria-label="AI tutor chat">' +
    (aiMessages.length ? aiMessages.map(function (m) {
      return '<div class="chat-msg ' + m.role + '"><strong>' +
        (m.role === "user" ? "You" : esc(m.engine || "Tutor")) + "</strong><p>" + esc(m.text) + "</p></div>";
    }).join("") : '<p class="muted">Ask a question, or tap a quick action above.</p>') +
    (aiBusy ? '<p class="muted">Thinking…</p>' : "") + "</div>" +
    '<div class="field"><label for="ai-input">Ask the tutor</label>' +
    '<textarea id="ai-input" placeholder="Example: explain osmosis simply, with an example"></textarea></div>' +
    '<div class="toolbar"><button class="btn primary" data-ai-action="send"' + (aiBusy ? " disabled" : "") + ">Send</button>" +
    (aiBusy ? '<button class="btn danger" data-ai-action="cancel">Cancel</button>' : "") +
    '<button class="btn" data-ai-action="clear-chat">Clear chat</button>' +
    '<span class="spacer"></span><button class="btn" data-nav="library">Library</button></div></section>' +
    aiSettingsHtml();
  document.getElementById("ai-engine").addEventListener("change", function (e) { aiEngine = e.target.value; renderAi(); });
  const chat = $app.querySelector(".chat");
  if (chat) chat.scrollTop = chat.scrollHeight;
}
async function runAiChat(action, label, userText, ctxOverride) {
  aiMessages.push({ role: "user", text: label || userText });
  aiBusy = true; if (view === "ai") renderAi();
  try {
    const result = await aiAnswer(action, userText, ctxOverride);
    aiMessages.push({ role: "tutor", engine: result.engine, text: result.text });
  } catch (e) {
    aiMessages.push({ role: "tutor", engine: "Tutor", text: e.message });
  }
  aiBusy = false; aiAbort = null;
  if (view === "ai") renderAi();
}
function aiGeneratorHtml() {
  const hasKey = !!loadAiSettings().apiKey;
  const sel = function (id, values, value) {
    return '<select id="' + id + '">' + values.map(function (v) {
      return '<option' + (String(v) === String(value) ? " selected" : "") + ">" + esc(v) + "</option>";
    }).join("") + "</select>";
  };
  let preview = "";
  if (aiGenerated) {
    preview = '<div class="explain"><strong>Preview — not saved yet:</strong> ' + esc(aiGenerated.title) +
      " (" + aiGenerated.questions.length + " questions)<ol>" +
      aiGenerated.questions.map(function (q) {
        return "<li>" + esc(q.text) + (q.type === "mcq"
          ? "<br>" + q.options.map(function (o, i) { return LETTERS[i] + ". " + esc(o); }).join(" · ") +
            "<br><strong>Correct: " + q.correct + "</strong> — " + esc(q.explanation)
          : "<br><strong>Model answer:</strong> " + esc(q.modelAnswer)) + "</li>";
      }).join("") + "</ol></div>" +
      '<div class="toolbar"><button class="btn primary" data-ai-action="save-generated">Save as My quiz</button>' +
      '<button class="btn danger" data-ai-action="discard-generated">Discard</button></div>';
  }
  return '<section class="card" style="margin-top:16px"><h2>AI quiz generator</h2>' +
    "<p>Generate a new quiz with live AI, preview it, and save it only if you confirm. " +
    "Generated quizzes are labelled “AI generated” — always check the answers before trusting them.</p>" +
    (hasKey ? '<p class="muted">Live AI key saved in this browser. Generation sends your topic to your provider.</p>'
      : '<div class="explain"><strong>No AI key yet.</strong> Get a free Gemini key at ' +
        '<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a>, ' +
        "paste it in AI settings (AI Tutor tab), then come back. Without a key I will not fake AI generation — " +
        "use the offline template instead and write the questions yourself, or ask pika for a verified set.</div>") +
    (aiGenMsg ? '<p class="' + (aiGenMsg.startsWith("Error") ? "error" : "success") + '">' + esc(aiGenMsg) + "</p>" : "") +
    '<div class="form-grid">' +
    '<div class="field"><label>Topic</label><input id="gen-topic" placeholder="Example: Osmosis and diffusion"></div>' +
    '<div class="field"><label>Subject</label>' + sel("gen-subject", SUBJECTS, "Biology") + "</div>" +
    '<div class="field"><label>Grade</label>' + sel("gen-grade", GRADES, "9") + "</div>" +
    '<div class="field"><label>Category</label>' + sel("gen-category", CATEGORIES, "MCQ Practice") + "</div>" +
    '<div class="field"><label>How many questions</label><select id="gen-count">' +
    [5, 10, 15].map(function (n) { return "<option>" + n + "</option>"; }).join("") + "</select></div>" +
    '<div class="field"><label>Question type</label><select id="gen-type">' +
    '<option value="mcq">MCQ only</option><option value="mixed">Mixed MCQ + short</option>' +
    '<option value="short">Short answer only</option></select></div></div>' +
    '<div class="toolbar"><button class="btn primary" data-ai-action="generate"' + (aiBusy ? " disabled" : "") +
    ">" + (aiBusy ? "Generating…" : "Generate with AI") + "</button>" +
    (aiBusy ? '<button class="btn danger" data-ai-action="cancel">Cancel</button>' : "") +
    '<button class="btn" data-ai-action="template">Offline template instead</button>' +
    '<button class="btn" data-nav="ai">AI settings</button></div>' + preview + "</section>";
}
async function generateAiQuiz() {
  const topic = document.getElementById("gen-topic").value.trim();
  const meta = {
    topic: topic, title: topic || "AI quiz",
    subject: document.getElementById("gen-subject").value,
    grade: document.getElementById("gen-grade").value,
    category: document.getElementById("gen-category").value,
    unit: topic, count: Number(document.getElementById("gen-count").value),
    type: document.getElementById("gen-type").value
  };
  if (!topic) { aiGenMsg = "Error — write a topic first."; renderManage(); return; }
  if (!loadAiSettings().apiKey) {
    aiGenMsg = "Error — no AI key saved, so I cannot generate. Add your free Gemini key in AI settings, or use the offline template.";
    renderManage(); return;
  }
  aiBusy = true; aiGenMsg = ""; renderManage();
  const prompt = "Create a quiz for an Ethiopian Grade " + meta.grade + " " + meta.subject +
    " student on: " + topic + ". Exactly " + meta.count + " questions, type: " + meta.type + ". " +
    "Reply with JSON ONLY, no markdown, in this exact shape: " +
    '{"title":"...","subject":"' + meta.subject + '","grade":"' + meta.grade + '","category":"' + meta.category +
    '","unit":"' + topic + '","tags":["AI generated"],"questions":[' +
    '{"type":"mcq","text":"...","options":["...","...","...","..."],"correct":"A","explanation":"why correct and why others wrong"},' +
    '{"type":"short","text":"...","modelAnswer":"..."}]}. ' +
    "Every MCQ needs exactly 4 options, one correct letter A-D, and an explanation. Check every answer is correct.";
  try {
    const text = await callLiveAi(prompt);
    const result = parseAiQuizJson(text, meta);
    if (result.errors.length) {
      aiGenerated = null;
      aiGenMsg = "Error — AI quiz was rejected, nothing saved:\n• " + result.errors.join("\n• ");
    } else {
      aiGenerated = result.quiz;
      aiGenMsg = "Generated " + aiGenerated.questions.length + " questions. Preview below — check every answer, then Save as My quiz.";
    }
  } catch (e) {
    aiGenMsg = "Error — " + e.message;
  }
  aiBusy = false; aiAbort = null; renderManage();
}
document.addEventListener("click", async function (event) {
  const btn = event.target.closest("[data-ai-action]");
  if (!btn || btn.disabled) return;
  const action = btn.getAttribute("data-ai-action");
  if (action === "quick") {
    const labels = { explain: "Explain this question", hint: "Give me a hint (not the answer)",
      mark: "Mark my short answer", missed: "Explain why I missed this",
      practice: "Make 5 practice questions on this topic", plan: "Summarise my weak topics / study plan" };
    const q = btn.getAttribute("data-quick");
    runAiChat(q, labels[q], labels[q]);
  }
  else if (action === "send") {
    const input = document.getElementById("ai-input");
    const text = input.value.trim();
    if (text) runAiChat("chat", text, text);
  }
  else if (action === "cancel") { if (aiAbort) aiAbort.abort(); }
  else if (action === "clear-chat") { aiMessages = []; renderAi(); }
  else if (action === "toggle-key") {
    const input = btn.closest(".ai-settings").querySelector(".ai-key");
    input.type = input.type === "password" ? "text" : "password";
    btn.textContent = input.type === "password" ? "Show" : "Hide";
  }
  else if (action === "save-settings") {
    saveAiSettings(readAiSettingsForm(btn.closest(".ai-settings")));
    aiSettingsMsg = "Saved. Your key stays in this browser only — never share it.";
    if (view === "ai") renderAi(); else renderManage();
  }
  else if (action === "clear-key") {
    const s = loadAiSettings(); s.apiKey = ""; saveAiSettings(s);
    aiSettingsMsg = "Key cleared from this browser. Offline tutor still works.";
    if (view === "ai") renderAi(); else renderManage();
  }
  else if (action === "test-ai") {
    saveAiSettings(readAiSettingsForm(btn.closest(".ai-settings")));
    aiSettingsMsg = "Testing connection…"; if (view === "ai") renderAi();
    try {
      const out = await callLiveAi("Reply with exactly: OK");
      aiSettingsMsg = "Connection works. Provider replied: " + out.slice(0, 80);
    } catch (e) { aiSettingsMsg = "Error — " + e.message; }
    aiAbort = null;
    if (view === "ai") renderAi(); else renderManage();
  }
  else if (action === "generate") generateAiQuiz();
  else if (action === "template") {
    const topic = document.getElementById("gen-topic").value.trim() || "My topic";
    draft = newDraft();
    draft.title = topic; draft.unit = topic;
    draft.subject = document.getElementById("gen-subject").value;
    draft.grade = document.getElementById("gen-grade").value;
    draft.category = document.getElementById("gen-category").value;
    draft.tags = ["Offline template"];
    draft.questions = [blankQuestion("mcq"), blankQuestion("short")];
    aiGenMsg = "Offline template loaded in the Add a quiz form below — write your own questions and answers, then Save quiz. This is not AI-generated.";
    renderManage();
  }
  else if (action === "save-generated" && aiGenerated) {
    const custom = loadCustom();
    aiGenerated.id = "custom-" + Date.now();
    aiGenerated.createdAt = new Date().toISOString();
    custom.push(normalizeQuiz(aiGenerated, "custom"));
    saveJSON(CUSTOM_KEY, custom);
    aiGenMsg = "Saved “" + aiGenerated.title + "” as My quiz. It is now in the library.";
    aiGenerated = null; renderManage();
  }
  else if (action === "discard-generated") { aiGenerated = null; aiGenMsg = "Discarded. Nothing was saved."; renderManage(); }
  else if (action === "mark-short" || action === "explain-missed") {
    const r = window._lastResult; if (!r) return;
    const i = Number(btn.getAttribute("data-index"));
    const ctx = { quiz: r.quiz, question: r.questions[i], entry: r.attempt.answers[i],
      attempt: r.attempt, mode: "results", weakTopics: dashboardStats(allQuizzes(), loadAttempts()).weakTopics };
    btn.disabled = true; btn.textContent = "Asking AI…";
    try {
      const result = await aiAnswer(action === "mark-short" ? "mark" : "missed", "", ctx);
      aiMarkFeedback[i] = result.engine + "\n" + result.text;
    } catch (e) { aiMarkFeedback[i] = e.message; }
    renderResults(r.quiz, r.questions, r.attempt);
  }
});

/* ----- Render + events ----- */
function render() {
  setNav();
  if (view === "dashboard") renderDashboard();
  else if (view === "library") renderLibrary();
  else if (view === "manage") renderManage();
  else if (view === "history") renderHistory();
  else if (view === "ai") renderAi();
  else if (view === "setup") renderSetup();
  else if (view === "exam") renderExam();
  else if (view === "review") renderReview();
}
document.addEventListener("click", function (event) {
  const nav = event.target.closest("[data-nav]");
  if (nav) { event.preventDefault(); go(nav.getAttribute("data-nav")); return; }
  const btn = event.target.closest("[data-action]");
  if (!btn || btn.disabled) return;
  const action = btn.getAttribute("data-action"), id = btn.getAttribute("data-id");
  if (action === "cat") { filters.category = btn.getAttribute("data-cat"); go("library"); }
  else if (action === "filter") { filters[btn.getAttribute("data-key")] = btn.getAttribute("data-value"); renderLibrary(); }
  else if (action === "clear-filters") { filters = { category: "All", subject: "All", grade: "All", search: "", sort: "subject" }; renderLibrary(); }
  else if (action === "setup") { setup = { quiz: findQuiz(id), mode: "exam", minutes: 15, penalty: 0 }; view = "setup"; render(); }
  else if (action === "quick-review") { const q = findQuiz(id); beginSession(q, q.questions, "review", 0, 0); }
  else if (action === "mode") {
    setup.mode = btn.getAttribute("data-mode");
    const m = document.getElementById("minutes"); if (m) setup.minutes = Number(m.value);
    renderSetup();
  }
  else if (action === "begin") {
    const m = document.getElementById("minutes"); if (m) setup.minutes = Number(m.value);
    const p = document.getElementById("penalty"); if (p) setup.penalty = Number(p.value);
    const questions = setup.mode === "entrance"
      ? setup.quiz.questions.filter(function (q) { return q.type === "mcq"; }) : setup.quiz.questions;
    beginSession(setup.quiz, questions, setup.mode, setup.minutes, setup.penalty);
  }
  else if (action === "answer" && session) { session.answers[session.index].answer = btn.getAttribute("data-letter"); renderExam(); }
  else if (action === "check" && session) {
    const ta = document.getElementById("short-answer");
    if (ta) session.answers[session.index].answer = ta.value;
    session.checked[session.index] = true; renderExam();
  }
  else if (action === "goto" && session) { session.index = Number(btn.getAttribute("data-index")); renderExam(); }
  else if (action === "prev" && session) { session.index = Math.max(0, session.index - 1); renderExam(); }
  else if (action === "next" && session) { session.index = Math.min(session.questions.length - 1, session.index + 1); renderExam(); }
  else if (action === "flag" && session) { session.flags[session.index] = !session.flags[session.index]; renderExam(); }
  else if (action === "submit") submitSession(false);
  else if (action === "flip" && review) { review.flipped = true; renderReview(); }
  else if ((action === "know" || action === "dontknow") && review) {
    review.marks[review.index] = action === "know" ? "know" : "dont";
    review.index++; review.flipped = false; renderReview();
  }
  else if (action === "review-prev" && review) { review.index = Math.max(0, review.index - 1); review.flipped = false; renderReview(); }
  else if (action === "review-again" && review) beginSession(review.quiz, review.questions, "review", 0, 0);
  else if (action === "selfmark") {
    const r = window._lastResult;
    r.attempt.answers[Number(btn.getAttribute("data-index"))].selfMark = btn.getAttribute("data-mark");
    renderResults(r.quiz, r.questions, r.attempt);
  }
  else if (action === "copy") copyForPika();
  else if (action === "retake") { setup = { quiz: findQuiz(id), mode: "exam", minutes: 15, penalty: 0 }; view = "setup"; render(); }
  else if (action === "retake-missed") {
    const r = window._lastResult;
    beginSession(r.quiz, r.missed.map(function (i) { return r.questions[i]; }),
      r.attempt.mode === "entrance" ? "entrance" : "exam", 15, r.attempt.penalty || 0, true);
  }
  else if (action === "duplicate") {
    const q = findQuiz(id), custom = loadCustom();
    const copy = JSON.parse(JSON.stringify(q));
    copy.id = "custom-" + Date.now(); copy.title = q.title + " (my copy)"; copy.source = "custom";
    copy.createdAt = new Date().toISOString(); custom.push(copy); saveJSON(CUSTOM_KEY, custom);
    manageMsg = "Duplicated “" + q.title + "” as your editable copy."; go("manage");
  }
  else if (action === "edit") { draft = JSON.parse(JSON.stringify(findQuiz(id))); manageMsg = ""; view = "manage"; render(); window.scrollTo(0, document.body.scrollHeight); }
  else if (action === "delete") {
    if (window.confirm("Delete this quiz from this browser?")) {
      saveJSON(CUSTOM_KEY, loadCustom().filter(function (q) { return String(q.id) !== String(id); }));
      manageMsg = "Deleted."; renderManage();
    }
  }
  else if (action === "export-one") download("quiz-" + id + ".json", JSON.stringify(buildExportPayload("quiz", findQuiz(id)), null, 2));
  else if (action === "export-all") download("my-quizzes.json", JSON.stringify(buildExportPayload("quizzes", loadCustom()), null, 2));
  else if (action === "export-attempts") download("my-attempts.json", JSON.stringify(buildExportPayload("attempts", loadAttempts()), null, 2));
  else if (action === "reset-custom") {
    if (window.confirm("Delete ALL your custom quizzes in this browser? Default quizzes stay.")) {
      saveJSON(CUSTOM_KEY, []); draft = newDraft(); manageMsg = "Your custom quizzes were reset. Defaults are untouched."; renderManage();
    }
  }
  else if (action === "import-paste") importQuizzes(document.getElementById("import-text").value);
  else if (action === "add-q") { syncDraft(); draft.questions.push(blankQuestion(btn.getAttribute("data-type"))); renderManage(); }
  else if (action === "remove-q") {
    syncDraft();
    if (draft.questions.length > 1) draft.questions.splice(Number(btn.getAttribute("data-index")), 1);
    renderManage();
  }
  else if (action === "new-draft") { draft = newDraft(); manageMsg = ""; renderManage(); }
  else if (action === "save-quiz") saveDraft();
  else if (action === "clear-history") {
    if (window.confirm("Delete all saved attempts in this browser?")) { saveJSON(ATTEMPTS_KEY, []); renderHistory(); }
  }
  else if (action === "review-attempt") {
    const attempt = loadAttempts().find(function (a) { return a.id === id; });
    if (!attempt) return;
    const quiz = findQuiz(attempt.quizId) ||
      normalizeQuiz({ id: attempt.quizId, title: attempt.quizTitle, subject: attempt.subject,
        unit: attempt.unit, category: attempt.category, grade: attempt.grade, questions: attempt.questions || [] }, "custom");
    view = "results"; renderResults(quiz, attempt.questions || quiz.questions, attempt);
  }
});
document.addEventListener("keydown", function (event) {
  if (!session || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  const key = event.key.toUpperCase();
  if (LETTERS.includes(key) && session.questions[session.index].type === "mcq") {
    session.answers[session.index].answer = key; renderExam();
  } else if (["1", "2", "3", "4"].includes(key) && session.questions[session.index].type === "mcq") {
    session.answers[session.index].answer = LETTERS[Number(key) - 1]; renderExam();
  } else if (event.key === "ArrowRight") { session.index = Math.min(session.questions.length - 1, session.index + 1); renderExam(); }
  else if (event.key === "ArrowLeft") { session.index = Math.max(0, session.index - 1); renderExam(); }
  else if (key === "F") { session.flags[session.index] = !session.flags[session.index]; renderExam(); }
});
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  document.getElementById("theme-toggle").textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
}
document.getElementById("theme-toggle").addEventListener("click", function () {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});
applyTheme(loadJSON(THEME_KEY, null) === "dark" || localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light");
render();
}
