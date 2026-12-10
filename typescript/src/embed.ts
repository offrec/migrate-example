import { EMBEDDING_MODEL } from "./config.ts";
import { client } from "./llm.ts";

// Vectors for search. Uses the same client as the chat calls.
export async function embed(text: string): Promise<number[]> {
  const result = await client.embeddings.create({ model: EMBEDDING_MODEL, input: text });
  return result.data[0].embedding;
}
