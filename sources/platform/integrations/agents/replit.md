---
title: Replit integration
description: Connect Apify to Replit to run Actors from apps built with Replit Agent, then read the scraped results from datasets and key-value stores.
sidebar_label: Replit
slug: /integrations/replit
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateApiTokenLink } from '@site/src/components/ApiToken';

[Replit](https://replit.com) is a browser-based platform where Replit Agent builds and deploys apps from a prompt. The Apify connector, built and maintained by Replit, stores your Apify API token and lets those apps call the Apify API, so an app can run [Actors](https://apify.com/store) and display the results.

Once you connect Apify, the apps that use the connection can:

- Run Actors to scrape websites and automate browser workflows.
- Track an Actor run until it finishes.
- Read results from [datasets](/storage/dataset) and [key-value stores](/storage/key-value-store).
- List recent Actor runs and their datasets.

<ThirdPartyDisclaimer />

## Prerequisites

Before you connect the two platforms, you need:

- _An Apify account_ - If you don't have one, [sign up here](https://console.apify.com/sign-up).
- _Apify API token_ - <CreateApiTokenLink /> To restrict the token, see [expiration](/account/api-tokens#expiration) and [limited permissions](/account/api-tokens/limited-permissions).
- _A Replit account_ - The Apify connector is available on all Replit plans, including Free.

## Connect Apify to Replit

The connection belongs to your Replit account, not to a single app, so you add it once and reuse it across your apps.

1. In Replit, go to [**Settings > Integrations**](https://replit.com/settings/integrations) and open **All integrations**.
1. Search for `Apify` and select **Connect**.
1. Paste your Apify API token into the **API key** field and confirm.

You can also add the connection from inside an app: open **Connectors** in the Project Editor sidebar, select **Add new integration**, and search for `Apify`.

In a team workspace, you can share the connection with the other members. Everyone who uses a shared connection runs Actors with the same token, so all usage lands on one Apify account.

## Build a feature that runs an Actor

Describe the feature to Replit Agent and name the Actor you want to run. Agent uses the connection to generate the API calls, the state handling, and the UI that renders the dataset.

Actors that pair well with a Replit app include:

- [Google Maps Scraper](https://apify.com/compass/crawler-google-places) for lead lists built from business listings.
- [Instagram Profile Scraper](https://apify.com/apify/instagram-profile-scraper) and [TikTok Scraper](https://apify.com/clockworks/tiktok-scraper) for social monitoring feeds.
- [E-commerce Scraping Tool](https://apify.com/apify/e-commerce-scraping-tool) for price tracking dashboards.
- [Website Content Crawler](https://apify.com/apify/website-content-crawler) and [Google Search Results Scraper](https://apify.com/apify/google-search-scraper) for research and summarization pages.

Example prompts:

```prompt title="Build a local lead finder"
Use Apify to build a page where I enter a city and a business type, run the Google Maps Scraper Actor with a limit of 10 places, and show the results in a table.
```

```prompt title="Build a competitor price tracker"
Use Apify to build a dashboard that runs the E-commerce Scraping Tool Actor on a list of competitor product URLs every day and charts the price history.
```

Runs started through the connector bill against your Apify plan, and the cost of each run stays visible in Apify Console. Replit doesn't handle Apify billing.

## Handle long-running Actor runs

Actor runs take anywhere from seconds to minutes, and the Apify API rate-limits both run creation and dataset reads. That shapes how you prompt.

For a long run, ask Replit Agent to start the run, poll the run status at a slow interval until it finishes, and only then read the dataset. For a short job, [Run Actor synchronously and get dataset items](/api/v2/actor-run-sync-get-dataset-items-post) starts the run and returns the dataset in one call. The run has to finish within 300 seconds, or the endpoint returns `408 Request Timeout`.

## Limitations

Two constraints are worth knowing before you design around the connector:

- Tokens aren't rotated automatically. When you [rotate a token](/account/api-tokens#rotation) in Apify Console, update the Replit connection with the new one. Requests fail until you do.
- Per-end-user Apify login isn't supported. Each connection represents a single Apify account, shared across every app that uses it, so all usage lands on that one account.

## Manage the connection

Review the connection in [**Settings > Integrations**](https://replit.com/settings/integrations) under **Your integrations**. The list shows the connection's scope, the apps that use it, and its status.

To update the token or disconnect Apify, open **Connectors** in the Project Editor sidebar and select **Manage** next to Apify. Disconnecting removes the credentials from every app that uses the connection, so any app feature that calls Apify stops working until you connect again.

Disconnecting in Replit doesn't revoke the token in Apify. To cut off access entirely, delete the token in [**Settings > API & Integrations**](https://console.apify.com/settings/integrations) as well.

## Troubleshooting

Most problems come down to the token, the connection, or Apify's rate limits.

### Authentication errors

- _Check the token is still valid_ - If the token [expired](/account/api-tokens#expiration), or you deleted or rotated it in Apify Console, the connection keeps sending the old one. Create a new token and update the connection in Replit.
- _Check the token's permissions_ - A token with [limited permissions](/account/api-tokens/limited-permissions) can't reach an Actor or storage outside its scope. Use a token that covers what the app runs and reads.

### Rate-limited requests

- _Back off on `429`_ - A `429` response means the Apify API is [rate-limiting](/api/v2#rate-limiting) your account. Ask Replit Agent to retry with exponential backoff rather than re-sending at a fixed interval, otherwise the app stays throttled.
- _Slow the polling down_ - Polling a long run too often burns the same rate limit the run itself needs. See [Handle long-running Actor runs](#handle-long-running-actor-runs).

### Connection not available

- _Reconnect when prompted_ - When a connection stops working, Replit shows a reconnection alert in the Project Editor. Select the alert and enter a valid token.
- _Check the connection's scope_ - Agent can only use a connection you own or one shared with you. Check **Your integrations** in [**Settings > Integrations**](https://replit.com/settings/integrations).

### Actor run failures

- _Check the run logs_ - Open the run in [Apify Console](https://console.apify.com/) to see why it failed.
- _Check the Actor's input_ - An Actor rejects a run when required input is missing or malformed. Compare what the app sends against the Actor's input schema in Apify Store.

## Resources

- [Replit integrations](https://docs.replit.com/replitai/integrations)
- [Managing connectors in Replit](https://docs.replit.com/replitai/managing-connectors)
- [Apify API token](/account/api-tokens)
