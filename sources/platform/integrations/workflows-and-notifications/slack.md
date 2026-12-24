---
title: Slack integration
description: Ask Apify AI to find and run Actors from Slack direct messages and channels, approve runs in the thread, and get notified when your Actor runs finish.
sidebar_label: Slack
slug: /integrations/slack
---

The Apify app for [Slack](https://slack.com/) brings Apify AI and Actor run notifications to your workspace:

- Ask Apify AI in a direct message or a channel. It finds the right [Actor](/actors), runs it with your approval, and replies in the thread with the results.
- Get a message in a channel when an Actor or task run starts, succeeds, or fails.

:::caution Check the responses

Apify AI can make mistakes. Check its responses before you rely on them.

:::

## Prerequisites

To use the Apify app for Slack, you need:

- An [Apify account](https://console.apify.com/).
- A Slack account and a workspace where you can install apps, or a Slack admin who can approve the installation.

## Install the app

<!-- TODO before review and merge: both install links on this page point to the staging app. Change them back to https://slack.apify.com/slack/install -->

Install the app once per workspace:

1. Open the [Apify app installation page](https://slack-securitybyobscurity.apify.com/slack/install).
1. Select your workspace and allow the requested permissions.
1. In Slack, open the Apify app from the **Apps** section.

If the app was already in your workspace before Apify AI became available, see [Update an existing installation](#update-an-existing-installation).

## Sign in with Apify

Apify AI works on behalf of an Apify account. Which account it uses depends on where you ask:

| Where you ask  | Apify account it uses                                 | Who can connect it                                      |
|----------------|-------------------------------------------------------|---------------------------------------------------------|
| Direct message | Your own account                                      | You                                                     |
| Channel        | The workspace account, shared by the whole workspace  | The person who installed the app, or a Slack admin      |

To connect an account:

1. In Slack, open the Apify app and go to its **Home** tab.
1. Under **Your Apify account** or **Workspace Apify account**, click **Sign in with Apify**. You see the workspace account only if you can connect it.
1. Confirm your identity in Slack. Then check the Slack user and workspace, and click **Continue**.
1. On the Apify consent screen, select the personal or organization account to connect, and allow access.

The **Home** tab then shows the name of the connected account.

<!-- TODO screenshot 1: Home tab with the "Your Apify account" and "Workspace Apify account" cards and the "Sign in with Apify" buttons. File: ../images/slack-home-sign-in.webp -->

To remove an account from Slack, click **Disconnect** in the **Home** tab. To also revoke the app's access to your Apify account, go to [**Settings > Integrations**](https://console.apify.com/settings/integrations) in Apify Console.

## Ask Apify AI

Describe the data you need or the job you want done. Apify AI replies in a thread, where you can ask follow-up questions.

### Send a direct message

Open the Apify app in Slack and send it a message with your request. For example:

```prompt title="Find and run an Actor"
Find an Actor that scrapes Google Maps and get 20 coffee shops in Prague with their ratings.
```

<!-- TODO screenshot 2: Direct message with a request and the approval prompt ("Allow once", "Allow for this thread", "Cancel"). File: ../images/slack-dm-approval.webp -->

Apify AI also has a side panel in Slack, which needs a paid Slack plan.

### Mention Apify in a channel

To ask Apify AI in a channel:

1. Invite the app to the channel by typing `/invite @Apify`.
1. Mention `@Apify` in a message with your request.

You can also mention `@Apify` in an existing thread. Apify AI reads the earlier messages in that thread for context, so you don't need to repeat them. In a long thread, it reads only the most recent ones.

<!-- TODO screenshot 3: Channel message that mentions @Apify, with the reply in its thread. File: ../images/slack-channel-mention.webp -->

### Approve Actor runs

Apify AI asks for approval before it runs an Actor, and before some other actions, such as opening certain web pages. Choose one of these options:

- **Allow once** approves only this request.
- **Allow for this thread** approves the same Actor, or all pages on the same website, for the rest of the thread. Apify AI doesn't offer this option for every request.
- **Cancel** declines the request.

:::caution Billing in channels

Approved runs are billed to the connected Apify account. In a channel, any workspace member in that channel can approve a run, and the run is billed to the workspace account.

:::

When the run finishes, Apify AI replies with the results in the same thread.

<!-- TODO screenshot 4: Thread with the results of a finished Actor run. File: ../images/slack-thread-results.webp -->

### Stop an answer

To stop Apify AI while it's working, use Slack's stop button. Actor runs that the answer started and that are still in progress are aborted too.

### Limitations

Apify AI in Slack isn't available:

- To guests
- To people from other organizations
- In channels shared with other organizations through Slack Connect

The app also doesn't support organization-wide installation on Slack Enterprise plans. Install it in each workspace separately.

## Set up Actor run notifications

You can send a message to a Slack channel when an event happens in an Actor or task, for example when a run succeeds or fails.

Notifications use a separate connection that you set up in Apify Console. Signing in from the Slack app doesn't replace it, even if you use the same Apify account and workspace.

### Connect Slack in Apify Console

You can find all integrations on an Actor's or task's **Integrations** tab. For example, you can try using [Google Shopping Scraper](https://console.apify.com/actors/aLTexEuCetoJNL9bL).

Find the integration for Slack, then click the **Configure** button. Log in with your Slack account when prompted, then select your workspace in the **Settings > API & Integrations** window.

![Apify Integrations tab listing available integration options with Configure buttons next to each](../images/integrations-tab.svg)

### Configure the notification

Head back to your Actor or task to finish the setup:

1. Select the events you want to receive notifications for, such as run created, run succeeded, or run failed.
1. Select your workspace and the channel for the notifications. You can use an ad-hoc channel to test.
1. In the **Message** field, preview the default notification or craft a custom one. See [Custom message format](#custom-message-format) for the template syntax and the full list of available variables.
1. Click the **Save** button.

![Slack integration setup form with event type selection, workspace, channel, and Message template fields](../images/slack-integration-setup.png)

### Test the notification

Click the **Start** button and head to the Slack channel you selected to see your first notification.

## Update an existing installation

If your workspace installed the Apify app before Apify AI became available, the app needs new permissions. Ask a Slack admin to reinstall it from the [Apify app installation page](https://slack-securitybyobscurity.apify.com/slack/install), then [sign in with Apify](#sign-in-with-apify).

Until then, Actor run notifications and the `/apify call` command keep working. The `/apify call` command is deprecated, so ask Apify AI to run Actors instead.

## Get help

Type `/apify help` in Slack to see what the app can do in your workspace. If you have questions or need support, email [support@apify.com](mailto:support@apify.com) or browse [Apify help](https://help.apify.com/). You can also ask the community on the [Apify Discord channel](https://discord.com/invite/jyEM2PRvMU).

## Privacy

To learn how Apify handles your data, read the [Apify Privacy Policy](/legal/privacy-policy).

## Custom message format

The **Message** field on the Slack integration setup screen accepts a [Handlebars](https://handlebarsjs.com/) template. When the integration fires, Apify renders the template with data from the triggering event and posts the result to the configured channel.

The Slack integration uses Handlebars, so all built-in helpers (`{{#if}}`, `{{#each}}`, `{{#unless}}`, and so on) work in your template. [Webhook actions](/integrations/webhooks/actions) use a separate JSON payload template engine; don't mix the two.

A few rules apply to every template:

- The template must be between 2 and 4000 characters long.
- The text supports [Slack's mrkdwn syntax](https://api.slack.com/reference/surfaces/formatting), which uses single-asterisk bold (`*bold*`) and `<url|label>` for links rather than the standard Markdown `[label](url)`.
- Apify automatically appends a "Sent by Apify" attribution line that links to the integration's settings page in Apify Console, so you don't need to add one yourself.
- `TEST` events ignore the template and post a fixed test message. Use them to verify channel delivery.
- An empty template falls back to Apify's built-in run-status preset.

## Template variables

The following variables are available in every template. Reference nested fields with dot notation (for example, `{{resource.id}}`).

| Variable      | Type     | Description                                                                                                                |
|---------------|----------|----------------------------------------------------------------------------------------------------------------------------|
| `userId`      | string   | ID of the Apify user who owns the integration.                                                                             |
| `eventType`   | string   | Type of the trigger event. See [Webhook events](/integrations/webhooks/events) for the full list.                          |
| `createdAt`   | string   | ISO 8601 timestamp of when the event was dispatched.                                                                       |
| `eventData`   | object   | Identifiers of the entities involved in the event.                                                                         |
| `resource`    | object   | Full snapshot of the triggering resource (an Actor run or an Actor build).                                                 |

### Event data

The `eventData` object identifies the entities involved in the trigger event.

| Path                       | Type            | When present                              |
|----------------------------|-----------------|-------------------------------------------|
| `eventData.actorId`        | string          | Always.                                   |
| `eventData.actorTaskId`    | string \| null  | When the run was started from a task.     |
| `eventData.actorRunId`     | string          | On `ACTOR.RUN.*` events.                  |
| `eventData.actorBuildId`   | string          | On `ACTOR.BUILD.*` events.                |

### Resource (Actor run)

For `ACTOR.RUN.*` events, `resource` is the run document - the same object returned by the [Get Actor run](/api/v2/actor-run-get) API endpoint. Frequently used fields include:

| Path                                | Type            | Description                                                                       |
|-------------------------------------|-----------------|-----------------------------------------------------------------------------------|
| `resource.id`                       | string          | Run ID.                                                                           |
| `resource.actId`                    | string          | ID of the Actor that produced the run.                                            |
| `resource.actorTaskId`              | string \| null  | Source task, if the run was started from a task.                                  |
| `resource.userId`                   | string          | Owner of the run.                                                                 |
| `resource.status`                   | string          | Current status of the run. See [Status values](#status-values).                   |
| `resource.statusMessage`            | string          | Most recent status message reported by the run.                                   |
| `resource.startedAt`                | string          | ISO 8601 timestamp of when the run started.                                       |
| `resource.finishedAt`               | string \| null  | ISO 8601 timestamp of when the run finished, or `null` while still running.       |
| `resource.exitCode`                 | number          | Container exit code.                                                              |
| `resource.buildId`                  | string          | ID of the Actor build the run executed.                                           |
| `resource.buildNumber`              | string          | Semver build number.                                                              |
| `resource.defaultDatasetId`         | string          | Default dataset attached to the run.                                              |
| `resource.defaultKeyValueStoreId`   | string          | Default key-value store attached to the run.                                      |
| `resource.defaultRequestQueueId`    | string          | Default request queue attached to the run.                                        |
| `resource.options.memoryMbytes`     | number          | Memory allocated to the run, in megabytes.                                        |
| `resource.options.timeoutSecs`      | number          | Configured timeout, in seconds.                                                   |
| `resource.stats.runTimeSecs`        | number          | Total runtime, in seconds.                                                        |
| `resource.stats.computeUnits`       | number          | Compute units consumed by the run.                                                |
| `resource.meta.origin`              | string          | What triggered the run, such as `API`, `WEB`, or `SCHEDULER`.                     |

### Resource (Actor build)

For `ACTOR.BUILD.*` events, `resource` is the build document - the same object returned by the [Get Actor build](/api/v2/actor-build-get) API endpoint. Frequently used fields include:

| Path                       | Type           | Description                                                                                  |
|----------------------------|----------------|----------------------------------------------------------------------------------------------|
| `resource.id`              | string         | Build ID.                                                                                    |
| `resource.actId`           | string         | ID of the Actor being built.                                                                 |
| `resource.status`          | string         | Current status of the build. See [Status values](#status-values).                            |
| `resource.startedAt`       | string         | ISO 8601 timestamp of when the build started.                                                |
| `resource.finishedAt`      | string \| null | ISO 8601 timestamp of when the build finished, or `null` while still running.                |
| `resource.buildNumber`     | string         | Semver number assigned to the build.                                                         |
| `resource.usageTotalUsd`   | number         | Build cost in USD.                                                                           |
| `resource.meta.origin`     | string         | What triggered the build.                                                                    |

### Status values

The `resource.status` field uses these values:

- Actor run: `READY`, `RUNNING`, `SUCCEEDED`, `FAILED`, `TIMING-OUT`, `TIMED-OUT`, `ABORTING`, `ABORTED`.
- Actor build: `READY`, `RUNNING`, `SUCCEEDED`, `FAILED`, `TIMING-OUT`, `TIMED-OUT`, `ABORTING`, `ABORTED`.

:::tip Full resource object

`resource` contains every field returned by the corresponding API endpoint, not just the fields listed above. Inspect a sample run or build with the API to discover additional values you can reference.

:::

## Message template examples

### Minimal run status notification

```handlebars
:rocket: Run *{{resource.id}}* of Actor `{{eventData.actorId}}` finished with status `{{resource.status}}`.
```

### Run summary with Apify Console links

```handlebars
*{{eventType}}*

• Actor: <https://console.apify.com/actors/{{eventData.actorId}}|{{eventData.actorId}}>
• Run: <https://console.apify.com/actors/runs/{{resource.id}}|{{resource.id}}>
• Status: `{{resource.status}}`
• Started: {{resource.startedAt}}
• Finished: {{resource.finishedAt}}
• Compute units: {{resource.stats.computeUnits}}
• Dataset: <https://console.apify.com/storage/datasets/{{resource.defaultDatasetId}}|open>
• Key-value store: <https://console.apify.com/storage/key-value-stores/{{resource.defaultKeyValueStoreId}}|open>
```

### Failure alert with conditional copy

```handlebars
:rotating_light: *Run failed*
Actor `{{eventData.actorId}}`{{#if eventData.actorTaskId}} (task `{{eventData.actorTaskId}}`){{/if}}
Run: <https://console.apify.com/actors/runs/{{resource.id}}|{{resource.id}}>
Status: `{{resource.status}}`
{{#if resource.statusMessage}}Reason: {{resource.statusMessage}}{{/if}}
Triggered at: {{createdAt}}
```

### Build notification

```handlebars
:hammer_and_wrench: Build *{{resource.buildNumber}}* of Actor `{{eventData.actorId}}` ended with `{{resource.status}}`.
Build ID: `{{eventData.actorBuildId}}`
```

:::tip Debug your template

Send a test event from the integration setup screen to verify the channel and workspace are wired correctly, then iterate on the template against a real run or build event.

:::
