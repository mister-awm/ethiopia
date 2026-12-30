// ============================================================
// Mister's Exam Website — simple, comfortable, animated.
// Static site (GitHub Pages). No build step, no libraries.
//
// HOW THIS FILE IS ORGANISED (for anyone updating it):
//   1. Constants + helpers ......... categories, modes, escaping, scoring
//   2. AI tutor (offline + live) ... hints, explanations, study plans
//   3. Storage ..................... settings, custom quizzes, session
//      (NO history is kept: old attempt/history keys deleted on load)
//   4. Views ....................... Home dashboard, Units, Coverage,
//                                   Entrance, Setup, Session, Result,
//                                   Manage, AI Tutor
//   5. Boot ........................ load data/index.json, first render
//
// DATA (separate from code, easy to update):
//   data/index.json ................ coverage map: every course/unit,
//                                   status ready|coming, question counts
//   data/g{grade}/{subject}/u{nn}.json  one ready unit's questions
//   quizzes.js ..................... built-in sets (incl. collected
//                                   entrance questions by subject)
// Each question: {type:"mcq"|"short", section:"Review"|"MCQ Practice"|
//   "Entrance"|"Entrance-style", text, options[4], correct, explanation}
//   or {type:"short", section, text, modelAnswer}.
// Review = book questions verbatim. Entrance = collected past questions
// with source/year. Entrance-style = written in entrance format.
// See README.md for the full update guide.
// ============================================================
"use strict";
const CATEGORIES=["Review","Exercise","Exam","Entrance","MCQ Practice"];
const SUBJECTS=["Biology","Chemistry","Physics","Maths","English","Agriculture","Geography","History","Economics","Citizenship","IT","HPE","Scholastic Aptitude","Other"];
const GRADES=["9","10","11","12","Entrance"];
const LETTERS=["A","B","C","D"];
const CUSTOM_KEY="misterExamCustomQuizzes";
const SETTINGS_KEY="misterExamSettings";
const AI_KEY="misterExamAiSettings";
const SESSION_KEY="misterExamCurrentSession";
const MODES={
 exam:{label:"Exam",desc:"Timed. Answers only after you submit."},
 practice:{label:"Practice / MCQ",desc:"Check each answer instantly, with explanation."},
 review:{label:"Review",desc:"Study cards. See the answer, mark Know / Don't know."},
 entrance:{label:"Entrance",desc:"Timed MCQ only. Optional -0.25 for a wrong answer."}
};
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
  return stripSecrets(kind === "quizzes" ? { quizzes: data } : data);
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
  if (action === "explain" || action === "missed" || action === "why") return offlineExplain(ctx.question, ctx.quiz, ctx.entry);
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
    why: "Explain why the student missed this: their trap, the correct idea, and a memory rule so they do not miss it again.",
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
  module.exports = { CATEGORIES, SUBJECTS, GRADES, validateQuiz, scoreAttempt, keywordCheck, normalizeQuiz, stripSecrets, buildExportPayload, offlineTutorAnswer, offlineMarkShort, offlineHint, buildAiPrompt, parseAiQuizJson, extractGeminiText, extractOpenAiText, aiErrorMessage };
}

/* ---------- Browser app ---------- */
// ---------- Browser state (settings, custom quizzes, AI, current session only) ----------
const $app=document.getElementById("app");
let view="home", direction="forward", coverage=null, coverageError="";
let selectedGrade="9", selectedSubject=null, searchText="", coverageFilter={grade:"All",status:"All",q:""};
let session=null, result=null, setup=null, timerId=null;
let aiChat=[], aiBusy=false, aiAbort=null, aiReturn=null;
let manageDraft=null, importMessage="", generatorPreview=null;

