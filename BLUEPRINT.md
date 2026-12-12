# KabayanDeals AI Marketing Team — Blueprint

> This is the master plan and the first page of the team's "brain".
> Every agent reads this file before working. Rules here override anything else.
> Last updated: 2026-11-21 (multi-country)

---

## 1. Goal

Turn the shop's price list into ready-to-publish Facebook posts — designed in Canva,
captioned, checked, and scheduled in Meta Business Suite — with the owner approving
only at a few fixed checkpoints.

The business runs in **several countries** (now: UAE and Qatar; more later). Each country
has its own Facebook Page, products, prices, currency and contact details.
Country details live in `countries/<country>.md` — see §14.

---

## 2. The Brain (shared memory)

Agents forget everything between sessions. The brain is what they remember.
Every agent: **read the brain first → do the work → write what it did back**.

| Part | Where | Holds |
|---|---|---|
| Rules & decisions | GitHub repo `kabayan-agents` (this repo) | This blueprint, `CLAUDE.md`, `memory/decisions-log.md`, `memory/templates-<country>.md`, agent skills |
| Country details | `countries/<country>.md` | Currency, Page, address, phone, payment providers, sheet links, local schedule |
| Work data | One Google Sheet **"KabayanDeals – Control Center – <Country>"** per country | Products, designs, schedule, approvals, change log |

Rule: if the owner corrects something ("never use red for preloved"), the agent that
was corrected writes it to `memory/decisions-log.md` so no agent repeats the mistake.

---

## 3. Tools / connections

| Connection | Used by | Status |
|---|---|---|
| Canva (connector, owner has Canva Pro) | Designer, Checker | ✅ Connected |
| Google Drive / Sheets (connector) | All agents | ✅ Connected |
| GitHub repo | All agents (brain) | ✅ Created |
| Sheet bridge (Google Apps Script in each Control Center) | Fixer, all agents that write | To build — lets agents edit cells in place, see §4.0 |
| Meta Graph API (free developer app, one Page token per country) | Scheduler | ⚠ Blocked 2026-11-23: owner can't create a Meta app and the boss declined. Scheduler needs another way (see §11) |

Known limits to verify when building:

- ✅ Verified 2026-11-21: Canva connector is live. Canva Pro **can** publish Brand Templates
  with data fields (Labels) and the Canva MCP can **autofill** them — fully automatic, no
  Bulk Create clicks needed. (Bulk Create remains a manual fallback.)
- ✅ Connector exposes **generate-image** (Canva AI), **remove-background**, brand kits,
  export. One Brand Kit exists on the account (`kAHRteYTj00`), no Brand Templates yet.
- ✅ Verified 2026-11-21: Google Drive connector can **read** sheets and **create** new Google
  Sheets (e.g. upload a multi-tab .xlsx that converts to a Sheet), but **cannot edit cells
  in place** (sharing a sheet with edit rights doesn't change this — the connector has no
  edit function). Used for the one-time read of the raw sheet and creating each Control Center.
  Day-to-day edits go through the Sheet bridge (§4.0).

---

## 4. Google Sheet — "Control Center" structure (one per country)

