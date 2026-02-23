# Aryan Ghait — CLI Portfolio

A terminal-style personal portfolio you can interact with using shell-like commands.

## Run locally

- Option 1 (simplest): open `index.html` in your browser.
- Option 2 (with a local server):
  - Node users: `npx serve -s .` then open the shown URL.
  - Python 3: `python -m http.server 8080` then open `http://localhost:8080`.

## Features

- Shell-style prompt with history (↑/↓) and tab-completion.
- Commands: `help`, `experience`, `edu`, `skills`, `projects`, `social`, `contact`, `open <alias>`, `theme [dark|light|matrix|random]`, `clear`, `history`, `whoami`, `ls`, `echo`, `eastereggs`.
- Theming (dark, light, matrix) and animated banner.
- Easter eggs for fun shell memes (`sudo`, `rm -rf /`, `vim`, `nano`, `emacs`, `hack`).

## Content Sources

- Portfolio: https://stableafportfolio.netlify.app/
- GitHub: https://github.com/AryanG111
- LinkedIn: https://www.linkedin.com/in/aryanghait/

## Customize

- Edit `assets/js/cli.js` to change content (skills, projects, experience, links).
- Edit `assets/css/style.css` to tweak theming and styles.

## Deploy

- Host the folder on any static host (GitHub Pages, Netlify, Vercel). No build step needed.

