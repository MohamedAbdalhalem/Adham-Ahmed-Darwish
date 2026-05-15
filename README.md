# Adham Ahmed Darwish — Portfolio

Personal portfolio site for **Adham Ahmed Darwish**, an agriculture student focused on quality control, food safety, and related fields. Built with React, TypeScript, and Vite.

## Live sections

| Section | Description |
|--------|-------------|
| **Hero** | Introduction, focus areas, and calls to action |
| **About** | Background and professional interests |
| **Education** | Academic history and qualifications |
| **Training** | Courses, workshops, and certifications |
| **Skills** | Technical and professional competencies |
| **Work experience** | Roles, responsibilities, and highlights |
| **Languages** | Language proficiency |
| **Contact** | Ways to get in touch |
| **Footer** | Copyright and site links |

The layout includes a sticky header with smooth in-page navigation, light/dark theme (persisted in `localStorage`), a responsive mobile menu, and scroll-triggered reveal animations.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- npm (included with Node.js)

## Getting started

```bash
# Clone the repository
git clone <repository-url>
cd Adham_Ahmed_Portofolio

# Install dependencies
npm install

# Start the dev server (default: http://localhost:5173)
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with hot reload |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint on the project |

## Project structure

```
src/
├── components/     # Page sections (Header, Hero, About, etc.)
├── assets/         # Images and static media
├── App.tsx         # Root layout and scroll animations
├── index.css       # Global styles and theme variables
└── main.tsx        # React entry point
public/             # Favicons and public assets
```

## Tech stack

- **React 18** — UI
- **TypeScript** — Type-safe components
- **Vite 6** — Dev server and production bundling
- **Font Awesome** — Icons (`@fortawesome/fontawesome-free`)
- **ESLint** — Linting (TypeScript ESLint + React hooks)

## Build & deploy

Production output is static HTML/CSS/JS in `dist/`. After `npm run build`, deploy the `dist` folder to any static host (e.g. GitHub Pages, Netlify, Vercel).

## License

Private project — all rights reserved © Adham Ahmed Darwish.