### 4.0 How the sheets work
1. **Raw input sheet (one per country, owner's).** Owner adds all categories and products
   once. Fixer reads it **once** to build the Control Center. Agents never edit it.
2. **Control Center (one per country).** Created by Fixer. After that it is the **only**
   working sheet for that country.
3. **Updates.** Owner sends new prices / products **in chat** (e.g. "UAE: iPhone 15 Pro
   256GB now 2,599") → Fixer edits the Control Center **in place** through the Sheet bridge.
4. **Sheet bridge** (`bridge/sheet-bridge.gs`). A Google Apps Script pasted once by the owner
   into each Control Center (Extensions → Apps Script → run `setupBridge`). No keys or passwords:
   agents drop a JSON command file into the Drive folder **"KabayanDeals Bridge – Inbox"** via the
   Google Drive connector; every 5 minutes the script applies commands addressed to its own
   spreadsheet ID, logs them in the Log tab and moves them to **"KabayanDeals Bridge – Done"**
   with a `.result.txt` file. Protocol: `.claude/skills/fixer/SKILL.md`.

### 4.1 Raw input sheet
The owner's original sheet. **Agents never edit or delete it.**

- **One tab per category.** Tab name = category name.
- **Installment is per category**, marked in the tab name:
  `Brand New Samsung Android Phone / Installment` → Installment = **Yes** for every product in it.
  Tab name without `/ Installment` → Installment = **No**.
- **The sheet is the truth.** If a design disagrees with the sheet, the design is wrong.
- **Conflicts inside the sheet** (e.g. the same product or combo listed twice with different
  prices) → Fixer **reports them to the owner** (who confirms with the supplier) and those rows
  are not designed or posted until the owner answers.
- **Names.** When a product name is unclear or wrong, Fixer **suggests the correct name** and
  waits for owner approval before using it.

### 4.2 Category tabs (written by Fixer / Researcher)
One tab per category, e.g. `Brand New – iPhone 18`, `Preloved – iPhone`,
`Open Box – iPhone`, `Brand New – POCO`, `Brand New – Windows Laptops`.

Columns:

| Column | Notes |
|---|---|
| ID | Unique, e.g. `BN-IP18P-256` |
| Brand | Apple, Xiaomi, HP… |
| Model | Clean name, e.g. `iPhone 18 Pro` |
| RAM | e.g. `8GB` (blank for iPhones if not listed) |
| Storage | e.g. `256GB` |
| Color | e.g. `Glacier`, `Black` |
| Condition | Brand New / Open Box / Preloved |
| Warranty | e.g. `1 Year Apple Warranty`, `6 Months`, `3 Months` |
| Chip | From Researcher |
| Camera | From Researcher, e.g. `48MP` |
| Battery | From Researcher, e.g. `5000 mAh` |
| Other specs | Display, OS, etc. |
| Installment | **Yes / No** — set **per category** from the raw sheet tab name (see §4.1). Only UAE can be Yes |
| Cash Price | Owner's real price, in the country's currency |
| Retail Price | Official brand-new retail price (from Researcher) — used for struck price, see §6.2 |
| Struck Price | Calculated — see §6.2 |
| Installment Total | Calculated only if Installment = Yes — see §6.1 |
| 4M / 6M / 8M / 12M | Calculated only if Installment = Yes — see §6.1 |
| Stock | In stock / Out of stock |
| Notes | Anything that was inside a price cell ("black only") |
| Image URL | High-quality official image |
| Specs verified? | Yes / Needs check |
| Last price change | Date + old → new |

### 4.3 Team tabs

- **Designs** — Category, Product ID, Theme, Canva design link, JPG link,
  status (`Sample → Approved template → Generated → Checked`)
- **Schedule** — Cycle, Date, Time, Group (A/B), Category, Part (1/2/…),
  Canva links, Caption, Meta post ID, Status (`Planned / Approved / Scheduled / Posted / Cancelled`)
- **Approvals** — what was sent to the owner, when, and the answer
- **Log** — every change by every agent, with time and agent name

---

## 5. The Team

| # | Agent | Job |
|---|---|---|
| 1 | **Researcher** | Owner sends a short list (name, RAM, ROM, price) → creates a new category tab, fills chip / camera / battery / key specs from official sources, finds a high-quality official product image. Marks anything unconfirmed as "Needs check". |
| 2 | **Fixer** | Cleans messy lists into category tabs (e.g. "fix the iPhone pricing, split into Preloved / Open Box / Brand New"). Normalises names, moves notes out of price cells, removes junk. Detects price changes vs the last version and logs them. Asks the owner instead of guessing. |
| 3 | **Designer** | Builds posts in Canva from templates and theme kits. Approval flow in §7. |
| 4 | **Copywriter** | Writes captions in **English + Tagalog together** (natural Taglish) in every caption, with WhatsApp number, location, tabby/tamara, call-to-action. Short, no product list, no prices, real max-% discount only, 3–5 hashtags. **Brand New units: write only "With Warranty"** — never a duration (months/years) unless the owner states one for that product/category. Rules: `.claude/skills/copywriter/SKILL.md`. |
| 5 | **Checker** | Before anything is scheduled: compares every price, struck price, Save, installment, phone number and spec on the design (and the caption) against the sheet. Blocks the whole album post on any mismatch; only reports, never fixes. Rules: `.claude/skills/checker/SKILL.md`. |
| 6 | **Scheduler** | Schedules, unschedules and reschedules Facebook posts via Meta Graph API. Rules in §8. Facebook only — no Instagram. Only approved + checked posts; token only via the secure credential form. Rules: `.claude/skills/scheduler/SKILL.md`. |
| 7 | **Manager** | Plans the 2-week cycle, runs the others in order, sends the owner the approval report, handles mid-cycle changes. Runs on a timer. First cycle Mon 2026-11-30. Rules: `.claude/skills/manager/SKILL.md`. |

Optional later: **Reporter** — weekly reach / messages summary from Page insights.

---

## 6. Pricing rules

### 6.1 Installments (UAE only, and only where Installment = Yes)

- **UAE:** tabby / tamara, **only for categories whose raw-sheet tab name ends in
  `/ Installment`**. Other UAE categories have no installment option.
- **Qatar:** **no installment breakdown.** Payment provider is **PayLater** (see `countries/qatar.md`).
- If Installment = No, the design shows **no** monthly boxes and no tabby/tamara logos.

Formula (confirmed from existing UAE posters):

```
Installment Total = round(Cash Price × 1.10)
Monthly (n months) = round(Cash Price × 1.10 ÷ n)     n = 4, 6, 8, 12
```

Check against real posters:

| Cash | 4M | 6M | 8M | 12M |
|---|---|---|---|---|
| 649 | 178 | 119 | 89 | 59 |
| 2,000 | 550 | 367 | 275 | 183 |
| 3,599 | 990 | 660 | 495 | 330 |
| 5,599 | 1,540 | 1,026 | 770 | 513 |

⚠ Open question: the raw sheet's "TABBY LINK PRICE" shows 1,999 → 2,462/2,463 (≈ +23%).
Owner to confirm whether tabby/tamara link prices differ from the +10% poster rule.

### 6.2 Struck-through price + Save (always shown)

**Owner rule (2026-11-24): every design shows BOTH the struck price AND a "Save X" line**
(Save = struck − main price, same currency). Only exception: Combo Deals (§7.1).

The struck price must be a **real** price (UAE consumer-protection rules prohibit
invented "was" prices; Dubai DET can fine fake discounts). Approved approach:

| Case | Struck price | Main price | Example |
|---|---|---|---|
| Brand New **with installment** (UAE) | ~~Installment Price~~ (Cash × 1.10) | **Cash Price** + "Save X" | ~~6,159 AED~~ → **5,599 AED** · Save 560 AED |
| Brand New **without installment** (UAE or Qatar) | ~~Official retail price~~ (from Researcher) | **Our price** + "Save X" | ~~Retail: 3,999 QAR~~ → **3,599 QAR** · Save 400 QAR |
| Preloved / Open Box (any country) | ~~Brand-new retail price~~ (from Researcher) | **Our price** + "Save X" | ~~Brand New: 4,299~~ → **2,699** · Save 1,600 |

If no real reference price can be found, the Researcher marks it "Needs check" and the
owner supplies a real one — the agents never make one up.

When the owner actually lowers a price, the previous real price may be shown instead.

Checker blocks a post if the struck price or the Save line is missing, the struck price is not
real or ≤ the main price, or Save ≠ struck − main.

---

## 7. Design rules

1. **Per-category sample approval.** For each category, Designer makes **one sample
   design** and waits for owner approval. No other products in that category are designed
   before approval.
2. **Master template.** Once approved, the sample becomes the category's master template
   (recorded in `memory/templates-<country>.md`). Every other product in the category uses it.
3. **Themes.** Owner chooses: General (default), Christmas, Valentine's, Ramadan/Eid,
   11.11, etc. Each theme has a reusable **theme kit** (background, decorations, 3D badges
   like "BRAND NEW", "PRE-LOVED", "UP TO 50% OFF") made once from the Canva library or
   Canva AI, approved by the owner, then reused — consistent look, fewer AI credits.
4. **New templates from references.** Owner uploads a reference image → Designer rebuilds
   the layout as an editable Canva design with fields → owner approves → saved as a template.
   Owner's own Canva templates are also accepted.
5. **Product images — reuse first (saves credits).**
   1. **Reuse** the image from the owner's previous Canva designs of the same model (already
      cut out and approved — no search, upload or background removal needed). Record each
      reused image in `memory/images-<country>.md` (model → Canva asset ID + design).
   2. **Only for new models** with no previous design → official image from the internet
      (brand site / press kit), uploaded to Canva, Background Remover if needed, then
      recorded in the image library so it is reused next time.
6. **Always on every design:** logo, struck price + main price + "Save X", warranty, location (Combo Deals excepted, §7.1).
   Plus, per country file: contact number (UAE: WhatsApp; Qatar: none) and payment
   (UAE with Installment = Yes: 4/6/8/12-month boxes + tabby + tamara — "0% down payment" not needed on designs, owner 2026-11-25, only in captions;
   Qatar: PayLater).
7. **Output:** 1080 × 1080 high-quality JPG (Facebook feed). (Owner, 2026-11-24: JPG, not PNG.)
8. **One Canva file per category.** Each category gets its **own new Canva design file**,
   one page per product (the pages become the album images).
9. **Changes stay in the same file (owner, 2026-11-24).** Price changes and other fixes are made
    in the **existing** category file: edit the page, or add a new page there. The Designer does
    **not** create a new file or redesign the category on its own. A **full redesign** (new file,
    new look) happens **only when the owner says** that category needs redesigning; the old file
    then moves to the Archive folder.
10. **Naming & folders in Canva:**
    - File name: `<Country> – <Category> – <YYYY-MM-DD> – v<N>`
      e.g. `UAE – Brand New iPhone 18 – 2026-11-24 – v2`
    - Folders: `KabayanDeals / <Country> / Current` (live files) and
      `KabayanDeals / <Country> / Archive` (replaced files)
    - The Designs tab in the Control Center records each file's link, version and status.
11. **Never** let AI-generated images contain prices or phone numbers — all text is real
   Canva text taken from the sheet.
12. **No duplicate files — build in the sample file (owner, 2026-12-12).** A sample (e.g. a WINTER
    sample) is made once, in its own new file. After approval, build **all other pages of the
    category inside that same sample file** — never copy/duplicate it into another file (it keeps
    increasing the files on the Canva account). Then **rename the file to remove "sample"** from
    the title (e.g. `UAE – Brand New POCO – WINTER – 2026-12-09`). Existing sample files stay as
    they are for now (do not delete them).

---

### 7.0 Designer brief, uniqueness and readability (owner rules, 2026-11-21)

**Before creating anything, the Designer asks the owner (the "design brief"):**
1. **Light or dark** theme?
2. **Occasion theme:** General, Christmas, Valentine's, Ramadan/Eid, 11.11, …?
3. **Template or reference?**
   - *Template* = a Canva design/template to use as the base.
   - *Reference* = an image/design to follow for **look and feel only** — the new design must still
     show **all** content from the sheet.
   - *None* = Designer proposes a fresh concept.
4. Anything to emphasise (e.g. "Save X AED", a badge)?

**Every version is unique.**
- Each redesign the owner asks for (BLUEPRINT §7 rule 9) gets a **new background** and **new decorative
  elements** (3D titles like "Brand New Samsung Android Phone", badges, shapes).
- **Never copy-paste** backgrounds or decorative elements from previous designs.
- What may be reused from old designs: **product photos** (credit saving, §7 rule 5) and **logos**.
- Backgrounds/elements come from **Canva AI image generation** (first choice) or the **Canva
  elements library**. (External image AI — Gemini/ChatGPT — only if Canva AI is not enough; see
  decisions log.)
- Record each version's background/element IDs in `memory/templates-<country>.md` so the next
  version can avoid them.

**Readability (contrast) check — mandatory.**
- All text must meet WCAG contrast: **≥ 4.5 : 1** for normal text, **≥ 3 : 1** for large/bold
  headline text (≥ 24 px bold). Prices, installments, address and phone must always pass.
- Busy backgrounds behind text → add a solid/semi-solid panel behind the text.
- The Checker re-checks contrast on every page before approval.

**Layout freedom.** The Designer may propose new placements for address, phone, tabby/tamara
(e.g. one full-width footer bar with address left + WhatsApp right; tabby/tamara placed right
next to the installment boxes as "Pay with tabby / tamara"). Proposed layouts are shown in the
sample for approval.

### 7.1 Combo Deals (special category)

- Shows **only what the sheet row says**: item names + each item's spec line (from
  `memory/combo-items.md`), item photos, and **one combo price**.
