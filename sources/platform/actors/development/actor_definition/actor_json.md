---
title: Actor definition file (actor.json)
sidebar_label: actor.json
description: Configure your Actor using the .actor/actor.json file to define its name, version number, build tag, and links to input and output schema files.
slug: /actors/development/actor-definition/actor-json
sidebar_position: 1
---

Your main Actor configuration is in the `.actor/actor.json` file at the root of your Actor's directory. This file links your local development project to an Actor on the Apify platform. It should include details like the Actor's name, version, build tag, and environment variables. Make sure to commit this file to your Git repository.

For example, the `.actor/actor.json` file can look like this:

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="main">
<TabItem value="Full actor.json" label="Full actor.json">

```json
{
    "$schema": "https://apify.com/schemas/v1/actor.ide.json",
    "actorSpecification": 1, // always 1
    "name": "name-of-my-scraper",
    "title": "My Web Scraper",
    "description": "Extract data from example.com.",
    "version": "0.0",
    "buildTag": "latest",
    "meta": {
        "templateId": "ts-crawlee-playwright-chrome"
    },
    "defaultMemoryMbytes": "get(input, 'startUrls.length', 1) * 1024",
    "minMemoryMbytes": 256,
    "maxMemoryMbytes": 4096,
    "environmentVariables": {
        "MYSQL_USER": "my_username",
        "MYSQL_PASSWORD": "@mySecretPassword"
    },
    "usesStandbyMode": false,
    "dockerfile": "./Dockerfile",
    "readme": "./ACTOR.md",
    "inputSchema": "./input_schema.json",
    "outputSchema": "./output_schema.json",
    "storages": {
        "dataset": "./dataset_schema.json",
        "keyValueStore": "./key_value_store_schema.json"
    },
    "webServerSchema": "./web_server_openapi.json",
    "webServerMcpPath": "/mcp"
}
```

</TabItem>
<TabItem value="Minimal actor.json" label="Minimal actor.json">

```json
{
    "actorSpecification": 1, // always 1
    "name": "name-of-my-scraper",
    "version": "0.0"
}
```

</TabItem>
</Tabs>

## Reference

:::note Deployment metadata

Actor `name`, `version`, `buildTag`, and `environmentVariables` are currently only used when you deploy your Actor using the [Apify CLI](/cli) and not when deployed, for example, via GitHub integration. There, it serves for informative purposes only.

:::

Path values are relative to the `.actor/` directory, so `../` points to the Actor's directory. This applies to `dockerfile`, `dockerContextDir`, `readme`, and `changelog`. It also applies to `inputSchema`, `outputSchema`, `storages.dataset`, `storages.datasets`, `storages.keyValueStore`, and `webServerSchema` when they hold a file path instead of an embedded object.

