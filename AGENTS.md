# Apify Documentation Standards

## Project overview

Docusaurus-based documentation site combining multiple content types:

- **Platform docs** (`sources/platform/`) - Product documentation
- **Academy** (`sources/academy/`) - Educational courses and tutorials
- **API reference** (`apify-api/`) - Generated from OpenAPI specs
- **Multi-repo architecture** - SDK/Client docs from separate repos served via nginx

One unified site built from multiple repositories. See `CONTRIBUTING.md` for multi-repo setup.

## Commands

```bash
pnpm install            # Install dependencies (runs patch-package via postinstall)
pnpm start              # Dev server (rebuilds API docs, port 3000)
pnpm build              # Production build (catches broken links, bad frontmatter)
pnpm lint               # Run all linters (markdownlint + oxlint)
pnpm lint:md            # Markdownlint only
pnpm lint:code          # oxlint only
pnpm lint:fix           # Auto-fix both linters
vale sync               # Download Vale styles (first time only)
vale "path/to/file.md" --minAlertLevel=error  # Prose style check
pnpm api:rebuild        # Regenerate API docs from OpenAPI specs
pnpm openapi:lint       # Validate OpenAPI spec (Redocly + Spectral + YAML)
```

## Architecture

### OpenAPI documentation pipeline

API docs are generated, NOT hand-written. The workflow:

1. **Source of truth**: `apify-api/openapi/openapi.yaml` (splits into `/paths` and `/components`)
1. **Redocly plugins** (`apify-api/plugins/apify.mjs`) inject custom behavior:
   - `code-samples-decorator.mjs` - Auto-adds code samples if files exist in `/code_samples/{js,curl}/`
   - `legacy-doc-url-decorator.mjs` - Adds backward-compatible URLs
   - `client-references-links-decorator.mjs` - Links to client library docs
1. **Build command**: `pnpm api:rebuild` = clean + bundle with Redocly + generate with Docusaurus
1. **Output**: Markdown files in `apify-api/docs/` (gitignored, regenerated on each build)

Never edit generated API docs directly. Edit the OpenAPI YAML source or add code samples.

### OpenAPI code samples

Add code samples by creating files in `apify-api/openapi/code_samples/{javascript,curl}/`:

- Filename must match `operationId` from OpenAPI spec (e.g., `actorRun_get.js`)
- Decorator auto-detects and adds `x-codeSamples` property
- Missing samples are logged during build

### OpenAPI specification changes

- Target OpenAPI specification version should be extracted from `/openapi/openapi.yaml`. All specification changes should be compliant with syntax for that specific OpenAPI specification version.
- Prefer re-use of existing objects via `$ref` over duplication. Reusable components can be found in `/openapi/components`.
- Components most suitable for re-use are:
  - Request parameters and path parameters defined in  `/openapi/components/parameters`
  - Request/response schemas defined in `/openapi/components/schemas`
  - Explicit non-automatic examples defined in `/openapi/components/examples`
  - Objects that are not standardized in the OpenAPI specification defined in `/openapi/components/objects`
- Objects that exist in several variants with only minor differences across different files can be extracted into file in `/openapi/components/objects`. Within one file the YAML anchor syntax can be used to define a shared and unique portion of such objects and avoid some code duplication. These objects will be used only during bundling process through references, but they will not be standalone entities in the generated specification.
- When changing files in `/openapi/paths` look for opportunities to extract shared duplicate objects into re-usable components saved in `/openapi/components`.
- When adding new endpoints, check first if any existing path is similar and if yes, try to re-use same components. If by adding new paths you create new duplication, try to extract it into a new components and reference it instead.
- Prefer automatically generated examples from schema over explicit examples.

#### Error responses

