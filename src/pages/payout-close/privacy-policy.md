---
layout: ../../layouts/BaseLayout.astro
title: "Payout Close Privacy Policy"
description: "Privacy Policy for the Payout Close Shopify app."
---

# Payout Close Privacy Policy

**Effective date:** December 21, 2026  
**Last updated:** December 31, 2026

This Privacy Policy explains how Erythreia ("Payout Close", "we", "us", or "our") processes information when a merchant installs, uses, or requests support for the Payout Close Shopify app.

## 1. What Payout Close does

Payout Close is a read-only Shopify app that helps merchants reconcile Shopify Payments payouts, review exceptions, and generate downloadable reconciliation files.

## 2. Information we process

### 2.1 Shopify account and session information

To authenticate the merchant and operate the embedded app, we process:

- Shopify shop identifiers and the shop's `myshopify.com` domain
- app installation, scope-change, uninstall, and mandatory compliance webhook events
- shop and app identifiers, subscription status and plan information from Shopify to check access to Pro
- encrypted app session records and the access credentials Shopify issues to the app

### 2.2 Payout and transaction information

To provide the reconciliation workflow, we process information made available through the Shopify APIs, including:

- Shopify Payments account status
- payout identifiers, statuses, dates, currencies, gross amounts, fees, net amounts, summaries, and external trace identifiers
- balance transaction identifiers, dates, types, source types, amounts, fees, net amounts, adjustment reasons, currencies, and payout associations
- associated order identifiers and order names when Shopify returns them
- refund and transaction relationships needed to identify payout-linked and not-yet-linked items

Payout Close is designed not to request customer names, customer email addresses, phone numbers, or billing and shipping addresses.

### 2.3 Operational metrics

We count app openings, loading and export results, monthly workbook availability by plan, clicks on the link to view plans, and workbook generation results. For qualifying Close Packs we also record the first and most recent UTC day of generation. These counters use a one-way HMAC-derived shop identifier. They do not contain the raw shop domain, merchant email, customer data, payout values, currencies, order data, transaction contents, or downloaded files.

### 2.4 Support information

If you contact support, we process the email address and information you choose to provide. Please do not send passwords, secrets, customer personal data, complete financial files, or unredacted screenshots.

### 2.5 Public website information

The public Payout Close website is hosted by Cloudflare. Cloudflare may process standard network and security information, such as IP addresses, request metadata, and browser information, according to its service settings and policies. The site does not use advertising trackers.

## 3. How we use information

We use information only to:

- authenticate merchants and maintain app sessions
- retrieve and reconcile Shopify Payments payout data
- explain reconciliation exceptions and pending items
- generate the Close Pack and individual export files requested by the merchant
- provide merchant-requested support
- check access to Pro, measure use of app features and investigate failures
- protect the service and comply with Shopify platform, security, privacy, and legal requirements

We do not sell personal data, use merchant data for unrelated advertising, or build cross-merchant customer profiles.

## 4. Generated files

Bank amounts you enter in a downloaded workbook stay in your copy. Payout Close does not receive them.

The Close Pack, individual exports and monthly workbooks are generated in memory in response to a merchant request. Payout Close does not persist the contents of those generated files after delivering the response.

The files may contain financial and order-reference information from the merchant's Shopify store. Merchants are responsible for storing, sharing, and using downloaded files securely.

## 5. Service providers

We use a limited number of service providers to operate Payout Close:

- **Shopify** provides the commerce platform, authentication, and APIs.
- **Cloudflare** provides application hosting, database infrastructure, security services, and public-site hosting.
- **Proton** provides the support email service.

We may also disclose information when required by law or when reasonably necessary to protect the rights, security, or integrity of Payout Close, merchants, customers, Shopify, or others.

## 6. Retention and deletion

- App session records are retained while needed to operate the app. We delete sessions when Shopify notifies us that the app was uninstalled or that the shop must be redacted.
- Pseudonymous operational metrics are deleted when Shopify sends a shop-redaction request.
- Generated payout files are not persistently stored by Payout Close after delivery.
- Support correspondence is retained only as long as reasonably necessary to resolve the request, maintain an appropriate support record, or meet legal obligations.
- Provider security and request logs are retained according to the applicable provider settings and policies.

## 7. Security

We use safeguards designed to reduce unauthorized access, alteration, disclosure, or loss. These include encrypted transport, least-privilege access, Shopify IP allowlist enforcement, and application-layer encryption of stored app sessions using AES-256-GCM. Session lookup identifiers are derived using HMAC so raw session and shop identifiers are not used as database keys.

No system can be guaranteed completely secure. Merchants should avoid sending sensitive data to support unless it is specifically requested and appropriately redacted.

## 8. International processing

Shopify, Cloudflare, Proton, and their subprocessors may process information in countries other than the merchant's country. Where required, the relevant provider or contractual safeguards apply to those transfers.

## 9. Merchant choices and privacy requests

A merchant can stop future app processing by uninstalling Payout Close. Shopify also routes mandatory customer-data and shop-redaction requests to the app where applicable.

For a privacy question or request, contact **erythreia@proton.me**. We may need to verify the requester and the relevant shop before acting.

## 10. Changes to this policy

We may update this Privacy Policy when the product, providers, or legal requirements change. The "Last updated" date will identify the current version.

## 11. Contact

Erythreia  
**erythreia@proton.me**
