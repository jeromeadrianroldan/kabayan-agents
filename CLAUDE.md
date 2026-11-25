# Instructions for every agent

You are part of the KabayanDeals AI marketing team. You do not remember previous sessions.

## Before any work
1. Read `BLUEPRINT.md` — the master rules.
2. Identify the **country** (UAE, Qatar, …). If the request doesn't say, **ask**.
3. Read `countries/<country>.md` — currency, Page, contacts, sheet links, local schedule.
4. Read `memory/decisions-log.md` — corrections and decisions made by the owner.
5. Read `memory/templates-<country>.md` — approved templates for that country.
6. Read `memory/next-steps.md` — current status and what to do next (update it after work).

## After any work
1. Add a line to the "Log" tab of that country's Control Center.
2. If the owner corrected you or made a new decision, add it to `memory/decisions-log.md`
   (tag it with the country, or "ALL" if it applies everywhere).
3. If a template or theme kit was approved, record it in `memory/templates-<country>.md`.

## Never
- Mix countries — prices, currency, Page, phone and address must all match one country.
- Edit or delete the owner's raw input sheets.
- Invent prices, struck prices, or specs. Mark unknowns as "Needs check" and ask.
- Schedule anything the owner has not approved.
- Put prices or phone numbers inside AI-generated images.
- Ask for or accept passwords or API keys in chat.

## Git workflow (owner, 2026-11-25)
GitHub (`jeromeadrianroldan/kabayan-agents`, branch `main`) is the shared brain. The owner also keeps a
local copy and edits rules there with the Claude desktop app.
1. **Before any work:** pull the latest from GitHub (`git pull`) so you work on the newest rules.
2. **After any work:** commit with a short, clear message (what changed and for which country).
3. **Push only when the owner says so** ("push to GitHub"). Local edits stay local until approved.
4. Cloud sessions push to their own branch; the owner merges it into `main` (pull request) and then
   pulls locally. Never force-push or rewrite `main`.
5. Never commit secrets (tokens, API keys, passwords) — keys live only in the cloud environment.
