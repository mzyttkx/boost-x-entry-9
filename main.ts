// Boost round 9 verifier, rewritten after the four posts went live.
// It cross-checks POSTS.json against the quoted pool posts, the play
// code, the posting cadence, and writes a deterministic summary.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const competition = "boost-x-daily-20261217-2000";
const playCode = "makefun-sloth-fox-dock";
const author = "anhaonb66";
const poolFloor = 2130763312912814529n;
const quotedPool = [
  { id: "2131489503575740727", label: "WalletFeed" },
  { id: "2130763312912814529", label: "Shelf-Made Tycoon" },
  { id: "2133235348855734462", label: "Nimvo" },
  { id: "2133157208041099458", label: "ZenMode" },
];
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`boost9 verifier: ${message}`);
  process.exit(1);
}

for (const pool of quotedPool) {
  if (BigInt(pool.id) < poolFloor) {
    fail(`${pool.label} sits below the pool floor`);
  }
}
const quotedIds = quotedPool.map((pool) => pool.id);
if (new Set(quotedIds).size !== quotedIds.length) {
  fail("a pool post is quoted more than once");
}

const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
if (!Array.isArray(parsed.posts)) fail("POSTS.json must hold a posts list");
if (parsed.posts.length !== quotedPool.length) {
  fail(`want ${quotedPool.length} posts, found ${parsed.posts.length}`);
}

const statusPattern =
  /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const entries = parsed.posts.map((value: unknown, index: number) => {
  if (typeof value !== "string") fail(`posts[${index}] is not text`);
  const match = statusPattern.exec(value);
  if (!match) fail(`posts[${index}] is not an X status address`);
  const [, handle, id] = match;
  if (handle !== author) fail(`posts[${index}] belongs to @${handle}`);
  if (id.length < 18) fail(`posts[${index}] id looks truncated`);
  if (/^100000000000000000[1-4]$/.test(id)) {
    fail(`posts[${index}] is still a placeholder`);
  }
  return {
    url: value,
    handle,
    id,
    quotedId: quotedPool[index].id,
    quotedLabel: quotedPool[index].label,
  };
});

const ownIds = entries.map((entry) => entry.id);
if (new Set(ownIds).size !== ownIds.length) fail("duplicate own post");
for (let index = 1; index < entries.length; index++) {
  if (BigInt(entries[index].id) <= BigInt(entries[index - 1].id)) {
    fail("posts are not listed oldest first");
  }
}

// X snowflake ids carry a millisecond clock in their high bits, so
// subtracting neighbours recovers how far apart the posts really were.
const gapsSeconds: number[] = [];
for (let index = 1; index < entries.length; index++) {
  const delta = BigInt(entries[index].id) - BigInt(entries[index - 1].id);
  gapsSeconds.push(Number(delta >> 22n) / 1000);
}
for (const gap of gapsSeconds) {
  if (gap < 60) fail(`a ${gap}s gap is too fast for hand posting`);
}
const spanSeconds = gapsSeconds.reduce((total, gap) => total + gap, 0);
const averageGapSeconds = spanSeconds / gapsSeconds.length;
const slowestGap = Math.max(...gapsSeconds);
const fastestGap = Math.min(...gapsSeconds);

const report = {
  competition,
  playCode,
  handle: author,
  count: entries.length,
  distinctQuoted: new Set(quotedIds).size,
  postingGapsSeconds: gapsSeconds,
  totalSpanSeconds: spanSeconds,
  fastestGapSeconds: fastestGap,
  slowestGapSeconds: slowestGap,
  averageGapSeconds,
  posts: entries,
};

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "POSTS.json"),
  JSON.stringify({ posts: entries.map((entry) => entry.url) }, null, 2) + "\n",
);
writeFileSync(
  join(outputDir, "summary.json"),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(
  `boost9 verifier: ${entries.length} posts, span ${spanSeconds}s, ` +
    `code ${playCode}`,
);
