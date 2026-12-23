import { useQuery } from "@tanstack/react-query";
import { useMarketStore } from "@/stores/marketStore";

export interface CryptoStatsData {
  currentPrice: number;
  priceChange: number;
  percentageChange: number;
  lowestPrice: number;
  highestPrice: number;
  isPriceUp: boolean;
  volume?: number;
  marketCap?: number;
  circulatingSupply?: number;
}

async function fetchCryptoStats(symbol: string, timeframe: number, currency: "INR" | "USD"): Promise<CryptoStatsData> {
  const vsCurrency = currency.toLowerCase();
  const [chartResponse, coinResponse] = await Promise.all([
    fetch(
      `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(symbol)}/market_chart?vs_currency=${vsCurrency}&days=${timeframe}`
    ),
    fetch(
      `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(symbol)}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`
    ),
  ]);

  if (!chartResponse.ok) {
    throw new Error(`API responded with status: ${chartResponse.status}`);
  }

  const data = await chartResponse.json();
  if (!data?.prices?.length) {
    throw new Error("Unexpected crypto chart response");
  }

  const prices: [number, number][] = data.prices;
  const currentPrice = prices[prices.length - 1][1];
  const oldestPrice = prices[0][1];
  const priceChange = currentPrice - oldestPrice;
  const percentageChange = oldestPrice ? (priceChange / oldestPrice) * 100 : 0;
  const lowestPrice = Math.min(...prices.map((price) => price[1]));
  const highestPrice = Math.max(...prices.map((price) => price[1]));

  let volume: number | undefined;
  let marketCap: number | undefined;
  let circulatingSupply: number | undefined;

  if (coinResponse.ok) {
    const coin = await coinResponse.json();
    const market = coin?.market_data;
    volume = market?.total_volume?.[vsCurrency];
    marketCap = market?.market_cap?.[vsCurrency];
    circulatingSupply = market?.circulating_supply;
  }

  return {
    currentPrice,
    priceChange,
    percentageChange,
    lowestPrice,
    highestPrice,
    isPriceUp: priceChange >= 0,
    volume,
    marketCap,
    circulatingSupply,
  };
}

export function useCryptoData(symbol: string, timeframe: number) {
  const { currency } = useMarketStore();
  const query = useQuery({
    queryKey: ["cryptoStats", symbol, timeframe, currency],
    queryFn: () => fetchCryptoStats(symbol, timeframe, currency),
    refetchInterval: 15000,
    retry: 1,
  });

  return {
    stats: query.data ?? null,
    loading: query.isLoading,
    error: query.error,
  };
}
