---
title: Pipedream integration
description: Connect Apify with Pipedream to automate workflows by running Actors, scraping single pages, managing storage, and reacting to Actor or task run events.
sidebar_label: Pipedream
slug: /integrations/pipedream
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateApiTokenLink } from '@site/src/components/ApiToken';

[Pipedream](https://pipedream.com/) is a workflow automation platform for developers. With the [Apify integration for Pipedream](https://pipedream.com/apps/apify), you can run Actors, manage datasets and key-value stores, and trigger workflows when Actor or task runs finish.

<ThirdPartyDisclaimer />

:::caution Pipedream Workflows is shutting down

Pipedream is shutting down Workflows on March 31, 2027. Existing workflows keep running until then, but Pipedream no longer accepts new Workflows sign-ups. Pipedream Connect, including its MCP servers, is not affected. For details, see [Pipedream's announcement](https://pipedream.com/docs/workflows).

:::

## Prerequisites

Before you begin, make sure you have:

- An [Apify account](https://console.apify.com/?utm_source=pipedream&utm_medium=integrations)
- A [Pipedream account](https://pipedream.com/)

## Connect Apify with Pipedream

1. Log into your Pipedream account and [create a new workflow](https://pipedream.com/docs/workflows/quickstart).
1. [Add an Apify step](https://pipedream.com/docs/workflows/building-workflows/actions) (trigger or action) to your workflow. Select one of two Apify apps:

    ![Selecting the Apify app in Pipedream](../images/pipedream/pipedream-select-app.webp)

    - **Apify** - Authenticate with a token. <CreateApiTokenLink />
    - **Apify (OAuth)** - Authorize access to your Apify account via OAuth.
1. Follow the prompts to authenticate your account.

    See Pipedream's [connected accounts documentation](https://pipedream.com/docs/apps/connected-accounts).
1. After connecting, you can use any Apify trigger or action in your workflows.

## Use Apify as a trigger

[Triggers](https://pipedream.com/docs/workflows/building-workflows/triggers) start your Pipedream workflow automatically when an event occurs in Apify.

1. [Create a new workflow](https://pipedream.com/docs/workflows/quickstart) in Pipedream.
1. Select **Add Trigger** and search for **Apify**.
1. Select the trigger you want to use, e.g. **New Finished Actor Run (Instant)**.
1. Configure the trigger by selecting the Actor or task to monitor. Leave **Trigger on run states** empty to fire on every terminal state (**Succeeded**, **Failed**, **Timed out**, and **Aborted**), or pick the states you care about.

    ![Configuring an Apify trigger in Pipedream](../images/pipedream/pipedream-trigger.webp)
1. Add subsequent steps to process the output.

## Use Apify as an action

[Actions](https://pipedream.com/docs/workflows/building-workflows/actions) let you perform Apify operations as part of a workflow. For example, you can run an Actor and then retrieve its dataset items.

1. [Create a new workflow](https://pipedream.com/docs/workflows/quickstart) in Pipedream with any trigger.
1. Click **+** to add a step and search for **Apify**.
1. Select the action you want to use, e.g. **Run Actor**.
1. Configure the action parameters:
    - Set **Search Actors from** to **Apify Store Actors** or **Recently used Actors**, then pick the Actor.
    - Fill in the Actor's input fields, which are generated from the Actor's input schema. Actors without an input schema get a single **Properties** field that accepts raw JSON.
    - Leave **Wait for finish** set to `true` (the default) to wait for the run, or set it to `false` to start the run and continue immediately.
    - With `true`, the step returns the run and the key-value store record named by **Output Record Key** (`OUTPUT` by default), and fails if the run doesn't succeed. It does not return dataset items.
    - Set optional fields as needed: **Build** (a build tag or build number), **Timeout (seconds)**, **Memory (MB)** (powers of two from 128 MB to 32 GB), **Max Items**, **Max Total Charge USD**, and **Webhook URL**.

    ![Configuring an Apify action in Pipedream](../images/pipedream/pipedream-action.webp)
1. Add a **Get Dataset Items** step to fetch the results. Most Actors write scraped rows to a dataset, not to `OUTPUT`.
1. Add any subsequent steps to process or store the data.

:::caution Building workflows with AI

Pipedream's [Apify app page](https://pipedream.com/apps/apify) can generate a workflow for you with Pipedream's AI builder. Because the Apify connector is schema-driven, the AI builder can consume your Pipedream AI tokens quickly and might not configure required inputs reliably. For predictable results, add the Apify triggers and actions to your workflow directly, as described above.

:::

## Handle long-running Actor runs

Some Actor runs can outlast a single Pipedream step.

- **Run Actor** waits inside the step and can hit the workflow's timeout.
- **Run Task** waits inside the step for up to 720 seconds, or the workflow's timeout if that is shorter. If the run is still going after that, the step fails, and the run keeps going on Apify.

For longer runs, split the work across two workflows:

1. In the first workflow, add **Run Actor** or **Run Task** and set **Wait for finish** to `false`. The step starts the run and returns it immediately.
1. In a second workflow, use the **New Finished Actor Run (Instant)** or **New Finished Task Run (Instant)** trigger for the same Actor or task.
1. Add **Get Dataset Items** after the trigger.

## Handle large Actor output

When **Run Actor** waits for a run, it returns the record named by **Output Record Key** (`OUTPUT` by default) as `output`, next to the run. The connector caps inline output at 256 KB to stay within Pipedream's step output size, so a larger record comes back as a reference object with `recordUrl`, `keyValueStoreId`, and `recordKey`.

To read large output:

- Fetch `recordUrl` in a later step.
- Use **Get Key-Value Store Record** with `keyValueStoreId` and `recordKey`.

If the Actor writes to a dataset, use **Get Dataset Items**.

## Triggers

Both triggers register an Apify webhook when you deploy the workflow and remove it when you disable the workflow.

- **New Finished Actor Run (Instant)** - Emits an event when a run of the selected Actor finishes.
- **New Finished Task Run (Instant)** - Emits an event when a run of the selected task finishes.

Each trigger takes a **Trigger on run states** field listing the terminal run states: **Succeeded**, **Failed**, **Timed out**, and **Aborted**. Leave it empty to fire on all four, which is the default.

## Actions

- **Run Actor** - Runs a selected Actor and, by default, waits for it to finish and returns the run with its `OUTPUT` record. A run that doesn't succeed fails the step. With **Wait for finish** set to `false`, it returns the run right after starting it. Input fields are generated from the Actor's input schema. Optional fields: **Build**, **Timeout (seconds)**, **Memory (MB)**, **Max Items**, **Max Total Charge USD**, **Webhook URL**, and **Output Record Key**.
- **Run Task** - Runs a selected task and, by default, waits up to 720 seconds for it to finish and returns the run, without its output. A run that doesn't succeed, or is still running after 720 seconds, fails the step. Use **Override Input (JSON)** to override fields of the task's saved input for a single run. Fields you leave out keep their saved values, and an empty field uses the saved input. Optional fields: **Build**, **Timeout (seconds)**, and **Memory (MB)**.
- **Scrape Single URL** - Runs [Website Content Crawler](https://apify.com/apify/website-content-crawler) on a specified URL and returns its content as text and Markdown. Use this for extracting content from a single page, e.g. in LLM workflows. **Crawler Type** selects the engine: **Firefox (Headless Browser)** renders JavaScript (the default), **Cheerio (Raw HTTP)** sends raw HTTP requests and renders none, and **Adaptive** switches per page.
- **Get Dataset Items** - Retrieves items from a [dataset](/storage/dataset), specified by ID or name. **Limit** (100 by default; clear it to return all items) and **Offset** page through the items, and **Fields**, **Omit**, and **Clean** shape each item.
- **Get Key-Value Store Record** - Retrieves a record from a [key-value store](/storage/key-value-store). It returns a JSON record as parsed fields, a text record as text, and a large or binary record as a file reference.
- **Set Key-Value Store Record** - Creates or updates a record in a [key-value store](/storage/key-value-store).

## Use Apify with AI agents (MCP)

To use Apify Actors directly with AI agents and MCP-compatible clients, use the [Apify MCP server](/mcp).

Pipedream also hosts an [MCP server for Apify](https://mcp.pipedream.com/app/apify). Because Apify provides its own MCP server, use the Pipedream one only if you want Apify available alongside your other Pipedream apps in a single MCP client.

## Troubleshooting

### The workflow times out before the Actor finishes

**Run Actor** and **Run Task** wait for the run inside the step, so a long run can exceed Pipedream's workflow timeout, and **Run Task** stops waiting after 720 seconds. Set **Wait for finish** to `false` and pick the results up from a second workflow with a trigger. See [Handle long-running Actor runs](#handle-long-running-actor-runs).

### The Actor dropdown is empty

**Search Actors from** defaults to **Recently used Actors**, which is empty on a new Apify account. Switch it to **Apify Store Actors** to browse [Apify Store](https://apify.com/store), or enter an Actor ID or an `owner~actor-name` identifier directly.

### The Actor has no builds yet

An Actor cannot run until it has been built. Open the Actor in [Apify Console](https://console.apify.com/actors?utm_source=pipedream&utm_medium=integrations) and build it, or run `apify push` with the [Apify CLI](/cli), then run the step again.

### Apify can't find the build you entered

The **Build** dropdown lists tagged builds only, because some Actors have thousands of builds. To use an untagged build, type its build number, such as `0.1.2`, into the field instead of picking from the list.

### Apify rejects the memory value

**Memory (MB)** must be a power of two between 128 MB and 32 GB, and **Run Actor** narrows the list further to the range the Actor's build declares. Pick a value from the dropdown rather than typing one.

### The step reports invalid JSON input

Actors without an input schema take a single **Properties** field, and **Run Task** takes **Override Input (JSON)**. Both must contain a valid JSON object. Use `{}` to run with the saved or default input, and copy the input from the Actor's **Input** tab in Apify Console if you are unsure of the shape.

### The trigger won't deploy

Both triggers need a target before they can register their Apify webhook. Select an Actor for **New Finished Actor Run (Instant)**, or a task for **New Finished Task Run (Instant)**, then deploy again.

## Resources

- [Apify integration page on Pipedream](https://pipedream.com/apps/apify)
- [Pipedream documentation](https://pipedream.com/docs/)
- [Integration source code on GitHub](https://github.com/PipedreamHQ/pipedream/tree/master/components/apify)

If you have any questions or need help, reach out on the [Apify developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
