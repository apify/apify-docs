---
title: Proxy
description: Learn to anonymously access websites in scraping/automation jobs. Improve data outputs and efficiency of bots, and access websites from various geographies.
sidebar_label: Overview
sidebar_position: 0
category: platform
slug: /proxy
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Card from "@site/src/components/Card";
import CardGrid from "@site/src/components/CardGrid";

[Apify Proxy](https://apify.com/proxy) lets you rotate IP addresses when scraping to avoid geographic [blocking](/academy/anti-scraping/techniques). Use it from your [Actors](../actors/index.mdx) or any application that supports HTTP proxies. Apify monitors the IP pool's health and rotates addresses to prevent IP-based blocking.

Your proxy settings and password are on the [Proxy](https://console.apify.com/proxy) page in Apify Console. For pricing, see [apify.com/pricing](https://apify.com/pricing).

## Proxy types

Each proxy type has distinct advantages, disadvantages, and pricing. Use them to access websites from different geographies and with different levels of anonymity. To check whether your plan includes enough datacenter IP addresses, [estimate how many you need](./estimate-ip-addresses.md).

<CardGrid>
    <Card
        title="Datacenter proxy"
        desc="The fastest and cheapest option. It uses datacenters to change your IP address. Other users' activity can get these IPs blocked."
        to="/proxy/datacenter-proxy"
    />
    <Card
        title="Residential proxy"
        desc="IP addresses located in homes and offices around the world. These IPs are the least likely to be blocked."
        to="/proxy/residential-proxy"
    />
    <Card
        title="Google SERP proxy"
        desc="Download and extract data from Google Search Engine Result Pages (SERPs). You can select country and language to get localized results."
        to="/proxy/google-serp-proxy"
    />
    <Card
        title="Unblocker"
        desc="Automatically bypasses anti-bot and anti-captcha systems using built-in smart routing, so you don't need to detect or solve challenges yourself."
        to="/proxy/unblocker"
    />
</CardGrid>

## Quickstart

Using Apify Proxy takes just a couple of lines of code with the [Apify SDKs](/sdk):

<Tabs groupId="main">
<TabItem value="JavaScript SDK with PuppeteerCrawler" label="JavaScript SDK with PuppeteerCrawler">

```javascript
import { Actor } from 'apify';
import { PuppeteerCrawler } from 'crawlee';

await Actor.init();

const proxyConfiguration = await Actor.createProxyConfiguration();

const crawler = new PuppeteerCrawler({
    proxyConfiguration,
    async requestHandler({ page }) {
        console.log(await page.content());
    },
});

await crawler.run(['https://proxy.apify.com/?format=json']);

await Actor.exit();
```

</TabItem>
<TabItem value="Python SDK with `requests`" label="Python SDK with requests">

```python
import requests, asyncio
from apify import Actor

async def main():
    async with Actor:
        proxy_configuration = await Actor.create_proxy_configuration()
        proxy_url = await proxy_configuration.new_url()

        proxies = {
            'http': proxy_url,
            'https': proxy_url,
        }

        response = requests.get('https://api.apify.com/v2/browser-info', proxies=proxies)
        print(response.text)

if __name__ == '__main__':
    asyncio.run(main())
```

</TabItem>
</Tabs>

For more examples connecting to Apify Proxy from the SDKs and other libraries:

* [Datacenter proxy](./datacenter_proxy.md#examples)
* [Residential proxy](./residential_proxy.md#connect-to-residential-proxy)
* [Google SERP proxy](./google_serp_proxy.md#examples)
* [Unblocker](./unblocker.md#connect-to-unblocker)
* [Apify SDK JavaScript](/sdk/js/docs/guides/proxy-management)
* [Apify SDK Python](/sdk/python/docs/concepts/proxy-management)
* [Crawlee](https://crawlee.dev/docs/guides/proxy-management)

## Connection settings

To connect to Apify Proxy, you use the [HTTP proxy protocol](https://en.wikipedia.org/wiki/Proxy_server#Web_proxy_servers). Configure your HTTP client to use the proxy server at the Apify Proxy hostname, and provide your Apify Proxy password and the parameters described below.

The full connection string has the following format:

```text
<protocol>://<username>:<password>@<hostname>:<port>
```

The protocol is `https` or `http` for [external connections](#external-connection), and `http` for [connections from Actors](#connection-from-actors).

:::caution Password security

Apify charges all usage of Apify Proxy with your password to your account. Don't share the password with untrusted parties. Over HTTP (port `8000`), your client sends the password unencrypted, so don't connect over HTTP from insecure networks. If your HTTP client supports connecting to a proxy over HTTPS, use HTTPS (port `8443`) for external connections.

:::

### External connection

To connect to Apify Proxy from outside the Apify platform, you need a paid Apify plan (to prevent abuse).
To test Apify Proxy before subscribing, [contact Apify support](https://apify.com/contact).

| Parameter | Value / explanation |
| :--- | :--- |
| Hostname | `proxy.apify.com` |
| Port | `8000` for HTTP, `8443` for HTTPS |
| Username | Specifies the proxy parameters such as groups, [session](#sessions) and location. See [username parameters](#username-parameters) below for details. <br/>**Note**: this is not your Apify username. |
| Password | Apify Proxy password. Your password is displayed on the [Proxy](https://console.apify.com/proxy/groups) page in Apify Console. <br/>**Note**: this is not your Apify account password. |

:::caution External connections

If you use these parameters from Actors running on the Apify platform, the connection is still treated as external. It won't work on the Free plan, and on paid plans you'll be charged for external data transfer. Use the [Connection from Actors](#connection-from-actors) parameters instead.

:::

Both ports work the same way, except that HTTPS encrypts the connection between your client and Apify Proxy.

Example connection strings for external connections:

```text
http://auto:apify_proxy_EaAFg6CFhc4eKk54Q1HbGDEiUTrk480uZv03@proxy.apify.com:8000
https://auto:apify_proxy_EaAFg6CFhc4eKk54Q1HbGDEiUTrk480uZv03@proxy.apify.com:8443
```

### Connection from Actors

To connect from Actors running on the Apify platform, use the built-in proxy configuration tools in the [Apify SDK JavaScript](/sdk/js/docs/guides/proxy-management) or [Apify SDK Python](/sdk/python/docs/concepts/proxy-management).

To connect manually instead, find the configuration values in the [environment variables](../actors/development/programming_interface/environment_variables.md) provided to the Actor.
This connects you directly through Apify infrastructure, bypassing the public Internet, which improves connection speed and avoids external data transfer charges.
Connections from Actors use HTTP. They don't support HTTPS.

| Parameter | Source / explanation |
| :--- | :--- |
| Hostname | `APIFY_PROXY_HOSTNAME` environment variable |
| Port | `APIFY_PROXY_PORT` environment variable |
| Username | Specifies the proxy parameters such as groups, [session](#sessions) and location. See [username parameters](#username-parameters) below for details. <br/>**Note**: this is not your Apify username. |
| Password | `APIFY_PROXY_PASSWORD` environment variable. Valid only for the current run. |

Example connection string creation:

```js
const { APIFY_PROXY_HOSTNAME, APIFY_PROXY_PORT, APIFY_PROXY_PASSWORD } = process.env;
const connectionString = `http://auto:${APIFY_PROXY_PASSWORD}@${APIFY_PROXY_HOSTNAME}:${APIFY_PROXY_PORT}`;
```

## Username parameters

The `username` field enables you to pass parameters like **[groups](#proxy-groups)**, **[session ID](#sessions)** and **country** for your proxy connection.

For example, if you're using [datacenter proxies](./datacenter_proxy.md) and want to use the `new_job_123` session using the `SHADER` group, the username will be:

```text
groups-SHADER,session-new_job_123
```

The table below describes the available parameters.

<table class="table table-bordered table-condensed">
    <thead>
        <tr>
            <td>Parameter</td>
            <td>Type</td>
            <td>Description</td>
        </tr>
    </thead>
    <tbody>
    <tr>
        <th><code>groups</code></th>
        <td>Optional</td>
        <td>
            Set proxied requests to use servers from the selected groups:
            <br/>- <code>groups-[group name]</code> when using [datacenter proxies](./datacenter_proxy.md). If you leave out <code>groups</code>, Apify Proxy uses [automatic mode](#automatic-mode).
            <br/>- <code>groups-RESIDENTIAL</code> when using [residential proxies](./residential_proxy.md).
            <br/>- <code>groups-GOOGLE_SERP</code> when using [Google SERP proxies](./google_serp_proxy.md).
            <br/>- <code>groups-UNBLOCKER</code> when using [Unblocker](./unblocker.md).
            <br/>- <code>groups-GROUP1+GROUP2</code> when using multiple groups.
        </td>
    </tr>
    <tr>
        <th><code>session</code></th>
        <td>Optional</td>
        <td>
            <p>If specified to <code>session-new_job_123</code>, for example, all proxied requests with the same session identifier are routed through the same IP address. If not specified, each proxied request is assigned a randomly picked least used IP address.</p>
            <p>The session string can only contain numbers (0–9), letters (a-z or A-Z), dot (.), underscore (_), a tilde (~). The maximum length is 50 characters.</p>
            <p>Session management may work differently for residential and SERP proxies. Check the relevant documentation for details.</p>
        </td>
    </tr>
    <tr>
        <th><code>country</code></th>
        <td>Optional</td>
        <td>
            If specified, all proxied requests will use proxy servers from a selected country. Note that if there are no proxy servers from the specified country, the connection will fail. For example <code>groups-SHADER,country-US</code> uses proxies from the <code>SHADER</code> group located in the USA. By default, the proxy uses all available proxy servers from all countries.<br/><br/>For <a href="/proxy/residential-proxy#how-to-set-a-state">residential proxies</a>, you can also target US states using the <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US">ISO 3166-2:US</a> format: <code>country-US_XX</code>, where <code>XX</code> is the two-letter state abbreviation. For example, <code>groups-RESIDENTIAL,country-US_CA</code> targets California.
        </td>
    </tr>
    </tbody>
</table>

To specify only some parameters, provide those and omit the rest. To use the default behavior (not specifying `groups`, `session`, or `country`), set the username to `auto` (a placeholder, since the username cannot be empty). Without `groups`, Apify Proxy selects groups in [automatic mode](#automatic-mode).

## IP address rotation {#ip-address-rotation}

Web scrapers can rotate the IP addresses they use to access websites. They assign each request a different IP address, which makes it appear like they are all coming from different users. This improves performance and data throughput.

Depending on whether you use a [browser](https://apify.com/apify/web-scraper) or [HTTP requests](https://apify.com/apify/cheerio-scraper) for your scraping jobs, IP address rotation works differently.

* Browser - a different IP address is used for each browser.
* HTTP request - a different IP address is used for each request.

Use [sessions](#sessions) to control how you rotate IP addresses. See the guide [Anti-scraping techniques](/academy/anti-scraping/techniques) to learn more about IP address rotation and Apify's findings on how blocking works.

## Sessions

Sessions allow you to use the same IP address for multiple connections. When you need to keep a session (for example, to stay logged in to a website), keep the same proxy, and so the same IP address. Switching the IP address, by contrast, helps you avoid being blocked.

To set a new session, pass the `session` parameter in your [username](#username-parameters) field when connecting to a proxy. This will serve as the session's ID and an IP address will be assigned to it. To [use that IP address in other requests](/proxy/datacenter-proxy#connect-to-datacenter-proxies), pass that same session ID in the username field.

We recommend the [SessionPool](https://crawlee.dev/api/core/class/SessionPool) abstraction for managing sessions. The created session will then store information such as cookies and can be used to generate [browser fingerprints](/academy/anti-scraping/mitigation/generating-fingerprints). You can also assign custom user data such as authorization tokens and specific headers.
Sessions are available for [datacenter](./datacenter_proxy.md) and [residential](./residential_proxy.md#session-persistence) proxies. For datacenter proxies, a session persists for **26 hours**. For residential proxies, it persists for around **30 minutes**. Google SERP proxies do not support sessions.

## Proxy groups

You can see which proxy groups you have access to on the [Proxy page](https://console.apify.com/proxy/groups) in Apify Console. To use a specific proxy group (or multiple groups), specify it in the `username` parameter. Separate group names with `+`, for example `groups-SHADER+BUYPROXIES94952`.

### Automatic mode

If you set the username to `auto` or leave out the `groups` parameter, Apify Proxy uses automatic mode. It selects from all datacenter proxy groups your account can use, which includes the shared groups in your plan and any [dedicated groups](./datacenter_proxy.md#dedicated-proxy-groups) you bought. Apify excludes specific groups from automatic mode. To use one of them, name it in `groups`.

Automatic mode selects datacenter proxies. To use [residential proxies](./residential_proxy.md), [Google SERP proxies](./google_serp_proxy.md), or [Unblocker](./unblocker.md), name the group, as in `groups-RESIDENTIAL`.

## Proxy IP addresses

If you need to allow communication to `proxy.apify.com`, add the following IP addresses to your firewall rule or whitelist:

* `18.208.102.16`
* `35.171.134.41`
* `54.86.46.232`
* `34.199.3.62`
* `100.56.36.137`
* `184.196.50.194`

## Troubleshooting

To view your connection status to [Apify Proxy](https://apify.com/proxy), open the URL below in the browser using the proxy. [http://proxy.apify.com/](http://proxy.apify.com/). If the proxy connection is working, the page should look something like this:

![Apify Proxy status page](./images/proxy-status.png)

To test that your requests are proxied and IP addresses are being [rotated](/academy/anti-scraping/techniques) correctly, open the following API endpoint via the proxy. It shows information about the client IP address.

https://api.apify.com/v2/browser-info/

### A different approach to `502 Bad Gateway`

Sometimes the `502` status code is not comprehensive enough. Therefore, Apify Proxy uses `590-599` codes instead to provide more insight:

* `590 Non Successful`: upstream responded with non-200 status code.
* `591 RESERVED`: *this status code is reserved for further use.*
* `592 Status Code Out Of Range`: upstream responded with status code different than 100–999.
* `593 Not Found`: DNS lookup failed, indicating either [`EAI_NODATA`](https://github.com/libuv/libuv/blob/cdbba74d7a756587a696fb3545051f9a525b85ac/include/uv.h#L82) or [`EAI_NONAME`](https://github.com/libuv/libuv/blob/cdbba74d7a756587a696fb3545051f9a525b85ac/include/uv.h#L83).
* `594 Connection Refused`: upstream refused connection.
* `595 Connection Reset`: connection reset due to loss of connection or timeout.
* `596 Broken Pipe`: trying to write on a closed socket.
* `597 Auth Failed`: incorrect upstream credentials.
* `598 RESERVED`: *this status code is reserved for further use.*
* `599 Upstream Error`: generic upstream error.

The typical issues behind these codes are:

* `590` and `592` indicate an issue on the upstream side.
* `593` indicates an incorrect `proxy-chain` configuration.
* `594`, `595` and `596` may occur due to connection loss.
* `597` indicates incorrect upstream credentials.
* `599` is a generic error, where the above is not applicable.

  Note that Apify Proxy is based on the [proxy-chain](https://github.com/apify/proxy-chain) open-source `npm` package developed and maintained by Apify.
  You can find the details of the above errors and their implementation there.

## Next steps

* [Usage and resources](/actors/running/usage-and-resources) - how proxy traffic counts toward what a run costs.
* [Anti-scraping protections](/academy/anti-scraping) - why websites block and how proxies help you avoid it.
* [Limits](/account/limits) - the limits that apply to your account.
