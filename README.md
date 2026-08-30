# Justin Aravinth Kumar M — Portfolio

A React + Vite portfolio site, styled around a database-schema / vitals-monitor
theme (fits a NestJS/PostgreSQL backend developer).

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/` — deploy that folder to Vercel, Netlify,
GitHub Pages, or any static host.

## Project structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # composes all sections
    ├── data.js           # ← ALL editable content lives here
    ├── hooks.js           # useInView / useScrollProgress
    ├── index.css          # design system + all styles
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Experience.jsx
        ├── Stack.jsx
        ├── SkillBar.jsx
        ├── Projects.jsx
        ├── StatusDot.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── ScrollProgress.jsx
        └── SchemaHeader.jsx
```

## What to edit

Everything content-related — name, contact info, experience, stack, and
projects — lives in `src/data.js`. Two fields still need your real values:

- `github` — your actual GitHub profile URL
- `resumeUrl` — a link to a hosted copy of your résumé PDF

No other file needs to change unless you want to adjust layout or add a new
section.
