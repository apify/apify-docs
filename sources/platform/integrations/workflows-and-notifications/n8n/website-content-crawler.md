---
title: n8n - Website Content Crawler by Apify
description: Use the Website Content Crawler node in n8n to extract clean text and Markdown from websites and feed AI models, RAG pipelines, or LLM frameworks.
sidebar_label: Website Content Crawler
slug: /integrations/n8n/website-content-crawler
toc_max_heading_level: 4
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateTokenStep, CopyTokenStep } from '@site/src/components/ApiToken';

Website Content Crawler from [Apify](https://apify.com/apify/website-content-crawler) lets you extract text content from websites to feed AI models, LLM applications, vector databases, or Retrieval Augmented Generation (RAG) pipelines. It cleans the HTML of irrelevant elements and returns the content as text and Markdown.

To use the Website Content Crawler by Apify node, you need an Apify account and, if you don't use OAuth, an API token, which you can [create in Apify Console](/account/api-tokens#create-api-token). After connecting, you can automate content extraction at scale and incorporate the results into your AI workflows.

<ThirdPartyDisclaimer />

## Prerequisites

Before you begin, make sure you have:

- An [Apify account](https://console.apify.com/)
- An [n8n instance](https://docs.n8n.io/learning-path/) (self‑hosted or cloud)

## n8n Cloud setup

This section explains how to install and connect the Apify node when using n8n Cloud.

### Install

For n8n Cloud users, installation is even simpler and doesn't require manual package entry. Just search and add the node from the canvas.

1. Go to the **Canvas** and open the **nodes panel**
1. Search for **Website Content Crawler by Apify** in the community node registry
1. Select **Install node** to add the Apify node to your instance

![Website Content Crawler by Apify on n8n](images/operations.webp)

:::note Verified community nodes visibility

On n8n Cloud, instance owners can toggle visibility of verified community nodes in the Cloud Admin Panel. Ensure this setting is enabled to install the Website Content Crawler by Apify node.

:::

### Connect

1. In n8n Cloud, select **Create Credential**.
1. Search for **Apify OAuth2 API** and select **Continue**.
1. Select **Connect my account** and authorize with your Apify account.
1. n8n automatically retrieves and stores the OAuth2 tokens.
1. In the Website Content Crawler by Apify node, set **Authentication** to **OAuth2**. The default is **API Key**.

  ![Apify Auth](images/credentials.png)

:::note Cloud API Key management

On n8n Cloud, you can use the API key method if you prefer to manage your credentials manually.
See the [**Connect** section for n8n self-hosted](#connect-self-hosted) for detailed API configuration instructions.

:::

With authentication set up, you can now create workflows that incorporate the Apify node.

## n8n self-hosted setup

This section explains how to install and connect the Apify node when running your own n8n instance.

### Install

If you're running a self-hosted n8n instance, you can install the Apify community node directly from the editor. This process adds the node to your available tools, enabling Apify operations in workflows.

1. Open your n8n instance.
1. Go to **Settings > Community Nodes**.
1. Select **Install**.
1. Enter the npm package name: `@apify/n8n-nodes-apify-content-crawler` (for latest version). To install a specific [version](https://www.npmjs.com/package/@apify/n8n-nodes-apify-content-crawler?activeTab=versions) enter, for example, `@apify/n8n-nodes-apify-content-crawler@0.0.1`.
1. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes and select **Install**.
1. You can now use the node in your workflows.

![Apify Install Node](images/install.png)

<a id="connect-self-hosted"></a>

### Connect

1. Create an account at [Apify](https://console.apify.com/). You can sign up using your email, Gmail, or GitHub account.

    ![Sign up page](../make/images/ai-crawling/wcc-signup.png)

1. To connect your Apify account to a self-hosted n8n instance, use an Apify API token. OAuth2 is available only on n8n Cloud. To get the token, go to **[Settings > API & Integrations](https://console.apify.com/settings/integrations)** in Apify Console.

1. <CreateTokenStep />
1. <CopyTokenStep /> Then, return to your n8n workflow interface.

1. In the Website Content Crawler by Apify node, keep **Authentication** set to **API Key** and select **Create new credential**.
1. In the **API Key** field, paste the API token you copied from Apify and select **Save**.

![Apify token on n8n](images/token.png)

## Website Content Crawler by Apify node

The node starts a [Website Content Crawler](https://apify.com/apify/website-content-crawler) run, waits for it to finish, and returns one n8n item for each crawled page. It has two operations: **Scrape URL** and **Crawl Website**.

The node exposes only the fields listed below. All other Actor input uses the values prefilled in the Actor's input schema, or the Actor's defaults. To set other options, such as URL globs, CSS selectors, or HTML output, run the Actor with your own JSON input through the [Apify node](/integrations/n8n) instead.

### Scrape URL

Extracts the content of a single page. The node limits the crawl to one page.

- **Start URL**: The page to scrape.
- **Crawler Type**: The crawling engine. See [Crawler types](#crawler-types).

### Crawl Website

Crawls one or more websites, starting from the URLs you enter. By default, the Actor also crawls sub-pages of each start URL.

- **Start URLs**: One or more URLs where the crawl starts. Select **Add URL** to add another one.
- **Consider URLs From Sitemaps**: Also enqueue matching URLs from the sitemaps of the start URL domains. Off by default.
- **Crawler Type**: The crawling engine. See [Crawler types](#crawler-types).
- **Max Crawling Depth**: How many links deep to follow from the start URLs. Start URLs have depth `0`. Default: `20`.
- **Max Pages**: The maximum number of pages to crawl, including start URLs and pages with no content. Default: `9999`.

### Crawler types

The **Crawler Type** field offers three engines:

- **Adaptive Switching Between Browser and Raw HTTP** (default): Fast, and renders JavaScript content if present. This is the recommended option.
- **Headless Browser (Firefox+Playwright)**: Reliable, renders JavaScript content, and is the best at avoiding blocking, but it might be slow.
- **Raw HTTP Client (Cheerio)**: The fastest option, but it doesn't render JavaScript content.

### Output data

Each item includes:

- `url`: The URL of the crawled page.
- `crawl`: How and when the page was loaded, including the loaded URL, referrer URL, load time, crawl depth, and HTTP status code.
- `metadata`: Page metadata, such as the canonical URL, title, description, and language code.
- `text`: The page content as plain text.
- `markdown`: The page content as Markdown.

```json title="Sample output (shortened)"
{
  "url": "https://docs.apify.com/academy/web-scraping-for-beginners",
  "crawl": {
    "loadedUrl": "https://docs.apify.com/academy/web-scraping-for-beginners",
    "loadedTime": "2025-04-22T14:33:20.514Z",
    "referrerUrl": "https://docs.apify.com/academy",
    "depth": 1,
    "httpStatusCode": 200
  },
  "metadata": {
    "canonicalUrl": "https://docs.apify.com/academy/web-scraping-for-beginners",
    "title": "Web scraping for beginners | Apify Documentation",
    "description": "Learn the basics of web scraping with a step-by-step tutorial and practical exercises.",
    "languageCode": "en"
  },
  "text": "Web scraping for beginners\n\nWelcome to our comprehensive web scraping tutorial for beginners. This guide will take you through the fundamentals of extracting data from websites, with practical examples and exercises.\n\nWhat is web scraping?\n\nWeb scraping is the process of extracting data from websites. It involves making HTTP requests to web servers, downloading HTML pages, and parsing them to extract the desired information.\n\nWhy learn web scraping?\n\n- Data collection: Gather information for research, analysis, or business intelligence\n- Automation: Save time by automating repetitive data collection tasks\n- Integration: Connect web data with your applications or databases\n- Monitoring: Track changes on websites automatically\n\nGetting started\n\nTo begin web scraping, you'll need to understand the basics of HTML, CSS selectors, and HTTP. This tutorial will guide you through these concepts step by step.\n\n...",
  "markdown": "# Web scraping for beginners\n\nWelcome to our comprehensive web scraping tutorial for beginners. This guide will take you through the fundamentals of extracting data from websites, with practical examples and exercises.\n\n## What is web scraping?\n\nWeb scraping is the process of extracting data from websites. It involves making HTTP requests to web servers, downloading HTML pages, and parsing them to extract the desired information.\n\n## Why learn web scraping?\n\n- **Data collection**: Gather information for research, analysis, or business intelligence\n- **Automation**: Save time by automating repetitive data collection tasks\n- **Integration**: Connect web data with your applications or databases\n- **Monitoring**: Track changes on websites automatically\n\n## Getting started\n\nTo begin web scraping, you'll need to understand the basics of HTML, CSS selectors, and HTTP. This tutorial will guide you through these concepts step by step.\n\n..."
}
```

## Usage as an AI agent tool

You can add the Website Content Crawler by Apify node as a tool for your AI agents.

![Setup AI Agent](./images/setup.webp)

When the node runs as an AI agent tool, each output item contains only the `markdown` field.

### Dynamic URL crawling

In the **Crawl Website** operation, you can let your AI agent fill in the **Start URLs** dynamically. This lets the agent decide which pages to scrape.

Two key parameters to configure for AI agent usage are **Max Crawling Depth** and **Max Pages**. The scraping results are passed into the agent's context, so smaller values help you stay within context limits.

![Apify Configuration](./images/config.png)

### Example usage

Here, the agent was used to find information about Apify's latest blog post. It correctly filled in the URL for the blog and summarized its content.

![Scraping Results](./images/result.png)
