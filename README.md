# 🎮 Game Hub

Discover, search and save video games. Game data comes from the [RAWG Video Games Database](https://rawg.io/apidocs).

**Live site:** https://shiva-game-hub.vercel.app

![Game Hub screenshot](docs/screenshot.png)

## Features

- **Browse games:** a grid of game cards with cover art, platforms and Metacritic score
- **Search** games by name
- **Filter** by genre (side list on large screens) and by platform
- **Sort** by relevance, date added, name, release date, popularity or average rating
- **Load more:** fetches the next 20 games at a time
- **Game page:** big banner, description, release date, genres, developers, publishers, official website, screenshots and trailer (when RAWG has one)
- **My Games ❤️:** heart any game to save it; favorites are stored in your browser (no account needed)
- **Dark / light mode**

## Built with

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [Chakra UI](https://chakra-ui.com) for the components and theme
- [React Router](https://reactrouter.com) for the pages
- [Axios](https://axios-http.com) for API calls
- [React Icons](https://react-icons.github.io/react-icons/)

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/ShivaAlz/game-hub.git
cd game-hub
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

Other commands:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the app locally and reloads on changes |
| `npm run build`   | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally       |

## RAWG API key

The app talks to the RAWG API with a key set in `src/services/api-client.ts`. To use your own, get a free key at [rawg.io/apidocs](https://rawg.io/apidocs) and replace the `key` value in that file.

## Project structure

```
src/
  components/   UI pieces: navbar, game cards, selectors, heart button…
  hooks/        data loading (games, genres, platforms) and favorites
  pages/        HomePage, GameDetailPage, FavoritesPage
  services/     API client and image URL helper
  theme.ts      colors, fonts and dark mode
```

## Deployment

The site is hosted on [Vercel](https://vercel.com). Every push to `main` is deployed automatically; other branches get their own preview link. `vercel.json` sends every page address to `index.html`, so links like `/games/portal-2` work when opened directly.
