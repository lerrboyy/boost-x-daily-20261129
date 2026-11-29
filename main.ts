// Boost make.fun's newest posts on X — entry program.
//
// Reads POSTS.json from the repository root, validates that it lists 1-4
// distinct addresses of X posts, and writes a byte-identical copy to
// /output/POSTS.json. No network, no timestamps, no randomness: two runs
// over the same input produce identical bytes.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, renameSync } from "node:fs";
import { join } from "node:path";

const INPUT_PATH = "POSTS.json";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "POSTS.json");

// An X post address: x.com or twitter.com, /status/ followed by digits,
// optionally with a trailing slash or query string.
const STATUS_ADDRESS = /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+(?:\/|\?.*)?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  let raw: Buffer;
  try {
    raw = readFileSync(INPUT_PATH);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    fail(
      code === "ENOENT"
        ? `cannot read ${INPUT_PATH}: file not found`
        : `cannot read ${INPUT_PATH}: ${(err as Error).message}`,
    );
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!.toString("utf8"));
  } catch {
    fail(`${INPUT_PATH} is not valid JSON`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail(`${INPUT_PATH} must be a JSON object with a "posts" list`);
  }

  const posts = (data as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail(`${INPUT_PATH} must contain a "posts" list`);
  }
  if (posts.length === 0) {
    fail(`"posts" must contain at least 1 X post address`);
  }
  if (posts.length > 4) {
    fail(`"posts" must contain at most 4 X post addresses, found ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !STATUS_ADDRESS.test(post)) {
      fail(`invalid X post address: ${JSON.stringify(post)}`);
    }
    if (seen.has(post)) {
      fail(`duplicate X post address: ${JSON.stringify(post)}`);
    }
    seen.add(post);
  }

  // Clear the output directory's contents, never the directory itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }

  // Write atomically via a temp file in the same directory, so a failed
  // run can never leave a partial POSTS.json behind. The copy is
  // byte-identical to the input file.
  const tempPath = join(OUTPUT_DIR, `.POSTS.json.tmp-${process.pid}`);
  writeFileSync(tempPath, raw!);
  renameSync(tempPath, OUTPUT_PATH);
}

main();
