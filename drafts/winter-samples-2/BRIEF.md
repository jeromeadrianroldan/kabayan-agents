# Winter samples for 12 existing UAE categories (2026-12-09) — Designer sub-agents

Read first: `D:/Claude/Kabayan Agents/drafts/winter-samples/BRIEF.md` (winter rules, background prompt formula, Canva workflow) and look at 2–3 approved winter JPGs in `drafts/winter-samples/` (e.g. 01, 06, 10) for the look.

## DIFFERENCES from that brief (these are EXISTING categories)
- KEEP "WITH WARRANTY" (owner approved it on these categories 28 Nov). Keep tabby/tamara + installment rows where the layout has them (all 12 categories have installments).
- Prices: one sample page per category, product chosen from the table below. Use EXACTLY the Control Center values in `cc-dump-2026-12-09.txt` (this folder): columns = ID | Model | Display Name | RAM | Storage | Color | Version | SIM | Cash | Struck | Stock | raw. Save = Struck − Cash. Months = round(Cash×1.1 / n) for n = 4, 6, 8, 12 (e.g. 799 → 220 / 146 / 110 / 73).
- Do NOT pick a product listed under "price changed / not in master" below.
- Work in a COPY: `copy-design` of the SOURCE file with `page_numbers:[<page of the chosen product>]`, rename `UAE – <Category> – WINTER sample – 2026-12-09`. Never edit the source file.
- Product photo: reuse the photo already on that page of the source (same product). Only search for an official photo if the page has none/wrong one.
- Winter only (snow, frost, ice, pine silhouettes, aurora); no Christmas items/words. Ribbon/badge text "❄ WINTER DEAL ❄" or similar.
- Export JPG quality 95 pro to `D:/Claude/Kabayan Agents/drafts/winter-samples-2/<NN>-<slug>.jpg`.

## Products with price changes or not in master — do NOT use as the sample
POCO C71, C81 Pro, F8 Pro, F8 Ultra, X8 Pro Max · Honor X6c, X6e, X7e (both), 600 Pro · Redmi Note 15 Pro (both), Redmi 17 4G, Redmi 17 5G, Note 17 Pro 8/512, Xiaomi Pad 2 · Oppo A6 5G, A6X 5G, A7 Pro (both), Reno15 F, Reno15, Reno15 Pro, Reno16 5G, Reno16 F 12/256 · Realme C100 5G 6/256 · Infinix Smart 20 · Vivo Y31s, V70 12/256, V70 FE, V80 (both), X300 FE.

## Categories
| NN | Category | SOURCE Canva file (current approved copy) | Layout |
|---|---|---|---|
| 21 | Brand New Honor | DAHcMSGAQOM | its own Honor layout (left stack of 4/6/8/12-month pills, red New Price pill, struck Original Price pill, SAVE circle, phone right, footer address / brand + WITH WARRANTY / WhatsApp) |
| 22 | Brand New Redmi | DAHcMbU49rM — take product, photo, prices from here | HONOR LAYOUT: copy the Honor page from DAHcMSGAQOM instead and put the Redmi product in it; replace the HONOR footer logo with "REDMI" text (or the Redmi/Xiaomi logo if the Redmi file has one) |
| 23 | Brand New Oppo | DAHcMrByXKM | HONOR LAYOUT (as Redmi; footer "OPPO") |
| 24 | Brand New Vivo | DAHcO_qXqEo | HONOR LAYOUT (as Redmi; footer "vivo") |
| 25 | Brand New POCO | DAHcMVoZg2k | its own layout |
| 26 | Brand New Realme | DAHcNmkUzQw | its own layout |
| 27 | Brand New Infinix | DAHcOjXVCYk | its own layout |
| 28 | Speakers & Headphones (JBL) | DAHcO2_CppA | its own layout |
| 29 | Brand New iPhone 17 | DAHRWbBTPRg (owner original, 18 pages, prices may be OLD — always use cc-dump values; page must match a CC row) | its own layout |
| 30 | Preloved iPhones | DAHcGVknHQ8 | its own layout |
| 31 | Brand New Apple Watch | DAHcG9GYdRk | its own layout |
| 32 | Brand New MacBook | DAHcMQXfGJQ | its own layout |

Mix themes: in your group make 2 dark winter (midnight blue / aurora) and 2 light winter (icy white / frost blue) — different palettes from each other. Contrast rules from the first brief apply.
Do NOT edit memory files, Sheets, Drive, git. Report per sample: design id + title, page id, product ID used + prices shown, background media id, colours, JPG path, anything for the owner.
