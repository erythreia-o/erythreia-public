---
layout: ../../layouts/BaseLayout.astro
title: "Payout Close Data Handling Summary"
description: "A concise data-handling summary for merchants using Payout Close."
---

# Payout Close Data Handling Summary

**Last updated:** December 31, 2026

This summary explains the data practices most relevant to merchants using Payout Close. The [Privacy Policy](/payout-close/privacy-policy/) provides the complete notice.

## Data used to provide the app

Payout Close processes only the Shopify data needed to authenticate the merchant, reconcile Shopify Payments payouts, explain exceptions, and generate requested exports. This includes shop identifiers, app sessions, payout and balance-transaction data, and associated order identifiers and names when Shopify returns them.

Payout Close is designed not to request customer names, customer email addresses, phone numbers, or billing and shipping addresses.

## How data is used

Data is used to:

- operate the embedded Shopify app
- match payouts with their contributing transactions
- identify exceptions and pending items
- generate the Close Pack and individual exports
- verify Pro access with Shopify and generate monthly workbooks on request
- count loading and export results, workbook availability and clicks to view plans under a pseudonymous shop identifier
- provide support and meet Shopify compliance requirements

Merchant data is not sold, used for unrelated advertising, or used to profile customers across stores.

## Storage

- App sessions are encrypted before storage.
- Operational metrics use a one-way HMAC-derived shop identifier and contain no financial values or raw transaction contents.
- Bank amounts you enter in Excel stay in your copy of the workbook.
- Close Packs, individual exports and monthly workbooks are generated on demand and are not persistently stored by Payout Close after delivery.
- The app does not maintain a separate copy of the merchant's orders, payouts, or customer database.

## Providers

Payout Close relies on Shopify for authentication and APIs, Cloudflare for hosting and database infrastructure, and Proton for support email.

## Merchant responsibility

Downloaded files may contain the merchant's financial and order-reference information. Merchants are responsible for reviewing them and storing or sharing them securely. Payout Close provides reconciliation evidence, not accounting, tax, or legal advice.

## Contact

For a data-handling question, contact **erythreia@proton.me**. Do not send customer personal data, passwords, secrets, or complete financial files by email unless support specifically requests a narrowly scoped, redacted item.
