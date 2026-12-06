# Shared portfolio counters

The portfolio shows a per-browser count by default. To enable a shared total, deploy this Worker from this directory while signed in to your Cloudflare account.

```sh
npx wrangler deploy
```

- For the click total, set `data-endpoint` on the `click-me` button in `index.html` to the deployed Worker URL plus `/clicks`.
- For the page-view total, set `pageViewsEndpoint` in `portfolio.js` to the deployed Worker URL plus `/views`. This enables shared views on every page that loads the script.

Publish the updated pages through GitHub Pages. Set `PORTFOLIO_ORIGIN` in `wrangler.toml` if the site moves to another origin.

The Worker stores separate totals in the same Durable Object and preserves any existing shared click total. Both routes return a decimal string as `{ "total": "…" }`. A GET reads the total, and a POST adds one and returns the result. The footer submits a view on page load, so reloads and visits to other counted pages also add views. The totals count requests, including repeat visits.
