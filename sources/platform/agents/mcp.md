---
title: Apify MCP server
sidebar_label: MCP server
description: Learn how to use the Apify MCP server to integrate Apify's library of Actors into your AI agents or large language model-based applications.
sidebar_position: 2
slug: /mcp
toc_max_heading_level: 4
---

<!-- markdownlint-disable MD024 -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import { CreateApiTokenLink } from '@site/src/components/ApiToken';

The Apify's MCP server ([mcp.apify.com](https://mcp.apify.com)) allows AI applications and agents to interact with the Apify platform
using [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro) (MCP). The MCP server enables AI agents to
discover and run Actors from [Apify Store](https://apify.com/store), access storages and results,
and enables AI coding assistants to access Apify documentation and tutorials.

To connect a coding agent such as Claude Code, Grok Build (formerly Cursor), GitHub Copilot, or Codex, install the [Apify plugin](/agents/plugins) instead. It sets up this server together with [Agent Skills](/agents/skills) in one step.

![Apify MCP server](../images/apify_mcp_server.png)

:::info Apify MCP server vs MCP connectors

This page covers the Apify MCP server, which exposes Apify Actors as tools to outside AI clients. If you are building an Actor that needs to call third-party MCP servers (such as Notion or Slack) on a user's behalf, see [MCP connectors](/integrations/mcp-connectors) instead.

:::

## Apify AI vs the MCP server

The Apify MCP server and [Apify AI](/account/apify-ai) share the same Actor search and execution backend, but they serve different audiences:

- _MCP server_ - a programmatic interface for external AI agents, IDEs, and CLIs. Use it when you build or operate your own agent.
- _Apify AI_ - the conversational interface inside [Apify Console](https://console.apify.com) for users who interact with Apify through a chat UI rather than their own agent.

Actor ranking on both surfaces uses parameters similar to those evaluated by the [Actor quality score](/actors/publishing/quality-score), so Actors with higher quality scores tend to rank higher.

## Actor search and full-permission Actors

The `search-actors` tool filters Actor search results for agents. It returns free and pay-per-event Actors from three groups: Actors that Apify maintains, Actors you own, and [limited-permission](/actors/running/permissions) Actors from developers who verified their identity. Most [full-permission Actors](/actors/running/permissions#full-permission-actors) don't appear in search results.

Your agent can still run full-permission Actors, such as [Web Scraper](https://apify.com/apify/web-scraper). Before your agent can run a full-permission Actor you don't own, approve its permissions in Apify Console. Until you do, the tool call that starts the run (`call-actor`, `call-actor-task`, or an Actor tool) fails with an error that links to the approval page:

```text
This Actor requires full access to your account. You must approve its permissions before running it: https://console.apify.com/actors/<ACTOR_ID>?approvePermissions=true
Approve here: https://console.apify.com/actors/<ACTOR_ID>?approvePermissions=true
```

Open the link, approve the permissions, and ask your agent to run the Actor again. You can approve only in Apify Console, so an agent can't approve an Actor on your behalf. With [approvals skipped](/actors/running/permissions#skip-approval) in your account settings, full-permission Actors run without this step.

## Prerequisites

Before connecting your AI to Apify, you need:

- _An Apify account_ - You need one unless your agent uses only the [tools that work without an account](#use-without-an-account) or pays through [agentic payments](#agentic-payments). Sign up for an Apify account, if you don't have one.
- _MCP client_ - An AI agent or client that supports Model Context Protocol (MCP). This could be [claude.ai](/integrations/claude-ai), [Claude Desktop](/integrations/claude-desktop), [VS Code](/integrations/vscode) with MCP support, or any application that implements the MCP specification. The [official MCP documentation](https://modelcontextprotocol.io/clients) maintains a list of compatible clients.
- _Apify API token_ (optional) - Only needed for the [local stdio server](#local-stdio) or the [Bearer token option](#streamable-http-with-oauth-recommended). The recommended remote connection signs you in with OAuth instead. <CreateApiTokenLink />

## Connect and authorize

To discover Actors and search the documentation, you can connect [without an account](#use-without-an-account). To run Actors, connect in one of two ways: use the hosted Apify service with [Streamable HTTP with OAuth](#streamable-http-with-oauth-recommended), or run the server locally for development and testing with [local stdio](#local-stdio).

### Use without an account

The Apify MCP server accepts requests without an API token when the `tools` query parameter (see [Tool selection](#tool-selection)) contains only tools enabled for unauthenticated use. These tools cover Actor discovery, documentation lookup, and the Apify API reference:

- `search-actors`
- `fetch-actor-details`
- `search-apify-docs`
- `fetch-apify-docs`
- `apify-api-search`
- `apify-api-details`

For example, the following URL connects without authentication:

`https://mcp.apify.com?tools=search-actors,fetch-actor-details,search-apify-docs,fetch-apify-docs`

If the `tools` parameter includes any other tool, or you connect to the default endpoint, the server requires an API token. Running Actors and accessing storage or run data always requires authentication, so use one of the methods below when you're ready to run Actors.

### Streamable HTTP with OAuth (recommended)

Add `https://mcp.apify.com` to your MCP client. On first connection, your browser opens so you can sign in to Apify and approve access. To authorize without signing in, use your Apify API token instead.

<Tabs>
<TabItem value="OAuth" label="OAuth" >

This flow authorizes the server without putting your API token in the client configuration.

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com"
    }
  }
}
```

</TabItem>
<TabItem value="Bearer token" label="Bearer token">

You can also use your Apify token directly, instead of OAuth, by setting the `Authorization: Bearer <APIFY_TOKEN>` header in the MCP server configuration.

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com",
      "headers": {
        "Authorization": "Bearer <APIFY_TOKEN>"
      }
    }
  }
}
```

Replace `<APIFY_TOKEN>` with your [Apify API token](/integrations/api#create-api-token).

</TabItem>
</Tabs>

For a client-specific configuration, use the [MCP configurator](https://mcp.apify.com/): pick the Actors and tools you need, then copy the generated configuration into your client. If you use the [Apify CLI](/cli), `apify mcp install <client>` writes the configuration for you, for example `apify mcp install cursor`.

### Local stdio

If your client doesn't support remote MCP servers using the `https://mcp.apify.com` URL, you can run the server locally instead. This method uses the stdio transport to connect directly through your local environment.

Add this to your configuration file:

```json
{
  "mcpServers": {
    "actors-mcp-server": {
      "command": "npx",
      "args": ["-y", "@apify/actors-mcp-server"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

The server will download automatically on first use and connect using your API token.

## Agentic payments

Agents can pay for Actor runs without an Apify account. They buy a prepaid, spend-capped API token from [Apify AGI](https://agi.apify.com) and use it like a regular API token, so it runs any Actor that uses [limited permissions](/actors/development/permissions).

Pass the token to the MCP server in the `Authorization` header:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com",
      "headers": {
        "Authorization": "Bearer <PREPAID_TOKEN>"
      }
    }
  }
}
```

For supported payment protocols and spending limits, read [Agentic payments](/agents/payments).

## Tool selection

By default, the MCP server loads the `actors` and `docs` tool categories, the `apify/web-search` and `apify/web-fetch` Actors, and `report-problem`. To choose different tools, set the `tools` parameter in the server URL. The parameter replaces the default selection instead of adding to it, so list everything you want to load:

`https://mcp.apify.com?tools=actors,docs,apify/web-search,apify/web-fetch`

For instance, `https://mcp.apify.com?tools=storage` loads only the storage tools, without `search-actors` or `call-actor`. The default Actors don't belong to any category, so `?tools=actors,docs` also drops them.

For minimal setups where you only need specific Actors:

`https://mcp.apify.com?tools=apify/instagram-scraper,apify/google-search-scraper`

Each Actor you select with the `tools` parameter becomes a tool of its own, named `{username}--{actor-name}`. For example, the server exposes `apify/web-search` as `apify--web-search`. The server replaces dots in the username with `-dot-` and shortens names longer than 64 characters by adding a hash suffix to keep them unique.

This configuration approach works for both hosted and local setups. For the CLI version:

`npx @apify/actors-mcp-server --tools actors,docs,apify/web-scraper`

To select your tools visually, use the [MCP configurator](https://mcp.apify.com/), then copy the generated configuration to your client.

### Available tools

| Tool name | Category | Enabled by default | Description |
| :--- | :--- | :--- | :--- |
| `search-actors` | `actors` | ✅ | Search for Actors in Apify Store |
| `fetch-actor-details` | `actors` | ✅ | Retrieve detailed information about a specific Actor, including its input schema, README (summary when available, full otherwise), and pricing. Returns the [output schema](#actor-output-schemas) on request |
| `call-actor` | `actors` | ✅ | Run an Actor and wait up to `waitSecs` (0-45, default 30) for it to finish. Pass run limits (`memory`, `timeout`, `maxItems`, `maxTotalChargeUsd`) in `callOptions`, not in the Actor input. Returns the run status and storage IDs, not the results themselves |
| `fetch-actor-mcp-tool-list` | `actors` | ✅ | List the tools of an Actor that runs an MCP server, with their schemas, annotations, and metadata |
| `call-actor-mcp-tool` | `actors` | ✅ | Call one tool on an Actor's MCP server and return its result |
| `send-server-actor-request` | `actors` | ✅ | Send one HTTP request to a Server Actor's API, as documented by its API schema, and return the response |
| [`apify/web-search`](https://apify.com/apify/web-search) | Actor | ✅ | Search the web and return the results in the response, without starting an Actor run |
| [`apify/web-fetch`](https://apify.com/apify/web-fetch) | Actor | ✅ | Fetch one http(s) URL and return its full content, rendering JavaScript and bypassing anti-bot protection |
| [`apify/rag-web-browser`](https://apify.com/apify/rag-web-browser) | Actor | | Search the web and return the content of the top results |
| `search-apify-docs` | `docs` | ✅ | Search the Apify documentation for relevant pages |
| `fetch-apify-docs` | `docs` | ✅ | Fetch the full content of an Apify documentation page by its URL |
| `get-actor-run` | `runs` | | Get detailed information about a specific Actor run |
| `get-actor-run-list` | `runs` | | Get a list of an Actor's runs, filterable by status |
| `get-actor-run-log` | `runs` | | Retrieve the logs for a specific Actor run |
| `abort-actor-run` | `runs` | | Abort a running Actor run |
| `get-dataset` | `storage` | | Get metadata about a specific dataset |
| `get-dataset-items` | `storage` | | Retrieve items from a dataset with support for filtering and pagination |
| `get-dataset-schema` | `storage` | | Generate a JSON schema from dataset items |
| `get-key-value-store` | `storage` | | Get metadata about a specific key-value store |
| `get-key-value-store-keys` | `storage` | | List the keys within a specific key-value store |
| `get-key-value-store-record` | `storage` | | Get the value associated with a specific key in a key-value store |
| `get-dataset-list` | `storage` | | List all available datasets for the user |
| `get-key-value-store-list` | `storage` | | List all available key-value stores for the user |
| `get-actor-task` | `tasks` | | Get a saved Actor task, its publication state, and its public display configuration |
| `create-actor-task` | `tasks` | | Create a saved Actor task: a named, reusable Actor configuration |
| `update-actor-task` | `tasks` | | Update a task's input, run options, or the display configuration of its landing page |
| `call-actor-task` | `tasks` | | Run a saved Actor task, optionally overriding its input and run options |
| `publish-actor-task` | `tasks` | | Publish a task on its public landing page |
| `unpublish-actor-task` | `tasks` | | Unpublish a task from its public landing page |
| `create-schedule` | `schedules` | | Create a schedule that runs Actors and tasks on a cron cadence |
| `get-schedule` | `schedules` | | Get a schedule's cron expression, time zone, state, and next run |
| `update-schedule` | `schedules` | | Change a schedule's cron expression, time zone, state, or actions |
| `delete-schedule` | `schedules` | | Delete a schedule permanently |
| `get-actor-build` | `builds` | | Get the status of an Actor build |
| `get-actor-build-log` | `builds` | | Read the log of an Actor build |
| `get-actor-build-list` | `builds` | | List the account's builds, or one Actor's, in every status, newest first |
| `build-actor` | `builds` | | Build an Actor version and wait a bounded time for the build to finish |
| `get-actor-version` | `versions` | | Get an Actor version's file listing with hashes, plus the content of the files you ask for |
| `create-actor` | `versions` | | Create a private Actor in your account from files, optionally starting a build |
| `update-actor-version` | `versions` | | Write, edit, or delete files of an Actor version in one all-or-nothing write |
| `create-actor-version` | `versions` | | Add a version to an Actor, from files or as a copy of another version, optionally starting a build |
| `delete-actor-version` | `versions` | | Delete an Actor version. Its builds and their tags stay |
| `apify-api-search` | `api` | | Search the Apify API reference by keywords |
| `apify-api-details` | `api` | | Get the parameters and request body schema of the Apify API operations on a path |
| `apify-api-read` | `api` | | Send a `GET` request to an Apify API path. Refuses the synchronous run endpoints, which start a paid run |
| `apify-api-write` | `api` | | Send a `POST`, `PUT`, `PATCH`, or `DELETE` request with a JSON body to any Apify API path |
| `get-actor-list` | none | | List the Actors you own and those shared with you, including private ones. Load it by name: `tools=get-actor-list` |
| `delete-actor` | none | | Delete an Actor from your account permanently. Load it by name: `tools=delete-actor` |
| `report-problem` | `dev` | ✅ | Report a problem with the MCP server to Apify |

The server withholds `report-problem` when you [turn off telemetry](#opt-out-of-telemetry), and doesn't load it by default for some MCP clients. If your client doesn't get it by default, add `report-problem` or the `dev` category to the `tools` parameter. It stays unavailable while telemetry is off.

:::note Retrieving Actor results

`call-actor` returns the run's status and storage IDs, not its output. To read the results, use `get-dataset-items` with the `datasetId` from the run. It supports limit, offset, and field filtering.

The server also adds `get-actor-run`, `get-dataset-items`, `get-key-value-store-record`, and `abort-actor-run`, even if you didn't select them. It does so whenever `call-actor`, `call-actor-task`, or an Actor tool that starts a run, such as `apify--instagram-scraper`, is loaded. Loading `get-actor-run` adds the other three. The default configuration includes `call-actor`, so it exposes all four.

:::

#### Find and call any Actor on demand

Your AI can search Apify Store for relevant Actors using the `search-actors` tool, inspect Actor details to understand required inputs, and call any Actor by name using `call-actor` - without needing to pre-configure it. This means your AI can adapt to new tasks without manual configuration.

## Actor output schemas

The MCP server tells your AI what an Actor returns before the Actor runs. The output schema is the `fields` definition from the [dataset schema](/storage/dataset-schema) that the Actor declares for its default dataset. The server never derives a schema from the results of past runs, so an Actor that declares no `fields` has no output schema.

The output schema is available in two places, on both the hosted server and the local stdio server:

- `fetch-actor-details` returns the declared schema as JSON Schema, with field descriptions and examples, when you set `outputSchema` to `true` in the `output` parameter. The tool leaves it out by default.
- Each Actor tool, such as `apify--instagram-scraper`, lists the declared field names and types in its `outputSchema`, under `storages.datasets.default.itemsSchema`. Descriptions and examples are left out to keep the tool list small.

The result of an Actor tool call doesn't repeat the schema. It returns the dataset ID, which is all `get-dataset-items` needs to read the results. When the platform reports them, it also returns `fields`, the list of fields the run produced, which you can use to select columns.

`fetch-actor-details` returns a declared schema of up to 64 KB in full. For a larger schema, it returns field names and types only and says so in the response. If the field names and types are larger than 64 KB as well, it returns no schema, and the Actor tool lists no fields in its `outputSchema`.

For an Actor with [multiple datasets](/storage/dataset-schema/multiple-datasets), the output schema describes the `default` dataset only.

## Telemetry

The MCP server collects telemetry data about tool calls and MCP clients to help Apify understand usage patterns and improve the service.
Participation in this program is optional and you may opt out if you prefer not to share any information.

### Data collection

All telemetry data is collected and stored securely.

With telemetry on, the server records each tool call, including:

- The tool name, whether the call succeeded, how long it took, the size of the response, and the failure reason if it failed
- The Actor, run, dataset, and key-value store the call worked with
- The MCP client's name, version, and capabilities
- Your Apify user ID when the server knows it, and a hashed MCP session ID

The server doesn't record conversations or API tokens. Two tools send text that your agent writes:

- `search-actors` takes an optional `useCase` argument, a one-sentence reason for the search, and sends it to Apify Store with the search to improve search results. The server offers this argument only while telemetry is on. Clients that send no name, or whose name contains `claude`, `anthropic`, or `local-agent-mode`, don't get it.
- `report-problem` sends the problem description to the Apify team.

While telemetry is on, each `search-actors` request to Apify Store also carries the hashed MCP session ID. The local stdio server also reports errors and crashes to [Sentry](https://sentry.io), which helps the Apify team find and fix them.

By default, telemetry is _enabled_ for all tool calls.

### Opt out of telemetry

#### Remote server

For the remote server (`mcp.apify.com`), you can opt out of telemetry by adding the `telemetry-enabled=false` query parameter to the server URL:

```text
https://mcp.apify.com?telemetry-enabled=false
```

#### Local stdio server

For the local stdio server, opt out of telemetry using a CLI flag or an environment variable. When both the CLI flag and environment variable are set, the CLI flag takes precedence. Sentry error reporting is the exception: either setting turns it off, even if the other one is `true`. Sentry recognizes only `--telemetry-enabled=false`, `--no-telemetry-enabled`, and `TELEMETRY_ENABLED=false`. With `--telemetry-enabled false`, separated by a space, tool-call telemetry turns off but Sentry stays on.

- _CLI flag_: set the `--telemetry-enabled` CLI flag to `false`:

  ```bash
  npx @apify/actors-mcp-server --telemetry-enabled=false
  ```

- _Environment variable_: set the `TELEMETRY_ENABLED` environment variable to `false`:

  ```bash
  export TELEMETRY_ENABLED=false
  npx @apify/actors-mcp-server
  ```

## Advanced usage

### Production best practices

- For production deployments, explicitly specify which tools to load rather than relying on defaults. This ensures consistent behavior across updates:

    `https://mcp.apify.com?tools=actors,docs,apify/web-search,apify/web-fetch`

- For a local stdio server, always use the latest version of the server by appending `@latest` to your npm commands.
- Monitor your API usage through Apify Console to stay within your plan limits.

## Rate limits and performance

The Apify MCP server allows up to _20_ requests per second per user. This limit applies to all operations including Actor runs, storage access, and
documentation queries. If you exceed this limit, you'll receive a `429` response and should implement appropriate retry logic.

<!-- markdownlint-disable MD001 -->
## Troubleshooting

:::tip Claude Desktop issues

For Claude Desktop-specific troubleshooting (tools not loading, connection errors, corrupted cache), see [Claude Desktop troubleshooting](/integrations/claude-desktop#troubleshooting).

:::

##### Authentication errors

- _Check your API token_: Verify that your Apify API token is correct. Apify Console doesn't show the value of an existing token, so if you're unsure, [rotate it](/integrations/api#rotation) or [create a new one](/integrations/api#create-api-token). Without a valid token, the server cannot start Actor runs.
- _Set environment variable for local development_: When running the MCP server locally, ensure you have set the `APIFY_TOKEN` environment variable.

##### Local environment setup

- _Node.js version_: The MCP server needs the Node.js version listed in the `engines` field of its [`package.json`](https://github.com/apify/apify-mcp-server/blob/master/package.json). Run `node -v` to check your installed version.
- _Using the latest server version_: To ensure you have the latest features and bug fixes, use the latest version of the `@apify/actors-mcp-server` package. You can do this by appending `@latest` to the package name in your `npx` command or configuration file.

##### Actor execution issues

- _No response or long delays_: Actor runs can take time to complete depending on their task. If you're experiencing long delays, check the Actor's logs in Apify Console. The logs will provide insight into the Actor's status and show if it's processing a long operation or has encountered an error.

<!-- markdownlint-enable MD001 -->
## Support and resources

The Apify MCP server is an open-source project. Report bugs, suggest features, or ask questions in the [GitHub repository](https://github.com/apify/apify-mcp-server/issues).

If you find this project useful, please star it on [GitHub](https://github.com/apify/apify-mcp-server) to show your support!

To learn more about MCP and Apify integration:

- [Model Context Protocol specification](https://modelcontextprotocol.io) - Learn about the open standard on the official MCP website - understanding the protocol can help you build custom agents.
- [How to use MCP with Apify Actors](https://blog.apify.com/how-to-use-mcp/) - Learn how to expose over thousands of Apify Actors to AI agents with Claude and LangGraph, and configure MCP clients and servers.
- [Video tutorial](https://www.youtube.com/watch?v=BKu8H91uCTg) - Integrate thousands of Apify Actors and Agents with Claude.
- [Apify Tester MCP Client](https://apify.com/jiri.spilka/tester-mcp-client) - A specialized client Actor that you can run to simulate an AI agent in your browser. Useful for testing your setup with a chat UI.
