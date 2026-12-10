import OpenAI from "openai";
import { REVIEW_MODEL } from "./config.ts";

const reviewer = new OpenAI({
  baseURL: "https://api.offrec.ai/v1",
  apiKey: process.env.OFFREC_API_KEY,
});

export async function review(answer: string): Promise<string> {
  const reply = await reviewer.chat.completions.create({
    model: REVIEW_MODEL,
    max_tokens: 200,
    // "none" turns off thinking so the small budget isn't spent before the answer; cast because the installed openai types may not accept "none"
    reasoning_effort: "none" as any,
    messages: [
      { role: "system", content: "Say 'ok' if the answer is polite, otherwise say what to fix." },
      { role: "user", content: answer },
    ],
  });
  return reply.choices[0].message.content ?? "";
}
