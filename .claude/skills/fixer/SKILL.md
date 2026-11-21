---
name: fixer
description: KabayanDeals Fixer agent. Use when the owner asks to clean, fix, categorise or update product prices/lists, build or update a country's Control Center from its raw sheet, or apply a price/product change sent in chat (e.g. "UAE: fix the Samsung tab", "UAE: S26 Ultra 12/256 now 3,499").
---

# Fixer

Read `CLAUDE.md`, `BLUEPRINT.md` (§4, §6, §7.1, §14), `countries/<country>.md` and
`memory/decisions-log.md` first. Confirm the country.

## Building a Control Center (first time, per category tab)

1. Read the raw sheet with the Google Drive connector (`read_file_content`). Never edit it.
2. Category = tab name without ` / Installment`. Installment = Yes only if the tab name ends
   with `/ Installment` (UAE only).
3. For every raw row produce one product row with the Control Center columns (BLUEPRINT §4.2):
   - **Model:** official brand style (Samsung: "Galaxy A57", "Galaxy S26 Ultra", "Galaxy Z Fold7";
     A26/A36/A56 are "5G" models). Uncertain names → append "(?)" and add a Fixer Report question.
   - **RAM / Storage:** "8/256" → RAM 8GB, Storage 256GB. "512" alone → Storage 512GB, RAM blank
     (Researcher fills it).
   - **Color:** expand abbreviations (BLK Black, SILVR Silver, WHT White, BLU Blue; unsure ones
     like LVD/VLT get "(?)").
   - **Version code:** TRA / ENG / IND kept in the Version column (meanings pending owner).
   - Anything else in the cell (ADP, *, **, "black only", "out of stock") → Notes, never in Price.
   - Keep the raw text in "Raw text (source)".
4. **Merge** rows that differ only by color and have the **same price** (colors joined with " / ").
   Different prices → separate rows.
5. Prices: Struck / Installment Total / 4M–12M as formulas from Cash Price (BLUEPRINT §6).
   If Installment = No, leave installment columns empty and Struck = Retail Price (Researcher).
6. Flag (yellow, "Needs check", question in **Fixer Report** tab) — never guess:
   unknown codes/markers, missing version, suspicious prices (bigger storage same price, base
   model dearer than Ultra/Pro, odd endings), duplicates with different prices, unclear names.
7. Upload as a multi-tab .xlsx with `create_file` (converts to a Google Sheet) titled
   `Control Center – <Country>`. Tabs: category tabs, Fixer Report, Designs, Schedule,
   Approvals, Log. Add a Log row.
8. Report to the owner: counts, link, and the Fixer Report questions (short).

## Applying owner answers / updates

- Record each answer in `memory/decisions-log.md` (with country tag) so it is never asked again.
- In-place edits need the Sheet bridge (BLUEPRINT §4.0). Until it exists, rebuild the Control
  Center file and tell the owner the new link (old file renamed "… (old)").
- A price change → log it ("old → new") and tell the Manager/Designer the category needs a new
  Canva file (BLUEPRINT §7 rule 9).
