# Meta developer app — setup steps (Scheduler)

Owner does this once with their **personal** Facebook account (the one with Content access on
both Pages). No Page password exists or is needed. Meta renames menus often; if a button name
differs, look for the closest match.

## A. Become a developer (once)
1. Turn on two-factor authentication on the personal Facebook account
   (Settings → Accounts Center → Password and security → Two-factor authentication).
2. Go to **developers.facebook.com** → **Get started** / **Log in** → accept the terms → verify phone
   if asked → role: "Developer" (any option is fine).

## B. Create the app
1. **My Apps → Create app**.
2. App name: `KabayanDeals Scheduler`. Contact email: your own.
3. Use case: **"Manage everything on your Page"** (Pages API). If not listed, choose **Other → Business**.
4. Business portfolio: **"I don't want to connect a business portfolio yet"** (fine for own use).
5. **Create app**. Leave it in **Development** mode — no App Review needed for your own Pages.
6. In the use case → **Customize / Permissions**, make sure these are added:
   `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`.

## C. Make the access token
1. **Tools → Graph API Explorer**.
2. Meta App: `KabayanDeals Scheduler`. User or Page: **User Token**.
3. Add permissions: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`.
4. **Generate Access Token** → Facebook asks which Pages → tick **Kabayan Deals UAE** and
   **Kabayan Deals Qatar** → Continue / Save.
5. This token lasts ~1–2 hours. Make it long-lived: click the **ⓘ** next to the token → **Open in
   Access Token Tool** → **Extend Access Token** → copy the **new** token shown *below* the button (lasts ~60 days).
   **Check it:** click **Debug** on the new token — "Expires" must be ~2 months away, not ~1 hour.
   (2026-11-25: the short 1–2 h token was saved by mistake and expired the same day.)
6. **Do not paste it in chat, email or the sheet.** Tell the agent "token ready" → the agent opens
   the **secure credential form** (host `graph.facebook.com`) → paste it there only.

## D. After saving (agent)
- Sessions must run in the **kabayan-agents** environment — the credential is saved there, not on Default.
- Agent asks to add `graph.facebook.com` to the environment network (owner approves).
- Agent calls `/me/accounts` → records each Page **ID** (never the token) in `countries/<country>.md`.
- Test: schedule one dummy post far in the future, check it in Meta Business Suite → Planner,
  then delete it (confirms post + delete rights).

## Renewal
Every ~60 days the token expires (error 190). Repeat C (and the secure form). The Scheduler warns
when calls start failing.

## If the Pages don't appear in step C4
The Business Portfolio owner may block apps for its Pages → ask them to allow the app, or add you
with full Page control for content.
