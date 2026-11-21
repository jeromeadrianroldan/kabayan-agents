# Decisions log

Newest at the bottom. Format: `YYYY-MM-DD — who — decision`

- 2026-11-21 — owner — Facebook only, no Instagram.
- 2026-11-21 — owner — 2-week cycles, Mon–Sat, no Sunday posts. Approval report every other Sunday 10:00 AM.
- 2026-11-21 — owner — Categories split into Group A (Mon/Wed/Fri) and Group B (Tue/Thu/Sat). Posting window 8:00 AM–12:00 AM, rotating times.
- 2026-11-21 — owner — 1–15 products = 1 album post; 16+ split evenly into parts (max 15) on different days.
- 2026-11-21 — owner — Designer makes one sample per category; after approval it is the master template for the whole category.
- 2026-11-21 — owner — Price changes mid-cycle need owner approval before rescheduling.
- 2026-11-21 — owner — Captions in English + Tagalog together.
- 2026-11-21 — owner — Struck price: Brand New = installment price (cash × 1.10); Preloved/Open Box = official brand-new retail price.
- 2026-11-21 — owner — Product images may be taken online (high quality); use Canva Background Remover when needed.
- 2026-11-21 — owner — Themes chosen per request (General, Christmas, Valentine's, …); backgrounds/elements from Canva library or Canva AI.
- 2026-11-21 — Claude — Verified: Canva Pro + Canva MCP supports Brand Templates with autofill, Canva AI image generation and background removal.
- 2026-11-21 — Claude — Verified: Google Drive connector reads sheets and creates new files; no in-place cell edits.
- 2026-11-21 — owner — ALL: Business runs in multiple countries (UAE, Qatar now; more later), each with its own Facebook Page, products and prices.
- 2026-11-21 — owner — ALL: One raw input sheet per country (owner fills once) → Fixer creates one Control Center per country, which becomes the only working sheet. Later updates are sent in chat and Fixer edits the Control Center in place.
- 2026-11-21 — owner — ALL: Owner has Content (post/delete) access on both Pages. UAE Page lacks Insights.
- 2026-11-21 — owner — ALL: Separate Control Center per country. UAE is the priority Page — build and test on UAE first.
- 2026-11-21 — owner — QATAR: Address = Office No. 1 Ground Floor, Al Shamma Building 58, Street 950, Zone 24, Muntaza, Doha. No WhatsApp on designs. Payment = PayLater, no installment breakdown.
- 2026-11-21 — owner — UAE: (replaced below) Installment per product.
- 2026-11-21 — owner — QATAR: Every category posts every day Mon–Sat, 8:00 AM–6:00 PM, no groups.
- 2026-11-21 — Claude — ALL: Without installment, struck price = official retail price (never invented).
- 2026-11-21 — owner — QATAR: Designs show the PayLater logo (no amounts) and the address only — no contact line.
- 2026-11-21 — owner — ALL: Designer creates a new Canva file per category; any price change → new file, whole category redesigned. Old files archived, never edited.
- 2026-11-21 — owner — ALL: Each country has its own logos, saved in Canva Brand Kit → Photos with proper names. Never use one country's logo on another's design.
- 2026-11-21 — owner — ALL: Logos saved in Canva Brand Kit → Photos: 'KabayanDeals UAE logo', 'Tabby', 'Tamara', 'KabayanDeals Qatar logo', 'PayLater'.
- 2026-11-21 — owner — ALL: Combo Deals show only sheet items + spec line + photos + one price. No struck price, no installments.
- 2026-11-21 — owner — ALL: Combo spec lines come from previous designs (memory/combo-items.md). "/" in a combo row means another item, not a choice.
- 2026-11-21 — Claude (owner asked for recommendation) — ALL: Quantity shown as a "3 PCS" pill badge next to the item name.
- 2026-11-21 — owner — UAE: Installment is per CATEGORY, marked by "/ Installment" at the end of the raw-sheet tab name (e.g. "Brand New Samsung Android Phone / Installment").
- 2026-11-21 — owner — ALL: The sheet is always the truth; mismatching designs are human error.
- 2026-11-21 — owner — ALL: Same product/combo with two prices in the sheet → report to owner (confirms with supplier); don't design/post until answered.
- 2026-11-21 — owner — ALL: Unclear product names → suggest the right name and get owner approval.
- 2026-11-21 — owner — UAE: Confirmed iPad 4 combos are 16GB (old "16TB" was a typo).
- 2026-11-21 — owner — UAE: "MACBOOK MINI 128GB" = MacBook Air 11" (approved).
- 2026-11-21 — owner — UAE: Duplicate combo "Sumax 18 Pro Max + iPad 4 16GB" — remove the duplicate. Fixer keeps the first row (AED 399) and drops the second (AED 449) unless the owner says otherwise.
- 2026-11-21 — Fixer — UAE: Test run — Control Center – UAE created from the Samsung tab (52 raw rows → 49 products, 13 questions in Fixer Report).
