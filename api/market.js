import { handleMarketRequest } from "../server/marketProxy.mjs";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const host = req.headers.host || "localhost";
    const url = new URL(req.url || "/", `https://${host}`);
    const result = await handleMarketRequest(url.searchParams);
    res.status(result.status).json(result.body);
  } catch (error) {
    res.status(502).json({ error: "Market data unavailable" });
  }
}
