---
title: Build a whitelabel integration
sidebar_label: Whitelabel integration
description: Build Apify into your product so your users can run Actors without an Apify account. Learn how runs, billing, and limits work, and what to set up first.
sidebar_position: 1
slug: /integrations/whitelabel
---

_Whitelabel access_ lets you build Apify into your own product. The people who use your product can run Apify Actors without knowing about Apify or having an Apify account. For example, an AI agent platform can let its users pull Instagram data into their agents, while the platform runs Apify Actors in the background.

## How whitelabel access works

A whitelabel integration involves three parties:

- You build a product, such as an AI agent platform or an automation tool, and integrate it with Apify. Your backend starts every Actor run under your Apify account, using your API token.
- Your users are the people or companies who use your product. They choose what to run in your product's interface. They don't have Apify accounts and never interact with Apify directly.
- Apify runs the Actors and bills your account for all runs.

When one of your users needs data, your product starts an Actor run under your Apify account and passes the results back to the user. You decide how to charge your users for their usage, for example as part of a subscription or per request.

```mermaid
flowchart LR
    accTitle: How whitelabel access works
    accDescr: Your users request data from your product. Your product starts Actor runs in your Apify account with your API token and passes the results back to your users. Apify bills you for all runs, and you charge your users for usage.

    users["Your users<br/>(no Apify account)"]

    subgraph you["You (integration developer)"]
        product["Your product<br/>(backend + API token)"]
    end

    subgraph apify["Apify"]
        runs["Actor runs<br/>in your Apify account"]
    end

    users -- "Request data" --> product
    product -- "Start runs" --> runs
    runs -- "Results" --> product
    product -- "Results" --> users

    runs -. "Bill you for all runs" .-> product
    product -. "Charge for usage" .-> users
```

This differs from [direct user billing](/integrations/integrate#direct-user-billing), where each of your users connects their own Apify account, runs Actors under that account, and pays Apify directly.

Because all runs happen under your account, you're responsible for keeping your users' data separate, knowing which user started each run, and covering the cost. The rest of this page covers what to set up, in order.

To discuss a partnership or pricing for your volume, contact [integrations@apify.com](mailto:integrations@apify.com).

## Secure your account

Every Actor your users start runs under your Apify account. Before you open Actor runs to your users, follow [Run Actors with restricted access](/actors/running/restricted-access) to keep their run data private and limit what each Actor can reach in your account.

## Identify your platform

Send the `x-apify-integration-platform` header with your platform name on every API request. If you have more than one Apify app, also send `x-apify-integration-app-id`. Apify uses these headers to monitor and support your integration. See [Monitor and track in the integration guide](/integrations/integrate#monitor-and-track).

## Attribute runs to your users

Apify doesn't know which of your users started a run, so keep that mapping in your own system:

1. When a user starts an Actor, store the run `id` from the API response together with your user's ID.
1. To find out when the run finishes without polling, add an [ad-hoc webhook](/integrations/webhooks/ad-hoc-webhooks) when you start the run, pointing to your backend.
1. When the run finishes, look up the user by the run ID, then read the results and the cost of the run. See [Pass costs on to your users](#pass-costs-on-to-your-users).

## Pass costs on to your users

Apify bills all runs to your account. Before you offer an Actor to your users, check its [pricing model](/actors/store#pricing-models), because it decides which cost fields you get. To charge your users for what they use, read the cost of each finished run from the response of the [Get Actor run](/api/v2/actor-run-get) endpoint:

- `usageTotalUsd` is the final cost of the run in USD, with all discounts of your plan applied. It stays accurate even if your plan changes later. For pay-per-event Actors, it's the sum of the charged events, plus platform usage if the Actor charges it separately. For pay-per-usage Actors, it's the platform usage. The value can still change after the run finishes, while Apify accounts for the last charged events.
- `eventUsage` breaks down the cost of a pay-per-event run by event type, which you can show to your users.

Don't charge your users based on `usageUsd`. It breaks platform usage down by service, but Apify calculates it from your current plan, which might differ from the plan you had during the run.

The sum of `usageTotalUsd` over a billing period won't exactly match your Apify invoice.

To limit what a single run can cost, set `maxTotalChargeUsd` when you start it, for example based on the user's remaining budget in your product. The run stops when it reaches the limit.

## Plan for limits

All your users share the limits of your Apify account:

- Concurrent runs: Your plan sets the maximum number of Actor runs at the same time. See [Apify platform limits](/account/limits#apify-platform-limits).
- API rate limits: Apify limits requests per Apify account and per resource. See [Rate limiting](/api/v2#rate-limiting).
- Usage limits: You can set usage limits in the **Limits** tab of **Billing** in Apify Console to protect your account from unexpected usage. See [Billing limits](/account/billing#limits).

To raise the limits on a paid plan, [contact support](https://apify.com/contact).
