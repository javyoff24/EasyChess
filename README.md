# Easychess

A clean, responsive chess web app built with **React, TypeScript, Tailwind CSS and Vite**. The interface is organized into separate pages and is designed to work well on desktop and mobile, including Telegram Mini Apps.

## Tech stack

- React 18
- TypeScript
- Tailwind CSS 4
- Vite
- React Router
- Lucide React
- chess.js for chess rules and local board state

## Features

- Home dashboard
- Game setup for **Vs Bot** and **Vs Player**
- Local chessboard preview
- Lessons, statistics and leaderboard pages
- Profile and appearance settings
- Responsive layout for mobile and desktop
- Telegram Mini App SDK initialization

> **Project status:** This repository currently contains the frontend foundation. Bot opponents, online matchmaking, accounts, saved games and live statistics are not connected yet. The backend will be added in a later phase.

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/javyoff24/EasyChess.git
cd EasyChess/web
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
cd web
npm install
npm run build
npm run preview
```

The production files are generated in `web/dist`.

## Project structure

```text
EasyChess/
├── .github/
│   └── workflows/
│       └── ci.yml
├── web/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   └── Layout.tsx
│       ├── pages/
│       │   ├── GamePage.tsx
│       │   ├── HomePage.tsx
│       │   ├── LeaderboardPage.tsx
│       │   ├── LessonsPage.tsx
│       │   ├── PlayPage.tsx
│       │   ├── ProfilePage.tsx
│       │   ├── SettingsPage.tsx
│       │   └── StatsPage.tsx
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
└── README.md
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |

## Roadmap

- Complete click-to-move chessboard and legal move feedback
- Integrate a chess engine for bot games
- Add real-time online games and matchmaking
- Add player accounts, game history and ratings
- Build interactive lessons and puzzles

## License

No license has been added yet. All rights are reserved unless a license is added to this repository.
