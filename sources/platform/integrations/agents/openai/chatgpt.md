---
title: ChatGPT integration
sidebar_label: ChatGPT
description: Connect ChatGPT to the Apify MCP server as a custom plugin, sign in with OAuth, and run Actors from your chats to pull real-time web data into the conversation.
slug: /integrations/chatgpt
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import FindGoogleMapsActorPrompt from '@site/sources/_partials/_find-google-maps-actor-prompt.mdx';

The ChatGPT integration connects ChatGPT to Apify's library of [Actors](https://apify.com/store) through the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/getting-started/intro).
ChatGPT can then search Apify Store, run Actors, and use real-time web data directly in your conversations.

You add the [Apify MCP server](/mcp) to ChatGPT as a custom MCP server, which ChatGPT saves as a plugin.

<ThirdPartyDisclaimer />

## Prerequisites

- [An Apify account](https://console.apify.com/sign-up) with a verified email address - sign up for free if you don't have one. ChatGPT signs in to your account with OAuth, so you don't need an API token.
- A paid ChatGPT plan - the Free plan doesn't support custom MCP servers.
- ChatGPT on the web - you add custom MCP servers at [chatgpt.com](https://chatgpt.com), not in the mobile app.

In ChatGPT Business, Enterprise, and Edu workspaces, an admin may need to add Apify for you. See [Add Apify for your workspace](#add-apify-for-your-workspace).

## Add Apify to ChatGPT

1. In ChatGPT, open [**Plugins**](https://chatgpt.com/plugins). Select **Add**, then select **Add custom MCP server**.

1. Fill in the form:

    - **Icon** (optional) - Upload the [Apify icon](https://mcp.apify.com/images/apify_icon_256.png). ChatGPT accepts PNG files up to 10 KB.
    - **Name** - Enter a name for the plugin, for example `Apify`.
    - **Description** (optional) - Enter a description, for example `Extract data from any website with thousands of scrapers, crawlers, and automations on Apify Store`.
    - **Connection** - Keep **Server URL** and enter `https://mcp.apify.com` to use the default set of Apify tools. To choose different tools, build a URL in the [Apify MCP server configurator](https://mcp.apify.com). See [tool selection](/mcp#tool-selection) for all options.
    - **Authentication** - Keep **OAuth**. You don't need to provide a client ID or secret.

1. Review the risk warning and select **I understand and want to continue**.

1. Select **Create as a plugin**.

ChatGPT doesn't let you edit the server URL later. To use a different set of tools, delete the plugin and add it again with a new URL.

## Sign in to Apify

1. ChatGPT shows the plugin details. Select **Connect Apify**.

1. On the **Sign in with Apify** page, select the user or organization account ChatGPT should use.

1. On the **ChatGPT asks for permission** page, a warning says that the application was registered dynamically and wasn't verified by Apify. This warning is expected for ChatGPT.

    Check that the Apify account and the redirect URL `https://chatgpt.com/connector_platform_oauth_redirect` are correct, then select **Allow access**. ChatGPT gets full API access to the selected Apify account.

ChatGPT returns to the **Plugins** page. The connection stays authenticated for future chats. You can revoke access at any time in [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations): select **Revoke access** next to ChatGPT.

## Run your first prompt

1. Open a new chat in ChatGPT.
1. Type `@` in the message box and select the Apify plugin.
1. Describe what you want in natural language, for example:

    <FindGoogleMapsActorPrompt />

ChatGPT searches Apify Store through the Apify MCP server and summarizes the top Actor's inputs, pricing, and output, without running the Actor.

## Add Apify for your workspace

In ChatGPT Business, Enterprise, and Edu workspaces, admins and owners control who can add custom MCP servers:

- Business - only admins and owners can create and publish plugins for custom MCP servers.
- Enterprise and Edu - admins and owners can give selected members permission to add custom MCP servers with role-based access control (RBAC). The permission name is **Create plugins with MCPs**. Only admins and owners can publish plugins to the workspace.

To add Apify for the whole workspace, an admin or owner creates an MCP plugin in the ChatGPT admin console, using the values from [Add Apify to ChatGPT](#add-apify-to-chatgpt). For the steps, publishing, and access control, see [OpenAI's article on custom MCP servers](https://help.openai.com/en/articles/12584461).

## Troubleshooting

### The Add custom MCP server option is missing

In Business, Enterprise, and Edu workspaces, only admins, owners, and members with permission can add custom MCP servers. Ask a workspace admin to add Apify for the workspace, as described in [Add Apify for your workspace](#add-apify-for-your-workspace).

### ChatGPT doesn't use Apify

Type `@` in the message box and select the Apify plugin, so ChatGPT uses it for that message. If Apify tools are missing, open Apify on the **Plugins** page and select **Refresh tools**.

### Wrong Apify account

On the **Plugins** page, open Apify and select **Connect another account**. Then choose the correct account on the **Sign in with Apify** page.

To remove ChatGPT's access from the wrong account, revoke it in [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations). If it's an organization account, switch to that organization in Console first.

## Limitations

- ChatGPT waits up to 45 seconds for an Actor run to finish. For longer runs, it can check on the run and fetch the results later in the chat.
- The Apify MCP server doesn't search for or run [full-permission Actors](/mcp#excluded-actors).
- Each Actor run consumes Apify platform usage from your plan on top of any ChatGPT usage. See [Apify billing](/account/billing).

## Related integrations

- [OpenAI Agents SDK integration](/integrations/openai-agents) - Use the Apify MCP server with the OpenAI Agents SDK
- [Codex app integration](/integrations/codex-app) - Install the Apify plugin for Codex in the ChatGPT desktop app
- [Claude.ai integration](/integrations/claude-ai) - Connect Apify to Claude in your browser

## Resources

- [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461) - OpenAI's guide to custom MCP servers, including workspace settings
- [Add custom MCP server](https://developers.openai.com/api/docs/guides/custom-mcp-server) - OpenAI's developer guide to connecting an MCP server to ChatGPT
- [Apify MCP server configurator](https://mcp.apify.com) - Interactive configuration tool for the Apify MCP server
- [Apify MCP documentation](/mcp) - Complete guide to using the Apify MCP server
