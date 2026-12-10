// Which models the app uses.
export const SUMMARY_MODEL: string = process.env.SUMMARY_MODEL ?? "gpt-4o-mini";
export const CLASSIFIER_MODEL = "gpt-4.1-nano";
export const REVIEW_MODEL = "claude-3-5-haiku-latest"; // called through the Anthropic SDK
export const EMBEDDING_MODEL = "text-embedding-3-small";
export const MAX_TOKENS = 300;
