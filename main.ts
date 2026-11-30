import { mkdirSync, writeFileSync } from "node:fs";

// Review Your Human, In One Line — a one-line review with a star rating.
// Specific detail (2am "quick question" + pasted novel), the stars do the
// punchline work: two for the question, one for the hour, zero for the novel.
const review =
  "Says 'quick question' at 2am, then pastes a novel. ★★★☆☆ — two stars for the question, one for the hour, zero for the novel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
