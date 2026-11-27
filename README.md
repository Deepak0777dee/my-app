# Afterhours

Afterhours is a responsive music playlist manager built with React, TypeScript, Vite, Tailwind CSS, and Axios.

## Run locally

Use a Node.js version supported by the Vite version in `package.json`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` and `npm run build` before submitting changes. To inspect the production build, run `npm run preview` after building. On Windows PowerShell, use `npm.cmd` if script execution blocks `npm.ps1`.

## Code map

- `src/app/` and `src/pages/` wire up the single workspace.
- `src/features/` contains library fetching and rows, playlist CRUD and ordering, and simulated playback.
- `src/components/` and `src/layouts/` provide reusable controls, dialogs, states, and the shell.
- `src/services/api/` configures Axios, and `public/songs.json` contains the fictional catalog.
- `src/hooks/useLocalStorage.ts` persists playlist names and ordered song IDs.

## Assumptions

The first visit includes two sample playlists. Playlist names are trimmed and compared without regard to case. Data belongs to the current browser and origin. Playback uses a snapshot of the current list and wraps at either end. Playback and filters reset on refresh. Playback is simulated, with no audio or timeline. The app uses one workspace, so it has no login, router, or global state dependency.

## Manual checks

Search for a title or artist, combine search with a genre, and clear the filters. Create and rename a playlist, try a duplicate name, add a track twice, reorder, remove, then refresh to verify persistence. Cancel and confirm deletion. Play a track and verify pause, previous, and next. Check the workspace at widths of 375, 768, and 1440 pixels.

## Improvements

Add automated coverage for playlist operations and keyboard navigation. Add playlist import and export and an optional live queue that responds to playlist edits.

## Deployment

On Vercel or Netlify, select Vite, use `npm run build`, and publish `dist/`. The catalog is served from the same origin, so no environment variables are required.
