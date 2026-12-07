# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

Portfolio site for "Naitsuku" (ないならつくる / Kyohei Yazawa), served by GitHub Pages from `main`. Plain HTML/CSS/JS, no build step.

- `index.html` — page layout (hero, about, recent, projects, blog, contact)
- `projects.js` — project list (`window.PROJECTS`). Add or edit projects here; `script.js` renders the Recent and Projects sections from it
- `script.js` — project rendering, category filter, scroll effects, JP/EN toggle
- `style.css` — styles

## Bilingual text

Every visible string carries `data-ja` and `data-en`; `updateLanguage()` swaps `textContent`. Project entries give `{ ja, en }` for date, title, summary and link labels.

## Reference files

The saved pages `ないならつくる.html` (blog), `Kyohei Yazawa | LinkedIn.html` and the X profile are kept locally for reference and are gitignored.

## Checking locally

`python3 -m http.server` in this folder, then open http://localhost:8000/
