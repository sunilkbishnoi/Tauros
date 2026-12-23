const INDIAN_STOCKS = [
  { id: "reliance", symbol: "RELIANCE", yahoo: "RELIANCE.NS", name: "Reliance Industries" },
  { id: "tcs", symbol: "TCS", yahoo: "TCS.NS", name: "Tata Consultancy Services" },
  { id: "hdfcbank", symbol: "HDFCBANK", yahoo: "HDFCBANK.NS", name: "HDFC Bank" },
  { id: "infy", symbol: "INFY", yahoo: "INFY.NS", name: "Infosys" },
  { id: "hindunilvr", symbol: "HINDUNILVR", yahoo: "HINDUNILVR.NS", name: "Hindustan Unilever" },
  { id: "icicibank", symbol: "ICICIBANK", yahoo: "ICICIBANK.NS", name: "ICICI Bank" },
  { id: "sbin", symbol: "SBIN", yahoo: "SBIN.NS", name: "State Bank of India" },
  { id: "bhartiartl", symbol: "BHARTIARTL", yahoo: "BHARTIARTL.NS", name: "Bharti Airtel" },
  { id: "itc", symbol: "ITC", yahoo: "ITC.NS", name: "ITC" },
  { id: "kotakbank", symbol: "KOTAKBANK", yahoo: "KOTAKBANK.NS", name: "Kotak Mahindra Bank" },
];

const NEWS_FEED = "https://www.coindesk.com/arc/outboundfeeds/rss/";

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "TaurosMarketProxy/1.0", Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Upstream request failed with status ${response.status}`);
  }
  return response.json();
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "TaurosMarketProxy/1.0", Accept: "application/rss+xml, application/xml, text/xml" },
  });
  if (!response.ok) {
    throw new Error(`Upstream request failed with status ${response.status}`);
  }
  return response.text();
}

function yahooQuote(stock, payload) {
  const result = payload?.chart?.result?.[0];
  const meta = result?.meta;
  const closes = result?.indicators?.quote?.[0]?.close?.filter((value) => Number.isFinite(value)) ?? [];
  const price = Number(meta?.regularMarketPrice);
  if (!Number.isFinite(price)) {
    throw new Error(`No quote for ${stock.yahoo}`);
  }
  const previous = Number(meta?.chartPreviousClose ?? closes[0] ?? price);
  const change = previous ? ((price - previous) / previous) * 100 : 0;
  return {
    id: stock.id,
    symbol: stock.symbol,
    name: stock.name,
    current_price: price,
    price_change_percentage_24h: Number.isFinite(change) ? change : 0,
    market_cap: Number(meta?.marketCap) || 0,
    total_volume: Number(meta?.regularMarketVolume) || 0,
    currency: meta?.currency || "INR",
    yahoo_symbol: stock.yahoo,
  };
}

export async function loadStockQuotes() {
  const quotes = await Promise.all(
    INDIAN_STOCKS.map(async (stock) => {
      const payload = await fetchJson(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(stock.yahoo)}?interval=1d&range=5d`
      );
      return yahooQuote(stock, payload);
    })
  );
  return quotes;
}

export async function loadStockDetail(symbol, timeframeDays = 7) {
  const stock =
    INDIAN_STOCKS.find((item) => item.id === symbol.toLowerCase() || item.symbol === symbol.toUpperCase() || item.yahoo === symbol.toUpperCase()) ??
    null;
  const yahoo = stock?.yahoo ?? `${symbol.toUpperCase()}.NS`;
  const range = timeframeDays <= 1 ? "1d" : timeframeDays <= 7 ? "5d" : "1mo";
  const payload = await fetchJson(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahoo)}?interval=1d&range=${range}`
  );
  const result = payload?.chart?.result?.[0];
  const meta = result?.meta;
  const quote = result?.indicators?.quote?.[0];
  const closes = quote?.close ?? [];
  const highs = quote?.high ?? [];
  const lows = quote?.low ?? [];
  const volumes = quote?.volume ?? [];
  const finiteCloses = closes.filter((value) => Number.isFinite(value));
  if (!finiteCloses.length || !Number.isFinite(Number(meta?.regularMarketPrice))) {
    throw new Error("Stock quote unavailable");
  }
  const currentPrice = Number(meta.regularMarketPrice);
  const oldPrice = finiteCloses[0];
  const priceChange = currentPrice - oldPrice;
  const percentageChange = oldPrice ? (priceChange / oldPrice) * 100 : 0;
  const finiteLows = lows.filter((value) => Number.isFinite(value));
  const finiteHighs = highs.filter((value) => Number.isFinite(value));
  return {
    currentPrice,
    priceChange,
    percentageChange,
    lowPrice: finiteLows.length ? Math.min(...finiteLows) : currentPrice,
    highPrice: finiteHighs.length ? Math.max(...finiteHighs) : currentPrice,
    volume: Number(meta.regularMarketVolume ?? volumes.filter((value) => Number.isFinite(value)).at(-1) ?? 0),
    marketCap: Number(meta.marketCap) || 0,
    peRatio: null,
    currency: meta.currency || "INR",
    symbol: stock?.symbol ?? symbol.toUpperCase(),
    name: stock?.name ?? symbol.toUpperCase(),
  };
}

function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function firstTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

export async function loadNews() {
  const xml = await fetchText(NEWS_FEED);
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 12);
  return items.map((match, index) => {
    const block = match[1];
    const url = firstTag(block, "link");
    const title = firstTag(block, "title") || "Untitled";
    const description = firstTag(block, "description").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const published = firstTag(block, "pubDate");
    return {
      id: `news-${index}-${url || title}`,
      title,
      description: description || title,
      url,
      source: "CoinDesk",
      published_at: published ? new Date(published).toISOString() : new Date().toISOString(),
      categories: ["Cryptocurrency", "News"],
    };
  }).filter((item) => item.url);
}

export async function loadUsdInrRate() {
  const payload = await fetchJson(
    "https://query1.finance.yahoo.com/v8/finance/chart/INR%3DX?interval=1d&range=1d"
  );
  const rate = Number(payload?.chart?.result?.[0]?.meta?.regularMarketPrice);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error("FX rate unavailable");
  }
  return { usdInr: rate };
}

export async function handleMarketRequest(searchParams) {
  const kind = searchParams.get("kind");
  if (kind === "stocks") {
    return { status: 200, body: await loadStockQuotes() };
  }
  if (kind === "fx") {
    return { status: 200, body: await loadUsdInrRate() };
  }
  if (kind === "stock") {
    const symbol = searchParams.get("symbol");
    if (!symbol) {
      return { status: 400, body: { error: "symbol is required" } };
    }
    const days = Number(searchParams.get("days") || "7");
    return { status: 200, body: await loadStockDetail(symbol, Number.isFinite(days) ? days : 7) };
  }
  if (kind === "news") {
    return { status: 200, body: await loadNews() };
  }
  return { status: 400, body: { error: "Unknown market request" } };
}
