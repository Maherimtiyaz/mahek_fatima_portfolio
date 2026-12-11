(() => {
const S = window.SITE;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const tz = { timeZone: "Asia/Kolkata" };

/* ───────── nav ───────── */
const NAV = [["GET", "about"], ["GET", "now"], ["GET", "work"], ["GET", "hackathons"], ["GET", "log"], ["GET", "notes"], ["GET", "library"], ["GET", "watching"], ["POST", "ask", "p"], ["POST", "contact", "o"]];
$("#nav").innerHTML = `<span class="pill"></span>` + NAV.map(([m, id, c]) => `<a href="#${id}"><b class="${c || ""}">${m}</b>/${id}</a>`).join("");
$("#buildingNow").textContent = S.person.building;

/* ───────── /now ───────── */
const B = S.now.building;
$("#nowHu").innerHTML = `
  <div class="nowcard reveal" id="nowcard">
    <div class="tag"><span class="dot"></span>currently building</div>
    <h3>${esc(B.name)} <em>— in progress</em></h3>
    <p class="line">${esc(B.line)}</p>
    <p class="d">${esc(B.detail)}</p>
    <div class="meta"><div class="stack">${B.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
      <div class="go">${B.live ? `<a href="${B.live}"${ext(B.live)}>Visit site <span class="ar">↗</span></a>` : ""}${B.repo ? `<a href="${B.repo}"${ext(B.repo)}>Code <span class="ar">↗</span></a>` : ""}</div></div>
  </div>
  <div class="shipped">${S.now.shipped.map((s, i) => `<a class="reveal" style="--d:${i + 1}" href="${s.href}"><span class="k">just shipped · ${esc(s.where)}</span><b>${esc(s.name)}</b><span class="n">${esc(s.note)}</span></a>`).join("")}</div>
  <div class="also reveal">${S.now.also.map(([k, v]) => `<div><b>${esc(k)}</b>${esc(v)}</div>`).join("")}</div>`;
$("#nowDate").textContent = new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric", ...tz }).toLowerCase();
const card = $("#nowcard");
card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", e.clientX - r.left + "px"); card.style.setProperty("--my", e.clientY - r.top + "px"); });

/* ───────── /work ───────── */
const P = S.projects;
// one source of truth: a project's hackathon label comes from the hackathons list
const hackOf = Object.fromEntries(S.hackathons.map(h => [h.project, h.event.replace(/ Hack Days$/, "")]));
const tagOf = p => hackOf[p.name];
const testsTotal = P.reduce((n, p) => n + (p.tests || 0), 0);
const rowHTML = (p, i) => {
  const href = p.live || p.repo || "#";
  const bars = (p.trace || []).map(([c, l, w], k) => `<i class="${c === "a" ? "a" : c === "h" ? "h" : ""}" style="left:${l}%;width:${w}%;top:${[0, 6, 0, 12][k % 4]}px;transition-delay:${k * 90}ms"></i>`).join("");
  return `<a class="r reveal" data-s="${p.status}" style="--d:${i % 6}" href="${href}"${ext(href)}>
    <span class="n">${String(i + 1).padStart(2, "0")}</span>
    <span class="t"><b>${esc(p.name)}</b><span class="st"><i class="${p.status}"></i>${p.status}${tagOf(p) ? " · " + esc(tagOf(p)) : ""}</span></span>
    <span class="d">${esc(p.line)}</span>
    <span class="pk"><span class="bars">${bars}</span>${esc(p.peek[0])}<code>${esc(p.peek[1])}</code></span></a>`;
};
$("#rows").innerHTML = P.map(rowHTML).join("");
$("#archive").innerHTML = `<div>${S.archive.map(([n, l, r]) => `<a href="https://github.com/Maherimtiyaz/${r}" target="_blank" rel="noopener">${esc(n)}<span>${esc(l)}</span></a>`).join("")}</div>`;
$("#more").onclick = () => { const o = $("#archive").classList.toggle("open"); $("#more").classList.toggle("open", o); if (o) log("GET", "/work/archive"); };

function tabs(el, items, onPick) {
  el.innerHTML = `<span class="knob"></span>` + items.map(([v, label, n], i) => `<button role="tab" aria-selected="${i === 0}" data-v="${esc(v)}">${esc(label)}${n != null ? `<sup>${n}</sup>` : ""}</button>`).join("");
  const knob = $(".knob", el), bs = $$("button", el);
  const place = b => { knob.style.width = b.offsetWidth + "px"; knob.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`; knob.style.height = b.offsetHeight + "px"; };
  bs.forEach(b => b.onclick = () => { bs.forEach(x => x.setAttribute("aria-selected", x === b)); place(b); onPick(b.dataset.v); });
  const sync = () => place(bs.find(b => b.getAttribute("aria-selected") === "true"));
  requestAnimationFrame(sync); document.fonts?.ready.then(sync); addEventListener("resize", sync);
}
const count = s => P.filter(p => p.status === s).length;
const ORDER = ["building", "testing", "soon", "shipped", "live"];
tabs($("#filters"), [["all", "all", P.length], ...ORDER.filter(count).map(s => [s, s, count(s)])], v => {
  $$("#rows .r").forEach((r, i) => { const show = v === "all" || r.dataset.s === v; r.classList.toggle("hide", !show); if (show) { r.classList.remove("in"); r.style.setProperty("--d", i % 6); requestAnimationFrame(() => requestAnimationFrame(() => r.classList.add("in"))); } });
  log("GET", "/work?status=" + v);
});

/* ───────── /hackathons ───────── */
$("#hacks").innerHTML = S.hackathons.map((h, i) => `
  <div class="hk reveal" style="--d:${i}">
    <div class="when">${esc(h.when)}</div>
    <div>
      <div class="ev"><b>${esc(h.event)}</b>${h.edition ? `<span>${esc(h.edition)}</span>` : ""}${h.track ? `<span>· ${esc(h.track)}</span>` : ""}${h.solo ? `<span class="solo">· solo build</span>` : ""}</div>
      <h4><span class="arw">→</span>${esc(h.project)}</h4>
      <p>${esc(h.built)}</p>
      ${h.links.length ? `<div class="go">${h.links.map(([l, u]) => `<a href="${u}"${ext(u)}>${esc(l)} <span class="ar">↗</span></a>`).join("")}</div>` : ""}
    </div>
  </div>`).join("");

/* ───────── /log ───────── */
$("#logHu").innerHTML = `<span class="rail"></span>` + S.log.map((c, i) => `<div class="cm ${c.major ? "m" : ""} reveal" style="--d:${i}" tabindex="0"><span class="h">${c.hash}</span><span class="t">${esc(c.title)}</span><span class="d">${esc(c.when)}</span><div class="df"><span>${esc(c.diff)}</span></div></div>`).join("");

/* ───────── /notes ───────── */
$("#notesHu").innerHTML = S.notes.map(([p, n], i) => `<div class="row"><p class="reveal" style="--d:${i}">${esc(p)}<sup>${i + 1}</sup></p><aside class="mn reveal" style="--d:${i + 1}"><b>${i + 1}</b>${n}</aside></div>`).join("");
$$(".notes .row").forEach(r => { const a = $(".mn", r), p = $("p", r); p.onmouseenter = () => a.classList.add("hot"); p.onmouseleave = () => a.classList.remove("hot"); });

/* ───────── /library ───────── */
const coverURL = c => !c ? "" : c.startsWith("isbn:") ? `https://covers.openlibrary.org/b/isbn/${c.slice(5)}-M.jpg?default=false` : `https://covers.openlibrary.org/b/id/${c.slice(3)}-M.jpg?default=false`;
const R = S.reading;
$("#reading").innerHTML = `<img src="${coverURL("isbn:" + R.isbn)}" alt="Cover of ${esc(R.title)}" loading="lazy" onerror="this.remove()" /><div><span class="k">● reading now</span><b>${esc(R.title)}</b><span class="a">${esc(R.author)}</span></div>`;
const showShelf = name => {
  const sh = S.shelves.find(s => s.name === name);
  $("#books").innerHTML = sh.books.map(([t, a, c], i) => `<li style="--i:${i}" data-c="${esc(coverURL(c))}"><b>${esc(t)}</b><span>${esc(a)}</span></li>`).join("");
};
tabs($("#shelfTabs"), S.shelves.map(s => [s.name, s.name, s.books.length]), v => { showShelf(v); log("GET", "/library/" + slug(v)); });
showShelf(S.shelves[0].name);
// floating cover that follows the cursor
const cov = $("#cover"), cimg = $("img", cov);
let cx = 0, cy = 0, tx = 0, ty = 0, covOn = false;
$("#books").addEventListener("pointerover", e => { const li = e.target.closest("li"); if (!li || !fine) return; const u = li.dataset.c; if (!u) { cov.classList.remove("on"); return; } cimg.onerror = () => cov.classList.remove("on"); cimg.onload = () => covOn && cov.classList.add("on"); if (cimg.getAttribute("src") !== u) cimg.src = u; else cov.classList.add("on"); covOn = true; });
$("#books").addEventListener("pointerleave", () => { covOn = false; cov.classList.remove("on"); });
addEventListener("pointermove", e => { tx = e.clientX + 24; ty = e.clientY - 90; });
(function follow() { cx += (tx - cx) * .16; cy += (ty - cy) * .16; cov.style.transform = `translate(${cx}px,${cy}px) rotate(${Math.max(-8, Math.min(8, (tx - cx) * .05))}deg)`; requestAnimationFrame(follow); })();

/* ───────── /watching ───────── */
const showWatch = name => {
  const g = S.watching.find(w => w.name === name);
  $("#wline").textContent = g.line;
  $("#strip").innerHTML = g.titles.map((t, i) => { const img = S.posters[t];
    return `<figure class="po" style="--i:${i}"><div class="im">${img ? `<img src="assets/posters/${img}" alt="Poster: ${esc(t)}" loading="lazy" draggable="false" />` : `<div class="ty"><span>${esc(g.name.toLowerCase())}</span><b>${esc(t)}</b><span>№ ${String(i + 1).padStart(2, "0")}</span></div>`}</div><p>${esc(t)}</p></figure>`; }).join("");
  $("#strip").scrollTo({ left: 0 });
};
tabs($("#watchTabs"), S.watching.map(w => [w.name, w.name, w.titles.length]), v => { showWatch(v); log("GET", "/watching/" + slug(v)); });
showWatch(S.watching[0].name);
$("#follow").innerHTML = "following · " + S.following.map(([n, l]) => `<b>${esc(n)}</b> <span>(${esc(l)})</span>`).join(" · ");
// drag to scroll
const strip = $("#strip"); let down = false, sx = 0, sl = 0, moved = 0;
strip.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add("drag"); });
addEventListener("pointermove", e => { if (!down) return; moved = Math.abs(e.clientX - sx); strip.scrollLeft = sl - (e.clientX - sx); });
addEventListener("pointerup", () => { down = false; strip.classList.remove("drag"); });

/* ───────── /contact ───────── */
$("#links").innerHTML = `<a class="btn" href="mailto:${S.person.email}">Email me</a>` + S.person.links.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("") + `<a href="${S.person.resume}" target="_blank" rel="noopener">Résumé</a>`;
$("#rItems").innerHTML = P.filter(p => p.status === "shipped" || p.status === "live").slice(0, 4).concat(P.filter(p => p.status === "building").slice(0, 1)).map(p => `<div class="li"><span>${slug(p.name).replace(/_/g, "-")}</span><i></i><span>${p.status === "building" ? "wip" : "1.00"}</span></div>`).join("");
$("#rHack").textContent = "×" + S.hackathons.length;
$("#rTests").textContent = Math.floor(testsTotal / 50) * 50 + "+";

/* ───────── machine view (YAML generated from the data) ───────── */
const k = s => `<span class="k">${esc(s)}:</span>`, v = s => `<span class="s">${esc(s)}</span>`, c = s => `   <span class="c"># ${esc(s)}</span>`;
const Y = {
  about: [k("name") + " " + v(S.person.name), k("role") + " " + v("backend_ai_engineer"), k("timezone") + " " + v("asia/kolkata") + c(S.person.tz),
    k("stack") + " " + v("[python, fastapi, postgresql, redis, llm_agents, evals]"), k("principle") + " " + v("ask_before_act") + c("the model drafts, a human sends"),
    k("building") + " " + v(slug(B.name)), k("status") + " " + v("open_to_work") + c("full-time · internships · remote/relocate")],
  now: [k("building"), "  " + k("name") + " " + v(slug(B.name)), "  " + k("does") + " " + v("replay → diff → fix prompts → report"), "  " + k("live") + " " + v(B.live),
    k("just_shipped"), ...S.now.shipped.map(s => "  - " + v(slug(s.name)) + c(s.where)), ...S.now.also.map(([a, b]) => k(a) + " " + v(b))],
  work: P.flatMap(p => [k(slug(p.name)), "  " + k("status") + " " + v(p.status) + (tagOf(p) ? c(tagOf(p)) : ""), "  " + k("stack") + " " + v("[" + p.stack.map(slug).join(", ") + "]")]),
  hackathons: S.hackathons.map(h => "- " + v(slug(h.event)) + " → " + v(slug(h.project)) + c(h.when.toLowerCase())),
  log: S.log.map(l => v(l.hash) + " " + v(l.title.toLowerCase()) + c(l.when)),
  notes: [k("principles"), "  - " + v("least_privilege_tools") + c("no send tool"), "  - " + v("safety_without_model_trust") + c("make injection harmless"), "  - " + v("evals_like_tests") + c("gate in ci"), "  - " + v("boring_reliability") + c("idempotency, tenancy, retries")],
  library: [k("reading") + " " + v(R.title), ...S.shelves.flatMap(s => [k(slug(s.name)), ...s.books.map(b => "  - " + v(b[0]))])],
  watching: [...S.watching.flatMap(w => [k(slug(w.name)) + c(w.line), "  " + v("[" + w.titles.join(", ") + "]")]), k("following") + " " + v("[" + S.following.map(f => f[0]).join(", ") + "]")],
};
$$("[data-yaml]").forEach(el => el.innerHTML = Y[el.dataset.yaml].join("\n"));

/* ───────── theme (circular reveal) ───────── */
$("#theme").onclick = e => {
  const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const apply = () => { r.dataset.theme = dark ? "light" : "dark"; try { localStorage.setItem("theme", r.dataset.theme); } catch (_) {} };
  r.style.setProperty("--vx", e.clientX + "px"); r.style.setProperty("--vy", e.clientY + "px");
  if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
};

/* ───────── clock, timings ───────── */
const tick = () => { $("#clock").textContent = new Date().toLocaleTimeString("en-GB", tz); };
tick(); setInterval(tick, 1000);
$("#rdate").textContent = "ist · " + new Date().toLocaleDateString("en-GB", tz);
$("#yr").textContent = new Date().getFullYear();
addEventListener("load", () => { $("#srv").textContent = Math.round(performance.now()) + "ms"; });

/* ───────── cursor star ───────── */
const star = $("#star"); let stx = -50, sty = -50, scx = -50, scy = -50;
addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; star.classList.add("on"); stx = e.clientX + 12; sty = e.clientY + 10; star.classList.toggle("big", !!e.target.closest("a,button,.k2,.cm,.books li,.po")); });
document.addEventListener("mouseleave", () => star.classList.remove("on"));
if (fine) (function loop() { scx += (stx - scx) * .25; scy += (sty - scy) * .25; star.style.transform = `translate(${scx}px,${scy}px)`; requestAnimationFrame(loop); })();

