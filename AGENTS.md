# Repository Guidelines

## Project Structure & Module Organization

This repository is a React and Vite portfolio. Application components and page composition live in `src/main.jsx`; global theme, layout, and responsive styles live in `src/styles.css`. Vite configuration is in `vite.config.js`, and the HTML entry point is `index.html`. Authoritative biography and project material is under `content/`, with case studies in `content/projects/`. Keep source assets there unless the app’s public asset paths require otherwise. GitHub Pages deployment is defined in `.github/workflows/deploy-pages.yml`.

## Build, Test, and Development Commands

- `npm install` installs dependencies; use `npm ci` for reproducible installs in CI.
- `npm run dev` starts the local Vite development server.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the built site locally for a production-style review.

There is currently no test or lint script configured. Do not claim tests passed unless a test suite has been added and run. The GitHub Actions workflow builds and deploys on pushes to `main`.

## Coding Style & Naming Conventions

Use the existing JavaScript/JSX style: two-space indentation, semicolons, single-quoted JavaScript strings, and double-quoted JSX attributes. Use PascalCase for React components (`ProjectCard`), camelCase for functions and variables, and kebab-case for CSS class names (`hero-visual`). Keep content claims grounded in the files under `content/`; avoid duplicating project facts when they can be loaded from their Markdown sources. No formatter or linter is currently configured.

## Testing Guidelines

No testing framework or coverage requirement is configured. For UI changes, run `npm run build` and manually review relevant desktop and mobile layouts, theme modes, keyboard access, and reduced-motion behavior. Add tests only alongside a selected framework and corresponding npm script.

## Git Workflow & Change Policies

- Start each task on a new branch created from an up-to-date local `main`. Use a descriptive branch name such as `feat/theme-switcher`, `fix/image-path`, or `docs/contributor-guide`.
- Do not stage or commit changes until the user explicitly asks. Leave work unstaged while implementing and report its branch and status when handing it back.
- After the user authorizes a commit, keep it focused and use a short imperative subject, such as `Add GitHub Pages deployment workflow`. Push the feature branch to `origin` after committing.
- After pushing, merge the feature branch into local `main`. Do not force-push or discard either branch's work.
- Pull requests should summarize user-visible changes, list validation performed, link related work when applicable, and include screenshots for visual changes. Keep deployment and asset-path changes coordinated with `vite.config.js` and the Pages workflow.

## Configuration & Deployment

The production site is hosted through GitHub Pages at the repository path. Preserve the `VITE_BASE_PATH` handling when adding asset URLs, and store secrets in GitHub Actions secrets rather than in committed files. Never commit `node_modules/`, `dist/`, or local environment files.
