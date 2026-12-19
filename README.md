# Portfolio Website - Gurpreet Singh

Personal engineering portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Overview

- **Projects:** Color-blocked project grid with custom SVG system schematics, award badges, expandable archive builds, and an accessible case-study modal with screenshot lightbox previews.
- **Experience & Skills:** Chronological experience ledger, certifications, and categorized technical stack.
- **Interactive Companion:** Context-aware chibi penguin (`MousePenguin`) that waddles across open paper space, tunnels through paper hole-punches, and peeks out from behind cards and interactive elements.
- **Data-Driven Content:** All portfolio entries, experience rows, skills, and project metadata are managed in `src/data/portfolioData.ts`.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Build Tool:** Vite 6

## Local Development

### Prerequisites

- Node.js 20+ and `npm`

### Setup & Run

```bash
git clone https://github.com/ScarletWagon/Portfolio-website.git
cd Portfolio-website
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── Gurpreet-Singh-Resume.pdf
│   ├── image.jpg
│   ├── sports-analytics-demo.html
│   └── content/images/
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── data/
    │   └── portfolioData.ts
    └── components/
        ├── AboutSection.tsx
        ├── ExperienceSection.tsx
        ├── Header.tsx
        ├── Hero.tsx
        ├── MousePenguin.tsx
        ├── ProjectModal.tsx
        ├── ProjectSchematic.tsx
        └── WorkSection.tsx
```
