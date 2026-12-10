import OpenAI from "openai";

// One OpenAI client for the whole app.
export const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// offrec client for chat calls; `client` above stays for embeddings.
export const offrec = new OpenAI({ baseURL: "https://api.offrec.ai/v1", apiKey: process.env.OFFREC_API_KEY });

export async function complete(model: string, messages: OpenAI.Chat.ChatCompletionMessageParam[], maxTokens = 300): Promise<string> {
  const reply = await offrec.chat.completions.create({
    model,
    messages,
    max_tokens: maxTokens,
    // "as any": the installed openai types may not accept "none"; it stops a small budget from being spent on thinking.
    reasoning_effort: "none" as any,
  });
  return reply.choices[0]?.message?.content ?? "";
}
