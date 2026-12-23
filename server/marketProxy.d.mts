export function handleMarketRequest(searchParams: URLSearchParams): Promise<{
  status: number;
  body: unknown;
}>;
