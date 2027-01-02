---
title: Publish an official Actor for your API
sidebar_label: Publish your API
description: Publish your company's API, dataset, or service as an official Actor in Apify Store. Follow the steps, keep your API key secret, and charge per event.
sidebar_position: 1.5
slug: /actors/publishing/publish-your-api
---

This page is for companies that already sell an API, a dataset, or a service and want to offer it in [Apify Store](https://apify.com/store) under their own name. You build an Actor that calls your API with your key. Users run it from Apify Store, Apify Console, the Apify API, and integrations, and AI agents run it through the [Apify MCP server](/mcp). The Apify platform hosts the Actor, bills users, and pays you out. After a review by the Apify partner team, your Actor can join the official vendor program.

If the Actor itself is your product, start with [Publish Actors](/actors/publishing) instead. Both paths publish to Apify Store under the same [Store Publishing Terms](/legal/store-publishing-terms-and-conditions).

Each step below gives a short summary and links to the page that covers it in full. The technical FAQ at the end covers API keys, user identity, failed calls, and terms.

## Create your organization

Create an organization for your company and publish from it. The organization's username becomes your public URL in Apify Store, so pick your company or product name.

- [Organization account](/account/collaboration/organization)

## Pick the Actor shape

The shape depends on how your API works:

- _Request and response_, such as search, enrichment, or lookups: build a multi-tenant [Server Actor](/actors/running/server-actors). One run in your account stays ready, answers HTTP requests, and serves many users, so each call returns without a container start.
- _Sessions_, such as browsers, sandboxes, or other resources that outlive a single call: build an Actor that runs per user, where one run is one session. Create the resource when the run starts and close it before the run ends.

Long batch jobs fit an Actor that runs per user in either case. To check whether your Actor fits the multi-tenant model, see [Develop Server Actors](/actors/development/programming-interface/server-actors).

## Build the Actor with your coding agent

Start from a template, or let your coding agent scaffold the Actor from your API docs with [Apify Agent Skills](/agents/skills). The `apify-actorization` skill wraps an existing API or project.

- [Build with AI](/actors/development/quick-start/build-with-ai)

## Keep your API key secret

Store your API key as a secret environment variable on the Actor, so users run it without an account or key with you. The Apify platform encrypts secret values, redacts them from run logs, and never shows them on the Actor's public page.

Environment variables belong to an Actor version, and each build keeps the values it started with. Set the key on every version you build, and create a new build after you rotate it. Never write the key itself into `.actor/actor.json`. If you deploy with the Apify CLI, reference a CLI secret there instead. Variables in `.actor/actor.json` override the ones set in Apify Console.

- [Environment variables](/actors/development/programming-interface/environment-variables)
- [Environment variables in the Apify CLI](/cli/docs/vars)

## Define inputs and outputs

Clear input fields and an output schema help users and AI agents call your Actor correctly. Name fields after the parameters in your own API docs.

- [Input schema](/actors/development/actor-definition/input-schema)
- [Output schema](/actors/development/actor-definition/output-schema)

## Set pay-per-event pricing

With pay-per-event pricing, users pay for each event your Actor charges. Define events that match the units of your own price list, such as a search, a result, or an enrichment. Charge an event when your API does billable work, and make each charge visible to the user as a result or a status message.

Users on the Apify free plan earn you nothing, but their runs still call your API. You can limit features or usage for them, provided you state the limits in your README and input schema and exit with a clear status message.

- [Pay-per-event pricing](/actors/monetize/pay-per-event)
- [Monetize multi-tenant Server Actors](/actors/monetize/server-actors)
- [Handle free users](/actors/monetize#handle-free-users)

## Write the README

The README is your page in Apify Store, and search engines and AI agents both read it. Describe your endpoints, inputs, outputs, pricing, and a support contact. Add example tasks for common use cases.

- [Create an Actor README](/actors/publishing/actor-readme)
- [Publish your Actor task](/actors/publishing/publish-task)

## Test, publish, and set up payouts

Keep the Actor private until runs, errors, and charges look right. Then publish it, check the listing requirements, and complete your payout details.

- [Publish your Actor](/actors/publishing/publish)
- [Get your Actor listed in Apify Store](/actors/publishing/listing)
- [Manage payouts](/actors/monetize/monthly-payouts)

## Request the official review

To join the official vendor program, send your Actor's URL to the Apify partner team at [partners@apify.com](mailto:partners@apify.com). The team reviews the organization, the build, and the listing.

<!-- TODO: link https://apify.com/partners/vendors once the vendor page is live. -->

## Frequently asked questions

Answers to the technical questions vendors ask before they publish.

### Accounts and API keys for users

Users don't need an account or a key with you. Your key stays in the Actor as a secret, as described in [Keep your API key secret](#keep-your-api-key-secret), and users pay Apify for the events your Actor charges.

### Tell users apart in your API

Every user runs your Actor on your one API key, so your API can't tell users apart by the key alone. That's fine when each call stands on its own. If your API keeps state between calls, such as a browser session or a sandbox, do one of the following:

- Close the resource before the run ends, and save what the user needs to the run's storage.
- Pass the user's Apify ID to your backend, and check it before any call that reads or changes something created earlier. In a standard Actor, read it from the `APIFY_USER_ID` environment variable. In a multi-tenant Server Actor, `APIFY_USER_ID` is your own ID, so read the `X-Apify-User-ID` request header instead.

For the header and what each tenancy exposes, see [Identify the user](/actors/development/programming-interface/server-actors#identify-the-user).

<!-- TODO(product): document how a vendor backend can verify that a request comes from a real Apify run and user. -->
<!-- TODO(product): confirm that users can't override APIFY_USER_ID or X-Apify-User-ID on a public Actor. -->
<!-- TODO(product): document the user ID for organization accounts, and whether vendors may store a global user ID (privacy review). -->

### One Actor or more

Start with one Actor that covers your most-used endpoints, with the endpoint as an input field. Split into separate Actors when endpoints serve different audiences or need different pricing events.

### Failed calls to your API

You decide when your code charges an event. For inputs that look valid but fail, follow [Charge for invalid input](/actors/monetize/pay-per-event#charge-for-invalid-input). Return an error item with a clear message rather than failing the whole run.

<!-- TODO(product): settle one rule for failed and refunded vendor API calls before this page leaves draft. -->

### Payouts

Apify bills users and pays you out after you complete your billing details, choose a payment method, and verify your identity. For timing and methods, see [Manage payouts](/actors/monetize/monthly-payouts).

### Links to your website and OAuth pages

The Store Publishing Terms don't allow an Actor or its README to link to or promote products and services outside the Apify platform unless Apify agrees in writing. Talk to the partner team before you add such links. To let users connect their own accounts with your service, accept an [MCP connector](/integrations/mcp-connectors/use-in-actors) as input: each user picks a connector they authorized, and your Actor calls your service through it.

### Your own terms for users

The [Standard Actor Contract](/legal/standard-actor-contract) governs how users use your Actor by default. You can replace it with your own end-user terms. The [Store Publishing Terms](/legal/store-publishing-terms-and-conditions) set the conditions and require you to notify Apify first.

### Where your code lives

Your code stays in your own repository, which can be private or open source. You can [deploy](/actors/development/deployment) from Git or with the Apify CLI, and you can hide the source files on the Actor's public page.
