---
title: Pipedream integration
description: Use Apify through Pipedream Connect to run Actors and tasks, read and write storage, and react to finished runs from your own app or AI agent.
sidebar_label: Pipedream
slug: /integrations/pipedream
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateApiTokenLink } from '@site/src/components/ApiToken';

[Pipedream](https://pipedream.com/) is an integration platform for developers. With [Pipedream Connect](https://pipedream.com/docs/connect), your app or AI agent can use the [Apify integration for Pipedream](https://pipedream.com/apps/apify) on behalf of your users. It can run Actors and tasks, manage datasets and key-value stores, and react when Actor or task runs finish.

<ThirdPartyDisclaimer />

:::note Pipedream Workflows is deprecated

Pipedream has deprecated Workflows, its visual workflow builder, which has been offline since December 4, 2026. The Apify apps remain available through Connect. For details, see Pipedream's [Workflows outage and deprecation notice](https://status.pipedream.com/incidents/b0z0nrj3gdk9). To keep your existing workflows, use Pipedream's [workflow export tool](https://connect.pipedream.com/@/workflows-export). For no-code automation with Apify, see the [Make](/integrations/make), [Zapier](/integrations/zapier), or [n8n](/integrations/n8n) integrations.

:::

## Prerequisites

Before you begin, make sure you have:

- An [Apify account](https://console.apify.com/?utm_source=pipedream&utm_medium=integrations)
- A [Pipedream account](https://pipedream.com/) with a Connect project and an API client. Follow Pipedream's [Connect quickstart](https://pipedream.com/docs/connect/quickstart) to create them.

## Connect an Apify account

Pipedream offers two Apify apps:

- **Apify** - Authenticates with an Apify API token. <CreateApiTokenLink />
- **Apify (OAuth)** - Authorizes access to an Apify account via OAuth.

To connect an account:

1. From your backend, create a [Connect Link](https://pipedream.com/docs/connect/managed-auth/connect-link) for the user, identified by an external user ID of your choice.
1. Open the link with the app set to `apify` or `apify_oauth`, and follow the prompts to connect the Apify account.
1. Pipedream stores the account under the user's external user ID. It appears in the **Accounts** section of your Connect project, and requests reference it by its account ID (`apn_...`).

## Run Apify actions

Run an action from your backend with the Connect API or SDK. Pass the action key, the user's external user ID, and the action's props, with the Apify account under the `apify` prop. For the request format, prop configuration, and dynamic props, see Pipedream's [actions guide](https://pipedream.com/docs/connect/components/actions).

| Action | Key (Apify app) | Key (Apify (OAuth) app) |
| --- | --- | --- |
| **Run Actor** | `apify-run-actor` | `apify_oauth-run-actor` |
| **Run Task** | `apify-run-task` | `apify_oauth-run-task` |
| **Scrape Single URL** | `apify-scrape-single-url` | `apify_oauth-scrape-single-url` |
| **Get Dataset Items** | `apify-get-dataset-items` | `apify_oauth-get-dataset-items` |
| **Get Key-Value Store Record** | `apify-get-kvs-record` | `apify_oauth-get-kvs-record` |
| **Set Key-Value Store Record** | `apify-set-key-value-store-record` | `apify_oauth-set-key-value-store-record` |

**Run Actor** builds its input fields from the selected Actor's input schema, so reload its props after setting the Actor and pass the returned dynamic props ID when you run it.

## React to finished runs

To get notified when a run finishes, deploy a trigger for the user and give it a webhook URL that receives the events. See Pipedream's [triggers guide](https://pipedream.com/docs/connect/components/triggers).

| Trigger | Key (Apify app) | Key (Apify (OAuth) app) |
| --- | --- | --- |
| **New Finished Actor Run (Instant)** | `apify-new-finished-actor-run-instant` | `apify_oauth-new-finished-actor-run-instant` |
| **New Finished Task Run (Instant)** | `apify-new-finished-task-run-instant` | `apify_oauth-new-finished-task-run-instant` |

Both triggers register an Apify webhook when you deploy them and remove it when you delete them. Each takes a **Trigger on run states** prop listing the terminal run states: **Succeeded**, **Failed**, **Timed out**, and **Aborted**. Leave it empty to fire on all four, which is the default.

## Use Apify with AI agents (MCP)

To use Apify Actors directly with AI agents and clients that support the Model Context Protocol (MCP), use the [Apify MCP server](/mcp).

Pipedream's [MCP server](https://pipedream.com/docs/connect/mcp/developers) also exposes the Apify actions as tools for your users. Because Apify provides its own MCP server, use Pipedream's only if your agent already uses Pipedream for other apps.

## Handle long-running Actor runs

Some Actor runs can outlast a single action run.

- **Run Actor** waits for the run inside the action and can hit Pipedream's execution time limit.
- **Run Task** waits for up to 720 seconds, or Pipedream's execution time limit if that is shorter. If the run is still going after that, the action fails, and the run keeps going on Apify.

For longer runs, don't wait inside the action:

1. Call **Run Actor** or **Run Task** with **Wait for finish** set to `false`. The action starts the run and returns it immediately.
1. Deploy the **New Finished Actor Run (Instant)** or **New Finished Task Run (Instant)** trigger for the same Actor or task.
1. When the trigger's event arrives, run **Get Dataset Items** to fetch the results.

## Handle large Actor output

When **Run Actor** waits for a run, it returns the record named by **Output Record Key** (`OUTPUT` by default) as `output`, next to the run. The connector caps inline output at 256 KB, so a larger record comes back as a reference object with `recordUrl`, `keyValueStoreId`, and `recordKey`.

To read large output:

- Fetch `recordUrl`.
- Run **Get Key-Value Store Record** with `keyValueStoreId` and `recordKey`.

If the Actor writes to a dataset, use **Get Dataset Items**.

## Actions reference

- **Run Actor** - Runs a selected Actor and, by default, waits for it to finish and returns the run with its `OUTPUT` record. A run that doesn't succeed fails the action. With **Wait for finish** set to `false`, it returns the run right after starting it. Input fields are generated from the Actor's input schema; Actors without an input schema take a single **Properties** prop that accepts raw JSON. Optional props: **Build**, **Timeout (seconds)**, **Memory (MB)**, **Max Items**, **Max Total Charge USD**, **Webhook URL**, and **Output Record Key**.
- **Run Task** - Runs a selected task and, by default, waits up to 720 seconds for it to finish and returns the run, without its output. A run that doesn't succeed, or is still running after 720 seconds, fails the action. Use **Override Input (JSON)** to replace the task's saved input for a single run, and leave it empty to use the saved input. Set **Wait for finish** to `false` to return the run right after starting it. Optional props: **Build**, **Timeout (seconds)**, and **Memory (MB)**.
- **Scrape Single URL** - Runs [Website Content Crawler](https://apify.com/apify/website-content-crawler) on a specified URL and returns its content as HTML. **Crawler Type** selects the engine: **Firefox (Headless Browser)** renders JavaScript (the default), **Cheerio (Raw HTTP)** sends raw HTTP requests and renders none, and **Adaptive** switches per page.
- **Get Dataset Items** - Retrieves items from a [dataset](/storage/dataset), specified by ID or name. **Limit** (100 by default; clear it to return all items) and **Offset** page through the items, and **Fields**, **Omit**, and **Clean** shape each item.
- **Get Key-Value Store Record** - Retrieves a record from a [key-value store](/storage/key-value-store). It returns a JSON record as parsed fields, a text record as text, and a large or binary record as a file reference.
- **Set Key-Value Store Record** - Creates or updates a record in a [key-value store](/storage/key-value-store).

## Troubleshooting

### The action times out before the Actor finishes

**Run Actor** and **Run Task** wait for the run inside the action, so a long run can exceed Pipedream's execution time limit, and **Run Task** stops waiting after 720 seconds. Set **Wait for finish** to `false` and pick the results up when the trigger fires. See [Handle long-running Actor runs](#handle-long-running-actor-runs).

### No Actors are listed

The **Actor** prop lists Actors from the source set in **Search Actors from**, which defaults to **Recently used Actors** and is empty on a new Apify account. Set it to **Apify Store Actors** to list Actors from [Apify Store](https://apify.com/store), or pass an Actor ID or an `owner~actor-name` identifier directly.

### The Actor has no builds yet

An Actor cannot run until it has been built. Open the Actor in [Apify Console](https://console.apify.com/actors?utm_source=pipedream&utm_medium=integrations) and build it, or run `apify push` with the [Apify CLI](/cli), then run the action again.

### Apify can't find the build you entered

The **Build** options list tagged builds only, because some Actors have thousands of builds. To use an untagged build, pass its build number, such as `0.1.2`.

### Apify rejects the memory value

**Memory (MB)** must be a power of two between 128 MB and 32 GB, and **Run Actor** narrows the options further to the range the Actor's build declares. Use one of the listed options.

### The action reports invalid JSON input

Actors without an input schema take a single **Properties** prop, and **Run Task** takes **Override Input (JSON)**. Both must contain a valid JSON object. Use `{}` to run with the saved or default input, and copy the input from the Actor's **Input** tab in Apify Console if you are unsure of the shape.

### The trigger won't deploy

Both triggers need a target before they can register their Apify webhook. Set an Actor for **New Finished Actor Run (Instant)**, or a task for **New Finished Task Run (Instant)**, then deploy again.

## Resources

- [Apify integration page on Pipedream](https://pipedream.com/apps/apify)
- [Pipedream Connect documentation](https://pipedream.com/docs/connect)
- [Integration source code on GitHub](https://github.com/PipedreamHQ/pipedream/tree/master/components/apify)

If you have any questions or need help, reach out on the [Apify developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
