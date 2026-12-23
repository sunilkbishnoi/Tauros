
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useToast } from "./ui/use-toast";
import { useMarketStore } from "@/stores/marketStore";
import { TimeframeSelector } from "./crypto/TimeframeSelector";
import { CryptoStats } from "./crypto/CryptoStats";
import { TradingViewWidget } from "./markets/TradingViewWidget";

interface CryptoDetailProps {
  symbol: string;
  ticker?: string;
  name: string;
  onBack: () => void;
}

export function CryptoDetail({ symbol, ticker, name, onBack }: CryptoDetailProps) {
  const [timeframe, setTimeframe] = useState(7);
  const { toast } = useToast();
  const { currency } = useMarketStore();

  const handleAIAnalysis = () => {
    toast({
      title: "AI analysis unavailable",
      description: "AI analysis needs a server-side setup from the owner. No request was sent.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="neo-brutal-button px-4 py-2 rounded-lg flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
        <TimeframeSelector timeframe={timeframe} setTimeframe={setTimeframe} />
      </div>

      <div className="flex flex-col space-y-6">
        <TradingViewWidget symbol={ticker || symbol} />
        <CryptoStats
          timeframe={timeframe}
          currentPrice="Loading..."
          priceChange="Loading..."
          percentage={0}
          lowestPrice="Loading..."
          highestPrice="Loading..."
          isPriceUp={true}
          onAIAnalysis={handleAIAnalysis}
          symbol={symbol.toLowerCase()}
        />
      </div>
    </div>
  );
}
