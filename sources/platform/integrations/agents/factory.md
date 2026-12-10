---
title: Factory integration
sidebar_label: Factory
description: Learn how to install the Apify plugin for Factory Droid to discover, run, and build Actors with the Apify MCP server, skills, and a routing droid.
slug: /integrations/factory
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';

[Factory](https://factory.ai) is an AI software engineering platform. Its CLI agent, Droid, runs in your terminal, reads and edits your codebase, runs commands, and completes multi-step development tasks from natural-language prompts.

The [Apify plugin for Factory](https://github.com/apify/apify-factory-plugin) connects Droid to Apify's library of [Actors](https://apify.com/store) and bundles:

- The [Apify MCP server](/mcp) for searching Apify Store, running Actors, and retrieving datasets through the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/getting-started/intro).
- An `apify` routing droid that picks the right tool or skill from a natural-language request.
- Five built-in skills for common workflows (see [Bundled skills](#bundled-skills) below).
- A `/create-actor` slash command for a guided Actor development workflow.

<ThirdPartyDisclaimer />

## Prerequisites

- [An Apify account](https://console.apify.com/sign-up) - sign up for free if you don't have one.
- [Factory](https://factory.ai) - the `droid` CLI installed and authenticated locally.
- [Apify CLI](/cli/docs/installation) - needed by the Actor development, actorization, and ultimate scraper skills.

## Install the plugin

In your terminal, add Apify's GitHub repository as a Droid plugin marketplace:

```bash
droid plugin marketplace add https://github.com/apify/apify-factory-plugin
```

Install the plugin for your user account:

```bash
droid plugin install apify@apify-factory-plugin --scope user
```

Use `--scope project` instead to enable the plugin only in the current project.

After adding the repository, you can also install interactively: run `/plugins` in Droid, open **Available**, select **Apify**, and choose an install scope.

## Authenticate to Apify

The plugin bundles the Apify MCP server. Read-only tools like searching Apify Store and fetching Actor details work without signing in, but you need to authenticate to run Actors and access your account data.

1. In a Droid session, run `/mcp` to open the MCP server manager.

1. Find the **apify** server in the list. It shows as needing authentication.

1. Select **Authenticate**. Droid opens a browser tab for the Apify OAuth flow.

1. Review the permissions and select **Allow access**.

1. Back in the terminal, confirm the **apify** MCP server shows as connected.

:::tip One-time global authentication

The OAuth token is stored in your system keyring, so you authenticate once and it works across all projects. You can revoke access at any time in [Apify Console > Settings > Integrations](https://console.apify.com/settings/integrations).

:::

## Run your first prompt

Start your request with `/apify` so the routing droid handles it. It picks the right tool or skill from a natural-language request, so you don't need to name tools yourself.

```prompt title="Find a Google Maps Actor"
/apify Use Apify to find a good Actor for scraping Google Maps places. Show me the best option, its input requirements, pricing model, and what kind of dataset output it returns. Do not run the Actor yet.
```

The `apify` droid searches Apify Store, fetches the top Actor's details through the Apify MCP server, and summarizes its inputs, pricing, and output - all without running the Actor.

## Bundled skills

| Skill | Description |
| --- | --- |
| `apify-ultimate-scraper` | CLI-driven extraction using existing Actors for multi-step scraping and lead-generation workflows. |
| `apify-actor-development` | Full Actor lifecycle - template selection, development, local testing, and deployment with `apify push`. |
| `apify-actorization` | Converts existing JavaScript, TypeScript, Python, or CLI projects into Apify Actors. |
| `apify-generate-output-schema` | Generates dataset and key-value store schemas for existing Actors. |
| `apify-sdk-integration` | Integrates Actor execution into applications using the `apify-client` package. |

For a guided Actor development workflow, run `/create-actor` in a Droid session.

Example prompts that route to specific skills:

```prompt title="Run the ultimate scraper skill"
Find 10 highly rated coffee shops in Seattle with name, address, rating, phone, and website.
```

```prompt title="Build an Actor"
Create an Apify Actor that accepts a `startUrl` and `maxPages` input, crawls the site, and stores each page title and URL.
```

```prompt title="Add Apify to an app"
Add Apify to this project. The Node.js API route should run an Actor and return dataset items as JSON.
```

## Troubleshooting

### The Apify plugin doesn't appear in the Available tab

In your terminal, check which marketplaces Droid knows about:

```bash
droid plugin marketplace list
```

If `apify-factory-plugin` is missing, [add the Apify repository](#install-the-plugin). If `apify-factory-plugin` is already listed, update it:

```bash
droid plugin marketplace update apify-factory-plugin
```

Open `/plugins` in Droid and check **Available** again.

### Droid picks the wrong skill

Start your request with `/apify` so the routing droid handles it. The droid owns the guardrails that pick the right skill and avoid common traps, such as confusing the `apify` and `apify-client` packages.

### The Apify MCP server shows as unauthenticated

Run `/mcp`, select the **apify** server, and choose **Authenticate** to re-trigger the OAuth flow. See [Authenticate to Apify](#authenticate-to-apify).

### Browser doesn't open, or OAuth fails

If the browser doesn't open automatically, copy the OAuth URL shown in the terminal and paste it into your browser manually.

If you run Droid over SSH and the session can access the same system keyring, you can sign in to MCP locally first. If you can't complete MCP sign-in, you can still use the CLI and SDK skills:

- For Actor development, actorization, or scraping with the Apify CLI, run `apify login`. In a headless environment, pass an [Apify API token](/account/api-tokens#create-api-token) instead:

  ```bash
  apify login --token "<YOUR_API_TOKEN>"
  ```

- For SDK integration with `apify-client`, set `APIFY_TOKEN` in the shell that runs your application. The application doesn't use your CLI login:

  ```bash
  export APIFY_TOKEN="<YOUR_API_TOKEN>"
  ```

## Limitations

- Long-running Actors may exceed the time a single tool call waits for completion. Reduce the scope or split the work across multiple prompts.
- Each Actor run consumes Apify platform usage from your plan in addition to any Factory usage. See [Billing](/account/billing) for details.
- Tool calls are confirmation gated by your Droid [autonomy level](https://docs.factory.com/autonomy-and-safety/auto-run). Adjust it in your Factory settings if you want fewer confirmations.
- Skills that edit files in your project (Actor development, actorization, SDK integration) make local changes - review them before deploying or committing.

## Related integrations

- [MCP server integration](/mcp) - Use the Apify MCP server with other clients
- [ChatGPT integration](/integrations/chatgpt) - Connect the Apify MCP server to ChatGPT

## Resources

- [Apify plugin for Factory](https://github.com/apify/apify-factory-plugin) - Source repository and full README with advanced setup notes (all auth paths, available MCP tools)
- [Factory plugin documentation](https://docs.factory.com/harness/plugins) - Official Factory plugin system docs
- [Apify Store](https://apify.com/store) - Browse Actors you can run from Factory
