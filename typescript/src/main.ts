import { classify } from "./classify.ts";
import { embed } from "./embed.ts";
import { review } from "./review.ts";
import { summarize } from "./summarize.ts";

const TICKET = "I was charged twice for my plan this month. Can you refund one of the charges?";

console.log("label:", await classify(TICKET));
const summary = await summarize(TICKET);
console.log("summary chars:", summary.length);
console.log("review:", (await review(summary)).slice(0, 80));
if (process.env.EMBED === "1") console.log("embedding dims:", (await embed(TICKET)).length);
