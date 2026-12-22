---
title: "Solution: Rotating proxies and sessions"
description: Learn firsthand how to rotate proxies and sessions in order to avoid the majority of the most common anti-scraping protections.
sidebar_position: 6
sidebar_label: VI - Rotating proxies/sessions
slug: /expert-scraping-with-apify/solutions/rotating-proxies
pagination: true
---

**Learn firsthand how to rotate proxies and sessions in order to avoid the majority of the most common anti-scraping protections.**

---

If you take a look at our current code for the Amazon scraping Actor, you might notice this snippet:

```js
const proxyConfiguration = await Actor.createProxyConfiguration({
    groups: ['RESIDENTIAL'],
    countryCode: 'US', // prices in USD, not in proxy's country currency
});
```

The starter comes with this configuration ready, so we haven't had to think about it so far. When you [create a `ProxyConfiguration`](../../../webscraping/anti_scraping/mitigation/using_proxies.md) and pass it to a crawler, Crawlee will make the crawler automatically rotate through the proxies. This entire time, we've been using the `RESIDENTIAL` proxy group to avoid being blocked by Amazon.

:::tip Try it without proxies

Go ahead and try commenting out the proxy configuration code then running the scraper. What happens?

:::

In order to rotate sessions, we must utilize the [`SessionPool`](https://crawlee.dev/api/core/class/SessionPool), which our crawler has actually been using all along, because the `useSessionPool` option is `true` by default. The SessionPool advances the concept of proxy rotation by tying proxies to user-like sessions and rotating those instead. In addition to a proxy, each user-like session has cookies attached to it and, potentially, a browser fingerprint as well.

## Configuring SessionPool {#configuring-session-pool}

Let's go ahead and add a `sessionPoolOptions` key to our crawler's configuration so that we can modify the default settings:

```js
const crawler = new CheerioCrawler({
    proxyConfiguration,
    maxRequestRetries: 10,
    // This is where our session pool
    // configuration lives
    sessionPoolOptions: {
        // We can add options for each
        // session created by the session
        // pool here
        sessionOptions: {

        },
    },
    requestHandler: router,
});
```

Now, we'll use the `maxUsageCount` key to force each session to be thrown away after 5 uses and `maxErrorScore` to trash a session once it receives an error.

```js
const crawler = new CheerioCrawler({
    proxyConfiguration,
    maxRequestRetries: 10,
    sessionPoolOptions: {
        sessionOptions: {
            maxUsageCount: 5,
            maxErrorScore: 1,
        },
    },
    requestHandler: router,
});
```

And that's it! We've successfully configured the session pool to match the task's requirements.

## Limiting proxy location

The scraper already uses proxies only from the US, thanks to the `countryCode` key in our `ProxyConfiguration`:

```js
const proxyConfiguration = await Actor.createProxyConfiguration({
    groups: ['RESIDENTIAL'],
    countryCode: 'US',
});
```

Amazon adjusts the page to the location of the visitor. If our scraper used proxies from all over the world, Amazon would show prices in many different currencies, and we wouldn't be able to compare them. With proxies from the US, all prices are in US dollars.

## Quiz answers

**Q: What are the different types of proxies that Apify proxy offers? What are the main differences between them?**

**A:** Datacenter, residential, and Google SERP proxies with sub-groups. Datacenter proxies are fast and cheap but have a higher chance of being blocked on certain sites in comparison to residential proxies, which are IP addresses located in homes and offices around the world. Google SERP proxies are specifically for Google.

**Q: Which proxy groups do users get on the free plan? Can they access the proxy from their computer?**

**A:** The free plan includes 5 datacenter proxy IPs. Free users can also use residential proxies, Google SERP proxies, and Unblocker, which are paid from the plan's monthly prepaid usage. The [Proxy](https://console.apify.com/proxy/groups) page in Apify Console shows which proxy groups your account can use. Free users can use Apify Proxy only from Actors running on the Apify platform, not from their own computer. Paid plans remove this restriction.

**Q: How can you prevent an error from occurring if one of the proxy groups that a user has is removed? What are the best practices for these scenarios?**

**A:** By making the proxy for the scraper to use be configurable by the user through the Actor's input. That way, they can switch proxies if the Actor stops working due to proxy-related issues. It can also be done by using the `AUTO` proxy instead of specific groups.

**Q: Does it make sense to rotate proxies when you are logged into a website?**

**A:** No, because most websites tie an IP address to a session. If you start making requests with cookies used with a different IP address, the website might see it as unusual activity and either block the scraper or automatically log out.

**Q: How do you make the scraper use proxies only from the US?**

**A:** Set `countryCode: 'US'` in the options of `Actor.createProxyConfiguration()`, as shown in [Limiting proxy location](#limiting-proxy-location). When you connect to Apify Proxy without the SDK, add the `country` parameter to the [proxy username](/proxy#username-parameters) instead.

**Q: What do you need to do to rotate a proxy (one proxy usually has one IP)? How does this differ for CheerioCrawler and PuppeteerCrawler?**

**A:** Each new request through Apify Proxy automatically gets a different proxy. Sessions can also be used to automatically do this. While proxy rotation is fairly straightforward for Cheerio, it's more complex in Puppeteer, as you have to retire the browser each time a new proxy is rotated in. The SessionPool will automatically retire a browser when a session is retired. Sessions can be manually retired with `session.retire()`.

**Q: Name a few different ways how a website can prevent you from scraping it.**

**A:** IP detection and rate-limiting, browser/fingerprint detection, user behavior tracking, etc.

## Wrap up {#wrap-up}

In this solution, you learned one of the most important concepts in web scraping - proxy/session rotation. With your newfound knowledge of the SessionPool, you'll be (practically) unstoppable!