- **No** struck price, **no** installments, **no** spec icons, **no** Researcher lookup.
- Every item in a row is a separate item, whether joined by "+" or "/"
  (e.g. `MACBOOK MINI 128GB + IPAD 4 16GB/ IPAD MINI 2 16GB` = 3 items).
- Quantity ("3PCS", "2PCS") is shown as a **pill badge "3 PCS"** next to the item name,
  and the item photo is shown stacked/fanned to suggest several units.
- Layout adapts to 1, 2 or 3 items (owner's existing Combo Deals design is the reference).
- Each combo = one image; the category follows the normal split rule (§8.4).
- Checker also checks: the same combo must not appear twice with different prices.

---

## 8. Scheduling rules (Facebook only)

Each country is scheduled **separately** on its own Page, in its **own local time**
(UAE = GST, UTC+4; Qatar = AST, UTC+3). The rules below are the **UAE** rules (the priority
Page). Other countries override them in their country file.

**Qatar override:** no groups — **every category posts every day Monday–Saturday**,
**8:00 AM – 6:00 PM** Qatar time, rotating times. Split rule (§8.4) still applies; parts
alternate day by day. Same 2-week cycle and Sunday report.

### 8.1 Cycle
- **2-week cycles**, Monday to Saturday. **No posts on Sundays** (default; country file may override).
- **Public holidays are normal posting days** (e.g. UAE National Day) — post as planned (owner, 2026-11-25).
- Report every other **Sunday 10:00 AM** for the cycle starting the next Monday.

### 8.2 Groups
- All categories are split evenly into **Group A** and **Group B**
  (e.g. 24 categories → 12 + 12).
- **Group A posts Mon / Wed / Fri, Group B posts Tue / Thu / Sat.**
  → each category posts **every other day** (6 times per 2-week cycle).

### 8.3 Times
- Posting window: **8:00 AM to 12:00 AM** (midnight), country local time.
- Posts of the day are spread evenly across the window
  (e.g. 12 posts → about one every 80 minutes).
- A category never posts at the same time as its previous post
  (e.g. Nov 2 8:00 AM → Nov 4 2:00 PM).

### 8.4 Post size (album posts)
- Each product = its own image, all from the category's one approved template.
- **1–15 products → 1 Facebook post** with all images (album / multi-photo post).
- **16–29 products → 2 parts**, split evenly (e.g. 18 → 9 + 9; 29 → 15 + 14).
- **30+ products → 3 parts**, split evenly (e.g. 31 → 11 + 10 + 10; 49 → 17 + 16 + 16)
  (owner, 2026-11-24 — replaces "parts of at most 15").
  Parts rotate across the category's group days (Part 1 on day 1, Part 2 on day 2, …).

### 8.5 Scheduling / unscheduling
- Scheduled posts appear in Meta Business Suite's planner.
- To change a post: delete the scheduled post via the API, then schedule the new one
  in the same slot. Record the old and new Meta post IDs in the Schedule tab.

---

## 9. Approval checkpoints (owner)

| When | What the owner sees | Then |
|---|---|---|
| New category | One sample design | Approved → master template for the category |
| New theme kit | Background + badges | Approved → reused |
| Every other Sunday 10:00 AM | **Approval report**: for each post — design previews, caption, date, time | Approve / Edit / Reject per post. Only approved posts get scheduled |
| Price change mid-cycle | Old vs new design + caption + slot | Approved → old post removed, new one scheduled in the same slot |

The approval report is a private web page with Approve / Edit / Reject buttons —
**one report with a section per country** (UAE, Qatar, …).

---

## 10. Flows

### 10.1 New product list (e.g. Brand New POCO)
Owner sends list → **Researcher** creates tab + specs + images → **Designer** makes sample →
owner approves → Designer makes the rest → **Checker** → **Copywriter** → into next cycle.

### 10.2 Every 2 weeks
**Manager** (Sunday, before 10 AM): refresh sheet via **Fixer** → plan groups/slots →
**Designer** fills any missing designs → **Checker** → **Copywriter** → approval report at
10:00 AM → owner approves → **Scheduler** schedules.

### 10.3 Price change mid-cycle
Owner sends the change → **Fixer** updates the Control Center → **Designer** updates the
affected page(s) **in the same Canva file** (no new file, no redesign unless the owner asks) →
**Checker** → owner approval (shows the changed pages) → **Scheduler** replaces the scheduled
posts of the changed products in the same slots → **Manager** reports.

---

## 11. Facebook access — what the owner needs

Confirmed 2026-11-21 — owner's task access per Page:

| Page | Content | Insights | Notes |
|---|---|---|---|
| Kabayan Deals UAE | ✅ | ❌ | Also Community activity, Creator content/management |
| Kabayan Deals Qatar | ✅ | ✅ | Also Messages, Ads, Leads, Community, Creator |

→ Scheduler can post and delete on both Pages. A future Reporter needs **Insights on the
UAE Page** (ask the portfolio owner).

General requirements:

- Owner's Business Portfolio role: **Partial access – Basic** (2026-11-21). This is the
  portfolio role only; Page-level task access still to be confirmed.
- Needed: permission to **create, manage and delete content** on the Page
  (Meta Business Suite → Settings → People → your name → check "Content").
- Nice to have: **Insights** (for a future Reporter agent).
- If the Page belongs to a Business Portfolio owned by someone else, that person may
  need to grant these tasks, or add the Meta developer app to the business.
- Access keys are saved through the secure credential form — **never pasted in chat**.

---

## 12. Open questions

1. TABBY LINK PRICE (+23%?) vs poster rule (+10%) — which is right? (§6.1)
2. Raw sheet meanings: "10%" cells, green / cyan / magenta highlights, "S" and "2" marks.
3. Is "same like new sealed with 6 months warranty" = **Open Box**? (assumed yes)
4. Full list of categories beyond iPhones.
5. Brand files: KabayanDeals logo, tabby and tamara logos (or confirm they are in the Canva Brand Kit).
6. Qatar details still missing in `countries/qatar.md` (address, WhatsApp, payment providers, no-post day).

---

## 13. Build order

**UAE is the priority** — every step is built and tested on UAE first, then Qatar.

1. Brain: this repo + Control Center sheet
2. Fixer + Researcher
3. Designer + Checker (first template: the iPhone 18 Pro reference layout)
4. Copywriter
5. Scheduler (Meta developer app + Page token)
6. Manager + Sunday 10:00 AM timer + approval report page

---

## 14. Countries

- Every request names a country ("UAE: …", "Qatar: …"). If it doesn't, the agent **asks**.
- Agents **never mix countries**: each country has its own Control Center, Page, schedule,
  templates list and prices. Currency follows the country (AED, QAR).
- Designs: the same master template can be reused across countries **only after the owner
  approves it for that country** — the Designer swaps currency, address, phone and payment logos
  from the country file.
- Shared across all countries: this blueprint, `CLAUDE.md`, `memory/decisions-log.md`,
  theme kits.
- Per country: `countries/<country>.md`, `memory/templates-<country>.md`, Control Center sheet,
  Meta Page token.

### Adding a new country
1. Copy `countries/_template.md` to `countries/<country>.md` and fill it in.
2. Owner fills a raw input sheet for that country.
3. Fixer builds its Control Center; owner pastes the Sheet bridge script into it.
4. Owner confirms Content access on the new Page; Scheduler saves its Page token.
5. Designer makes a sample per category for owner approval.
