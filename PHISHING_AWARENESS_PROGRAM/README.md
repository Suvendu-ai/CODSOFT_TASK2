# 🎣 Phishing Awareness Program

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-lightgrey.svg)

An educational training program on recognizing and resisting phishing attacks, built as part of the **CodSoft Cyber Security Internship**. Delivered in two formats: an interactive web-based training module and a companion slide presentation.

> 📹 Watch the demo: *[add your LinkedIn video link here after posting]*

## What's inside

| File | Description |
|------|--------------|
| `index.html` / `style.css` / `script.js` | The interactive web training module (multi-file source) |
| `phishing_training_module.html` | Same module bundled as a single self-contained file |
| `Phishing_Awareness_Program.pptx` | A 10-slide companion presentation |
| `build_pptx.js` | The Node.js script (using `pptxgenjs`) that generates the presentation |

## Features

- **Interactive email inspector** — click 5 numbered markers on a mock phishing email to reveal why each one is a red flag, with a live "found" counter
- **Fake vs. real login page comparison** — side-by-side browser mockups showing what makes a URL trustworthy or fraudulent
- **Social engineering technique cards** — spear phishing, vishing, smishing, pretexting, baiting, and business email compromise
- **Expandable real-world case studies** — two publicly documented incidents with key takeaways
- **Interactive checklist** with a live progress bar for practical security habits
- **Randomized scored quiz** — draws 4 questions from a pool of 8 each time, with shuffled answer order, so different users (or the same user retaking it) get a different quiz
- **Light / dark mode toggle** with saved preference

## Running the web module

No build step or server required.

**Option A — multi-file version (recommended for GitHub):**
1. Keep `index.html`, `style.css`, and `script.js` in the same folder
2. Open `index.html` in any browser

**Option B — single-file version:**
1. Open `phishing_training_module.html` directly — everything is bundled in one file

**Live demo via GitHub Pages:** push the multi-file version to a repo, enable Pages on the `main` branch, and `index.html` will serve automatically.

## Regenerating the presentation

The `.pptx` is generated from `build_pptx.js` using [pptxgenjs](https://gitbrent.github.io/PptxGenJS/):

```bash
npm install pptxgenjs
node build_pptx.js
```

This produces `Phishing_Awareness_Program.pptx`. Edit the script to change slide content, colors, or layout, then re-run.

## Design

Both deliverables share a "digital deception" visual theme:

| Color | Hex | Use |
|-------|-----|-----|
| Navy | `#0B1F3A` | Primary — trust, security, dominant surfaces |
| Alert red | `#E63946` | Danger, red flags, incorrect answers |
| Safe teal | `#0F9B8E` | Verified, safe, correct answers |
| Paper / Card | theme-dependent | Content backgrounds |

Fonts: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (technical details like URLs and stats).

## What I learned

- How to break down phishing red flags into clear, teachable patterns rather than vague warnings
- Practical differences between phishing sub-types (smishing, vishing, spear phishing, BEC)
- Building an accessible, theme-aware interface (light/dark mode) using CSS custom properties instead of duplicating styles
- Designing a quiz system with randomized question pools so the training doesn't feel static on repeat visits

## Notes

- Case studies reference publicly documented, real-world incidents; names of affected organizations are omitted or generalized where not essential to the lesson.
- This module is for educational awareness training and does not collect or transmit any user data — the quiz and checklist state exist only in the browser session (or `localStorage` for the theme preference).

---

Built by Suvendu • CodSoft Cyber Security Internship • `#codsoft` `#internship` `#cybersecurity`