# Math Speed Trainer

A **mobile-first Progressive Web App** that helps you improve mental arithmetic speed and accuracy for competitive exams — SBI Clerk, IBPS, RRB, SSC, and other aptitude tests.

Built with **React**, **TypeScript**, and **Tailwind CSS**. All progress is stored in **browser Local Storage** — no database or backend required.

![Math Speed Trainer](public/favicon.svg)

## Features

| Feature | Description |
| -------- | ------------- |
| **Arithmetic practice** | Addition, subtraction, multiplication, division |
| **Difficulty levels** | Beginner, intermediate, advanced per operation |
| **Random questions** | Non-repeating generator with instant next question |
| **Session timer** | Per-question time, avg/fastest/slowest, total duration |
| **Performance tracking** | Attempted, correct, incorrect, accuracy % |
| **Session summary** | Full stats + improvement analysis vs last session |
| **Dashboard** | Daily/weekly stats, streaks, trends |
| **Charts** | Accuracy, response time, questions over time |
| **Achievements** | First session, 100 questions, 90% accuracy, 7-day streak, speed master |
| **Dark / light mode** | System-aware theme toggle |
| **PWA** | Installable, offline-capable, add to home screen |

## Pages

- **Home** — Quick stats and start practice CTA
- **Practice** — Live question flow with timer and score
- **Dashboard** — Analytics and charts
- **Session History** — Past practice sessions
- **Achievements** — Unlockable badges
- **Settings** — Theme, defaults, export/import, reset

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3
- React Router 6
- Recharts (analytics)
- vite-plugin-pwa (service worker + manifest)
- Local Storage for persistence

## Project Structure

```
math-speed-trainer/
├── public/
│   └── favicon.svg          # App icon
├── src/
│   ├── components/
│   │   ├── dashboard/       # Charts
│   │   ├── layout/          # Layout, bottom nav
│   │   ├── practice/        # Session summary modal
│   │   └── ui/              # StatCard, ProgressRing
│   ├── context/             # App data + theme providers
│   ├── hooks/               # Timer hooks
│   ├── lib/
│   │   ├── achievements.ts  # Badge unlock logic
│   │   ├── questions.ts     # Random question generator
│   │   ├── stats.ts         # Analytics helpers
│   │   └── storage.ts       # localStorage layer
│   ├── pages/               # Route pages
│   ├── types/               # TypeScript types
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)

### Setup

```bash
cd math-speed-trainer
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production build

```bash
npm run build
npm run preview
```

The `dist/` folder contains the static build ready to deploy to Netlify, Vercel, GitHub Pages, or any static host.

## Install as PWA

### Android (Chrome)

1. Open the app in Chrome
2. Tap the menu (⋮) → **Install app** or **Add to Home screen**

### iPhone (Safari)

1. Open the app in Safari
2. Tap **Share** → **Add to Home Screen**

The app works **offline** after the first visit thanks to the service worker.

## How practice works

1. Choose an **operation** and **difficulty**
2. Tap **Start Practice**
3. Enter answers and tap **Submit** (or press Enter)
4. A new question appears automatically
5. Tap **Stop Practice** to see your session summary
6. Compare speed and accuracy with your previous session

## Data storage

All data is stored under the key `math-speed-trainer-data` in Local Storage:

- Practice sessions and per-question results
- Aggregate statistics and daily buckets
- Achievements and settings

Use **Settings → Export backup** to save a JSON file, or **Reset all data** to start fresh.

## Difficulty ranges

| Operation | Beginner | Intermediate | Advanced |
| ----------- | -------- | -------------- | -------- |
| Addition | 1–20 | 10–99 | 100–999 |
| Subtraction | 5–30 | 50–200 | 500–999 |
| Multiplication | 2–12 | 5–25 | 12–99 |
| Division | 2–12 | 5–25 | 12–50 |

## Achievements

| Badge | Requirement |
| ------- | ------------- |
| First Session Completed | Finish 1 practice session |
| 100 Questions Solved | 100 total questions across sessions |
| 90% Accuracy Achieved | ≥90% accuracy in one session (5+ questions) |
| 7-Day Practice Streak | Practice 7 consecutive days |
| Speed Master | Avg &lt; 3s per question in a session (10+ questions) |

## License

MIT — use freely for learning and exam preparation.
