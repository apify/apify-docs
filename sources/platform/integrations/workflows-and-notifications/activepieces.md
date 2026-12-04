---
title: Activepieces integration
description: Connect Apify Actors with Activepieces to build automated flows that trigger on run events, retrieve data from storage, and start Actors from any trigger.
sidebar_label: Activepieces
slug: /integrations/activepieces
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { GetApiTokenHint } from '@site/src/components/ApiToken';

[Activepieces](https://www.activepieces.com) is an open-source automation platform that lets you build workflows to connect apps and automate tasks without writing code. With the Apify piece, you can connect your Apify Actors and tasks to other services, build data pipelines, and react to scraping results in real time.

This guide shows you how to integrate Apify with Activepieces to build automated workflows. You'll learn how to:

- Connect your Apify account in Activepieces
- Use triggers that react to Apify Actor and task runs
- Use actions that run Actors or tasks and read data from Apify storage

An Activepieces flow consists of three key parts:

- A _trigger_ that starts the workflow
- Optional _steps_ that transform or query data
- One or more _actions_ that execute when the flow runs

The Apify piece lets you trigger flows when an Actor or task run finishes, start Actor or task runs from any other trigger, or retrieve data from datasets and key-value stores.

<ThirdPartyDisclaimer />

## Prerequisites

Before using the Apify piece in Activepieces, you need:

- An [Apify account](https://console.apify.com/)
- An [Activepieces account](https://www.activepieces.com/) or self-hosted instance
- An Apify [API key](/integrations/api#api-token) with access to the Actors, tasks, and storages you want to use

## Connect Apify with Activepieces

To connect your Apify account to Activepieces:

1. In Activepieces, open the **Connections** section.
1. Select **+ New Connection**.
1. Search for and select the Apify piece.
1. Enter your Apify API token in the **API Key** field. <GetApiTokenHint />
1. Save the connection.

![Apify API key setup](../images/activepieces/api-token.png)

## Create a flow with the Apify piece

### Create a new flow

To create a flow that starts when an Apify event occurs:

1. In Activepieces, go to your **Flows** page.
1. Select **+ New Flow**.
1. Choose a trigger:
   - To react to Apify runs, use one of the Apify triggers (described below).
   - Or start with any other trigger (for example, a webhook or a schedule) and add Apify as an action later.

![Select Apify trigger](../images/activepieces/select-trigger.png)

### Add an Apify trigger

To start a flow based on Apify activity:

1. For the first step, search for Apify in the trigger list.
1. Choose a trigger:
   - **Watch Actor Runs**
   - **Watch Task Runs**
1. Configure the trigger:
   - Select your Apify connection (API key).
   - Choose which Actor or task to watch.
   - In **Statuses**, select which run statuses fire the trigger. By default, all four are selected: **Aborted**, **Failed**, **Succeeded**, and **Timed Out**.
1. Save the trigger.

![Configure Apify trigger](../images/activepieces/trigger-example.png)

When enabled, the trigger creates a webhook in your Apify account that sends events to Activepieces whenever the selected Actor or task run finishes with the specified statuses.

### Add an Apify action

To use Apify as an action in your flow:

1. Add a new step in your flow.
1. Search for and select Apify.
1. Choose an action:
   - **Run Actor**: Starts an Actor run.
   - **Run Task**: Starts an Actor task run.
   - **Get Dataset Items**: Reads items from a dataset.
   - **Get Key-Value Store Record**: Reads a record from a key-value store.
   - **Scrape Single URL**: Uses a pre-configured Website Content Crawler Actor to scrape a single page.
   - **Custom API Call**: Sends a request to any Apify API endpoint.
1. Select your Apify connection.
1. Configure the action parameters.

![Select Apify action](../images/activepieces/select-action.png)

For example, when using **Run Actor**, you'll configure:

- **Actor Source** (**Recently Used** or **Apify Store**)
- **Actor** (the specific Actor to run)
- **Input JSON** (the input the Actor gets)
- **Wait for Finish**
- Optional **Build**, **Memory**, and **Timeout** settings

![Configure Apify Run Actor action](../images/activepieces/run-actor-example.png)

## Available triggers and actions

### Triggers

- **Watch Actor Runs** triggers a flow on Apify Actor run events. You can:
  - Choose the **Actor Source** (**Recently Used** or **Apify Store**).
  - Select a specific **Actor**.
  - Choose which **Statuses** start the flow.

- **Watch Task Runs** triggers a flow on Apify task run events. You can:
  - Select an Apify **Task**.
  - Choose which **Statuses** start the flow.

Both triggers create and manage Apify webhooks automatically when you enable or disable the trigger in Activepieces.

### Actions

- **Run Actor** starts a specified Actor with customizable parameters:
  - **Actor Source** (**Recently Used** or **Apify Store**)
  - **Actor**
  - **Input JSON**: The JSON input the Actor gets. It's prefilled with the example values from the Actor's input schema when available.
  - **Build**, **Memory**, **Timeout** (in seconds)
  - **Wait for Finish** (on by default):
    - If enabled, returns the run details and dataset items (if available).
    - If disabled, returns the run details immediately without waiting for completion.

- **Run Task** executes a specified Apify task with:
  - **Task**
  - **Override Input JSON**: Fields here replace the same fields in the task's saved input.
  - **Build**, **Memory**, **Timeout** (in seconds)
  - **Wait for Finish** behavior similar to **Run Actor**.

- **Get Dataset Items** retrieves items from an Apify [dataset](/storage/dataset):
  - Choose a **Dataset** from your account.
  - Configure **Offset** and **Limit** to page through items. By default, the action returns the first 50 items.
  - Returns the dataset items, their count, the total number of items in the dataset, and the dataset ID.

- **Scrape Single URL** runs a Website Content Crawler Actor for a specified website and returns its content:
  - Accepts a **URL** to scrape. It must start with `http://` or `https://`.
  - Lets you choose a **Crawler Type**: **Raw HTTP** (default, fastest, doesn't render JavaScript), **Adaptive**, or **Firefox**. **Adaptive** and **Firefox** render JavaScript, and **Firefox** is the least likely to be blocked.
  - Returns the page's `url`, `markdown`, and `html`. The action fails if the run doesn't succeed or returns no content.

- **Get Key-Value Store Record** retrieves a value from an Apify [key-value store](/storage/key-value-store):
  - Select a **Key-Value Store**.
  - Select a **Record Key** from that store.
  - Returns the value as JSON, text, or a file reference, depending on its type.

- **Custom API Call** sends a request to any [Apify API](/api/v2) endpoint. Enter a full URL or a path relative to `https://api.apify.com/v2`, for example `/acts`. The action authenticates with your connection's API key.

## Troubleshooting

- Ensure your Apify API key is valid, has not expired, and has permission to access the Actors, tasks, and storages you're using.
- If a dropdown in the Apify piece is empty or disabled (Actors, tasks, datasets, stores, keys), check that your connection is configured and selected.
- When using **Input JSON** or **Override Input JSON**, make sure it matches the expected schema for the Actor or task.
- If a trigger does not fire:
  - Verify that the corresponding Apify webhook was created (in Apify Console).
  - Check that the run statuses you selected match the actual run status (for example, `SUCCEEDED` or `FAILED`).

If you have any questions or need help, feel free to reach out to us through our [developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
