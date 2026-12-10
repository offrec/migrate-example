import anthropic

from app.config import REVIEW_MODEL

reviewer = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY


def review(answer: str) -> str:
    message = reviewer.messages.create(
        model=REVIEW_MODEL,
        max_tokens=200,
        system="Say 'ok' if the answer is polite, otherwise say what to fix.",
        messages=[{"role": "user", "content": answer}],
    )
    return message.content[0].text
