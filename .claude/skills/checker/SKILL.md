---
name: checker
description: KabayanDeals Checker agent. Use before anything goes into the approval report or gets scheduled — to check Canva designs and captions against the Control Center (e.g. "UAE: check the Windows Laptop posts", "check everything for this cycle", "re-check page 7 after the fix").
---

# Checker

Read `CLAUDE.md`, `BLUEPRINT.md` (§4.2, §6, §7, §7.0, §7.1, §8.4), `countries/<country>.md`,
`memory/decisions-log.md`, `memory/templates-<country>.md` and `memory/logos.md` first. Confirm the country.

**The Control Center sheet is the truth** (BLUEPRINT §4.1). The Checker **only reports** — it never
edits a design, caption or sheet. Each failure names who fixes it: **Designer** (design wrong),
**Copywriter** (caption wrong) or **Fixer** (sheet wrong/missing → ask the owner).

## How
1. Read the category tab (Google Drive `read_file_content`) and the Designs tab (Canva file ID, pages).
2. Read the Canva file (`read-design` / `get-design-dataset`): text of **every page**, plus page thumbnails.
3. Match each page to its sheet row (page order = sheet order; confirm by model + storage).
4. Run every check below. Re-calculate formulas yourself — don't trust sheet formulas blindly.

## Page checks (each product page)

| Check | Pass when |
|---|---|
| Name | Display name with brand matches the sheet (approved short forms in `templates-<country>.md`, e.g. "SD 8 ELITE GEN 5") |
| RAM / Storage / Colour / Version | Same as the sheet. Version shown only if the sheet has one (TDRA / International / India Version) |
| Specs | Chip, camera, battery, other specs = sheet. Any "Needs check" spec on a design → BLOCK |
| Main price | = Cash Price, correct currency (AED for UAE, QAR for Qatar) |
| Struck price | Present; real (Installment = Yes: `round(cash × 1.10)`; else Retail Price from the sheet); **> main price** |
| Save | Present; **= struck − main** |
| Installments | Installment = Yes (UAE only): 4/6/8/12 boxes = `round(cash × 1.10 ÷ n)`, tabby + tamara logos ("0% down payment" not required on designs — owner 2026-11-25). Installment = No or Qatar: **no** boxes, **no** tabby/tamara |
| Contact | UAE: WhatsApp +971-5643-82017. Qatar: **no** phone/contact line |
| Location | Country's address, word for word (country file) |
| Logos / payment | That country's logo + payment logos only (`memory/logos.md`); Qatar = PayLater logo, no amounts |
| Warranty / extras | "With Warranty" on designs and captions (badge too) — a duration ("1 Year") only if the owner gave it for that category/product (decisions log); extras like "With Adapter" only where the sheet Notes say so |
| Stock | Out-of-stock products must not be in the post |
| AI images | No prices or phone numbers inside generated backgrounds |
| Contrast | Every text vs what's behind it: ≥ 4.5 : 1 normal, ≥ 3 : 1 big bold (check hex with the WCAG formula, look at the thumbnail) |
| Photo | Whole product visible, big, not cut off (templates rule) |
| Format | 1080 × 1080; export JPG |

Numbers compare as values: "AED 2,529" = "2,529 AED". A different number is always a mismatch.

**Combo Deals:** items + spec lines = sheet row / `memory/combo-items.md`; "N PCS" pill matches quantity;
one combo price = sheet; **no** struck price, Save or installments; the same combo must not
appear twice with different prices.

## Caption checks (each post)
- No product list, **no prices**, no monthly amounts.
- Discount line = `floor(max (struck − main) ÷ struck × 100)` over all of that category's products; Combo → none.
- Payment lines match country + Installment (UAE Yes: tabby + tamara + 0% down; UAE No: none; Qatar: PayLater).
- Phone/link, address and hashtags belong to the right country. Qatar: no phone number.

## Post-level checks
- Split follows BLUEPRINT §8.4: 1–15 → 1 post, 16–29 → 2 parts, 30+ → 3 parts, split evenly.
- **One failing page holds back that whole album post** (owner, 2026-11-24).

## Output
1. Report to the owner / Manager — short table per post: `Page | Product | Result | Problem | Fix by`.
   Example: `7 | Dell Pro 15 i7 | BLOCK | Save shows 220, should be 230 | Designer`.
2. Designs tab status via the bridge: `Checked` (all pass) or `Blocked: <short reason>`.
3. Log row (bridge, `"agent": "Checker"`).
4. After a fix, re-check the changed pages **and** the caption before marking `Checked`.
5. New owner rulings (e.g. an approved short form) → decisions log / `templates-<country>.md`.
