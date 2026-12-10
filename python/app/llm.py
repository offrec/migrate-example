import os

from openai import OpenAI

# One client for the whole app, pointed at OpenRouter.
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"],
    default_headers={"HTTP-Referer": "https://example.com", "X-Title": "support-desk"},
)


def complete(model: str, messages: list[dict], max_tokens: int = 300) -> str:
    reply = client.chat.completions.create(model=model, messages=messages, max_tokens=max_tokens)
    return reply.choices[0].message.content or ""
