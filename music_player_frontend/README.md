# Harmony Music Player (Frontend)

Retro-themed Next.js (App Router) UI for browsing tracks, playlists, and controlling playback.

## Configure backend API

This app calls the backend using:

- `NEXT_PUBLIC_API_BASE_URL` (required for real API calls)

Create a `.env.local` (or configure your environment) based on `.env.example`.

## Run

```bash
npm run dev
```

Open http://localhost:3000

## Notes

The current backend OpenAPI spec only exposes `/` (health check). The frontend UI is fully implemented and uses best-effort endpoint discovery (common `/tracks`, `/playlists` routes) with demo fallbacks, so you can navigate and test the UX immediately.
