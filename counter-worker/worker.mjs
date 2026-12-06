export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (origin !== env.PORTFOLIO_ORIGIN) {
      return new Response("Origin not allowed", { status: 403 });
    }

    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Cache-Control": "no-store",
      "Vary": "Origin",
    };
    if (new URL(request.url).pathname !== "/clicks") {
      return new Response(null, { status: 404, headers });
    }
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "GET" && request.method !== "POST") {
      return new Response(null, { status: 405, headers });
    }

    const counter = env.CLICK_COUNTER.get(env.CLICK_COUNTER.idFromName("portfolio"));
    const response = await counter.fetch(request);
    headers["Content-Type"] = "application/json";
    return new Response(response.body, { status: response.status, headers });
  },
};

export class ClickCounter {
  constructor(state) {
    this.storage = state.storage;
  }

  async fetch(request) {
    if (request.method === "GET") {
      return Response.json({ total: (await this.storage.get("total")) ?? "0" });
    }

    const total = await this.storage.transaction(async transaction => {
      const previous = (await transaction.get("total")) ?? "0";
      const next = (BigInt(previous) + 1n).toString();
      await transaction.put("total", next);
      return next;
    });

    return Response.json({ total });
  }
}
