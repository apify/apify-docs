---
title: Grok Build desktop app (formerly Cursor) integration
sidebar_label: Grok Build desktop app (formerly Cursor)
description: Learn how to install the Apify plugin in the Grok Build desktop app (formerly Cursor) to discover, run, and build Actors with the Apify MCP server, skills, and a routing agent.
slug: /integrations/grok-build-desktop
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import ApifyPluginSkills from '@site/sources/_partials/_apify-plugin-skills.mdx';
import ApifyPluginSkillPrompts from '@site/sources/_partials/_apify-plugin-skill-prompts.mdx';
import FindGoogleMapsActorPrompt from '@site/sources/_partials/_find-google-maps-actor-prompt.mdx';
import { CreateApiTokenLink } from '@site/src/components/ApiToken';

The [Grok Build desktop app](https://cursor.com) (formerly Cursor) is an AI-powered code editor that understands your codebase, edits files, runs commands, and completes multi-step development tasks from natural-language prompts. For the terminal version, see the [Grok Build CLI integration](/integrations/grok-build-cli).

:::note Formerly Cursor

Cursor became Grok Build in November 2026. Some menus, settings, and screenshots in this guide still show the Cursor name.

:::

The [Apify plugin for the Grok Build desktop app](https://github.com/apify/apify-cursor-plugin) connects the editor to Apify's library of [Actors](https://apify.com/store) and bundles:

- The [Apify MCP server](/mcp) for searching Apify Store, running Actors, and retrieving datasets through the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/getting-started/intro).
- An `apify` routing agent that picks the right tool or skill from a natural-language request.
- Five built-in skills for common workflows (see [Bundled skills](#bundled-skills) below).

This guide covers installation from the plugin marketplace.

<ThirdPartyDisclaimer />

## Prerequisites

- [An Apify account](https://console.apify.com/sign-up) - sign up for free if you don't have one.
- [Grok Build desktop app](https://cursor.com) - installed and signed in locally.

## Install the plugin

In the agent chat, run `/add-plugin apify` to install the plugin without leaving the editor.

To install from the plugin marketplace instead:

1. Open **Cursor** > **Preferences** > **Cursor Settings**.

1. Select **Plugins**.

    ![Cursor Settings with the Plugins section selected](./images/grok-build-desktop/01-plugins.webp)

1. Search for **Apify**.

1. Select the **Apify Cursor plugin** from the results.

    ![Cursor plugin marketplace search results with the Apify Cursor plugin card](./images/grok-build-desktop/02-apify-plugin-search.webp)

1. Click **Get**.

1. Choose an install scope. Select **This project** to enable the plugin only in the current project, or **All projects** to enable it for every project under your account.

## Authenticate to Apify

The plugin bundles the Apify MCP server. Read-only tools like searching Apify Store and fetching Actor details work without signing in, but you need to authenticate to run Actors and access your account data.

1. Open **Cursor** > **Preferences** > **Cursor Settings** and select **Tools & MCPs**.

1. Scroll to the bottom of the page. The **Apify MCP** server appears in the list.

    ![Tools & MCPs page showing the Apify MCP server at the bottom of the list](./images/grok-build-desktop/03-tools-and-mcps.webp)

1. Select **Connect**. The app opens a browser tab for the Apify OAuth flow.

1. Review the permissions and select **Allow access**.

1. Back in the app, the **Apify MCP** server shows as connected.

    ![Tools & MCPs page showing the Apify MCP server connected](./images/grok-build-desktop/04-mcp-connected.webp)

:::tip Session persistence

The connection stays authenticated for future sessions. You can revoke access at any time in [Apify Console > Settings > Integrations](https://console.apify.com/settings/integrations).

:::

## Run your first prompt

Describe what you want in natural language. The `apify` agent routes the request to the right tool or skill, so you don't need to name tools yourself.

<FindGoogleMapsActorPrompt />

The agent searches Apify Store, fetches the top Actor's details through the Apify MCP server, and summarizes its inputs, pricing, and output - all without running the Actor.

![Grok Build desktop app session calling the Apify MCP server and returning Google Maps Actor details](./images/grok-build-desktop/05-example-prompt.webp)

## Bundled skills

<ApifyPluginSkills />

Example prompts that route to specific skills:

<ApifyPluginSkillPrompts />

## Troubleshooting

### The Apify MCP server stays disconnected

Open **Cursor** > **Preferences** > **Cursor Settings**, select **Tools & MCPs**, and toggle the **Apify MCP** server off and on. If it still doesn't connect, re-trigger the OAuth flow with **Connect**; see [Authenticate to Apify](#authenticate-to-apify).

### Grok Build picks the wrong skill

Start your request with `@apify` so the routing agent handles it. The agent owns the guardrails that pick the right skill and avoid common traps, such as confusing the `apify` and `apify-client` packages.

### Browser doesn't open, or OAuth fails

If the browser doesn't open automatically, copy the OAuth URL shown by the app and paste it into your browser manually.

If you're running the app in a remote session, devcontainer, or over SSH where no browser is available, use token authentication instead. <CreateApiTokenLink /> Set it in your environment before starting the app:

```bash
export APIFY_TOKEN=<YOUR_API_TOKEN>
```

## Limitations

- Long-running Actors may exceed the time a single tool call waits for completion. Reduce the scope or split the work across multiple prompts.
- Each Actor run consumes Apify platform usage from your plan in addition to any Grok Build usage. See [Billing](/account/billing) for details.
- Skills that edit files in your project (Actor development, actorization, SDK integration) make local changes - review them before deploying or committing.

## Related integrations

- [Grok Build CLI integration](/integrations/grok-build-cli) - Install the Apify plugin in the Grok Build terminal tool
- [MCP server integration](/mcp) - Use the Apify MCP server with other clients

## Resources

- [Apify plugin for the Grok Build desktop app](https://github.com/apify/apify-cursor-plugin) - Source repository and full README with advanced setup notes (Apify CLI install, all auth paths, available MCP tools)
- [Grok Build desktop app documentation](https://docs.grok.com/build) - Official docs for the desktop app
- [Apify Store](https://apify.com/store) - Browse Actors you can run from the Grok Build desktop app
