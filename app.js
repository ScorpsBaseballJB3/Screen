// Movement Screen Course — app (Build A)
// ───────── state + saving ─────────
const LS = "screenCourse.v1", LSURL = "screenCourse.sheetUrl";
const blank = () => ({ updated: 0, mods: {}, logs: { rel: [], shoulder: [] }, daily: {} });
let S = load(), sheetUrl = localStorage.getItem(LSURL) || "", syncState = "off", dirty = false;
function load() { try { const s = Object.assign(blank(), JSON.parse(localStorage.getItem(LS)) || {}); s.logs = Object.assign({ rel: [], shoulder: [] }, s.logs); return s } catch (e) { return blank() } }
function M(id) { return S.mods[id] || (S.mods[id] = { read: {}, prac: {}, quiz: { best: 0, tries: 0, passed: false } }) }
let pushT;
function save() { S.updated = Date.now(); dirty = true; try { localStorage.setItem(LS, JSON.stringify(S)) } catch (e) { } clearTimeout(pushT); pushT = setTimeout(push, 1200) }
async function push() {
  if (!sheetUrl || !navigator.onLine) { if (sheetUrl) { syncState = "bad"; paintSync() } return }
  syncState = "busy"; paintSync();
  try { await fetch(sheetUrl, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "save", data: S }) }); syncState = "ok"; dirty = false }
  catch (e) { syncState = "bad" }
  paintSync();
}
async function pull() {
  if (!sheetUrl || !navigator.onLine) return;
  syncState = "busy"; paintSync();
  try {
    const j = await (await fetch(sheetUrl + "?action=load&t=" + Date.now())).json();
    if (j && j.data && j.data.updated > (S.updated || 0)) { S = Object.assign(blank(), j.data); localStorage.setItem(LS, JSON.stringify(S)); render() }
    else if (!j.data || j.data.updated < S.updated) await push();
    syncState = "ok";
  } catch (e) { syncState = "bad" }
  paintSync();
}
function paintSync() {
  document.querySelectorAll(".sync").forEach(el => {
    const m = { off: ["", "Saving on this device only (set up Sheet in ⚙︎)"], ok: ["ok", "Saved to Google Sheet"], bad: ["bad", navigator.onLine ? "Can't reach the Sheet — saved on this device" : "Offline — saved on this device, will sync later"], busy: ["", "Saving…"] }[syncState];
    el.innerHTML = `<span class="dot ${m[0]}"></span>${m[1]}`;
  });
}
window.addEventListener("online", () => { if (dirty) push(); else pull() });
function toast(t) { const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 1900) }

