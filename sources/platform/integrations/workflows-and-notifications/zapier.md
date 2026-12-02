---
title: Zapier integration
description: Connect Apify Actors to Slack, Google Sheets, Salesforce, and more with Zapier. Trigger workflows when Actor or task runs finish and retrieve results.
sidebar_label: Zapier
slug: /integrations/zapier
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';

With [Apify integration for Zapier](https://zapier.com/apps/apify/integrations), you can connect your Apify Actors to Slack, Trello, Google Sheets, Dropbox, Salesforce, and loads more.

Your Zapier workflows can run Apify Actors or tasks, fetch a web page, fetch items from a dataset, set and get records from key-value stores, look up Actor or task runs, and search Apify Store.

You can use the Zapier integration to trigger a workflow whenever an Actor or a task finishes.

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

![Apify Zapier Trigger 2](../images/zapier-trigger.png)

Then select which trigger you want to use.

![Apify Zapier Trigger 2](../images/zapier-trigger-2.png)

### Step 2: Create a connection to your Apify account

Next, connect your Apify account, or select an account you already connected. The Apify app signs in through Apify Console, so you don't need an API token.

The connection configuration options open in a new tab in your browser.

![Apify Zapier connection](../images/zapier-choose-account.webp)

Choose the account that you want to connect with Zapier. A new window will appear displaying the information that will be shared between Zapier and Apify.

![Integrations OAuth](../images/zapier-allow-access.webp)

Continue by selecting **Allow access**.

The connection is now created and the configuration form closes. You can continue with the Zap configuration and select the Actor you want to use as trigger.

The last step is to test the connection. The **Test Trigger** button lets you test the trigger. The test should prefill data from existing Actor runs you have in Apify. If you don't have any runs, you can create one in Apify Console and then test the connection again.

After a successful test, you can continue with the Zap configuration and set up the action for the Zap.

### Step 3: Set up your Apify action in Zapier

You are able to use any action to follow your Apify trigger. For example, you can use Gmail to send an email about a finished Actor run.

In this guide we'll show you how to use Apify as an action to start an Actor run.

After you select Apify as an action, you need to select the action you want to use. Let's use the **Run Actor** action for this example.

![Zapier Action](../images/zapier-action-1.png)

You need to select the connection you want to use. If you haven't connected your Apify account yet, follow the steps in Step 2.

Next, select the Actor you want to use. **Search Actors from** sets where the **Actor** list comes from: **Apify Store Actors** (default) or **Recently used Actors**. You can also enter an Actor ID or slug, such as `apify~web-scraper`.

We will use the Web Scraper Actor in this example.

![Zapier Action](../images/zapier-action-2.png)

You need to fill the input for the Actor and use the **Continue** button to advance to the next step. Below the input fields, you can set the **Build**, **Timeout**, and **Memory** of the run.

**Run synchronously** controls whether the Zap waits for the run:

- **Yes** (default): the Zap step pauses until the run finishes, then returns its results. The run stops when it reaches the **Timeout**, at most 1 hour.
- **No**: the step returns as soon as the run starts. Get the results later with **Fetch Dataset Items**, or in a second Zap that starts with the **Finished Actor Run** trigger.

In the next step, select **Test step** to check that everything works.

The test runs the Actor on Apify and shows the data in Zapier. When you test the step alone, it waits about 25 seconds and returns the results produced so far. To see all results, test the whole Zap.

![Zapier Action](../images/zapier-action-3.png)

Once you are happy with the test, you can publish the Zap. When it is turned on, it will run the Actor every time the trigger is fired.

## Triggers

Both triggers fire when a run finishes. Use **Statuses** to fire only on some outcomes: **Succeeded**, **Failed**, **Timed Out**, or **Aborted**. Leave it empty to fire on any finished run. The trigger output includes the run details, a link to the run in Apify Console, the `OUTPUT` record of the run's default key-value store, up to 100 items from its default dataset, and links to download the whole dataset as JSON, CSV, Excel, or XML.

### Finished Actor run

Triggers when a run of the selected Actor finishes.

### Finished task run

Triggers when a run of the selected Actor task finishes.

## Actions

Actions run Actors and tasks, fetch web pages, and write to storage.

### Run Actor

Runs an Actor with your input. To run a configuration saved in Apify Console, use **Run Task** instead. For the fields, see [Step 3](#step-3-set-up-your-apify-action-in-zapier).

### Run Actor and fetch results

Runs an Actor, waits for it to finish, and returns the items from its default dataset in one step. **Limit** sets the maximum number of items to return. Leave it empty to return all items. **Fields** takes a comma-separated list of fields to return, such as `title,url,price`.

The run stops at its **Timeout**, at most 1 hour. The action works best for Actors that finish in under 5 minutes. For longer runs, use **Run Actor** with **Run synchronously** set to **No**, then **Fetch Dataset Items**.

### Run task

Runs a saved Actor task. **Run synchronously** works the same as in **Run Actor**. The run stops at the timeout set for the task or its Actor, at most 1 hour. To change part of the task input for one run, enter a JSON object in **Input JSON overrides**. Fields you leave out keep their saved values.

### Abort Actor run

Aborts a ready or running Actor run by its **Run ID**. If you set **Abort gracefully** to **Yes**, the run gets time to save its state before it ends.

### Web Fetch

Fetches one web page, PDF, or other file with the [Web Fetch](https://apify.com/apify/web-fetch) Actor.

Under **Output formats**, set each format you want to **Yes**: **Markdown** (default), **HTML**, **Plain text**, **Links**, or **Raw**. If all formats are **No**, Web Fetch picks a format based on the content type. To send HTTP headers such as `Accept-Language`, add them in **Custom headers**.

The **URL** field takes one `http://` or `https://` URL. To fetch several URLs, use Looping by Zapier and map one URL at a time. The step fails if the page takes more than 25 seconds to fetch. By default, it also fails when the website responds with an error status, such as 404. To return the error page and its status instead, set **Fail on error status** to **No**.

To crawl many pages or a whole website, use **Run Actor** with [Website Content Crawler](https://apify.com/apify/website-content-crawler).

### Set key-value store record

Creates or updates a record in a [key-value store](/storage/key-value-store). Enter the store name or ID in **Key-value store**. If no store with that name exists, the action creates it. An unknown ID returns an error. The **Record value** must be JSON.

### Deprecated actions

The following action is deprecated. You can't add it to new Zaps. Zaps that already use it keep working.

#### Scrape single URL

Runs [Website Content Crawler](https://apify.com/apify/website-content-crawler) on one URL and returns the page as text, Markdown, and HTML. Replace it with [Web Fetch](#web-fetch).

## Searches

Searches find runs, Actors, and stored data.

### Fetch dataset items

Retrieves items from a [dataset](/storage/dataset). Enter the dataset name or ID in **Dataset**. To get the results of a run, map the default dataset ID from a **Run Actor** or **Run Task** step, or from a trigger. You can set **Limit** and **Offset**, and pick fields to return or leave out with **Fields** and **Omit**. The search fails if the dataset doesn't exist or has no items.

### Find last Actor run

Finds the most recent run of an Actor with the selected **Run status**, **Succeeded** by default.

### Find last task run

Finds the most recent run of an Actor task with the selected **Run status**, **Succeeded** by default.

### Get Actor run by ID

Retrieves the details and results of an Actor run by its **Run ID**, for example, to check a run started earlier by **Run Actor** or **Run Task**.

### Get Actor details

Retrieves an Actor's title, description, stats, and default run options. Enter the Actor ID or `username/name` slug, such as `apify/web-scraper`.

### Search Apify Store

Searches [Apify Store](https://apify.com/store) for Actors that match a keyword or use case, such as `linkedin scraper`. **Limit** is 10 by default. To run a result, map its **Actor slug** or **Actor ID** to the **Actor** field of **Run Actor**. The **Actor name** alone doesn't work, because it doesn't include the username.

### Get key-value store record

Retrieves a record from a [key-value store](/storage/key-value-store). If the record is a JSON object, each attribute becomes a separate output field. Plain text and other JSON values come back in the `value` field. Other records, such as PDFs or images, come back as a file. The search fails if the store or the record doesn't exist.

If you have any questions or need help, feel free to reach out to us on our [developer community on Discord](https://discord.com/invite/jyEM2PRvMU).
