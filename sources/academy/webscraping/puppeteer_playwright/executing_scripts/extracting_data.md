---
title: Extracting data with Puppeteer and Playwright
sidebar_label: Extracting data
description: Learn how to extract data from a page with evaluate functions in Playwright and Puppeteer, then how to parse it in Node.js with a library called Cheerio.
sidebar_position: 2
slug: /puppeteer-playwright/executing-scripts/collecting-data
pagination: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

**Learn how to extract data from a page with evaluate functions in Playwright and Puppeteer, then how to parse it in Node.js with a library called Cheerio.**

---

Now that we know how to execute scripts on a page, we're ready to learn a bit about data extraction. In this lesson, we'll be scraping the on-sale products on the first page of the [Sales collection](https://warehouse-theme-metal.myshopify.com/collections/sales) in the Warehouse store, a demo store run by Shopify. Playwright & Puppeteer offer two main methods for data extraction:

1. Directly in `page.evaluate()` and other evaluate functions such as `page.$$eval()`.
2. In the Node.js context using a parsing library such as [Cheerio](https://www.npmjs.com/package/cheerio)

:::tip Crawlee and parsing with Cheerio

If you are using Crawlee, we highly recommend the [parseWithCheerio](https://crawlee.dev/js/api/playwright-crawler/interface/PlaywrightCrawlingContext#parseWithCheerio) function for unified data extraction syntax. This way, switching between browser and plain HTTP scraping is a breeze.

:::

## Setup

Here is the base setup for our code, upon which we'll be building off of in this lesson:

<Tabs groupId="main">
<TabItem value="Playwright" label="Playwright">

```js
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

// code will go here

await page.waitForTimeout(10000);

await browser.close();
```

</TabItem>
<TabItem value="Puppeteer" label="Puppeteer">

```js
import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

// code will go here

await new Promise((resolve) => setTimeout(resolve, 10000));

await browser.close();
```

</TabItem>
</Tabs>

<!-- > Notice the slightly different syntax between Playwright and Puppeteer with `waitForLoadState('DOMContentLoaded')` and `waitForNavigation({ waitUntil: 'DOMContentLoaded' })`. Sometimes, the differences are fairly subtle like this, but later on we'll run into some more significant differences. -->

## Extracting from the browser context {#extracting-in-page-evaluate}

Whatever is returned from the callback function in `page.evaluate()` will be returned by the evaluate function, which means that we can set it to a variable like so:

```js
const products = await page.evaluate(() => ({ foo: 'bar' }));

console.log(products); // -> { foo: 'bar' }
```

We'll be returning a bunch of product objects from this function, which will be accessible back in our Node.js context after the promise has resolved. Let's now go ahead and write some data extraction code to collect each product:

```js
const products = await page.evaluate(() => {
    const productCards = Array.from(document.querySelectorAll('.product-item'));

    return productCards.map((element) => {
        const name = element.querySelector('.product-item__title').textContent.trim();
        const price = element.querySelector('.price').lastChild.textContent.trim();

        return {
            name,
            price,
        };
    });
});

console.log(products);
```

Each product card has two price elements, the sale price and the original price. `querySelector()` returns the first one, which is the sale price. Its last child node is the text with the amount, so we skip the visually hidden `Sale price` label. When we run this code, we see this logged to our console:

```text
[
  {
    name: 'JBL Flip 4 Waterproof Portable Bluetooth Speaker',
    price: '$74.95'
  },
  {
    name: 'Sony XBR-950G BRAVIA 4K HDR Ultra HD TV',
    price: 'From $1,398.00'
  },
  { name: 'Sony SACS9 10" Active Subwoofer', price: '$158.00' },
  ...
]
```

## Using jQuery {#using-jquery}

Working with `document.querySelector` is cumbersome and quite verbose, but with the `page.addScriptTag()` function and the latest [jQuery CDN link](https://releases.jquery.com/), we can inject jQuery into the current page to gain access to its syntactical sweetness:

```js
await page.addScriptTag({ url: 'https://code.jquery.com/jquery-3.6.0.min.js' });
```

This function will literally append a `<script>` tag to the `<head>` element of the current page, allowing access to jQuery's API when using `page.evaluate()` to run code in the browser context.

Now, since we're able to use jQuery, let's translate our vanilla JavaScript code within the `page.evaluate()` function to jQuery:

```js
await page.addScriptTag({ url: 'https://code.jquery.com/jquery-3.6.0.min.js' });

const products = await page.evaluate(() => {
    const productCards = Array.from($('.product-item'));

    return productCards.map((element) => {
        const card = $(element);

        const name = card.find('.product-item__title').text().trim();
        const price = card.find('.price').first().contents().last().text().trim();

        return {
            name,
            price,
        };
    });
});

console.log(products);
```

Unlike `querySelector()`, jQuery's `find()` returns every matching element, so we use `first()` to keep only the sale price. With that, this will output the same exact result as the code in the previous section.

## Parsing in the Node.js context {#parsing-in-node-context}

One of the most popular parsing libraries for Node.js is [Cheerio](https://www.npmjs.com/package/cheerio), which can be used in tandem with Playwright and Puppeteer. It is extremely beneficial to parse the page's HTML in the Node.js context for a number of reasons:

- You can port the code between headless browser data extraction and plain HTTP data extraction
- You don't have to worry in which context you're working (which can sometimes be confusing)
- Errors are easier to handle when running in the base Node.js context

To install it, we can run the following command within your project's directory:

```shell
npm install cheerio
```

Then, we'll import the `load` function like so:

```js
import { load } from 'cheerio';
```

Finally, we can create a `Cheerio` object based on our page's current content like so:

```js
const $ = load(await page.content());
```

:::caution The $ object is static

The `$` object is a snapshot of the page at the moment we call `load()`. If any content on the page changes later, `$` won't update automatically. To work with the new content, call `load(await page.content())` again.

:::

Here's our full code so far:

<Tabs groupId="main">
<TabItem value="Playwright" label="Playwright">

```js
import { chromium } from 'playwright';
import { load } from 'cheerio';

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

const $ = load(await page.content());

// code will go here

await browser.close();
```

</TabItem>
<TabItem value="Puppeteer" label="Puppeteer">

```js
import puppeteer from 'puppeteer';
import { load } from 'cheerio';

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

const $ = load(await page.content());

// code will go here

await browser.close();
```

</TabItem>
</Tabs>

Now, to loop through all of the products, we'll make use of the `$` object and loop through them while safely in the server-side context rather than running the code in the browser. Notice that this code is nearly exactly the same as the jQuery code above - it is just not running inside of a `page.evaluate()` in the browser context.

```js
const $ = load(await page.content());

const productCards = Array.from($('.product-item'));

const products = productCards.map((element) => {
    const card = $(element);

    const name = card.find('.product-item__title').text().trim();
    const price = card.find('.price').first().contents().last().text().trim();

    return {
        name,
        price,
    };
});

console.log(products);
```

## Final code

Here's what our final optimized code looks like:

<Tabs groupId="main">
<TabItem value="Playwright" label="Playwright">

```js
import { chromium } from 'playwright';
import { load } from 'cheerio';

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

const $ = load(await page.content());

const productCards = Array.from($('.product-item'));

const products = productCards.map((element) => {
    const card = $(element);

    const name = card.find('.product-item__title').text().trim();
    const price = card.find('.price').first().contents().last().text().trim();

    return {
        name,
        price,
    };
});

console.log(products);

await browser.close();
```

</TabItem>
<TabItem value="Puppeteer" label="Puppeteer">

```js
import puppeteer from 'puppeteer';
import { load } from 'cheerio';

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://warehouse-theme-metal.myshopify.com/collections/sales');

const $ = load(await page.content());

const productCards = Array.from($('.product-item'));

const products = productCards.map((element) => {
    const card = $(element);

    const name = card.find('.product-item__title').text().trim();
    const price = card.find('.price').first().contents().last().text().trim();

    return {
        name,
        price,
    };
});

console.log(products);

await browser.close();
```

</TabItem>
</Tabs>

## Next up {#next}

Our [next lesson](../reading_intercepting_requests.md) will be discussing something super cool - request interception and reading data from requests and responses. It's like using DevTools, except programmatically!