// ───────── helpers ─────────
const $ = id => document.getElementById(id);
const v = id => { const e = $(id); return e ? e.value : "" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") };
const daysSince = d => Math.floor((new Date(today()) - new Date(d)) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const MODS = COURSE.modules;
const modById = id => MODS.find(m => m.id === id);
const vid = k => COURSE.videos[k] ? `<a target=_blank href="${COURSE.videos[k].u}">${COURSE.videos[k].t} ▶</a>` : "";

// ───────── progress ─────────
function modProg(mod) {
  const m = M(mod.id), r = mod.learn.filter((_, i) => m.read[i]).length, p = mod.practical.filter(t => m.prac[t.id]).length;
  const total = mod.learn.length + mod.practical.length + 1;
  return { r, p, pct: Math.round((r + p + (m.quiz.passed ? 1 : 0)) / total * 100), done: r === mod.learn.length && p === mod.practical.length && m.quiz.passed };
}
const unlocked = i => i === 0 || M(MODS[i - 1].id).quiz.passed;
const overall = () => Math.round(MODS.reduce((a, m) => a + modProg(m).pct, 0) / (MODS.length + COURSE.coming.length));
function nextStep() {
  for (let i = 0; i < MODS.length; i++) {
    if (!unlocked(i)) break;
    const mod = MODS[i], m = M(mod.id);
    const li = mod.learn.findIndex((_, k) => !m.read[k]);
    if (li >= 0) return { label: `Module ${mod.num} · Lesson ${li + 1}`, sub: mod.learn[li].h, go: { p: "lesson", id: mod.id, i: li } };
    if (!m.quiz.passed) return { label: `Module ${mod.num} quiz`, sub: `Pass at ${COURSE.passMark}% to unlock the next module`, go: { p: "mod", id: mod.id, tab: "quiz" } };
    const t = mod.practical.find(t => !m.prac[t.id]);
    if (t) return { label: `Module ${mod.num} practical`, sub: t.t.replace(/<[^>]+>/g, "").slice(0, 70) + "…", go: { p: "mod", id: mod.id, tab: "prac" } };
  }
  return { label: "You're caught up", sub: "Phase 2 modules are coming. Keep screening players.", go: { p: "screen" } };
}

// ───────── router ─────────
let view = { p: "home" };
const TABS = [["home", "🏠", "Home"], ["learn", "📘", "Learn"], ["screen", "📐", "Screen"], ["players", "👥", "Players"], ["cards", "🃏", "Cards"]];
const tabOf = p => ({ home: "home", settings: "home", learn: "learn", mod: "learn", lesson: "learn", screen: "screen", players: "players", player: "players", cards: "cards" }[p]);
function go(nv) { view = nv; quiz = (nv.p === "mod" && nv.tab === "quiz") ? quiz : null; render(); window.scrollTo(0, 0) }
function render() {
  const pages = { home, settings, learn: learnHome, mod: modView, lesson: lessonView, screen: screenView, players: playersView, player: playerView, cards: cardsView };
  $("app").innerHTML = pages[view.p]();
  $("tabbar").innerHTML = TABS.map(([k, ic, t]) => `<button class="${tabOf(view.p) === k ? "on" : ""}" onclick="go({p:'${k}'})"><span>${ic}</span>${t}</button>`).join("");
  $("fab").classList.toggle("on", ["lesson", "mod", "player"].includes(view.p) || (view.p === "screen" && !scr));
  if (view.p === "lesson") { glossify($("lessonBody")); bindSwipe() }
  paintSync();
}

// ───────── HOME ─────────
function ring(p) { const c = 2 * Math.PI * 32; return `<svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" stroke="#2a3b57" stroke-width="9" fill="none"/><circle cx="40" cy="40" r="32" stroke="var(--acc)" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" fill="#e8eef7" font-size="18" font-weight="700">${p}%</text></svg>` }
function home() {
  const n = nextStep(), pl = players(), due = pl.filter(p => p.due);
  return `<div class="top"><div class="sp"><div class="mut">${COURSE.owner}</div><h1>${COURSE.title}</h1></div><button class="ib" onclick="go({p:'settings'})" aria-label="Settings">⚙︎</button></div>
  <button class="go" onclick='go(${JSON.stringify(n.go)})'><span style="font-size:26px">▶</span><span>${n.label}<small>${esc(n.sub)}</small></span></button>
  <div class="hero">${ring(overall())}<div><b>Learn it by doing it.</b><div class="mut">Players screened: <b style="color:var(--tx)">${pl.length}</b> · Screens logged: <b style="color:var(--tx)">${S.logs.shoulder.length}</b></div></div></div>
  ${dailyCard()}
  ${due.length ? `<div class="card"><h3>🔁 Due for a retest</h3>${due.map(p => `<button class="row" onclick="go({p:'player',name:'${esc(p.name).replace(/'/g, "\\'")}'})"><div class="t"><b>${esc(p.name)}</b><div class="mut">Last screened ${p.days} days ago</div></div><span class="pill blue">RETEST</span></button>`).join("")}</div>` : ""}
  <div class="mut sync" style="text-align:center;margin-top:10px"></div>`;
}
// daily refresher: 3 questions/day from unlocked modules
function dailyQs() {
  const pool = []; MODS.forEach((m, i) => { if (M(m.id).quiz.passed) m.quiz.forEach((q, k) => pool.push([m.id, k])) });
  let seed = +today().replace(/-/g, ""); const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const out = [], used = new Set(); while (out.length < Math.min(3, pool.length)) { const j = Math.floor(rnd() * pool.length); if (!used.has(j)) { used.add(j); out.push(pool[j]) } }
  return out;
}
let dailyPick = {};
function dailyCard() {
  const qs = dailyQs(); if (!qs.length) return `<div class="card"><h3>⚡ Daily refresher</h3><div class="mut">Unlocks after you pass the Module 1 quiz: 3 quick questions a day to keep it fresh.</div></div>`;
  const d = S.daily[today()] || {}, done = qs.every((_, i) => d[i] != null);
  if (done) { const right = qs.filter((_, i) => d[i]).length; return `<div class="card"><h3>⚡ Daily refresher</h3><div class="mut">Done for today: ${right}/3 right. New questions tomorrow.</div></div>` }
  const i = qs.findIndex((_, k) => d[k] == null), [mid, k] = qs[i], q = modById(mid).quiz[k];
  const order = dailyPick.order && dailyPick.key === today() + i ? dailyPick.order : (dailyPick = { key: today() + i, order: shuffle(q.a.map((t, j) => j)), picked: null }).order;
  return `<div class="card"><h3>⚡ Daily refresher <span class="mut">${i + 1}/3</span></h3>${q.pic ? PIC[q.pic] : ""}<div style="margin-bottom:6px">${q.q}</div>
    ${order.map(j => `<button class="opt ${dailyPick.picked != null ? (j === q.c ? "right" : j === dailyPick.picked ? "wrong" : "") : ""}" onclick="dailyAns(${i},${j},${q.c})">${q.a[j]}</button>`).join("")}
    ${dailyPick.picked != null ? `<div class="exp">${q.e}</div><button class="btn" onclick="dailyNext(${i})">Next</button>` : ""}</div>`;
}
function dailyAns(i, j, c) { if (dailyPick.picked != null) return; dailyPick.picked = j; render() }
function dailyNext(i) { const qs = dailyQs(), [mid, k] = qs[i], q = modById(mid).quiz[k]; (S.daily[today()] = S.daily[today()] || {})[i] = dailyPick.picked === q.c; Object.keys(S.daily).forEach(k => { if (daysSince(k) > 14) delete S.daily[k] }); dailyPick = {}; save(); render() }

// ───────── LEARN ─────────
function learnHome() {
  const mods = MODS.map((m, i) => {
    const pr = modProg(m), open = unlocked(i);
    return `<button class="row" onclick="${open ? `go({p:'mod',id:'${m.id}',tab:'lessons'})` : `toast('Pass the Module ${i} quiz first')`}"><div class="num ${pr.done ? "done" : open ? "" : "lock"}">${pr.done ? "✓" : m.num}</div><div class="t"><b>${m.title}</b><div class="mut">${open ? m.sub : "🔒 Pass Module " + i + " to unlock"}</div><div class="bar"><i style="width:${pr.pct}%"></i></div></div></button>`
  }).join("");
  const soon = COURSE.coming.map(m => `<div class="row lock"><div class="num">${m.num}</div><div class="t"><b>${m.title}</b><div class="mut">${m.sub} · coming in Phase 2</div></div></div>`).join("");
  return `<h1>Learn</h1><div class="mut" style="margin-bottom:12px">Pass each quiz at ${COURSE.passMark}% to unlock the next module.</div>${mods}${soon}`;
}
function modView() {
  const mod = modById(view.id), pr = modProg(mod);
  const seg = [["lessons", "Lessons"], ["prac", "Practical"], ["quiz", "Quiz"]].map(([k, t]) => `<button class="${view.tab === k ? "on" : ""}" onclick="view.tab='${k}';quiz=null;render()">${t}</button>`).join("");
  return `<div class="top"><button class="ib" onclick="go({p:'learn'})">‹ Learn</button><div class="sp"></div><span class="pill ${pr.done ? "ok" : "warn"}">${pr.done ? "Complete" : pr.pct + "%"}</span></div>
  <div class="mut">Module ${mod.num} · ${mod.time}</div><h1>${mod.title}</h1><div class="mut">${mod.sub}</div>
  <div class="seg">${seg}</div>${{ lessons: lessonsList, prac: pracTab, quiz: quizTab }[view.tab](mod)}<div class="mut sync" style="text-align:center;margin-top:12px"></div>`;
}
function lessonsList(mod) {
  const m = M(mod.id);
  return mod.learn.map((s, i) => `<button class="row" onclick="go({p:'lesson',id:'${mod.id}',i:${i}})"><span class="chk ${m.read[i] ? "on" : ""}">${m.read[i] ? "✓" : ""}</span><div class="t"><b>${i + 1}. ${s.h}</b></div><span class="mut">›</span></button>`).join("")
    + `<details class="card" style="margin-top:12px"><summary><b>Research behind this module</b></summary><ul class="src">${mod.sources.map(s => `<li>${s}</li>`).join("")}</ul></details>`;
}
function lessonView() {
  const mod = modById(view.id), i = view.i, s = mod.learn[i], m = M(mod.id), n = mod.learn.length;
  return `<div class="top"><button class="ib" onclick="go({p:'mod',id:'${mod.id}',tab:'lessons'})">‹ Lessons</button><div class="sp"></div><span class="mut">${i + 1} / ${n}</span></div>
  <div class="steps">${mod.learn.map((_, k) => `<i class="${m.read[k] || k === i ? "on" : ""}"></i>`).join("")}</div>
  <div class="card" id="lessonCard"><h2>${s.h}</h2>${PIC[s.pic] || ""}<div class="body" id="lessonBody">${s.body.map(b => /^<(ul|ol|table)/.test(b) ? b : `<p>${b}</p>`).join("")}</div>
  <button class="btn ${m.read[i] ? "s2" : ""}" onclick="gotIt()">${m.read[i] ? "Got it ✓" : i < n - 1 ? "Got it → next" : "Got it → quiz"}</button></div>
  <div class="btns"><button class="btn s2" ${i ? "" : "disabled style='opacity:.4'"} onclick="go({p:'lesson',id:'${mod.id}',i:${i - 1}})">‹ Back</button><button class="btn s2" onclick="${i < n - 1 ? `go({p:'lesson',id:'${mod.id}',i:${i + 1}})` : `go({p:'mod',id:'${mod.id}',tab:'quiz'})`}">${i < n - 1 ? "Next ›" : "Quiz ›"}</button></div>
  <div class="mut" style="text-align:center;margin-top:8px">Swipe left or right to move between lessons · tap <span class="gl">dotted words</span> for a quick meaning</div>`;
}
function gotIt() { const mod = modById(view.id), m = M(mod.id); m.read[view.i] = true; save(); if (view.i < mod.learn.length - 1) go({ p: "lesson", id: mod.id, i: view.i + 1 }); else go({ p: "mod", id: mod.id, tab: "quiz" }) }
function bindSwipe() {
  const el = $("lessonCard"); let x0 = null, y0 = null;
  el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }, { passive: true });
  el.addEventListener("touchend", e => {
    if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .7) return;
    const n = modById(view.id).learn.length;
    if (dx < 0 && view.i < n - 1) go({ p: "lesson", id: view.id, i: view.i + 1 });
    if (dx > 0 && view.i > 0) go({ p: "lesson", id: view.id, i: view.i - 1 });
  }, { passive: true });
}
// glossary: underline terms in lesson text
function glossify(root) {
  if (!root) return; const terms = Object.keys(COURSE.glossary).sort((a, b) => b.length - a.length);
  const re = new RegExp("\\b(" + terms.map(t => t.replace(/[-]/g, "\\-")).join("|") + ")\\b", "i"); const seen = new Set();
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
  nodes.forEach(nd => {
    if (nd.parentNode.closest("a,th,.gl")) return; const m = nd.nodeValue.match(re); if (!m) return;
    const key = terms.find(t => t.toLowerCase() === m[1].toLowerCase()); if (seen.has(key)) return; seen.add(key);
    const span = document.createElement("span"); span.className = "gl"; span.textContent = m[1]; span.onclick = () => showGloss(key);
    const after = nd.splitText(m.index); after.nodeValue = after.nodeValue.slice(m[1].length); nd.parentNode.insertBefore(span, after);
  });
}
function showGloss(k) { const p = $("pop"); p.innerHTML = `<b>${esc(k)}</b><br>${esc(COURSE.glossary[k])}<div class="mut" style="margin-top:6px">tap to close</div>`; p.classList.add("on") }

