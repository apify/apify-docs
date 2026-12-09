---
title: Zapier integration
description: Connect Apify Actors to Slack, Google Sheets, Salesforce, and more with Zapier. Run Actors, fetch web pages, and build Zaps from AI tools like Claude.
sidebar_label: Zapier
slug: /integrations/zapier
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';

With [Apify integration for Zapier](https://zapier.com/apps/apify/integrations), you can connect your Apify Actors to Slack, Trello, Google Sheets, Dropbox, Salesforce, and more.

Zaps are automated workflows in Zapier. Your Zaps can run Actors and tasks, send requests to [Server Actors](/actors/running/server-actors), and fetch a web page. They can search Apify Store, read datasets, read and write key-value store records, and look up or abort Actor runs. A Zap can also start whenever an Actor or a task run finishes.

You can build Zaps in the Zap editor, or describe a workflow to an AI tool like Claude, ChatGPT, or Grok Build (formerly Cursor) and let it build the Zap for you. For the full list of operations, see [Triggers](#triggers), [Actions](#actions), and [Searches](#searches).

<ThirdPartyDisclaimer />

## Connect Apify with Zapier

To use the Apify integration on Zapier, you will need to:

- Have an [Apify account](https://console.apify.com/).
- Have a [Zapier account](https://zapier.com/).

### Step 1: Create Zap and find Apify on Zapier

Once you have your Zapier account ready and you are successfully logged in, you can create your first Zap.

Go to the Zaps section and find the **Create Zap** button.

In the create Zap form, you can choose whether you want to use Apify as the trigger or action for the Zap.

Select **Trigger** and find Apify using the search box.

![Zapier app search with Apify as the first result](../images/zapier-trigger.png)

Then select which trigger you want to use.

![Apify triggers in Zapier: Finished Actor Run and Finished Task Run](../images/zapier-trigger-2.png)

### Step 2: Create a connection to your Apify account

Now connect your Apify account.

Next to **Connect to Apify**, use the **Select** button. If you already connected an account, select it instead.

The connection configuration options open in a new tab in your browser.

![Apify Zapier connection](../images/zapier-choose-account.webp)

Choose the account that you want to connect with Zapier. A new window will appear displaying the information that will be shared between Zapier and Apify.

![Integrations OAuth](../images/zapier-allow-access.webp)

Continue by selecting the **Allow Access** button.

The connection is now created and the configuration form closes. You can continue with the Zap configuration and select the Actor you want to use as trigger.

The last step is to test the connection. The **Test Trigger** button lets you test the trigger. The test should prefill data from existing Actor runs you have in Apify. If you don't have any runs, you can create one in [Apify Console](https://console.apify.com/) and then test the connection again.

After a successful test, you can continue with the Zap configuration and set up the action for the Zap.

### Step 3: Set up your Apify action in Zapier

You can use any action to follow your Apify trigger. For example, you can use Gmail to send an email about a finished Actor run.

This guide shows how to use Apify as an action to start an Actor run.

After you select Apify as an action, select the action you want to use. This example uses the **Run Actor** action. To get a real-time response from a Server Actor instead, use the [Send Server Actor Request](#send-server-actor-request) action.

Select the connection you want to use. If you don't have any connections, create a new one by selecting **Sign in** and following the steps in [Create a connection to your Apify account](#step-2-create-a-connection-to-your-apify-account).

Next, select the Actor you want to use. In **Search Actors from**, choose **Apify Store Actors** or **Recently used Actors**, then pick the Actor in the **Actor** field. You can also enter an Actor ID or slug, such as `apify~web-scraper`. This example uses the [Web Scraper](https://apify.com/apify/web-scraper) Actor.

Fill in the input for the Actor and select **Continue** to advance to the next step.

The **Run synchronously** field controls whether the Zap waits for the run:

- **Yes** (default) - The step waits until the run finishes and passes its results to the next steps. The run stops at its timeout, which can't exceed 1 hour.
- **No** - The step returns as soon as the run starts. Get the results later with the **Fetch Dataset Items** search, or in a second Zap that starts with the **Finished Actor Run** trigger.

Use the **Test step** button to test the action. It starts the Actor run on Apify and shows its data in Zapier. When you test a single step, Zapier waits about 25 seconds and shows the results produced so far. Test the whole Zap to see all results.

When the test passes, publish the Zap. Once you turn it on, the Zap runs the Actor every time the trigger fires.

## Build Apify Zaps with AI tools

Describe an automation to an AI tool, such as Claude, ChatGPT, or Grok Build (formerly Cursor), and it builds a Zap that connects Apify with your other apps. Zapier keeps the Zap running after the conversation ends. The Zap starts on a schedule, a webhook, or an app event, like a finished Actor run.

AI tools can use all Apify [triggers](#triggers), [actions](#actions), and [searches](#searches). Zapier handles authentication with each connected app, so you don't give your Apify credentials to the AI tools.

To build a Zap from an AI tool:

1. Connect your Apify account in Zapier, as described in [Create a connection to your Apify account](#step-2-create-a-connection-to-your-apify-account).
1. Connect Zapier to Claude or ChatGPT, or add Zapier to the Grok Build desktop app (formerly Cursor). For other AI tools, follow the [Zapier MCP quickstart](https://docs.zapier.com/mcp/get-started/quickstart).
1. Describe the workflow and ask the AI tool to build it as a Zap.

The AI tool connects through Zapier MCP, a hosted Model Context Protocol (MCP) server at `https://mcp.zapier.com/api/v1/connect`. For availability, plans, and pricing, see Zapier's guide to [building Zaps from an AI tool](https://docs.zapier.com/zaps/get-started-with-zaps).

### Example: Collect Google Maps leads weekly

This prompt builds a Zap that collects places from Google Maps every week and saves them to a Google Sheet. Before you send it, replace the search term, location, and spreadsheet name with your own, and make sure your Google Sheets account is also connected in Zapier.

```prompt title="Build a Zap that saves Google Maps places to a sheet"
Use Zapier to build a Zap that runs every Monday at 9 AM.
It uses the Apify "Run Actor and Fetch Results" action to run the Actor compass~crawler-google-places,
searching for "coffee shops" in "Austin, TX" with at most 50 places.
For each place, add a row with its title, address, rating, and website to the "Leads" Google Sheet.
```

The AI tool shows you a build plan first. Check the plan, let the AI tool test the draft, and then ask it to publish the Zap.

## Triggers

Triggers start a Zap when something happens in your Apify account.

### Finished Actor run

Triggers when a run of the selected Actor finishes.

### Finished task run

Triggers when a run of the selected task finishes.

## Actions

Actions run Actors and tasks, send requests to Server Actors, fetch web pages, and write data to Apify.

### Run Actor

Runs an Apify Actor with your input. To run a configuration saved in Apify Console, use **Run Task** instead.

### Run task

Runs a saved Actor task. To run an Actor with custom input, use **Run Actor** instead.

### Run Actor and fetch results

Runs an Actor, waits for it to finish, and returns the items from its default dataset. You can limit the number of items and choose which fields to return.

This action works best for Actors that finish in under 5 minutes. For longer runs, use **Run Actor** with **Run synchronously** set to **No**, then **Fetch Dataset Items**.

### Send Server Actor request

Sends one request to a [Server Actor](/actors/running/server-actors) and returns its response, without waiting for a run to start. A Server Actor answers HTTP requests in real time, like a web API. To start a run, or to use an Actor that isn't a Server Actor, use **Run Actor** instead. For a Server Actor that's only an MCP server, connect an MCP client to its [MCP URL](/actors/running/server-actors#use-server-actors-as-mcp-servers).

Configure the action:

- **Actor**: Choose a Server Actor from Apify Store. To use a Server Actor that isn't in the list, such as your own private one, enter its Actor ID, slug, or URL.
- **Endpoint**: Choose one of the endpoints from the Actor's [web server schema](/actors/development/actor-definition/web-server-schema). The action then shows the endpoint's parameters as fields. If the Actor doesn't list its endpoints, or you need another path, choose **Custom path**. The Actor's README describes its endpoints.
- **Method**, **Path**, **Query parameters**, and **Body (JSON)**: Enter these when you choose **Custom path**.

![Send Server Actor Request action in Zapier with the Web Fetch Actor, its Fetch a URL (GET) endpoint, and the endpoint's fields](../images/zapier-send-server-actor-request.webp)

The action returns the response as **HTTP status**, **Content type**, and **Response body**. It parses a JSON body into fields that later steps can map, and returns other text as a string. It doesn't follow redirects, and it fails on an error status or a binary response. The Actor must answer within about 25 seconds, because Zapier stops a step after 30 seconds.

:::caution The Actor may charge for a timed-out request

If the Actor doesn't answer in time, the step fails with "The Actor didn't answer in time", but the Actor may still [charge for the request](/actors/running/server-actors#billing).

:::

### Web Fetch

Fetches a web page, PDF, or other file using the [Web Fetch](https://apify.com/apify/web-fetch) Actor. It returns the content as Markdown, HTML, plain text, a list of links, or the raw content. If you don't select any format, Web Fetch picks one based on the content type.

By default, the step fails when the website responds with an error status, such as 404. To get the error page and its status instead, set **Fail on error status** to **No**. To crawl many pages or a whole website, use **Run Actor** with [Website Content Crawler](https://apify.com/apify/website-content-crawler).

### Abort Actor run

Aborts a ready or running Actor run by its ID. Use it to stop a run you no longer need or one that takes too long.

### Set key-value store record

Creates or updates a record in a [key-value store](/storage/key-value-store). Read the value later with **Get Key-Value Store Record**.

### Legacy actions

The legacy **Scrape Single URL** action no longer appears in new Zaps. Existing Zaps that use it keep working. Use **Web Fetch** instead.

## Searches

Searches look up data in your Apify account and in Apify Store.

### Fetch dataset items

Fetches items from a [dataset](/storage/dataset).

### Get Actor details

Retrieves the details of an Actor, such as its title, description, and whether it's public.

### Get Actor run by ID

Retrieves the details and results of an Actor run by its ID. Use it to check the status or get the output of a run started earlier, for example by **Run Actor** or **Run Task**.

### Find last Actor run

Finds the most recent run of an Actor with the selected status.

### Find last task run

Finds the most recent run of a task with the selected status.

### Get key-value store record

Gets a record from a [key-value store](/storage/key-value-store).

### Search Apify Store

Searches Apify Store for Actors that match a keyword or use case, such as "linkedin scraper" or "google maps". To run an Actor from the results, map its **Actor ID** or **Actor slug** to the **Actor** field of **Run Actor**.

If you have any questions or need help, feel free to reach out to us on our [developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
