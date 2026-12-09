---
title: n8n integration
description: Connect Apify with n8n to automate workflows by running Actors, extracting structured data, and reacting to Actor or task run events in real time.
sidebar_label: n8n
slug: /integrations/n8n
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';
import { GetApiTokenHint } from '@site/src/components/ApiToken';

[n8n](https://n8n.io/) is an open source, fair-code licensed tool for workflow automation. With the [Apify integration for n8n](https://github.com/apify/n8n-nodes-apify), you can connect Apify Actors and storage to hundreds of services. You can run scrapers, extract data, send requests to [Server Actors](/actors/running/server-actors), and trigger workflows based on Actor or task events.

In this guide, you'll learn how to install the Apify node, set up authentication, and incorporate it into your n8n workflows as either a trigger or an action.

<ThirdPartyDisclaimer />

## Prerequisites

Before you begin, make sure you have:

- An [Apify account](https://console.apify.com/)
- An [n8n instance](https://docs.n8n.io/learning-path/) (self‑hosted or cloud)

## Install the Apify node (self-hosted)

If you're running a self-hosted n8n instance, you can install the Apify community node directly from the editor. This process adds the node to your available tools, enabling Apify operations in workflows.

1. Open your n8n instance.
1. Go to **Settings > Community Nodes**.
1. Select **Install**.
1. Enter the npm package name: `@apify/n8n-nodes-apify`  (for latest version). To install a specific [version](https://www.npmjs.com/package/@apify/n8n-nodes-apify?activeTab=versions) enter e.g `@apify/n8n-nodes-apify@0.4.4`.
1. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes and select **Install**.
1. You can now use the node in your workflows.

![Apify Install Node](../../images/n8n-install-node-self-hosted.png)

## Install the Apify node (n8n Cloud)

For n8n Cloud users, installation is even simpler and doesn't require manual package entry. Just search and add the node from the canvas.

1. Go to the **Canvas** and open the **nodes panel**
1. Search for **Apify** in the community node registry
1. Click **Install node** to add the Apify node to your instance

![Apify Install Node](../../images/n8n-install-node-cloud.webp)

:::note Verified community nodes visibility

On n8n Cloud, instance owners can toggle visibility of verified community nodes in the Cloud Admin Panel. Ensure this setting is enabled to install the Apify node.

:::

Once installed, the next step is authentication.

## Authentication

The Apify node offers two authentication methods to securely connect to your Apify account. Choose based on your setup - API key works for both self-hosted and cloud instances, while OAuth2 is cloud-only.

### API Key (cloud & self-hosted instance)

1. In the n8n Editor UI, click on **Create Credential**.
1. Search for Apify API and click **Continue**.
1. Enter your Apify API token. <GetApiTokenHint />
1. Click **Save**.

  ![Apify Auth](../../images/n8n-api-auth.webp)

### OAuth2 (cloud instance only)

1. In n8n Cloud, select **Create Credential**.
1. Search for Apify OAuth2 API and select **Continue**.
1. Select **Connect my account** and authorize with your Apify account.
1. n8n automatically retrieves and stores the OAuth2 tokens.

  ![Apify Auth](../../images/n8n-oauth.webp)

:::note Credential Control

For simplicity on n8n Cloud, use the API key method if you prefer manual control over credentials.

:::

With authentication set up, you can now create workflows that incorporate the Apify node.

## Create a workflow with the Apify node

Start by building a basic workflow in n8n, then add the Apify node to handle tasks like running Actors or fetching data.

1. Create a new workflow in n8n.
1. Select **Add Node**, search for **Apify**, and select it.
1. Choose the desired **Resource** and **Operation**.
1. In the node's **Credentials** dropdown, choose the Apify credential you configured earlier. If you haven't configured any credentials, you can do so in this step. The process will be the same.
1. You can now use Apify node as a trigger or action in your workflow.

![Apify Node](../../images/n8n-list-of-operations.webp)

## Use Apify node as trigger

Triggers let your workflow respond automatically to events in Apify, such as when an Actor run finishes. This is ideal for real-time automation, like processing scraped data as soon as it's available.

1. Create a new workflow.
1. Click **Add Node**, search for **Apify**, and select it.
1. Select **On new Apify Event** trigger.
1. Configure the trigger:
    - **Actor or Actor task**: select the Actor or task to listen for terminal events.
    - **Event Type**: the status of the Actor or task run that should trigger the workflow.
1. Add subsequent nodes (e.g., HTTP Request, Google Sheets) to process or store the output.
1. Save and execute the workflow.

![Apify Node](../../images/n8n-trigger-example.webp)

## Use Apify node as an action

Actions allow you to perform operations like running an Actor within a workflow. For instance, you could trigger a scraper and then retrieve its results.

1. Create a new workflow.
1. Click **Add Node**, search for **Apify**, and select it.
1. Select any operation. In this example we will use **Run Actor**.
1. Configure it:
    - **Custom input**: JSON input for the Actor run, which you can find on the Actor input page in Apify Console. See [Inputs](/actors/running/input-and-output#input) for more information. If empty, the run uses the input specified in the default run configuration
    - **Timeout**: Timeout for the Actor run in seconds. Zero value means there is no timeout
    - **Memory**: Amount of memory allocated for the Actor run, in megabytes
    - **Build Tag**: Specifies the Actor build tag to run. By default, the run uses the build specified in the default run configuration for the Actor (typically `latest`)
    - **Wait for finish**: Whether to wait for the run to finish before continuing. If true, the node will wait for the run to complete (successfully or not) before moving to the next node
    ![Apify Node](../../images/n8n-run-actor-example.webp)
1. Add another Apify operation called **Get Dataset Items**.
    - Set **Dataset ID** parameter as **defaultDatasetId** value received from the previous **Run Actor** node. This will give you the items from the Actor run's default dataset
    ![Apify Node](../../images/n8n-get-dataset-items-example.webp)
1. Add any subsequent nodes (e.g. Google Sheets) to process or store the output
1. Save and execute the workflow
    ![Apify Node](../../images/n8n-workflow-example.webp)

### Send a request to a Server Actor

A [Server Actor](/actors/running/server-actors) answers HTTP requests in real time, like a web API. The **Send a Server Actor request** action sends one request to a Server Actor and returns its response in the same step. It requires `@apify/n8n-nodes-apify` v0.10.0 or later.

1. Create a workflow.
1. Select **Add Node** and search for **Apify**.
1. Select **Send a Server Actor request**.
1. Configure it:
    - **Actor**: choose a Server Actor from Apify Store. To use a Server Actor that isn't in Apify Store, such as your own private one, enter its URL or ID.
    - **Endpoint**: choose an endpoint from the Actor's [web server schema](/actors/development/actor-definition/web-server-schema). If the Actor doesn't list its endpoints, or you need a path that isn't listed, choose **Custom Path**. The Actor's README describes its endpoints.
    - **Parameters**: fill in the selected endpoint's fields. The node builds them from the web server schema.
    - **Method**, **Path**, **Query Parameters**, and **Body**: enter these when you choose **Custom Path**. The query parameters and body are JSON.
1. Add the nodes that process the response. The node returns the response's `status`, `contentType`, and `body`.
1. Save and execute the workflow.
    <!-- TODO screenshot: n8n-send-server-actor-request.webp. Node details view after a run: Actor = Web Fetch, its GET / endpoint selected, Parameters filled in, and the output panel showing status, contentType, and body. Use an https:// URL in Parameters: Web Fetch failed on http:// URLs when the Workato page was reviewed (apify-docs#3166). Light theme, #F86606 borders on Endpoint and Parameters, personal data blurred. Alt text: "Send a Server Actor request node with the Web Fetch Actor, its GET / endpoint, and the response in the output panel". -->

Apify waits up to 5 minutes for the Actor to respond. The node parses JSON responses and returns other text responses as a string. It doesn't follow redirects, and it fails when the Actor responds with an error status or a binary response.

:::caution The Actor may charge for each request

The node sends each request once and never retries it. Keep **Retry On Fail** turned off in the node settings, because it would send a failed request again.

:::

If the Actor is a Model Context Protocol (MCP) server, use n8n's [MCP Client](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcpclient/) node with the Actor's [MCP URL](/actors/running/server-actors#use-server-actors-as-mcp-servers) instead. For an **AI Agent** node, use the [MCP Client Tool](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/) node. You can find the MCP URL in the Actor's **Server** tab. Both nodes time out after 60 seconds by default, so raise the timeout for slow tools.

## Use Apify node as an AI tool

You can run Apify operations, retrieve the results, and use AI to process, analyze, and summarize the data, or generate insights and recommendations.

  ![Apify Node](../../images/n8n-ai-tool-example.png)

1. Create a new workflow.
1. **Add a trigger**:  Search for and select **Chat Trigger**.
1. **Add the AI Agent node**:  Click **Add Node**, search for **AI Agent**, and select it.
1. Configure the AI Agent:
    - **Chat Model**: Choose the language model you want to use.
    - **Memory (optional)**: Enables the AI model to remember and reference past interactions.
    - **Tools**: Search for **Apify**, select **Apify Tool**, and click  **Add to Workflow**. Choose any available operation and configure it.
1. **Run the workflow**: Save it, then provide a prompt instructing the Agent to use the Apify tool with the operations you configured earlier.

:::note Let AI fill in parameters

  Let the AI model define the parameters in your node when possible. Click the _sparkle_ icon next to a parameter to have the AI fill it in for you.

:::

  ![Apify Node](../../images/n8n-ai-defined-param.png)

The AI model can't fill in every field. In [Send a Server Actor request](#send-a-request-to-a-server-actor), choose the Actor and the endpoint in the node yourself, and let the AI model fill in the endpoint's parameters.

## Available Operations

The Apify node provides a range of operations for managing Actors, tasks, runs, and storage. These can be used as actions in your workflows. For triggers, focus on event-based activations to start workflows automatically.

### Actors

Run and manage Actors directly.

- **Run an Actor**: Starts a specified Actor with customizable parameters
- **Run an Actor and get dataset**: Starts an Actor and returns its dataset items once the run finishes
- **Web Fetch**: Runs the [Web Fetch](https://apify.com/apify/web-fetch) Actor to fetch a single URL and return its content as Markdown, HTML, text, links, or raw. Requires `@apify/n8n-nodes-apify` v0.8.0 or later
- **Send a Server Actor request**: Sends one HTTP request to a [Server Actor](/actors/running/server-actors) and returns its response. Requires `@apify/n8n-nodes-apify` v0.10.0 or later
- **Get last run**: Retrieve metadata for the most recent run of an Actor

### Actor Tasks

Execute predefined tasks efficiently.

- **Run task**: Executes a specified Actor task
- **Run task and get dataset**: Executes a task and returns its dataset items once the run finishes

### Actor Runs

Retrieve and control runs.

- **Get user runs list**: Retrieve a list of all runs for a user
- **Get run**: Retrieve detailed information for a specific run ID
- **Get runs**: Retrieve all runs for a specific Actor
- **Abort an Actor run**: Stops a running Actor run before it finishes

### Storage

Pull data from Apify storage.

#### Datasets

- **Get dataset items**: Retrieves items from a [dataset](/storage/dataset)

#### Key-Value Stores

- **Get key-value store record**: Retrieves a value from a [key-value store](/storage/key-value-store)

### Triggers

The node provides a single trigger, **On new Apify event**, which starts an n8n workflow when a selected Actor or task run reaches a terminal status. Configure it with:

- **Resource to Watch**: whether to watch an Actor or a task
- **Event Type**: **Succeeded**, **Failed**, **Aborted**, **Timed Out**, or **Any**

## Resources

- [n8n Community Nodes Documentation](https://docs.n8n.io/integrations/)
- [Apify API Documentation](https://docs.apify.com)
- [n8n Documentation](https://docs.n8n.io)

## Troubleshooting

If you encounter issues, start by double-checking basics.

- **Authentication errors**: Verify your API token or OAuth2 settings in **Credentials**.
- **Operation failures**: Check input parameters, JSON syntax, and resource IDs in your Apify account.
- **Server Actor missing from the list**: In **Send a Server Actor request**, the **Actor** list shows only Server Actors from Apify Store. Enter any other Server Actor by its URL or ID.

Feel free to explore other resources and contribute to the integration on [GitHub](https://github.com/apify/n8n-nodes-apify).