// practical
function pracTab(mod) {
  const m = M(mod.id);
  let h = `<div class="card">` + mod.practical.map(t => `<div class="row" style="border:0;background:none;padding:10px 0;margin:0" onclick="M('${mod.id}').prac['${t.id}']=!M('${mod.id}').prac['${t.id}'];save();render()"><span class="chk ${m.prac[t.id] ? "on" : ""}">${m.prac[t.id] ? "✓" : ""}</span><div class="t">${t.t}</div></div>`).join("") + `</div>`;
  if (mod.practical.some(t => t.log === "rel")) h += relLog();
  if (mod.practical.some(t => t.log === "shoulder")) h += `<div class="card"><h3>Screen your players</h3><div class="mut">Use the Screen tab: it walks you through each test step by step. You've logged <b style="color:var(--tx)">${players().length}</b> player${players().length === 1 ? "" : "s"} so far.</div><button class="btn" onclick="startScreen()">📐 Start a screen</button></div>`;
  return h;
}
function relLog() {
  const rows = S.logs.rel.map(r => { const d = Math.abs(r.a - r.b); return `<div class="flag"><span>${esc(r.name)} · ${r.a}° / ${r.b}°</span><span class="pill ${d <= 5 ? "ok" : "bad"}">${d <= 5 ? "within 5° ✓" : "off by " + d + "°"}</span></div>` }).join("");
  return `<div class="card"><h3>Repeat-test log</h3><div class="g2"><div><label>Player</label><input id="rn"></div><div><label>Date</label><input id="rd" type="date" value="${today()}"></div><div><label>Try 1 (°)</label><input id="ra" type="number" inputmode="numeric"></div><div><label>Try 2, 10 min later (°)</label><input id="rb" type="number" inputmode="numeric"></div></div><button class="btn" onclick="addRel()">Save</button>${rows}</div>`;
}
function addRel() { const n = v("rn"), a = +v("ra"), b = +v("rb"); if (!n || !a || !b) return toast("Fill in all three"); S.logs.rel.push({ name: n, date: v("rd"), a, b }); save(); render(); toast(Math.abs(a - b) <= 5 ? "Within 5° — nice" : "Off by more than 5° — check your setup and redo") }

