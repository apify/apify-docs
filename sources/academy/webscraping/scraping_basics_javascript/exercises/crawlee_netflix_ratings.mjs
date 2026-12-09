import { escape } from 'node:querystring';

import { CheerioCrawler, Request } from 'crawlee';

const crawler = new CheerioCrawler();

crawler.router.addDefaultHandler(async ({ $, addRequests }) => {
  const buttons = $("[data-uia='top10-table-row-title'] button").toArray().slice(0, 5);
  const requests = buttons.map((buttonElement) => {
    const name = $(buttonElement).text().trim();
    const searchUrl = `https://www.rottentomatoes.com/search?search=${escape(name)}`;
    return new Request({ url: searchUrl, label: 'SEARCH' });
  });
  await addRequests(requests);
});

crawler.router.addHandler('SEARCH', async ({ enqueueLinks }) => {
  await enqueueLinks({ selector: 'search-page-media-row a', label: 'DETAIL', limit: 1 });
});

crawler.router.addHandler('DETAIL', async ({ $, request, pushData }) => {
  const title = $('h1').text().trim();
  const userScore = $("[slot='audience-score']").first().text().trim() || '?';

  await pushData({
    url: request.url,
    title,
    user_score: userScore,
  });
});

await crawler.run(['https://www.netflix.com/tudum/top10']);
await crawler.exportData('dataset.json');
