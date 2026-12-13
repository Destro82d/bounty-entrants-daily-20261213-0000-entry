// Entrants house entry: validate the declared bounty list and copy it,
// byte for byte, into the output directory the grader inspects.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOUNTY_PREFIX = "https://make.fun/bounty/";

function fail(reason: string): never {
  throw new Error(`Invalid BOUNTY.json: ${reason}`);
}

function checkDeclaration(rawText: string): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    fail("file is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("top level must be a JSON object");
  }

  const bounties = (parsed as Record<string, unknown>).bounties;
  if (!Array.isArray(bounties) || bounties.length === 0) {
    fail('"bounties" must be a non-empty array');
  }

  const seen = new Set<string>();
  for (const entry of bounties) {
    if (typeof entry !== "string" || !entry.startsWith(BOUNTY_PREFIX)) {
      fail(`every bounty must be a string starting with ${BOUNTY_PREFIX}`);
    }
    // A bare prefix names no competition, and listing one twice would
    // double-count it, so reject both before anything is written out.
    if (entry.length === BOUNTY_PREFIX.length) {
      fail("bounty URL is missing its competition slug");
    }
    if (seen.has(entry)) {
      fail(`duplicate bounty URL: ${entry}`);
    }
    seen.add(entry);
  }
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "BOUNTY.json");

  // Keep the original bytes: the output must match the declaration exactly,
  // so we validate a decoded copy but write back what we read, untouched.
  const originalBytes = readFileSync(sourcePath);
  checkDeclaration(originalBytes.toString("utf8"));

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "BOUNTY.json"), originalBytes);
}

main();
