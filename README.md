# Vardhan Portfolio

Personal portfolio built as a responsive, single-page React site.

## Requirements

- Node.js and npm

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and add your Formspree form endpoint to `VITE_FORMSPREE_ENDPOINT` to enable contact form delivery. Restart the dev server after changing `.env`.

`VITE_` values are bundled into client-side code and visible in the browser. The Formspree endpoint is public; do not place API secrets or private keys in a `VITE_` variable.

Start the development server:

```bash
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Lighthouse audit

Build and serve the production site in one terminal:

```bash
npm run build
npm run preview -- --host 127.0.0.1
```

In a second terminal, run Lighthouse against the preview. Lighthouse requires Chrome or Chromium and reports Performance, Accessibility, Best Practices, and SEO scores:

```bash
npx lighthouse http://127.0.0.1:4173 --view --output html --output-path=./lighthouse-report.html
```

The report is saved as `lighthouse-report.html` in the project root. Lighthouse uses mobile emulation by default; choose Desktop in the Lighthouse options if you also want a desktop report.

## Stack

- React and Vite (JavaScript)
- Tailwind CSS
- Framer Motion
- react-icons
- Formspree for contact form delivery

## Screenshots

<!-- Screenshot placeholder: add portfolio screenshots here when available. -->
