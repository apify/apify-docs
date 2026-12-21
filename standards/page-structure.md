# Page structure

Markdown, Docusaurus, and file layout rules for Apify documentation. For voice, wording, and naming, see [style-guide.md](style-guide.md).

## Frontmatter

Every documentation file needs YAML frontmatter:

```yaml
---
title: Page title
description: A clear description of the page content (140-160 characters)
sidebar_position: 1
slug: /path/to/page
---
```

### Required fields

- `title` - Sentence case, present tense, as in "Create your first Actor". The title must make sense on its own, without the sidebar around it: search results, browser tabs, link previews, and `llms.txt` show it with no parent section. Name the product or resource the page is about, as in "Unblocker proxy", "Actor builds", or "Slack integration" rather than "Unblocker", "Builds", or "Slack", and put the short form in `sidebar_label`. The whole site is about Apify, so that context is given: don't add "Apify" only to make a title standalone, as in "Platform limits" rather than "Apify platform limits". Keep it where it's part of a name, such as "Apify Store" or "Apify Proxy"
- `description` - 140-160 characters for SEO, clear and actionable. Use action-oriented phrasing, avoid repeating the same keyword, and don't use the word "documentation"
- `sidebar_position` - Number controlling order in the sidebar. Whole numbers are the norm; use a decimal (2.1) only to slot a page between two existing ones
- `slug` - URL path starting with `/`, as in `/platform/actors/running`

Vale ignores frontmatter, so nothing here is checked automatically. The description length in particular is on you.

### Optional fields

- `category` - Groups the page in navigation, for example `platform` or `build-and-publish`. Match the value used by sibling pages
- `sidebar_label` - Shorter version of the title for sidebar navigation, where the parent section already gives the context
- `pagination` - Set to `true` to show the Previous and Next buttons at the bottom of the page
- `toc_min_heading_level` - Minimum heading level in the table of contents (default: 2)
- `toc_max_heading_level` - Maximum heading level in the table of contents (default: 3)

### Examples

Documentation page:

```yaml
---
title: Store and manage data
description: Use Apify datasets for scraped results, key-value stores for files and crawl state, and request queues for the URLs an Actor still has left to visit.
sidebar_position: 3
slug: /platform/storage
---
```

Tutorial:

```yaml
---
title: Build a web scraper
description: Build your first web scraper with Apify and Playwright, from project setup and page navigation to extracting data and saving results to a dataset.
sidebar_position: 1
slug: /academy/tutorials/web-scraper
---
```

## Headings

Headings carry the structure of the page. For their casing and wording, see [style-guide.md](style-guide.md).

### Hierarchy

Follow the hierarchy H2 to H3 to H4. Never skip levels. H1 is the page title, set in frontmatter, so don't write one in the body.

```markdown
## Main section (H2)

### Subsection (H3)

#### Detail (H4 - use sparingly)
```

### No stacked headings

Never stack two headings. Every heading needs at least one paragraph of body text before the next one. This applies to the page title as well, so open a page with an introductory paragraph rather than a heading.

A parent heading that only groups its subsections still needs a lead. Add an orienting sentence that tells the reader what the section covers or why it matters. If there's genuinely nothing to say, merge the sections instead.

Avoid:

```markdown
## Run your first Actor

### Prerequisites
```

Prefer:

```markdown
## Run your first Actor

To get started, try one of the existing Actors from Apify Store.

### Prerequisites
```

## Information ordering

Order sections so no concept is used before it's explained. Treat information dependencies as a directed graph: if understanding B requires A, present A first. When restructuring or reviewing a page, check that each section only relies on concepts introduced earlier on the page or linked to explicitly.

## Admonitions

An admonition pulls one piece of information out of the reading order. All admonitions must have titles.

| Type | Use for |
| --- | --- |
| `:::note` | General callouts and additional context |
| `:::tip` | Helpful suggestions and best practices |
| `:::info` | Background information and explanations |
| `:::caution` | Warnings about potential issues or gotchas |
| `:::danger` | Critical warnings that could cause data loss or errors |

```markdown
:::note Title Here
Content of the admonition.
:::
```

### How many

Keep admonitions rare. One per H2 section is the ceiling, and most sections need none. Emphasis is a fixed budget: a page that boxes something under every heading teaches the reader to skip the boxes, so the one warning that mattered goes unread too.

An admonition earns its place when skipping it costs the reader something concrete, such as lost data, a failed build, or an unexpected charge. Anything the reader can act on in passing belongs in the prose.

### Not a substitute for prose

Admonitions carry asides, not the main line of the page. Write the page so it reads correctly with every box removed.

| Avoid | Prefer |
| --- | --- |
| A step lifted out of a procedure into a `:::note` | The step in its numbered position |
| A `:::info` that restates the paragraph above it | The paragraph alone |
| A `:::tip` opening a section instead of a lead sentence | A lead sentence |
| A prerequisite hidden in a `:::note` mid-page | A prerequisites list before the steps |

