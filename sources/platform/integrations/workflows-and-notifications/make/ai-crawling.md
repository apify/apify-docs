---
title: Make - AI crawling Actor integration
description: Use Apify Scraper for AI Crawling in Make to extract clean Markdown from websites and feed AI models, RAG pipelines, or LLM frameworks at scale.
sidebar_label: AI Crawling
slug: /integrations/make/ai-crawling
toc_max_heading_level: 4
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { CreateTokenStep, CopyTokenStep } from '@site/src/components/ApiToken';

Use the Apify Scraper for AI Crawling module in [Make](https://www.make.com/) to extract clean Markdown from websites and feed AI models, RAG pipelines, or LLM frameworks at scale.

<ThirdPartyDisclaimer />

## Apify Scraper for AI Crawling

Apify Scraper for AI Crawling from [Apify](https://apify.com/) lets you extract text content from websites to feed AI models, LLM applications, vector databases, or Retrieval Augmented Generation (RAG) pipelines. Its modules run the [Website Content Crawler](https://apify.com/apify/website-content-crawler) Actor, which removes navigation, footers, and other irrelevant elements and returns each page as Markdown.

To use these modules, you need an [Apify account](https://console.apify.com) and an API token, which you can [create in Apify Console](/account/api-tokens#create-api-token). After connecting, you can automate content extraction at scale and incorporate the results into your AI workflows.

## Connect Apify Scraper for AI Crawling

1. Create an account at [Apify](https://console.apify.com/). You can sign up using your email, Gmail, or GitHub account.

    ![Sign up page](images/ai-crawling/wcc-signup.png)

1. To connect your Apify account to Make, you need an Apify API token. To get the token, go to **[Settings > API & Integrations](https://console.apify.com/settings/integrations)** in Apify Console.

1. <CreateTokenStep />
1. <CopyTokenStep /> Then, return to your Make scenario.

1. In Make, select **Add** to open the **Create a connection** dialog of the chosen Apify Scraper module.
1. In the **API token** field, paste the API token you copied from Apify. Provide a clear **Connection name**, and select **Save**.

    ![Make API token](images/ai-crawling/apify-token-for-module-on-make.png)

Once connected, you can build workflows to automate website extraction and integrate results into your AI applications.

## Apify Scraper for AI Crawling modules

The app has two modules: Standard Settings and Advanced Settings. Both start a Website Content Crawler run, wait for it to finish, and then output each crawled page as a separate bundle.

### Standard Settings module

Use the Standard Settings module to crawl a website with the Actor's default settings. It has two fields:

- **Start URLs**: One or more URLs where the crawler starts. The crawler also crawls sub-pages of each URL. For example, for `https://example.com/blog`, it also crawls `https://example.com/blog/post`.
- **Crawler type**: Adaptive switching between a browser and raw HTTP, a headless Firefox browser, or a raw HTTP client (Cheerio). The raw HTTP client is the fastest, but it doesn't render JavaScript content.

The module doesn't set crawl limits, so the Actor defaults apply: it follows links up to 20 levels deep from the start URLs, with no practical page limit. To cap the crawl, use the Advanced Settings module.

### Advanced Settings module

Use the Advanced Settings module to control how far the crawler goes. Besides **Start URLs**, it has these fields:

- **Crawler type**: A stealthy Firefox browser (default), a headless Chrome browser, or a raw HTTP client (Cheerio). This module has no adaptive option. The Actor marks the Chrome option as deprecated and uses Firefox instead.
- **Consider URLs from Sitemaps**: The crawler also looks for sitemaps on the domains of the start URLs and crawls the matching pages it finds there. Off by default.
- **Max crawling depth**: How many links the crawler follows from the start URLs. Start URLs have depth `0`. Set it to `0` to crawl only the start URLs. Defaults to `20`.
- **Max pages**: The maximum number of pages to crawl, including the start URLs. Defaults to `9999999`, which is effectively unlimited, so set it to keep the crawl small.

### How the crawler processes pages

Both modules use the Actor's default content processing. The crawler skips pages that report the same canonical URL as a page it already crawled, so a page can be missing from the results even though the crawler visited it.

### Output data

Both modules return the same fields for each crawled page:

- `url`: The crawled URL.
- `crawl`: The loaded URL, load time, referrer URL, crawl depth, and HTTP status code.
- `metadata`: The canonical URL, title, description, author, keywords, and language code.
- `text`: The page content as plain text.
- `markdown`: The page content as Markdown.

```json title="Sample output (shortened)"
{
  "url": "https://docs.apify.com/academy/scraping-basics-javascript",
  "crawl": {
    "loadedUrl": "https://docs.apify.com/academy/scraping-basics-javascript",
    "loadedTime": "2025-04-22T14:33:20.514Z",
    "referrerUrl": "https://docs.apify.com/academy",
    "depth": 1,
    "httpStatusCode": 200
  },
  "metadata": {
    "canonicalUrl": "https://docs.apify.com/academy/scraping-basics-javascript",
    "title": "Web scraping basics for JavaScript devs | Apify Documentation",
    "description": "Learn how to use JavaScript to extract information from websites in this practical course, starting from the absolute basics.",
    "languageCode": "en"
  },
  "text": "Web scraping basics for JavaScript devs\n\nWelcome to our comprehensive web scraping tutorial for beginners. This guide will take you through the fundamentals of extracting data from websites, with practical examples and exercises.\n\n...",
  "markdown": "# Web scraping basics for JavaScript devs\n\nWelcome to our comprehensive web scraping tutorial for beginners. This guide will take you through the fundamentals of extracting data from websites, with practical examples and exercises.\n\n..."
}
```

## Other scrapers available

Looking for more scrapers? You can access any of thousands of our scrapers on Apify Store by using the [general Apify connections on Make](https://www.make.com/en/integrations/apify).