| Property | Type | Description |
| --- | --- | --- |
| `$schema` | Optional | [Editor schema](https://apify.com/schemas/v1/actor.ide.json) for autocompletion. The build ignores it and validates against the less strict [build schema](https://apify.com/schemas/v1/actor.json). |
| `actorSpecification` | Required | The version of the Actor specification. This property must be set to `1`, which is the only version available. |
| `name` | Required | The name of the Actor. |
| `title` | Optional | The `title` property defines the human-readable display title of the Actor, shown in Apify Console and Apify Store. If not specified, the `name` property is used as the title. |
| `description` | Optional | The description of the Actor. |
| `version` | Required | The version of the Actor, specified in the format `[Number].[Number]`, e.g., `0.1`, `0.3`, `1.0`, `1.3`, etc. |
| `buildTag` | Optional | The tag name to apply to a successful build of the Actor. If not specified, builds of version `0.0` get the `latest` tag, and builds of other versions get no tag. For details, see [Actor builds](../builds_and_runs/builds.md). |
| `meta` | Optional | Metadata object containing additional information about the Actor. Currently supports `templateId` field to identify the template from which the Actor was created. |
| `environmentVariables` | Optional | A map of environment variables to be used during local development. These variables will also be applied to the Actor when deployed on the Apify platform. For more details, see the [environment variables](/cli/docs/vars) section of the Apify CLI documentation. |
| `dockerfile` | Optional | The path to the Dockerfile to be used for building the Actor on the platform. If not specified, the system will search for Dockerfiles in the `.actor/Dockerfile` and `Dockerfile` paths, in that order. Refer to the [Dockerfile](./docker.md) section for more information. |
| `dockerContextDir` | Optional | The path to the directory to be used as the Docker context when building the Actor. The path is relative to the location of the `actor.json` file. This property is useful for monorepos containing multiple Actors. Refer to the [Actor monorepos](../deployment/source_types.md#actor-monorepos) section for more details. |
| `readme` | Optional | The path to the README file to be used on the platform. If not specified, the system will look for README files in the `.actor/README.md` and `README.md` paths, in that order of preference. For details, see [Create an Actor README](/actors/publishing/actor-readme). |
| `inputSchema` | Optional | You can embed your [input schema](./input_schema/index.md) object directly in `actor.json` under the `inputSchema` field. You can also provide a path to a custom input schema. If not provided, the platform falls back to `.actor/INPUT_SCHEMA.json`, then `INPUT_SCHEMA.json`. This fallback is deprecated (November 2024) and might be removed. |
| `outputSchema` | Optional | You can embed your [output schema](./output_schema/index.md) object directly in `actor.json` under the `outputSchema` field. You can also provide a path to a custom output schema. [Read more](/actors/development/actor-definition/output-schema) about Actor output schemas. |
| `input` | Deprecated (April 2026) | Use `inputSchema`. Don't set both. |
| `output` | Deprecated (April 2026) | Use `outputSchema`. Don't set both. |
| `changelog` | Optional | The path to the CHANGELOG file that Apify Console displays in the **Changelog** tab on the Actor's page. If not provided, defaults to `.actor/CHANGELOG.md`, then `CHANGELOG.md`. |
| `storages.dataset` | Optional | The `storages.dataset` property defines the schema for the Actor's default dataset. Set the property to an embedded dataset schema object or a path to a dataset schema file. [Read about Actor dataset schemas](/storage/dataset-schema). |
| `storages.datasets` | Optional | The `storages.datasets` property defines multiple datasets for the Actor. Set the property to an object that maps dataset aliases to embedded dataset schema objects or paths to dataset schema files. [Read about multiple dataset schemas](/storage/dataset-schema/multiple-datasets). |
| `storages.keyValueStore` | Optional | The `storages.keyValueStore` property defines the schema for the Actor's default key-value store. Set the property to an embedded key-value store schema object or a path to a key-value store schema file. [Read about Actor key-value store schemas](/storage/key-value-store-schema). |
| `defaultMemoryMbytes` | Optional | Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression string](./dynamic_actor_memory/index.md). |
| `minMemoryMbytes` | Optional | Specifies the minimum amount of memory in megabytes required by the Actor to run. Requires an _integer_ between 128 and 32768. If both `minMemoryMbytes` and `maxMemoryMbytes` are set, then `minMemoryMbytes` must be equal or lower than `maxMemoryMbytes`. Refer to the [Usage and resources](/actors/running/usage-and-resources#memory) for more details about memory allocation. |
| `maxMemoryMbytes` | Optional | Specifies the maximum amount of memory in megabytes required by the Actor to run. It can be used to control the costs of run. Requires an _integer_ between 128 and 32768. Refer to the [Usage and resources](/actors/running/usage-and-resources#memory) for more details about memory allocation. |
| `usesStandbyMode` | Optional | Boolean specifying whether the Actor has the [server interface](../programming_interface/server-interface/index.md) enabled. |
| `webServerSchema` | Optional | The `webServerSchema` property defines an OpenAPI v3 schema for the web server running in the Actor. Set the property to an embedded OpenAPI schema object or a path to a JSON schema file. Define the schema when your Actor starts its own HTTP server and you want to describe its interface. See [Actor web server schema](./web_server_schema/index.md). |
| `webServerMcpPath` | Optional | The HTTP endpoint path where the Actor exposes its MCP (Model Context Protocol) server functionality. When set, the Actor is recognized as an MCP server. For example, setting `"/mcp"` designates the `/mcp` endpoint as the MCP interface. This path becomes part of the Actor's stable URL when the [server interface](../programming_interface/server-interface/index.md) is enabled. |
