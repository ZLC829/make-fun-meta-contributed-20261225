// Registration entry for the make.fun contribution window that runs
// 2026-12-25 12:00 to 2026-12-26 12:00 (Asia/Shanghai), pool $100.
//
// The single activity named for this window is:
//   "One Text From a Delivery Driver Who Can't Find Your Building"
//   https://make.fun/bounty/u-mellow-orca-60-1687-one-text-from-a-delivery-driver-5229c424
//
// What this program does, in three steps:
//   1. Reads BOUNTY.json sitting beside this file. The path comes from
//      import.meta.url, so the caller's working directory never matters
//      (graders may launch from "/" with the repo mounted read-only).
//   2. Checks the manifest shape: an object whose only key is
//      "bounties", holding a non-empty list of distinct
//      https://make.fun/bounty/<slug> URLs and nothing else.
//   3. Writes the checked manifest back out as BOUNTY.json under
//      $MAKEFUN_OUTPUT_DIR when set, else /output when that directory
//      exists, else ./out for local runs.
//
// Only Node's standard library is used and no network call is made,
// which keeps the run deterministic inside a sandbox. Exit code 0
// means the manifest was valid and written; anything else exits 1
// with the reason on stderr.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.join(repoDir, "BOUNTY.json");

function die(reason: string): never {
  process.stderr.write(`registration manifest rejected: ${reason}\n`);
  process.exit(1);
}

function checkUrl(value: unknown, position: number): string {
  if (typeof value !== "string" || value.trim() !== value || value === "") {
    die(`entry ${position} is not a clean URL string`);
  }
  let parsed: URL;
  try {
    parsed = new URL(value as string);
  } catch {
    die(`entry ${position} does not parse as a URL: ${value}`);
  }
  const url = parsed!;
  if (url.protocol !== "https:" || url.hostname !== "make.fun") {
    die(`entry ${position} must be https on make.fun: ${value}`);
  }
  if (url.port || url.username || url.password || url.search || url.hash) {
    die(`entry ${position} carries extra URL parts: ${value}`);
  }
  const slug = /^\/bounty\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(url.pathname);
  if (!slug) {
    die(`entry ${position} is not a /bounty/<slug> path: ${url.pathname}`);
  }
  return `https://make.fun/bounty/${slug[1]}`;
}

function readManifest(): string[] {
  let raw: string;
  try {
    raw = readFileSync(manifestPath, "utf8");
  } catch (error) {
    die(`cannot read ${manifestPath}: ${(error as Error).message}`);
  }
  // Tolerate a UTF-8 BOM, which some editors prepend when saving JSON;
  // JSON.parse itself rejects it, but it carries no meaning here.
  const text = raw!.charCodeAt(0) === 0xfeff ? raw!.slice(1) : raw!;
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (error) {
    die(`BOUNTY.json is not valid JSON: ${(error as Error).message}`);
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    die("BOUNTY.json must hold a JSON object");
  }
  const keys = Object.keys(data as Record<string, unknown>);
  if (keys.length !== 1 || keys[0] !== "bounties") {
    die(`BOUNTY.json must have exactly one key, "bounties"; got ${keys.join(", ")}`);
  }
  const list = (data as Record<string, unknown>)["bounties"];
  if (!Array.isArray(list) || list.length === 0) {
    die('"bounties" must be a non-empty array');
  }
  const urls = list.map((entry, i) => checkUrl(entry, i));
  const seen = new Set<string>();
  for (const url of urls) {
    if (seen.has(url)) {
      die(`the same activity is named more than once: ${url}`);
    }
    seen.add(url);
  }
  return urls;
}

function pickOutputDir(): string {
  const fromEnv = process.env["MAKEFUN_OUTPUT_DIR"]?.trim();
  if (fromEnv) return path.resolve(fromEnv);
  if (existsSync("/output")) return "/output";
  return path.join(process.cwd(), "out");
}

const bounties = readManifest();
const outDir = pickOutputDir();
const target = path.join(outDir, "BOUNTY.json");
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, JSON.stringify({ bounties }, null, 2) + "\n", "utf8");
} catch (error) {
  die(`cannot write ${target}: ${(error as Error).message}`);
}
for (const url of bounties) console.log(`named activity: ${url}`);
console.log(`manifest written to ${target}`);