/* ───────── access log + whisper ───────── */
const alog = $("#alog"), wh = $("#whisper"); let wt;
function log(m, path, code = 200) { const ms = 3 + (Math.random() * 40 | 0); const d = document.createElement("div"); d.innerHTML = `${m} ${esc(path)} <i>${code}</i> ${ms}ms`; alog.prepend(d); while (alog.children.length > 6) alog.lastChild.remove(); $("#rt").textContent = ms + "ms"; }
function whisper(t) { wh.innerHTML = "you → " + t; wh.classList.add("on"); clearTimeout(wt); wt = setTimeout(() => wh.classList.remove("on"), 1800); }
log("GET", "/");
document.addEventListener("click", e => { const a = e.target.closest("a[href^='http'],a[href^='mailto'],a[href$='.pdf']"); if (!a) return; const p = a.href.startsWith("mailto") ? "/contact/email" : a.href.endsWith(".pdf") ? "/resume.pdf" : "/" + a.hostname.replace("www.", ""); log("GET", p, 302); whisper(`GET ${esc(p)} <b>302</b>`); });

/* ───────── sections: active nav, reveals, receipt ───────── */
const navs = $$("#nav a"), pill = $("#nav .pill"), seen = new Set();
const movePill = a => { if (!a) return; pill.style.transform = `translateY(${a.offsetTop}px)`; pill.style.height = a.offsetHeight + "px"; };
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const id = e.target.id;
  navs.forEach(a => { const on = a.getAttribute("href") === "#" + id; a.classList.toggle("act", on); if (on) { movePill(a); if (innerWidth <= 860) a.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); } });
  if (!seen.has(id)) { seen.add(id); log(e.target.dataset.m, "/" + id); }
  if (id === "contact") $("#paper").classList.add("print");
}), { rootMargin: "-40% 0px -55% 0px" });
$$("section.sec").forEach(s => io.observe(s));
movePill(navs[0]);
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal, .log").forEach(el => rv.observe(el));

