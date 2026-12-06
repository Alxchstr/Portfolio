# Shared click counter

The portfolio shows a per-browser count by default. To enable a shared total, deploy this Worker from this directory while signed in to your Cloudflare account.

```sh
npx wrangler deploy
```

In the portfolio's `index.html`, set `data-endpoint` on the `click-me` button to the deployed Worker URL plus `/clicks`. Publish the updated `index.html` through GitHub Pages. Set `PORTFOLIO_ORIGIN` in `wrangler.toml` if the site moves to another origin.

The Worker stores a shared total in its Durable Object. It starts at zero. Previous per-browser counts remain visible in those browsers. The page reads the total on load and refreshes it after each click. The endpoint is public, so the total is a count of requests, not a measure of unique visitors.
