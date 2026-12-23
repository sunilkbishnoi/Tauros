import { useQuery } from "@tanstack/react-query";
import { useMarketStore } from "@/stores/marketStore";

export interface StockStatsData {
  currentPrice: number;
  priceChange: number;
  percentageChange: number;
  lowPrice: number;
  highPrice: number;
  volume: number;
  marketCap: number;
  peRatio: number | null;
}

async function fetchStockStats(symbol: string, timeframe: number, currency: "INR" | "USD"): Promise<StockStatsData> {
  const response = await fetch(`/api/market?kind=stock&symbol=${encodeURIComponent(symbol)}&days=${timeframe}`);
  if (!response.ok) {
    throw new Error("Stock quote unavailable");
  }
  const stats = await response.json();
  if (currency === "INR") {
    return stats;
  }
  const fxResponse = await fetch("/api/market?kind=fx");
  if (!fxResponse.ok) {
    throw new Error("FX rate unavailable");
  }
  const fx = await fxResponse.json();
  const rate = Number(fx?.usdInr);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error("FX rate unavailable");
  }
  return {
    ...stats,
    currentPrice: stats.currentPrice / rate,
    priceChange: stats.priceChange / rate,
    lowPrice: stats.lowPrice / rate,
    highPrice: stats.highPrice / rate,
    marketCap: stats.marketCap / rate,
  };
}

export function useStockData(symbol: string, timeframe: number) {
  const { currency } = useMarketStore();
  const query = useQuery({
    queryKey: ["stockStats", symbol, timeframe, currency],
    queryFn: () => fetchStockStats(symbol, timeframe, currency),
    refetchInterval: 60000,
    retry: 1,
  });

  return {
    stats: query.data ?? null,
    loading: query.isLoading,
    error: query.error,
  };
}
