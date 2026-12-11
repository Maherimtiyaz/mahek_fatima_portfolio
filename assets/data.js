// ─────────────────────────────────────────────────────────────
//  All site content lives in this file.
//  Edit it to update the portfolio. No other file needs to change.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  person: {
    name: "Mahek Fatima",
    alias: "Madame",
    role: "Backend & AI Engineer",
    tz: "IST · UTC+5:30", // shown next to the live clock; no city on purpose
    email: "mahekimtiyaz7@gmail.com",
    resume: "Mahek_Fatima_Resume.pdf",
    building: "treadmill", // shown in the live line under the name
    links: [
      { label: "GitHub", href: "https://github.com/Maherimtiyaz" },
      { label: "LinkedIn", href: "https://linkedin.com/in/mahek-fatima" },
      { label: "X", href: "https://x.com/itzmaherimtiyaz" },
      { label: "Medium", href: "https://medium.com/@mahimaher343" },
    ],
  },

  // ── /now ── what has your attention this month
  now: {
    building: {
      name: "Treadmill",
      line: "Switch to cheaper AI models without breaking a thing.",
      detail:
        "Model migration checks for AI startups. Treadmill replays a team’s real LLM calls on newer, cheaper models, finds the prompts that break, fixes them, and hands back a one-page report.",
      stack: ["Python", "CLI", "Docker", "LLM evals"],
      live: "https://trytreadmill.netlify.app",
      repo: "https://github.com/Maherimtiyaz/treadmill",
    },
    shipped: [
      { name: "Islet", where: "chrome extension", note: "live · your alerts in one quiet island", href: "https://maherimtiyaz.github.io/islet-site/" },
      { name: "Mandate", where: "Homingo Hack Days", note: "0 of 13 attacks got through", href: "#hackathons" },
      { name: "Career Agent", where: "CodeQuest", note: "submitted · human-approved outreach", href: "#hackathons" },
    ],
    also: [
      ["reading", "The Mountain Is You — Brianna Wiest"],
      ["working", "Backend engineer at RARE: auth, sessions and API security"],
      ["contributing", "autogen #8337 fix ready; next up outlines, langchain, litellm"],
      ["learning", "Taking a product from first prototype to its first real users"],
    ],
  },

  // ── /work ── status: "building" | "testing" | "soon" | "shipped" | "live"
  // `tests` feeds the receipt total. The hackathon label next to a project comes
  // from the hackathons list below (matched by name), so you only write it once.
  projects: [
    {
      name: "Treadmill", status: "building", year: "2026",
      line: "Replay real LLM calls on cheaper models, fix what breaks, get a one-page report.",
      peek: ["replay → diff → fix", "models: old → new"], trace: [["a", 0, 34], ["e", 36, 20], ["a", 58, 26], ["h", 86, 14]],
      stack: ["Python", "CLI", "Docker", "Evals"],
      repo: "https://github.com/Maherimtiyaz/treadmill", live: "https://trytreadmill.netlify.app",
    },
    {
      name: "Mandate", status: "shipped", year: "2026", tests: 27,
      line: "A permission layer for AI agents: signed mandates, spend limits, owner approvals, tamper-evident audit log.",
      peek: ["~1 ms per check", "attacks_passed: 0/13"], trace: [["e", 0, 12], ["a", 14, 30], ["e", 46, 22], ["h", 70, 30]],
      stack: ["Python", "Ed25519 / JWS", "MCP", "SQLite"],
      repo: "https://github.com/Maherimtiyaz/agent-mandate", live: "https://agent-mandate-3ztp.onrender.com/",
    },
    {
      name: "Career Agent", status: "shipped", year: "2026",
      line: "One goal in, a ranked opportunity, a real contact and a personal email out. Nothing sends until you approve.",
      peek: ["1.84s · human-gated", "send_email: false"], trace: [["a", 0, 28], ["e", 30, 14], ["a", 46, 30], ["h", 80, 20]],
      stack: ["Python", "FastAPI", "Tool calling", "Crustdata"],
      repo: "https://github.com/Maherimtiyaz/career-agent",
    },
    {
      name: "SQL Analyst Agent", status: "shipped", year: "2026", tests: 42,
      line: "Ask a business question in plain English; get the answer and the exact query. Read-only, PII-blocked, every run traced.",
      peek: ["steps over SSE", "writes: denied"], trace: [["a", 0, 22], ["e", 24, 18], ["a", 44, 26], ["e", 72, 28]],
      stack: ["Python", "Anthropic API", "SQL", "SSE"],
      repo: "https://github.com/Maherimtiyaz/sql-analyst-agent-",
    },
    {
      name: "tenantbudget", status: "shipped", year: "2026",
      line: "Per-customer LLM spend limits that hold under a thousand concurrent calls, with costs delivered to Stripe meters.",
      peek: ["no proxy, no gateway", "budget: atomic"], trace: [["e", 0, 30], ["a", 32, 20], ["e", 54, 46]],
      stack: ["Python library", "Stripe meters", "OpenMeter"],
      repo: "https://github.com/Maherimtiyaz/spendgate",
    },
    {
      name: "Voice Agent Platform", status: "live", year: "2026", tests: 100,
      line: "Multi-tenant SaaS for AI phone agents. Idempotent webhooks, a 7-tool function-calling layer, strict tenant isolation.",
      peek: ["412ms · idempotent", "tenancy: multi"], trace: [["e", 0, 10], ["a", 12, 30], ["a", 44, 44], ["e", 90, 10]],
      stack: ["Next.js", "PostgreSQL", "Drizzle", "Twilio", "Vapi"],
      repo: "https://github.com/Maherimtiyaz/voice-agent-saas", live: "https://sageline.vercel.app",
    },
    {
      name: "IncidentOps AI", status: "shipped", year: "2026", tests: 89,
      line: "An on-call triage agent with memory. Cites past postmortems; won’t ship if its evals drop.",
      peek: ["960ms · eval-gated", "eval_gate: blocks_deploy"], trace: [["e", 0, 16], ["a", 18, 52], ["a", 72, 16], ["e", 90, 10]],
      stack: ["Python", "LLM agents", "Evals", "Guardrails"],
      repo: "https://github.com/Maherimtiyaz/triage-agent",
    },
    {
      name: "Stash", status: "testing", year: "2026",
      line: "Send a reel to @stash in Instagram DMs; it files it, replies “Saved ✓”, and gives you a web app to search and plan.",
      peek: ["webhook: signed", "worker: retries"], trace: [["e", 0, 20], ["a", 22, 30], ["e", 54, 46]],
      stack: ["FastAPI", "PostgreSQL", "Meta webhooks", "Docker"],
      repo: "https://github.com/Maherimtiyaz/stash",
    },
    {
      name: "readloud", status: "building", year: "2026",
      line: "Free, offline text-to-speech: 54 natural voices on a normal CPU, speech in ~0.8 s, OpenAI-compatible local API.",
      peek: ["first audio ~0.8s", "cloud: none"], trace: [["a", 0, 14], ["e", 16, 84]],
      stack: ["Python", "Kokoro-82M", "uv"],
      repo: "https://github.com/Maherimtiyaz/readloud",
    },
    {
      name: "Sift", status: "shipped", year: "2026", tests: 46,
      line: "Ramble for a minute; get tasks, calendar events and drafts back, with live captions.",
      peek: ["streaming", "input: speech"], trace: [["a", 0, 60], ["e", 62, 38]],
      stack: ["Next.js", "FastAPI", "Redis", "Whisper"],
      repo: "https://github.com/Maherimtiyaz/Sift",
    },
    {
      name: "Islet", status: "live", year: "2026",
      line: "A Chrome extension that turns GitHub, Gmail, Slack and WhatsApp alerts into one quiet island at the top of the tab.",
      peek: ["servers: none", "tracking: none"], trace: [["e", 0, 100]],
      stack: ["Chrome MV3", "JavaScript"],
      repo: "https://github.com/Maherimtiyaz/islet-site", live: "https://maherimtiyaz.github.io/islet-site/",
    },
    {
      name: "Seed & Source", status: "soon", year: "2026",
      line: "A weekly startup newsletter researched and written by a team of Claude agents. Nothing reaches subscribers until I approve it.",
      peek: ["agents: scout → write", "send: human"], trace: [["a", 0, 60], ["h", 62, 38]],
      stack: ["Claude Code", "Node.js", "Email"],
      repo: "https://github.com/Maherimtiyaz/seed-and-source",
    },
    {
      name: "Dunwell", status: "shipped", year: "2026",
      line: "A receivables agent that decides deterministically and drafts only from recorded facts.",
      peek: ["deterministic", "invented_facts: 0"], trace: [["e", 0, 40], ["a", 42, 30], ["e", 74, 26]],
      stack: ["Python", "SQLite", "LLM drafting"],
      repo: "https://github.com/Maherimtiyaz/dunwell",
    },
    {
      name: "MedMinder", status: "live", year: "2026",
      line: "Accessible elderly-care platform: WCAG 2.1 AA, caregiver access, voice and browser alarms.",
      peek: ["wcag: 2.1 AA", "mode: oled_dark"], trace: [["e", 0, 50], ["h", 52, 48]],
      stack: ["TypeScript", "React", "Accessibility"],
      repo: "https://github.com/Maherimtiyaz/medminder", live: "https://medminder-ux.netlify.app/",
    },
    {
      name: "AI Document API", status: "shipped", year: "2026",
      line: "PDF RAG behind JWT auth, with embeddings moved into Postgres after a free-tier disk wiped FAISS.",
      peek: ["store: postgres", "auth: jwt"], trace: [["e", 0, 30], ["a", 32, 40], ["e", 74, 26]],
      stack: ["FastAPI", "PostgreSQL", "OpenAI"],
      repo: "https://github.com/Maherimtiyaz/AI_Powered_Doc_API",
    },
    {
      name: "ConvoPilot", status: "building", year: "2026",
      line: "An AI chief of staff that turns conversations into commitments. You approve anything that leaves.",
      peek: ["phase: 1", "rls: on"], trace: [["e", 0, 40], ["a", 42, 40], ["h", 84, 16]],
      stack: ["Next.js", "Supabase", "pgvector"],
      repo: "https://github.com/Maherimtiyaz/ConvoPilot",
    },
  ],

  archive: [
    ["Brand Engineer", "A staged pipeline that learns what performs on X and drafts posts in your voice", "brand-engineer"],
    ["Engineer’s Atlas", "Self-study path from how computers work to launching an AI product", "Engineer_Atlas"],
    ["Islamic Studies Atlas", "A classical self-study path through the Islamic sciences", "Islamic_Studies_Atlas"],
    ["Atlas", "Visual product map for any codebase, runs in the browser", "atlas"],
    ["glowmark", "Markdown in, beautiful standalone HTML page out", "glowmark"],
    ["Shipstory", "Evidence-backed engineering storytelling, linked to GitHub", "Shipstory"],
    ["Dev-Verse", "Developer DNA, multi-agent code roast, RAG matchmaker", "Dev-Verse"],
    ["Reddit Pain Radar", "SaaS landing + Python ingestion worker", "reddit-pain-radar"],
    ["AI Operating System", "Local Whisper voice control, PyQt6", "ai-operating-system"],
    ["content-agent", "Human-in-the-loop copilot for technical writing", "content-agent"],
    ["cold-email", "Finds founders, drafts with AI, tracks replies", "cold-email"],
    ["TaskOps", "Multi-tenant task API with RBAC and CI", "Task-Manager-API"],
    ["Chat Backend", "Async WebSocket messaging, JWT handshakes", "Chat_Backend"],
    ["Auth Service", "JWT rotation, revocation and an audit trail", "Auth-service"],
    ["Live Leaderboard", "Redis sorted sets and Pub/Sub workers", "redis-live-leaderboard-fastapi"],
    ["Resume Analyzer", "Semantic resume-to-JD matching", "a-resume-analyzer"],
  ],

  // ── /hackathons ── newest first
  hackathons: [
    {
      event: "Homingo Hack Days", edition: "Edition 01", track: "Agents · A1", when: "Dec 2026",
      project: "Mandate",
      built: "Delegated authority for AI agents. In a benchmark against stored cards and capped virtual cards, 0 of 13 attacks got through and ₹0 was lost.",
      links: [["Live demo", "https://agent-mandate-3ztp.onrender.com/"], ["Video", "https://youtu.be/LHM6y6nh51s"], ["Code", "https://github.com/Maherimtiyaz/agent-mandate"]],
      solo: true,
    },
    {
      event: "CodeQuest", when: "Nov 2026",
      project: "Career Agent",
      built: "Goal in, outreach out. The model has no send tool; only the approval endpoint can send, using exactly the approved text.",
      links: [["Code", "https://github.com/Maherimtiyaz/career-agent"]],
    },
    {
      event: "Flip the Switch", edition: "WeMakeDevs × Switch", when: "2026",
      project: "IncidentOps AI",
      built: "Incident triage with blameless memory: read-only tools under budgets, schema-validated reports, 89 tests and an eval gate.",
      links: [["Code", "https://github.com/Maherimtiyaz/triage-agent"]],
    },
    {
      event: "Catalyst 2026", track: "Forma Track", when: "2026",
      project: "MedMinder",
      built: "Accessible elderly-care platform: WCAG 2.1 AA, caregiver access, calendars, voice and browser alarms.",
      links: [["Live", "https://medminder-ux.netlify.app/"], ["Code", "https://github.com/Maherimtiyaz/medminder"]],
    },
    {
      event: "GitLab Transcend", when: "2026",
      project: "CascadeAgent",
      built: "A FastAPI tool that fans out security-remediation work items across GitLab.",
      links: [],
    },
  ],

  // ── /log ── experience, open source, education
  log: [
    { hash: "e7b3c10", title: "Backend Engineer @ RARE", when: "2026 — now", diff: "guest sessions with idle + absolute expiry · JWT auth hardening · ownership checks · 95 backend tests", major: true },
    { hash: "91ad022", title: "Backend Engineer @ Cloud Nova", when: "Apr — Jul 2026", diff: "+FastAPI REST & WebSockets · +Celery ingestion · Clerk JWT · rate limiting · Resend", major: true },
    { hash: "5c2e7a1", title: "Independent engineer · 25+ public projects", when: "2025 — now", diff: "backends · AI agents · full-stack products" },
    { hash: "2ab9e04", title: "Merged: fast-collections #80, DeepAlpha test infra", when: "2025 — now", diff: "open source · Timeout/ConnectionError handling · pytest-asyncio · autogen #8337 fix ready", major: true },
    { hash: "0000001", title: "init: BCA, Vivekananda Global University", when: "2025 — 2028", diff: "ML Specialization (Andrew Ng) · Python for AI & ML · MongoDB Semantic Search" },
  ],

  // ── /notes ── how I build
  notes: [
    ["I give models as little power as possible. An agent can research and draft all day, but anything that leaves the building waits for a person.", "<code>tools=[draft_email]</code>. There’s no send tool."],
    ["Safety must not depend on the model behaving. I don’t try to detect prompt injection; I make it harmless.", "Mandate: signed limits, checked on every call."],
    ["Every agent ships with evals, the same way every endpoint ships with tests. If quality drops, the deploy stops.", "<code>300+</code> tests across projects · eval gate in CI"],
    ["The boring parts matter most: idempotent webhooks, clean tenant boundaries, queues that retry safely.", "Postgres · Redis · Celery · <code>Idempotency-Key</code>"],
  ],

  // ── /library ── covers load from Open Library by ISBN or cover id
  reading: { title: "The Mountain Is You", author: "Brianna Wiest", isbn: "9781949759228" },
  shelves: [
    { name: "Mind & Habit", books: [
      ["Mindset", "Carol Dweck", "isbn:9780345472328"],
      ["Can’t Hurt Me", "David Goggins", "isbn:9781544512280"],
      ["The Courage to Be Disliked", "Kishimi & Koga", "isbn:9781501197277"],
      ["Don’t Believe Everything You Think", "Joseph Nguyen", "id:15260462"],
      ["Same as Ever", "Morgan Housel", "isbn:9780593332702"],
      ["How to Win Friends and Influence People", "Dale Carnegie", "isbn:9780671027032"],
      ["The Subtle Art of Not Giving a F*ck", "Mark Manson", "isbn:9780062457714"],
      ["Think Straight", "Darius Foroux", "id:10359785"],
      ["Good Vibes, Good Life", "Vex King", "id:10210924"],
      ["Steal Like an Artist", "Austin Kleon", "isbn:9780761169253"],
      ["The Art of Living Alone", "", ""],
    ] },
    { name: "Power & Strategy", books: [
      ["The Art of War", "Sun Tzu", "isbn:9781590302255"],
      ["The 48 Laws of Power", "Robert Greene", "isbn:9780140280197"],
      ["The Concise Laws of Human Nature", "Robert Greene", ""],
      ["Surrounded by Idiots", "Thomas Erikson", "isbn:9781250179944"],
    ] },
    { name: "Meaning", books: [
      ["The Death of Ivan Ilyich", "Leo Tolstoy", "id:11145986"],
      ["Reclaim Your Heart", "Yasmin Mogahed", "id:13025974"],
      ["Al-Aqidah al-Tahawiyyah", "Imam al-Tahawi", ""],
    ] },
    { name: "Up next", books: [
      ["Man’s Search for Meaning", "Viktor Frankl", "isbn:9780807014271"],
      ["When Breath Becomes Air", "Paul Kalanithi", "isbn:9780812988406"],
      ["A Brief History of Intelligence", "Max Bennett", ""],
      ["Purification of the Heart", "Hamza Yusuf", "id:9798380"],
      ["The Sealed Nectar", "Safiur Rahman Mubarakpuri", "id:7319046"],
      ["The Examined Life", "Stephen Grosz", "id:8784840"],
    ] },
  ],

  // ── /watching ── posters live in assets/posters; titles without one get a typographic card
  watching: [
    { name: "Money & Power", line: "how systems get gamed", titles: ["Inside Job", "Enron: The Smartest Guys in the Room", "The Big Short"] },
    { name: "Tech & Mind", line: "machines, minds and the people behind them", titles: ["The Social Dilemma", "AlphaGo", "The Imitation Game", "Oppenheimer", "The Playlist"] },
    { name: "Speed & Limits", line: "engineering, endurance, nerve", titles: ["Senna", "Ford v Ferrari", "F1", "The Last Dance", "14 Peaks", "The Farthest", "Icarus", "Full Speed"] },
    { name: "Mystery", line: "puzzles that bite back", titles: ["Shutter Island", "Prisoners", "Zodiac", "Inception"] },
    { name: "Popcorn", line: "no notes, just fun", titles: ["Mission: Impossible", "San Andreas", "The Meg", "Jumanji", "Kingdom", "Heist"] },
  ],
  posters: {
    "Inside Job": "inside-job.jpg", "Enron: The Smartest Guys in the Room": "enron-the-smartest-guys-in-the-room.jpg",
    "The Big Short": "the-big-short.jpg", "The Social Dilemma": "the-social-dilemma.jpg", "AlphaGo": "alphago.jpg",
    "The Imitation Game": "the-imitation-game.jpg", "Oppenheimer": "oppenheimer.jpg", "Senna": "senna.jpg",
    "Ford v Ferrari": "ford-v-ferrari.jpg", "F1": "f1.jpg", "The Last Dance": "the-last-dance.jpg", "14 Peaks": "14-peaks.jpg",
    "The Farthest": "the-farthest.jpg", "Icarus": "icarus.jpg", "Full Speed": "full-speed.jpg", "Shutter Island": "shutter-island.jpg",
    "Prisoners": "prisoners.jpg", "Zodiac": "zodiac.jpg", "Inception": "inception.jpg", "Mission: Impossible": "mission-impossible.jpg",
    "San Andreas": "san-andreas.jpg", "The Meg": "the-meg.jpg",
  },
  following: [["Formula 1", "race weekends, strategy calls"], ["Tennis", "one-on-one, all nerve"], ["Soccer", "eleven moving parts"]],
};
