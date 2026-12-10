import os

# Which models the app uses, by OpenRouter id.
SUMMARY_MODEL = os.getenv("SUMMARY_MODEL", "openai/gpt-4o-mini")
CLASSIFIER_MODEL = "google/gemini-2.5-flash"
REVIEW_MODEL = "claude-3-5-haiku-latest"  # called through the Anthropic SDK

MAX_TOKENS = 300
