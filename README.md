# GameHarbor

A responsive fictional gaming and e-commerce storefront built with React, TypeScript, Vite, and React Router.

## Project structure

- `src/app` — application routes and page composition
- `src/context` — cart and wishlist state
- `src/data` — editable games, products, news, and worlds
- `src/styles` — global design system and responsive styles
- `public` — static assets

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

Import the repository into Vercel. Vercel will detect Vite automatically.

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Live link
https://gameharbor-react.vercel.app/

The included `vercel.json` sends direct visits to React Router routes back to `index.html`.

All commerce, account, subscription, and checkout features are local demonstrations. No real payment or personal information is transmitted.
