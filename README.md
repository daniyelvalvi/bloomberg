# Bloomberg Terminal Web Replica

This project is an educational, browser-based replica inspired by the visual structure and workflows of the Bloomberg Terminal.

## Features

- Classic dark terminal layout with amber/cyan accent palette
- Launchpad sidebar with quick functions and watchlist
- Multi-screen workspace:
  - Global Market Monitor
  - Top News Feed
  - Chart board with mini sparklines
  - Economic Calendar
  - Portfolio snapshot cards
  - Instant message simulation
- Command line input supporting aliases like `N`, `WEI`, `ECST`, `PORT`, `MSG`, `HELP`
- Function-key-inspired keyboard strip and live digital clock

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Notes

- This is a UI simulation for mentoring/demo purposes and does **not** include Bloomberg proprietary data, systems, or integrations.
