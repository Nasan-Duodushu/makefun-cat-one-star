import { mkdir, writeFile } from "node:fs/promises";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const CHAR_LIMIT = 130;

// The review, kept as one grievance per sentence so the cadence survives edits.
const sentences: string[] = [
  "One star.",
  "He evicted me from my box for a second monitor.",
  "The monitor shows spreadsheets.",
  "The box held my whole career.",
];

async function main(): Promise<void> {
  const review = sentences.join(" ");
  const words = review.split(/\s+/).filter((w) => w.length > 0).length;
  if (review.length < 1 || review.length > CHAR_LIMIT) {
    throw new Error(`review is ${review.length} chars, gate is 1-${CHAR_LIMIT}`);
  }
  if (words > 25) {
    throw new Error(`review is ${words} words, brief asks for roughly 20`);
  }
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_FILE, review, "utf8");
  console.log(`wrote ${review.length} chars to ${OUT_FILE}`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