// quiz
let quiz = null;
function startQuiz(id) { const mod = modById(id); quiz = { id, qs: shuffle(mod.quiz).slice(0, COURSE.quizSize).map(q => ({ q: q.q, pic: q.pic, e: q.e, o: shuffle(q.a.map((t, i) => ({ t, r: i === q.c }))) })), i: 0, right: 0, picked: null }; render(); scrollTo(0, 0) }
function pick(k) { if (quiz.picked != null) return; quiz.picked = k; if (quiz.qs[quiz.i].o[k].r) quiz.right++; render() }
function nextQ() { quiz.i++; quiz.picked = null; if (quiz.i >= quiz.qs.length) { const pct = Math.round(quiz.right / quiz.qs.length * 100), m = M(quiz.id); m.quiz.tries++; m.quiz.best = Math.max(m.quiz.best, pct); if (pct >= COURSE.passMark) m.quiz.passed = true; quiz.done = pct; save() } render(); scrollTo(0, 0) }
function quizTab(mod) {
  const m = M(mod.id);
  if (!quiz || quiz.id !== mod.id) return `<div class="card"><h3>Module ${mod.num} quiz</h3><p class="mut">${COURSE.quizSize} questions pulled at random from a pool of ${mod.quiz.length}, so every try is different. Real-world scenarios plus spot-the-mistake pictures. Open book: the 🃏 button pulls up your cheat cards. ${COURSE.passMark}% to pass.</p><p>Best score: <b>${m.quiz.best}%</b> · Tries: ${m.quiz.tries} ${m.quiz.passed ? '<span class="pill ok">PASSED</span>' : ""}</p><button class="btn" onclick="startQuiz('${mod.id}')">${m.quiz.tries ? "Retake quiz" : "Start quiz"}</button></div>`;
  if (quiz.done != null) { const pass = quiz.done >= COURSE.passMark, nxt = MODS[MODS.indexOf(mod) + 1]; return `<div class="card" style="text-align:center"><h2>${quiz.done}%</h2><p><span class="pill ${pass ? "ok" : "bad"}">${pass ? "PASSED" : "Not yet — need " + COURSE.passMark + "%"}</span></p><p class="mut">${pass ? (nxt ? "Module " + nxt.num + " is unlocked. Don't forget the practical." : "Phase 2 modules are coming next.") : "Read the explanations you missed, use the cheat cards, and retake it. You'll get different questions."}</p><button class="btn" onclick="quiz=null;render()">Done</button></div>` }
  const q = quiz.qs[quiz.i];
  return `<div class="card"><div class="mut">Question ${quiz.i + 1} of ${quiz.qs.length} · ${quiz.right} right</div><div class="bar" style="margin-bottom:12px"><i style="width:${quiz.i / quiz.qs.length * 100}%"></i></div>${q.pic ? PIC[q.pic] : ""}<h3>${q.q}</h3>
  ${q.o.map((o, k) => `<button class="opt ${quiz.picked != null ? (o.r ? "right" : k === quiz.picked ? "wrong" : "") : ""}" onclick="pick(${k})">${o.t}</button>`).join("")}
  ${quiz.picked != null ? `<div class="exp"><b>${q.o[quiz.picked].r ? "✓ Right." : "✗ Not quite."}</b> ${q.e}</div><button class="btn" onclick="nextQ()">${quiz.i + 1 < quiz.qs.length ? "Next" : "See score"}</button>` : ""}</div>`;
}

