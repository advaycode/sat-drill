/* SAT Drill: runs on the SAT Suite Educator Question Bank page and loads questions live from College Board. */
(function () {
  if (!/collegeboard\.org$/.test(location.hostname)) {
    if (confirm("SAT Drill runs on College Board's question bank. Open it now?")) location.href = "https://satsuiteeducatorquestionbank.collegeboard.org/digital/search";
    return;
  }
  var old = document.getElementById("n23"); if (old) old.remove();
  var API = "https://qbank-api.collegeboard.org/msreportingquestionbank-prod/questionbank/digital/";
  var DOM = { INI: "Information and Ideas", CAS: "Craft and Structure", EOI: "Expression of Ideas", SEC: "Standard English Conventions" };
  var SETS = { nov: "New Nov 23, 2026: medium and hard", novall: "New Nov 23, 2026: all", all: "All Reading and Writing" };
  var L = ["A", "B", "C", "D"];
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function post(path, body) { return fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  async function sha(s) { var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }

  var CSS = '#n23{position:fixed;inset:0;z-index:2147483000;background:var(--bg);color:var(--ink);font:15px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;display:flex;flex-direction:column;--bg:#f6f5f1;--card:#fff;--ink:#16161a;--mute:#6d6d76;--line:#e3e1da;--good:#1a7f4b;--goodbg:#e3f4ea;--bad:#b3261e;--badbg:#fbe6e4;--med:#8a5a00;--medbg:#f6e7c4;--hard:#8c1d40;--hardbg:#f7dfe7;--easy:#24607a;--easybg:#dcedf4;--pick:#eef0ff;--pl:#4a56d8;--hl:#ffe680;--hlb:#b9dcff;--hlp:#ffc2e0}#n23.dk{--bg:#121214;--card:#1b1b1f;--ink:#f1f0ec;--mute:#9a9aa3;--line:#2c2c33;--good:#5fd396;--goodbg:#173325;--bad:#ff8a80;--badbg:#3a1a18;--med:#f0c060;--medbg:#3a2e12;--hard:#ff9dbb;--hardbg:#3b1a26;--easy:#8fd0ea;--easybg:#163240;--pick:#22264a;--pl:#8f99ff;--hl:#7a6514;--hlb:#1d4f7a;--hlp:#7a2552}#n23 *{box-sizing:border-box}#n23 button,#n23 select,#n23 input{font:inherit;color:inherit}#n23 .top{display:flex;gap:14px;align-items:center;padding:10px 18px;background:var(--card);border-bottom:1px solid var(--line);flex-wrap:wrap}#n23 .logo{font-family:Georgia,serif;font-size:18px}#n23 .tabs button{background:none;border:0;border-bottom:2px solid transparent;padding:6px 10px;color:var(--mute);cursor:pointer}#n23 .tabs button.on{color:var(--ink);border-color:var(--ink)}#n23 .g{background:none;border:1px solid var(--line);border-radius:8px;padding:5px 10px;cursor:pointer}#n23 .who{font-size:13px;color:var(--mute)}#n23 .flt{display:flex;gap:10px;align-items:center;padding:8px 18px;background:var(--card);border-bottom:1px solid var(--line);flex-wrap:wrap;font-size:13px;color:var(--mute)}#n23 select{font-size:13px;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:4px 7px}#n23 .body{flex:1;overflow:auto}#n23 .wrap{max-width:1180px;margin:0 auto;padding:20px 18px 30px}#n23 .meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--mute);margin-bottom:12px}#n23 .pill{border-radius:6px;padding:2px 9px;font-weight:600;font-size:12px}#n23 .pill.E{background:var(--easybg);color:var(--easy)}#n23 .pill.M{background:var(--medbg);color:var(--med)}#n23 .pill.H{background:var(--hardbg);color:var(--hard)}#n23 .mono{font-family:ui-monospace,Menlo,Consolas,monospace}#n23 .tm{border:1px solid var(--line);border-radius:6px;padding:1px 8px}#n23 .split{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:900px){#n23 .split{grid-template-columns:1fr}}#n23 .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px}#n23 .pass{font-family:Georgia,"Times New Roman",serif;font-size:16.5px;line-height:1.7}#n23 .pass p{margin:0 0 10px}#n23 .pass table{border-collapse:collapse;font-family:ui-sans-serif,system-ui;font-size:14px}#n23 .pass td,#n23 .pass th{border:1px solid var(--line);padding:4px 8px}#n23 .pass img,#n23 .stem img{max-width:100%}#n23 .stem{font-weight:500;margin-bottom:14px}#n23 .stem p{margin:0}#n23 .pass,#n23 .stem{user-select:text;-webkit-user-select:text}#n23 mark.n23h{background:var(--hl);color:inherit;border-radius:2px;cursor:pointer;padding:0 1px}#n23 mark.n23h.hb{background:var(--hlb)}#n23 mark.n23h.hp{background:var(--hlp)}#n23 .sws{display:inline-flex;gap:6px;align-items:center;margin-right:8px;vertical-align:middle}#n23 .sw-c{width:20px;height:20px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;outline:1px solid var(--line)}#n23 .sw-c.on{border-color:var(--ink)}#n23 .sw-c[data-c=y]{background:var(--hl)}#n23 .sw-c[data-c=b]{background:var(--hlb)}#n23 .sw-c[data-c=p]{background:var(--hlp)}#n23 .ch{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:11px 13px;margin-bottom:9px;cursor:pointer}#n23 .ch p{margin:0}#n23 .ch .l{width:27px;height:27px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-weight:600;flex:none;font-size:13px}#n23 .ch.sel{background:var(--pick);border-color:var(--pl)}#n23 .ch.ok{background:var(--goodbg);border-color:var(--good)}#n23 .ch.no{background:var(--badbg);border-color:var(--bad)}#n23 .ch.x .c{text-decoration:line-through;opacity:.45}#n23 .ch:disabled{cursor:default}#n23 .hint{font-size:12px;color:var(--mute);margin:4px 0 10px}#n23 .vd{font-weight:600;margin:12px 0}#n23 .vd.ok{color:var(--good)}#n23 .vd.no{color:var(--bad)}#n23 .rat{border-top:1px solid var(--line);margin-top:12px;padding-top:12px;font-size:14px}#n23 .rat p{margin:0 0 8px}#n23 .bot{display:flex;gap:10px;align-items:center;padding:10px 18px;background:var(--card);border-top:1px solid var(--line)}#n23 .bot .sp{flex:1;color:var(--mute);font-size:13px}#n23 .pr{background:var(--ink);color:var(--bg);border:0;border-radius:10px;padding:9px 20px;font-weight:600;cursor:pointer}#n23 .pr:disabled{opacity:.35;cursor:default}#n23 h2{font-family:Georgia,serif;font-weight:500;font-size:23px;margin:0 0 14px}#n23 table.t{width:100%;border-collapse:collapse;font-size:14px}#n23 table.t th,#n23 table.t td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--line)}#n23 table.t th{color:var(--mute);font-weight:500;font-size:12px}#n23 tr.go{cursor:pointer}#n23 tr.go:hover{background:var(--pick)}#n23 .s-ok{color:var(--good)}#n23 .s-no{color:var(--bad)}#n23 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:20px}#n23 .tile{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px}#n23 .tile b{display:block;font-size:26px}#n23 .tile span{font-size:12px;color:var(--mute)}#n23 .bar{height:8px;background:var(--line);border-radius:4px;overflow:hidden;min-width:90px}#n23 .bar i{display:block;height:100%;background:var(--good)}#n23 .empty{text-align:center;color:var(--mute);padding:50px 0}#n23 .auth{max-width:400px;margin:8vh auto;padding:0 16px}#n23 .auth h1{font-family:Georgia,serif;font-weight:500;font-size:30px;margin:0 0 4px}#n23 .auth .sub{color:var(--mute);margin:0 0 20px}#n23 .auth label{display:block;font-size:13px;color:var(--mute);margin:12px 0 4px}#n23 .auth input{width:100%;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:10px 12px}#n23 .auth .pr{width:100%;margin-top:18px}#n23 .auth .sw{display:flex;gap:4px;margin-bottom:6px}#n23 .auth .sw button{flex:1;background:none;border:0;border-bottom:2px solid var(--line);padding:8px;color:var(--mute);cursor:pointer}#n23 .auth .sw button.on{color:var(--ink);border-color:var(--ink)}#n23 .err{color:var(--bad);font-size:13px;min-height:20px;margin-top:8px}#n23 .prof{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}#n23 .prof button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 12px;cursor:pointer;font-size:13px}';

  var root = document.createElement("div"); root.id = "n23";
  root.innerHTML = "<style>" + CSS + '</style><div class="top"><span class="logo">SAT Drill</span><span class="tabs" id="n23tabs"><button data-v="practice">Practice</button><button data-v="browse">Browse</button><button data-v="dash">Dashboard</button></span><span style="flex:1"></span><span class="who" id="n23who"></span><button class="g" id="n23out" style="display:none">Sign out</button><button class="g" id="n23dk">Dark</button><button class="g" id="n23x">Close</button></div><div id="n23app" style="display:flex;flex-direction:column;flex:1;min-height:0"></div>';
  document.body.appendChild(root);
  var $ = function (id) { return document.getElementById(id); };
  var USERS = ls("satdrill-users") || {};
  var dark = !!ls("satdrill-dark");
  function theme() { root.classList.toggle("dk", dark); $("n23dk").textContent = dark ? "Light" : "Dark"; }
  theme();
  $("n23dk").onclick = function () { dark = !dark; ls("satdrill-dark", dark); theme(); };
  var tick = null;
  $("n23x").onclick = function () { clearInterval(tick); root.remove(); };

  /* ---------- accounts (stored in this browser) ---------- */
  function authScreen(mode, msg) {
    clearInterval(tick);
    $("n23tabs").style.visibility = "hidden"; $("n23out").style.display = "none"; $("n23who").textContent = "";
    var names = Object.keys(USERS);
    mode = mode || (names.length ? "in" : "up");
    $("n23app").innerHTML = '<div class="body"><div class="auth"><h1>SAT Drill</h1><p class="sub">Real College Board questions, graded as you go.</p><div class="sw"><button data-m="in"' + (mode === "in" ? ' class="on"' : "") + '>Sign in</button><button data-m="up"' + (mode === "up" ? ' class="on"' : "") + '>Create account</button></div>' +
      (mode === "in" && names.length ? '<label>Accounts on this browser</label><div class="prof">' + names.map(function (n) { return '<button data-u="' + esc(n) + '">' + esc(n) + "</button>"; }).join("") + "</div>" : "") +
      '<form id="n23auth"><label>Username</label><input id="n23u" autocomplete="username" maxlength="30" required><label>Password</label><input id="n23pw" type="password" autocomplete="' + (mode === "up" ? "new-password" : "current-password") + '" required>' + (mode === "up" ? '<label>Confirm password</label><input id="n23pw2" type="password" autocomplete="new-password" required>' : "") +
      '<button class="pr" type="submit">' + (mode === "up" ? "Create account" : "Sign in") + '</button><div class="err" id="n23err">' + esc(msg || "") + '</div></form><p class="hint" style="margin-top:14px">Accounts and progress are saved in this browser on this device.</p></div></div>';
    root.querySelectorAll(".sw button").forEach(function (b) { b.onclick = function () { authScreen(b.dataset.m); }; });
    root.querySelectorAll(".prof button").forEach(function (b) { b.onclick = function () { $("n23u").value = b.dataset.u; $("n23pw").focus(); }; });
    $("n23u").focus();
    $("n23auth").onsubmit = async function (e) {
      e.preventDefault();
      var u = $("n23u").value.trim(), pw = $("n23pw").value, err = $("n23err");
      if (!/^[A-Za-z0-9_.-]{2,30}$/.test(u)) { err.textContent = "Username: 2 to 30 letters, numbers, dots, dashes or underscores."; return; }
      var key = u.toLowerCase();
      if (mode === "up") {
        if (USERS[key]) { err.textContent = "That username is taken on this browser."; return; }
        if (pw.length < 4) { err.textContent = "Use at least 4 characters for the password."; return; }
        if (pw !== $("n23pw2").value) { err.textContent = "Passwords don't match."; return; }
        var salt = Array.from(crypto.getRandomValues(new Uint8Array(12))).map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
        USERS[key] = { name: u, salt: salt, hash: await sha(salt + pw), made: Date.now() };
        ls("satdrill-users", USERS);
        var oldP = ls("n23drill-v1");
        if (Object.keys(USERS).length === 1 && oldP && oldP.log) {
          ls("satdrill-p-" + key, { log: oldP.log, mark: oldP.mark || {}, elim: oldP.elim || {}, set: "nov" });
          var oldH = ls("n23hl-v1"); if (oldH) ls("satdrill-h-" + key, oldH);
        }
      } else {
        var rec = USERS[key];
        if (!rec || (await sha(rec.salt + pw)) !== rec.hash) { err.textContent = "Wrong username or password."; return; }
      }
      try { sessionStorage.setItem("satdrill-session", key); } catch (x) {}
      ls("satdrill-last", key);
      start(key);
    };
  }
  $("n23out").onclick = function () { try { sessionStorage.removeItem("satdrill-session"); } catch (x) {} ls("satdrill-last", null); authScreen("in"); };

  /* ---------- question data ---------- */
  var ALL = null;
  async function loadAll() { if (!ALL) ALL = await post("get-questions", { asmtEventId: 99, test: 1, domain: "INI,CAS,EOI,SEC" }); return ALL; }
  var NOV = "2026-11-23";
  function day(t) { return new Date(t).toISOString().slice(0, 10); }

  /* ---------- the drill for one signed-in user ---------- */
  async function start(key) {
    var user = USERS[key];
    $("n23tabs").style.visibility = ""; $("n23out").style.display = ""; $("n23who").textContent = "Signed in as " + user.name;
    var PK = "satdrill-p-" + key, HK = "satdrill-h-" + key;
    var S = Object.assign({ log: {}, mark: {}, elim: {}, set: "nov" }, ls(PK) || {});
    var H = ls(HK) || {};
    function save() { ls(PK, S); }
    $("n23app").innerHTML = '<div class="flt">Filter <label>Set <select id="n23set">' + Object.keys(SETS).map(function (k) { return '<option value="' + k + '">' + SETS[k] + "</option>"; }).join("") + '</select></label><label>Domain <select id="n23d"></select></label><label>Skill <select id="n23s"></select></label><label>Difficulty <select id="n23f"><option value="">Any</option><option value="H">Hard</option><option value="M">Medium</option><option value="E">Easy</option></select></label><label>Status <select id="n23t"><option value="">All</option><option value="un">Unanswered</option><option value="no">Missed</option><option value="ok">Correct</option><option value="rv">Marked</option></select></label><label>Order <select id="n23o"><option value="hard">Hardest first</option><option value="skill">By skill</option><option value="rand">Shuffle</option></select></label><span style="margin-left:auto" id="n23c"></span></div><div class="body" id="n23body"><div class="wrap" id="n23m"><div class="empty">Loading questions from College Board...</div></div></div><div class="bot" id="n23b"><button class="g" id="n23p">Previous</button><span class="sp" id="n23r"></span><button class="g" id="n23k">Skip</button><button class="pr" id="n23go" disabled>Submit answer</button></div>';
    $("n23set").value = S.set || "nov";
    try { await loadAll(); } catch (e) { $("n23m").innerHTML = '<div class="empty">Couldn\'t reach College Board\'s question bank. Reload the page and try again.</div>'; return; }
    if (USERS[key] !== user || !document.getElementById("n23set")) return;
    var Q = [], SK = {}, cache = {}, view = "practice", cur = null, pick = null, t0 = 0, seed = Math.random();
    function buildSet() {
      var s = $("n23set").value;
      Q = ALL.filter(function (q) { return s === "all" || (day(q.createDate) === NOV && (s === "novall" || q.difficulty !== "E")); });
      SK = {}; Q.forEach(function (q) { SK[q.skill_cd] = { name: q.skill_desc, dom: q.primary_class_cd }; });
    }
    function fill(sel, pairs) { var v = sel.value; sel.innerHTML = '<option value="">Any</option>' + pairs.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + "</option>"; }).join(""); if (pairs.some(function (p) { return p[0] === v; })) sel.value = v; }
    function skills() { var d = $("n23d").value; fill($("n23s"), Object.keys(SK).filter(function (k) { return !d || SK[k].dom === d; }).sort(function (a, b) { return SK[a].name.localeCompare(SK[b].name); }).map(function (k) { return [k, SK[k].name]; })); }
    fill($("n23d"), Object.keys(DOM).map(function (k) { return [k, DOM[k]]; }));
    buildSet(); skills();
    function st(q) { var l = S.log[q.questionId]; return l ? (l.ok ? "ok" : "no") : "un"; }
    function hsh(id) { return (parseInt(id.slice(0, 6), 16) * seed) % 1; }
    function pool() {
      var d = $("n23d").value, s = $("n23s").value, f = $("n23f").value, t = $("n23t").value, o = $("n23o").value;
      var a = Q.filter(function (q) { return (!d || q.primary_class_cd === d) && (!s || q.skill_cd === s) && (!f || q.difficulty === f) && (!t || (t === "rv" ? S.mark[q.questionId] : st(q) === t)); });
      if (o === "hard") a.sort(function (x, y) { return y.score_band_range_cd - x.score_band_range_cd || x.skill_desc.localeCompare(y.skill_desc) || x.questionId.localeCompare(y.questionId); });
      else if (o === "skill") a.sort(function (x, y) { return x.primary_class_cd.localeCompare(y.primary_class_cd) || x.skill_desc.localeCompare(y.skill_desc) || y.score_band_range_cd - x.score_band_range_cd; });
      else a.sort(function (x, y) { return hsh(x.questionId) - hsh(y.questionId); });
      return a;
    }
    function get(q) { if (!cache[q.questionId]) cache[q.questionId] = post("get-question", { external_id: q.external_id }).catch(function (e) { delete cache[q.questionId]; throw e; }); return cache[q.questionId]; }
    function fmt(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function dn(d) { return d === "H" ? "Hard" : d === "M" ? "Medium" : "Easy"; }

    function render() {
      clearInterval(tick);
      root.querySelectorAll("#n23tabs button").forEach(function (b) { b.className = b.dataset.v === view ? "on" : ""; });
      $("n23b").style.display = view === "practice" ? "flex" : "none";
      var p = pool(); $("n23c").textContent = p.length + " of " + Q.length + " match";
      if (view === "practice") practice(p); else if (view === "browse") browse(p); else dash();
    }

    /* highlights */
    function qhl(id) {
      var p = root.querySelector(".pass"), s = root.querySelector(".stem"); if (!p) return;
      var has = p.querySelector("mark.n23h") || (s && s.querySelector("mark.n23h"));
      if (has) H[id] = { p: p.innerHTML, s: s ? s.innerHTML : "" }; else delete H[id];
      ls(HK, H);
    }
    function wrapSel(container) {
      var sel = window.getSelection(); if (!sel.rangeCount || sel.isCollapsed) return false;
      var r = sel.getRangeAt(0); if (!container.contains(r.commonAncestorContainer)) return false;
      var w = document.createTreeWalker(container, NodeFilter.SHOW_TEXT), jobs = [];
      while (w.nextNode()) {
        var n = w.currentNode;
        if (!r.intersectsNode(n) || !n.nodeValue.trim() || n.parentNode.closest("mark.n23h")) continue;
        var a = n === r.startContainer ? r.startOffset : 0, b = n === r.endContainer ? r.endOffset : n.nodeValue.length;
        if (a < b) jobs.push([n, a, b]);
      }
      jobs.forEach(function (j) { var t = j[0]; if (j[2] < t.nodeValue.length) t.splitText(j[2]); if (j[1] > 0) t = t.splitText(j[1]); var m = document.createElement("mark"); m.className = "n23h h" + hc; t.parentNode.insertBefore(m, t); m.appendChild(t); });
      sel.removeAllRanges(); return jobs.length > 0;
    }
    var hc = ls("satdrill-hc") || "y";
    function unwrap(m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }

    async function practice(p) {
      if (!cur || (p.indexOf(cur) < 0 && !cur._k)) { cur = p.filter(function (q) { return $("n23t").value || st(q) === "un"; })[0] || null; pick = null; t0 = 0; }
      if (!cur) { $("n23m").innerHTML = '<div class="empty">Nothing left in this filter. Change the filters or check the Dashboard.</div>'; $("n23r").textContent = ""; $("n23go").disabled = true; return; }
      var q = cur, id = q.questionId, done = S.log[id];
      var open = !!(done && done.open), locked = !!(done && !open);
      var wr = done ? (done.wr || (done.ok ? [] : [done.pick])) : [];
      $("n23r").textContent = (p.indexOf(q) + 1) + " of " + p.length + " in this filter, " + p.filter(function (x) { return st(x) === "un"; }).length + " unanswered";
      $("n23go").textContent = locked ? "Next question" : "Submit answer"; $("n23go").disabled = !locked && !pick; $("n23k").style.display = locked ? "none" : "";
      $("n23m").innerHTML = '<div class="empty">Loading ' + id + "...</div>";
      var d; try { d = await get(q); } catch (e) { $("n23m").innerHTML = '<div class="empty">Could not load ' + id + '. <button class="g" id="n23retry">Try again</button></div>'; $("n23retry").onclick = render; return; }
      if (cur !== q || view !== "practice") return;
      var ans = (d.correct_answer || [])[0], elim = S.elim[id] || {}, hl = H[id];
      var h = '<div class="meta"><span class="pill ' + q.difficulty + '">' + dn(q.difficulty) + '</span><span style="color:var(--ink)">' + esc(q.skill_desc) + "</span><span>" + esc(q.primary_class_cd_desc) + "</span><span>Band " + q.score_band_range_cd + '</span><span class="mono">' + id + '</span><span class="tm mono" id="n23tm">0:00</span><button class="g" id="n23mk" style="margin-left:auto">' + (S.mark[id] ? "Marked for review" : "Mark for review") + "</button></div>";
      h += '<div class="split"><div class="card pass">' + (hl ? hl.p : d.stimulus || "") + '</div><div class="card"><div class="stem">' + (hl && hl.s ? hl.s : d.stem || "") + '</div><div class="hint"><span class="sws">' + [["y", "Yellow"], ["b", "Blue"], ["p", "Pink"]].map(function (c) { return '<button class="sw-c' + (hc === c[0] ? " on" : "") + '" data-c="' + c[0] + '" title="' + c[1] + ' highlighter" aria-label="' + c[1] + ' highlighter"></button>'; }).join("") + '</span>Select text to highlight it. Click a highlight to remove it, or click it with another color picked to recolor it. Right-click a choice to cross it out. <button class="g" id="n23hc" style="font-size:12px;padding:1px 8px;margin-left:6px">Clear highlights</button></div>';
      if (d.type === "mcq" && d.answerOptions) {
        d.answerOptions.forEach(function (o, i) {
          var c = "ch", off = locked || wr.indexOf(L[i]) >= 0;
          if (locked && L[i] === ans) c += " ok"; else if (wr.indexOf(L[i]) >= 0) c += " no"; else if (!locked && pick === L[i]) c += " sel";
          if (elim[L[i]] && !locked && !off) c += " x";
          h += '<button class="' + c + '" data-l="' + L[i] + '"' + (off ? " disabled" : "") + '><span class="l">' + L[i] + '</span><span class="c">' + o.content + "</span></button>";
        });
      }
      if (open && !wr.length) h += '<div class="hint" style="margin-top:12px">Retrying. Your first try still counts in your stats.</div>';
      if (open && wr.length) h += '<div class="vd no">' + (wr.length > 1 ? "Still not it. " : "Incorrect. ") + 'Pick another answer and submit, or <button class="g" id="n23show">Show answer</button></div>';
      if (locked) {
        var vt = done.solved ? (wr.length ? "Correct on try " + (wr.length + 1) : "Correct") : done.rev ? "The answer is " + ans + (wr.length ? ". You chose " + wr.join(", then ") : "") : done.ok && !done.redo ? "Correct (" + fmt(done.ms) + ")" : done.ok ? "Correct" : "Incorrect. You chose " + done.pick + ", the answer is " + ans;
        h += '<div class="vd ' + (done.solved || (done.ok && !done.rev) ? "ok" : "no") + '">' + vt + ' <button class="g" id="n23again" style="margin-left:8px">Try again</button></div><div class="rat">' + (d.rationale || "") + "</div>";
      }
      h += "</div></div>";
      $("n23m").innerHTML = h;
      $("n23body").scrollTop = 0;
      $("n23mk").onclick = function () { if (S.mark[id]) delete S.mark[id]; else S.mark[id] = 1; save(); this.textContent = S.mark[id] ? "Marked for review" : "Mark for review"; };
      root.querySelectorAll(".sw-c").forEach(function (b) { b.onclick = function () { hc = b.dataset.c; ls("satdrill-hc", hc); root.querySelectorAll(".sw-c").forEach(function (x) { x.classList.toggle("on", x === b); }); }; });
      $("n23hc").onclick = function () { root.querySelectorAll("mark.n23h").forEach(unwrap); qhl(id); };
      root.querySelectorAll(".pass,.stem").forEach(function (c) {
        c.addEventListener("mouseup", function () { setTimeout(function () { if (wrapSel(c)) qhl(id); }, 0); });
        c.addEventListener("click", function (e) { var m = e.target.closest("mark.n23h"); if (m && window.getSelection().isCollapsed) { var mc = m.classList.contains("hb") ? "b" : m.classList.contains("hp") ? "p" : "y"; if (mc === hc) unwrap(m); else m.className = "n23h h" + hc; qhl(id); } });
      });
      root.querySelectorAll(".ch").forEach(function (b) {
        b.onclick = function () { if (locked || b.disabled) return; pick = b.dataset.l; b.classList.remove("x"); if (S.elim[id]) delete S.elim[id][pick]; root.querySelectorAll(".ch").forEach(function (x) { x.classList.toggle("sel", x === b); }); $("n23go").disabled = false; };
        b.oncontextmenu = function (e) { e.preventDefault(); if (locked || b.disabled) return; var l = b.dataset.l; S.elim[id] = S.elim[id] || {}; if (S.elim[id][l]) delete S.elim[id][l]; else { S.elim[id][l] = 1; if (pick === l) { pick = null; b.classList.remove("sel"); $("n23go").disabled = true; } } b.classList.toggle("x", !!S.elim[id][l]); save(); };
      });
      $("n23go").onclick = function () {
        if (locked) { next(1); return; }
        if (!pick) return;
        if (!done) S.log[id] = { pick: pick, ok: pick === ans, ms: Date.now() - t0, at: Date.now(), wr: pick === ans ? [] : [pick], open: pick !== ans };
        else if (pick === ans) { done.solved = true; done.open = false; }
        else done.wr = wr.concat([pick]);
        pick = null; q._k = 1; save(); render();
      };
      if ($("n23show")) $("n23show").onclick = function () { done.rev = true; done.open = false; done.wr = wr; pick = null; save(); render(); };
      if ($("n23again")) $("n23again").onclick = function () { done.wr = []; done.rev = false; done.solved = false; done.open = true; done.redo = (done.redo || 0) + 1; if (S.elim[id]) delete S.elim[id]; pick = null; t0 = 0; q._k = 1; save(); render(); };
      if (!locked) { if (!t0) t0 = Date.now(); var el = $("n23tm"); tick = setInterval(function () { el.textContent = fmt(Date.now() - t0); }, 500); }
      else $("n23tm").textContent = fmt(done.ms);
      var nx = p[p.indexOf(q) + 1]; if (nx) get(nx).catch(function () {});
    }
    function next(dir) {
      if (cur) delete cur._k; var p = pool(), i = p.indexOf(cur), t = $("n23t").value;
      var order = dir > 0 ? p.slice(i + 1).concat(p.slice(0, Math.max(i, 0))) : p.slice(0, Math.max(i, 0)).reverse().concat(p.slice(i + 1).reverse());
      cur = (dir > 0 && !t ? order.filter(function (q) { return st(q) === "un"; })[0] : order[0]) || null;
      pick = null; t0 = 0; render();
    }
    $("n23k").onclick = function () { next(1); };
    $("n23p").onclick = function () { next(-1); };

    function browse(p) {
      var h = "<h2>" + p.length + ' questions</h2><div class="card" style="padding:6px 10px"><table class="t"><tr><th>ID</th><th>Skill</th><th>Difficulty</th><th>Band</th><th>Status</th><th>Time</th></tr>';
      p.forEach(function (q) { var l = S.log[q.questionId]; h += '<tr class="go" data-id="' + q.questionId + '"><td class="mono">' + q.questionId + (S.mark[q.questionId] ? " *" : "") + "</td><td>" + esc(q.skill_desc) + '</td><td><span class="pill ' + q.difficulty + '">' + dn(q.difficulty) + "</span></td><td>" + q.score_band_range_cd + '</td><td class="' + (l ? (l.ok ? "s-ok" : "s-no") : "") + '">' + (l ? (l.ok ? "Correct" : "Missed (" + l.pick + ")") : "Unanswered") + "</td><td>" + (l ? fmt(l.ms) : "") + "</td></tr>"; });
      $("n23m").innerHTML = h + '</table></div><p class="hint" style="margin-top:10px">Click a row to open it. An asterisk means marked for review.</p>';
      root.querySelectorAll("tr.go").forEach(function (r) { r.onclick = function () { cur = Q.filter(function (q) { return q.questionId === r.dataset.id; })[0]; pick = null; t0 = 0; view = "practice"; render(); }; });
    }
    function dash() {
      var ids = Q.filter(function (q) { return S.log[q.questionId]; }).map(function (q) { return q.questionId; }), n = ids.length, ok = ids.filter(function (i) { return S.log[i].ok; }).length, ms = ids.reduce(function (a, i) { return a + S.log[i].ms; }, 0);
      var h = "<h2>" + esc(user.name) + '\'s dashboard</h2><p class="hint">For the set: ' + SETS[$("n23set").value] + '</p><div class="tiles"><div class="tile"><b>' + n + " / " + Q.length + '</b><span>answered</span></div><div class="tile"><b>' + (n ? Math.round(100 * ok / n) + "%" : "n/a") + '</b><span>accuracy</span></div><div class="tile"><b>' + (n ? fmt(ms / n) : "n/a") + '</b><span>average time (test pace is about 1:11)</span></div><div class="tile"><b>' + Object.keys(S.mark).length + '</b><span>marked for review</span></div></div><div class="card" style="padding:6px 10px"><table class="t"><tr><th>Skill</th><th>Done</th><th>Accuracy</th><th></th><th>Hard right</th><th>Avg time</th></tr>';
      Object.keys(SK).sort(function (a, b) { return SK[a].dom.localeCompare(SK[b].dom) || SK[a].name.localeCompare(SK[b].name); }).forEach(function (k) {
        var qs = Q.filter(function (q) { return q.skill_cd === k; }), d = qs.filter(function (q) { return S.log[q.questionId]; }), c = d.filter(function (q) { return S.log[q.questionId].ok; }), hd = d.filter(function (q) { return q.difficulty === "H"; }), hc = hd.filter(function (q) { return S.log[q.questionId].ok; }), t = d.reduce(function (a, q) { return a + S.log[q.questionId].ms; }, 0);
        h += "<tr><td>" + esc(SK[k].name) + "</td><td>" + d.length + " / " + qs.length + "</td><td>" + (d.length ? Math.round(100 * c.length / d.length) + "%" : "") + '</td><td><div class="bar"><i style="width:' + (d.length ? 100 * c.length / d.length : 0) + '%"></i></div></td><td>' + (hd.length ? hc.length + " / " + hd.length : "") + "</td><td>" + (d.length ? fmt(t / d.length) : "") + "</td></tr>";
      });
      var miss = Q.filter(function (q) { return S.log[q.questionId] && !S.log[q.questionId].ok; });
      h += '</table></div><h2 style="margin-top:24px">Missed (' + miss.length + ")</h2>" + (miss.length ? '<p class="hint">Set Status to Missed to redo these with explanations.</p><div class="card mono" style="word-spacing:10px">' + miss.map(function (q) { return q.questionId; }).join(" ") + "</div>" : '<p class="hint">None yet.</p>') + '<p style="margin-top:20px"><button class="g" id="n23rs">Reset my progress</button> <button class="g" id="n23del">Delete my account</button></p>';
      $("n23m").innerHTML = h;
      var armed = false; $("n23rs").onclick = function () { if (!armed) { armed = true; this.textContent = "Click again to confirm reset"; return; } S.log = {}; S.mark = {}; S.elim = {}; H = {}; ls(HK, H); save(); render(); };
      var armed2 = false; $("n23del").onclick = function () { if (!armed2) { armed2 = true; this.textContent = "Click again to delete " + user.name; return; } delete USERS[key]; ls("satdrill-users", USERS); try { localStorage.removeItem(PK); localStorage.removeItem(HK); sessionStorage.removeItem("satdrill-session"); } catch (x) {} ls("satdrill-last", null); authScreen(); };
    }

    root.querySelectorAll("#n23tabs button").forEach(function (b) { b.onclick = function () { view = b.dataset.v; render(); }; });
    ["n23set", "n23d", "n23s", "n23f", "n23t", "n23o"].forEach(function (i) {
      $(i).onchange = function () {
        if (i === "n23set") { S.set = this.value; save(); buildSet(); skills(); }
        if (i === "n23d") skills();
        if (i === "n23o") seed = Math.random();
        cur = null; pick = null; t0 = 0; render();
      };
    });
    if (window.__n23key) document.removeEventListener("keydown", window.__n23key);
    window.__n23key = function (e) {
      if (!document.getElementById("n23go") || view !== "practice" || /SELECT|INPUT|TEXTAREA/.test(e.target.tagName)) return;
      var k = e.key.toUpperCase();
      if (L.indexOf(k) >= 0) { var b = root.querySelector('.ch[data-l="' + k + '"]'); if (b && !b.disabled) b.click(); }
      else if (e.key === "Enter" && !$("n23go").disabled) { e.preventDefault(); $("n23go").click(); }
      else if (e.key === "ArrowRight") next(1); else if (e.key === "ArrowLeft") next(-1);
    };
    document.addEventListener("keydown", window.__n23key);
    render();
  }

  var sess = null; try { sess = sessionStorage.getItem("satdrill-session"); } catch (x) {}
  var last = ls("satdrill-last");
  var k0 = sess || last;
  if (k0 && USERS[k0]) start(k0); else authScreen();
})();
