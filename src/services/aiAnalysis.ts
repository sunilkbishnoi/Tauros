export const AI_UNAVAILABLE_MESSAGE =
  "AI analysis is unavailable until the owner configures a server-side StackAI proxy. The previous browser token was removed and is not replaced with a public environment variable.";

export async function getAIAnalysis(_symbol: string, _type: "stock" | "crypto"): Promise<string> {
  throw new Error(AI_UNAVAILABLE_MESSAGE);
}
