---
title: Apify Agent Skills
sidebar_label: Agent Skills
description: Install Apify Agent Skills to give a coding agent tested workflows for scraping, Actor development, actorization, and building Apify integrations.
sidebar_position: 3
slug: /agents/skills
---

import ApifyPluginSkillPrompts from '@site/sources/_partials/_apify-plugin-skill-prompts.mdx';

Agent Skills are instructions your agent loads on demand when it needs Apify-specific procedural knowledge. Each skill describes a multi-step workflow that Apify has already validated, so the agent follows a known-good sequence instead of improvising one.

Skills layer on top of a connection you already have, whether that's a [plugin](/agents/plugins) or the [MCP server](/mcp) on its own. The [For AI agents](/agents) overview shows how they relate to the other pieces.

## Install

The simplest route is a [plugin](/agents/plugins), which ships the skills already installed. To see which agents get the skills this way, check [coverage by agent](/agents/plugins#coverage-by-agent).

To install the skills on their own, for an agent without a plugin or alongside a hand-configured MCP server, use the skills CLI:

```bash
npx skills add apify/agent-skills
```

The skills work in Claude Code, Grok Build (formerly Cursor), Windsurf, Codex, and Gemini CLI. Run the command again to pick up new skill versions.

In Claude Code, you can also add the skills marketplace and install skills one at a time:

```text
/plugin marketplace add https://github.com/apify/agent-skills
/plugin install apify-ultimate-scraper@apify-agent-skills
```

Standalone skills call Apify through the [Apify CLI](/cli), so install it with `npm install -g apify-cli` and run `apify login`. In headless environments such as CI, set the `APIFY_TOKEN` environment variable to an [API token](/account/api-tokens#create-api-token) instead. The supported Node.js version is listed in the `engines` field of the [Apify CLI `package.json`](https://github.com/apify/apify-cli/blob/master/package.json).

Agents that discover skills on their own can read the index at [`apify.com/.well-known/agent-skills/index.json`](https://apify.com/.well-known/agent-skills/index.json). It lists the standalone skills in the [Agent Skills specification](https://agentskills.io) format, with a link and a content digest for each `SKILL.md`.

## Available skills

| Skill | What it does | Where you get it |
| :--- | :--- | :--- |
| `apify-ultimate-scraper` | Routes a scraping request to the right Actor and drives multi-step extraction and lead-generation workflows. | Plugins and skills CLI |
| `apify-actor-development` | Covers the full Actor lifecycle: template selection, development, local testing, output schemas, and deployment with `apify push`. | Plugins and skills CLI |
| `apify-actorization` | Converts an existing JavaScript, TypeScript, Python, or CLI project into an Apify Actor. | Plugins and skills CLI |
| `apify-generate-output-schema` | Generates dataset and key-value store schemas for an existing Actor. | Plugins |
| `apify-sdk-integration` | Integrates Actor execution into an application using the `apify-client` package. | Plugins |
| `apify-integration-development` | Designs and builds an official Apify integration for another product, such as a workflow-automation app, an agent plugin, or an AI framework package. See [Build with the integration skill](/integrations/integrate#build-with-the-integration-skill). | Skills CLI |

The two sets differ. Plugins bundle `apify-generate-output-schema` and `apify-sdk-integration`. The skills CLI covers output schemas in `apify-actor-development` and offers `apify-integration-development` instead.

Browse the [Apify skills registry](https://skills.sh/apify/agent-skills) for the full list and each skill's contents.

## Write a prompt that triggers a skill

A skill fires when your request matches its purpose, so describe the outcome you want and let the agent pick the skill:

<ApifyPluginSkillPrompts />

With a plugin installed, the [`apify` routing agent](/agents/plugins#whats-included) handles the match on agents that bundle it.

:::caution Skills can edit your files

The Actor development, actorization, and integration skills write to your project. Review their changes before you commit or deploy.

:::

## Related resources

- [Apify plugin](/agents/plugins) - The skills, the MCP server, and the routing agent in one install
- [Apify MCP server](/mcp) - The live connection that pairs with skills
- [Build Actors with AI](/actors/development/quick-start/build-with-ai) - The Actor lifecycle driven from a coding agent
- [Build with the integration skill](/integrations/integrate#build-with-the-integration-skill) - Build an official Apify integration from a coding agent
- [Apify skills registry](https://skills.sh/apify/agent-skills) - The source of every published skill