/* scroll: progress bar + bar border */
const bar = $(".bar"), prog = $("#progress");
const onScroll = () => { const h = document.documentElement; prog.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; bar.classList.toggle("scrolled", h.scrollTop > 10); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ───────── human | machine ───────── */
const GL = "abcdefghijklmnopqrstuvwxyz_:{}[]<>/#=01";
function scramble(root) { if (reduce) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), ns = []; while (w.nextNode()) if (w.currentNode.nodeValue.trim()) ns.push([w.currentNode, w.currentNode.nodeValue]);
  let f = 0; const F = 20; (function s() { f++; ns.forEach(([n, t]) => { const q = Math.floor(t.length * f / F); n.nodeValue = t.slice(0, q) + t.slice(q).replace(/\S/g, () => GL[Math.random() * GL.length | 0]); }); if (f < F) requestAnimationFrame(s); })(); }
const knob = $(".tog .knob"), tb = $$(".tog button");
const place = b => { knob.style.width = b.offsetWidth + "px"; knob.style.transform = `translateX(${b.offsetLeft - 3}px)`; };
tb.forEach(b => b.onclick = () => { tb.forEach(x => x.setAttribute("aria-pressed", x === b)); place(b); const m = b.dataset.v === "machine"; document.body.classList.toggle("machine", m);
  $("#ctype").textContent = m ? "application/yaml" : "text/human"; log("GET", "/?format=" + (m ? "yaml" : "html"));
  if (!m) $$(".hu .reveal").forEach(el => el.classList.add("in"));
  $$(m ? ".ma" : ".hu").forEach(scramble); });
