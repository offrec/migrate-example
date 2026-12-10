import os

# Which models the app uses, by offrec id.
SUMMARY_MODEL = os.getenv("SUMMARY_MODEL", "claude-haiku-5-5")  # offrec: was openai/gpt-4o-mini (not in offrec's catalog yet)
CLASSIFIER_MODEL = "gemini-3.1-flash-lite"  # offrec: gemini-3.8-flash thinks first and comes back empty at max_tokens=5
REVIEW_MODEL = "claude-haiku-5-5"  # called through the OpenAI SDK, at offrec

MAX_TOKENS = 300
