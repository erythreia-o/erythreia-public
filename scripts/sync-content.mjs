import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const products = {
  "payout-close": {
    files: {
      "privacy-policy.md": {
        title: "Payout Close Privacy Policy",
        description: "Privacy Policy for the Payout Close Shopify app.",
      },
      "merchant-data-handling-notice.md": {
        title: "Payout Close Merchant Data Handling Notice",
        description: "Merchant-facing data handling notice for the Payout Close Shopify app.",
      },
      "data-retention-standard.md": {
        title: "Payout Close Data Retention and Handling Standard",
        description: "Data retention and handling standard for the Payout Close Shopify app.",
      },
      "merchant-agreement.md": {
        title: "Payout Close Merchant Agreement",
        description: "Merchant agreement for the Payout Close Shopify app.",
      },
    },
  },
};

for (const [productSlug, productConfig] of Object.entries(products)) {
  for (const [fileName, meta] of Object.entries(productConfig.files)) {
    const sourcePath = path.join(root, "content", productSlug, fileName);
    const targetPath = path.join(root, "src", "pages", productSlug, fileName);

    const body = await readFile(sourcePath, "utf8");

    const page = `---
layout: ../../layouts/BaseLayout.astro
title: ${JSON.stringify(meta.title)}
description: ${JSON.stringify(meta.description)}
---

${body}`;

    await mkdir(path.dirname(targetPath), { recursive: true });
    await writeFile(targetPath, page, "utf8");
    console.log(`synced: ${targetPath}`);
  }
}
