# Marlboro League Stat Tracker

## Features
- Season locked to 2026.
- Dedicated league registry page:
  - Team management with add/edit/delete
  - Player management (first + last name) with add/edit/delete
- Full-game box score input with Team A and Team B lineups side-by-side.
- Team selections are dropdowns from the league team list.
- Player rows use dropdowns sourced from the league player list.
- League-wide leaderboard with clickable player names.
- Individual player profile view with game log.
- Filters across all views:
  - Season vs All Time
  - Regular vs Playoff vs All Games

## Run locally
```bash
cd "/Users/vincecaputo/Documents/Playground/League Wide"
npm start
```

Open `http://localhost:3001`.

## Data persistence
- Browser local fallback: `localStorage`
- Server file persistence: `data.json` via `/api/data` (`games` + `players` + `teams`)
