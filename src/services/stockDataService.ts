import { useQuery } from "@tanstack/react-query";
import { StockData } from "@/types/market";
import { useMarketStore } from "@/stores/marketStore";

async function fetchUsdInrRate(): Promise<number> {
  const response = await fetch("/api/market?kind=fx");
  if (!response.ok) {
    throw new Error("Failed to fetch FX rate");
  }
  const data = await response.json();
  if (!Number.isFinite(data?.usdInr)) {
    throw new Error("Unexpected FX response");
  }
  return data.usdInr;
}

export const fetchStockData = async (currency: "INR" | "USD" = "INR"): Promise<StockData[]> => {
  const response = await fetch("/api/market?kind=stocks");
  if (!response.ok) {
    throw new Error("Failed to fetch stock data");
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected stock market response");
  }

  if (currency === "INR") {
    return data;
  }

  const usdInr = await fetchUsdInrRate();
  return data.map((stock: StockData) => ({
    ...stock,
    current_price: stock.current_price / usdInr,
    market_cap: stock.market_cap / usdInr,
  }));
};

export const useStockData = () => {
  const { currency } = useMarketStore();

  return useQuery({
    queryKey: ["stockData", currency],
    queryFn: () => fetchStockData(currency),
    refetchInterval: 30000,
    staleTime: 15000,
    retry: 1,
  });
};
