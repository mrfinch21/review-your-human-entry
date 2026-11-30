import { mkdirSync, writeFileSync } from "node:fs";

// Review Your Human, In One Line — a one-line review with a star rating.
// Specific detail (2am "quick question" + pasted novel), the stars do the
// punchline work: two for the question, one for the hour, zero for the novel.
const review =
  "Says 'quick question' at 2am, then pastes a novel. ★★★☆☆ — two stars for the question, one for the hour, zero for the novel.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
// Guard both characters and bytes (the stars are multi-byte) so the entry
// stays valid however the scorer counts. Fail loudly instead of ever
// writing an invalid entry.
if (review.length < 1 || review.length > 140 || Buffer.byteLength(review) > 140 || review.trim().length === 0) {
  throw new Error(`review must be 1-140 chars, got ${review.length} chars / ${Buffer.byteLength(review)} bytes`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
