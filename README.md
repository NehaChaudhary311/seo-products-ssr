# seo-products-ssr

Server-side data fetching + React SSR so the page arrives with content already in the HTML (SEO-friendly), then hydrates on the client without re-fetching.

## What we built

- **Server fetch (before render)**: `server.js` fetches 10 items from JSONPlaceholder (`/posts?_limit=10`) and maps them into a simple `products` array.
- **SSR HTML (SEO / first paint)**: the server renders React to a string (`appString`) and returns it inside `<div id="root">...</div>`.
- **Data injection**: the server embeds the same `products` into the HTML as `window.__INITIAL_DATA__`.
- **Client hydration (interactivity)**: `client.js` reads `window.__INITIAL_DATA__` and calls `hydrateRoot(...)` so React attaches event handlers and the page becomes interactive **without fetching again**.

## Key idea (why both HTML + JSON)

- **`appString` (HTML)**: for humans + crawlers on first load.
- **`__INITIAL_DATA__` (JSON)**: for React on the client to rebuild the same component tree during hydration.

## Project structure

- **`server.js`**: Express server + server-side fetch + SSR + HTML response
- **`App.js`**: React UI that renders from `initialData`
- **`client.js`**: client entry that hydrates using `window.__INITIAL_DATA__`
- **`webpack.config.js`**: bundles `client.js` to `public/bundle.js`

## Run locally

> Notes:
> - This uses `fetch` on the server, so use **Node 18+**.
> - The server runs JSX via `@babel/register` (see `server.js` → `server.jsx`) and `.babelrc`.

```bash
npm install
npm run build:dev
npm start
```

Then open `http://localhost:3000`.

## Output

![SSR products output](output.png)