// ───────── FLAGS ─────────
const TESTS = [
  { k: "ir", t: "Internal rotation (IR)", pic: "ir", vid: "rot", cue: ["On back, arm 90° out, elbow 90°, towel under the arm", "PIN the front of the shoulder", "Forearm falls toward the feet", "Stop when the shoulder rolls up into your hand"] },
  { k: "er", t: "External rotation (ER)", pic: "er", vid: "rot", cue: ["Same setup as IR", "Forearm falls back toward the head", "Stop at firm feel or if the low back arches"] },
  { k: "fl", t: "Flexion (overhead reach)", pic: "flex", vid: "flex", cue: ["On back, knees bent, low back flat", "Straight arm overhead, thumb up", "Stop when the low back starts to arch"], opt: true },
  { k: "cb", t: "Cross-body reach", pic: "cross", vid: "crosstest", cue: ["Pin the outside edge of the shoulder blade", "Arm straight up, then across the chest", "Stop when the blade lifts into your hand; measure from straight up"], opt: true }
];
function flags(e) {
  const out = [], hs = e.level === "HS / youth", has = k => e["g_" + k] != null && e["t_" + k] != null && e["g_" + k] !== "" && e["t_" + k] !== "";
  const add = (t, val, flagAt, bad, txt, ref) => out.push({ t, txt, lvl: bad && val >= (ref || 15) ? "ref" : bad ? "flag" : "ok", val });
  if (e.pain) out.push({ t: "Pain", txt: "Pain reported — stop and refer", lvl: "ref" });
  if (has("ir")) { const d = e.g_ir - e.t_ir, f = hs ? 25 : 20; add("IR loss", d, f, d >= f, `${d}° (flag ${f}°)`, f * 2) }
  if (has("ir") && has("er")) { const ga = e.g_ir + e.g_er, ta = e.t_ir + e.t_er, d = ga - ta; add("Total arc", d, 5, d >= 5, `${ta}° vs ${ga}° → ${d > 0 ? d + "° short" : "OK"}`); const eg = e.t_er - e.g_er; out.push({ t: "ER gain", txt: `${eg}° more (want 5°+)`, lvl: eg < 5 ? "flag" : "ok", val: eg }) }
  if (has("fl")) { const d = e.g_fl - e.t_fl; add("Flexion", d, 5, d >= 5, `${d > 0 ? d + "° short" : "OK"} (flag 5°)`) }
  if (has("cb")) { const d = e.g_cb - e.t_cb; if (hs) add("Cross-body", d, 15, d >= 15, `${d > 0 ? d + "° short" : "OK"} (flag 15°)`, 30); else out.push({ t: "Cross-body", txt: `${d > 0 ? d + "° short" : "OK"} (no college flag — compare over time)`, lvl: "ok" }) }
  return out;
}
const drillsFor = t => COURSE.drills.filter(d => d.fixes.includes(t));
function flagHtml(fl, withDrills = true) {
  if (!fl.length) return ""; return fl.map(x => `<div class="flag"><span><b>${x.t}</b> <span class="mut">${x.txt}</span>${x.lvl === "ref" ? `<br><span style="color:var(--bad)">→ REFER to the AT before training it</span>` : x.lvl === "flag" && withDrills ? `<br><span class="mut" style="color:var(--tx)">→ ${drillsFor(x.t).slice(0, 2).map(d => `<a href="#" onclick="event.preventDefault();openDrill('${d.id}')">${d.t}</a>`).join(" · ")}</span>` : ""}</span><span class="pill ${x.lvl === "ok" ? "ok" : x.lvl === "ref" ? "bad" : "warn"}">${x.lvl === "ok" ? "OK" : x.lvl === "ref" ? "REFER" : "FLAG"}</span></div>`).join("");
}
const statusOf = fl => fl.some(x => x.lvl === "ref") ? "ref" : fl.some(x => x.lvl === "flag") ? "flag" : "ok";

