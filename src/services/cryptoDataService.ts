import { useQuery } from "@tanstack/react-query";
import { CryptoData } from "@/types/market";
import { useMarketStore } from "@/stores/marketStore";

const COINGECKO_API = "https://api.coingecko.com/api/v3";

export const fetchCryptoData = async (currency: "INR" | "USD" = "INR"): Promise<CryptoData[]> => {
  const vsCurrency = currency.toLowerCase();
  const response = await fetch(
    `${COINGECKO_API}/coins/markets?vs_currency=${vsCurrency}&order=market_cap_desc&per_page=50&sparkline=false&price_change_percentage=24h`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch crypto data");
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected crypto market response");
  }

  return data.map((coin: {
    id: string;
    symbol: string;
    name: string;
    current_price: number;
    price_change_percentage_24h: number | null;
    market_cap: number;
    total_volume: number;
  }) => ({
    id: coin.id,
    symbol: coin.symbol.toUpperCase(),
    name: coin.name,
    current_price: coin.current_price,
    price_change_percentage_24h: coin.price_change_percentage_24h ?? 0,
    market_cap: coin.market_cap,
    total_volume: coin.total_volume,
  }));
};

export const useMarketData = () => {
  const { currency } = useMarketStore();

  return useQuery({
    queryKey: ["cryptoData", currency],
    queryFn: () => fetchCryptoData(currency),
    refetchInterval: 20000,
    staleTime: 10000,
    retry: 1,
  });
};
