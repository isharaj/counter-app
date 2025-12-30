# Copilot instructions for counter-app

This file provides concise, actionable guidance for AI coding agents working on this small Create React App repository.

1. Project overview
- This is a single-page React app bootstrapped with Create React App. Key files: `package.json`, `public/index.html`, `src/index.js`, `src/App.js`.
- No backend or external APIs are present — changes are limited to frontend code and static assets.

2. Where to start (big picture)
- `src/App.js` holds the main application state (a simple counter using `useState`). Changes to app UI or behavior should usually start here.
- `src/Button.js` is a small presentational component but is not currently used by `App.js` — prefer reusing it for new button variants.
- `src/index.js` bootstraps the app and calls `reportWebVitals()`; keep this unchanged unless adding global instrumentation.

3. Common workflows & commands
- Start development server: `npm start` (runs `react-scripts start`, opens at http://localhost:3000).
- Build for production: `npm run build`.
- Run tests (interactive): `npm test`. For CI/non-interactive runs: `CI=true npm test -- --watchAll=false`.

4. Project-specific patterns and gotchas
- Tests: `src/App.test.js` currently searches for the text _"learn react"_, but `src/App.js` has been modified to show a counter. Update tests to match current UI or restore the expected text. Example fix: assert the counter numeric display instead of the old string.
- Component placement: simple components live in `src/` (no `components/` folder yet). When adding related components, keep them in `src/` and update imports in `src/App.js`.
- Styling: CSS files are colocated (`src/App.css`, `src/index.css`). Apply small, incremental style changes rather than introducing global frameworks.

5. Integration and dependencies
- Core deps are React 19 and `react-scripts` (Create React App). Avoid changing build tools unless necessary.
- There are no external runtime integrations — network calls should be mocked in tests.

6. Editing rules for AI agents (do these first)
- Run `npm test` locally before changing tests; if failing, inspect `src/App.test.js` and `src/App.js` for mismatched text.
- Prefer small, focused commits: change one component or test per commit.
- When introducing a new component, export default from the file and update the importer in `src/App.js`.

7. Examples (concrete edits)
- To use `Button` in `App.js`: `import Button from './Button';` and replace `<button>` elements with `<Button onClick={...}>...</Button>`.
- To make tests pass non-interactively in CI: add a script or run `CI=true npm test -- --watchAll=false`.

8. Agent boundaries
- Do not eject the CRA configuration (`npm run eject`) — this is irreversible and outside normal contributor scope.
- Avoid changing `react-scripts` version without explicit human approval.

9. Useful files to inspect
- `package.json` — scripts & dependencies
- `src/App.js` — main UI and state
- `src/Button.js` — small reusable button component
- `src/App.test.js` — current tests (may be stale)
- `src/.claude/settings.local.json` — local agent permissions for Claude-style tools

If anything here is unclear or you want the instructions adjusted (more examples, stricter rules, or CI guidance), tell me which sections to expand.
