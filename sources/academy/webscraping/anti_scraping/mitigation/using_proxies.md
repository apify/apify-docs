---
title: Using proxies
description: Learn how to use proxies in your scrapers, rotate them automatically with Crawlee, check which proxy served each request, and switch to Apify Proxy.
sidebar_position: 2
slug: /anti-scraping/mitigation/using-proxies
pagination: true
---

**Learn how to use proxies in your scrapers, rotate them automatically with Crawlee, check which proxy served each request, and switch to Apify Proxy.**

---

[Crawlee](https://crawlee.dev) is an open-source web scraping and browser automation library. Because proxies are so widely used in the scraping world, Crawlee has built-in features for implementing them in an effective way. One of the main functionalities that comes baked into Crawlee is proxy rotation, which spreads requests across a pool of proxies. Crawlee gives each [session](https://crawlee.dev/js/docs/guides/session-management) its own proxy from the pool and reuses it for all of that session's requests.

## Implementing proxies in a scraper {#implementing-proxies}

Let's start with a Crawlee scraper. It needs a Node.js project with `crawlee` installed (`npm install crawlee`) and `"type": "module"` set in `package.json`, because the code uses `import` and top-level `await`.

Paste the following code into a new file called `proxies.js`. It enqueues the products on the first page of the [Sales](https://warehouse-theme-metal.myshopify.com/collections/sales) collection of a demo store, then makes a request to each product page and scrapes its URL and title:

```js title="proxies.js"
import { CheerioCrawler } from 'crawlee';

const crawler = new CheerioCrawler();

crawler.router.addDefaultHandler(async ({ enqueueLinks, log }) => {
    log.info('Looking for product detail pages');
    await enqueueLinks({ selector: '.product-list a.product-item__title', label: 'DETAIL' });
});

crawler.router.addHandler('DETAIL', async ({ $, request, pushData, log }) => {
    log.info(`Product detail page: ${request.url}`);
    await pushData({
        url: request.url,
        title: $('.product-meta__title').text().trim(),
    });
});

await crawler.run(['https://warehouse-theme-metal.myshopify.com/collections/sales']);
crawler.log.info('Exporting data');
await crawler.exportData('dataset.json');
await crawler.exportData('dataset.csv');
```

Before adding any proxies, run the scraper to confirm it works on its own. If something fails later, you'll know the proxies are to blame, not the scraper or your setup:

```text
$ node proxies.js
INFO  CheerioCrawler: Starting the crawler.
INFO  CheerioCrawler: Looking for product detail pages
INFO  CheerioCrawler: Product detail page: https://warehouse-theme-metal.myshopify.com/products/sony-xbr-65x950g-65-class-64-5-diag-bravia-4k-hdr-ultra-hd-tv
INFO  CheerioCrawler: Product detail page: https://warehouse-theme-metal.myshopify.com/products/klipsch-r-120sw-powerful-detailed-home-speaker-set-of-1
...
INFO  CheerioCrawler: Finished! Total 25 requests: 25 succeeded, 0 failed. {"terminal":true}
INFO  CheerioCrawler: Exporting data
...
```

:::tip Build it step by step

If you'd like to learn how to build such a scraper step by step, see the [Using a framework](../../scraping_basics_javascript/12_framework.md) lesson of the [Web scraping basics for JavaScript devs](../../scraping_basics_javascript/index.md) course.

:::

In order to implement a proxy pool, we will first need some proxies. We'll try the free [Fast proxy tester and scraper](https://apify.com/mstephen190/proxy-scraper) Actor from Apify Store to get a list of free public proxies.

:::caution Free proxies

Free proxies are often slow or offline, so expect some of them to fail. They're also a security risk: whoever runs a proxy can see every site you visit through it, and can read or change any plain-HTTP traffic. Don't send anything sensitive through free proxies.

:::

Next, we'll need to set up a [`ProxyConfiguration`](https://crawlee.dev/js/api/core/class/ProxyConfiguration), give it our custom proxies, and pass it into our crawler's options. See the following code for how to change the beginning of `proxies.js`:

```js
// highlight-next-line
import { CheerioCrawler, ProxyConfiguration } from 'crawlee';

const proxyConfiguration = new ProxyConfiguration({
    proxyUrls: ['http://192.0.2.10:3128', 'http://198.51.100.20:8080', 'http://203.0.113.30:3128'],
});
// highlight-next-line
const crawler = new CheerioCrawler({ proxyConfiguration });

// ...
```

We have a proxy pool! The addresses above are placeholders, so replace them with the proxies you got from the proxy scraper. Usually, a proxy pool is much larger than this, but a three-proxy pool should be okay for tutorial purposes.

The crawler will now automatically rotate through the proxies we provided in the `proxyUrls` option.

## A bit about debugging proxies {#debugging-proxies}

How can we check that our scraper is using the proxies we provided it, and more importantly, how can we debug proxies within the scraper? Crawlee passes each handler a context object. Besides `$`, `request`, and the other helpers, it has a `proxyInfo` key, where we can find useful data about the proxy used to make the request.

Add `proxyInfo` to the existing `DETAIL` handler and log it:

```js
// highlight-next-line
crawler.router.addHandler('DETAIL', async ({ $, request, pushData, log, proxyInfo }) => {
    // console.log pretty-prints the object, unlike log.info
    // highlight-next-line
    console.log(proxyInfo);
    log.info(`Product detail page: ${request.url}`);
    // ...
});
```

After modifying your code to log `proxyInfo` to the console and running the scraper, you're going to see some logs which look like this:

```text
$ node proxies.js
...
{
  sessionId: 'session_bOhBbNllfJ',
  url: 'http://198.51.100.20:8080',
  username: '',
  password: '',
  hostname: '198.51.100.20',
  port: '8080',
  proxyTier: undefined
}
INFO  CheerioCrawler: Product detail page: https://warehouse-theme-metal.myshopify.com/products/sony-xbr-65x950g-65-class-64-5-diag-bravia-4k-hdr-ultra-hd-tv
...
{
  sessionId: 'session_Uj7aBGaQlk',
  url: 'http://192.0.2.10:3128',
  username: '',
  password: '',
  hostname: '192.0.2.10',
  port: '3128',
  proxyTier: undefined
}
...
```

These logs confirm that our proxies are being used and rotated successfully by Crawlee, and can also be used to debug slow or broken proxies.

## Switch to Apify Proxy

The Apify SDK, which builds on Crawlee, integrates with [Apify Proxy](https://apify.com/proxy), a service that provides access to pools of both residential and datacenter IP addresses. A `proxyConfiguration` using Apify Proxy needs the `apify` package, which doesn't come with `crawlee`, so install it first with `npm install apify`. Then the configuration might look something like this:

```js
import { Actor } from 'apify';
import { CheerioCrawler } from 'crawlee';

const proxyConfiguration = await Actor.createProxyConfiguration({
    countryCode: 'US',
});
const crawler = new CheerioCrawler({ proxyConfiguration });

// ...
```

Notice that we didn't provide it a list of proxy URLs. Apify Proxy serves as the proxy pool. It defaults to datacenter IP addresses, which are the fastest and most affordable, but also the most likely to be blocked by anti-scraping protections. Setting `countryCode` to `US` limits the IP addresses to US ones. If they get blocked, you can switch to more expensive types of proxies, such as [residential proxies](/proxy/residential-proxy) or the Apify [Unblocker](/proxy/unblocker).

On the Apify platform, the SDK finds your credentials on its own. When you run the scraper locally, set the `APIFY_TOKEN` or `APIFY_PROXY_PASSWORD` environment variable first. Without them, the SDK logs a warning, and your requests won't go through Apify Proxy.

## Next up {#next}

In the next lesson, we'll use two npm packages to [generate and inject browser fingerprints](./generating_fingerprints.md). To learn why fingerprints matter, see [browser fingerprinting](../techniques/fingerprinting.md).
