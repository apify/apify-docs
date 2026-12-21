---
title: Creating dataset schema
description: Learn how to generate an appealing Overview table interface to preview your Actor results in real time on the Apify platform.
sidebar_position: 3
slug: /deploying-your-code/dataset-schema
---

**Learn how to generate an appealing Overview table interface to preview your Actor results in real time on the Apify platform.**

---

The dataset schema generates an interface that enables users to instantly preview their Actor results in real time.

![Dataset Schema](../../../platform/actors/development/actor_definition/images/output-schema-example.png)

In this quick tutorial, you will learn how to set up an output tab for your own Actor.

## Implementation

Open the `.actor/actor.json` file you created in the [previous lesson](./input_schema.md). If you don't have it yet, create an `.actor` folder in the root of your Actor's source code, and an `actor.json` file inside it.

![.actor/actor.json](./images/actor-json-example.webp)

Next, replace the contents of your `actor.json` file with the following template. It keeps the `input` field from the previous lesson.

```json
{
    "actorSpecification": 1,
    "name": "___ENTER_ACTOR_NAME____",
    "title": "___ENTER_ACTOR_TITLE____",
    "version": "1.0",
    "input": "./INPUT_SCHEMA.json",
    "storages": {
        "dataset": {
            "actorSpecification": 1,
            "views": {
                "overview": {
                    "title": "Overview",
                    "transformation": {
                        "fields": [
                            "___EXAMPLE_NUMERIC_FIELD___",
                            "___EXAMPLE_PICTURE_URL_FIELD___",
                            "___EXAMPLE_LINK_URL_FIELD___",
                            "___EXAMPLE_TEXT_FIELD___",
                            "___EXAMPLE_BOOLEAN_FIELD___"
                        ]
                    },
                    "display": {
                        "component": "table",
                        "properties": {
                            "___EXAMPLE_NUMERIC_FIELD___": {
                                "label": "ID",
                                "format": "number"
                            },
                            "___EXAMPLE_PICTURE_URL_FIELD___": {
                                "format": "image"
                            },
                            "___EXAMPLE_LINK_URL_FIELD___": {
                                "label": "Clickable link",
                                "format": "link"
                            }
                        }
                    }
                }
            }
        }
    }
}
```

To configure the dataset schema, replace the fields in the template with the relevant fields to your Actor.

For reference, you can use the [Zappos Scraper source code](https://github.com/PerVillalva/zappos-scraper-actor/blob/main/.actor/actor.json) as an example of how the final implementation of the output tab should look in a live Actor.

```json
{
    "actorSpecification": 1,
    "name": "zappos-scraper",
    "title": "Zappos Scraper",
    "description": "",
    "version": "1.0",
    "storages": {
        "dataset": {
            "actorSpecification": 1,
            "title": "Zappos.com Dataset",
            "description": "",
            "views": {
                "products": {
                    "title": "Overview",
                    "description": "It can take about one minute until the first results are available.",
                    "transformation": {
                        "fields": [
                            "imgUrl",
                            "brand",
                            "name",
                            "SKU",
                            "inStock",
                            "onSale",
                            "price",
                            "url"
                        ]
                    },
                    "display": {
                        "component": "table",
                        "properties": {
                            "imgUrl": {
                                "label": "Product image",
                                "format": "image"
                            },
                            "url": {
                                "label": "Link",
                                "format": "link"
                            },
                            "brand": {
                                "format": "text"
                            },
                            "name": {
                                "format": "text"
                            },
                            "SKU": {
                                "format": "text"
                            },
                            "inStock": {
                                "format": "boolean"
                            },
                            "onSale": {
                                "format": "boolean"
                            },
                            "price": {
                                "format": "text"
                            }
                        }
                    }
                }
            }
        }
    }
}
```

Note that the fields specified in the dataset schema should match the object keys of your resulting dataset.

Also, if your desired label has the same name as the defined object key, then you don't need to specify a label name. The schema will, by default, show a capitalized version of the key and even split camel case into separate words and capitalize all of them.

The matching object for the Zappos Scraper shown in the example above will look something like this:

```js
const results = {
    url: request.loadedUrl,
    imgUrl: $('#stage button[data-media="image"] img[itemprop="image"]').attr('src'),
    brand: $('span[itemprop="brand"]').text().trim(),
    name: $('meta[itemprop="name"]').attr('content'),
    SKU: $('*[itemprop~="sku"]').text().trim(),
    inStock: !request.url.includes('oosRedirected=true'),
    onSale: !$('div[itemprop="offers"]').text().includes('OFF'),
    price: $('span[itemprop="price"]').text(),
};
```

## Describe the fields

Views control how results look in the **Output** tab. To describe what each item contains, add `fields` to the dataset schema. `fields` is a [JSON Schema](https://json-schema.org/) for one dataset item. AI agents using the [Apify MCP server](/mcp#what-an-actor-returns) read it to learn what your Actor returns before they run it. It's separate from `transformation.fields` in a view, which only lists the columns to show.

For the Zappos Scraper, add `fields` next to `views`. Give each field a `description` and, where the format isn't obvious, an `example`. The following snippet shows five of the eight fields:

```json title=".actor/actor.json"
{
    "actorSpecification": 1,
    "name": "zappos-scraper",
    /* other Actor properties */
    "storages": {
        "dataset": {
            "actorSpecification": 1,
            "title": "Zappos.com Dataset",
            "fields": {
                "type": "object",
                "properties": {
                    "name": { "type": "string", "description": "Product name." },
                    "brand": { "type": "string", "description": "Brand of the product." },
                    "price": {
                        "type": "string",
                        "description": "Price as shown on the product page, including the currency symbol.",
                        "example": "$89.95"
                    },
                    "inStock": { "type": "boolean", "description": "Whether the product is in stock." },
                    "url": { "type": "string", "description": "URL of the product page." }
                }
            },
            "views": { /* views from the previous example */ }
        }
    }
}
```

Apify [validates](/storage/dataset-schema/validation) the items your Actor pushes against `fields` and rejects the whole push if any item doesn't match. Make sure the types match your results object.

## Final result

Great! Now that everything is set up, it's time to run the Actor and admire your Actor's brand new output tab.

:::tip Additional resources

Visit the [dataset schema documentation](/storage/dataset-schema) for more detailed information about how to implement this feature.

:::

A few seconds after running the Actor, you should see its results displayed in the `Overview` table.

![Output table overview](./images/output-schema-final-example.webp)

## Next up

In the [next lesson](./docker_file.md), we'll learn about a very important file that is required for our project to run on the Apify platform - the Dockerfile.
