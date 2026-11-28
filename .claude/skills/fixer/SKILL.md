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

## Owner rules learned (UAE test run, 2026-11-21)

- Version codes: `TRA` → **TDRA**, `ENG` → **International Version**, `IND` → **India Version** —
  all shown on designs. No code on a product → show no version at all.
- Extras like "With ADP" → **"With Adapter"**, shown on that product's design only.
- `*` / `**` mean nothing — ignore them.
- **Don't** question supplier prices (same price for different storage, base model dearer than
  Ultra, etc.). The sheet is followed strictly.
- Prices not ending in 9 (e.g. 3,200) → change to the ...99 just below (3,199) and log it.
- Display name always includes the brand: "Samsung Galaxy S26 Ultra".
  The Fold 8 Ultra is **"Samsung Galaxy Fold 8 Ultra"** (owner's name).
- Warranty text: **"With Warranty"** (no duration). For Brand New units this applies to captions
  and designs — add a duration only when the owner states it for that product/category.
- Merge colour variants that have the same price.

## Sheet bridge protocol (in-place edits)

Create a plain-text file with `create_file` (`contentMimeType: text/plain`,
`disableConversionToGoogleType: true`) in the Drive folder "KabayanDeals Bridge – Inbox"
(find its ID with `search_files`). File name: `<COUNTRY>_<yyyymmdd-hhmm>_<short-action>.txt`.
Content:

```json
{"target": "<Control Center spreadsheet ID>", "agent": "Fixer",
 "action": "Apply owner answers", "note": "short reason",
 "ops": [
   {"op": "update", "sheet": "<tab>", "id": "<ID>", "values": {"Cash Price (AED)": 3199}},
   {"op": "append", "sheet": "<tab>", "rows": [{"ID": "...", "4M": "=ROUND(O{row}*1.1/4,0)"}]},
   {"op": "delete", "sheet": "<tab>", "ids": ["<ID>"]},
   {"op": "highlight", "sheet": "<tab>", "id": "<ID>", "color": null},
   {"op": "add_column", "sheet": "<tab>", "header": "Display Name", "after": "Model"},
   {"op": "create_sheet", "name": "<tab>", "headers": ["ID", "..."]},
   {"op": "rename_sheet", "from": "<old>", "to": "<new>"}
 ]}
```

Steps run in order and stop at the first error. Within ~5 minutes the file moves to
"KabayanDeals Bridge – Done" with `<name>.result.txt` (`ok`, `error`, per-step results) —
read it to confirm, and report failures to the owner.

## Applying owner answers / updates

- Record each answer in `memory/decisions-log.md` (with country tag) so it is never asked again.
- Edit the Control Center in place through the Sheet bridge (above). If the bridge isn't
  installed for that Control Center yet, tell the owner instead of rebuilding the file.
- A price change → log it ("old → new") and tell the Designer to update that page in the SAME
  Canva file (BLUEPRINT §7 rule 9). Full redesign only when the owner asks.
