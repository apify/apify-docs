---
title: Telegram integration through Zapier
sidebar_label: Telegram
description: Learn how to integrate Apify Actors with Telegram through Zapier to automatically send Telegram messages with Actor run results and notifications.
slug: /integrations/telegram
---

import ThirdPartyDisclaimer from '@site/sources/_partials/_third-party-integration.mdx';

With [Apify integration for Zapier](https://zapier.com/apps/apify/integrations), you can connect your Apify Actors to Slack, Trello, Google Sheets, Dropbox, Salesforce, and loads more.

Your Zapier workflows can run Apify Actors or tasks, fetch a web page, fetch items from a dataset, set and get records from key-value stores, look up Actor or task runs, and search Apify Store.

You can use the Zapier integration to trigger a workflow whenever an Actor or a task finishes.

Complementary to the following guide we've created a detailed video, that will guide you through the process of setting up your Telegram integration through Zapier.

<iframe width="560" height="315" src="https://www.youtube.com/embed/XldEuQleq3c?si=86qbdrzWpVLoY_fr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<ThirdPartyDisclaimer />

## Connect Apify with Zapier

To use the Apify integration on Zapier, you will need to:

- Have an [Apify account](https://console.apify.com/).
- Have a [Zapier account](https://zapier.com/).

### Step 1: Create Zap and find Apify on Zapier

Once you have your Zapier account ready and you are successfully logged in, you can create your first Zap.

Go to the Zaps section and find the **Create Zap** button.

In the create Zap form, you can choose whether you want to use Apify as the trigger or action for the Zap.

Select **Trigger** and find Apify using the search box.

![Zapier choosing source of trigger](../images/zapier-trigger.png)

You have two possible triggers that you can choose while setting up your Telegram integration

- **Finished Actor Run** - triggers when a run of the selected Actor finishes.

- **Finished Task Run** - triggers when a run of the selected task finishes.

![Zapier choosing trigger event](../images/zapier-zap-choose-event.png)

The **Actor** and **Task** lists show only the Actors and tasks you created or used.

### Step 2: Create a connection to your Apify account

The next step is to connect your Apify account, or select an account you already connected. The Apify app signs in through Apify Console, so you don't need an API token.

1. In the Apify window that opens, choose the account you want to connect.
1. Review the permissions Zapier asks for and select **Allow access**.

The connection is now created. For screenshots of these steps, see the [Zapier integration](/integrations/zapier#step-2-create-a-connection-to-your-apify-account) page.

## Connect Telegram bot with Zapier

### Step 1: Create and connect new bot on Telegram

After setting up Apify as your trigger within Zapier, it's time to set up Telegram as the action that will occur based on the trigger.

![Choosing action source within Zapier](../images/zapier-zap-choose-action.png)

You have two possible actions that you can choose while setting up your Telegram integration

- Send Message - sends a message from your bot when trigger activates.

- Send Poll - sends a poll from your bot when trigger activates.

![Zapier choosing action event](../images/zapier-zap-choose-event-2.png)

After you choose your event that will be happening after trigger, you need to connect your Telegram bot that will be responsible for sending the message or sending polls.

![Telegram bot HTTP token](../images/zapier-zap-telegram-access.png)

To get the bot token:

1. Start a conversation with Telegram's BotFather, a bot that manages bots on Telegram.

    ![BotFather conversation](../images/botfather-start.png)

1. Issue the `/newbot` command in conversation with it and follow the instructions, until you get your HTTP API token.

    ![BotFather conversation with new HTTP API token](../images/botfather-HTTP-API-blurred.png)

### Step 2: Create action for your new Telegram bot

Once you've setup your new bot within Zapier, it's time to setup an action.

Start new conversation with your bot and copy the **Chat-Id** and input it within Zapier.

Select **Chat-Id**, **Text Format**, and a **Message Text** that suits your need. In **Message Text**, you can map fields from the Apify trigger, such as **Status** or **Details page URL**.

![Zapier choosing Action event](../images/zapier-zap-action.png)

Once you fill all required fields, you can test your integration and if everything works hit **Publish** and you are done!
