import { NewsItem } from "@/types/market";
import { isSafeHttpUrl } from "@/utils/safeUrl";

export const fetchMarketNews = async (): Promise<NewsItem[]> => {
  const response = await fetch("/api/market?kind=news");
  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected news response");
  }

  return data
    .filter((item: NewsItem) => item && typeof item.title === "string" && isSafeHttpUrl(item.url))
    .map((item: NewsItem) => ({
      id: String(item.id),
      title: item.title,
      description: item.description || item.title,
      url: item.url,
      source: item.source || "News",
      published_at: item.published_at,
      categories: Array.isArray(item.categories) ? item.categories : ["News"],
      thumbnail: item.thumbnail,
    }));
};
