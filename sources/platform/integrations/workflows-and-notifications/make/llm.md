---
title: Make - LLMs Actor integration
description: Use Apify Scraper for LLMs in Make to query Google Search, scrape top results, and return clean Markdown for AI assistants and RAG pipelines.
sidebar_label: LLMs
slug: /integrations/make/llm
toc_max_heading_level: 4
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateTokenStep, CopyTokenStep } from '@site/src/components/ApiToken';

Use the Apify Scraper for LLMs module in [Make](https://www.make.com/) to query Google Search, scrape the top results, and return clean Markdown for AI assistants and RAG pipelines.

<ThirdPartyDisclaimer />

## Apify Scraper for LLMs

Apify Scraper for LLMs from [Apify](https://apify.com) is a web browsing app for RAG pipelines and AI agents. Its modules run the [RAG Web Browser](https://apify.com/apify/rag-web-browser) Actor, which queries Google Search, scrapes the top results, and returns page content as Markdown for downstream AI processing.

To use these modules, you need an [Apify account](https://console.apify.com) and, if you don't use OAuth, an API token, which you can [create in Apify Console](/account/api-tokens#create-api-token). After connecting, you can automate content extraction and integrate results into your AI workflows.

## Connect Apify Scraper for LLMs

1. Create an account at [Apify](https://console.apify.com/). You can sign up using your email, Gmail, or GitHub account.

    ![Apify sign-up page with the RAG Web Browser Actor](images/llm/rag-signup.png)

1. To connect your Apify account to Make, you can use an OAuth connection (recommended) or an Apify API token. To get the token, go to **[Settings > API & Integrations](https://console.apify.com/settings/integrations)** in Apify Console.

1. <CreateTokenStep />
1. <CopyTokenStep /> Then, return to your Make scenario.

1. In Make, select **Add** to open the **Create a connection** dialog of the chosen Apify Scraper module.
1. In the **API token** field, paste your token, provide a clear **Connection name**, and select **Save**.

    ![Make connection dialog with completed API token and connection name fields for Apify Scraper module](images/llm/apify-token-for-module-on-make.png)

Once connected, you can build workflows that search the web, extract content, and pass it to your AI applications.

## Apify Scraper for LLMs modules

The app has two modules: **Apify Scraper for LLMs (Standard Settings)** and **Apify Scraper for LLMs (Advanced Settings)**. Both start a RAG Web Browser run, wait for it to finish, and then output each scraped page as a separate bundle.

Both modules work in two modes, depending on what you enter in **Search term or URL**:

- _Search mode_ (keywords)
  - Queries Google Search with your keywords (supports advanced operators)
  - Retrieves the top N organic results
  - Loads each result and extracts its content
- _Direct URL mode_ (URL)
  - Loads the specific URL and extracts its content
  - Skips Google Search and ignores **Maximum results**

### Standard Settings module

Use the Standard Settings module to search the web and extract content with the Actor's default settings. It has these fields:

- **Search term or URL**: Google Search keywords or the URL of a specific web page.
- **Maximum results**: The number of top organic Google Search results to scrape, from 1 to 100. The Actor default is 3.
- **Output formats**: Plain text, Markdown, HTML, or any combination. The Actor default is Markdown.
- **Remove cookie warnings**: Close or remove cookie consent dialogs. On by default. Has an effect only with the browser scraping tool.
- **Enable debug mode**: Store timing information for each page under `crawl.debug`. Off by default.

**Remove cookie warnings** and **Enable debug mode** appear after you turn on **Advanced settings** in the module.

The Standard Settings module loads pages with a raw HTTP client, which doesn't render JavaScript. For JavaScript-heavy websites, use the Advanced Settings module and set **Select a scraping tool** to **Browser (uses Playwright)**.

#### Output data

```json title="Sample output (shortened)"
{
  "query": "web browser for RAG pipelines -site:reddit.com",
  "crawl": {
    "httpStatusCode": 200,
    "httpStatusMessage": "OK",
    "loadedAt": "2025-06-30T10:15:23.456Z",
    "uniqueKey": "https://example.com/article",
    "requestStatus": "handled"
  },
  "searchResult": {
    "title": "Building RAG Pipelines with Web Browsers",
    "description": "Integrate web browsing into your RAG pipeline for real-time retrieval.",
    "url": "https://example.com/article",
    "resultType": "ORGANIC",
    "rank": 1
  },
  "metadata": {
    "title": "Building RAG Pipelines with Web Browsers",
    "description": "Add web browsing to RAG systems",
    "languageCode": "en",
    "url": "https://example.com/article"
  },
  "markdown": "# Building RAG Pipelines with Web Browsers\n\n..."
}
```

The page content is in the top-level `text`, `markdown`, and `html` fields, one for each output format you selected.

### Advanced Settings module

Use the Advanced Settings module to control how the Actor searches and loads pages. It returns the same output as the Standard Settings module. Besides the Standard Settings fields, it has these fields:

- **Request timeout**: The maximum time in seconds for the whole request, including Google Search and scraping. The Actor skips pages that don't load within this time. The Actor default is 40 seconds.
- **SERP proxy group**: The Apify Proxy group for fetching Google Search results, `GOOGLE_SERP` (the Actor default) or `SHADER`.
- **SERP max retries**: How many times to retry fetching Google Search results on error. The Actor default is 2.
- **Proxy configuration**: The Apify Proxy configuration for scraping the target pages, as JSON. Defaults to `{ "useApifyProxy": true }`.
- **Select a scraping tool**: **Browser (uses Playwright)** handles JavaScript-heavy websites. **Raw HTTP** is about twice as fast but doesn't run JavaScript. The Actor default is Raw HTTP.
- **Remove HTML elements (CSS selector)**: Elements to remove before extracting content. By default, the Actor removes navigation, footers, scripts, dialogs, and similar elements.
- **HTML transformer**: **None** (default) only removes the elements in **Remove HTML elements (CSS selector)**. **Readable text** also tries to extract the main article content.
- **Desired browsing concurrency**: The number of browsers to run in parallel, from 0 to 50. Defaults to 5.
- **Target page max retries**: How many times to retry loading a target page on error, from 1 to 3. Defaults to 3.
- **Target page dynamic content timeout**: The maximum time in seconds to wait for dynamic content to load. Defaults to 10. Applies only to the browser scraping tool.

### Use cases

- Quick information retrieval for AI assistants
- General web search integration and Q&A
- Extracting content from JavaScript-heavy sites
- Building specialized knowledge bases and research workflows

### Best practices

To get the best search results, use specific keywords and operators, and exclude unwanted domains with `-site:`. To improve content quality, adjust the elements to remove and try the **Readable text** HTML transformer. If a bundle has empty content, check its `crawl.requestStatus` and `crawl.httpStatusCode` fields. If pages are missing from the results, increase **Request timeout**.

## Other scrapers available

Looking for more scrapers? You can access any of thousands of our scrapers on Apify Store by using the [general Apify connections on Make](https://www.make.com/en/integrations/apify).
