# Apify documentation

[![Check & Release](https://github.com/apify/apify-docs/actions/workflows/test.yaml/badge.svg)](https://github.com/apify/apify-docs/actions/workflows/test.yaml)

## Overview

This repository is the home of Apify's documentation, available at [docs.apify.com](https://docs.apify.com/). The documentation uses [Markdown](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet) and [Docusaurus](https://docusaurus.io/).

## Documentation structure

Documentation ecosystem consists of:

- **Platform documentation**: Located in the [`/sources`](https://github.com/apify/apify-docs/tree/master/sources) directory
- **Academy**: Platform-independent courses on scraping technique. Located in the [/sources](https://github.com/apify/apify-docs/tree/master/sources) directory
- **API documentation**:
  - **OpenAPI documentation**: [OpenAPI reference](https://docs.apify.com/api/v2)
  - [JavaScript/Node.js](https://docs.apify.com/api/client/js/)
  - [Python](https://docs.apify.com/api/client/python/)
- **SDK documentation**:
  - [JavaScript/Node.js](https://docs.apify.com/sdk/js/)
  - [Python](https://docs.apify.com/sdk/python/)
- **CLI documentation** - [CLI docs](https://docs.apify.com/cli/)

## Getting started

**Before contributing, read these essential resources:**

- [Contributing guidelines](CONTRIBUTING.md) - Complete setup and contribution process
- [Documentation style guide](standards/) - Writing standards and formatting, the source of truth for people and AI assistants
- [AI Assistant Rules Structure](CONTRIBUTING.md#ai-assistant-rules-structure) - AI tool configuration

### Prerequisites

- **Node.js** (use the version in [`.nvmrc`](.nvmrc))
- **pnpm** (see the [pnpm installation guide](https://pnpm.io/installation); pnpm automatically downloads the version pinned in `package.json` when needed)
- **Git**

### Quick setup

```bash
# Clone the repository
git clone https://github.com/apify/apify-docs.git
cd apify-docs

# Install dependencies
pnpm install

# Start development server
pnpm start
```

The site will be available at `http://localhost:3000`

### Available scripts

- `pnpm start` - Start development server with API docs
- `pnpm build` - Build for production
- `pnpm lint` - Run all linting checks
- `pnpm lint:fix` - Fix linting issues automatically
- `pnpm api:rebuild` - Regenerate API documentation

## Documentation architecture

Documentation consists of these main sections:

1. **Academy**: Collection of mostly platform-independent courses on scraping techniques.
2. **Platform**: Main documentation for using Apify as a product.
3. **API**: API reference and client libraries documentation.
4. **SDK**: SDK libraries documentation.
5. **CLI**: Documentation for building code and platform interaction.

### Source repositories
<!-- vale off -->
- apify-docs (this repository)
- apify-client-js
- apify-client-python
- apify-sdk-js
- apify-sdk-python
- apify-cli
<!-- vale on -->
## Architecture

Documentation is built using:

- **Docusaurus**: Powers the documentation platform
- **Shared theme**: Custom `@apify/docs-theme` package
- **Automated deployment**: CI/CD pipeline for continuous updates
- **nginx routing**: Handles subdomain routing and redirects

### Need help

- For contribution questions, see [Contributing guidelines](CONTRIBUTING.md)
- For technical issues, [create a GitHub issue](https://github.com/apify/apify-docs/issues/new)

