import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const findings = [];

const bankGuide = "guides/shopify-payout-bank-deposit-mismatch/index.html";
const pages = new Map([
  [bankGuide, "Why a Shopify payout can differ from your bank deposit."],
  ["index.html", "What went into this payout?"],
  ["payout-close/index.html", "Check Shopify payouts against your bank statement."],
  ["guides/shopify-payments-payout-reconciliation/index.html", "How to reconcile Shopify Payments payouts."],
  ["payout-close/support/index.html", "Get help with Payout Close."],
  ["payout-close/privacy-policy/index.html", "Payout Close Privacy Policy"],
  ["payout-close/merchant-data-handling-notice/index.html", "Payout Close Data Handling Summary"],
  ["payout-close/data-retention-standard/index.html", "Payout Close Data Retention Notice"],
  ["payout-close/merchant-agreement/index.html", "Payout Close Terms of Use"],
  ["404.html", "Page not found."],
]);

const bannedPhrases = [
  "erythreia public surface",
  "future monetizable product",
  "future products",
  "this repo is intentionally reusable",
  "public-facing operational documentation",
  "shopify app store review",
  "app store screencast",
];

async function exists(relativePath) {
  try {
    await access(path.join(dist, relativePath));
    return true;
  } catch {
    return false;
  }
}

