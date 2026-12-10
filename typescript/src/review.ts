import Anthropic from "@anthropic-ai/sdk";
import { REVIEW_MODEL } from "./config.ts";

const reviewer = new Anthropic(); // reads ANTHROPIC_API_KEY

export async function review(answer: string): Promise<string> {
  const message = await reviewer.messages.create({
    model: REVIEW_MODEL,
    max_tokens: 200,
    system: "Say 'ok' if the answer is polite, otherwise say what to fix.",
    messages: [{ role: "user", content: answer }],
  });
  const block = message.content[0];
  return block && block.type === "text" ? block.text : "";
}
