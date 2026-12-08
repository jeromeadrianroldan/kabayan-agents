# Task: build the full "Brand New Motorola" category (UAE, 2026-12-08)

Read first: `drafts/winter-samples/BRIEF.md` (rules + Canva workflow) and look at the approved sample
`drafts/winter-samples/06-brand-new-motorola.jpg` (Canva design DAHdH6Q_3a0, 1 page, Motorola Edge 70 5G).
Also look at `drafts/android-tablet/UAE-BN-ATAB-001.jpg` — a finished category built the same way.

## File
1. `copy-design` of DAHdH6Q_3a0 (the approved sample — never edit the sample itself).
2. Rename the copy: `UAE – Brand New Motorola – 2026-12-08 – v1`.
3. `duplicate_page` until there are 14 pages, one product per page, in the order below.
Keep everything from the sample: background MAHdHzjDZkY, teal colours, badge "BRAND NEW / ❄ WINTER DEAL ❄",
card shapes, logos, tabby/tamara row, address bar, phone. Only change product texts, prices and photo.

## Products (exact numbers — never change them)
| Page | ID | Title (big) | Subtitle | RAM row | Storage row | Cash | WAS | SAVE | 4M/6M/8M/12M |
|---|---|---|---|---|---|---|---|---|---|
| 1 | MOTO-001 | MOTOROLA MOTO G06 | 4GB RAM \| 64GB STORAGE • BRAND NEW | 4GB RAM | 64GB STORAGE | 599 | 659 | 60 | 165/110/82/55 |
| 2 | MOTO-002 | MOTOROLA MOTO G06 | 4GB RAM \| 128GB STORAGE • BRAND NEW | 4GB RAM | 128GB STORAGE | 699 | 769 | 70 | 192/128/96/64 |
| 3 | MOTO-003 | MOTOROLA MOTO G17 | 4GB RAM \| 256GB STORAGE • BRAND NEW | 4GB RAM | 256GB STORAGE | 849 | 934 | 85 | 233/156/117/78 |
| 4 | MOTO-004 | MOTOROLA MOTO G35 5G | 8GB RAM \| 128GB STORAGE • BRAND NEW | 8GB RAM | 128GB STORAGE | 799 | 879 | 80 | 220/146/110/73 |
| 5 | MOTO-005 | MOTOROLA MOTO G37 5G | 4GB RAM \| 128GB STORAGE • BRAND NEW | 4GB RAM | 128GB STORAGE | 849 | 934 | 85 | 233/156/117/78 |
| 6 | MOTO-006 | MOTOROLA MOTO G56 5G | 12GB RAM \| 256GB STORAGE • BRAND NEW | 12GB RAM | 256GB STORAGE | 949 | 1,044 | 95 | 261/174/130/87 |
| 7 | MOTO-007 | MOTOROLA MOTO G77 5G | 8GB RAM \| 256GB STORAGE • BRAND NEW | 8GB RAM | 256GB STORAGE | 1,099 | 1,209 | 110 | 302/201/151/101 |
| 8 | MOTO-008 | MOTOROLA EDGE 50 5G | 12GB RAM \| 512GB STORAGE • BRAND NEW | 12GB RAM | 512GB STORAGE | 1,349 | 1,484 | 135 | 371/247/185/124 |
| 9 | MOTO-009 | MOTOROLA EDGE 60 5G | 12GB RAM \| 512GB STORAGE • BRAND NEW | 12GB RAM | 512GB STORAGE | 1,249 | 1,374 | 125 | 343/229/172/114 |
| 10 | MOTO-010 | MOTOROLA EDGE 70 FUSION 5G | 12GB RAM \| 256GB STORAGE • BRAND NEW | 12GB RAM | 256GB STORAGE | 1,349 | 1,484 | 135 | 371/247/185/124 |
| 11 | MOTO-011 | MOTOROLA EDGE 70 5G | 12GB RAM \| 512GB STORAGE • BRAND NEW | 12GB RAM | 512GB STORAGE | 1,799 | 1,979 | 180 | 495/330/247/165 |
| 12 | MOTO-012 | MOTOROLA RAZR 60 ULTRA | 16GB RAM \| 512GB STORAGE • BRAND NEW | 16GB RAM | 512GB STORAGE | 3,299 | 3,629 | 330 | 907/605/454/302 |
| 13 | MOTO-013 | MOTOROLA SIGNATURE | 16GB RAM \| 512GB STORAGE • BRAND NEW | 16GB RAM | 512GB STORAGE | 3,799 | 4,179 | 380 | 1,045/696/522/348 |
| 14 | MOTO-014 | MOTOROLA RAZR FOLD | 16GB RAM \| 512GB STORAGE • BRAND NEW | 16GB RAM | 512GB STORAGE | 4,399 | 4,839 | 440 | 1,210/806/605/403 |

Page 11 = exactly the approved sample (same numbers, photo MAHdH7M1_to) — leave it as it is.
Text formats exactly as on the sample: price "AED 1,349", struck "WAS 1,484 AED" (strikethrough), pill "SAVE 135 AED",
months "AED 371" / "4 MONTHS" (thousands with comma: "AED 1,045", "AED 1,210").
Spec card: keep the sample's 3 rows (RAM, STORAGE, BRAND NEW) and icons. Never add specs (no chip, camera, battery, screen, dual SIM).
- Spec text alignment (owner rule): one text element per row, line height 1, top = icon tile top + (36 − text height)/2, left = tile right + 12. Check every row is centred on its icon.
- If a title is too wide (e.g. MOTOROLA EDGE 70 FUSION 5G), reduce its font size so it fits on ONE line inside 1000 px; don't wrap.
- If a month box text like "AED 1,045" / "AED 1,210" is too wide for its box, reduce that font a little so it fits on one line.

## Photos (official only — see BRIEF.md)
- Official Motorola images only (motorola.com/ae, motorola.com/we, motorola.com/us or other motorola.com regions, or Motorola's press site). Upload → remove-background → use.
- Page 1–2 share one Moto G06 photo. Page 11 keeps MAHdH7M1_to.
- Colour: the sheet has no colour, so use the default/first colour shown on the official page and tell me which colour each photo shows.
- Prefer a back + front view like the sample when the official site has one; a single front/back image is fine.
- **Same visual size on every page** (owner rule): every phone should look as big as on the sample (photo about as tall as the sample's, centred at x≈540, sitting on the shadow ellipse, not covering any card or text). Flip/fold phones (Razr) should look as big as the bar phones. Never crop the product.
- Resize image frames ONLY with `resize({..., preserve_aspect_ratio:true})` — without it the photo gets cropped.
- `describe_page()` element ids already include the page prefix — don't add it again.
- Names Moto G17, Moto G37 5G, Moto G77 5G, Motorola Signature, Motorola Razr Fold: the owner accepted these names. If you cannot find an official Motorola product with that exact name, do NOT use another model's photo — leave that page with the Edge 70 placeholder photo and report "Needs check".

## Finish
- Check every page thumbnail: numbers exactly as the table, text fits on one line, nothing overlaps, contrast OK.
- Save often (Canva edit sessions expire): commit after every ~5 pages, `commit_despite_warnings:true` only after checking (template layering warnings are normal).
- Export all 14 pages JPG quality 95 pro, save as `D:/Claude/Kabayan Agents/drafts/brand-new-motorola/UAE-BN-MOTO-001.jpg` … `-014.jpg` (curl). Read a few back to check.
- Do NOT edit memory files, Sheets, Drive, git.
- Report: design id + title, page ids in order, every photo media id (original + cut-out), source URL and colour shown, and anything needing the owner's check.
