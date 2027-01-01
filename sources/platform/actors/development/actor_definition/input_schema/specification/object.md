---
title: Object Actor input schema type
sidebar_label: Object
sidebar_position: 3
description: Define object input fields in an Actor input schema. Pick the proxy configuration, JSON, schema-based, or hidden editor and validate sub-properties.
slug: /actors/development/actor-definition/input-schema/specification/v1/object
---

Object fields hold structured data: keys and values that can be nested to any depth. Most object fields are free-form, meaning the Actor accepts any JSON object, for example custom HTTP headers or extra options passed to a library.

Every object field must set the `editor` property, which controls how the Actor input UI renders the field. The general-purpose choice is the `json` editor, which shows a JSON input field. Other editors render a proxy picker or a form with one input per sub-property, or hide the field.

To check the keys and values users enter, add an optional `properties` sub-schema, which describes each sub-property and its type. It validates the sub-properties, whichever editor you choose.

## Object editors

The `editor` property is required and has no default value. An input schema with an object field that doesn't set it fails validation. The only exception is an object sub-property inside a `properties` sub-schema. Choose the editor based on what the object holds:

| Editor | Rendered as | Use it for |
| --- | --- | --- |
| [`json`](#json-editor) | JSON input field with syntax highlighting | Free-form objects and objects with deeper nesting. Use it when you don't need a specialized UI |
| [`proxy`](#proxy-configuration-editor) | Proxy picker with Apify Proxy groups and custom proxy URLs | Letting users choose which proxies the Actor uses |
| [`schemaBased`](#schema-based-editor) | One input field per sub-property | Objects with a known set of sub-properties |
| [`hidden`](#hidden-editor) | Not rendered | Fields set only through the API or the JSON input |

## Properties

On top of the [fields shared by all input types](./index.md#input-fields), object fields support these properties:

| Property                     | Value                                                                                  | Required | Description                                                                                                                                                                                                                      |
|------------------------------|----------------------------------------------------------------------------------------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `editor`                     | One of <ul><li>`json`</li><li>`proxy`</li><li>`schemaBased`</li><li>`hidden`</li></ul> | Yes      | UI editor used for input. There's no default, so always set it. See [Object editors](#object-editors).                                                                                                                           |
| `maxProperties`              | Integer                                                                                | No       | Maximum number of properties <br/>the object can have.                                                                                                                                                                           |
| `minProperties`              | Integer                                                                                | No       | Minimum number of properties <br/>the object can have.                                                                                                                                                                           |
| `nullable`                   | Boolean                                                                                | No       | Specifies whether null is <br/>an allowed value.                                                                                                                                                                                 |
| `isSecret`                   | Boolean                                                                                | No       | Specifies whether the input field will be stored encrypted. Only available with `json` and `hidden` editors.                                                                                                                     |
| `properties`                 | Object                                                                                 | No       | Defines the sub-schema properties for the object used for validation and UI rendering (`schemaBased` editor). See [Object fields validation](#object-fields-validation).                                                         |
| `additionalProperties`       | Boolean                                                                                | No       | Controls if sub-properties not listed in `properties` are allowed. Defaults to `true`. Set to `false` to make requests with extra properties fail.                                                                               |
| `required`                   | String array                                                                           | No       | An array of required sub-property keys. <br />Note: This applies only if the object field itself is present. If the object field is optional and missing from the input, the platform doesn't check its required sub-properties. |
| `patternKey`, `patternValue` | Removed (June 2026)                                                                    | N/A      | There is no direct replacement. For known keys, [define a schema with `properties`](./index.md#deprecation-of-patternkey-and-patternvalue).                                                                                      |

## JSON editor

The `json` editor lets users enter any JSON object. Use it for free-form values, or for objects too deeply nested for the [schema-based editor](#schema-based-editor).

```json title="Free-form object field"
{
    "title": "User object",
    "type": "object",
    "description": "Enter object representing user",
    "prefill": {
        "name": "John Doe",
        "email": "janedoe@gmail.com"
    },
    "editor": "json"
}
```

Rendered input:

![Apify Actor input schema user object](../images/input-schema-user.png)

To check what users enter, add a `properties` sub-schema. See [Object fields validation](#object-fields-validation).

## Proxy configuration editor

The `proxy` editor lets users choose the proxies your Actor uses. Users can select [Apify Proxy](/proxy) in automatic mode, pick specific proxy groups, or enter their own proxy URLs.

```json title="Proxy configuration field"
{
    "title": "Proxy configuration",
    "type": "object",
    "description": "Select proxies to be used by your crawler.",
    "prefill": { "useApifyProxy": true },
    "editor": "proxy"
}
```

Rendered input:

![Apify Actor input schema proxy](../images/input-schema-proxy.png)

### Proxy configuration value

The Actor receives the user's selection as an object with the following structure:

| Property | Type | Description |
| --- | --- | --- |
| `useApifyProxy` | Boolean | Indicates whether Apify Proxy was selected. |
| `apifyProxyGroups` | String array | Selected Apify Proxy groups. Missing or `null` if the user chose Apify Proxy's [automatic mode](/proxy#automatic-mode) or doesn't use proxies. |
| `proxyUrls` | String array | Custom proxy URLs. Missing or `null` if custom proxies weren't used. |
| `apifyProxyCountry` | String | Country code for Apify Proxy IP addresses. Missing if no country was selected. |

For example, a user who selects the residential group of Apify Proxy produces this value:

```json
{
    "useApifyProxy": true,
    "apifyProxyGroups": ["RESIDENTIAL"]
}
```

Use the same structure for the field's `prefill` and `default` values. A `properties` sub-schema for a proxy field can describe only the `useApifyProxy`, `apifyProxyGroups`, `proxyUrls`, and `apifyProxyCountry` sub-properties.

The proxy settings users choose affect what a run costs. For [pay-per-event](/actors/monetize/pay-per-event) Actors, Apify deducts platform usage, including proxy traffic, from your payout. For example, a user who selects `RESIDENTIAL` raises your costs. To make users pay for it instead, [pass platform usage costs on to users](/actors/monetize/pay-per-event#platform-usage-costs).

The input schema can't limit which proxy groups users select. To restrict users to specific groups, check `apifyProxyGroups` in your Actor code before you create the proxy configuration. You can also leave the proxy field out of the input schema and set the groups in your code.

### Use the proxy configuration in your Actor

The Apify SDK supports this format natively, so you don't need to parse the value yourself. Pass it to the SDK, which turns it into a proxy configuration you can use directly or hand over to a Crawlee crawler:

- In JavaScript, pass the value to [`Actor.createProxyConfiguration()`](/sdk/js/reference/class/Actor#createProxyConfiguration).
- In Python, pass the value as the `actor_proxy_input` argument of [`Actor.create_proxy_configuration()`](/sdk/python/reference/class/Actor#create_proxy_configuration).

The examples assume the field's key in the input schema is `proxyConfiguration`.

```js title="JavaScript"
import { Actor } from 'apify';

await Actor.init();

const { proxyConfiguration: proxyInput } = await Actor.getInput();
const proxyConfiguration = await Actor.createProxyConfiguration(proxyInput);
const proxyUrl = await proxyConfiguration?.newUrl();

await Actor.exit();
```

```python title="Python"
from apify import Actor


async def main() -> None:
    async with Actor:
        actor_input = await Actor.get_input() or {}
        proxy_configuration = await Actor.create_proxy_configuration(
            actor_proxy_input=actor_input.get('proxyConfiguration'),
        )
        proxy_url = await proxy_configuration.new_url() if proxy_configuration else None
```

## Schema-based editor

The `schemaBased` editor renders a separate input field for each sub-property, so users don't have to write JSON. It requires a `properties` sub-schema and renders each sub-property based on its type and, optionally, its own `editor` field.

The same editor is available for arrays of objects. See [Array](./array.md).

```json title="Example of an object property with sub-schema properties using schemaBased editor"
{
    "title": "Configuration",
    "type": "object",
    "description": "Advanced configuration options",
    "editor": "schemaBased",
    "properties": {
        "locale": {
            "title": "Locale",
            "type": "string",
            "description": "Locale identifier.",
            "pattern": "^[a-z]{2,3}-[A-Z]{2}$",
            "editor": "textfield"
        },
        "timeout": {
            "title": "Timeout",
            "type": "integer",
            "description": "Request timeout in seconds",
            "minimum": 1,
            "maximum": 300,
            "editor": "number"
        },
        "debugMode": {
            "title": "Debug Mode",
            "type": "boolean",
            "description": "Enable verbose logging during scraping",
            "editor": "checkbox"
        }
    },
    "required": ["locale", "timeout"],
    "additionalProperties": false
}
```

Rendered input:

![Apify Actor input schema with sub-schema editor](../images/sub-schema-ui.png)

The editor renders each sub-property with its own input field, according to its type and `editor` configuration:

- `locale` as a text field.
- `timeout` as a numeric input with validation limits.
- `debugMode` as a checkbox toggle.

### Schema-based editor limitations

The `schemaBased` editor supports only top-level sub-properties (level 1 nesting).
While deeper nested properties can still define sub-schemas for validation, they cannot use the `schemaBased` editor for rendering.
For example, if the Configuration object above included a property that was itself an object with its own sub-properties, those deeper levels would need to use a different editor, such as `json`.

## Hidden editor

The `hidden` editor keeps the field out of the Actor input UI. The field stays part of the input schema, so you can still set it through the API or the JSON input, and any `properties` sub-schema still validates it.

```json title="Hidden object field"
{
    "title": "Internal options",
    "type": "object",
    "description": "Options set by integrations through the API.",
    "editor": "hidden"
}
```

## Object fields validation

Like root-level input schemas, you can define a schema for sub-properties of an object using the `properties` field.

Each sub-property within this sub-schema can define the same fields as those available at the root level of the input schema, except for the fields that apply only at the root level: `sectionCaption` and `sectionDescription`.

Validation is performed both in the UI and during Actor execution via the API. Sub-schema validation works independently of the editor selected for the parent object. The one exception is the `proxy` editor, which accepts only [its own sub-properties](#proxy-configuration-value). It also respects the `additionalProperties` and `required` fields, giving you precise control over whether properties not defined in `properties` are permitted and which properties are mandatory.

:::note Recursive nesting

Object sub-properties can define their own sub-schemas recursively with no nesting depth limit.

:::

```json title="Example of an object property with sub-schema properties"
{
    "title": "Configuration",
    "type": "object",
    "description": "Advanced configuration options",
    "editor": "json",
    "properties": {
        "locale": {
            "title": "Locale",
            "type": "string",
            "description": "Locale identifier.",
            "pattern": "^[a-z]{2,3}-[A-Z]{2}$"
        },
        "timeout": {
            "title": "Timeout",
            "type": "integer",
            "description": "Request timeout in seconds",
            "minimum": 1,
            "maximum": 300
        },
        "debugMode": {
            "title": "Debug Mode",
            "type": "boolean",
            "description": "Enable verbose logging during scraping"
        }
    },
    "required": ["locale", "timeout"],
    "additionalProperties": false
}
```

Rendered input:

![Apify Actor input schema with sub-schema](../images/sub-schema-json.png)

In this example, the object has validation rules for its properties:

- The `timeout` property must be an integer between 1 and 300
- The `locale` property must be a string matching the pattern `^[a-z]{2,3}-[A-Z]{2}$`
- The `debugMode` property is optional and can be either `true` or `false`
- The `timeout` and `locale` properties are required
- No additional properties beyond those defined are allowed

### Handling default and prefill values for object sub-properties

When defining an object with sub-properties, it's possible to set `default` and `prefill` values in two ways:

1. _At the parent object level_: You can provide a complete object as the `default` or `prefill` value, which will set values for all sub-properties at once.
2. _At the individual sub-property level_: You can specify `default` or `prefill` values for each sub-property separately within the `properties` definition.

When both methods are used, the values defined at the parent object level take precedence over those defined at the sub-property level.
For example, in the input schema like this:

```json
{
    "title": "Configuration",
    "type": "object",
    "description": "Advanced configuration options",
    "editor": "schemaBased",
    "default": {
        "timeout": 60
    },
    "properties": {
        "locale": {
            "title": "Locale",
            "type": "string",
            "description": "Locale identifier.",
            "pattern": "^[a-z]{2,3}-[A-Z]{2}$",
            "editor": "textfield",
            "default": "en-US"
        },
        "timeout": {
            "title": "Timeout",
            "type": "integer",
            "description": "Request timeout in seconds",
            "minimum": 1,
            "maximum": 300,
            "editor": "number",
            "default": 120
        }
    }
}
```

The `timeout` sub-property will have a default value of `60` (from the parent object), while the `locale` sub-property will have a default value of `"en-US"` (from its own definition).
