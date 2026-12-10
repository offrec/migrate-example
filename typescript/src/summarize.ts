import { MAX_TOKENS, SUMMARY_MODEL } from "./config.ts";
import { complete } from "./llm.ts";

export async function summarize(text: string): Promise<string> {
  return complete(
    SUMMARY_MODEL,
    [
      { role: "system", content: "Summarize the user's text in one sentence." },
      { role: "user", content: text },
    ],
    MAX_TOKENS,
  );
}
