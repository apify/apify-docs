---
title: Apify AI
description: Use Apify AI, the chat agent in Apify Console, to find and run Actors, work with results, and manage tasks and schedules. Learn about approvals and free usage.
sidebar_position: 2
category: platform
slug: /account/apify-ai
---

Apify AI is a chat agent inside [Apify Console](https://console.apify.com). Describe the job you want done, and Apify AI picks the right [Actors](/actors), runs them, and works with the results in the chat. It uses the same search and execution backend as [Apify Store](https://apify.com/store) search and the [Apify MCP server](/mcp).

## Access Apify AI

To use Apify AI, sign in to Apify Console. Then select **Apify AI** in the left-side panel. Each time you select it, a new conversation starts. To return to an earlier conversation, open the history menu next to the **Apify AI** item.

You can also start a conversation from:

- The Apify Store search bar. Type a question or a description of a task, then select **Ask Apify AI**. If your text reads like a question, **Ask Apify AI** is the first option in the list.
- The **Ask Apify AI** card on the Console dashboard.

## What you can do with Apify AI

Apify AI can:

- Search Apify Store for Actors that match your goal and compare them, including their [input schema](/actors/development/actor-definition/input-schema) and [pricing](/actors/store#pricing-models).
- Run an Actor with input that Apify AI fills in from your description.
- Read results from [datasets](/storage/dataset) and [key-value stores](/storage/key-value-store), then summarize them or answer questions about them.
- Check the status and logs of your [runs](/actors/running/runs-and-builds), and abort a run.
- Create and update [tasks](/actors/running/tasks) and [schedules](/actors/running/schedules).
- Build a new Actor from a description.
- Work with files you attach to a message. You can attach up to 5 files of up to 16 MB each, as images, PDF, JSON, NDJSON, CSV, plain text, Markdown, HTML, XLSX, DOCX, or ZIP files.

When you leave the chat page, Apify AI keeps working on the answer, so you can come back to it later.

In an [organization](/account/collaboration/organization), each member has their own conversations, but Apify AI uses the organization account's resources and billing.

To help improve Apify AI, rate its responses with a thumbs up or down.

## Approvals and costs

Apify AI asks for your approval before it runs an Actor from Apify Store or changes anything in your account:

- To run an Actor, Apify AI shows a card with the Actor and its run options. Select **Run once**, **Run and allow for this chat**, or **Don't run**.
- To create or change a task, schedule, or other resource, Apify AI shows a card titled **Apify AI wants to make a change**. Select **Allow** to allow it once, or open **More ways to allow** and select **Allow for this chat**.

Actors that Apify AI runs are billed like any other Actor run, according to each Actor's [pricing](/actors/store#pricing-models).

To run code, for example to build an Actor or process files, Apify AI starts a sandbox, an isolated environment that runs as an Actor on your account. The sandbox is billed while it runs. It doesn't show an approval card. The **Sandbox** panel in the chat shows how much it has cost so far, and the sandbox stops on its own when it's idle.

## Free usage and models

Every account gets $1 of free Apify AI usage per 24-hour window, on both free and paid [plans](https://apify.com/pricing). The window starts with your first message and resets 24 hours later. Members of an organization share the organization's allowance.

Free usage covers only the default AI model, Claude Haiku. Actor runs and the sandbox are billed to your account separately, as described in [Approvals and costs](#approvals-and-costs).

You can switch to a more capable model, such as Claude Sonnet or Claude Opus, in the model menu. Other models are always billed to your Apify account. Before the first paid message with a model in a conversation, Apify AI shows the model's token prices and asks for your approval. For the price of each model, see the [Apify AI Inference](https://apify.com/apify/aws-bedrock-proxy) Actor.

When you use up your free usage, Apify AI asks whether to continue the conversation with paid usage, billed to your Apify account. If you decline, Apify AI asks again with your next message until your free usage resets.

## Excluded Actors

Apify AI can run most Actors in Apify Store. For security reasons, it excludes full-permission Actors.

A [full-permission Actor](/actors/running/permissions#full-permission-actors) can access your entire account and all its data. In Apify AI, the AI model chooses which Actors to run, and you can let it run an Actor again in a chat without asking. For that reason, Apify doesn't let it run Actors that have full access to your account.

## Limitations

Apify AI can't do the following. Use the relevant pages in Apify Console instead:

- [Publishing](/actors/publishing) Actors to Apify Store
- Configuring [integrations](/integrations) and webhooks
- Checking your [billing](/account/billing) and usage. Apify AI can't read them, so cost figures in its answers are estimates.
- Exporting a full dataset. Apify AI reads results in batches of 20 items, so to download every item, open the dataset in Apify Console.

Each conversation starts fresh. Apify AI doesn't carry what you told it in one conversation into another. To continue earlier work, open the conversation from the history menu.

## Search ranking

Search ranking in Apify AI weighs factors similar to the [Actor quality score](/actors/publishing/quality-score), as Apify Store search and the MCP server `search-actors` tool do. Search ranking and the quality score are separate systems, but they correlate strongly: Actors with higher quality scores tend to rank higher in search. To improve your Actor's visibility, focus on improving its quality score.

## Related

- [Apify MCP server](/mcp) - the programmatic interface to the same backend for external AI agents and CLIs.
- [Actor quality score](/actors/publishing/quality-score) - the metric that correlates with search ranking across surfaces.
- [Apify Console](/account/console) - the web application where Apify AI lives.
