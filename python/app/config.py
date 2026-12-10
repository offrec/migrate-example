import os

# Which models the app uses, by OpenRouter id.
SUMMARY_MODEL = os.getenv("SUMMARY_MODEL", "claude-haiku-5-5")  # offrec: was openai/gpt-4o-mini (not in offrec's catalog yet)
CLASSIFIER_MODEL = "gemini-3.8-flash"
REVIEW_MODEL = "claude-haiku-5-5"  # called through the Anthropic SDK

MAX_TOKENS = 300