## Code examples

Code examples should be:

- Complete, so they run without modification
- Realistic, solving real problems rather than toy examples
- Tested against current versions
- Commented only where the logic isn't self-evident

### Syntax highlighting

Always specify the language:

````markdown
```javascript
import { Actor } from 'apify';

await Actor.init();
// Your code here
await Actor.exit();
```
````

Common languages: `javascript`, `typescript`, `python`, `bash`, `json`, `yaml`, `html`, `css`.

### Code tabs

Use tabs for multiple language examples:

````markdown
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="language">
<TabItem value="javascript" label="JavaScript">

```javascript
const result = await client.actor('apify/web-scraper').call();
```

</TabItem>
<TabItem value="python" label="Python">

```python
result = client.actor('apify/web-scraper').call()
```

</TabItem>
</Tabs>
````

### Prompt examples

Put a prompt the reader sends to an AI agent or assistant in a `prompt` code block. It renders as a prompt card with a **Copy prompt** button, and needs no import. The card's default title is "Ready-to-use prompt for your AI assistant". Use it where it fits, but usually set your own with `title`:

````markdown
```prompt title="Find a Google Maps Actor"
Use Apify to find a good Actor for scraping Google Maps places.
```
````

- Don't wrap the prompt in quotation marks. They're copied along with the text.
- If the prompt contains placeholder values, like an ID or a username, tell the reader to replace them before sending. Otherwise the copied prompt fails.
- Don't use blockquotes, italics, or `text` code blocks for prompts.
- A slash command followed by a natural-language request is a prompt. A bare command, like `/plugin install apify`, isn't, and stays in a `text` code block.
- A short example request mentioned within a sentence can stay inline, in quotation marks. Use a `prompt` block when the reader is meant to copy and send it.
- For a long prompt that should start hidden, import the `PromptBlock` component and the prompt text from `src/utils/`, then set `collapsed`: `<PromptBlock prompt={MY_PROMPT} collapsed />`.

### Version matching

When showing Dockerfile tags and package versions, make sure they match:

```dockerfile
FROM apify/actor-node-playwright:22
```

```json
{
  "dependencies": {
    "playwright": "^1.40.0"
  }
}
```

## Links

Internal links, within apify-docs, use relative paths and never include the domain:

```markdown
[Storage](/platform/storage)
```

External links use full URLs:

```markdown
[Playwright](https://playwright.dev)
```

For link text and verb choice, see [style-guide.md](style-guide.md).

## Images

### Alt text

All images need meaningful alt text describing the content:

```markdown
![Apify Console showing the Actor creation dialog](./images/create-actor.webp)
```

### When to use a screenshot

Keep screenshots to a minimum. If an image only shows what the prose already describes, leave it out. Screenshots go stale with every UI change, so add one when it carries information the text can't.

### Theme and indicators

- Light theme as default, and a light background for diagrams
- Consistent UI language (English)
- Highlight UI elements, meaning buttons, fields, and other clickable areas, with a `#F86606` (Apify orange) border
- No arrows and no circles

### Format

Use WebP for screenshots and diagrams, and SVG for logos, icons, and product images where available.

New raster images must be WebP. The `lint_images` CI check fails on PNG, JPG, and other raster formats. Convert and optimize an image, or a whole directory, with `pnpm opt:images <path>`, then update your Markdown to reference the resulting `.webp` file.

### Where images live

Store images in an `images/` subdirectory next to the Markdown file:

```text
platform/
├── actors/
│   ├── running.md
│   └── images/
│       └── run-button.webp
```

### Light and dark variants

An illustration with a dark variant, such as an Academy course image, is one SVG that follows the site's theme toggle. Don't add a separate `*-dark.svg` or use `imageUrlDarkTheme`.

The file keeps the light variant's markup, with each color that differs between the variants replaced by a CSS variable. A `<style>` block at the top sets the light values and overrides them inside `@media (prefers-color-scheme: dark)`. See `static/img/academy/scraping-with-ai.svg` for an example.

To add one, ask an agent to use the `adaptive-svg` skill.

## Lists

Use numbered lists for sequential steps where order matters, and bullet points for non-sequential items, features, and options.

In numbered lists, use `1.` for every item rather than sequential numbers, which makes reordering easier:

```markdown
1. First step
1. Second step
1. Third step
```

For list punctuation and parallel structure, see [style-guide.md](style-guide.md).

## Files and directories

Use kebab-case for file names, as in `web-scraping-basics.md`. Pick descriptive names that reflect the content, and group related files in logical directories.

```text
sources/
├── platform/          # Platform documentation
│   ├── actors/        # Actor-related content
│   ├── storage/       # Storage documentation
│   └── integrations/  # Integration guides
└── academy/           # Educational content
    ├── tutorials/     # Step-by-step guides
    ├── webscraping/   # Web scraping courses
```
