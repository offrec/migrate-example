// Which models the app uses.
export const SUMMARY_MODEL: string = process.env.SUMMARY_MODEL ?? "claude-haiku-5-5"; // offrec: was gpt-4o-mini (not in offrec's catalog yet)
export const CLASSIFIER_MODEL = "claude-haiku-5-5"; // offrec: was gpt-4.1-nano (not in offrec's catalog yet)
export const REVIEW_MODEL = "claude-haiku-5-5"; // called through the OpenAI SDK, at offrec
export const EMBEDDING_MODEL = "text-embedding-3-small";
export const MAX_TOKENS = 300;