function deleteOldHistory(){
  const exact=["misterExamAttempts","misterExamHistory","examAttempts","examHistory","attempts","history"];
  try{
    exact.forEach(k=>localStorage.removeItem(k));
    Object.keys(localStorage).forEach(k=>{ if(/attempt|history/i.test(k)) localStorage.removeItem(k); });
  }catch(e){}
}
function loadJSON(key,fallback){try{const v=JSON.parse(localStorage.getItem(key)||"null");return v==null?fallback:v}catch(e){return fallback}}
function saveJSON(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){}}
function settings(){return Object.assign({theme:"light",motion:"on",grade:"9"},loadJSON(SETTINGS_KEY,{}))}
function saveSettings(patch){const s=Object.assign(settings(),patch);saveJSON(SETTINGS_KEY,s);applySettings();return s}
function applySettings(){
  const s=settings();
  document.body.classList.toggle("dark",s.theme==="dark");
  document.body.classList.toggle("motion-reduced",s.motion==="reduced");
  document.body.classList.toggle("motion-off",s.motion==="off");
  selectedGrade=s.grade||"9";
  const m=document.getElementById("motion-toggle"); if(m)m.textContent="Motion: "+(s.motion==="on"?"On":s.motion==="reduced"?"Reduced":"Off");
  const t=document.getElementById("theme-toggle"); if(t)t.textContent=s.theme==="dark"?"☀️":"🌙";
}
function toast(msg){const t=document.getElementById("toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2400)}
function loadCustom(){const a=loadJSON(CUSTOM_KEY,[]);return Array.isArray(a)?a.map(q=>normalizeQuiz(q,"custom")):[]}
function defaultQuizzes(){return (typeof QUIZZES!=="undefined"?QUIZZES:[]).map(q=>normalizeQuiz(q,"default"))}
function allQuizzes(){return defaultQuizzes().concat(loadCustom())}
function findQuiz(id){return allQuizzes().find(q=>String(q.id)===String(id))}
function coursesFor(grade){return coverage?coverage.courses.filter(c=>String(c.grade)===String(grade)):[]}
function readyCount(course){return course.units.filter(u=>u.status==="ready").length}
function questionCount(course){return course.units.reduce((n,u)=>n+(u.questions||0),0)}

async function loadCoverage(){
  try{
    const r=await fetch("data/index.json",{cache:"no-cache"});
    if(!r.ok)throw new Error("index "+r.status);
    coverage=await r.json();
  }catch(e){
    coverageError="Coverage map could not load (offline or file opened directly). Your ready quizzes below still work.";
    coverage={totalCourses:42,totalUnits:328,readyUnits:2,readyQuestions:30,courses:[],entrance:{streams:{Natural:["English","Maths","Scholastic Aptitude","Physics","Chemistry","Biology"],Social:["English","Maths","Scholastic Aptitude","Geography","History","Economics"]}}};
  }
}
async function loadUnitQuiz(course,unit){
  if(unit.path){
    try{const r=await fetch(unit.path,{cache:"no-cache"});if(r.ok){const q=await r.json();return normalizeQuiz(q,"default")}}catch(e){}
  }
  return findQuiz(unit.quizId);
}

function setNav(){
  document.querySelectorAll("[data-nav]").forEach(b=>{
    const active=b.dataset.nav===view||(view==="subjects"&&b.dataset.nav==="home")||(view==="units"&&b.dataset.nav==="coverage");
    b.classList.toggle("active",active);
  });
}
function go(next,back){
  if(next!=="ai"&&next!=="session"){stopTimer()}
  direction=back?"back":"forward"; view=next; render(); window.scrollTo({top:0,behavior:settings().motion==="off"?"auto":"smooth"});
}
function shell(html){$app.innerHTML='<div class="view'+(direction==="back"?" back":"")+'">'+html+"</div>";setNav();bindCommon()}
function crumbs(parts){
  return '<nav class="crumbs" aria-label="Breadcrumb"><button data-nav="home">Home</button>'+
   parts.map(p=>'<span aria-hidden="true">›</span>'+(p.nav?'<button data-nav="'+p.nav+'">'+esc(p.label)+"</button>":"<span>"+esc(p.label)+"</span>")).join("")+"</nav>";
}
function bindCommon(){
  document.querySelectorAll("[data-nav]").forEach(b=>{b.onclick=()=>{if(view==="session"&&b.dataset.nav==="ai"){aiReturn="session"}go(b.dataset.nav)}});
}
function quizCard(q){
  const mcq=q.questions.filter(x=>x.type==="mcq").length, sh=q.questions.length-mcq;
  return '<article class="card tap-card"><div class="badges"><span class="badge ready">Ready</span><span class="badge">'+esc(q.category)+'</span><span class="badge">Grade '+esc(q.grade)+'</span><span class="badge">'+esc(q.source==="default"?"Default":"My quiz")+'</span></div>'+
  "<h3>"+esc(q.subject)+" — "+esc(q.title)+"</h3><p class='muted'>"+esc(q.unit)+" · "+q.questions.length+" questions ("+mcq+" MCQ"+(sh?" + "+sh+" short":"")+")</p>"+
  '<div class="card-actions"><button class="btn primary" data-start="'+esc(q.id)+'">Start</button></div></article>';
}
function bindStarts(scope){
  (scope||document).querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>{const q=findQuiz(b.dataset.start);if(q)openSetup(q)});
}

function dashboardStats(){
  const entranceQs=allQuizzes().filter(q=>q.category==="Entrance")
    .reduce((n,q)=>n+q.questions.length,0);
  const stats=[
    [coverage?coverage.readyUnits:0,"units ready"],
    [coverage?coverage.readyQuestions:0,"unit questions"],
    [entranceQs,"entrance questions"],
    [coverage?coverage.totalUnits:0,"units mapped"],
  ];
  return '<section class="stats-row" aria-label="Question bank summary">'+
    stats.map(s=>'<div class="stat-card"><strong>'+s[0]+'</strong><span>'+s[1]+'</span></div>').join("")+"</section>";
}
function renderHome(){
  const s=settings(); selectedGrade=s.grade||"9";
  const courses=coursesFor(selectedGrade);
  const ready=allQuizzes();
  const saved=loadJSON(SESSION_KEY,null);
  shell(
   '<section class="hero"><h1>Start in 3 taps.</h1><p>Pick your grade, pick a subject, pick a unit. Inside every ready unit: book Review questions, MCQ Practice, collected Entrance questions, and Entrance-style practice — organised, answered, explained.</p></section>'+
   dashboardStats()+
   (saved&&saved.quizId?'<section class="card" style="margin-bottom:14px"><h2>Continue where you left off</h2><p class="muted">'+esc(saved.title||"Quiz")+" · Question "+((saved.index||0)+1)+" of "+(saved.total||"?")+'</p><button class="btn primary big" id="continue-btn">Continue</button></section>':"")+
   '<h2>1. Your grade</h2><div class="grade-row" role="group" aria-label="Choose grade">'+
   ["9","10","11","12"].map(g=>'<button class="grade-btn'+(g===selectedGrade?" active":"")+'" data-grade="'+g+'">Grade '+g+"<small>"+coursesFor(g).length+" subjects · "+coursesFor(g).reduce((n,c)=>n+c.units.length,0)+" units</small></button>").join("")+"</div>"+
   '<div class="toolbar"><button class="btn primary" data-nav="entrance">🎓 Entrance practice</button><button class="btn" data-nav="coverage">📚 All Review coverage map</button><button class="btn" data-nav="ai">✨ Ask AI Tutor</button></div>'+
   (coverageError?'<p class="error">'+esc(coverageError)+"</p>":"")+
   "<h2>2. Subject — Grade "+esc(selectedGrade)+"</h2>"+
   (courses.length?'<div class="grid">'+courses.map(c=>'<button class="card tap-card" data-subject="'+esc(c.slug)+'"><h3>'+esc(c.subject)+'</h3><p class="muted">'+c.units.length+" units · "+readyCount(c)+" ready · "+questionCount(c)+' questions</p><span class="badge '+(readyCount(c)?"ready":"coming")+'">'+(readyCount(c)?readyCount(c)+" ready":"Coming soon")+"</span></button>").join("")+"</div>"
     :'<div class="grid">'+ready.map(quizCard).join("")+"</div>")+
   "<h2 style='margin-top:26px'>Ready now</h2>"+(ready.length?'<div class="grid">'+ready.map(quizCard).join("")+"</div>":'<div class="card empty">No ready quizzes yet. Add one in Manage.</div>')
  );
  document.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>{saveSettings({grade:b.dataset.grade});renderHome();toast("Grade "+b.dataset.grade+" saved")});
  document.querySelectorAll("[data-subject]").forEach(b=>b.onclick=()=>{selectedSubject=courses.find(c=>c.slug===b.dataset.subject);go("units")});
  const cb=document.getElementById("continue-btn"); if(cb)cb.onclick=resumeSession;
  bindStarts();
}
function renderUnits(){
  const c=selectedSubject; if(!c){go("home",true);return}
  shell(crumbs([{label:"Grade "+c.grade,nav:"home"},{label:c.subject}])+
   "<h1>"+esc(c.subject)+" — Grade "+c.grade+"</h1><p class='muted'>"+esc(c.stream)+" · "+c.units.length+" units · "+readyCount(c)+" ready · "+questionCount(c)+" questions. Tap a ready unit to start.</p>"+
   '<div class="search"><input id="unit-search" type="search" placeholder="Search units…" value="'+esc(searchText)+'" aria-label="Search units"></div><div id="unit-list"></div>');
  const draw=()=>{
    const q=searchText.toLowerCase();
    const units=c.units.filter(u=>!q||u.title.toLowerCase().includes(q)||String(u.n)===q);
    document.getElementById("unit-list").innerHTML=units.length?units.map(u=>
      '<button class="card tap-card unit-row" data-unit="'+u.n+'"><span class="unit-num">'+u.n+'</span><span class="grow"><h3>'+esc(u.title)+'</h3><span class="muted small">Unit '+u.n+" · Review"+(u.questions?" · "+u.questions+" questions":"")+'</span></span><span class="badge '+(u.status==="ready"?"ready":"coming")+'">'+(u.status==="ready"?"Ready":"Coming soon")+"</span></button>").join("")
      :'<div class="card empty"><h3>No unit matches</h3><p class="muted">Try another word, or clear the search.</p><button class="btn" id="clear-search">Clear search</button></div>';
    document.querySelectorAll("[data-unit]").forEach(b=>b.onclick=()=>openUnit(c,c.units[Number(b.dataset.unit)-1]));
    const cs=document.getElementById("clear-search"); if(cs)cs.onclick=()=>{searchText="";renderUnits()};
  };
  draw();
  document.getElementById("unit-search").oninput=e=>{searchText=e.target.value;draw()};
}
async function openUnit(course,unit){
  if(unit.status!=="ready"){
    shell(crumbs([{label:"Grade "+course.grade,nav:"home"},{label:course.subject,nav:"units"},{label:"Unit "+unit.n}])+
     '<section class="card empty"><span class="badge coming">Coming soon</span><h1>Unit '+unit.n+": "+esc(unit.title)+"</h1>"+
     "<p>This review set is organised here, but verified questions are not added yet. We do not invent book questions.</p>"+
     "<p class='muted'>Ask pika to add this unit, or add your own set in Manage — it will appear in your library straight away.</p>"+
     '<div class="toolbar" style="justify-content:center"><button class="btn primary" data-nav="manage">Add in Manage</button><button class="btn" data-nav="ai">Ask AI Tutor</button><button class="btn" id="back-units">← Back to units</button></div></section>');
    document.getElementById("back-units").onclick=()=>go("units",true); bindCommon(); return;
  }
  $app.innerHTML='<div class="skeleton"><i></i><i></i></div>';
  const quiz=await loadUnitQuiz(course,unit);
  if(quiz)openSetup(quiz); else {toast("Could not load this quiz");go("units",true)}
}
function renderCoverage(){
  const f=coverageFilter;
  let rows=[];
  (coverage?coverage.courses:[]).forEach(c=>c.units.forEach(u=>{
    if(f.grade!=="All"&&String(c.grade)!==f.grade)return;
    if(f.status!=="All"&&u.status!==f.status)return;
    const hay=("grade "+c.grade+" "+c.subject+" unit "+u.n+" "+u.title).toLowerCase();
    if(f.q&&!hay.includes(f.q.toLowerCase()))return;
    rows.push({c,u});
  }));
  shell(crumbs([{label:"All Review"}])+"<h1>All Review — Grades 9–12</h1>"+
   "<p class='muted'>"+(coverage?coverage.totalCourses+" courses · "+coverage.totalUnits+" units · "+coverage.readyUnits+" ready units · "+coverage.readyQuestions+" verified questions. ":"")+"Every unit has its place. Ready = start now. Coming soon = verified set not added yet.</p>"+
   '<div class="toolbar" role="group" aria-label="Grade filter">'+["All","9","10","11","12"].map(g=>'<button class="chip'+(f.grade===g?" active":"")+'" data-cgrade="'+g+'">'+(g==="All"?"All grades":"Grade "+g)+"</button>").join("")+
   ["All","ready","coming"].map(s=>'<button class="chip'+(f.status===s?" active":"")+'" data-cstatus="'+s+'">'+(s==="All"?"All status":s==="ready"?"Ready":"Coming soon")+"</button>").join("")+"</div>"+
   '<div class="search"><input id="cov-search" type="search" placeholder="Search subject or unit…" value="'+esc(f.q)+'" aria-label="Search coverage"></div>'+
   "<p class='muted'>"+rows.length+" units shown</p>"+
   (rows.length?'<div class="card" style="overflow:auto"><table class="coverage-table"><thead><tr><th>Grade · Subject</th><th>Unit</th><th>Questions</th><th>Status</th></tr></thead><tbody>'+
     rows.slice(0,400).map((r,i)=>'<tr><td><strong>G'+r.c.grade+" "+esc(r.c.subject)+'</strong><br><span class="muted small">'+esc(r.c.stream)+'</span></td><td><button class="btn" data-cov="'+i+'">Unit '+r.u.n+": "+esc(r.u.title)+'</button></td><td>'+(r.u.questions||0)+'</td><td><span class="badge '+(r.u.status==="ready"?"ready":"coming")+'">'+(r.u.status==="ready"?"Ready":"Coming soon")+"</span></td></tr>").join("")+
     "</tbody></table>"+(rows.length>400?"<p class='muted'>Showing first 400 — search to narrow it.</p>":"")+"</div>"
     :'<div class="card empty"><h3>Nothing matches</h3><button class="btn" id="cov-clear">Clear filters</button></div>'));
  document.querySelectorAll("[data-cgrade]").forEach(b=>b.onclick=()=>{f.grade=b.dataset.cgrade;renderCoverage()});
  document.querySelectorAll("[data-cstatus]").forEach(b=>b.onclick=()=>{f.status=b.dataset.cstatus;renderCoverage()});
  document.getElementById("cov-search").oninput=e=>{f.q=e.target.value;clearTimeout(window._covT);window._covT=setTimeout(renderCoverage,250)};
  document.querySelectorAll("[data-cov]").forEach(b=>b.onclick=()=>{const r=rows[Number(b.dataset.cov)];selectedSubject=r.c;openUnit(r.c,r.u)});
  const cc=document.getElementById("cov-clear"); if(cc)cc.onclick=()=>{coverageFilter={grade:"All",status:"All",q:""};renderCoverage()};
}
function renderEntrance(){
  const streams=coverage&&coverage.entrance?coverage.entrance.streams:{Natural:[],Social:[]};
  const custom=allQuizzes().filter(q=>q.category==="Entrance"||q.tags.includes("Entrance"));
  shell(crumbs([{label:"Entrance"}])+"<h1>Entrance practice</h1>"+
   "<p class='muted'>Collected past entrance questions, organised by subject, every answer verified and labelled with its source and year. Entrance-style questions inside each unit are written in entrance format — the two are never mixed up.</p>"+
   Object.keys(streams).map(stream=>"<h2>"+esc(stream)+" stream</h2><div class='grid'>"+streams[stream].map(sub=>{
     const mine=custom.filter(q=>q.subject===sub);
     return '<article class="card"><h3>'+esc(sub)+'</h3><p class="muted">'+(mine.length?mine.length+" set(s) ready":"No verified paper yet")+'</p><span class="badge '+(mine.length?"ready":"coming")+'">'+(mine.length?"Ready":"Coming soon")+"</span></article>"}).join("")+"</div>").join("")+
   (custom.length?"<h2>Ready entrance sets</h2><div class='grid'>"+custom.map(quizCard).join("")+"</div>":
    '<section class="card empty" style="margin-top:18px"><h3>No entrance paper added yet</h3><p class="muted">Add your own in Manage, generate one with AI, or ask pika to add a verified paper.</p><div class="toolbar" style="justify-content:center"><button class="btn primary" data-nav="manage">Manage</button><button class="btn" data-nav="ai">AI Tutor</button></div></section>'));
  bindStarts();
}

