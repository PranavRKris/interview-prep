# MAANG L4/L5 SWE Interview Prep Wiki

An in-depth, interactive study wiki for cracking **L4 / L5 software engineering** roles at
top-tech companies (Google · Amazon · NVIDIA · Atlassian). It turns a pile of prep notes into a
navigable system built around the two things that actually decide senior loops:
**algorithmic thinking that transfers** and **knowledge that doesn't fade**.

It's a plain, dependency-free static site (vanilla HTML/CSS/JS — no build step, no framework),
so it opens by double-click and deploys to Vercel or GitHub Pages with zero configuration.

---

## Quick start

- **Open it locally:** double-click [`index.html`](index.html).
- **Portable launcher:** double-click [`prep.html`](prep.html). Copy this one file anywhere
  (Desktop, a synced folder, a bookmark) and it redirects to the wiki. If you move the project or
  deploy it, edit the two path constants at the top of `prep.html`.

> The site uses `localStorage` for the theme toggle and progress checkboxes. These work best over
> `http(s)` (i.e. when deployed or served locally); some browsers restrict storage on raw `file://`.
> To serve locally over http, run `python -m http.server` in this folder and open `http://localhost:8000`.

---

## What's inside

| Page | What it gives you |
|---|---|
| [Overview & Roadmap](index.html) | North star, the interactive 9-month roadmap, the retention operating system, weekly execution, leveling reality. |
| [Algorithmic Thinking](assets/html/algorithmic-thinking.html) | The meta-skill: *why you forget*, the 3-phase method, a universal problem-solving protocol, the brute-force→optimal ladder, recognition cues, and complexity intuition. |
| [DSA Pattern Library](assets/html/dsa-patterns.html) | 14 patterns as mental models — trigger, *why the invariant works*, template, worked example, common bugs, how to make it stick, linked drills. |
| [Dynamic Programming](assets/html/dynamic-programming.html) | DP made to click: the mental model, a 5-step recipe, a full brute-force→memo→table→optimized derivation, and an interactive DP family tree. |
| [System Design](assets/html/system-design.html) | The 45-minute framework, an interactive building-blocks library, a worked design, numbers to know, and a prompt bank. |
| [Distributed Systems](assets/html/distributed-systems.html) | Consistency, replication, consensus (Raft in depth), the classic papers, and how to ingrain it by building. |
| [OS · Networking · Databases](assets/html/fundamentals.html) | Concurrency & memory, TCP/DNS/HTTP/TLS, and storage-engine internals — the vocabulary behind every design answer. |
| [Kubernetes & Cloud](assets/html/kubernetes-cloud.html) | The control-plane / reconciliation mental model, K8s internals, operators, and the AWS service map. |
| [The Standout Project](assets/html/project.html) | What makes a project *outstanding*, six 2026-relevant options, milestones by phase, and open-source strategy. |
| [Behavioral & Scope](assets/html/behavioral.html) | The actual L5 decider: STAR done right, a trackable story bank, Amazon LP mapping, and company behavioral bias. |
| [Company Playbooks](assets/html/companies.html) | Same fundamentals, different signal — loop structure, what wins, and downleveling risk per company. |
| [Resource Hub](assets/html/resources.html) | Every linked resource, filterable by free / paid / official, each with a note on *how to use it*. |

### Features (deliberately useful, not gimmicky)
- **Interactive roadmap, pattern library, DP family tree, building blocks, company tabs** — click to explore.
- **Progress tracking** — check off patterns, protocol steps, project milestones, and stories; saved to `localStorage`.
- **Light / dark theme** with a persistent toggle.
- **Nav search** to jump between sections.
- **Direct resource links** and **copy-to-clipboard** on every code template.
- Every topic answers: *what to master · why it works · how to make it stick · proof you're ready.*

---

## Project structure

```
interview-prep/
├── index.html                 # Home + interactive roadmap (deployment entry point)
├── prep.html                  # Self-contained portable launcher (copy anywhere)
├── .nojekyll                  # Tells GitHub Pages to serve files as-is
├── README.md
├── assets/
│   ├── html/                  # All topic pages live here (keeps the root uncluttered)
│   │   ├── algorithmic-thinking.html   ├── dsa-patterns.html
│   │   ├── dynamic-programming.html    ├── system-design.html
│   │   ├── distributed-systems.html    ├── fundamentals.html
│   │   ├── kubernetes-cloud.html       ├── project.html
│   │   ├── behavioral.html             ├── companies.html
│   │   └── resources.html
│   ├── css/styles.css         # The entire design system (light/dark, one file)
│   └── js/
│       ├── core.js            # Shared shell: nav, theme, progress, search, render helpers
│       └── data/              # Page content as structured data (edit here to update content)
│           ├── patterns.js    ├── dp.js          ├── systemDesign.js
│           ├── distributed.js ├── fundamentals.js├── platform.js
│           ├── projects.js    ├── companies.js   └── resources.js
└── documentation/             # Your original research (the source of truth for content)
    ├── L5_Senior_SWE_Interview_Roadmap.md
    ├── algo_thinking.md
    ├── required_learning.txt
    ├── project-ideas.txt
    ├── prep-plan.pdf
    ├── algo-thinking.pdf
    └── README.md
```

**How it works:** each page ships only its `<main>` content plus a small `renderPage(H)` script.
`core.js` injects the sidebar, top bar, and footer on every page, wires the theme toggle and progress
tracking, and exposes render helpers (`H.callout`, `H.list`, `H.code`, `H.track`, `H.accordion`, …).
Longer content lives as data in `assets/js/data/*.js` so it's easy to read and edit.

---

## Deploying

The site is static with `index.html` at the root, so both hosts work out of the box.

### Vercel
1. Push this folder to a GitHub repo.
2. In Vercel, **Add New → Project**, import the repo.
3. Framework preset: **Other**. Build command: *(none)*. Output directory: **`.`** (root).
4. Deploy. Vercel serves `index.html` automatically.

(Or, from this folder: `npm i -g vercel` then `vercel` and accept the defaults.)

### GitHub Pages
1. Push to GitHub.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Save; your site publishes at `https://<user>.github.io/<repo>/`.

The included `.nojekyll` file ensures Pages serves the `assets/` folder verbatim.

> After deploying, set `HOSTED_TARGET` in [`prep.html`](prep.html) to your live URL so the launcher
> can open the hosted version from any device.

---

## Editing & extending

- **Change wording or add depth:** most content is in `assets/js/data/*.js` — plain arrays of objects.
  Edit a data file and reload; no build required.
- **Add a page:** copy an existing page (e.g. `assets/html/dsa-patterns.html`) into `assets/html/`,
  give the `<body>` a new `data-page` id, then add an entry to the `NAV` array near the top of
  `assets/js/core.js`. Nav paths are resolved automatically for both the root and `assets/html/`.
- **Restyle:** everything is driven by CSS custom properties at the top of `assets/css/styles.css`
  (two themes via `[data-theme]`).

---

## Content provenance

This wiki distills and restructures the notes in [`documentation/`](documentation/). Those files are
the source of truth — if the wiki and a doc disagree, trust the doc and update the wiki. The plan
assumes ~4.5 YOE by the Apr–May 2027 application window and a sustainable 15–25 hrs/week; interview
processes and compensation figures change, so confirm specifics with your recruiter.
