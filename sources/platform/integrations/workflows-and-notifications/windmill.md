---
title: Windmill integration
description: Use Windmill to run Apify Actors and tasks, react to events via webhooks or polling, and move data between Apify and other services using scripts.
sidebar_label: Windmill
slug: /integrations/windmill
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { GetApiTokenHint } from '@site/src/components/ApiToken';

[Windmill](https://www.windmill.dev/) is an open-source automation platform for building scripts and flows that connect your tools and data. With the Apify integration for Windmill, you can run Actors and tasks, scrape websites, extract data from storage, and trigger workflows based on Apify events.

This guide shows you how to install the Apify package, set up authentication, and create automated workflows that integrate with Apify.

<ThirdPartyDisclaimer />

## Prerequisites

Before you begin, make sure you have:

- An [Apify account](https://console.apify.com/)
- A [Windmill instance](https://www.windmill.dev/docs/getting_started/how_to_use_windmill) (self-hosted or cloud)

## Install the Apify integration

The Apify integration provides scripts, flows, and resources that will be available through the Windmill Hub.

![Apify Hub](../images/windmill-install-hub.png)

### Step 1: Import Apify scripts from Windmill Hub

You can import Apify integration scripts into your flows from the Windmill Hub, regardless of whether you're using Windmill Cloud or a self-hosted instance. The following components will be available:

Scripts (actions):

- Run Actor
- Run Task
- Web Fetch
- Get dataset items
- Get key value store record

Scripts (polling triggers):

- Actor Run Trigger (for polling)
- Task Run Trigger (for polling)

Scripts (webhooks):

- Create Actor Webhook
- Create Task Webhook
- Delete Webhook

Flows:

- Example Actor Webhook Flow

Resource types:

- `apify_api_key` - stores your Apify API token
- `apify_webhook_config` - stores the URL and token of the flow webhook that Apify calls (optional, for webhook-based triggers)
- `apify` - OAuth connection (available only on Windmill Cloud)

### Step 2: Authentication

You can provide the token to scripts via a **Windmill Resource**. Create it either in the **Resources** tab or directly from a script.

#### Option A - Create in the Resources tab

1. Open **Resources** → **New Resource**.
1. Select `apify_api_key` resource type.
1. Name it (for example, `apify_token`) and paste your Apify API token. <GetApiTokenHint />
1. Save, then reference this resource in your scripts/flows.

  ![Apify Auth](../images/windmill-install-auth-resource-tab.png)

#### Option B - Create/bind from a script

1. Open the script in Windmill UI.
1. Add a secret input parameter (for example, `apify_token`).
1. Bind it to the resource you created (or create a new one inline).
1. Use the bound token inside the script to call Apify.

![Apify Auth](../images/windmill-install-auth-script.png)

#### Option C - OAuth authentication

:::note Cloud-only feature

OAuth authentication is only available on Windmill Cloud, not on self-hosted instances.

:::

1. Open **Resources** → **New Resource**.
1. Select `apify` resource type.
1. Select **Connect**.
1. Complete the OAuth flow to authorize Windmill to access your Apify account.
1. Save the resource, then reference it in your scripts/flows just like the API key resource.

![Apify Auth](../images/windmill-install-oauth-resource.png)

## Create your first workflow

Let's create a simple workflow that runs an Actor and fetches its results.

### Step 1: Create a new flow

1. In the Windmill UI, select **New Flow**.
1. Give your flow a descriptive name (for example, "Run Actor and Get Results").

### Step 2: Add the Run Actor script

1. Select **Add Step** and search for "Run Actor".
1. Select the **Run Actor** script.
1. Configure the inputs:

    - **API Key** or **OAuth Token**: Your Apify auth resource. **OAuth Token** is available only on Windmill Cloud.
    - **Actor Source**: Pick from your recently used Actors or from Apify Store.
    - **Actor ID**: Select the Actor you want to run.
    - **JSON Input**: Input for the Actor run (optional). The values you set override the matching fields of the Actor's default input.
    - **Wait For Finish**: Keep the default `true`, so the step waits for the run to finish before the next step reads its results.
    - **Timeout**: Timeout in seconds (optional).
    - **Memory (MB)**: Memory for the run. Defaults to 1024 MB.
    - **Build Tag**: Actor build to run (optional). Defaults to the Actor's default build.

![Apify Flow](../images/windmill-flow-run-actor.png)

### Step 3: Add the Get dataset items script

1. Add another step and search for "Get dataset items".
1. Configure the inputs:

    - **API Key** or **OAuth Token**: Your Apify auth resource.
    - **Enter dataset ID (option 1)**: Pass the `defaultDatasetId` from the **Run Actor** step's output.
    - `limit`: Maximum number of items to return (optional). There's no limit by default.

![Apify Flow](../images/windmill-flow-get-dataset.png)

### Step 4: Test and run

With the flow created and scripts linked we can test and run it.

![Apify Flow](../images/windmill-flow-linked.png)

1. Select **Test** to run the flow with sample data.
1. Review the results and ensure both steps completed successfully.
1. Save and activate your flow.

## Use webhooks to trigger workflows

Windmill provides webhook-based triggers that can automatically start workflows when Apify events occur.

### Step 1: Fork the example flow

1. Search for **Example Actor Webhook Flow** in Windmill hub.
   ![Apify Webhook](../images/windmill-webhook-hub.png)
1. Fork the **Example Actor Webhook Flow**.
   ![Apify Webhook](../images/windmill-webhook-fork.png)
1. Add a trigger of type **Webhook**.
  ![Apify Webhook](../images/windmill-webhook-set-trigger.png)
1. Create a **Webhook-specific Token**.
1. Copy both the **token** and the **webhook URL** to your clipboard. These will be used for creation of the **Webhook Config** resource in the next step.

### Step 2: Configure the webhook creation script

1. In the flow, open the **Create Actor Webhook** step.
1. Create a new **Webhook Config** resource using the saved **token** and **webhook URL** values from previous step.
  ![Apify Webhook](../images/windmill-webhook-config-resource.png)

1. Configure the inputs:
    - **API Key** or **OAuth Token**: Your Apify auth resource.
    - **Apify Webhook Config**: The webhook config resource you created.
    - **Actor Source** and **Actor ID**: The Actor you want to monitor.
    - **Event Types**: The run events that trigger the flow: `ACTOR.RUN.SUCCEEDED`, `ACTOR.RUN.FAILED`, `ACTOR.RUN.TIMED_OUT`, or `ACTOR.RUN.ABORTED`.
      ![Apify Webhook](../images/windmill-webhook-config.png)

1. **IMPORTANT**: Test-run this script to **create the webhook in Apify** for the Actor. The script uses an idempotency key, so running it again with the same settings doesn't create a duplicate webhook.
  ![Apify Webhook](../images/windmill-webhook-create-result.webp)

To trigger the flow on a task's runs instead of an Actor's, replace this step with the **Create Task Webhook** script from Windmill Hub. It takes a **Task ID** instead of the Actor fields.

### Step 3: Adjust the flow logic

1. Replace the default logic in the flow with your desired actions:

    - Example: persist results into a Google Sheet.

1. If needed, use the provided **helper script** to "mold" the webhook payload into the correct shape for the Google Sheets operation.

  ![Apify Webhook](../images/windmill-webhook-process-dataset.png)

### Step 4: Test the flow

1. Deploy the flow so it can be triggered by the webhook.
1. Run the Actor in Apify that the webhook is registered for.
1. Check the **flow runs** in Windmill to verify that the test run was registered and the logic executed.

![Apify Webhook](../images/windmill-webhook-test-runs.png)

## Delete the webhook

1. Fork the **Delete Webhook** script from Windmill Hub.
1. Set your **API Key** or **OAuth Token** resource.
1. Set **Apify Webhook Config** to the webhook config resource you created the webhook with.
1. In **Webhook to Delete**, select the webhook. The list shows only the webhooks that call the URL from your webhook config.
1. Run the script to delete the webhook in Apify.

![Apify Webhook](../images/windmill-webhook-delete.png)

## Available operations

The Apify integration provides several operations you can use in your Windmill workflows.

### Actions

- **Run Actor**: Starts an Actor with optional input and configuration, with the option to wait for completion or run asynchronously. Returns run metadata including dataset ID.
- **Run Task**: Executes a predefined Actor task. Similar to Run Actor but uses task configuration, making this ideal for recurring operations.
- **Web Fetch**: Fetches a single web page, PDF, or file with the [Web Fetch](https://apify.com/apify/web-fetch) Actor and returns its content as Markdown (default), HTML, text, links, or raw content.
- **Get dataset items**: Retrieves items from a dataset. Enter the dataset ID or select a dataset from the list. Supports `offset` and `limit` for pagination, and `fields` and `omit` to pick which fields to return.
- **Get key value store record**: Returns one record from a key-value store. Enter the store ID or select a store, then select the record key.

### Deprecated actions

The following script is deprecated and will be removed in a future release.

- **(Deprecated) Scrape Single URL**: Use the **Web Fetch** script instead.

### Triggers

#### Webhook-based triggers

- **Create Actor Webhook**: Creates an Apify webhook that calls your flow when an Actor run ends with one of the selected statuses.
- **Create Task Webhook**: Creates an Apify webhook that calls your flow when a task run ends with one of the selected statuses.
- **Delete Webhook**: Deletes a webhook that calls the URL from your webhook config.

#### Polling-based triggers

Use these scripts with Windmill's native polling trigger, which runs them on a schedule and keeps their state between runs.

- **Actor Run Trigger (for polling)**: Returns new runs of the selected Actor that ended with one of the selected statuses since the last poll.
- **Task Run Trigger (for polling)**: Returns new runs of the selected task that ended with one of the selected statuses since the last poll.

The first poll returns an empty array and only records the latest run. The same happens after you change the Actor, task, or event types.

## Resources

- [Windmill Documentation](https://www.windmill.dev/docs/)
- [Windmill Local Development](https://www.windmill.dev/docs/advanced/local_development)
- [Apify API reference](/api/v2)
- [Apify Webhooks](/integrations/webhooks)
- [Apify Actors & Tasks](/actors)

## Troubleshooting

If you have any questions or need help, feel free to reach out to us on our [developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
