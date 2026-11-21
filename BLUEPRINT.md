# KabayanDeals AI Marketing Team — Blueprint

> This is the master plan and the first page of the team's "brain".
> Every agent reads this file before working. Rules here override anything else.
> Last updated: 2026-11-21

---

## 1. Goal

Turn the shop's price list into ready-to-publish Facebook posts — designed in Canva,
captioned, checked, and scheduled in Meta Business Suite — with the owner approving
only at a few fixed checkpoints.

Business details used on every design:

- Name: KabayanDeals.com
- Location: M01 Hadi Plaza Building, Al Rigga (Same building of WestZone)
- WhatsApp: +971-5643-82017
- Payment: tabby / tamara — 4, 6, 8 and 12-month installments, 0% down payment

---

## 2. The Brain (shared memory)

Agents forget everything between sessions. The brain is what they remember.
Every agent: **read the brain first → do the work → write what it did back**.

| Part | Where | Holds |
|---|---|---|
| Rules & decisions | GitHub repo `kabayan-agents` (this repo) | This blueprint, `CLAUDE.md`, `memory/decisions-log.md`, `memory/templates.md`, agent skills |
| Work data | Google Sheet "KabayanDeals – Control Center" | Products, designs, schedule, approvals, change log |

Rule: if the owner corrects something ("never use red for preloved"), the agent that
was corrected writes it to `memory/decisions-log.md` so no agent repeats the mistake.

---

## 3. Tools / connections

| Connection | Used by | Status |
|---|---|---|
| Canva (connector, owner has Canva Pro) | Designer, Checker | ✅ Connected |
| Google Drive / Sheets (connector) | All agents | ✅ Connected |
| GitHub repo | All agents (brain) | To create |
| Meta Graph API (free developer app, Page token) | Scheduler | To set up — owner is Page admin with partial access, see §11 |

Known limits to verify when building:

- ✅ Verified 2026-11-21: Canva connector is live. Canva Pro **can** publish Brand Templates
  with data fields (Labels) and the Canva MCP can **autofill** them — fully automatic, no
  Bulk Create clicks needed. (Bulk Create remains a manual fallback.)
- ✅ Connector exposes **generate-image** (Canva AI), **remove-background**, brand kits,
  export. One Brand Kit exists on the account (`kAHRteYTj00`), no Brand Templates yet.
- ✅ Verified 2026-11-21: Google Drive connector can **read** sheets and **create** new Google
  Sheets (e.g. upload a multi-tab .xlsx that converts to a Sheet), but **cannot edit cells
  in place**. So agents write new clean files and never touch the raw sheet. If in-place
  updates of the Control Center become necessary, add Google Sheets API access later.

---

## 4. Google Sheet — "Control Center" structure

### 4.1 Raw tabs (owner's)
The owner's original messy sheet(s). **Agents never edit or delete raw tabs.**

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
| Cash Price | AED, owner's real price |
| Struck Price | Calculated — see §6 |
| Installment Total | Calculated — see §6 |
| 4M / 6M / 8M / 12M | Calculated — see §6 |
| Stock | In stock / Out of stock |
| Notes | Anything that was inside a price cell ("black only") |
| Image URL | High-quality official image |
| Specs verified? | Yes / Needs check |
| Last price change | Date + old → new |

### 4.3 Team tabs

- **Designs** — Category, Product ID, Theme, Canva design link, PNG link,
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
| 4 | **Copywriter** | Writes captions in **English + Tagalog together** in every caption, with WhatsApp number, location, tabby/tamara, call-to-action. |
| 5 | **Checker** | Before anything is scheduled: compares every price, struck price, installment, phone number and spec on the design against the sheet. Blocks the post on any mismatch. |
| 6 | **Scheduler** | Schedules, unschedules and reschedules Facebook posts via Meta Graph API. Rules in §8. Facebook only — no Instagram. |
| 7 | **Manager** | Plans the 2-week cycle, runs the others in order, sends the owner the approval report, handles mid-cycle changes. Runs on a timer. |

Optional later: **Reporter** — weekly reach / messages summary from Page insights.

---

## 6. Pricing rules

