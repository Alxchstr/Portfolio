# Shared portfolio counters

The portfolio shows a per-browser count by default. To enable a shared total, deploy this Worker from this directory while signed in to your Cloudflare account.

```sh
npx wrangler deploy
```

Set `counterServiceUrl` in `portfolio.js` to the deployed Worker base URL, without `/clicks` or `/views`. Both counters use that single setting. Active pages refresh the shared totals every 15 seconds.

Publish the updated pages through GitHub Pages. Set `PORTFOLIO_ORIGIN` in `wrangler.toml` if the site moves to another origin.

The Worker stores separate totals in the same Durable Object and preserves any existing shared click total. Both routes return a decimal string as `{ "total": "…" }`. A GET reads the total, and a POST adds one and returns the result. The footer submits a view on page load, so reloads and visits to other counted pages also add views. The totals count requests, including repeat visits.
