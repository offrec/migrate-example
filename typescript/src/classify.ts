import { CLASSIFIER_MODEL } from "./config.ts";
import { client } from "./llm.ts";

const LABELS = ["billing", "bug", "question", "other"] as const;

export async function classify(ticket: string): Promise<string> {
  const reply = await client.chat.completions.create({
    model: CLASSIFIER_MODEL,
    messages: [
      { role: "system", content: "Answer with one word from: " + LABELS.join(", ") },
      { role: "user", content: ticket },
    ],
    temperature: 0,
    max_tokens: 5,
    // offrec: older openai SDK types may not accept "none" for reasoning_effort, hence the cast
    reasoning_effort: "none" as any,
  });
  const word = (reply.choices[0]?.message?.content ?? "").trim().toLowerCase();
  return (LABELS as readonly string[]).includes(word) ? word : "other";
}
