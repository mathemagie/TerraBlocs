# Repository Guidelines

## Project Structure & Module Organization

TerraBlocs is a French-language geography game built with plain HTML, CSS, and JavaScript. The project root contains:

- `index.html`: page structure and accessible controls.
- `style.css`: visual design, responsive layouts, and fullscreen styles.
- `app.js`: country data, game state, globe rendering, and interaction handlers.
- `world-data.js`: Natural Earth country geometry used to draw the globe.
- `skills/laws-of-simplicity/`: locally downloaded design guidance; it is separate from the game.

There is no build directory, package manager, or committed automated test suite.

## Build, Test, and Development Commands

- `open index.html`: open the game locally on macOS; no server or build is required.
- `python3 -m http.server 8000`: optionally serve the project at `http://localhost:8000/`.
- `node --check app.js`: check JavaScript syntax without running the game.

The published site is hosted with GitHub Pages from the repository's `main` branch and root directory.

## Coding Style & Naming Conventions

Match the existing plain JavaScript and CSS; avoid introducing a framework or build dependency for small changes. Use `const` and `let`, descriptive camelCase names for JavaScript, and lowercase, hyphenated CSS class names. Follow surrounding indentation, keep country names and child-facing copy in French, and keep instructions brief and readable for children.

When adding a country, match its `map` value to the corresponding Natural Earth `ADMIN` name in `world-data.js`, and provide its flag, coordinates, hint, and fact.

## Testing Guidelines

Run `node --check app.js` after JavaScript changes. In a browser, play through a full 15-country game and check correct and incorrect answers, hints, scoring, restart, globe dragging, zoom, recentering, and fullscreen where supported. Check both desktop and narrow-screen layouts for visual changes. If adding automated tests, describe how to run them and cover observable behavior.

## Commit & Pull Request Guidelines

Recent commits use short, imperative Conventional Commit prefixes, such as `feat: extend games to fifteen countries` and `refactor: simplify game text`. Keep commits focused. Pull requests should explain the change and verification performed, link relevant issues when available, and include screenshots for visible interface changes.