### 6.1 Installments (confirmed from existing posters)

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

### 6.2 Struck-through price (always shown)

The struck price must be a **real** price (UAE consumer-protection rules prohibit
invented "was" prices; Dubai DET can fine fake discounts). Approved approach:

| Condition | Struck price | Main price | Example |
|---|---|---|---|
| Brand New | ~~Installment Price~~ (Cash × 1.10) | **Cash Price** + "Save X AED" | ~~6,159~~ → **5,599** · Save 560 AED |
| Preloved / Open Box | ~~Brand-new retail price~~ (official, from Researcher) | **Our price** | ~~Brand New: 4,299~~ → **2,699** |

When the owner actually lowers a price, the previous real price may be shown instead.

Checker blocks a post if the struck price is missing, not real, or ≤ the main price.

---

## 7. Design rules

1. **Per-category sample approval.** For each category, Designer makes **one sample
   design** and waits for owner approval. No other products in that category are designed
   before approval.
2. **Master template.** Once approved, the sample becomes the category's master template
   (recorded in `memory/templates.md`). Every other product in the category uses it.
3. **Themes.** Owner chooses: General (default), Christmas, Valentine's, Ramadan/Eid,
   11.11, etc. Each theme has a reusable **theme kit** (background, decorations, 3D badges
   like "BRAND NEW", "PRE-LOVED", "UP TO 50% OFF") made once from the Canva library or
   Canva AI, approved by the owner, then reused — consistent look, fewer AI credits.
4. **New templates from references.** Owner uploads a reference image → Designer rebuilds
   the layout as an editable Canva design with fields → owner approves → saved as a template.
   Owner's own Canva templates are also accepted.
5. **Product images.** High quality, official sources preferred. Background removed with
   Canva's Background Remover when needed.
6. **Always on every design:** logo, struck price + main price, 4/6/8/12-month installments,
   tabby + tamara, 0% down payment, warranty, location, WhatsApp number.
7. **Output:** 1080 × 1080 PNG (Facebook feed).
8. **Never** let AI-generated images contain prices or phone numbers — all text is real
   Canva text taken from the sheet.

---

## 8. Scheduling rules (Facebook only)

### 8.1 Cycle
- **2-week cycles**, Monday to Saturday. **No posts on Sundays.**
- Report every other **Sunday 10:00 AM** for the cycle starting the next Monday.

### 8.2 Groups
- All categories are split evenly into **Group A** and **Group B**
  (e.g. 24 categories → 12 + 12).
- **Group A posts Mon / Wed / Fri, Group B posts Tue / Thu / Sat.**
  → each category posts **every other day** (6 times per 2-week cycle).

### 8.3 Times
- Posting window: **8:00 AM to 12:00 AM** (midnight), UAE time.
- Posts of the day are spread evenly across the window
  (e.g. 12 posts → about one every 80 minutes).
- A category never posts at the same time as its previous post
  (e.g. Nov 2 8:00 AM → Nov 4 2:00 PM).

### 8.4 Post size (album posts)
- Each product = its own image, all from the category's one approved template.
- **1–15 products → 1 Facebook post** with all images (album / multi-photo post).
- **16+ products → split evenly into parts of at most 15**, on different group days
  (16–20 → 2 parts, e.g. 18 → 9 + 9; 31 → 11 + 10 + 10).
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

The approval report is a private web page with Approve / Edit / Reject buttons.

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
Owner edits the sheet → **Fixer** detects the change → **Designer** regenerates the
affected images → **Checker** → owner approval → **Scheduler** deletes the old scheduled
post and schedules the new one in the same slot → **Manager** reports.

---

## 11. Facebook access — what the owner needs

The owner is a Page admin with **partial access** (not full control). For the Scheduler:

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
6. Which permissions the owner has on the Facebook Page (§11).

---

## 13. Build order

1. Brain: this repo + Control Center sheet
2. Fixer + Researcher
3. Designer + Checker (first template: the iPhone 18 Pro reference layout)
4. Copywriter
5. Scheduler (Meta developer app + Page token)
6. Manager + Sunday 10:00 AM timer + approval report page