requestAnimationFrame(() => place(tb[0])); document.fonts?.ready.then(() => { place(tb.find(b => b.getAttribute("aria-pressed") === "true")); movePill($("#nav a.act") || navs[0]); });

/* ───────── /about: one sentence ───────── */
const ks = $$(".k2");
ks.forEach(q => { const t = () => { q.classList.toggle("open"); if (q.classList.contains("open")) log("GET", "/about#" + slug(q.textContent.split(" ")[0])); }; q.onclick = t; q.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } }; });
$("#exp").onclick = () => { const open = !ks.every(q => q.classList.contains("open")); ks.forEach(q => q.classList.toggle("open", open)); $("#exp").textContent = open ? "[ − ] collapse" : "[ + ] expand all"; };

/* ───────── /ask: terminal ───────── */
const out = $("#tout"), tin = $("#tin");
const KB = [
  [/safe|guard|trust|human|eval|inject/i, "get_principles()", "Safety must not depend on the model behaving. Agents never get a destructive tool: they draft, a human sends. Every agent ships with evals in CI, and Mandate puts signed spend limits in front of every purchase."],
  [/tread|build|now|current/i, "get_now()", `Building ${B.name}: ${B.detail}`],
  [/mandate|homingo/i, "get_project('mandate')", "Mandate, built solo for Homingo Hack Days: signed, limited permissions for AI agents. In the benchmark 0 of 13 attacks got through and ₹0 was lost, for about 1 ms per check."],
  [/career|codequest/i, "get_project('career_agent')", "Career Agent, submitted to CodeQuest: one goal in, a ranked opportunity, a real contact and a personal email out. The model has no send tool."],
  [/strong|best|project/i, "search_projects()", "Mandate for agent security, Voice Agent Platform for multi-tenant backends (100 tests, live), SQL Analyst Agent for safe chat-with-your-database, and Treadmill, which is in progress."],
  [/open|work|hire|job|intern/i, "get_status()", "Yes. Open to full-time backend or AI roles and internships, remote or relocation. Email works best."],
  [/hack/i, "list_hackathons()", S.hackathons.map(h => `${h.event} → ${h.project}`).join(", ") + "."],
  [/book|read/i, "get_reading()", `Reading ${R.title} by ${R.author}.`],
  [/watch|film|movie/i, "get_watchlist()", "Senna, Oppenheimer, The Big Short, Inception… see /watching."],
];
const pad = (s, n) => s + " ".repeat(Math.max(1, n - s.length));
const C = {
  "whoami": `${S.person.name}\n<span class="dim">backend &amp; AI engineer at RARE · IST (UTC+5:30) · remote</span>`,
  "cat now.txt": `building   ${esc(B.name.toLowerCase())}  <span class="dim">${esc(B.line)}</span>\n` + S.now.shipped.map(s => `shipped    ${esc(s.name.toLowerCase())}  <span class="dim">→ ${esc(s.where)}</span>`).join("\n"),
  "ls work/": P.slice(0, 6).map(p => `${pad(slug(p.name).replace(/_/g, "-") + "/", 20)}<span class="dim">${p.status}${tagOf(p) ? " · " + esc(tagOf(p)) : ""}</span>`).join("\n") + `\n<span class="dim">… ${P.length - 6} more in /work</span>`,
  "cat hackathons.txt": S.hackathons.map(h => `${pad(esc(h.event.toLowerCase()), 20)}→ ${pad(esc(h.project.toLowerCase()), 16)}<span class="dim">${esc(h.when.toLowerCase())}</span>`).join("\n"),
  "help": `<span class="dim">try: whoami · cat now.txt · ls work/ · cat hackathons.txt · ask "…" · clear</span>`,
};
function run(cmd, quiet) { cmd = cmd.trim(); if (!cmd) return; if (cmd === "clear") { out.innerHTML = ""; return; }
  if (!quiet) log("POST", "/ask");
  out.insertAdjacentHTML("beforeend", `<div><span class="pr">mahek@ist ~ %</span> ${esc(cmd)}</div>`);
  let html = C[cmd]; if (!html && /^ask/.test(cmd)) { const h = KB.find(q => q[0].test(cmd)) || [0, "search_profile()", "I only know about Mahek’s work. Try: ask \"what are you building?\""]; html = `<span class="ai">→ ${h[1]}</span>\n${esc(h[2])}`; }
  if (!html) html = `<span class="dim">command not found: ${esc(cmd)} · type help</span>`;
  const d = document.createElement("div"); d.style.marginBottom = "12px"; out.appendChild(d);
  const done = () => out.scrollTop = out.scrollHeight;
  if (reduce) { d.innerHTML = html; done(); return; }
  let n = 0; const t = setInterval(() => { n += 6; d.innerHTML = n >= html.length ? html : html.slice(0, n).replace(/<[^>]*$/, "").replace(/&[a-z#0-9]*$/, ""); done(); if (n >= html.length) clearInterval(t); }, 12); }
$("#tf").onsubmit = e => { e.preventDefault(); run(tin.value); tin.value = ""; };
$$(".chips button").forEach(b => b.onclick = () => run(b.textContent));
run("whoami", true);
addEventListener("keydown", e => { if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); tin.focus({ preventScroll: true }); $("#ask").scrollIntoView({ block: "center" }); } });
})();
