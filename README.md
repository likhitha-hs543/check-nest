<div align="center">

# Check‑Nest

Galaxy‑themed, animated, and delightful todo app built with React, Vite, Tailwind CSS, and Framer Motion.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=222)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss&logoColor=fff)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-ff69b4?logo=framer&logoColor=fff)
![ESLint](https://img.shields.io/badge/ESLint-9-4b32c3?logo=eslint&logoColor=fff)

</div>

**Check‑Nest** turns your task list into a cosmic experience: a glass‑morphism panel floats over a dynamic galaxy with drifting orbs, twinkling stars, and shooting meteors. Add, complete, edit, and filter tasks with smooth animations and subtle sound feedback.



**Quick Links**
- Live Dev: run locally (see below)
- Entry Point: [src/App.jsx](src/App.jsx)
- Config: [vite.config.js](vite.config.js), [tailwind.config.js](tailwind.config.js), [postcss.config.js](postcss.config.js), [eslint.config.js](eslint.config.js)

---

**Features**
- **Animated galaxy UI:** Glowing orbs, starfield, and shooting stars via `framer-motion`.
- **Smooth interactions:** Add, complete, edit, and delete tasks with tasteful motion.
- **Task filters:** Toggle between all, active, and completed views.
- **Sound feedback:** Optional chime on completion (see assets note below).
- **Modern stack:** React 19 + Vite 6 + Tailwind CSS 3 for speed and DX.
- **Clean linting:** ESLint with React hooks and fast-refresh plugins.

---

**Tech Stack**
- **Framework:** React 19 with Vite 6
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Animation:** Framer Motion 12
- **Icons:** react-icons
- **Routing (available):** react-router-dom (not yet used in UI)
- **Tooling:** ESLint 9, @vitejs/plugin-react

---

**Requirements**
- **Node.js:** 18+ (recommended LTS)
- **Package manager:** npm 9+ (or pnpm/yarn if you prefer)

---

**Getting Started**

On Windows PowerShell or any shell:

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

---

**Scripts**
- `dev`: Start Vite dev server with HMR
- `build`: Production build to `dist/`
- `preview`: Preview the production build locally
- `lint`: Lint the codebase with ESLint

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

---

**Project Structure**

```
check-nest/
├─ public/
├─ src/
│  ├─ assets/                 # static assets (e.g., audio)
│  ├─ App.jsx                 # main UI (Check‑Nest)
│  ├─ main.jsx                # app bootstrap
│  ├─ index.css, App.css      # styles
│  └─ ...
├─ eslint.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
├─ package.json
└─ README.md
```

---

**Styling & Tailwind**
- Tailwind is configured in [tailwind.config.js](tailwind.config.js) with scan paths limited to `./src/**/*.{js,jsx,ts,tsx}`.
- PostCSS pipeline is defined in [postcss.config.js](postcss.config.js).
- Global styles live in [src/index.css](src/index.css) and component styles in [src/App.css](src/App.css).

---

**Assets & Sound**
- The completion sound is referenced in [src/App.jsx](src/App.jsx) as `src/assets/message-13716.mp3`.
- To customize or disable it:
	- Replace the file under [src/assets](src/assets) with your own MP3.
	- Or remove the `playCompleteSound()` call in [src/App.jsx](src/App.jsx) if you prefer silence.

---

**Building & Deployment**

Create a production build:

```bash
npm run build
```

This outputs to `dist/`. You can deploy that folder to any static host:
- **Vercel:** Import the repo; set build command to `npm run build`, output to `dist`.
- **Netlify:** Drag‑and‑drop `dist/` or use CI with the same build/output settings.
- **Static servers:** Serve `dist/` via Nginx/Apache or a simple Node static server.

Local production preview:

```bash
npm run preview
```

---

**Contributing**
- Run `npm run lint` before commits.
- Keep components small and animated transitions performant.
- If introducing routes, wire them with `react-router-dom` and code‑split where it helps.

---

**Notes**
- If you add new file types or paths, update the Tailwind `content` globs accordingly in [tailwind.config.js](tailwind.config.js).

Enjoy building in the stars ✨
