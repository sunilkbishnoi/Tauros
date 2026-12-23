
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { AI_UNAVAILABLE_MESSAGE, getAIAnalysis } from "@/services/aiAnalysis";

export function useCryptoAnalysis(symbol: string) {
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const { toast } = useToast();

  const handleAIAnalysis = async () => {
    try {
      setAnalysisLoading(true);
      const result = await getAIAnalysis(symbol, 'crypto');
      setAnalysisResult(result);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : AI_UNAVAILABLE_MESSAGE,
        variant: "destructive",
      });
    } finally {
      setAnalysisLoading(false);
    }
  };

  return {
    analysisLoading,
    analysisResult,
    handleAIAnalysis
  };
}
