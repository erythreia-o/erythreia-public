import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const textRoots = ["README.md", "content", "src"];
const textExtensions = new Set([".astro", ".css", ".md", ".mjs", ".txt"]);
const findings = [];

const bannedPhrases = [
  "erythreia public surface",
  "future monetizable product",
  "future products",
  "this repo is intentionally reusable",
  "public-facing operational documentation",
  "shopify app store review",
  "app store screencast",
];

async function collect(relativePath) {
  const absolutePath = path.join(root, relativePath);
  const entries = await readdir(absolutePath, { withFileTypes: true }).catch(() => null);

  if (!entries) {
    return [relativePath];
  }

  const files = [];
  for (const entry of entries) {
    const child = path.join(relativePath, entry.name);
    if (entry.isDirectory()) files.push(...(await collect(child)));
    else if (entry.isFile() && textExtensions.has(path.extname(entry.name))) files.push(child);
  }
  return files;
}

const files = [];
for (const textRoot of textRoots) {
  if (path.extname(textRoot)) files.push(textRoot);
  else files.push(...(await collect(textRoot)));
}

for (const relativePath of files) {
  const source = await readFile(path.join(root, relativePath), "utf8");
  const lower = source.toLowerCase();
  for (const phrase of bannedPhrases) {
    if (lower.includes(phrase)) {
      findings.push(`${relativePath}: contains banned public copy: ${JSON.stringify(phrase)}`);
    }
  }
}

const removedReviewAssets = [
  "src/pages/payout-close/review/screencast/index.astro",
  "public/payout-close/review/screencast/payout-close-shopify-app-demo.mp4",
];

for (const relativePath of removedReviewAssets) {
  try {
    await access(path.join(root, relativePath));
    findings.push(`${relativePath}: obsolete review asset must not be published`);
  } catch {
    // Expected: the obsolete review surface has been removed.
  }
}

const requiredCopy = [
  ["src/pages/index.astro", "Close payouts with confidence."],
  ["src/pages/payout-close/support.astro", "Do not send"],
  ["src/pages/payout-close/privacy-policy.md", "Operational metrics"],
  ["src/pages/guides/shopify-payments-payout-reconciliation.astro", "How to reconcile Shopify Payments payouts."],
  ["src/pages/guides/shopify-payments-payout-reconciliation.astro", "Does Payout Close create accounting entries?"],
  ["src/layouts/BaseLayout.astro", "Payout Close is operated by Erythreia."],
];

for (const [relativePath, expected] of requiredCopy) {
  const source = await readFile(path.join(root, relativePath), "utf8");
  if (!source.includes(expected)) {
    findings.push(`${relativePath}: missing required merchant-facing copy: ${JSON.stringify(expected)}`);
  }
}

if (findings.length) {
  console.error("Public content validation failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log(`Public content validation passed for ${files.length} text files.`);
