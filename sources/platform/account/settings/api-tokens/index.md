---
title: API tokens
description: Create an Apify API token in Apify Console, set its expiration, rotate it if it leaks, and limit its permissions so it reaches only the data it needs.
sidebar_position: 2
category: platform
slug: /account/api-tokens
---

To access the Apify API in your integrations, you authenticate with a secret API token. A new personal account has no API token, so [create one](#create-api-token) before your first API call.

## Create an API token {#create-api-token}

To create a personal API token, follow these steps. For a token that belongs to an organization, see [Organization tokens](#organization-tokens).

1. In Apify Console, go to [**Settings > API & Integrations**](https://console.apify.com/settings/integrations).
1. In the **Personal API tokens** section, select **Create a new token**.
1. Enter a name that says where you will use the token. Optionally, add a description.
1. In **Expiration**, keep the default of **90 days** or [choose another option](#expiration).
1. _(Optional)_ [Limit the token's permissions](/account/api-tokens/limited-permissions).
1. Select **Create**.
1. Copy the token and store it somewhere safe, such as a password manager.
1. Select **Done**.

:::info You can view a token only once
Apify Console shows the value of an API token only once, right after you create or [rotate](#rotation) it. You can't view or copy the full value of an existing token.
:::

If you lose a token's value, [rotate the token](#rotation) to get a new value, or create a new token and delete the old one.

### Organization tokens

When you work under an organization account, you can use two types of tokens:

- _Personal API tokens_ carry your permissions in the organization, and Apify attributes every operation made with them to you.
- _Organization API tokens_ have full permissions and aren't tied to a specific member of the organization.

To create an organization token, switch into the organization and select **Create a new token** in the **Organization API tokens** section. You need to be the owner or have the **Manage access tokens** permission. To compare the two types, see [Use the organization account](/account/collaboration/organization/how-to-use#api-tokens).

### Tokens for the Apify CLI

The Apify CLI doesn't need a copied token. When you sign in with [`apify login`](/cli/docs/reference#apify-auth-login--apify-login) in the browser, the sign-in creates a token for your device, and the CLI stores it for you.

## Manage API tokens

To see and manage your tokens, go to [**Settings > API & Integrations**](https://console.apify.com/settings/integrations) in Apify Console.

The token list shows each token's name, a masked preview of its value, when it was last used, and when it expires. Use the preview to tell your tokens apart. From the list, you can edit, [rotate](#rotation), or delete a token. You can delete any token, including your last one.

### Leaked tokens

Apify Console marks tokens identified as compromised with a **Leaked** label. If one of your tokens has the label, [rotate the token](#rotation) immediately, and turn off the option that keeps the old value active.

## Expiration

A token you create in Apify Console expires after 90 days by default. An expired token stops working, which limits the damage if the token leaks. When you create a token, choose one of these options in the **Expiration** field:

- If you choose **7 days**, **30 days**, **90 days**, or **365 days**, the token lasts that many full days and then expires at the next 00:00 UTC.
- If you choose **Custom date**, the token expires at 00:00 UTC at the start of the day you pick.
- If you choose **No expiration**, the token doesn't expire.

The token list shows the exact time each token expires, for example `Expires on February 15, 2027, 00:00 UTC`. To change the expiration of an existing token, edit the token and pick a new date, or clear the date to remove the expiration. The edit form has a date field only, without the preset options.

### Tokens with no expiration

The 90-day default applies only to a token you create in Apify Console. Three kinds of token have no expiration unless you set one:

- A token that `apify login` creates
- A token that you [rotate](#rotation)
- The personal token that Apify creates for you when you join or create an [organization](#organization-tokens)

## Rotation

Rotating a token replaces its value and keeps its name and permissions. Rotate a token if you suspect that it's compromised or exposed.

To rotate a token:

1. In Apify Console, go to [**Settings > API & Integrations**](https://console.apify.com/settings/integrations).
1. Next to the token, select **Rotate token**.
1. Choose whether to keep the old value active for 24 hours. The 24 hours give you time to update every application that uses the token. If the token leaked, turn the option off, so that the old value stops working immediately.
1. Select **Rotate**. If you turned the option off, type the confirmation phrase and select **Rotate immediately**.
1. Copy the new value and store it somewhere safe. Apify Console shows it only once.

Rotation removes the token's [expiration](#expiration). To keep one, edit the token after you rotate it and pick a date.

## Token notifications

When a token is created or rotated on your account, Apify sends you an email and a notification in Apify Console. These notifications also cover tokens that `apify login` creates. If you don't recognize a token, delete it. Then change your password and check your sign-in methods in **Settings > Login & Privacy**.

## Limited permissions

A token can access all data in your account unless you limit its permissions when you create or edit it. A token with limited permissions is called a _scoped_ token. For the permission types and how they affect Actor runs, schedules, and webhooks, see [API tokens with limited permissions](/account/api-tokens/limited-permissions).

## Good practices

Treat an API token like a password:

- Don't share a token with untrusted parties.
- Don't use a token directly in client-side code, unless you fully understand the consequences.
- Use a separate token for each service, similar to how you use a separate password for each account.
- Don't commit a token to code or a repository.
- Use a [scoped token](/account/api-tokens/limited-permissions) that can reach only what the service needs.
- Keep an [expiration](#expiration) on tokens you share with third-party services or use for temporary access.
- [Rotate](#rotation) a token as soon as you suspect it's exposed.
