import { Dataset, PuppeteerCrawler } from 'crawlee';

const BASE_URL = 'https://warehouse-theme-metal.myshopify.com';

// Switch CheerioCrawler to PuppeteerCrawler
const crawler = new PuppeteerCrawler({
    // Replace "$" with "parseWithCheerio"
    requestHandler: async ({ parseWithCheerio }) => {
        // Wait until JavaScript renders the recommended products,
        // then create the $ Cheerio object based on the page's content
        const $ = await parseWithCheerio('.product-recommendations .product-item');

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

        // Instead of logging the results, push them to the dataset
        await Dataset.pushData(results);
    },
});

await crawler.run([{ url: 'https://warehouse-theme-metal.myshopify.com/products/jbl-flip-4-waterproof-portable-bluetooth-speaker' }]);
