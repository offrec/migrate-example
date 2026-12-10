from app.config import MAX_TOKENS, SUMMARY_MODEL
from app.llm import complete


def summarize(text: str) -> str:
    return complete(
        SUMMARY_MODEL,
        [
            {"role": "system", "content": "Summarize the user's text in one sentence."},
            {"role": "user", "content": text},
        ],
        max_tokens=MAX_TOKENS,
    )
