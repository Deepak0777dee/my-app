# Repository Guidelines

## Project Structure and Module Organization

This is a React and TypeScript frontend built with Vite. The root `index.html` loads `src/main.tsx`, which mounts `App` from `src/app/App.tsx`. Keep feature logic in `src/features/`, shared controls in `src/components/`, and Tailwind and custom styles in `src/styles/globals.css`. The Axios mock catalog and favicon live in `public/`. Vite and TypeScript configuration live at the repository root.

## Build, Test, and Development Commands

Run these commands from the repository root.

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts Vite with hot reloading. Open the local URL printed in the terminal.
- `npm run lint` runs Oxlint using `.oxlintrc.json`.
- `npm run build` checks TypeScript with `tsc -b` and writes the production bundle to `dist/`.
- `npm run preview` serves the production bundle locally after a successful build.

If PowerShell blocks `npm.ps1`, use `npm.cmd` with the same arguments.

## Coding Style and Naming Conventions

Match the existing TypeScript style with two-space indentation, single quotes in imports and strings, and no trailing semicolons. Use `.tsx` for files that contain JSX, PascalCase for React components, camelCase for variables and functions, and kebab-case for CSS classes. Follow React's rules of hooks, which Oxlint enforces.

## Testing Guidelines

The project has no automated test runner, test naming convention, or coverage threshold. Run lint and build before submitting a change. For UI changes, open the app in a browser, exercise the affected interactions, and check the browser console for errors.

## Commit and Pull Request Guidelines

Use short, imperative commit subjects such as “Update the app layout.” In pull requests, describe the behavior change, list the checks you ran, link any related issue, and include screenshots for visible UI changes.
