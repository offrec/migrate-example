import OpenAI from "openai";

// One OpenAI client for the whole app.
export const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function complete(model: string, messages: OpenAI.Chat.ChatCompletionMessageParam[], maxTokens = 300): Promise<string> {
  const reply = await client.chat.completions.create({ model, messages, max_tokens: maxTokens });
  return reply.choices[0]?.message?.content ?? "";
}
