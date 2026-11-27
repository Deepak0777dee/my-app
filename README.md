# Afterhours – Music Playlist Manager

A premium-looking music playlist manager built with **React**, **Tailwind CSS**, and **TypeScript**. Browse your song library, create playlists, reorder tracks, and enjoy a polished "Now Playing" bar — in a dark, photo-led workspace.

---

## ✨ Features

| Feature | Details |
| --- | --- |
| **Song Library** | Lists 12 songs with title, artist, genre, and `mm:ss` duration. Search by title/artist and filter by genre. |
| **Playlists** | Create, rename, and delete playlists (with confirmation dialog). Playlist names must be non-empty and unique. |
| **Add / Remove Songs** | Add a song to a playlist from the library view — duplicates are blocked. Remove songs from inside a playlist. |
| **Reorder Songs** | Move tracks up / down with arrow buttons inside a playlist. |
| **Playlist Details** | Hero card shows song count and total duration, e.g. *"3 songs · 11 min"*. |
| **Now Playing Bar** | Fixed bottom bar with simulated Play/Pause, Next, Previous, and timeline seeking. |
| **Responsive** | Fully tested at **375 px** (mobile), **768 px** (tablet), and **1440 px** (desktop) with no horizontal scroll. |
| **Search and Explore** | Search by title or artist, browse by genre, and open a dedicated Liked Songs view. |
| **UI States** | Loading skeleton, empty playlist, and "no results" states are all handled. |

---

## 🏗️ Tech Stack

- **React 19** (Vite + TypeScript)
- **Tailwind CSS 4** for layout, styling, and responsive behavior. Components use Tailwind utility classes directly. The stylesheet only imports Tailwind.
- **Axios** — fetches songs from `public/songs.json`
- **localStorage** — playlists persist across browser refreshes
- **Lucide React** — consistent icon set

---

## 🚀 How to Run

```bash
# 1. Clone
git clone <repo-url>
cd my-app

# 2. Install
npm ci

# 3. Dev server
npm run dev
# Open the local URL printed by Vite

# 4. Production build
npm run build
npm run preview
```

---

## 📁 Project Structure

```
my-app/
├── public/
│   └── songs.json              # Mock song data (12 tracks)
├── src/
│   ├── app/App.tsx             # Root component
│   ├── pages/HomePage.tsx      # Main page — library, playlists, dialogs
│   ├── layouts/MainLayout.tsx  # 3-column shell (sidebar / main / right)
│   ├── components/
│   │   ├── common/EmptyState.tsx
│   │   └── ui/
│   │       ├── Button/Button.tsx   # Reusable button
│   │       ├── Input/Input.tsx     # Reusable input
│   │       ├── Modal/Modal.tsx     # Dialog overlay
│   │       └── Skeleton/Skeleton.tsx
│   ├── features/
│   │   ├── library/
│   │   │   ├── SongRow.tsx         # Reusable track row
│   │   │   └── useLibrary.ts       # Axios fetch + status
│   │   ├── player/
│   │   │   ├── PlayerBar.tsx       # Now Playing bar
│   │   │   └── usePlayer.ts        # Playback state
│   │   ├── playlist/
│   │   │   ├── PlaylistCard.tsx    # Sidebar playlist item
│   │   │   └── usePlaylists.ts     # CRUD + localStorage
│   │   ├── discover/
│   │   │   ├── FeaturedCards.tsx   # Hero featured banners
│   │   │   └── ExploreGenres.tsx       # Genre browse cards
│   │   └── sidebar/
│   │       └── RightSidebar.tsx    # Now playing and actual listening history
│   ├── hooks/useLocalStorage.ts    # Generic localStorage hook
│   ├── services/api/axiosInstance.ts
│   ├── styles/globals.css         # Tailwind import
│   ├── types/api.types.ts
│   └── utils/formatDuration.ts
└── package.json
```

---

## 🧩 Reusable Components

| Component | Purpose |
| --- | --- |
| `Button` | Polymorphic button with `primary`, `secondary`, `danger`, `icon-button` variants |
| `Input` | Styled input field with focus ring |
| `Modal` | Accessible dialog (native `<dialog>`) with backdrop blur |
| `SongRow` | Track row with play trigger, art, like, reorder arrows, remove — used in both library and playlist views |
| `PlaylistCard` | Sidebar playlist item with art and count |
| `PlayerBar` | Fixed bottom player with controls and a simulated timeline |
| `Skeleton` | Shimmer loading placeholder |
| `EmptyState` | Centered message with icon and optional action |
| `FeaturedCards` | Hero banner cards for the home view |
| `ExploreGenres` | Genre cards that filter the catalog |

---

## Design and assumptions

- The desktop workspace uses a portrait-led home view, a playlist rail, and a now-playing panel. Smaller screens keep navigation, playlists, and playback controls accessible in fewer columns.
- The catalog is a mock dataset loaded via Axios. Playback is silent and simulated with a timer that uses each track’s catalog duration.
- Playlists and liked tracks persist in localStorage for the current browser and origin. Listening history is session-only and records tracks selected for playback.
- The artwork is generated and bundled locally. Track share links open the selected track on Home.

## What I would improve

- Add URL-based navigation and keyboard and integration tests.
- Expand the catalog with licensed full tracks, unique covers, and metadata.
- Add drag-and-drop reordering and playlist import/export.

---

## GitHub Pages deployment

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Pushing to `main` runs the Pages workflow. You can also run it manually from **Actions → Deploy Afterhours to GitHub Pages**.

The workflow builds the app with the Pages URL's base path and publishes `dist/`. Open the deployment URL from the workflow summary. A shared track link keeps the site path and adds a query parameter such as `?track=6`.

## 📄 License

MIT
