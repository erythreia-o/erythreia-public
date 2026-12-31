---
layout: ../../layouts/BaseLayout.astro
title: "Payout Close Data Retention Notice"
description: "Data retention information for merchants using Payout Close."
---

# Payout Close Data Retention Notice

**Last updated:** December 31, 2026

Payout Close keeps information only for as long as it is needed to operate the app, provide support, protect the service, or meet legal and Shopify platform requirements.

## App sessions

Encrypted app session records are retained while they are needed to authenticate the merchant and operate Payout Close. We delete sessions when Shopify notifies us that the app was uninstalled or that the shop must be redacted.

## Operational metrics

Payout Close stores limited event counters under a one-way HMAC-derived shop identifier. These include workbook availability by plan, clicks to view plans and export results. For qualifying Close Packs we record the first and most recent UTC day of generation. The counters contain no raw shop domain, merchant email, customer data, payout values, currencies, order data, transaction contents, or downloaded files. We delete these counters when Shopify sends a shop-redaction request.

## Generated files

Close Packs, individual exports and monthly workbooks are created in memory on demand. Payout Close does not persist their contents after delivering the response to the merchant.

## Support correspondence

Support emails and related records are retained only as long as reasonably necessary to resolve the request, preserve an appropriate support history, protect the service, or meet legal obligations. Merchants should avoid sending unnecessary sensitive information.

## Provider logs

Cloudflare and other service providers may retain security, request, and operational logs according to their service settings and policies.

## Requests

For a retention or deletion question, contact **erythreia@proton.me** and identify the relevant `myshopify.com` domain. Do not include passwords, secrets, customer personal data, or complete financial files.
