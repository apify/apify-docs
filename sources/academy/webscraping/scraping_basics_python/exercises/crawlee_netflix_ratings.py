import asyncio
from urllib.parse import quote_plus

from crawlee import Request
from crawlee.crawlers import BeautifulSoupCrawler, BeautifulSoupCrawlingContext


async def main() -> None:
    crawler = BeautifulSoupCrawler()

    @crawler.router.default_handler
    async def handle_netflix_table(context: BeautifulSoupCrawlingContext) -> None:
        requests: list[Request] = []
        name_cells = context.soup.select('[data-uia="top10-table-row-title"] button')
        for name_cell in name_cells[:5]:
            name = name_cell.text.strip()
            search_url = (
                f"https://www.rottentomatoes.com/search?search={quote_plus(name)}"
            )
            requests.append(Request.from_url(search_url, label="SEARCH"))
        await context.add_requests(requests)

    @crawler.router.handler("SEARCH")
    async def handle_search(context: BeautifulSoupCrawlingContext) -> None:
        await context.enqueue_links(
            selector="search-page-media-row a", label="DETAIL", limit=1
        )

    @crawler.router.handler("DETAIL")
    async def handle_detail(context: BeautifulSoupCrawlingContext) -> None:
        title = context.soup.select_one("h1").text.strip()
        score_element = context.soup.select_one('[slot="audience-score"]')
        await context.push_data(
            {
                "url": context.request.url,
                "title": title,
                "user_score": (score_element.text.strip() if score_element else "") or "?",
            }
        )

    await crawler.run(["https://www.netflix.com/tudum/top10"])
    await crawler.export_data("dataset.json")


if __name__ == "__main__":
    asyncio.run(main())
