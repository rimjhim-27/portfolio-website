# 🌐 Rimjhim's Personal Portfolio

A sleek, animated personal portfolio website built with **React**, **Babel Standalone**, and **vanilla CSS** — no build tools required. Just open `index.html` and it works.

---

## ✨ Live Preview

> Open `index.html` in your browser or use VS Code Live Server.

---

## 📁 Project Structure

```
my_portfolio/
├── index.html       → Main file (HTML shell + inlined CSS + inlined JSX)
├── style.css        → Source stylesheet (edit here, paste into index.html)
├── app.js           → Source React/JSX logic (edit here, paste into index.html)
└── README.md        → You are here
```

> **Why inline?** Babel Standalone cannot load JSX from an external `src=` file, and `<link>` CSS can fail when opened as a raw file. Both are inlined in `index.html` for maximum compatibility with Live Server and direct browser opening.

---

## 🚀 Features

- ⚡ **Zero build tools** — no npm, no Webpack, no Vite needed
- 🎨 **Animated UI** — cursor glow, floating orbs, dot grid, staggered fade-ins
- ⌨️ **Typewriter effect** — cycling role titles in the hero section
- 📊 **SVG progress ring** — shows live project completion %
- 🫀 **Animated ECG line** — for the PRAGATHI 2K26 expo project card
- 📬 **Working contact form** — powered by EmailJS
- 📱 **Responsive** — mobile-friendly layout with breakpoint handling
- 🌙 **Dark theme** — deep space aesthetic with `#00FFB2` accent

---

## 🛠️ Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| UI Library | React 18 (via CDN)                      |
| JSX        | Babel Standalone 7 (in-browser transpile)|
| Styling    | Vanilla CSS with CSS Variables          |
| Email      | EmailJS                                 |
| Fonts      | Syne + DM Sans (Google Fonts)           |
| Icons      | Inline SVG                              |

---

## 📦 Sections

| Section   | Description                                          |
|-----------|------------------------------------------------------|
| Hero      | Name, typewriter roles, CTA buttons, social links    |
| About     | Bio, stats grid, availability badge                  |
| Skills    | 5 category cards — Languages, Frameworks, DB, Tools, Concepts |
| Projects  | Featured card, Expo card, 7 project cards            |
| Contact   | EmailJS form + direct contact links                  |

---

## 🔧 How to Edit

**To change styles:**
1. Edit `style.css`
2. Copy all contents
3. Paste inside the `<style>` block in `index.html`

**To change content/logic:**
1. Edit `app.js`
2. Copy all contents
3. Paste inside the `<script type="text/babel">` block in `index.html`

---

## 📬 EmailJS Setup

The contact form uses [EmailJS](https://www.emailjs.com/). The credentials are already configured:

- **Public Key:** `68nufDGiEdRdyUImQ`
- **Service ID:** `service_oymg5ou`
- **Template ID:** `template_j9tfnvn`

To use your own account, replace these values in `app.js` (and in `index.html`).

---

## 🚀 Deploying to GitHub Pages

```bash
# Make sure you're on the master branch
git add .
git commit -m "Update portfolio"
git push origin master
```

Then go to:
**GitHub Repo → Settings → Pages → Branch: master → Save**

Your site will be live at:
```
https://rimjhim-27.github.io/personal-portfolio-web/
```

---

## 📌 Projects Featured

| Project | Tech | Status |
|---|---|---|
| Daily Wage Worker Hiring System | React JS, Node.js, MySQL | 🔨 In Progress (60%) |
| Real-Time ECG Monitor | React Native, Flask, ThingSpeak | ✅ Presented at PRAGATHI 2K26 |
| Pathology Project | React JS, Python, SQL | ✅ Done |
| Patna Diagnostic Backend | Flask, MySQL | ✅ Done |
| Handwritten Notes Knowledge Graph | Python, NLP, React JS | ✅ Done |
| AI ChatBot | React JS, AI API | ✅ Done |
| SchemeSense | React JS, Python, SQL | ✅ Done |
| Frontend Battle | HTML, CSS, JS | ✅ Done |

---

## 👩‍💻 Author

**Rimjhim Rani**
B.Tech CSE · SR University, Warangal

- 🐙 GitHub: [@rimjhim-27](https://github.com/rimjhim-27)
- 💼 LinkedIn: [rimjhim-rani-9225bb315](https://www.linkedin.com/in/rimjhim-rani-9225bb315)
- 📧 Email: rimjhim58096@gmail.com

---

## 📄 License

This project is open source and available for personal use and inspiration.

---

*Designed & built by Rimjhim · 2026* ✨