- Re-use schemas for error responses defined in `/apify-api/openapi/components/responses`
- Each endpoint should have at least following error responses: 400 (Bad Request), 405 (Method Not Allowed), 429 (Too Many Requests).
- Endpoints that define `security: []` do not use any authentication.
- Each endpoint that uses authentication should have at least following error responses: 401 (Unauthorized), 403 (Forbidden).
- Each endpoint that has `runs/last` in its path or that has any ID related parameter (for example `actorId`, `buildId`, `runId`, `datasetId` and so on) should have at least one 404 (Not Found) error.
- Each endpoint that has `requestBody` should have at least following error responses: 413 (Payload Too Large), 415 (Unsupported Media Type).

#### Syntax hints
- Instead of using one item `enum`, use `const`:
Avoid this:
```yaml
schema:
  type: string
  enum:
    - "constantValue"
```
Use this:
```yaml
schema:
  type: string
  const: "constantValue"
```

### Links to API endpoints

Applies to every link to an API reference page, in the OpenAPI spec and in `sources/`:

- Use the endpoint's current `summary` as the link text, exactly as written in the spec: `[Get dataset items](/api/v2/dataset-items-get)`, not `[List items](…)`, `[API](…)` or `[documentation](…)`. Keep "endpoint" or "API reference" outside the link: `use the [Run Actor](/api/v2/actors-runs-post) endpoint`
- Exception for lists: when a sentence lists several related endpoints, you can shorten each link to the word that tells them apart, as long as the surrounding text names the resource. For example, `CRUD ([add](…), [get](…), [update](…), [delete](…)) operations on requests` or `endpoints for [Actors](…) and [tasks](…)`. A link to a single endpoint still uses its full summary
- Link to an endpoint group page with that group's current title, for example `[Manage Actor runs](/api/v2/actor-runs)`
- Link to the page path (`/api/v2/<page-id>`), never to legacy anchors such as `#/reference/...` or `#tag/.../operation/...`. Those anchors only exist on the target page itself, so they lead nowhere from any other page
- When you rename an endpoint's `summary`, update the link text of every link to it across the repo (`grep -rn "/api/v2/<page-id>"`)
- When two endpoints share a summary, add the path after the link to tell them apart
- Exception: link text that has to match a name in another product, such as Bubble plugin action names, stays as it is

### Python API client model generation

`apify-client-python` generates its Pydantic models from the **published** spec, and it pulls them on its own schedule - this repo does not push anything to it:

1. **This repo** (`.github/workflows/openapi-ci.yaml`): on a PR touching `apify-api/openapi/**`, lints, builds, and validates the bundled spec. Once merged and deployed, the bundle is served at `https://docs.apify.com/api/openapi.json`.

2. **apify-client-python** (`.github/workflows/on_schedule_regenerate_models.yaml`): nightly at 02:00 UTC, downloads the spec from that URL, regenerates the models, and opens a PR when they change. Only the spec's version is recorded on that side, not the spec itself.

A spec change therefore reaches the Python client within a day of being deployed, with no coordination needed on this side. Nothing here needs to be merged in lockstep with a client PR.

This used to be a cross-repo dispatch that opened a companion client PR per docs PR. It was removed: the client can only generate from the published spec anyway, and having two mechanisms write the same generated files made them diverge.

### Theme system

Uses `@apify/docs-theme` package - a shared theme across all 6+ documentation repos. Don't modify theme files directly. Changes to the theme propagate via CI to all projects.

### LLMs.txt generation

Post-build scripts (`scripts/joinLlmsFiles.mjs` + `indentLlmsFile.mjs`) combine `llms.txt` files from all sections into root. Edit source `llms.txt` files in content directories, not the generated root one.

### Slug collection

`tools/utils/collectSlugs.js` scans directories for `slug:` in frontmatter, used in `docusaurus.config.js` for dynamic navigation with `activeBaseRegex`. Ensure slugs are collected when adding new sections.

## Multi-repo ecosystem

| Repository | Port | Content |
|---|---|---|
| apify-docs (this repo) | 3000 | Platform, Academy, OpenAPI |
| apify-client-js | 3001 | JavaScript client docs |
| apify-client-python | 3002 | Python client docs |
| apify-sdk-js | 3003 | JavaScript SDK docs |
| apify-sdk-python | 3004 | Python SDK docs |
| apify-cli | 3005 | CLI documentation |

