from app.config import CLASSIFIER_MODEL
from app.llm import client

LABELS = ["billing", "bug", "question", "other"]


def classify(ticket: str) -> str:
    reply = client.chat.completions.create(
        model=CLASSIFIER_MODEL,
        messages=[
            {"role": "system", "content": "Answer with one word from: " + ", ".join(LABELS)},
            {"role": "user", "content": ticket},
        ],
        temperature=0,
        max_tokens=5,
    )
    word = (reply.choices[0].message.content or "").strip().lower()
    return word if word in LABELS else "other"