// ───────── SCREEN (guided) ─────────
let scr = null;
function startScreen(pre) { scr = { step: 0, e: Object.assign({ level: "College", date: today() }, pre || {}) }; go({ p: "screen" }) }
function screenView() {
  if (!scr) return `<h1>Screen</h1><div class="mut" style="margin-bottom:12px">Guided screen: one test at a time, glove arm first. Measure before throwing or lifting.</div><button class="go" onclick="startScreen()"><span style="font-size:26px">📐</span><span>Start a new screen<small>About 5 minutes per player</small></span></button>
    ${players().length ? `<div class="card"><h3>Retest a player</h3>${players().slice(0, 8).map(p => `<button class="row" onclick='startScreen(${JSON.stringify({ name: p.name, pos: p.last.pos, level: p.last.level })})'><div class="t"><b>${esc(p.name)}</b><div class="mut">${esc(p.last.pos || "")} · last ${p.days}d ago</div></div>${p.due ? '<span class="pill blue">DUE</span>' : ""}</button>`).join("")}</div>` : ""}`;
  const st = scr.step, total = TESTS.length + 2, e = scr.e;
  const head = `<div class="top"><button class="ib" onclick="if(confirm('Quit this screen? It won\\'t be saved.')){scr=null;render()}">✕</button><div class="sp"></div><span class="mut">Step ${st + 1} of ${total}</span><button class="ib" onclick="openSheet()" aria-label="Cheat cards">🃏</button></div><div class="steps">${Array.from({ length: total }, (_, k) => `<i class="${k <= st ? "on" : ""}"></i>`).join("")}</div>`;
  if (st === 0) {
    const names = [...new Set(S.logs.shoulder.map(x => x.name))];
    return head + `<div class="card"><h2>Who are you screening?</h2><label>Player</label><input id="sn" list="pnames" value="${esc(e.name || "")}" autocomplete="off"><datalist id="pnames">${names.map(n => `<option value="${esc(n)}">`).join("")}</datalist>
    <div class="g2"><div><label>Position</label><input id="sp" value="${esc(e.pos || "")}" placeholder="RHP, C, SS…"></div><div><label>Date</label><input id="sd" type="date" value="${e.date}"></div></div>
    <label>Level</label><div class="seg" style="margin:0">${["College", "HS / youth"].map(l => `<button class="${e.level === l ? "on" : ""}" onclick="scrSave0();scr.e.level='${l}';render()">${l}</button>`).join("")}</div>
    <div class="exp" style="margin-top:12px">✅ Before throwing or lifting · ✅ Goniometer ready · ✅ Glove arm first</div>
    <button class="btn" onclick="scrSave0();if(!scr.e.name)return toast('Add the player\\'s name');scr.step=1;render()">Start tests ›</button></div>`;
  }
  if (st <= TESTS.length) {
    const T = TESTS[st - 1];
    return head + `<div class="card"><h2>${T.t}</h2>${PIC[T.pic]}<ul style="margin:0 0 6px;padding-left:20px">${T.cue.map(c => `<li>${c}</li>`).join("")}</ul>
    ${T.vid ? `<a class="btn s2" style="text-align:center;text-decoration:none;margin:0 0 6px" target="_blank" href="${COURSE.videos[T.vid].u}">▶ Watch how: ${COURSE.videos[T.vid].t}</a>` : ""}
    <div class="g2 big"><div><label>Glove arm °</label><input id="g" type="number" inputmode="numeric" value="${e["g_" + T.k] ?? ""}"></div><div><label>Throwing arm °</label><input id="t" type="number" inputmode="numeric" value="${e["t_" + T.k] ?? ""}"></div></div>
    <button class="painbtn ${e.pain ? "on" : ""}" onclick="scrKeep();scr.e.pain=!scr.e.pain;render()">${e.pain ? "⚠️ Pain reported — this player will be flagged REFER" : "Pain during this test? Tap here"}</button>
    <div class="btns"><button class="btn s2" onclick="scrKeep();scr.step--;render()">‹ Back</button><button class="btn" onclick="scrNext(${T.opt ? 1 : 0})">${T.opt ? "Next ›" : "Next ›"}</button></div>
    ${T.opt ? `<button class="btn s2" onclick="scrKeep();scr.step++;render()">Skip this test</button>` : ""}</div>`;
  }
  const fl = flags(e);
  return head + `<div class="card"><h2>${esc(e.name)}</h2><div class="mut">${esc(e.pos || "")} · ${e.level} · ${e.date}</div>${flagHtml(fl)}
    <label>Notes / fix plan</label><textarea id="snote" rows="3">${esc(e.notes || "")}</textarea>
    <div class="btns"><button class="btn s2" onclick="scr.e.notes=v('snote');scr.step--;render()">‹ Back</button><button class="btn" onclick="scrFinish()">Save screen ✓</button></div></div>`;
}
function scrSave0() { Object.assign(scr.e, { name: v("sn").trim(), pos: v("sp").trim(), date: v("sd") || today() }) }
function scrKeep() { const T = TESTS[scr.step - 1]; if (!T) return; const g = v("g"), t = v("t"); scr.e["g_" + T.k] = g === "" ? null : +g; scr.e["t_" + T.k] = t === "" ? null : +t }
function scrNext(opt) { scrKeep(); const T = TESTS[scr.step - 1]; if (!opt && (scr.e["g_" + T.k] == null || scr.e["t_" + T.k] == null)) return toast("Enter both arms"); scr.step++; render(); scrollTo(0, 0) }
function scrFinish() { scr.e.notes = v("snote"); const e = Object.assign({}, scr.e); S.logs.shoulder.push(e); save(); const pd = S.logs.shoulder.filter(x => x.name === e.name).length; scr = null; toast("Screen saved"); go({ p: "player", name: e.name }); if (pd === 1) autoPrac() }
function autoPrac() { const n = players().length, m = M("m2"); ["s1", "s2", "s3"].forEach((id, i) => { if (n > i) m.prac[id] = true }); save() }