// ---------- Setup + session ----------
function openSetup(quiz){setup={quiz,mode:"practice",minutes:15,penalty:0,section:"All"};go("setup")}
const SECTION_ORDER=["Review","MCQ Practice","Entrance","Entrance-style"];
function quizSections(quiz){
  const counts={};
  quiz.questions.forEach(x=>{const s=x.section||"";if(s)counts[s]=(counts[s]||0)+1});
  return SECTION_ORDER.filter(s=>counts[s]).map(s=>({name:s,count:counts[s]}));
}
function renderSetup(){
  if(!setup){go("home",true);return}
  const q=setup.quiz;
  const sections=quizSections(q);
  if(setup.section!=="All"&&!sections.some(s=>s.name===setup.section))setup.section="All";
  const sectionHtml=sections.length>1?
   "<h2>Which questions?</h2><div class='chip-row'>"+
   '<button class="chip'+(setup.section==="All"?" active":"")+'" data-section="All">All · '+q.questions.length+'</button>'+
   sections.map(s=>'<button class="chip'+(setup.section===s.name?" active":"")+'" data-section="'+esc(s.name)+'">'+esc(s.name)+' · '+s.count+'</button>').join("")+"</div>":"";
  shell(crumbs([{label:"Grade "+q.grade,nav:"home"},{label:q.subject},{label:q.title}])+
   "<h1>"+esc(q.subject)+" — "+esc(q.title)+"</h1><p class='muted'>"+esc(q.unit)+" · "+q.questions.length+" questions · "+esc(q.category)+"</p>"+
   sectionHtml+
   "<h2>How do you want to do it?</h2><div class='mode-grid'>"+
   Object.keys(MODES).map(m=>'<button class="mode-card'+(setup.mode===m?" selected":"")+'" data-mode="'+m+'"><strong>'+MODES[m].label+"</strong><span class='muted'>"+MODES[m].desc+"</span></button>").join("")+"</div>"+
   '<div class="form-grid"><div class="field"><label for="minutes">Time</label><select id="minutes">'+[0,10,15,20,30,60].map(m=>'<option value="'+m+'"'+(setup.minutes===m?" selected":"")+">"+(m?m+" minutes":"No timer")+"</option>").join("")+'</select></div>'+
   '<div class="field"><label for="penalty">Wrong-answer penalty (Entrance)</label><select id="penalty"><option value="0"'+(setup.penalty===0?" selected":"")+'>None</option><option value="0.25"'+(setup.penalty===0.25?" selected":"")+">-0.25 each</option></select></div></div>"+
   '<button class="btn primary big" id="start-btn">▶ Start — '+MODES[setup.mode].label+'</button>'+
   '<p class="muted small" style="text-align:center">Keyboard: A–D or 1–4 answer · ← → move · F flag</p>');
  document.querySelectorAll("[data-section]").forEach(b=>b.onclick=()=>{setup.section=b.dataset.section;renderSetup()});
  document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{setup.mode=b.dataset.mode;renderSetup()});
  document.getElementById("minutes").onchange=e=>setup.minutes=Number(e.target.value);
  document.getElementById("penalty").onchange=e=>setup.penalty=Number(e.target.value);
  document.getElementById("start-btn").onclick=()=>{
    let questions=q.questions.slice();
    if(setup.section&&setup.section!=="All")questions=questions.filter(x=>(x.section||"")===setup.section);
    if(setup.mode==="entrance")questions=questions.filter(x=>x.type==="mcq");
    if(!questions.length){toast("No questions in this section for this mode");return}
    session={quiz:q,questions,mode:setup.mode,minutes:setup.minutes,penalty:setup.mode==="entrance"?setup.penalty:0,
      index:0,answers:{},flags:{},checked:{},known:{},startedAt:Date.now(),endsAt:setup.minutes?Date.now()+setup.minutes*60000:0,dir:"forward"};
    saveSession(); go("session"); startTimer();
  };
}
function saveSession(){
  if(!session)return;
  saveJSON(SESSION_KEY,{quizId:session.quiz.id,title:session.quiz.subject+" — "+session.quiz.title,index:session.index,total:session.questions.length,
    mode:session.mode,minutes:session.minutes,penalty:session.penalty,answers:session.answers,flags:session.flags,checked:session.checked,known:session.known,endsAt:session.endsAt,startedAt:session.startedAt});
}
function resumeSession(){
  const s=loadJSON(SESSION_KEY,null); if(!s)return;
  const q=findQuiz(s.quizId); if(!q){localStorage.removeItem(SESSION_KEY);toast("That quiz is no longer here");renderHome();return}
  let questions=q.questions.slice(); if(s.mode==="entrance")questions=questions.filter(x=>x.type==="mcq");
  session={quiz:q,questions,mode:s.mode||"practice",minutes:s.minutes||0,penalty:s.penalty||0,index:Math.min(s.index||0,questions.length-1),
    answers:s.answers||{},flags:s.flags||{},checked:s.checked||{},known:s.known||{},startedAt:s.startedAt||Date.now(),endsAt:s.endsAt||0,dir:"forward"};
  go("session"); startTimer();
}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function startTimer(){
  stopTimer(); if(!session||!session.endsAt)return;
  timerId=setInterval(()=>{
    const el=document.getElementById("timer"); if(!el){stopTimer();return}
    const left=Math.max(0,Math.round((session.endsAt-Date.now())/1000));
    el.textContent="⏱ "+fmtTime(left); el.classList.toggle("low",left<60);
    if(left<=0){stopTimer();toast("Time finished — submitting");submitSession(true)}
  },500);
}
function renderSession(){
  if(!session){go("home",true);return}
  const q=session.questions[session.index], entry=session.answers[session.index]||{};
  const answered=session.questions.filter((x,i)=>isAnswered(x,session.answers[i])).length;
  const pct=Math.round(answered/session.questions.length*100);
  const checked=!!session.checked[session.index];
  const showAnswer=(session.mode==="practice"&&checked)||(session.mode==="review"&&checked);
  let body="";
  if(q.type==="mcq"){
    body='<div class="options" role="radiogroup" aria-label="Answers">'+q.options.map((o,i)=>{
      const L=LETTERS[i]; let cls="option";
      if(entry.answer===L)cls+=" selected";
      if(showAnswer&&L===q.correct)cls+=" correct";
      if(showAnswer&&entry.answer===L&&L!==q.correct)cls+=" wrong";
      const icon=showAnswer&&L===q.correct?" ✓":showAnswer&&entry.answer===L?" ✗":"";
      return '<button class="'+cls+'" data-answer="'+L+'" role="radio" aria-checked="'+(entry.answer===L)+'"><span class="letter">'+L+'</span><span>'+esc(o)+icon+"</span></button>"}).join("")+"</div>";
  }else{
    body='<div class="field"><label for="short-answer">Your answer</label><textarea id="short-answer" placeholder="Write your answer here…">'+esc(entry.answer||"")+"</textarea></div>";
  }
  if(showAnswer){
    const right=q.type==="mcq"&&entry.answer===q.correct;
    body+='<div class="explain'+(q.type==="mcq"&&!right?" bad":"")+'"><strong>'+(q.type==="mcq"?(right?"✓ Correct":"✗ Correct answer: "+q.correct):"Model answer")+"</strong><p>"+esc(q.type==="mcq"?q.explanation:q.modelAnswer)+"</p>"+
      (q.type==="short"?keywordHtml(q,entry.answer)+selfMarkHtml(entry):"")+"</div>";
  }
  shell(crumbs([{label:"Grade "+session.quiz.grade,nav:"home"},{label:session.quiz.subject},{label:MODES[session.mode].label}])+
   '<div class="progress-wrap"><div class="exam-head"><strong>Q '+(session.index+1)+" / "+session.questions.length+"</strong><span class='muted'>"+answered+" answered</span>"+
   (session.endsAt?'<span class="timer" id="timer">⏱ '+fmtTime(Math.max(0,Math.round((session.endsAt-Date.now())/1000)))+"</span>":"")+"</div>"+
   '<div class="progress" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div></div>'+
   '<section class="card question'+(session.dir==="back"?" back":"")+'"><div class="badges"><span class="badge">'+esc(session.quiz.category)+'</span>'+(q.section?'<span class="badge">'+esc(q.section)+'</span>':"")+'<span class="badge">'+(q.type==="mcq"?"MCQ":"Short answer")+'</span>'+(session.flags[session.index]?'<span class="badge coming">⚑ Flagged</span>':"")+"</div>"+
   "<h2>"+esc(q.text)+"</h2>"+body+
   '<div class="toolbar"><button class="btn" id="flag-btn">⚑ '+(session.flags[session.index]?"Unflag":"Flag")+'</button>'+
   (session.mode==="practice"&&!checked?'<button class="btn primary" id="check-btn">Check answer</button>':"")+
   (session.mode==="review"&&!checked?'<button class="btn primary" id="check-btn">Show answer</button>':"")+
   (session.mode==="review"&&checked?'<button class="btn good" data-known="yes">✓ I know this</button><button class="btn danger" data-known="no">✗ Still learning</button>':"")+
   '<button class="btn" id="ai-help">✨ AI help</button></div></section>'+
   '<nav class="navigator" aria-label="Questions">'+session.questions.map((x,i)=>'<button class="nav-q'+(isAnswered(x,session.answers[i])?" answered":"")+(i===session.index?" current":"")+(session.flags[i]?" flagged":"")+'" data-jump="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+"</button>").join("")+"</nav>"+
   '<div class="thumb-bar"><button class="btn" id="prev-btn" '+(session.index===0?"disabled":"")+'>← Back</button>'+
   (session.index<session.questions.length-1?'<button class="btn primary" id="next-btn">Next →</button>':'<button class="btn good" id="submit-btn">Submit ✓</button>')+"</div>"+
   (session.index<session.questions.length-1?'<button class="btn" id="submit-btn" style="width:100%">Submit now</button>':""));
  document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{
    session.answers[session.index]={answer:b.dataset.answer,selfMark:(session.answers[session.index]||{}).selfMark};
    saveSession(); renderSession();
  });
  const ta=document.getElementById("short-answer");
  if(ta)ta.oninput=()=>{session.answers[session.index]={answer:ta.value,selfMark:(session.answers[session.index]||{}).selfMark};saveSession()};
  const check=document.getElementById("check-btn"); if(check)check.onclick=()=>{session.checked[session.index]=true;saveSession();renderSession()};
  document.querySelectorAll("[data-known]").forEach(b=>b.onclick=()=>{session.known[session.index]=b.dataset.known;saveSession();move(1)});
  document.getElementById("flag-btn").onclick=()=>{session.flags[session.index]=!session.flags[session.index];saveSession();renderSession()};
  document.getElementById("ai-help").onclick=()=>{aiReturn="session";go("ai")};
  document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{session.dir=Number(b.dataset.jump)<session.index?"back":"forward";session.index=Number(b.dataset.jump);saveSession();renderSession()});
  const prev=document.getElementById("prev-btn"); if(prev)prev.onclick=()=>move(-1);
  const next=document.getElementById("next-btn"); if(next)next.onclick=()=>move(1);
  const sub=document.getElementById("submit-btn"); if(sub)sub.onclick=()=>submitSession(false);
  bindSelfMark(); startTimer();
}
function move(d){
  if(!session)return;
  const n=session.index+d;
  if(n<0)return;
  if(n>=session.questions.length){submitSession(false);return}
  session.dir=d<0?"back":"forward"; session.index=n; saveSession(); renderSession(); window.scrollTo({top:0,behavior:"smooth"});
}
function keywordHtml(q,answer){
  const checks=keywordCheck(q.modelAnswer||"",answer||"");
  if(!checks.length)return "";
  return "<p><strong>Key ideas:</strong> "+checks.map(c=>'<span class="kw '+(c.found?"found":"missing")+'">'+(c.found?"✓ ":"○ ")+esc(c.keyword)+"</span>").join("")+"</p><p class='muted small'>Marking assistance only — not a final mark.</p>";
}
function selfMarkHtml(entry){
  return '<div class="toolbar" aria-label="Self mark"><span><strong>Self-mark:</strong></span>'+
   [["got","✓ Got it"],["partly","◐ Partly"],["missed","✗ Missed"]].map(x=>'<button class="chip'+(entry.selfMark===x[0]?" active":"")+'" data-selfmark="'+x[0]+'">'+x[1]+"</button>").join("")+"</div>";
}
function bindSelfMark(){
  document.querySelectorAll("[data-selfmark]").forEach(b=>b.onclick=()=>{
    const i=b.closest("[data-result-index]")?Number(b.closest("[data-result-index]").dataset.resultIndex):session.index;
    const target=result&&view==="result"?result.answers:session.answers;
    target[i]=Object.assign({},target[i],{selfMark:b.dataset.selfmark});
    if(view==="result")renderResult(); else {saveSession();renderSession()}
  });
}
function submitSession(auto){
  if(!session)return;
  const unanswered=session.questions.filter((q,i)=>!isAnswered(q,session.answers[i])).length;
  if(!auto&&unanswered&&!confirm(unanswered+" question(s) unanswered. Submit anyway?"))return;
  stopTimer();
  const score=scoreAttempt(session.questions,session.answers,session.penalty);
  result={quiz:session.quiz,questions:session.questions,answers:JSON.parse(JSON.stringify(session.answers)),mode:session.mode,
    penalty:session.penalty,seconds:Math.round((Date.now()-session.startedAt)/1000),auto:!!auto,known:session.known};
  Object.assign(result,score);
  localStorage.removeItem(SESSION_KEY); session=null; go("result");
}
function weakTopicsFromResult(){
  if(!result)return [];
  return result.questions.filter((q,i)=>isMissed(q,result.answers[i])).map(q=>q.text);
}
function sectionBreakdownHtml(){
  const by={};
  result.questions.forEach((q,i)=>{
    const s=q.section||"Questions";
    by[s]=by[s]||{total:0,mcq:0,right:0};
    by[s].total++;
    if(q.type==="mcq"){by[s].mcq++;const e=result.answers[i];if(e&&e.answer===q.correct)by[s].right++}
  });
  const names=SECTION_ORDER.filter(s=>by[s]).concat(Object.keys(by).filter(s=>!SECTION_ORDER.includes(s)));
  if(names.length<2)return "";
  return '<section class="card" style="margin:12px 0"><h2>Score by section</h2>'+
   names.map(s=>{const b=by[s];const pct=b.mcq?Math.round(b.right/b.mcq*100):0;
     return '<div class="breakdown-row"><span class="breakdown-name">'+esc(s)+'</span>'+
      '<span class="breakdown-bar"><i style="width:'+pct+'%"></i></span>'+
      '<span class="breakdown-num">'+(b.mcq?b.right+"/"+b.mcq+" MCQ ("+pct+"%)":b.total+" short")+'</span></div>'}).join("")+
   '<p class="muted small">Short answers are self-marked below — they are not counted in the MCQ score.</p></section>';
}
function renderResult(){
  if(!result){go("home",true);return}
  const score=scoreAttempt(result.questions,result.answers,result.penalty);
  Object.assign(result,score);
  const weak=weakTopicsFromResult();
  shell(crumbs([{label:result.quiz.subject},{label:"Result"}])+
   '<section class="card empty"><p class="muted">'+esc(result.quiz.subject)+" — "+esc(result.quiz.title)+" · "+MODES[result.mode].label+(result.auto?" · time finished":"")+'</p>'+
   '<div class="score-big" id="score-count">0%</div><p><strong>'+score.points+" / "+score.total+"</strong> · "+score.mcqCorrect+" MCQ correct"+(score.mcqWrong?" · "+score.mcqWrong+" wrong":"")+" · "+fmtTime(result.seconds)+"</p>"+
   (weak.length?"<p class='muted'>Weak topics: "+weak.length+" to review below.</p>":"<p>🎉 Nothing missed. Well done!</p>")+
   '<div class="toolbar" style="justify-content:center"><button class="btn primary" id="retake-btn">↻ Retake</button>'+
   (weak.length?'<button class="btn" id="retake-missed">Retake missed only</button>':"")+
   '<button class="btn" id="copy-btn">Copy answers for pika</button><button class="btn" data-nav="ai">✨ AI study plan</button><button class="btn" data-nav="home">Home</button></div></section>'+
   sectionBreakdownHtml()+
   "<h2>Review every question</h2>"+
   result.questions.map((q,i)=>{
     const e=result.answers[i]||{}; const right=q.type==="mcq"&&e.answer===q.correct;
     return '<article class="card" data-result-index="'+i+'" style="margin:12px 0"><div class="badges"><span class="badge '+(right||e.selfMark==="got"?"ready":"coming")+'">'+(q.type==="mcq"?(right?"✓ Correct":"✗ Wrong"):"Short answer")+'</span><span class="badge">Q '+(i+1)+"</span></div>"+
     "<h3>"+esc(q.text)+"</h3>"+
     (q.type==="mcq"?"<p>Your answer: <strong>"+esc(e.answer?e.answer+". "+q.options[LETTERS.indexOf(e.answer)]:"—")+"</strong><br>Correct: <strong>"+q.correct+". "+esc(q.options[LETTERS.indexOf(q.correct)])+"</strong></p><div class='explain"+(right?"":" bad")+"'>"+esc(q.explanation)+"</div>"+
       (!right?'<button class="btn" data-ai-why="'+i+'">✨ Ask AI why I missed this</button><div class="ai-feedback" id="ai-fb-'+i+'"></div>':"")
      :"<p>Your answer: "+esc(e.answer||"—")+"</p><div class='explain'><strong>Model answer</strong><p>"+esc(q.modelAnswer)+"</p>"+keywordHtml(q,e.answer)+selfMarkHtml(e)+"</div>"+
       '<button class="btn" data-ai-mark="'+i+'">✨ Ask AI to mark</button><div class="ai-feedback" id="ai-fb-'+i+'"></div>')+"</article>"}).join(""));
  // score count-up
  const el=document.getElementById("score-count"); let n=0; const target=score.percent;
  if(settings().motion==="off"||!target){el.textContent=target+"%"}
  else{const iv=setInterval(()=>{n+=Math.max(1,Math.round(target/24));if(n>=target){n=target;clearInterval(iv)}el.textContent=n+"%"},28)}
  document.getElementById("retake-btn").onclick=()=>openSetup(result.quiz);
  const rm=document.getElementById("retake-missed");
  if(rm)rm.onclick=()=>{
    const missed=result.questions.filter((q,i)=>isMissed(q,result.answers[i]));
    const quiz=Object.assign({},result.quiz,{id:result.quiz.id+"-missed",title:result.quiz.title+" (missed only)",questions:missed});
    openSetup(quiz);
  };
  document.getElementById("copy-btn").onclick=async()=>{
    const text=copyText();
    try{await navigator.clipboard.writeText(text);toast("Copied — paste it to pika ✓")}
    catch(e){prompt("Copy your answers:",text)}
  };
  document.querySelectorAll("[data-ai-why]").forEach(b=>b.onclick=()=>aiFeedback(Number(b.dataset.aiWhy),"why"));
  document.querySelectorAll("[data-ai-mark]").forEach(b=>b.onclick=()=>aiFeedback(Number(b.dataset.aiMark),"mark"));
  bindSelfMark(); bindCommon();
}
function copyText(){
  if(!result)return "";
  const lines=["Mister's exam answers — "+result.quiz.subject+" "+result.quiz.title+" ("+result.quiz.unit+")",
    "Mode: "+MODES[result.mode].label+" · Score: "+result.points+"/"+result.total+" ("+result.percent+"%) · Time: "+fmtTime(result.seconds),""];
  result.questions.forEach((q,i)=>{
    const e=result.answers[i]||{};
    lines.push("Q"+(i+1)+". "+q.text);
    if(q.type==="mcq")lines.push("My answer: "+(e.answer||"—")+" · Correct: "+q.correct);
    else lines.push("My answer: "+(e.answer||"—")+"\nModel answer: "+q.modelAnswer);
    lines.push("");
  });
  lines.push("Pika, please mark my short answers and explain my mistakes.");
  return lines.join("\n");
}

