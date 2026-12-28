---
title: Unblocker proxy
sidebar_label: Unblocker
description: Bypass anti-bot and anti-captcha systems automatically when scraping, without building or maintaining your own bypass logic for blocked websites.
sidebar_position: 10.5
slug: /proxy/unblocker
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Unblocker is a proxy service designed to scrape any website - from pages without protections to those heavily protected by bot detection and CAPTCHA challenges. Instead of building and maintaining your own detection-bypass logic, you can route requests through Unblocker, which automatically handles many common protection mechanisms.

This makes it a good choice for accessing websites with advanced bot protection while keeping your scraping code simple.

Pricing is based on Unblocker units, which are separate from [compute units](/actors/running/usage-and-resources/compute-units). Each request costs a base amount for the page fetch, plus units for any add-ons Unblocker needed to get the page. For details, see [Pricing](#pricing).

## Connect to Unblocker

Connecting to Unblocker works the same way as [datacenter proxy](./datacenter_proxy.md), with two differences:

- The `groups` [username parameter](./index.md#username-parameters) must always specify `UNBLOCKER`.
- Unblocker selects the country automatically, so you rarely need to set `country`.

Unlike [datacenter](./datacenter_proxy.md) or [residential](./residential_proxy.md) proxies, Unblocker has no [session](./index.md#sessions) parameter, so you can't keep the same IP address across requests.

### How to set a proxy group

When using [standard libraries and languages](./datacenter_proxy.md), specify the `groups` parameter in the [username](./index.md#username-parameters) as `groups-UNBLOCKER`.

For example, your proxy URL when using the [got-scraping](https://www.npmjs.com/package/got-scraping) JavaScript library will look like this:

```js
const proxyUrl = 'http://groups-UNBLOCKER:<YOUR_PROXY_PASSWORD>@proxy.apify.com:8000';
```

In the [Apify SDK](/sdk) you set `groups` in your proxy configuration:

<Tabs groupId="main">
<TabItem value="JavaScript" label="JavaScript">

```js
import { Actor } from 'apify';

await Actor.init();
// ...
const proxyConfiguration = await Actor.createProxyConfiguration({
    groups: ['UNBLOCKER'],
});
// ...
await Actor.exit();
```

</TabItem>
<TabItem value="Python" label="Python">

```python
from apify import Actor

async def main():
    async with Actor:
        # ...
        proxy_configuration = await Actor.create_proxy_configuration(groups=['UNBLOCKER'])
        # ...
```

</TabItem>
</Tabs>

### How to set a proxy country

Unblocker selects the best available country automatically based on the target website. You don't need to set a country in most cases.

If you need requests to come from a specific country, specify the `country` [username parameter](./index.md#username-parameters) as `country-COUNTRY-CODE`. For example, to target Japan, set the username to `groups-UNBLOCKER,country-JP`.

:::tip Let Unblocker decide

Only set a country when your use case requires it (for example, geo-restricted content). Setting a country limits the pool of available IP addresses and can reduce how effectively Unblocker bypasses anti-bot protection.

:::

In the [Apify SDK](/sdk) you set the country in your proxy configuration using two-letter [country codes](https://laendercode.net/en/2-letter-list.html):

<Tabs groupId="main">
<TabItem value="JavaScript" label="JavaScript">

```js
import { Actor } from 'apify';

await Actor.init();
// ...
const proxyConfiguration = await Actor.createProxyConfiguration({
    groups: ['UNBLOCKER'],
    countryCode: 'FR',
});
// ...
await Actor.exit();
```

</TabItem>
<TabItem value="Python" label="Python">

```python
from apify import Actor

async def main():
    async with Actor:
        # ...
        proxy_configuration = await Actor.create_proxy_configuration(
            groups=['UNBLOCKER'],
            country_code='FR',
        )
        # ...
```

</TabItem>
</Tabs>

## Pricing

Unblocker units are priced per 1,000 at a rate that depends on your plan. For current rates, see [Apify pricing](https://apify.com/pricing). Your consumption is displayed on your [proxy usage dashboard](https://console.apify.com/proxy/usage) in Apify Console.

Each successful request costs 3 units for the page fetch. When the website blocks a plain fetch, Unblocker adds what it needs to get the page, and each add-on is charged on top:

| Add-on | Units |
| --- | --- |
| Page fetch | 3 |
| + Premium proxy | +3 |
| + Captcha solving | +4 |
| + Browser rendering | +10 |

Add-ons stack, so a request costs 3, 6, 10 or 20 units. For example, a request that needed captcha solving also went through a premium proxy, so it costs 3 + 3 + 4 = 10 units.

Unblocker always starts with the cheapest method and switches to a more powerful one only when the website blocks the request, so you pay for the least that works. If Unblocker can't get a response from the website, you aren't charged.

If you set a `country`, Unblocker always uses a premium proxy, so each request costs at least 6 units.

To see what a request cost, check the `x-apify-unblocker-units` response header. Each successful response includes it with the number of units the request used.

## Related features

- [Datacenter proxy](./datacenter_proxy.md)
- [Residential proxy](./residential_proxy.md)
- [Google SERP proxy](./google_serp_proxy.md)
- [Anti-scraping techniques](/academy/anti-scraping/techniques)