// ───────── PLAYERS ─────────
function players() {
  const by = {}; S.logs.shoulder.forEach((e, i) => { (by[e.name] = by[e.name] || []).push(Object.assign({ _i: i }, e)) });
  return Object.entries(by).map(([name, list]) => {
    list.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a._i - b._i);
    const last = list[list.length - 1], fl = flags(last), days = daysSince(last.date);
    let improving = false; if (list.length > 1) { const a = flags(list[0]).filter(x => x.lvl !== "ok").length, b = fl.filter(x => x.lvl !== "ok").length; const ia = list[0].g_ir - list[0].t_ir, ib = last.g_ir - last.t_ir; improving = b < a || ia - ib > 5 }
    return { name, list, last, fl, st: statusOf(fl), days, due: days >= 28, improving };
  }).sort((a, b) => ({ ref: 0, flag: 1, ok: 2 }[a.st] - { ref: 0, flag: 1, ok: 2 }[b.st]) || a.name.localeCompare(b.name));
}
let pFilter = "all", pSearch = "";
function playersView() {
  const all = players(), cnt = { ref: 0, flag: 0, ok: 0 }; all.forEach(p => cnt[p.st]++);
  const list = all.filter(p => (pFilter === "all" || (pFilter === "due" ? p.due : pFilter === "up" ? p.improving : p.st === pFilter)) && p.name.toLowerCase().includes(pSearch.toLowerCase()));
  const chip = (k, t) => `<button class="${pFilter === k ? "on" : ""}" onclick="pFilter='${k}';render()">${t}</button>`;
  return `<div class="top"><h1 class="sp">Players</h1><button class="ib" onclick="startScreen()">＋ Screen</button></div>
  <div class="g2" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px">${[["ref", "Refer", "bad"], ["flag", "Flagged", "warn"], ["ok", "Clean", "ok"]].map(([k, t, c]) => `<div class="card" style="text-align:center;padding:10px;margin:0" onclick="pFilter='${k}';render()"><div style="font-size:24px;font-weight:700;color:var(--${c})">${cnt[k]}</div><div class="mut">${t}</div></div>`).join("")}</div>
  <input placeholder="Search players" value="${esc(pSearch)}" oninput="pSearch=this.value;clearTimeout(window._ps);window._ps=setTimeout(()=>{render();const i=document.querySelector('input');i.focus();i.setSelectionRange(i.value.length,i.value.length)},250)">
  <div class="seg">${chip("all", "All")}${chip("up", "Improving")}${chip("due", "Retest due")}</div>
  ${list.length ? list.map(p => `<button class="row" onclick="go({p:'player',name:'${esc(p.name).replace(/'/g, "\\'")}'})"><div class="t"><b>${esc(p.name)}</b> <span class="mut">${esc(p.last.pos || "")}</span><div class="mut">${p.list.length} screen${p.list.length > 1 ? "s" : ""} · last ${p.days === 0 ? "today" : p.days + "d ago"}</div></div>
    <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end"><span class="pill ${p.st === "ok" ? "ok" : p.st === "ref" ? "bad" : "warn"}">${p.st === "ok" ? "CLEAN" : p.st === "ref" ? "REFER" : p.fl.filter(x => x.lvl === "flag").length + " FLAG" + (p.fl.filter(x => x.lvl === "flag").length > 1 ? "S" : "")}</span>${p.improving ? '<span class="pill ok">▲ IMPROVING</span>' : ""}${p.due ? '<span class="pill blue">RETEST</span>' : ""}</div></button>`).join("") : `<div class="card mut">No players here yet. Tap ＋ Screen to log your first one.</div>`}`;
}
function playerView() {
  const p = players().find(x => x.name === view.name); if (!p) return `<button class="ib" onclick="go({p:'players'})">‹ Players</button><div class="card">Player not found.</div>`;
  const first = p.list[0], last = p.last, multi = p.list.length > 1;
  const rows = [["IR", "ir"], ["ER", "er"], ["Flexion", "fl"], ["Cross-body", "cb"]].filter(([, k]) => last["t_" + k] != null).map(([t, k]) => {
    const ch = multi && first["t_" + k] != null ? last["t_" + k] - first["t_" + k] : null;
    return `<tr><td>${t}</td><td>${last["g_" + k] ?? "—"}°</td><td>${last["t_" + k]}°</td>${multi ? `<td>${first["t_" + k] ?? "—"}°</td><td class="${ch > 0 ? "up" : ch < 0 ? "down" : ""}">${ch == null ? "—" : (ch > 0 ? "+" : "") + ch + "°"}</td>` : ""}</tr>`
  }).join("");
  return `<div class="top"><button class="ib" onclick="go({p:'players'})">‹ Players</button><div class="sp"></div>${p.due ? '<span class="pill blue">RETEST DUE</span>' : ""}</div>
  <h1>${esc(p.name)}</h1><div class="mut">${esc(last.pos || "")} · ${last.level} · last screened ${last.date}</div>
  <div class="card" style="margin-top:12px"><h3>Latest screen</h3>${flagHtml(p.fl)}</div>
  <div class="card"><h3>${multi ? "Before → now (throwing arm)" : "Numbers"}</h3><table class="std cmp"><tr><th>Test</th><th>Glove</th><th>Throw</th>${multi ? `<th>First</th><th>Change</th>` : ""}</tr>${rows}</table>${multi ? `<div class="mut">First screen ${first.date} → latest ${last.date}. Changes under 5° are noise.</div>` : ""}</div>
  <div class="card"><h3>Notes / fix plan</h3><textarea rows="3" onchange="S.logs.shoulder[${last._i}].notes=this.value;save();toast('Saved')">${esc(last.notes || "")}</textarea></div>
  <div class="btns"><button class="btn" onclick='startScreen(${JSON.stringify({ name: p.name, pos: last.pos, level: last.level })})'>🔁 Retest</button><button class="btn s2" onclick="reportCard('${esc(p.name).replace(/'/g, "\\'")}')">📄 Report card</button></div>
  <details class="card" style="margin-top:12px"><summary><b>All screens (${p.list.length})</b></summary>${p.list.slice().reverse().map(e => { const f = flags(e), s = statusOf(f); return `<div class="flag"><span>${e.date} · IR ${e.g_ir}/${e.t_ir} · ER ${e.g_er}/${e.t_er}</span><span><span class="pill ${s === "ok" ? "ok" : s === "ref" ? "bad" : "warn"}">${s.toUpperCase()}</span> <button class="ib" style="padding:4px 8px" onclick="if(confirm('Delete the ${e.date} screen?')){S.logs.shoulder.splice(${e._i},1);save();render()}">🗑</button></span></div>` }).join("")}</details>`;
}
// report card (no pain / refer / notes)
function reportCard(name) {
  const p = players().find(x => x.name === name), last = p.last, first = p.list[0], multi = p.list.length > 1;
  const work = p.fl.filter(x => x.lvl === "flag"), drills = [...new Map(work.flatMap(x => drillsFor(x.t)).map(d => [d.id, d])).values()].slice(0, 4);
  const rows = [["Internal rotation", "ir"], ["External rotation", "er"], ["Overhead reach", "fl"], ["Cross-body reach", "cb"]].filter(([, k]) => last["t_" + k] != null).map(([t, k]) => `<tr><td>${t}</td><td>${last["g_" + k] ?? "—"}°</td><td>${last["t_" + k]}°</td>${multi ? `<td>${first["t_" + k] ?? "—"}°</td>` : ""}</tr>`).join("");
  $("print").innerHTML = `<h1>Movement Screen — ${esc(p.name)}</h1><div>${esc(last.pos || "")} · ${last.level} · ${last.date} · ${COURSE.owner}</div>
  <table><tr><th>Test</th><th>Glove arm</th><th>Throwing arm</th>${multi ? `<th>First screen (${first.date})</th>` : ""}</tr>${rows}</table>
  <div class="box"><b>What we're working on</b>${work.length ? `<ul>${work.map(x => `<li>${x.t === "IR loss" ? "Internal rotation on the throwing side" : x.t === "Total arc" ? "Total shoulder rotation on the throwing side" : x.t === "ER gain" ? "External rotation / mid-back mobility" : x.t === "Flexion" ? "Overhead reach" : "Back-of-shoulder mobility"}</li>`).join("")}</ul>` : p.st === "ref" ? `<p>We'll go over next steps together.</p>` : `<p>No movement gaps right now. Keep up the maintenance work.</p>`}</div>
  ${drills.length ? `<div class="box"><b>Daily plan</b><ul>${drills.map(d => `<li><b>${d.t}</b>: ${d.dose}</li>`).join("")}</ul></div>` : ""}
  <div>Next screen: in about 4–6 weeks. Questions? Text Coach Brooks.</div>`;
  setTimeout(() => window.print(), 50);
}

// ───────── CARDS (cards, drills, glossary, search) ─────────
let cSearch = "";
function cardsBody(q) {
  q = (q || "").toLowerCase().trim(); const hit = s => !q || s.toLowerCase().includes(q);
  const cards = MODS.flatMap(m => m.cards.map(c => Object.assign({ mod: m }, c))).filter(c => hit(c.t + " " + c.lines.join(" ")));
  const dr = COURSE.drills.filter(d => hit(d.t + " " + d.fixes.join(" ") + " " + d.how.join(" ")));
  const gl = Object.entries(COURSE.glossary).filter(([k, d]) => hit(k + " " + d));
  const ls = q ? MODS.flatMap(m => m.learn.map((s, i) => ({ m, s, i }))).filter(x => hit(x.s.h + " " + x.s.body.join(" ").replace(/<[^>]+>/g, ""))) : [];
  return `${ls.length ? `<h3>Lessons</h3>${ls.map(x => `<button class="row" onclick="closeSheet();go({p:'lesson',id:'${x.m.id}',i:${x.i}})"><div class="t"><b>${x.s.h}</b><div class="mut">Module ${x.m.num}</div></div>›</button>`).join("")}` : ""}
  ${cards.length ? `<h3>Cheat cards</h3>${cards.map(c => `<div class="cc"><b>${c.t} <span class="mut">· M${c.mod.num}</span></b>${c.lines.map(l => `<div>${l}</div>`).join("")}</div>`).join("")}` : ""}
  ${dr.length ? `<h3>Drill library</h3>${dr.map(d => `<button class="row" onclick="openDrill('${d.id}')"><div class="t"><b>${d.t}</b><div class="mut">Fixes: ${d.fixes.join(", ")} · ${d.dose}</div></div>›</button>`).join("")}` : ""}
  ${gl.length ? `<h3>Glossary</h3><div class="card">${gl.map(([k, d]) => `<div class="flag" style="display:block"><b>${k}</b> — <span class="mut" style="color:var(--tx)">${d}</span></div>`).join("")}</div>` : ""}
  ${!ls.length && !cards.length && !dr.length && !gl.length ? `<div class="card mut">Nothing found for "${esc(q)}".</div>` : ""}`;
}
function cardsView() { return `<h1>Cards</h1><div class="mut" style="margin-bottom:10px">Cheat cards, drills and plain-word meanings. Search anything.</div><input id="cs" placeholder="Search: flexion, cross-body, refer…" value="${esc(cSearch)}" oninput="cSearch=this.value;$('cbody').innerHTML=cardsBody(cSearch)"><div id="cbody" style="margin-top:12px">${cardsBody(cSearch)}</div>` }
function openSheet() { const s = $("sheet"); s.innerHTML = `<div class="in" onclick="event.stopPropagation()"><div class="top"><h2 class="sp" style="margin:0">Cheat cards</h2><button class="ib" onclick="closeSheet()">Close</button></div><input placeholder="Search…" oninput="$('sbody').innerHTML=cardsBody(this.value)"><div id="sbody" style="margin-top:10px">${cardsBody("")}</div></div>`; s.onclick = closeSheet; s.classList.add("on") }
function closeSheet() { $("sheet").classList.remove("on") }
function openDrill(id) {
  const d = COURSE.drills.find(x => x.id === id), s = $("sheet");
  s.innerHTML = `<div class="in" onclick="event.stopPropagation()"><div class="top"><h2 class="sp" style="margin:0">${d.t}</h2><button class="ib" onclick="closeSheet()">Close</button></div>${PIC[d.pic] || ""}
  <div><span class="pill warn">${d.dose}</span></div><div class="mut" style="margin:8px 0">Fixes: ${d.fixes.join(", ")}</div>
  <h3>How</h3><ol>${d.how.map(h => `<li>${h}</li>`).join("")}</ol><h3>Common mistakes</h3><ul>${d.miss.map(h => `<li>${h}</li>`).join("")}</ul>${d.v ? `<p>${vid(d.v)}</p>` : ""}</div>`;
  s.onclick = closeSheet; s.classList.add("on");
}

// ───────── SETTINGS ─────────
function settings() {
  return `<div class="top"><button class="ib" onclick="go({p:'home'})">‹ Home</button></div><h1>Settings</h1>
  <div class="card"><h3>Google Sheet saving</h3><p class="mut">Paste your Sheet's web app link once on each device (phone and laptop). Then your progress follows you.</p>
  <label>Web app link</label><input id="su" value="${esc(sheetUrl)}" placeholder="https://script.google.com/macros/s/…/exec">
  <button class="btn" onclick="sheetUrl=v('su').trim();localStorage.setItem(LSURL,sheetUrl);toast('Link saved');pull()">Save link and sync</button><div class="mut sync" style="margin-top:10px"></div></div>
  <div class="card"><h3>Add to your home screen</h3><p class="mut"><b>iPhone:</b> Safari → Share → Add to Home Screen.<br><b>Android:</b> Chrome → ⋮ → Add to Home screen.<br>Works offline once it's been opened.</p></div>
  <div class="card"><h3>Backup</h3><button class="btn s2" onclick="navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast('Copied'))">Copy my progress</button></div>`;
}

// ───────── start ─────────
render(); pull();
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") pull() });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { });
