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
    portfolio: "https://stableafportfolio.netlify.app/",
    email: "mailto:aryanghait123@gmail.com",
    tel: "tel:+917841936458",
  };

  const CONTACT = {
    email: "aryanghait123@gmail.com",
    phone: "+91 78419 36458",
    location: "Pune, India",
  };
  const EXPERIENCES = [
    {
      role: "Trainee Backend Developer",
      org: "Shakham Inc.",
      when: "Dec 2025 — Present",
      stack: ["FastAPI", "Docker", "PostgreSQL", "Azure"],
      blurb:
        "Building reliable backend APIs and ML inference services with a focus on maintainability and performance.",
    },
  ];

  const EDU = [
    { degree: "MCA, IMCC Pune", years: "2025 — 2027", focus: "AI & Machine Learning" },
    { degree: "BCA, SGBAU", years: "2021 — 2024", focus: "Computer Applications" },
  ];

  const SKILLS = {
    "Languages": ["C", "C++", "Python", "Java"],
    "ML & Data": ["PyTorch", "TensorFlow", "scikit-learn", "NumPy", "Pandas", "MLflow"],
    "Backend & Systems": ["FastAPI", "FastMCP", "Nginx", "Docker", "Linux"],
    "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Neo4j"],
    "Cloud & DevOps": ["Azure/AWS", "Git", "GitHub/GitLab CI", "Jenkins", "Vercel"],
    "Systems & Hardware": ["CUDA", "Arduino", "Raspberry Pi", "Networking (Cisco)"],
  };

  const SKILL_MATRIX = {
    "languages": [
      { name: "Python", level: 5 },
      { name: "C++", level: 4 },
      { name: "C", level: 4 },
      { name: "Java", level: 3 },
    ],
    "ml": [
      { name: "scikit-learn", level: 5 },
      { name: "TensorFlow", level: 3 },
      { name: "PyTorch", level: 3 },
      { name: "MLflow", level: 3 },
    ],
    "backend": [
      { name: "FastAPI", level: 5 },
      { name: "Nginx", level: 3 },
      { name: "Linux", level: 4 },
      { name: "Docker", level: 3 },
      { name: "Node/Express", level: 3 },
    ],
    "db": [
      { name: "PostgreSQL", level: 4 },
      { name: "MySQL", level: 4 },
      { name: "MongoDB", level: 3 },
      { name: "Neo4j", level: 2 },
    ],
    "cloud": [
      { name: "Azure VM", level: 3 },
      { name: "CI/CD (GitHub/GitLab)", level: 3 },
      { name: "Jenkins", level: 2 },
    ],
  };

  const PROJECTS = [
    {
      name: "Intelliclean-autoML",
      link: null, // Keep null to avoid stale links; open github to browse
      blurb:
        "An intelligent data preprocessing pipeline that analyzes and transforms datasets for ML automatically.",
      tags: ["ml", "automl", "data", "pandas"],
      year: 2026,
    },
    {
      name: "Housing Price Prediction",
      link: null,
      blurb:
        "End-to-end ML workflow for predicting housing prices with robust preprocessing and model evaluation.",
      tags: ["ml", "regression", "sklearn"],
      year: 2025,
    },
    {
      name: "Spam Email Detector",
      link: null,
      blurb:
        "Spam classifier with high precision/recall; validated via 5-fold CV and test metrics.",
      tags: ["ml", "nlp", "classification"],
      year: 2025,
    },
    {
      name: "Finance Tracker",
      link: null,
      blurb:
        "A feature-rich personal finance tracker built with Flask + SQLite to manage income and budgets.",
      tags: ["backend", "flask", "sqlite"],
      year: 2024,
    },
  ];

  const COMMANDS = {
    help: {
      desc: "Show available commands",
      usage: "help",
    },
    banner: {
      desc: "Print banner",
      usage: "banner",
    },
    experience: {
      desc: "Show professional experience",
      usage: "experience",
    },
    edu: {
      desc: "Show education",
      usage: "edu",
    },
    skills: {
      desc: "List skills; --level to show proficiency; --cat <ml|backend|db|cloud|languages>",
      usage: "skills [--level] [--cat <name>]",
    },
    projects: {
      desc: "List projects; filter with --tag <t>, --latest, or name search",
      usage: "projects [--tag <tag>] [--latest] [name-substring]",
    },
    social: {
      desc: "Show social links",
      usage: "social",
    },
    contact: {
      desc: "How to reach me; --copy <email|phone|location> or --open <email|tel>",
      usage: "contact [--copy field] [--open target]",
    },
    resume: {
      desc: "Show resume highlights",
      usage: "resume",
    },
    open: {
      desc: "Open a link alias (github, linkedin, portfolio, email)",
      usage: "open <alias>",
    },
    theme: {
      desc: "Switch theme (dark | light | matrix | random)",
      usage: "theme [name]",
    },
    clear: {
      desc: "Clear the terminal",
      usage: "clear",
    },
    history: {
      desc: "Show command history",
      usage: "history",
    },
    whoami: {
      desc: "Display current user",
      usage: "whoami",
    },
    ls: {
      desc: "List commands (alias for help)",
      usage: "ls",
    },
    echo: {
      desc: "Echo text",
      usage: "echo <text>",
    },
    eastereggs: {
      desc: "Reveal hidden fun commands",
      usage: "eastereggs",
    },
    timeline: {
      desc: "Chronological view of experience and education",
      usage: "timeline",
    },
    cowsay: {
      desc: "Cow says something",
      usage: "cowsay <text>",
    },
    fortune: {
      desc: "Random short quote",
      usage: "fortune",
    },
    sl: {
      desc: "Steam locomotive (ASCII train)",
      usage: "sl",
    },
    matrix: {
      desc: "Toggle matrix theme and flash",
      usage: "matrix",
    },
  };

  const EASTER_EGGS = [
    { cmd: "sudo", hint: "Permission denied: You are not in the sudoers file (but you are awesome)." },
    { cmd: "rm -rf /", hint: "Nice try. I like your enthusiasm for chaos." },
    { cmd: "vim", hint: "To exit: :wq  (or just use nano 😉)" },
    { cmd: "nano", hint: "Clean, simple, effective. Respect." },
    { cmd: "emacs", hint: "Opens an operating system inside your editor." },
    { cmd: "hack", hint: "Initializing ultra-realistic hacking sequence..." },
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
    T: [
      "#######",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
      "   #   ",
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
        () => print("Copied to clipboard.", "line ok"),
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
      print("Copied to clipboard.", "line ok");
    } catch {
      print("Clipboard copy failed.", "line warn");
    } finally {
      document.body.removeChild(ta);
    }
  }

  function setTheme(name) {
    const root = document.documentElement;
    root.classList.remove("light", "matrix");
    root.classList.remove("dark"); // not used as class, kept for completeness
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
        setTimeout(step, 90);
      } else {
        printHTML(
          `Welcome to <span class="ok">Aryan Ghait</span>'s terminal portfolio. Type <span class="kbd">help</span> to get started.`,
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
      row.innerHTML = `<span class="cmd">${cmd}</span> — <span class="hint">${meta.desc}</span>`;
      wrap.appendChild(row);
    });
    outputEl.appendChild(wrap);
    printHTML(`Tips: Use <span class="kbd">↑</span>/<span class="kbd">↓</span> for history, <span class="kbd">Tab</span> for autocomplete.`);
  }

  function showExperience() {
    EXPERIENCES.forEach((exp, i) => {
      printHTML(
        `${i ? "─".repeat(40) + "\n" : ""}<span class="ok">${exp.role}</span> @ <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${exp.org}</a>\n` +
        `<span class="hint">${exp.when}</span>\n` +
        `${exp.blurb}\n` +
        `<span class="hint">Stack:</span> ${exp.stack.join(", ")}`
      );
    });
  }

  function showEdu() {
    EDU.forEach((e) => {
      printHTML(`<span class="ok">${e.degree}</span> — <span class="hint">${e.years}</span>\nFocus: ${e.focus}`);
    });
  }

  function showSkills() {
    Object.entries(SKILLS).forEach(([k, v]) => {
      printHTML(`<span class="ok">${k}</span>: ${v.join(", ")}`);
    });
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
      printHTML(`Tip: try <span class="kbd">skills --level</span> or <span class="kbd">skills --cat ml</span>`, "line hint");
      return;
    }
    const categories = cat ? { [cat]: SKILL_MATRIX[cat] || [] } : SKILL_MATRIX;
    Object.entries(categories).forEach(([key, items]) => {
      if (!items || items.length === 0) return;
      printHTML(`<span class="ok">${key.toUpperCase()}</span>`);
      items.forEach((it) => printHTML(` - ${it.name} ${flags.level ? renderBar(it.level) : ""}`));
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
    list.forEach((p) => {
      const link = p.link ? ` <a href="${p.link}" target="_blank" rel="noopener">(open)</a>` : "";
      printHTML(`<span class="ok">${p.name}</span> <span class="hint">${p.year || ""}</span>${link}\n${p.blurb}\n<span class="hint">Tags:</span> ${p.tags.join(", ")}`);
    });
    printHTML(`Browse all on GitHub: <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>`);
  }

  function showSocial() {
    printHTML([
      `GitHub   : <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>`,
      `LinkedIn : <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${LINKS.linkedin}</a>`,
      `Website  : <a href="${LINKS.portfolio}" target="_blank" rel="noopener">${LINKS.portfolio}</a>`,
      `Email    : <a href="${LINKS.email}">aryanghait123@gmail.com</a>`,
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
        `Site    : <a href="${LINKS.portfolio}" target="_blank" rel="noopener">${LINKS.portfolio}</a>`,
      ].join("\n"),
    );
  }

  function showContactPlus(flags) {
    if (flags.copy) {
      const field = String(flags.copy).toLowerCase();
      if (field === "email") return copyToClipboard(CONTACT.email);
      if (field === "phone") return copyToClipboard(CONTACT.phone);
      if (field === "location") return copyToClipboard(CONTACT.location);
      print("Unknown field. Use: email|phone|location", "line warn");
      return;
    }
    if (flags.open) {
      const target = String(flags.open).toLowerCase();
      if (target === "email") return window.open(LINKS.email, "_blank", "noopener");
      if (target === "tel") return window.open(LINKS.tel, "_self");
      print("Unknown open target. Use: email|tel", "line warn");
      return;
    }
    showContact();
  }

  function showResume() {
    printHTML(`<span class="ok">ARYAN GHAIT — Backend Developer</span>`);
    printHTML(`${CONTACT.email} · ${CONTACT.phone} · ${CONTACT.location}`);
    printHTML(`Focus: Python backend, ML systems, cloud-deployed services (FastAPI, PostgreSQL/MySQL, Linux, Azure VM, Nginx).`);
    printHTML(`<span class="hint">Experience</span>`);
    printHTML(`- Backend Developer — Shakham Inc. (Dec 2025–Present): FastAPI services, DB optimization, Azure VM deploys, automation, CI-friendly flows.`);
    printHTML(`<span class="hint">Projects</span>`);
    printHTML(`- IntelliClean AutoML • Spam Email Detector • Housing Price Prediction • Finance Tracker`);
    printHTML(`<span class="hint">Skills</span>`);
    printHTML(`- Python, FastAPI, SQLAlchemy, PostgreSQL, MySQL, Linux, Docker, Nginx, scikit-learn, TensorFlow, Pandas, CI/CD`);
    printHTML(`Note: PDF not hosted; use 'contact --copy email' to request it.`);
  }

  function openAlias(alias) {
    const key = (alias || "").toLowerCase();
    if (!key) {
      print("Usage: open <github|linkedin|portfolio|email>", "line warn");
      return;
    }
    const url = LINKS[key];
    if (!url) {
      print(`Unknown alias: ${alias}`, "line error");
      return;
    }
    window.open(url, "_blank", "noopener");
    print(`Opening ${key}...`, "line hint");
  }

  function showHistory() {
    if (state.history.length === 0) {
      print("(no history)", "line hint");
      return;
    }
    state.history.forEach((h, i) => {
      print(`${String(i + 1).padStart(2, " ")}  ${h}`);
    });
  }

  function listCommands() {
    const names = Object.keys(COMMANDS).sort();
    print(names.join("  "));
  }

  function doEcho(args) {
    print(args.join(" "));
  }

  /** ---- Easter eggs ---- */
  function eggsList() {
    print("Hidden fun commands:");
    EASTER_EGGS.forEach((e) => printHTML(`<span class="cmd">${e.cmd}</span> — <span class="hint">${e.hint}</span>`));
    printHTML(`Try also: <span class="cmd">cowsay</span>, <span class="cmd">fortune</span>, <span class="cmd">sl</span>, <span class="cmd">matrix</span>`, "line hint");
  }

  function tryEasterEgg(cmd) {
    const plain = cmd.trim().toLowerCase();
    if (plain === "sudo") {
      print(EASTER_EGGS.find(e => e.cmd === "sudo").hint, "line warn");
      return true;
    }
    if (plain === "rm -rf /") {
      print(EASTER_EGGS.find(e => e.cmd === "rm -rf /").hint, "line error");
      flashScreen();
      return true;
    }
    if (["vim", "nano", "emacs"].includes(plain)) {
      const egg = EASTER_EGGS.find(e => e.cmd === plain);
      print(egg ? egg.hint : "Editor wars are eternal.", "line hint");
      return true;
    }
    if (plain === "hack") {
      simulateHack();
      return true;
    }
    if (plain === "matrix") {
      const next = state.theme === "matrix" ? "dark" : "matrix";
      setTheme(next);
      flashScreen();
      return true;
    }
    return false;
  }

  function flashScreen() {
    const orig = document.body.style.filter;
    document.body.style.filter = "invert(1) hue-rotate(180deg)";
    setTimeout(() => document.body.style.filter = orig, 120);
  }

  function simulateHack() {
    const steps = [
      "[*] Establishing secure connection...",
      "[*] Handshake complete.",
      "[*] Elevating privileges...",
      "[!] Access granted.",
      "[*] Deploying ML models for inference...",
      "[*] Operation complete. Just kidding 🙂",
    ];
    let i = 0;
    (function next() {
      if (i >= steps.length) return;
      print(steps[i++], "line hint");
      setTimeout(next, 350 + Math.random() * 250);
    })();
  }

  /** ---- Command routing ---- */
  function route(input) {
    const raw = input.trim();
    if (!raw) return;

    // Echo the prompt + command into output
    printHTML(`<span class="prompt-label"><span class="user">${state.user}</span>@<span class="host">${state.host}</span>:<span class="path">${state.path}</span>$</span> <span class="cmd">${escapeHTML(raw)}</span>`);

    // Save to history
    state.history.push(raw);
    state.historyIndex = state.history.length;

    // Easter egg first
    if (tryEasterEgg(raw)) {
      return;
    }

    const [cmd, ...args] = tokenize(raw);
    switch ((cmd || "").toLowerCase()) {
      case "help":
        showHelp();
        break;
      case "banner":
        banner();
        break;
      case "experience":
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
          print(`Current theme: ${state.theme}. Use: theme dark|light|matrix|random`, "line hint");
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
      case "clear":
        outputEl.innerHTML = "";
        break;
      case "history":
        showHistory();
        break;
      case "whoami":
        print(state.user);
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
      default:
        print(`command not found: ${cmd}`, "line error");
        break;
    }
  }

  function tokenize(str) {
    // Simple tokenizer that supports quoted strings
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

  /** ---- Autocomplete ---- */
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

  /** ---- Timeline & fun ---- */
  function renderTimeline() {
    printHTML(`<span class="ok">Timeline</span>`);
    const items = [];
    EXPERIENCES.forEach((e) => items.push({ when: e.when, what: `${e.role} @ ${e.org}` }));
    EDU.forEach((e) => items.push({ when: e.years, what: e.degree }));
    items.forEach((it) => printHTML(`• <span class="hint">${it.when}</span> — ${it.what}`));
  }

  function doCowsay(text) {
    const msg = text || "Moo!";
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
      "Simplicity is prerequisite for reliability. — Dijkstra",
      "First, solve the problem. Then, write the code.",
      "Programs must be written for people to read. — Abelson",
      "Perfect is the enemy of shipped.",
      "Talk is cheap. Show me the code. — Linus",
    ];
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    print(q, "line hint");
  }

  function doTrain() {
    const frames = [
      "      ====        ________                ___________ \n  _D _|  |_______/        \\__I_I_____===__|_________| \n   |(_)---  |   H\\________/ |   |        =|___ ___|   \n   /     |  |   H  |  |     |   |         ||_| |_||   \n  |      |  |   H  |__--------------------| [___] |   \n  | ________|___H__/__|_____/[][]~\\_______|       |   \n  |/ |   |-----------I_____I [][] []  D   |=======|__ ",
      "      ====        ________                ___________ \n  _D _|  |_______/        \\__I_I_____===__|_________| \n   |(_)---  |   H\\________/ |   |        =|___ ___|   \n  /     |  |   H  |  |     |   |         ||_| |_||   \n |      |  |   H  |__--------------------| [___] |   \n | ________|___H__/__|_____/[][]~\\_______|       |   \n |/ |   |-----------I_____I [][] []  D   |=======|__  ",
    ];
    let i = 0, n = 12;
    (function loop() {
      print(frames[i % frames.length], "line hint");
      i++; if (i < n) setTimeout(loop, 120);
    })();
  }

  /** ---- Event wiring ---- */
  function onEnter() {
    const cmd = inputEl.value;
    inputEl.value = "";
    route(cmd);
  }

  function onKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      onEnter();
      return;
    }
    if (e.key === "ArrowUp") {
      if (state.historyIndex > 0) {
        state.historyIndex--;
        inputEl.value = state.history[state.historyIndex] || "";
        setTimeout(() => inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length), 0);
      }
      e.preventDefault();
      return;
    }
    if (e.key === "ArrowDown") {
      if (state.historyIndex < state.history.length) {
        state.historyIndex++;
        inputEl.value = state.history[state.historyIndex] || "";
        setTimeout(() => inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length), 0);
      }
      e.preventDefault();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const { value, options } = complete(inputEl.value);
      if (value) {
        inputEl.value = value;
      } else {
        showSuggestions(options);
      }
      return;
    }
  }

  function onThemeToggle() {
    const next = state.theme === "dark" ? "light" : state.theme === "light" ? "matrix" : "dark";
    setTheme(next);
  }

  /** ---- Boot ---- */
  function boot() {
    // Add a subtle matrix overlay element for matrix theme
    const overlay = el("div", "matrix-rain");
    document.querySelector(".terminal-wrap").appendChild(overlay);

    setTheme("dark");
    banner();
    printHTML(
      `Loaded links: <a href="${LINKS.portfolio}" target="_blank" rel="noopener">portfolio</a> · ` +
      `<a href="${LINKS.github}" target="_blank" rel="noopener">github</a> · ` +
      `<a href="${LINKS.linkedin}" target="_blank" rel="noopener">linkedin</a>`
    , "line hint");
    print("Type 'help' to see commands. Have fun! 🎉", "line hint");

    inputEl.focus();
    inputEl.addEventListener("keydown", onKeyDown);
    themeToggleEl.addEventListener("click", onThemeToggle);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) inputEl.focus();
  });
  window.addEventListener("click", () => inputEl.focus());

  boot();
})();

