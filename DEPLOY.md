# Deploying to Cloudflare Pages

Velvetique Beauty is a static React + Vite single-page app: cart, wishlist,
accounts, orders and legal records live in the browser's `localStorage`, so there
is no server, database or API to deploy. Any static host works; these are the
settings for Cloudflare Pages, whose Free plan allows commercial use with
unlimited bandwidth (cost: $0).

## One-time setup

1. Merge the app branch into `main`. The production branch on Cloudflare Pages
   builds from `main`, and `main` must contain the store code.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages →
   Connect to Git** and pick the `Bean-bag-sabalan-` repository.
3. Use these build settings:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | Vite |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Environment variable | `NODE_VERSION` = `22` |

4. **Save and Deploy.** The first build takes about a minute and produces a
   public address of the form `https://<project-name>.pages.dev`.

Every later push to `main` redeploys automatically; pull-request branches get
their own preview URLs.

## Why `public/_redirects` exists

Vite copies `public/` verbatim into `dist/`, so `public/_redirects` ships with
the build. Its single rule (`/*  /index.html  200`) makes Cloudflare serve
`index.html` for paths like `/product/serum` instead of a 404, which is what
React Router's client-side routing needs. Removing that file breaks every deep
link and every page refresh outside `/`.

## Custom domain (optional)

Pages → your project → **Custom domains**. A `*.pages.dev` address is free; a
custom domain costs only the registrar's yearly fee.
