(() => {
  const outputEl = document.getElementById("output");
  const inputEl = document.getElementById("cmdline");
  const themeToggleEl = document.getElementById("themeToggle");

  /** ---- State ---- */
  const state = {
    history: [],
    historyIndex: -1,
    theme: "dark", // dark | light | matrix
    user: "guest",
    host: "aryan",
    path: "~",
  };

  /** ---- Config / Content ---- */
  const LINKS = {
    github: "https://github.com/AryanG111",
    linkedin: "https://www.linkedin.com/in/aryanghait/",
    portfolio: "https://13.51.157.228.sslip.io/",
    email: "mailto:aryanghait123@gmail.com",
    tel: "tel:+917841936458",
    resume: "./ARYAN GHAIT's Resume.pdf",
    noted: "https://13.51.157.228.sslip.io",
    noted_repo: "https://github.com/AryanG111/Noted-AI",
  };

  const CONTACT = {
    email: "aryanghait123@gmail.com",
    phone: "+91 78419 36458",
    location: "Pune, Maharashtra, India",
  };

  const EXPERIENCES = [
    {
      role: "Software Engineer",
      org: "NextBurb",
      when: "June 2026 — Present",
      stack: ["Python", "Django", "PostgreSQL", "PostGIS", "PgBouncer", "Linux", "Cron", "Scikit-learn"],
      blurb:
        "Own 7 production data ingestion pipelines processing 1.7M+ property records per run. Refactored batch processing throughput by 3.8x (600k in 4h -> 1.7M in 3h) via set-based bulk SQL and PostgreSQL execution engine with advisory locks."
    },
    {
      role: "Backend Developer",
      org: "Shakham Inc.",
      when: "Dec 2025 — June 2026",
      stack: ["FastAPI", "PostgreSQL", "MySQL", "Nginx", "LangGraph", "n8n", "Docker", "Linux"],
      blurb:
        "Engineered modular asynchronous RESTful APIs with Pydantic validation, OAuth2/JWT authentication, sliding-window rate limiters behind Nginx, and automated LLM resume extraction workflows."
    }
  ];

  const EDU = [
    { degree: "Master of Computer Applications (MCA)", inst: "IMCC, Pune", years: "2025 — 2027", focus: "AI & Distributed Systems" },
    { degree: "Bachelor of Computer Applications (BCA)", inst: "SGBAU", years: "2021 — 2023", focus: "Computer Applications" },
  ];

  const SKILLS = {
    "Languages": ["Python", "SQL", "C++", "C", "Java", "JavaScript (ES6+)", "Go (foundational)"],
    "Backend & APIs": ["FastAPI", "Django", "AsyncIO", "REST APIs", "Pydantic", "Celery", "APScheduler"],
    "Databases & Storage": ["PostgreSQL", "PostGIS", "ChromaDB (Vector)", "Redis", "MySQL", "MongoDB", "Neo4j", "PgBouncer"],
    "AI & LLM Systems": ["LangChain", "LangGraph", "Agentic Workflows", "Tool Calling", "RAG", "Embeddings", "Gemini / Groq APIs"],
    "DevOps & Infra": ["Linux (Ubuntu)", "Nginx (Reverse Proxy & SSL)", "Docker", "Git", "GitHub Actions", "Azure VMs", "Systemd"],
    "System Concepts": ["Distributed ETL/ELT", "API Rate Limiting", "Advisory Locks", "OAuth2/JWT", "Microservices", "Event-Driven Streams"]
  };

  const SKILL_MATRIX = {
    "backend": [
      { name: "FastAPI", level: 5 },
      { name: "PostgreSQL", level: 5 },
      { name: "Linux / Bash", level: 5 },
      { name: "AsyncIO / Pydantic", level: 5 },
      { name: "Django", level: 4 },
      { name: "PgBouncer & Pooling", level: 4 },
      { name: "Nginx Reverse Proxy", level: 4 },
      { name: "Docker", level: 4 },
      { name: "PostGIS Spatial", level: 4 },
      { name: "Celery / APScheduler", level: 4 }
    ],
    "ai": [
      { name: "LangChain / Tool Calling", level: 5 },
      { name: "Scikit-learn", level: 5 },
      { name: "ChromaDB Vector Store", level: 4 },
      { name: "LangGraph Workflows", level: 4 },
      { name: "RAG Pipelines", level: 4 },
      { name: "Gemini & Groq APIs", level: 4 }
    ],
    "languages": [
      { name: "Python", level: 5 },
      { name: "SQL", level: 5 },
      { name: "C++", level: 4 },
      { name: "C", level: 4 },
      { name: "Java", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "Go", level: 3 }
    ],
    "devops": [
      { name: "Linux Administration", level: 5 },
      { name: "Git & GitHub Actions", level: 4 },
      { name: "Azure Cloud VMs", level: 4 },
      { name: "Nginx SSL / Reverse Proxy", level: 4 },
      { name: "Systemd Daemon Management", level: 4 }
    ]
  };

  const PROJECTS = [
    {
      name: "Noted AI — Autonomous Cognitive Workspace",
      link: "https://13.51.157.228.sslip.io",
      github: "https://github.com/AryanG111/Noted-AI",
      blurb:
        "Autonomous Cognitive Memory OS. Features a 2-tier 20s debounce cache (75–85% LLM cost cut), 'Ask Noted' SSE streaming agent with LangChain tools, temporal date resolution (ISO-8601), and a 768-dim ChromaDB vector graph.",
      tags: ["fastapi", "react", "postgresql", "chromadb", "langchain", "gemini", "nginx"],
      year: 2026,
      flagship: true
    },
    {
      name: "IntelliClean",
      link: "https://github.com/AryanG111/Intelliclean_AutoML",
      github: "https://github.com/AryanG111/Intelliclean_AutoML",
      blurb:
        "AutoML preprocessing engine handling missing value imputation, categorical encoding, outlier filtering, and dataset profiling via interactive Streamlit.",
      tags: ["python", "pandas", "scikit-learn", "streamlit"],
      year: 2026
    },
    {
      name: "CampusAI",
      link: "https://github.com/AryanG111/CampusAI",
      github: "https://github.com/AryanG111/CampusAI",
      blurb:
        "Role-based educational AI platform with granular RBAC, multi-document RAG querying, and real-time SSE token streaming over PostgreSQL.",
      tags: ["typescript", "fastapi", "postgresql", "rag", "sse"],
      year: 2026
    },
    {
      name: "Finance Tracker",
      link: "https://github.com/AryanG111/Finance_Tracker",
      github: "https://github.com/AryanG111/Finance_Tracker",
      blurb:
        "High-performance personal ledger API handling transactions, budget alert triggers, and time-series reporting with sub-50ms indexed queries.",
      tags: ["backend", "fastapi", "sqlite", "pydantic"],
      year: 2025
    }
  ];

  /** ---- Commands Meta ---- */
  const COMMANDS = {
    banner: {
      desc: "Display animated STABLEAF ASCII banner",
      usage: "banner",
    },
    help: {
      desc: "Show list of available commands",
      usage: "help",
    },
    noted: {
      desc: "Deep-dive into Noted AI flagship architecture",
      usage: "noted",
    },
    benchmark: {
      desc: "View NextBurb 3.8x throughput acceleration benchmark",
      usage: "benchmark",
    },
    experience: {
      desc: "Show work experience (NextBurb, Shakham Inc.)",
      usage: "experience",
    },
    projects: {
      desc: "List projects; filter by --tag <tag> or query",
      usage: "projects [--tag tag] [query]",
    },
    skills: {
      desc: "List technical skills; flags: --level, --cat <category>",
      usage: "skills [--level] [--cat category]",
    },
    edu: {
      desc: "Show academic background (MCA & BCA)",
      usage: "edu",
    },
    neofetch: {
      desc: "Display system and developer specs",
      usage: "neofetch",
    },
    htop: {
      desc: "Simulated live process monitor",
      usage: "htop",
    },
    curl: {
      desc: "Simulate API query (e.g. curl /api/v1/health)",
      usage: "curl <endpoint>",
    },
    cat: {
      desc: "View file contents (e.g. cat resume.txt, cat about.txt)",
      usage: "cat <filename>",
    },
    contact: {
      desc: "How to reach me; --copy <email|phone|location>",
      usage: "contact [--copy field]",
    },
    social: {
      desc: "List profile links (GitHub, LinkedIn, Portfolio)",
      usage: "social",
    },
    resume: {
      desc: "Show resume overview & download link",
      usage: "resume",
    },
    open: {
      desc: "Open a link alias (github, linkedin, noted, portfolio, resume)",
      usage: "open <alias>",
    },
    theme: {
      desc: "Switch theme (dark | light | matrix | random)",
      usage: "theme [name]",
    },
    exit: {
      desc: "Close terminal session",
      usage: "exit",
    },
    clear: {
      desc: "Clear the terminal screen",
      usage: "clear",
    },
    history: {
      desc: "Show command history",
      usage: "history",
    },
    whoami: {
      desc: "Display current user identity",
      usage: "whoami",
    },
    ls: {
      desc: "List files and virtual directories",
      usage: "ls",
    },
    echo: {
      desc: "Echo text to terminal",
      usage: "echo <text>",
    },
    eastereggs: {
      desc: "Reveal hidden shell memes & fun commands",
      usage: "eastereggs",
    },
    timeline: {
      desc: "Chronological timeline of experience and education",
      usage: "timeline",
    },
    cowsay: {
      desc: "Cow says something",
      usage: "cowsay <text>",
    },
    fortune: {
      desc: "Random engineering fortune / quote",
      usage: "fortune",
    },
    sl: {
      desc: "Steam locomotive (ASCII train animation)",
      usage: "sl",
    },
    matrix: {
      desc: "Toggle matrix green rain mode",
      usage: "matrix",
    },
  };

  const EASTER_EGGS = [
    { cmd: "sudo", hint: "Permission denied: You are not in the sudoers file (nice try though!)." },
    { cmd: "rm -rf /", hint: "Nice try! Read-only root filesystem protected by advisory locks." },
    { cmd: "vim", hint: "To exit vim: type :wq  (or just smash Ctrl+C like everyone else)" },
    { cmd: "nano", hint: "Clean, simple, no modal confusion. Respect." },
    { cmd: "emacs", hint: "A great operating system, lacking only a decent editor." },
    { cmd: "hack", hint: "Initializing simulated Gibson infiltration sequence..." },
  ];

  /** ---- ASCII font for banner (7 rows) ---- */
  const ASCII_FONT = {
    A: [
      "  ###  ",
      " #   # ",
      "#     #",
      "#     #",
      "#######",
      "#     #",
      "#     #",
    ],
    R: [
      "###### ",
      "#     #",
      "#     #",
      "###### ",
      "#   #  ",
      "#    # ",
      "#     #",
    ],
    Y: [
      "#     #",
      " #   # ",
      "  # #  ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
    ],
    N: [
      "#     #",
      "##    #",
      "# #   #",
      "#  #  #",
      "#   # #",
      "#    ##",
      "#     #",
    ],
    G: [
      " ##### ",
      "#     #",
      "#      ",
      "#  ####",
      "#     #",
      "#     #",
      " ##### ",
    ],
    H: [
      "#     #",
      "#     #",
      "#     #",
      "#######",
      "#     #",
      "#     #",
      "#     #",
    ],
    I: [
      "#######",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "#######",
    ],
    T: [
      "#######",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
    ],
    B: [
      "###### ",
      "#     #",
      "#     #",
      "###### ",
      "#     #",
      "#     #",
      "###### ",
    ],
    E: [
      "#######",
      "#      ",
      "#      ",
      "#####  ",
      "#      ",
      "#      ",
      "#######",
    ],
    F: [
      "#######",
      "#      ",
      "#      ",
      "#####  ",
      "#      ",
      "#      ",
      "#      ",
    ],
    L: [
      "#      ",
      "#      ",
      "#      ",
      "#      ",
      "#      ",
      "#      ",
      "#######",
    ],
    S: [
      " ######",
      "#      ",
      "#      ",
      " ##### ",
      "      #",
      "      #",
      "###### ",
    ],
    " ": [
      "       ",
      "       ",
      "       ",
      "       ",
      "       ",
      "       ",
      "       ",
    ],
  };

  function renderAsciiWord(word) {
    const rows = ["", "", "", "", "", "", ""];
    for (const ch of word.toUpperCase()) {
      const glyph = ASCII_FONT[ch] || ASCII_FONT[" "];
      for (let i = 0; i < rows.length; i++) {
        rows[i] += glyph[i] + "  ";
      }
    }
    return rows.join("\n");
  }

  /** ---- Utilities ---- */
  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    return e;
  }

  function print(text = "", className = "line") {
    const line = el("div", className);
    line.textContent = text;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function printHTML(html = "", className = "line") {
    const line = el("div", className);
    line.innerHTML = html;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => print("✓ Copied to clipboard.", "line ok"),
        () => print("Clipboard copy failed.", "line warn"),
      );
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      print("✓ Copied to clipboard.", "line ok");
    } catch {
      print("Clipboard copy failed.", "line warn");
    } finally {
      document.body.removeChild(ta);
    }
  }

  function setTheme(name) {
    const root = document.documentElement;
    root.classList.remove("light", "matrix");
    root.classList.remove("dark");
    if (name === "light") root.classList.add("light");
    if (name === "matrix") root.classList.add("matrix");
    state.theme = name;
    themeToggleEl.textContent = `theme:${name}`;
  }

  function randomTheme() {
    const options = ["dark", "light", "matrix"];
    const choice = options[Math.floor(Math.random() * options.length)];
    setTheme(choice);
    return choice;
  }

  function banner() {
    const container = el("pre", "line banner");
    outputEl.appendChild(container);
    outputEl.scrollTop = outputEl.scrollHeight;

    const target = "STABLEAF";
    let i = 1;
    function step() {
      container.textContent = renderAsciiWord(target.slice(0, i));
      if (i < target.length) {
        i += 1;
        setTimeout(step, 80);
      } else {
        printHTML(
          `Welcome to <span class="ok">Aryan Ghait</span>'s terminal portfolio. [Backend & AI Systems Engineer]\nType <span class="kbd">help</span> to view commands, or try <span class="kbd">noted</span>, <span class="kbd">benchmark</span>, or <span class="kbd">neofetch</span>.`,
        );
      }
    }
    step();
  }

  function showHelp() {
    print("Available commands:");
    const wrap = el("div", "help-grid");
    Object.entries(COMMANDS).forEach(([cmd, meta]) => {
      const row = el("div", "line");
      row.innerHTML = `<span class="cmd">${cmd.padEnd(12, " ")}</span> — <span class="hint">${meta.desc}</span>`;
      wrap.appendChild(row);
    });
    outputEl.appendChild(wrap);
    printHTML(`Tips: Use <span class="kbd">↑</span>/<span class="kbd">↓</span> for history, <span class="kbd">Tab</span> for autocomplete.`);
  }

  function showExperience() {
    EXPERIENCES.forEach((exp, i) => {
      printHTML(
        `${i ? "—".repeat(45) + "\n" : ""}<span class="ok">${exp.role}</span> @ <span class="cmd">${exp.org}</span>\n` +
        `<span class="hint">${exp.when}</span>\n` +
        `${exp.blurb}\n` +
        `<span class="hint">Stack:</span> ${exp.stack.join(", ")}`
      );
    });
  }

  function showEdu() {
    EDU.forEach((e) => {
      printHTML(`<span class="ok">${e.degree}</span> — <span class="cmd">${e.inst}</span> (${e.years})\nFocus: ${e.focus}`);
    });
  }

  function showSkills() {
    Object.entries(SKILLS).forEach(([k, v]) => {
      printHTML(`<span class="ok">${k}</span>: ${v.join(", ")}`);
    });
    printHTML(`Tip: Try <span class="kbd">skills --level</span> to view proficiency breakdown.`, "line hint");
  }

  function renderBar(level, max = 5) {
    const filled = "█".repeat(level);
    const empty = "░".repeat(Math.max(0, max - level));
    return `[${filled}${empty}] ${level}/${max}`;
  }

  function showSkillsAdvanced(flags) {
    const cat = (flags.cat || "").toLowerCase();
    if (!flags.level && !cat) {
      showSkills();
      return;
    }
    const categories = cat ? { [cat]: SKILL_MATRIX[cat] || [] } : SKILL_MATRIX;
    Object.entries(categories).forEach(([key, items]) => {
      if (!items || items.length === 0) return;
      printHTML(`<span class="ok">${key.toUpperCase()}</span>`);
      items.forEach((it) => printHTML(`  ${it.name.padEnd(26, " ")} ${flags.level ? renderBar(it.level) : ""}`));
    });
  }

  function showProjects(flags = {}) {
    let list = [...PROJECTS];
    if (flags.tag) {
      const t = String(flags.tag).toLowerCase();
      list = list.filter((p) => p.tags.some((x) => x.toLowerCase() === t));
    }
    if (flags.latest) {
      list = list.sort((a, b) => (b.year || 0) - (a.year || 0));
    }
    if (flags.query) {
      const q = String(flags.query).toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (list.length === 0) {
      print("No projects match your filter.", "line warn");
      return;
    }
    list.forEach((p, i) => {
      const links = [
        p.link ? `<a href="${p.link}" target="_blank" rel="noopener">[Live App]</a>` : "",
        p.github ? `<a href="${p.github}" target="_blank" rel="noopener">[GitHub]</a>` : ""
      ].filter(Boolean).join(" ");

      printHTML(
        `${i ? "—".repeat(45) + "\n" : ""}<span class="ok">${p.name}</span> <span class="hint">(${p.year || ""})</span> ${links}\n` +
        `${p.blurb}\n` +
        `<span class="hint">Tags:</span> ${p.tags.join(", ")}`
      );
    });
    printHTML(`\nBrowse all repositories on GitHub: <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>`);
  }

  function showNotedAI() {
    printHTML(`
<span class="ok font-bold">========================================================</span>
<span class="ok">★ NOTED AI — AUTONOMOUS COGNITIVE MEMORY OPERATING SYSTEM</span>
<span class="ok font-bold">========================================================</span>

<span class="hint">Overview:</span>
Noted AI connects notes, contacts, commitments, and time into an evolving 
knowledge graph with automated entity extraction and vector search.

<span class="cmd">Key Architectural Highlights:</span>
1. <span class="ok">Two-Tier 20s Debounce Persistence Engine</span>
   - 1.5s fast DB write ($0 LLM cost) + 20s debounced cognitive extraction.
   - Result: <span class="ok">75–85% reduction in redundant LLM API token spend</span>.

2. <span class="ok">"Ask Noted" Autonomous Conversational Agent</span>
   - Full Server-Sent Events (SSE) token streaming.
   - LangChain tool execution: Google Calendar & Gmail integration.
   - Transparent failover across Gemini 2.5, Groq, and Ollama.

3. <span class="ok">Context-Aware Temporal Normalization</span>
   - Resolves colloquial dates ("next Friday 4 PM") into ISO-8601 UTC.
   - Bi-directional relations: Notes ↔ Contacts ↔ Tasks.

4. <span class="ok">ChromaDB 768-dim Semantic Knowledge Graph</span>
   - 2D physics graph exploration with pathfinding and chronological recall.
   - Sub-80ms hybrid vector retrieval.

<span class="hint">Links:</span>
- Live App: <a href="${LINKS.noted}" target="_blank" rel="noopener">${LINKS.noted}</a>
- Repository: <a href="${LINKS.noted_repo}" target="_blank" rel="noopener">${LINKS.noted_repo}</a>
`);
  }

  function showBenchmark() {
    printHTML(`
<span class="ok font-bold">========================================================</span>
<span class="ok">★ NEXTBURB PIPELINE THROUGHPUT BENCHMARK (1.7M+ RECORDS)</span>
<span class="ok font-bold">========================================================</span>

<span class="hint">Execution Acceleration Metric:</span>
Legacy:     [████████░░░░░░░░░░░░░░░░]  600,000 rows in 4.0h (150k rows/hr)
Refactored: [████████████████████████] 1,700,000 rows in 3.0h (566k rows/hr)

<span class="ok">Throughput Speedup: 3.77x (~3.8x) on identical compute infrastructure!</span>

<span class="cmd">Key Optimizations Implemented:</span>
• Replaced row-by-row ORM queries with batched bulk creates & set-based SQL.
• PostGIS nearest-neighbour spatial queries replaced linear polygon searches (saved 2h).
• PgBouncer explicit transaction scoping solved vanishing session temp tables.
• Advisory-lock concurrency control enabled safe parallel worker execution.
`);
  }

  function showNeofetch() {
    printHTML(`
<span class="ok">       /\\         </span><span class="cmd font-bold">guest@aryan-thinkcentre</span>
<span class="ok">      /  \\        </span>------------------------
<span class="ok">     /\\   \\       </span><span class="hint">OS:</span> Ubuntu 24.04 LTS x86_64 / Linux
<span class="ok">    /      \\      </span><span class="hint">Host:</span> Aryan Systems Distributed Node
<span class="ok">   /   ,,   \\     </span><span class="hint">Kernel:</span> 6.8.0-generic
<span class="ok">  /   |  |  -\\    </span><span class="hint">Uptime:</span> 2+ years shipping production backend & AI systems
<span class="ok"> /_-''    ''-_\\   </span><span class="hint">Shell:</span> bash / zsh
<span class="ok">                  </span><span class="hint">Editor:</span> Neovim & VSCode
<span class="ok">                  </span><span class="hint">Primary Stack:</span> Python, FastAPI, PostgreSQL, Linux
<span class="ok">                  </span><span class="hint">Databases:</span> PostgreSQL, PostGIS, ChromaDB, Redis
<span class="ok">                  </span><span class="hint">AI Engine:</span> LangChain, LangGraph, Gemini, Groq
<span class="ok">                  </span><span class="hint">Status:</span> <span class="ok">● Open for Backend & Applied AI Engineering roles</span>
`);
  }

  function showHtop() {
    printHTML(`
<span class="hint">Tasks: 42 total, 3 running, 39 sleeping | Load: 0.28, 0.35, 0.42</span>
<span class="ok">CPU% [||||||||||||||||||||||░░░░░░░░░░░░] 44.2%</span>
<span class="ok">MEM% [||||||||||||||░░░░░░░░░░░░░░░░░░░░] 31.8% (5.1G / 16.0G)</span>

<span class="cmd">  PID USER      PR  NI    VIRT    RES    SHR S  %CPU %MEM     TIME+ COMMAND</span>
 1402 aryan     20   0  1.284g 382.4m  48.1m R  28.4  2.4   3:12.44 nextburb_etl_worker.py --cron-7
  890 aryan     20   0  894.2m 210.1m  32.0m S  12.2  1.3   1:45.10 uvicorn noted_ai.main:app --workers 4
 1104 aryan     20   0  2.105g 498.2m  64.2m S   3.1  3.1   0:55.22 chromadb_server --port 8000
  450 postgres  20   0  4.200g   1.2g 128.0m S   2.4  7.5   8:20.12 postgres: pgbouncer pool worker
`);
  }

  function doCurl(endpoint) {
    if (!endpoint) {
      print("Usage: curl <endpoint> (e.g. curl /api/health or curl /api/noted/stats)", "line warn");
      return;
    }
    const ep = endpoint.trim().toLowerCase();
    if (ep === "/api/health" || ep === "health") {
      printHTML(`HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "status": "healthy",\n  "engineer": "Aryan Ghait",\n  "uptime": "99.98%",\n  "region": "ap-south-1 (Pune, India)"\n}`);
    } else if (ep.includes("noted") || ep.includes("stats")) {
      printHTML(`HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "system": "Noted AI",\n  "status": "Production Live",\n  "cost_saving": "75–85%",\n  "vector_dim": 768,\n  "vector_latency_ms": 68,\n  "active_providers": ["gemini", "groq", "ollama"]\n}`);
    } else {
      printHTML(`HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "endpoint": "${escapeHTML(endpoint)}",\n  "response": "200 Success",\n  "server": "FastAPI/0.110 (Ubuntu)",\n  "timestamp": "${new Date().toISOString()}"\n}`);
    }
  }

  function doCat(filename) {
    if (!filename) {
      print("Usage: cat <filename> (e.g. cat resume.txt, cat about.txt)", "line warn");
      return;
    }
    const fn = filename.toLowerCase();
    if (fn.includes("resume")) {
      showResume();
    } else if (fn.includes("about") || fn.includes("bio")) {
      printHTML(`
Aryan Ghait — Backend Systems & Applied AI Engineer
Based in Pune, Maharashtra, India.

I specialize in what happens beyond the happy path:
- High-throughput distributed pipelines (1.7M+ records in PostgreSQL)
- Autonomous agentic memory systems with sub-second vector recall (Noted AI)
- Asynchronous API architecture, advisory-lock concurrency, and connection pooling.
`);
    } else if (fn.includes("contact")) {
      showContact();
    } else {
      print(`cat: ${filename}: No such file or directory. Try 'ls' to view files.`, "line error");
    }
  }

  function showSocial() {
    printHTML([
      `GitHub   : <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>`,
      `LinkedIn : <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${LINKS.linkedin}</a>`,
      `Website  : <a href="${LINKS.portfolio}" target="_blank" rel="noopener">${LINKS.portfolio}</a>`,
      `Noted AI : <a href="${LINKS.noted}" target="_blank" rel="noopener">${LINKS.noted}</a>`,
      `Email    : <a href="${LINKS.email}">${CONTACT.email}</a>`,
    ].join("\n"));
  }

  function showContact() {
    printHTML(
      [
        `Email   : <a href="${LINKS.email}">${CONTACT.email}</a>`,
        `Phone   : <a href="${LINKS.tel}">${CONTACT.phone}</a>`,
        `Location: ${CONTACT.location}`,
        `LinkedIn: <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${LINKS.linkedin}</a>`,
        `GitHub  : <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>`,
        `Website : <a href="${LINKS.portfolio}" target="_blank" rel="noopener">${LINKS.portfolio}</a>`,
      ].join("\n"),
    );
  }

  function showContactPlus(flags) {
    if (flags.copy) {
      const field = String(flags.copy).toLowerCase();
      if (field === "email") return copyToClipboard(CONTACT.email);
      if (field === "phone") return copyToClipboard(CONTACT.phone);
      if (field === "location") return copyToClipboard(CONTACT.location);
      print("Unknown field. Use: email | phone | location", "line warn");
      return;
    }
    showContact();
  }

  function showResume() {
    printHTML(`
<span class="ok font-bold">========================================================</span>
<span class="ok">★ ARYAN GHAIT — RÉSUMÉ HIGHLIGHTS</span>
<span class="ok font-bold">========================================================</span>

<span class="cmd">Role:</span> Backend Engineer | AI / LLM Integration
<span class="cmd">Location:</span> Pune, Maharashtra, India
<span class="cmd">Experience:</span>
• <span class="ok">NextBurb</span> (Software Engineer, June 2026 — Present)
  - 1.7M+ property records per cron batch run across distributed Linux servers.
  - 3.8x pipeline throughput speedup via set-based bulk SQL & execution engine.
• <span class="ok">Shakham Inc.</span> (Backend Developer, Dec 2025 — June 2026)
  - FastAPI asynchronous APIs, OAuth2/JWT auth, Nginx rate limiters.
  - LangGraph & n8n microservices for automated resume extraction.

<span class="cmd">Flagship Project:</span>
• <span class="ok">Noted AI</span> (Autonomous Cognitive Memory OS)
  - 2-tier 20s debounce cache (75–85% cost saved), SSE agent, ChromaDB vector graph.

<span class="hint">Download Official PDF:</span> <a href="${LINKS.resume}" target="_blank" rel="noopener">${LINKS.resume}</a>
`);
  }

  function openAlias(alias) {
    if (!alias) {
      print(`Usage: open <alias> (options: ${ALIASES.join(", ")})`, "line warn");
      return;
    }
    const a = alias.toLowerCase();
    if (LINKS[a]) {
      window.open(LINKS[a], "_blank", "noopener");
      print(`Opening ${a}...`, "line ok");
    } else {
      print(`Unknown alias: ${alias}. Options: ${ALIASES.join(", ")}`, "line error");
    }
  }

  function showHistory() {
    state.history.forEach((h, i) => print(`${String(i + 1).padStart(4, " ")}  ${h}`));
  }

  function listCommands() {
    printHTML(
      `<span class="cmd">Files:</span> resume.txt  about.txt  contact.txt  projects/  benchmarks/\n` +
      `<span class="cmd">Commands:</span> ${Object.keys(COMMANDS).join(", ")}`
    );
  }

  function doEcho(args) {
    print(args.join(" "));
  }

  function eggsList() {
    print("Hidden easter eggs you can run:");
    EASTER_EGGS.forEach((e) => printHTML(` - <span class="cmd">${e.cmd}</span> : ${e.hint}`));
  }

  function renderTimeline() {
    printHTML(`<span class="ok">Chronological Career Timeline</span>`);
    const items = [];
    EXPERIENCES.forEach((e) => items.push({ when: e.when, what: `${e.role} @ ${e.org}` }));
    EDU.forEach((e) => items.push({ when: e.years, what: `${e.degree} — ${e.inst}` }));
    items.forEach((it) => printHTML(`• <span class="hint">${it.when}</span> — <span class="ok">${it.what}</span>`));
  }

  function doCowsay(text) {
    const msg = text || "Ship fast, build durable backend systems!";
    const border = "-".repeat(Math.min(48, msg.length + 2));
    const bubble = ` ${border}\n< ${escapeHTML(msg)} >\n ${border}`;
    const cow = [
      "        \\   ^__^",
      "         \\  (oo)\\_______",
      "            (__)\\       )\\/\\",
      "                ||----w |",
      "                ||     ||",
    ].join("\n");
    print(`${bubble}\n${cow}`);
  }

  function doFortune() {
    const quotes = [
      "Simplicity is prerequisite for reliability. — Edsger W. Dijkstra",
      "First, solve the problem. Then, write the code. — John Johnson",
      "Programs must be written for people to read, and only incidentally for machines to execute. — Abelson & Sussman",
      "Perfect is the enemy of shipped.",
      "Talk is cheap. Show me the code. — Linus Torvalds",
      "Premature optimization is the root of all evil. — Donald Knuth",
      "In distributed systems, expect everything to fail all the time. — Werner Vogels"
    ];
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    print(q, "line hint");
  }

  
  function simulateHack() {
    const steps = [
      "[*] Initializing Gibson breach protocol...",
      "[*] Probing firewall on target node [13.51.157.228]...",
      "[*] Handshake complete. Bypassing PAM auth...",
      "[*] Escalating privileges to root (uid=0)...",
      "[!] Access granted. Overriding memory segment 0x7fff89...",
      "[*] Injecting autonomous cognitive agent payload...",
      "[*] Synchronizing ChromaDB vector graph & PostgreSQL advisory locks...",
      "[✓] Infiltration successful. Just kidding 🙂 System is 100% secure.",
    ];
    let i = 0;
    printHTML("<span class='warn'>[!] INITIATING SECURE SHELL INFILTRATION...</span>");
    (function next() {
      if (i >= steps.length) return;
      const isSuccess = i === steps.length - 1;
      const cls = isSuccess ? "line ok" : i === 4 ? "line warn" : "line hint";
      print(steps[i++], cls);
      outputEl.scrollTop = outputEl.scrollHeight;
      setTimeout(next, 320 + Math.random() * 200);
    })();
  }

  function doTrain() {
    const frames = [
      "      ====        ________                ___________ \n  _D _|  |_______/        \\__I_I_____===__|_________| \n   |(_)---  |   H\\________/ _____ |   (|) |      |   \n   /     |  |   H  |  |     |   | |   /     |  |   \n  |      |  |   H  |__------------------|      |  |   \n========/===========/====================/===========/",
      "    ====        ________                ___________   \n_D _|  |_______/        \\__I_I_____===__|_________|   \n |(_)---  |   H\\________/ _____ |   (|) |      |     \n /     |  |   H  |  |     |   | |   /     |  |     \n|      |  |   H  |__------------------|      |  |     \n======/===========/====================/===========/==",
      "  ====        ________                ___________     \n_D _|  |_______/        \\__I_I_____===__|_________|     \n |(_)---  |   H\\________/ _____ |   (|) |      |       \n /     |  |   H  |  |     |   | |   /     |  |       \n|      |  |   H  |__------------------|      |  |       \n====/===========/====================/===========/====",
    ];
    let step = 0;
    const target = el("pre", "line");
    outputEl.appendChild(target);
    const interval = setInterval(() => {
      target.textContent = frames[step % frames.length];
      outputEl.scrollTop = outputEl.scrollHeight;
      step++;
      if (step > 12) {
        clearInterval(interval);
        print("Choo choo! Keep building.", "line ok");
      }
    }, 180);
  }

  /** ---- Execution Pipeline ---- */
  function execute(raw) {
    const line = raw.trim();
    if (!line) return;

    state.history.push(line);
    state.historyIndex = state.history.length;

    printHTML(`<span class="prompt-label"><span class="user">${state.user}</span>@<span class="host">${state.host}</span>:<span class="path">${state.path}</span>$</span> ${escapeHTML(line)}`);

    const [cmd, ...args] = tokenize(line);
    const c = (cmd || "").toLowerCase();

    // Check easter eggs first
    if (c === "hack") {
      simulateHack();
      return;
    }

    const egg = EASTER_EGGS.find((e) => e.cmd === c);
    if (egg) {
      print(egg.hint, "line hint");
      return;
    }

    switch (c) {
      case "banner":
        banner();
        break;
      case "help":
        showHelp();
        break;
      case "noted":
      case "noted-ai":
        showNotedAI();
        break;
      case "benchmark":
      case "benchmarks":
        showBenchmark();
        break;
      case "neofetch":
      case "fastfetch":
        showNeofetch();
        break;
      case "htop":
      case "top":
        showHtop();
        break;
      case "curl":
        doCurl(args[0]);
        break;
      case "cat":
        doCat(args[0]);
        break;
      case "experience":
      case "work":
        showExperience();
        break;
      case "edu":
      case "education":
        showEdu();
        break;
      case "skills":
        showSkillsAdvanced(parseFlags(args));
        break;
      case "projects":
        showProjects(parseFlags(args));
        break;
      case "social":
        showSocial();
        break;
      case "contact":
        showContactPlus(parseFlags(args));
        break;
      case "resume":
        showResume();
        break;
      case "open":
        openAlias(args[0]);
        break;
      case "theme": {
        const name = (args[0] || "").toLowerCase();
        if (!name) {
          print(`Current theme: ${state.theme}. Use: theme dark | light | matrix | random`, "line hint");
          break;
        }
        if (name === "random") {
          const pick = randomTheme();
          print(`Switched to ${pick} theme.`, "line ok");
          break;
        }
        if (!["dark", "light", "matrix"].includes(name)) {
          print("Unknown theme. Options: dark, light, matrix, random", "line warn");
          break;
        }
        setTheme(name);
        print(`Switched to ${name} theme.`, "line ok");
        break;
      }
      case "exit":
      case "quit":
      case "logout":
        closeSession();
        break;
      case "clear":
        outputEl.innerHTML = "";
        break;
      case "history":
        showHistory();
        break;
      case "whoami":
        print(`${state.user} (Aryan Ghait — Backend & AI Systems Engineer)`);
        break;
      case "ls":
        listCommands();
        break;
      case "echo":
        doEcho(args);
        break;
      case "eastereggs":
        eggsList();
        break;
      case "timeline":
        renderTimeline();
        break;
      case "cowsay":
        doCowsay(args.join(" "));
        break;
      case "fortune":
        doFortune();
        break;
      case "sl":
        doTrain();
        break;
      case "matrix":
        setTheme(state.theme === "matrix" ? "dark" : "matrix");
        print(`Matrix mode ${state.theme === "matrix" ? "engaged" : "disengaged"}.`, "line ok");
        break;
      default:
        print(`bash: command not found: ${cmd}. Type 'help' to view available commands.`, "line error");
        break;
    }
  }

  function tokenize(str) {
    const tokens = [];
    let current = "";
    let inQuotes = false;
    let quoteChar = null;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if ((ch === "'" || ch === '"') && !inQuotes) {
        inQuotes = true;
        quoteChar = ch;
        continue;
      }
      if (inQuotes && ch === quoteChar) {
        inQuotes = false;
        quoteChar = null;
        tokens.push(current);
        current = "";
        continue;
      }
      if (!inQuotes && /\s/.test(ch)) {
        if (current) {
          tokens.push(current);
          current = "";
        }
        continue;
      }
      current += ch;
    }
    if (current) tokens.push(current);
    return tokens;
  }

  function escapeHTML(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  /** ---- Autocomplete & Keys ---- */
  const COMMAND_NAMES = Object.keys(COMMANDS);
  const ALIASES = Object.keys(LINKS);

  function parseFlags(args) {
    const flags = {};
    const rest = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--tag" || a === "--cat" || a === "--copy" || a === "--open") {
        flags[a.slice(2)] = args[i + 1];
        i++;
        continue;
      }
      if (a === "--latest" || a === "--level") {
        flags[a.slice(2)] = true;
        continue;
      }
      rest.push(a);
    }
    flags._ = rest;
    if (rest.length === 1) {
      flags.query = rest[0];
    }
    return flags;
  }

  function complete(input) {
    const trimmed = input.trim();
    const [first, ...rest] = tokenize(trimmed);
    if (!first) return { value: null, options: [] };
    if (rest.length === 0) {
      const options = COMMAND_NAMES.filter((c) => c.startsWith(first));
      if (options.length === 1) return { value: options[0] + " ", options };
      return { value: null, options };
    }
    if (first === "open") {
      const needle = rest[0] || "";
      const options = ALIASES.filter((a) => a.startsWith(needle));
      if (options.length === 1) return { value: `open ${options[0]} `, options };
      return { value: null, options };
    }
    return { value: null, options: [] };
  }

  function showSuggestions(options) {
    if (!options || options.length <= 1) return;
    print(options.join("    "));
  }

  /** ---- Event Listeners ---- */
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = inputEl.value;
      inputEl.value = "";
      execute(val);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (state.historyIndex > 0) {
        state.historyIndex -= 1;
        inputEl.value = state.history[state.historyIndex] || "";
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex += 1;
        inputEl.value = state.history[state.historyIndex] || "";
      } else {
        state.historyIndex = state.history.length;
        inputEl.value = "";
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const res = complete(inputEl.value);
      if (res.value) {
        inputEl.value = res.value;
      } else {
        showSuggestions(res.options);
      }
      return;
    }

    if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      outputEl.innerHTML = "";
      return;
    }
  });

  themeToggleEl.addEventListener("click", () => {
    const next = state.theme === "dark" ? "light" : state.theme === "light" ? "matrix" : "dark";
    setTheme(next);
  });

  // Global click to refocus input
  document.addEventListener("click", (e) => {
    if (!e.target.closest("a, button")) {
      inputEl.focus();
    }
  });


  /** ---- Window Controls & Mobile Quick Actions ---- */
  const winCloseBtn = document.getElementById("winClose");
  const winMinBtn = document.getElementById("winMin");
  const winMaxBtn = document.getElementById("winMax");
  const minimizedDock = document.getElementById("minimizedDock");
  const closedOverlay = document.getElementById("closedOverlay");
  const restoreBtn = document.getElementById("restoreBtn");
  const reopenBtn = document.getElementById("reopenBtn");
  const terminalEl = document.querySelector(".terminal");

  function closeSession() {
    if (closedOverlay) {
      closedOverlay.hidden = false;
      if (reopenBtn) reopenBtn.focus();
    }
  }

  function restartSession() {
    if (closedOverlay) closedOverlay.hidden = true;
    if (minimizedDock) minimizedDock.hidden = true;
    if (terminalEl) {
      terminalEl.style.display = "flex";
      terminalEl.hidden = false;
    }
    inputEl.focus();
    printHTML(`\n<span class="ok">Session reconnected. Welcome back!</span>`);
  }

  function minimizeWindow() {
    if (terminalEl) {
      terminalEl.style.display = "none";
    }
    if (minimizedDock) {
      minimizedDock.hidden = false;
    }
  }

  function restoreWindow() {
    if (minimizedDock) {
      minimizedDock.hidden = true;
    }
    if (terminalEl) {
      terminalEl.style.display = "flex";
      terminalEl.hidden = false;
    }
    inputEl.focus();
  }

  function toggleMaximize() {
    if (!terminalEl) return;
    const isMax = terminalEl.classList.toggle("is-maximized");
    if (winMaxBtn) {
      winMaxBtn.title = isMax ? "Restore window size" : "Maximize / Fullscreen";
    }
    if (isMax) {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
    inputEl.focus();
  }

  if (winCloseBtn) winCloseBtn.addEventListener("click", closeSession);
  if (reopenBtn) reopenBtn.addEventListener("click", restartSession);
  if (winMinBtn) winMinBtn.addEventListener("click", minimizeWindow);
  if (minimizedDock) minimizedDock.addEventListener("click", restoreWindow);
  if (restoreBtn) restoreBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    restoreWindow();
  });
  if (winMaxBtn) winMaxBtn.addEventListener("click", toggleMaximize);

  // Initialize Terminal (clean prompt on startup, banner available via 'banner' command)
  printHTML(
    `Welcome to <span class="cmd">Stableaf</span> / <span class="cmd">Aryan Ghait</span>'s terminal portfolio. [Backend & AI Systems Engineer]
` +
    `Type <span class="cmd">help</span> to view available commands, or <span class="cmd">banner</span> for ASCII art.`
  );
  inputEl.focus();
})();
