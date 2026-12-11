# Task: Winter Sale flyer changes (UAE, owner 2026-12-11)

Source: owner's design **DAHc7jnSU4s** "KABAYAN DEALS Winter Sale flyer" (6 portrait pages). It is the OWNER'S file: do NOT edit it.
1. `copy-design` it → rename the copy `UAE – Winter Sale flyer – 2026-12-11 – v2`. All edits go in the copy.
2. Keep the look exactly (blue snowy background, frosted WINTER SALE title, snow-topped cards, tabby/tamara badge, footer). Same card layout, fonts, colours, sizes.
Monthly amounts below are already calculated (price × 1.1 ÷ months). Numbers with thousands comma, "AED 1,045" style as on the flyer.

## Page 1 — Brand New iPhone 18 (prices unchanged)
Remove the version words from the card titles and show the SIM instead:
- "TDRA" → SIM label for UAE models (see SIM check below).
- "Japan Version" → "E-SIM Only".
Example: "iPhone 18 Pro 256GB TDRA" → "iPhone 18 Pro 256GB Physical SIM + E-SIM"; "iPhone 18 Pro Max 256GB Japan Version" → "iPhone 18 Pro Max 256GB E-SIM Only".

## Page 2 — Brand New iPhone 17 (prices unchanged)
- iPhone 17E "256GB India" → "iPhone 17e 256GB" (no word India). iPhone 17 "256GB India" → "iPhone 17 256GB".
- iPhone 17 Air "256GB E-Sim | TDRA" → "iPhone 17 Air 256GB E-SIM Only".
- 17 Pro 256GB TDRA, 17 Pro Max 256GB TDRA, 17 Pro Max 512GB TDRA → replace "TDRA" with the UAE SIM label.

### SIM check (do this first)
The owner chose: Japan = "E-SIM Only", TDRA (UAE) = "Physical SIM + E-SIM". BUT the Control Center says the UAE iPhone 17 (non-Pro) is E-SIM only. Check Apple's official specs pages (apple.com/ae or apple.com iPhone 17 Pro / iPhone 18 Pro tech specs → "SIM card" section lists eSIM-only countries). If Apple lists the UAE as eSIM-only for that model, use "E-SIM Only" for those TDRA cards instead and say so in the report with the URL. If you cannot confirm, use "Physical SIM + E-SIM" and report "not confirmed".

## Page 3 — Samsung → retitle header "BRAND NEW SAMSUNG & ANDROID PHONES" (shrink only if it doesn't fit)
Replace all 6 cards (order left→right, top→bottom):
1. Samsung Galaxy A06 — 4GB | 64GB — Price 499 — 4M 137, 6M 91, 8M 69, 12M 46
2. Samsung Galaxy A17 — 8GB | 256GB — Price 1,099 — 302, 201, 151, 101
3. Samsung Galaxy A56 5G — 8GB | 256GB — Price 1,399 — 385, 256, 192, 128
4. Honor X9e Pro — 8GB | 256GB — Price 1,499 — 412, 275, 206, 137
5. Samsung Galaxy S25 Ultra — 12GB | 256GB — Price 3,199 — 880, 586, 440, 293
6. Samsung Galaxy S26 Ultra — NO spec line (variant needs owner check; delete the small spec text) — Price 3,799 — 1,045, 696, 522, 348
(remove the Galaxy S26 / Z Flip 7 / Z Fold7 cards' content; A17/A56/S26 Ultra cards can reuse their existing photos)

## Page 5 — JBL → retitle "JBL SPEAKERS & ANDROID PHONES"
Remove JBL Clip 5, JBL Flip 6, JBL Charge 5. Keep JBL Go 4, JBL Pulse 5, JBL PartyBox Encore 2 unchanged.
Layout: left column = Go 4, Pulse 5, PartyBox Encore 2; right column = the 3 phones:
- Realme C100i — 4GB | 128GB — Price 699 — 192, 128, 96, 64
- Redmi 15C — 8GB | 256GB — Price 749 — 206, 137, 103, 69
- Honor X9d — 12GB | 256GB — Price 1,399 — 385, 256, 192, 128
Phone cards get a small spec line like the Samsung cards.

## Page 6 — Combo Deals → retitle "COMBO DEALS & ANDROID PHONES"
Remove "Airtab 18 Pro Max + iPad 4 16GB" (449) and "Acer R11 Flip & Touch + Airtab 18 Pro Max" (549). Keep the other 4 combos unchanged.
Put the 4 combos in the first 4 cards (rows 1–2) and the phones in row 3:
- Infinix Smart 20 — 64GB — Price 499 — 137, 91, 69, 46
- POCO C81 Pro 4G — 4GB | 128GB — Price 649 — 178, 119, 89, 59

## Page 4 — Windows laptops: no change.

## Photos
Official photos only, whole phone, same size/position as the card's photo, never cropped, never covering text. Reuse first: media ids in `D:/Claude/Kabayan Agents/memory/images-uae.md`, then the approved designs (READ ONLY; cancel any transaction you open): Honor DAHcMSGAQOM, Redmi DAHcMbU49rM, Realme DAHcNmkUzQw, POCO DAHcMVoZg2k, Infinix DAHcOjXVCYk, Samsung → search Canva for the UAE Samsung designs. Else official brand site/press image → upload-asset-from-url → remove-background. If you only find a lookalike, use it and list it.

## Process
- read-design open_transaction:true → follow the code_guide. Commit after each page; commit_despite_warnings only after checking the thumbnail.
- Check every changed card against this file (title, spec, price, 4 monthly amounts).
- Export all 6 pages JPG quality 95, pro → `D:/Claude/Kabayan Agents/drafts/winter-sale-flyer/flyer-p1.jpg` … `flyer-p6.jpg`.
- Don't edit memory files, Sheets, Drive, git, or the owner's designs. Nothing gets scheduled.
- Report: new design id, SIM check result + URL, photos used (media id + source, lookalikes), anything for the owner.
