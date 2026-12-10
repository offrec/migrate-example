import os

from openai import OpenAI

# One client for the whole app, pointed at offrec.
client = OpenAI(
    base_url="https://api.offrec.ai/v1",
    api_key=os.environ["OFFREC_API_KEY"],
    default_headers={"HTTP-Referer": "https://example.com", "X-Title": "support-desk"},
)


def complete(model: str, messages: list[dict], max_tokens: int = 300) -> str:
    extra = {}
    # offrec: small budgets on these models can come back empty while thinking, so turn thinking off
    if max_tokens < 1024 and model in ("claude-haiku-5-5", "claude-sonnet-5", "claude-sonnet-5-5"):
        extra["reasoning_effort"] = "none"
    reply = client.chat.completions.create(model=model, messages=messages, max_tokens=max_tokens, **extra)
    return reply.choices[0].message.content or ""