// ---------- Manage (custom quizzes, import/export, AI generator) ----------
function blankDraft(){return {title:"",subject:"Biology",grade:"9",category:"Review",unit:"",tags:[],questions:[{type:"mcq",text:"",options:["","","",""],correct:"A",explanation:""}]}}
function questionBankHtml(){
  if(!coverage)return "";
  const rows=["9","10","11","12"].map(g=>{
    const cs=coursesFor(g);
    const ready=cs.reduce((n,c)=>n+readyCount(c),0);
    const qs=cs.reduce((n,c)=>n+questionCount(c),0);
    const units=cs.reduce((n,c)=>n+c.units.length,0);
    return "<tr><td><strong>Grade "+g+"</strong></td><td>"+ready+" / "+units+" units ready</td><td>"+qs+" questions</td></tr>";
  }).join("");
  return '<section class="card" style="margin-bottom:18px"><h2>Question bank</h2>'+
   '<p class="muted">The built-in bank lives in <code>data/</code> — one JSON file per ready unit, listed in <code>data/index.json</code>. '+
   'Collected entrance questions live in <code>quizzes.js</code>. To add a unit: drop its JSON in <code>data/g{grade}/{subject}/</code>, '+
   'mark it ready in the index, push. Full guide in README.md.</p>'+
   '<div style="overflow:auto"><table class="coverage-table"><tbody>'+rows+"</tbody></table></div>"+
   '<div class="toolbar"><button class="btn" data-nav="coverage">📚 Open coverage map</button></div></section>';
}
function renderManage(){
  const custom=loadCustom(), defaults=defaultQuizzes();
  if(!manageDraft)manageDraft=blankDraft();
  const d=manageDraft;
  shell(crumbs([{label:"Manage"}])+"<h1>Manage quizzes</h1><p class='muted'>Add your own set — it appears straight away. Default quizzes are locked; duplicate one to edit your copy. No history is kept.</p>"+
   questionBankHtml()+
   (importMessage?'<p class="'+(importMessage.startsWith("✓")?"success":"error")+'">'+esc(importMessage)+"</p>":"")+
   "<h2>Your quizzes ("+custom.length+")</h2>"+
   (custom.length?'<div class="grid">'+custom.map(q=>'<article class="card"><h3>'+esc(q.subject)+" — "+esc(q.title)+'</h3><p class="muted">'+esc(q.category)+" · Grade "+esc(q.grade)+" · "+q.questions.length+' questions</p><div class="card-actions"><button class="btn primary" data-start="'+esc(q.id)+'">Start</button><button class="btn" data-edit="'+esc(q.id)+'">Edit</button><button class="btn danger" data-delete="'+esc(q.id)+'">Delete</button></div></article>').join("")+"</div>"
     :'<div class="card empty">No custom quizzes yet. Make one below, import JSON, or generate with AI.</div>')+
   "<h2>Default quizzes ("+defaults.length+")</h2><div class='grid'>"+defaults.map(q=>'<article class="card"><h3>'+esc(q.subject)+" — "+esc(q.title)+'</h3><p class="muted">'+esc(q.unit)+" · "+q.questions.length+' questions · locked</p><div class="card-actions"><button class="btn primary" data-start="'+esc(q.id)+'">Start</button><button class="btn" data-duplicate="'+esc(q.id)+'">Duplicate to edit</button></div></article>').join("")+"</div>"+
   '<section class="card" style="margin-top:18px"><h2>'+(d.id?"Edit quiz":"Add a quiz")+'</h2>'+
   '<div class="form-grid">'+
   field("Title","m-title",d.title)+
   selectField("Subject","m-subject",SUBJECTS,d.subject)+
   selectField("Grade","m-grade",GRADES,d.grade)+
   selectField("Category","m-category",CATEGORIES,d.category)+
   field("Unit (e.g. Grade 9 Unit 3)","m-unit",d.unit)+"</div>"+
   '<div id="q-editors">'+d.questions.map((q,i)=>questionEditor(q,i)).join("")+"</div>"+
   '<div class="toolbar"><button class="btn" id="add-mcq">+ MCQ question</button><button class="btn" id="add-short">+ Short question</button><span class="spacer"></span><button class="btn" id="clear-draft">Clear form</button><button class="btn primary" id="save-draft">Save quiz ✓</button></div></section>'+
   '<section class="card" style="margin-top:18px"><h2>✨ Generate with AI</h2><p class="muted">Needs your own live AI key (AI Tutor → settings). You preview every question before anything is saved.</p>'+
   '<div class="form-grid">'+field("Topic","g-topic","Cells")+selectField("Subject","g-subject",SUBJECTS,"Biology")+selectField("Grade","g-grade",GRADES,"9")+selectField("Category","g-category",CATEGORIES,"Review")+
   '<div class="field"><label for="g-count">Questions</label><input id="g-count" type="number" min="1" max="30" value="10"></div></div>'+
   '<button class="btn primary" id="generate-btn">Generate preview</button><div id="generator-out">'+
   (generatorPreview?generatorHtml():"")+"</div></section>"+
   '<section class="card" style="margin-top:18px"><h2>Import / export</h2><p class="muted">Exports never include your AI key or any secret.</p>'+
   '<div class="toolbar"><button class="btn" id="export-btn">⬇ Export my quizzes (JSON)</button><button class="btn danger" id="reset-btn">Reset my quizzes</button></div>'+
   '<div class="field"><label for="import-text">Paste quiz JSON</label><textarea id="import-text" placeholder=\'{"title":"Cells","subject":"Biology","grade":"9","category":"Review","unit":"Grade 9 Unit 3","questions":[...]}\'></textarea></div>'+
   '<div class="toolbar"><button class="btn primary" id="import-btn">Import pasted JSON</button><label class="btn">Import file<input id="import-file" type="file" accept=".json,application/json" hidden></label></div></section>');
  bindStarts();
  document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const q=custom.find(x=>String(x.id)===b.dataset.edit);manageDraft=JSON.parse(JSON.stringify(q));renderManage();window.scrollTo(0,document.body.scrollHeight)});
  document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{if(!confirm("Delete this quiz?"))return;saveJSON(CUSTOM_KEY,loadCustom().filter(q=>String(q.id)!==b.dataset.delete));toast("Quiz deleted");renderManage()});
  document.querySelectorAll("[data-duplicate]").forEach(b=>b.onclick=()=>{const q=findQuiz(b.dataset.duplicate);manageDraft=Object.assign(JSON.parse(JSON.stringify(q)),{id:null,title:q.title+" (my copy)"});renderManage();toast("Copy ready to edit below")});
  bindDraft();
  document.getElementById("generate-btn").onclick=generateWithAi;
  const gs=document.getElementById("gen-save"); if(gs)gs.onclick=saveGenerated;
  const gd=document.getElementById("gen-discard"); if(gd)gd.onclick=()=>{generatorPreview=null;renderManage()};
  document.getElementById("export-btn").onclick=()=>{
    const payload=buildExportPayload("quizzes",loadCustom());
    download("my-quizzes.json",JSON.stringify(payload,null,2)); toast("Exported — no key included ✓");
  };
  document.getElementById("reset-btn").onclick=()=>{if(!confirm("Delete all your custom quizzes? Defaults stay."))return;localStorage.removeItem(CUSTOM_KEY);manageDraft=blankDraft();toast("Custom quizzes reset");renderManage()};
  document.getElementById("import-btn").onclick=()=>importJson(document.getElementById("import-text").value);
  document.getElementById("import-file").onchange=e=>{const f=e.target.files[0];if(f)f.text().then(importJson)};
}
function field(label,id,value){return '<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" value="'+esc(value||"")+'"></div>'}
function selectField(label,id,values,value){return '<div class="field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+values.map(v=>'<option'+(v===value?" selected":"")+">"+esc(v)+"</option>").join("")+"</select></div>"}
function questionEditor(q,i){
  return '<div class="q-editor" data-q="'+i+'"><div class="toolbar"><strong>Question '+(i+1)+'</strong><span class="badge">'+(q.type==="mcq"?"MCQ":"Short answer")+'</span><span class="spacer"></span><button class="btn danger" data-remove-q="'+i+'">Remove</button></div>'+
   '<div class="field"><label>Question</label><textarea data-qtext>'+esc(q.text)+"</textarea></div>"+
   (q.type==="mcq"?q.options.map((o,oi)=>'<div class="field"><label>Option '+LETTERS[oi]+'</label><input data-qopt="'+oi+'" value="'+esc(o)+'"></div>').join("")+
     '<div class="form-grid"><div class="field"><label>Correct</label><select data-qcorrect>'+LETTERS.map(L=>'<option'+(L===q.correct?" selected":"")+">"+L+"</option>").join("")+'</select></div>'+
     '<div class="field"><label>Explanation</label><input data-qexplain value="'+esc(q.explanation||"")+'"></div></div>'
    :'<div class="field"><label>Model answer</label><textarea data-qmodel>'+esc(q.modelAnswer||"")+"</textarea></div>")+"</div>";
}
function readDraft(){
  const d=manageDraft;
  d.title=document.getElementById("m-title").value; d.subject=document.getElementById("m-subject").value;
  d.grade=document.getElementById("m-grade").value; d.category=document.getElementById("m-category").value;
  d.unit=document.getElementById("m-unit").value;
  d.questions=Array.from(document.querySelectorAll("[data-q]")).map((el,i)=>{
    const old=d.questions[i]||{type:"mcq"};
    if(old.type==="short")return {type:"short",text:el.querySelector("[data-qtext]").value,modelAnswer:el.querySelector("[data-qmodel]").value};
    return {type:"mcq",text:el.querySelector("[data-qtext]").value,
      options:Array.from(el.querySelectorAll("[data-qopt]")).map(x=>x.value),
      correct:el.querySelector("[data-qcorrect]").value,explanation:el.querySelector("[data-qexplain]").value};
  });
  return d;
}
function bindDraft(){
  document.getElementById("add-mcq").onclick=()=>{readDraft();manageDraft.questions.push({type:"mcq",text:"",options:["","","",""],correct:"A",explanation:""});renderManage()};
  document.getElementById("add-short").onclick=()=>{readDraft();manageDraft.questions.push({type:"short",text:"",modelAnswer:""});renderManage()};
  document.querySelectorAll("[data-remove-q]").forEach(b=>b.onclick=()=>{readDraft();manageDraft.questions.splice(Number(b.dataset.removeQ),1);if(!manageDraft.questions.length)manageDraft.questions.push({type:"mcq",text:"",options:["","","",""],correct:"A",explanation:""});renderManage()});
  document.getElementById("clear-draft").onclick=()=>{manageDraft=blankDraft();importMessage="";renderManage()};
  document.getElementById("save-draft").onclick=()=>{
    const raw=readDraft(); const v=validateQuiz(raw);
    if(v.errors.length){importMessage="✗ "+v.errors.join("\n");renderManage();return}
    const quiz=v.quiz; quiz.id=raw.id||("custom-"+Date.now()); quiz.source="custom";
    const custom=loadCustom().filter(q=>String(q.id)!==String(quiz.id)); custom.unshift(quiz);
    saveJSON(CUSTOM_KEY,custom); manageDraft=blankDraft(); importMessage="✓ Saved: "+quiz.subject+" — "+quiz.title; toast("Quiz saved ✓"); renderManage();
  };
}
function importJson(text){
  try{
    const parsed=stripSecrets(JSON.parse(text));
    const list=Array.isArray(parsed)?parsed:(parsed.quizzes||[parsed]);
    const custom=loadCustom(); let added=0; const errors=[];
    list.forEach((raw,i)=>{
      const v=validateQuiz(raw);
      if(v.errors.length){errors.push("Set "+(i+1)+": "+v.errors.join("; "));return}
      v.quiz.id="custom-"+Date.now()+"-"+i; v.quiz.source="custom"; custom.unshift(v.quiz); added++;
    });
    saveJSON(CUSTOM_KEY,custom);
    importMessage=(added?"✓ Imported "+added+" quiz(zes). ":"✗ Nothing imported. ")+(errors.length?errors.join("\n"):"");
  }catch(e){importMessage="✗ Import failed: "+e.message}
  renderManage();
}
function download(name,text){
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"application/json"})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),500);
}
function generatorHtml(){
  const q=generatorPreview;
  return '<div class="explain"><strong>Preview — not saved yet:</strong> '+esc(q.subject)+" — "+esc(q.title)+" · "+q.questions.length+" questions<ol>"+
   q.questions.map(x=>"<li>"+esc(x.text)+(x.type==="mcq"?" <strong>("+x.correct+")</strong>":"")+"</li>").join("")+
   '</ol><div class="toolbar"><button class="btn primary" id="gen-save">Save as my quiz ✓</button><button class="btn" id="gen-discard">Discard</button></div></div>';
}
async function generateWithAi(){
  const meta={topic:document.getElementById("g-topic").value,subject:document.getElementById("g-subject").value,
    grade:document.getElementById("g-grade").value,category:document.getElementById("g-category").value,
    count:Number(document.getElementById("g-count").value)||10};
  const out=document.getElementById("generator-out");
  if(!aiSettings().apiKey){out.innerHTML='<p class="error">Live AI needs your own key first — open AI Tutor → AI settings. Offline tutor cannot invent a new quiz.</p>';return}
  out.innerHTML='<div class="skeleton"><i></i></div>';
  try{
    const prompt="Create "+meta.count+" "+meta.category+" questions for Ethiopian Grade "+meta.grade+" "+meta.subject+", topic: "+meta.topic+
      '. Reply with ONLY JSON: {"title":"...","unit":"...","questions":[{"type":"mcq","text":"...","options":["...","...","...","..."],"correct":"A","explanation":"..."}]}. Every MCQ needs 4 options, one correct letter, and a clear explanation.';
    const text=await callLiveAi(prompt);
    const parsed=parseAiQuizJson(text,meta);
    if(parsed.errors.length)throw new Error(parsed.errors.join("; "));
    generatorPreview=parsed.quiz; generatorPreview.tags=["AI generated"]; renderManage(); toast("Preview ready — check it before saving");
  }catch(e){out.innerHTML='<p class="error">✗ '+esc(e.message)+"</p>"}
}
function saveGenerated(){
  if(!generatorPreview)return;
  const q=generatorPreview; q.id="custom-"+Date.now(); q.source="custom";
  const custom=loadCustom(); custom.unshift(q); saveJSON(CUSTOM_KEY,custom);
  generatorPreview=null; importMessage="✓ AI quiz saved: "+q.title; toast("AI quiz saved ✓"); renderManage();
}