function routeTarget(href) {
  const clean = href.split(/[?#]/, 1)[0];
  if (clean === "/") return "index.html";
  if (clean.endsWith("/")) return `${clean.slice(1)}index.html`;
  return clean.slice(1);
}

for (const [relativePath, expected] of pages) {
  if (!(await exists(relativePath))) {
    findings.push(`${relativePath}: missing generated page`);
    continue;
  }

  const html = await readFile(path.join(dist, relativePath), "utf8");
  const lower = html.toLowerCase();

  if (!html.includes(expected)) {
    findings.push(`${relativePath}: missing expected rendered copy: ${JSON.stringify(expected)}`);
  }
  if (!html.includes('<meta name="description"')) {
    findings.push(`${relativePath}: missing meta description`);
  }
  if (!html.includes('<link rel="canonical"')) {
    findings.push(`${relativePath}: missing canonical link`);
  }

  for (const phrase of bannedPhrases) {
    if (lower.includes(phrase)) {
      findings.push(`${relativePath}: rendered banned copy: ${JSON.stringify(phrase)}`);
    }
  }

  for (const match of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = match[1];
    const target = routeTarget(href);
    if (!(await exists(target))) {
      findings.push(`${relativePath}: broken internal link ${href} -> ${target}`);
    }
  }
}

const guidePath = "guides/shopify-payments-payout-reconciliation/index.html";
if (await exists(guidePath)) {
  const guide = await readFile(path.join(dist, guidePath), "utf8");
  for (const expected of [
    '"@type":"Article"',
    '"@type":"FAQPage"',
    "https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details",
    "https://apps.shopify.com/payout-close",
  ]) {
    if (!guide.includes(expected)) {
      findings.push(`${guidePath}: missing guide metadata or source: ${JSON.stringify(expected)}`);
    }
  }
}

for (const relativePath of [
  "_headers",
  "_redirects",
  "robots.txt",
  "sitemap.xml",
]) {
  if (!(await exists(relativePath))) findings.push(`${relativePath}: missing generated public file`);
}

for (const relativePath of [
  "payout-close/review/screencast/index.html",
  "payout-close/review/screencast/payout-close-shopify-app-demo.mp4",
]) {
  if (await exists(relativePath)) findings.push(`${relativePath}: obsolete review asset was published`);
}

if (await exists("_headers")) {
  const headers = await readFile(path.join(dist, "_headers"), "utf8");
  for (const required of [
    "Content-Security-Policy:",
    "X-Content-Type-Options: nosniff",
    "X-Frame-Options: DENY",
    "Referrer-Policy:",
  ]) {
    if (!headers.includes(required)) findings.push(`_headers: missing ${required}`);
  }
}

if (await exists("_redirects")) {
  const redirects = await readFile(path.join(dist, "_redirects"), "utf8");
  for (const source of [
    "/payout-close/review/screencast ",
    "/payout-close/review/screencast/ ",
    "/payout-close/review/screencast/payout-close-shopify-app-demo.mp4 ",
  ]) {
    if (!redirects.includes(source)) findings.push(`_redirects: missing redirect for ${source.trim()}`);
  }
}

if (await exists("sitemap.xml")) {
  const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
  if (!sitemap.includes("/guides/shopify-payout-bank-deposit-mismatch/")) findings.push("Missing bank guide in sitemap");
  if (!sitemap.includes("/guides/shopify-payments-payout-reconciliation/")) {
    findings.push("sitemap.xml: missing payout reconciliation guide");
  }
}

const picture = "payout-close/payout-close-pro-bank-check.png";
if (!(await exists(picture)) || createHash("sha256").update(await readFile(path.join(dist, picture))).digest("hex") !==
    "cad1c591c09e5ea64bd65e23307d6e05010b2feb17bebb87d57501c7e260fd6a") {
  findings.push("Missing or unexpected workbook example image");
}
const sample = "payout-close/payout-close-sample.xlsx";
if (!(await exists(sample))) {
  findings.push("Missing sample workbook");
} else {
  // Pin the reviewed synthetic file. Only replace it with a verified sample export.
  const hash = createHash("sha256").update(await readFile(path.join(dist, sample))).digest("hex");
  if (hash !== "f086b439e2c238b9489e362b765b37d892f0f83990eaae95c7859a11637efc21") {
    findings.push("Sample workbook differs from the verified fictional example");
  }
}

for (const page of ["index.html", "payout-close/index.html", guidePath, bankGuide]) {
  if (!(await exists(page))) continue;
  const html = await readFile(path.join(dist, page), "utf8");
  const required = ['href="/' + sample + '"', 'href="https://apps.shopify.com/payout-close"'];
  if (page === "payout-close/index.html") {
    required.push('id="plans"', 'id="sample"', 'id="close-pack"', "14-day free trial", "$19 USD", "500 payouts and 2,000 transactions");
  } else {
    required.push('href="/payout-close/#plans"');
  }
  if (page === "index.html") {
    // Worksheet row 5 has zero refunds. Express all amounts in cents.
    const example = html.match(/<figure[^>]*id="sample"[^>]*>(.*?)<\/figure>/s)?.[1] ?? "";
    const cents = [...example.matchAll(/(−?)€([0-9,]+)\.(\d{2})(?!\d)/g)].map(([, sign, euros, fraction]) =>
      BigInt(euros.replaceAll(",", "") + fraction) * (sign ? -1n : 1n));
    const [gross, fees, payout, lower, equal, shortfall] = cents;
    if (cents.length !== 6 || gross + fees !== payout || payout !== 110906n ||
        lower - payout !== -shortfall || equal !== payout) {
      findings.push("Payout example does not tie to the sample workbook");
    }
    required.push('href="https://payout-close-recovery.erythreia.workers.dev/capture/overview"');
    for (const value of ["5 Mar 2026", "€1,135.00", "−€25.94", "€1,109.06", "€1,107.56",
      "€1.50 less than expected", "The amounts agree", "Still to verify", "Leave the entry blank",
      'id="sample"', 'aria-live="polite"']) {
      if (!html.includes(value)) findings.push("Missing payout example detail: " + value);
    }
    const radio = [...html.matchAll(/<input\b[^>]*type="radio"[^>]*>/g)].map(m => m[0]);
    if (radio.length !== 3 || radio.filter(tag => /\bchecked\b/.test(tag)).length !== 1 ||
        !radio.some(tag => tag.includes('id="lower"') && /\bchecked\b/.test(tag)) ||
        ["lower", "equal", "unknown"].some(id => !html.includes('for="' + id + '"')) ||
        /<script\b|<form\b/i.test(html)) findings.push("Unexpected payout example controls");
  } else if (page !== guidePath) {
    // Match the first three bank rows in the pinned synthetic workbook.
    for (const values of [
      ["2 Mar", "742.15", "742.15", "0.00"],
      ["5 Mar", "1,109.06", "1,107.56", "−1.50"],
      ["9 Mar", "−26.50", "—", "—"],
    ]) {
      const rows = [...html.matchAll(/<tr\b[^>]*>(.*?)<\/tr>/gs)];
      if (!rows.some(([, row]) => row.replace(/<[^>]+>/g, " ").trim().replace(/\s+/g, " ") === values.join(" "))) {
        findings.push(page + ": incorrect bank example on " + values[0]);
      }
    }
  }
  for (const value of required) {
    if (!html.includes(value)) findings.push(page + ": missing " + value);
  }
}

if (findings.length) {
  console.error("Generated-site validation failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log(`Generated-site validation passed for ${pages.size} HTML pages.`);
