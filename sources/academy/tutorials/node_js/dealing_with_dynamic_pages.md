---
title: How to scrape from dynamic pages
description: Learn about dynamic pages and dynamic content. How can we find out if a page is dynamic? How do we programmatically scrape dynamic content?
sidebar_position: 14.4
slug: /node-js/dealing-with-dynamic-pages
---

import Example from '!!raw-loader!roa-loader!./dealing_with_dynamic_pages.js';

**Learn about dynamic pages and dynamic content. How can we find out if a page is dynamic? How do we programmatically scrape dynamic content?**

---

## A quick experiment {#quick-experiment}

The [Warehouse store](https://warehouse-theme-metal.myshopify.com/) is a demo store run by Shopify. Each product page there ends with a **You may also like** section, which recommends other products from the store. We have been tasked to scrape the title, price, and image of each recommended product from the page of the [JBL Flip 4 speaker](https://warehouse-theme-metal.myshopify.com/products/jbl-flip-4-waterproof-portable-bluetooth-speaker).

![Recommended products in the Warehouse store](./images/you-may-also-like.webp)

First, create a file called **dynamic.js** and copy-paste the following boiler plate code into it:

```js
import { CheerioCrawler } from 'crawlee';

const crawler = new CheerioCrawler({
    requestHandler: async ({ $, request }) => {
        // We'll put our logic here in a minute
    },
});

await crawler.addRequests([{ url: 'https://warehouse-theme-metal.myshopify.com/products/jbl-flip-4-waterproof-portable-bluetooth-speaker' }]);

await crawler.run();
```

If you're in a brand new project, don't forget to initialize your project, then install the necessary dependencies:

```shell
# this command will initialize your project
# and install the "crawlee" and "cheerio" packages
npm init -y && npm i crawlee
```

Now, let's write some data extraction code to extract each product's data. This should look familiar if you went through the [Web scraping basics for JavaScript devs](/academy/scraping-basics-javascript) course:

```js
import { CheerioCrawler } from 'crawlee';

const BASE_URL = 'https://warehouse-theme-metal.myshopify.com';

const crawler = new CheerioCrawler({
    requestHandler: async ({ $, request }) => {
        const products = $('.product-recommendations .product-item');

        const results = [...products].map((product) => {
            const elem = $(product);

            const title = elem.find('.product-item__title').text().trim();
            const price = elem.find('.price').first().contents().last().text().trim();
            const image = elem.find('.product-item__primary-image').attr('src');

            return {
                title,
                price,
                image: new URL(image, BASE_URL).href,
            };
        });

        console.log(results);
    },
});

await crawler.run([{ url: 'https://warehouse-theme-metal.myshopify.com/products/jbl-flip-4-waterproof-portable-bluetooth-speaker' }]);
```

> Here, we are using the [`Array.prototype.map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) function to loop through all of the product elements and save them into an array we call `results` all at the same time.

Products on sale show two prices, the sale price and the original one, and both have the `price` class. Cheerio's `find()` returns both, so we use `first()` to keep the sale price, and `contents().last()` to skip the visually hidden `Sale price` label.

After running it, you might expect a list of products. **But wait...** What's that being logged to the console?

```text
[]
```

The scraper found no products at all. This is strange, because in the browser, we can see the recommended products, and DevTools shows the `.product-item` elements inside the `.product-recommendations` element. DevTools shows the page after the browser has run its JavaScript, though, so let's look at the HTML the server sends us. Paste `view-source:https://warehouse-theme-metal.myshopify.com/products/jbl-flip-4-waterproof-portable-bluetooth-speaker` into your browser's address bar (or download the page with `curl`) and search for `product-recommendations`. The section is there, but the element which should contain the products is empty:

```html
<header class="section__header">
  <h2 class="section__title heading h3">You may also like</h2>
</header><div class="product-recommendations"></div>
```

This happens because CheerioCrawler makes static HTTP requests, so it only gets the HTML the server responds with. After the page loads in a browser, JavaScript sends one more request to the store, gets the recommended products, and inserts them into the page. Any elements generated dynamically like this (usually after XHR/Fetch requests) aren't part of the downloaded HTML, so they aren't accessible through the `$` object.

What's the solution? We need to use something that is able to allow the page to follow through with the entire load process - a headless browser.

## Scraping dynamic content {#scraping-dynamic-content}

Let's change a few lines of our code to switch the crawler type from CheerioCrawler to PuppeteerCrawler, which will run a headless browser and execute the page's JavaScript. PuppeteerCrawler doesn't give us the `$` object directly. Instead, our request handler gets the Puppeteer `page`, and we call `parseWithCheerio()` to create `$` from the page's current content. The extraction code itself stays the same. We'll also save the results to a [dataset](https://crawlee.dev/js/docs/guides/result-storage#dataset) instead of logging them.

> Also, don't forget to run `npm i puppeteer` in order to install the `puppeteer` package!

The browser fetches the recommendations with a separate request after it gets the page's HTML. Usually they're in place by the time our code reads the page. On a slow connection or a busy server, though, they might not be there yet, and the scraper would return no products without any error. To make the scraper more reliable, we'll tell it to wait until at least one recommended product appears, using the [`page.waitForSelector()`](https://pptr.dev/api/puppeteer.page.waitforselector) function:

<RunnableCodeBlock className="language-js" type="puppeteer">
    {Example}
</RunnableCodeBlock>

Let's run this and check our dataset results...

```json
{
  "title": "Sony XBR-950G BRAVIA 4K HDR Ultra HD TV",
  "price": "From $1,398.00",
  "image": "https://warehouse-theme-metal.myshopify.com/cdn/shop/products/sonyxbr55front_f72cc8ff-fcd6-4141-b9cc-e1320f867785.jpg?v=1559061527&width=2571"
}
```

Each product looks like this, and each image is a valid link that can be visited. These are the results we were after. The store decides which products to recommend, so your results might differ slightly.

:::note Lazy-loaded content

Some websites go a step further and load content only once the user scrolls to it, which is called *lazy loading*. The images in the Warehouse store use the browser's native `loading="lazy"` attribute, so their URLs are in the HTML as soon as it's on the page, and we don't need to scroll. If a website you scrape inserts content or image URLs only after scrolling, use the [`infiniteScroll`](https://crawlee.dev/js/api/puppeteer-crawler/namespace/puppeteerUtils#infiniteScroll) utility function from Crawlee to scroll down the page before extracting data.

:::

## Small recap {#small-recap}

Making static HTTP requests only downloads the HTML the server responds with. We must use a browser to allow dynamic code to load, or find different means altogether of scraping the data. For example, the page gets the recommended products as a ready-made HTML fragment from the store's `/recommendations/products` endpoint. The same endpoint also has a JSON variant, `/recommendations/products.json?product_id=1916176597043` (the number is the ID of the JBL Flip 4), which we could request directly (see [API Scraping](../../webscraping/api_scraping/index.md)).