// ---------- AI Tutor (offline + bring-your-own-key live) ----------
function aiSettings(){return Object.assign({provider:"gemini",model:"",apiKey:"",engine:"auto"},loadJSON(AI_KEY,{}))}
function saveAiSettings(patch){saveJSON(AI_KEY,Object.assign(aiSettings(),patch))}
function aiContext(){
  if(session)return {quiz:session.quiz,question:session.questions[session.index],entry:session.answers[session.index],mode:session.mode,topic:session.quiz.subject+" "+session.quiz.title};
  if(result)return {quiz:result.quiz,attempt:result,weakTopics:weakTopicsFromResult().map(t=>({text:t,count:1})),topic:result.quiz.subject+" "+result.quiz.title};
  return {topic:"Grades 9-12 review"};
}
async function callLiveAi(prompt){
  const s=aiSettings(); if(!s.apiKey)throw new Error("No AI key saved in this browser.");
  aiAbort=new AbortController();
  let response;
  try{
    if(s.provider==="gemini"){
      const model=s.model||"gemini-2.0-flash";
      response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent",{
        method:"POST",signal:aiAbort.signal,headers:{"Content-Type":"application/json","x-goog-api-key":s.apiKey},
        body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
    }else{
      response=await fetch("https://api.openai.com/v1/chat/completions",{
        method:"POST",signal:aiAbort.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+s.apiKey},
        body:JSON.stringify({model:s.model||"gpt-4o-mini",messages:[{role:"user",content:prompt}]})});
    }
  }catch(e){ if(e.name==="AbortError")throw new Error("Cancelled."); throw new Error("Network or CORS problem — check internet, or use the offline tutor."); }
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(aiErrorMessage(response.status,JSON.stringify(data).slice(0,300)));
  const text=s.provider==="gemini"?extractGeminiText(data):extractOpenAiText(data);
  if(!text)throw new Error("AI returned an empty answer.");
  return text;
}
async function askAi(action,userText){
  const ctx=aiContext();
  if(session&&session.mode==="exam"&&(action==="explain"||action==="mark")){
    return "Exam mode: I can give a hint now, but I will not reveal or mark answers until you submit.";
  }
  const s=aiSettings();
  const wantLive=s.engine==="live"||(s.engine==="auto"&&s.apiKey);
  if(wantLive){
    try{return await callLiveAi(buildAiPrompt(action,ctx,userText))}
    catch(e){return "Live AI could not answer ("+e.message+")\n\nOffline tutor instead:\n"+offlineTutorAnswer(action,ctx)}
  }
  return offlineTutorAnswer(action,ctx);
}
async function aiFeedback(index,kind){
  const box=document.getElementById("ai-fb-"+index); if(!box||!result)return;
  box.innerHTML='<div class="skeleton"><i></i></div>';
  const q=result.questions[index], entry=result.answers[index]||{};
  const ctx={quiz:result.quiz,question:q,entry,attempt:result,topic:result.quiz.subject+" "+result.quiz.title};
  let text;
  const s=aiSettings();
  if(s.apiKey&&s.engine!=="offline"){
    try{text=await callLiveAi(buildAiPrompt(kind==="mark"?"mark":"explain",ctx,""))}
    catch(e){text="Live AI failed ("+e.message+"). Offline:\n"+(kind==="mark"?offlineMarkShort(q,entry.answer).text:offlineExplain(q,result.quiz,entry))}
  }else text=kind==="mark"?offlineMarkShort(q,entry.answer).text:offlineExplain(q,result.quiz,entry);
  box.innerHTML='<div class="explain"><strong>✨ AI marking assistance</strong> <span class="muted small">(not a final mark)</span><p>'+esc(text)+"</p></div>";
}
function renderAi(){
  const s=aiSettings(), ctx=aiContext();
  shell(crumbs([{label:"AI Tutor"}])+"<h1>✨ AI Tutor</h1>"+
   "<p class='muted'>Context: "+esc(ctx.topic||"Grades 9-12 review")+(session?" · Q "+(session.index+1)+" of "+session.questions.length:"")+". Offline tutor works now. Live AI uses your own key, only in this browser.</p>"+
   (aiReturn==="session"?'<button class="btn primary" id="ai-back">← Back to my question</button>':"")+
   '<div class="toolbar">'+[["explain","Explain this question"],["hint","Give me a hint"],["mark","Mark my short answer"],["why","Why did I miss this?"],["practice","Make 5 practice questions"],["plan","Weak topics / study plan"]]
     .map(x=>'<button class="chip" data-ai-action="'+x[0]+'">'+x[1]+"</button>").join("")+"</div>"+
   '<div class="chat" id="chat">'+(aiChat.length?aiChat.map(m=>'<div class="chat-msg '+m.role+'"><strong>'+(m.role==="user"?"You":"AI Tutor")+"</strong><p>"+esc(m.text)+"</p></div>").join("")
     :'<div class="chat-msg tutor"><strong>AI Tutor</strong><p>Ask me anything, or tap a quick action above. In Exam mode I give hints only until you submit.</p></div>')+"</div>"+
   '<div class="key-row"><input id="ai-input" placeholder="Ask the tutor…" aria-label="Ask the tutor"><button class="btn primary" id="ai-send">Send</button>'+
   (aiBusy?'<button class="btn danger" id="ai-cancel">Cancel</button>':"")+"</div>"+
   '<section class="card ai-settings" style="margin-top:18px"><h2>AI settings</h2>'+
   '<div class="form-grid">'+selectField("Engine","ai-engine",["auto","offline","live"],s.engine)+
   selectField("Provider","ai-provider",["gemini","openai"],s.provider)+
   field("Model (blank = default)","ai-model",s.model)+"</div>"+
   '<div class="field"><label for="ai-key">Your API key '+(s.apiKey?"(saved in this browser — paste a new one to replace)":"")+'</label><div class="key-row"><input id="ai-key" type="password" autocomplete="off" placeholder="'+(s.apiKey?"•••••••• saved":"Paste your key here")+'"><button class="btn" id="ai-show" type="button">Show</button></div></div>'+
   '<p class="muted small">Free Gemini key: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Never put a key in GitHub or share it. Exports never include it.</p>'+
   '<div class="toolbar"><button class="btn primary" id="ai-save">Save settings</button><button class="btn" id="ai-test">Test connection</button><button class="btn danger" id="ai-clear-key">Clear key</button><button class="btn" id="ai-clear-chat">Clear chat</button></div>'+
   '<p id="ai-settings-msg" class="muted"></p></section>');
  const chat=document.getElementById("chat"); chat.scrollTop=chat.scrollHeight;
  const back=document.getElementById("ai-back"); if(back)back.onclick=()=>{aiReturn=null;go("session",true);startTimer()};
  document.querySelectorAll("[data-ai-action]").forEach(b=>b.onclick=()=>sendAi(b.dataset.aiAction,b.textContent));
  document.getElementById("ai-send").onclick=()=>{const v=document.getElementById("ai-input").value.trim();if(v)sendAi("chat",v)};
  document.getElementById("ai-input").onkeydown=e=>{if(e.key==="Enter")document.getElementById("ai-send").click()};
  const cancel=document.getElementById("ai-cancel"); if(cancel)cancel.onclick=()=>{if(aiAbort)aiAbort.abort()};
  document.getElementById("ai-show").onclick=e=>{const k=document.getElementById("ai-key");k.type=k.type==="password"?"text":"password";e.target.textContent=k.type==="password"?"Show":"Hide"};
  document.getElementById("ai-save").onclick=()=>{
    const key=document.getElementById("ai-key").value.trim();
    saveAiSettings({engine:document.getElementById("ai-engine").value,provider:document.getElementById("ai-provider").value,
      model:document.getElementById("ai-model").value.trim(),apiKey:key||aiSettings().apiKey});
    toast("AI settings saved in this browser ✓"); renderAi();
  };
  document.getElementById("ai-clear-key").onclick=()=>{saveAiSettings({apiKey:""});toast("Key cleared");renderAi()};
  document.getElementById("ai-clear-chat").onclick=()=>{aiChat=[];renderAi()};
  document.getElementById("ai-test").onclick=async()=>{
    const msg=document.getElementById("ai-settings-msg"); msg.textContent="Testing…";
    const key=document.getElementById("ai-key").value.trim();
    if(key)saveAiSettings({apiKey:key,provider:document.getElementById("ai-provider").value,model:document.getElementById("ai-model").value.trim()});
    try{const t=await callLiveAi("Reply with exactly: OK");msg.textContent="✓ Live AI works: "+t.slice(0,80)}
    catch(e){msg.textContent="✗ "+e.message}
  };
}
async function sendAi(action,label){
  if(aiBusy)return;
  aiChat.push({role:"user",text:label}); aiBusy=true; renderAi();
  try{const text=await askAi(action,action==="chat"?label:"");aiChat.push({role:"tutor",text})}
  catch(e){aiChat.push({role:"tutor",text:"Sorry — "+e.message})}
  aiBusy=false; renderAi();
}

