const ERROR_TYPE_SCHEMA_TITLE = 'ErrorType';

const ERROR_TYPE_DOCS_DESCRIPTION =
    'Machine-readable error type, for example `record-not-found`. ' +
    'Use it to handle specific errors in your code. ' +
    'For common error types, see [Errors](/api/v2#errors).';

/**
 * The decorator removes the `enum` from the `ErrorType` schema and replaces its description with a link to the
 * Errors section of the API introduction doc.
 *
 * `ErrorType` lists every error type the API can return. Every shared error response uses it
 * through `ErrorDetail`, so without this decorator the API reference prints the full list in each error response of
 * each endpoint, which makes the pages and their Markdown copies for AI agents (including llms-full.txt) very long.
 *
 * This decorator only applies to the bundle used to render the documentation. The published specification
 * (`static/api/openapi.yaml` and `static/api/openapi.json`, built by `openapi:build:*`) skips it and keeps the full
 * enum, so API clients generated from the specification are not affected.
 */
function removeErrorTypeEnum(schema) {
    if (schema.title !== ERROR_TYPE_SCHEMA_TITLE) return;

    delete schema.enum;
    schema.description = ERROR_TYPE_DOCS_DESCRIPTION;
}

export default () => ({
    // Redocly is using a visitor pattern. What the following code does is that whenever the traverser leaves a node of
    // type Schema, it executes removeErrorTypeEnum on it.
    Schema: {
        leave: removeErrorTypeEnum,
    },
});
