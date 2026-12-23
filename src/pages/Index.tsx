
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CryptoDetail } from "@/components/CryptoDetail";
import { StockDetail } from "@/components/StockDetail";
import { useMarketData, useStockData } from "@/services/cryptoApi";
import { useToast } from "@/components/ui/use-toast";
import { useMarketStore } from "@/stores/marketStore";
import { Header } from "@/components/markets/Header";
import { MarketOverview } from "@/components/markets/MarketOverview";
import { MarketTabs } from "@/components/markets/MarketTabs";
import { TabsContent } from "@/components/ui/tabs";
import { MarketsList } from "@/components/markets/MarketsList";
import { StocksList } from "@/components/markets/StocksList";

const Index = () => {
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null);
  const [selectedStock, setSelectedStock] = useState<string | null>(null);
  const [selectedCryptoName, setSelectedCryptoName] = useState<string>("");
  const [selectedStockName, setSelectedStockName] = useState<string>("");
  const [selectedCryptoTicker, setSelectedCryptoTicker] = useState<string>("");
  const [selectedStockTicker, setSelectedStockTicker] = useState<string>("");
  const { data: cryptoData, isLoading: cryptoLoading, error: cryptoError } = useMarketData();
  const { data: stockData, isLoading: stockLoading, error: stockError } = useStockData();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const { toast } = useToast();
  const { currency, setCurrency, activeTab } = useMarketStore();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAIAnalysis = () => {
    toast({
      title: "AI analysis unavailable",
      description: "AI analysis needs a server-side setup from the owner. No request was sent.",
      duration: 3000,
    });
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 2,
    }).format(num);
  };

  const handleCurrencyChange = (newCurrency: 'INR' | 'USD') => {
    setCurrency(newCurrency);
    toast({
      description: `Currency changed to ${newCurrency}`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onCurrencyChange={handleCurrencyChange} />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Header />
        <MarketOverview onAIAnalysis={handleAIAnalysis} />

        {selectedCrypto ? (
          <CryptoDetail
            symbol={selectedCrypto}
            ticker={selectedCryptoTicker}
            name={selectedCryptoName}
            onBack={() => setSelectedCrypto(null)}
          />
        ) : selectedStock ? (
          <StockDetail
            symbol={selectedStock}
            ticker={selectedStockTicker}
            name={selectedStockName}
            onBack={() => setSelectedStock(null)}
          />
        ) : (
          <MarketTabs>
            <TabsContent value="crypto" className="mt-0">
              {cryptoError ? (
                <p className="text-muted-foreground">Crypto quotes are unavailable right now.</p>
              ) : (
              <MarketsList
                cryptoData={cryptoData}
                cryptoLoading={cryptoLoading}
                searchQuery={searchQuery}
                onSelectCrypto={(id, name, ticker) => {
                  setSelectedCrypto(id);
                  setSelectedCryptoName(name);
                  setSelectedCryptoTicker(ticker);
                }}
              />
              )}
            </TabsContent>

            <TabsContent value="stocks" className="mt-0">
              {stockError ? (
                <p className="text-muted-foreground">Stock quotes are unavailable right now.</p>
              ) : (
              <StocksList
                stockData={stockData}
                stockLoading={stockLoading}
                searchQuery={searchQuery}
                onSelectStock={(id, name, ticker) => {
                  setSelectedStock(id);
                  setSelectedStockName(name);
                  setSelectedStockTicker(ticker);
                }}
                formatNumber={formatNumber}
                onAIAnalysis={handleAIAnalysis}
              />
              )}
            </TabsContent>
          </MarketTabs>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