// ---------- Render + init ----------
function render(){
  ({home:renderHome,units:renderUnits,coverage:renderCoverage,entrance:renderEntrance,setup:renderSetup,
    session:renderSession,result:renderResult,manage:renderManage,ai:renderAi}[view]||renderHome)();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-nav]"); if(!b)return;
  if(view==="session"&&b.dataset.nav==="ai")aiReturn="session";
  go(b.dataset.nav);
});
document.getElementById("theme-toggle").onclick=()=>{saveSettings({theme:settings().theme==="dark"?"light":"dark"});toast(settings().theme==="dark"?"Dark theme":"Light theme")};
document.getElementById("motion-toggle").onclick=()=>{
  const order=["on","reduced","off"], next=order[(order.indexOf(settings().motion)+1)%3];
  saveSettings({motion:next}); toast("Motion: "+next);
};
document.addEventListener("keydown",e=>{
  if(view!=="session"||!session)return;
  if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  const q=session.questions[session.index];
  if(q.type==="mcq"&&/^[a-d1-4]$/i.test(e.key)){
    const L=/[1-4]/.test(e.key)?LETTERS[Number(e.key)-1]:e.key.toUpperCase();
    session.answers[session.index]={answer:L}; saveSession(); renderSession();
  }
  else if(e.key==="ArrowRight")move(1);
  else if(e.key==="ArrowLeft")move(-1);
  else if(e.key.toLowerCase()==="f"){session.flags[session.index]=!session.flags[session.index];saveSession();renderSession()}
});
(async function init(){
  deleteOldHistory();
  applySettings();
  await loadCoverage();
  render();
})();
