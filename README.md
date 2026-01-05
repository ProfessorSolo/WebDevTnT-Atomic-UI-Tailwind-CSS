# ⚡ WebDevTnT — Atomic UI · Tailwind + Vite

### _Composing Interfaces with Intent, Not Memorization_

This repository contains the official **WebDevTnT demo set** for **Atomic UI using Tailwind CSS**, built on **Vite (vanilla)**.

Tailwind is presented here **not as a bag of utilities**, but as a **system for reasoning about structure, spacing, hierarchy, state, and responsiveness** directly in markup.

These demos are designed for **experimentation**, not recall.  
Students are encouraged to read, tweak, and break the UI to understand _why_ it works.

Pure HTML, Tailwind CSS, and minimal JavaScript.  
No frameworks. No component libraries.

---

## 📁 Project Structure

WebDevTnT-atomic-ui-tailwind-vite/
│
├── chapters/
│ ├── 00-tailwind-intro/
│ │ └── tailwind-intro.html
│ ├── 01-tailwind-layout/
│ │ └── tailwind-layout.html
│ ├── 02-responsive-tailwind/
│ │ └── responsive-tailwind.html
│ └── 03-state-aware-tailwind/
│ └── state-aware-tailwind.html
│
├── src/
│ ├── main.js
│ └── tailwind.css
│
├── styles/
│ ├── brand.css
│ ├── layout.css
│ └── reset.css
│
├── scripts/
│ └── ui.js
│
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── package.json
├── .gitignore
└── LICENSE

Each chapter is a **standalone HTML lab**, while Tailwind, shared styles, and UI helpers live at the repo root for consistency.

---

## 🚀 Running the Demos

Install dependencies once:

    npm install

Start the dev server:

    npm run dev

Then open the chapter files via Vite’s local server.

No build steps to understand.  
No framework abstractions to decode.

---

## 🧠 What You’ll Learn

### 🔹 Atomic Composition (00)

- Reading intent directly from markup
- Reasoning about structure instead of memorizing utilities
- Composition over authored CSS

### 🔹 Layout & Hierarchy (01)

- Flex and grid as compositional tools
- Spacing as a first-class design decision
- Making hierarchy visible without extra wrappers

### 🔹 Responsive Rules (02)

- Breakpoints as **applied modifiers**
- Layout changes first, then spacing, then type
- Same HTML. Different presentation.

### 🔹 State Awareness (03)

- Hover, focus, active, disabled, and pressed as contracts
- group-_ and peer-_ for state propagation
- Accessibility-first focus styling
- State without JavaScript where possible

---

## 📦 Clone This Repo

    git clone https://github.com/ProfessorSolo/WebDevTnT-atomic-ui-tailwind-vite.git

---

## 🎓 Connected Learning Material

- **Atomic UI + Tailwind — Lesson Pages**  
  https://webdevtnt.professorsolo.com/

- **WebDevTnT — Build Tooling & Atomic UI Lessons**  
  Linked from course materials

- **Video Walkthroughs**  
  Paired videos produced alongside this demo set

---

## 📜 License

Distributed under the **WebDevTnT Learner License 1.0**.  
See the LICENSE file for full terms.

---

## 🙌 Credits

Built by **Professor Solo**  
with assistance from **TA Watts**,  
your energetic, slightly sassy atomic-UI wrangler.
