# Quality standards

Comprehensive quality checklist for all Apify documentation. Use this before submitting any content for review.

## Automated changes verification

:::danger Critical requirement for AI assistants

**When using regex, find-and-replace, or any automated command to perform mass changes across files, you MUST verify every single change individually before committing.**

Automated replacements are error-prone and can break:

- **Headings:** Proper nouns (GitHub, Docker), Apify products (Actors, Console), acronyms (API, SDK), capitalization after colons
- **Code examples:** Variable names, API endpoints, function calls, configuration values
- **Links:** URL paths, anchor references, file paths
- **Terminology:** Product names, feature names, technical terms with specific capitalization
- **Context-specific formatting:** Bold UI elements vs regular text, inline code vs prose

**Required process:**

1. Run the automated replacement command
1. Review the complete `git diff` output
1. Check every single changed line individually
1. Manually correct any broken proper nouns, acronyms, or context-dependent cases
1. Only commit after verifying all changes line-by-line

Never commit automated changes without verifying each one. Use diff tools to catch errors before committing.

:::

## Complete quality checklist

Before submitting documentation, verify:

### Writing and style

- [ ] Content follows [style-guide.md](style-guide.md) (sentence case headings, active voice, no sales language)
- [ ] Language is US English (analyze, color, not analyse, colour)
- [ ] Tone is imperative and direct (use "Install the package" not "You should install")
- [ ] No first person (avoid "I recommend", use "we" for Apify team only)
- [ ] Content is simple (no sentence over 30 words, gets to the point)
- [ ] No em dashes (use hyphen with spaces: ` - ` instead of `—`)

### Formatting and structure

- [ ] Frontmatter follows [page-structure.md](page-structure.md) (title, description 140-160 chars, sidebar_position, slug)
- [ ] Page title makes sense on its own, outside the sidebar, with the short form in `sidebar_label`
- [ ] Headings use sentence case (not title case) and no gerunds (-ing forms)
- [ ] Heading hierarchy is correct (H2 → H3 → H4, no skipped levels; H1 comes from frontmatter title)
- [ ] No stacked headings - every heading (including the page title) is followed by body text before the next heading
- [ ] Bold used only for UI elements and critical warnings (not for structure or list intros)
- [ ] Code formatting uses backticks for file names, commands, config keys
- [ ] All admonitions have titles (required by [page-structure.md](page-structure.md))
- [ ] Admonitions are sparse (at most one per H2 section) and carry asides, not content the prose needs
- [ ] Lists use parallel structure (all items follow same grammatical pattern)
- [ ] Numbered lists use `1.` for all items (not sequential numbers)

### Terminology

- [ ] Apify product names follow [style-guide.md](style-guide.md) (Apify Actor, Apify Proxy, not actor/proxy)
- [ ] Platform terms use lowercase with "the" (the Apify platform, not Platform)
- [ ] Feature terms use lowercase (task, schedule, dataset, not Task/Schedule/Dataset)
- [ ] Word choice is precise (legacy vs alternative vs deprecated used correctly)
- [ ] Article usage correct per [style-guide.md](style-guide.md) (no "the" before Apify Console/Store/Proxy; "the" before SDK/CLI/API)
- [ ] Grammar mechanics follow [style-guide.md](style-guide.md) (hyphenation, contractions, e.g./i.e., numbers, list punctuation)

### Code examples

- [ ] Code examples are complete and runnable
- [ ] Syntax highlighting specified for all code blocks
- [ ] Code tabs used for multi-language examples
- [ ] Prompt examples use a `prompt` code block (see [page-structure.md](page-structure.md#prompt-examples))
- [ ] Dockerfile tags match package.json versions
- [ ] Examples tested and working with current versions
- [ ] Comments only where logic isn't self-evident

### Links and references

- [ ] Link text is descriptive and action-oriented (no "click here" or "here")
- [ ] Internal links use relative paths (not full URLs)
- [ ] External tool mentions are linked to official sites
- [ ] Actor references include link on first mention
- [ ] No broken links (verify all URLs)

### Images and media

- [ ] All images include meaningful alt text
- [ ] Screenshots use light theme
- [ ] UI highlights use a `#F86606` border, no arrows or circles
- [ ] Screenshots earn their place (no image that only repeats the prose)
- [ ] Images stored in `images/` subdirectory
- [ ] Image format is appropriate (WebP for screenshots, SVG for logos, icons, and product images)

### File organization

- [ ] File naming follows [page-structure.md](page-structure.md) (kebab-case)
- [ ] File placed in correct directory (platform/, academy/, api-reference/)
- [ ] Images in appropriate images/ subdirectory

### Technical validation

- [ ] Markdownlint passes (`pnpm lint:md`) - Markdown syntax and formatting
- [ ] Vale style checks pass (no critical errors) - Prose and style validation
- [ ] No spelling errors in content

## Content type-specific standards

### For documentation pages

Follow the writing process in `.agents/skills/doc-write/references/process.md`. See `.agents/skills/doc-write/references/doc-structures.md` for content type templates.

### For tutorials

Follow the tutorial process in `.agents/skills/tutorial/references/process.md`. See `.agents/skills/tutorial/references/tutorial-template.md` for the 8-section structure.

### For API documentation

Follow the API documentation process in `.agents/skills/api-doc/references/process.md`. See `.agents/skills/api-doc/references/openapi-patterns.md` for OpenAPI conventions.

### For documentation review

Follow the review process in `.agents/skills/review-docs/references/process.md`. See `.agents/skills/review-docs/references/review-format.md` for output format.

## Pre-submission checklist

Final verification before creating a pull request:

1. [ ] All items in quality checklist above are verified
1. [ ] Content reviewed against appropriate skill standards (if applicable)
1. [ ] Changes tested locally (preview looks correct)
1. [ ] All linting and validation passes
1. [ ] No console errors in local preview
1. [ ] Navigation works correctly (sidebar, breadcrumbs, links)
1. [ ] Search functionality works for new content
1. [ ] Cross-references to other pages are accurate