Use `pnpm start:dev` + nginx to serve all repos together locally. See `CONTRIBUTING.md` for setup.

## Deployment

- Auto-deploy on merge to `master`
- Preview builds on pull requests
- PR titles must use [Conventional Commits](https://www.conventionalcommits.org/) format (`docs:`, `fix:`, `feat:`, etc.) - enforced by CI
- Keep PR descriptions to one or two sentences - what changed and why. No boilerplate headings, no bullet lists restating the diff. See the pull request process in `CONTRIBUTING.md`

## Common pitfalls

1. **Editing generated API docs** - Always edit OpenAPI YAML source, never generated markdown in `apify-api/docs/`
1. **Broken links on build** - `onBrokenLinks: 'throw'` fails CI. Check slugs match file paths
1. **Missing frontmatter** - Description or slug errors break SEO and navigation
1. **Missing code block language** - Always specify language for syntax highlighting
1. **Prompt examples as blockquotes or `text` blocks** - Use a `prompt` code block, see `standards/page-structure.md#prompt-examples`
1. **Stale API docs locally** - Run `pnpm api:rebuild` after changing OpenAPI specs

## Quick reference

- **Add new doc**: Create `.md` in `sources/{platform,academy}/`, add frontmatter with title/description/slug
- **Add API endpoint**: Edit `apify-api/openapi/paths/**/*.yaml`, add code samples, run `pnpm api:rebuild`
- **Fix broken build**: Check `onBrokenLinks` errors, verify slugs match file paths, validate frontmatter

---

## Standards

Writing and formatting rules live in `standards/`, starting at [`standards/README.md`](standards/README.md). That directory is the source of truth - `CONTRIBUTING.md` and `.cursor/rules/` point there instead of restating rules, so a rule change lands in one place.

Most of these rules run in CI through Vale, using the `apify/vale-rules` package pinned in `.vale.ini`. The check fails on errors. Run `vale "<file>"` on what you changed rather than working from a summary.

Rules CI won't catch, so check them yourself:

- Frontmatter descriptions run 140-160 characters, action-oriented, and avoid the word "documentation". Vale ignores frontmatter entirely
- Page titles make sense on their own, outside the sidebar: "Unblocker proxy", not "Unblocker", with the short form in `sidebar_label`. "Apify" is clear from context, so don't add it just for this: "Platform limits", not "Apify platform limits". See `standards/page-structure.md#required-fields`
- Screenshots use the light theme, with `#F86606` borders to highlight UI elements. No arrows or circles
- Sentence case headings are only a Vale suggestion, so Title Case passes CI

## GitHub Actions

Workflows reference actions by version tag (`actions/checkout@v7.0.1`), never by commit SHA. [`.github/workflows/actions.lock`](.github/workflows/actions.lock) pins every tag, including those called by composite actions, to its commit. After adding or changing a `uses:` line, run `gh actions-lock` ([extension](https://github.com/github/gh-actions-lock)) and commit the lockfile. Prefer composite actions from `apify/actions` over reusable workflows from `apify/workflows`, which the lockfile can't pin.

## Skills

Documentation skills live in `.agents/skills/` ([AgentSkills spec](https://agentskills.io)), each with its own `references/` and `scripts/`:

- `.agents/skills/review-docs/` - Documentation review process and output format
- `.agents/skills/doc-write/` - Writing and editing documentation pages
- `.agents/skills/tutorial/` - Creating structured tutorials
- `.agents/skills/api-doc/` - OpenAPI specification and API documentation
- `.agents/skills/adaptive-svg/` - Adding light and dark illustrations from Figma as one theme-adaptive SVG

## Review checklist

Use the checklist in [`standards/quality-standards.md`](standards/quality-standards.md). It lives there so it can't drift from the rules it checks.

Before opening a pull request, run `pnpm lint` and `vale "<file>"` on the files you changed.
