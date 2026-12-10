import os

from openai import OpenAI

from app.config import REVIEW_MODEL

reviewer = OpenAI(base_url="https://api.offrec.ai/v1", api_key=os.environ["OFFREC_API_KEY"])


def review(answer: str) -> str:
    reply = reviewer.chat.completions.create(
        model=REVIEW_MODEL,
        max_tokens=200,
        reasoning_effort="none",
        messages=[
            {"role": "system", "content": "Say 'ok' if the answer is polite, otherwise say what to fix."},
            {"role": "user", "content": answer},
        ],
    )
    return reply.choices[0].message.content or ""
