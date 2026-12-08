# Task: build the full "Apple Accessories" category (UAE, 2026-12-08)

Read first: `drafts/winter-samples/BRIEF.md` (rules + Canva workflow) and look at the approved sample
`drafts/winter-samples/09-apple-accessories.jpg` (Canva design DAHdH0vNCEs, 1 page, AirPods Pro 3, photo MAHdH1R_P4A).
Also look at `drafts/brand-new-motorola/UAE-BN-MOTO-001.jpg` — a finished category built the same way.

## File
1. `copy-design` of DAHdH0vNCEs (never edit the sample), rename `UAE – Apple Accessories – 2026-12-08 – v1`.
2. `duplicate_page` until there are 15 pages, one product per page, in the order of `table.md` (this folder).
3. Keep everything from the sample: lavender frost background MAHdHx3W6Zk, purple #5b21b6, badge "BRAND NEW / ❄ WINTER DEAL ❄",
   price card, right info card, bottom banner "❄ WINTER KABAYAN DEALS ❄ • CASH DEAL", address bar, phone. CASH ONLY — no installment row.
   Only change title, subtitle, right-card lines, prices and photo.
4. Page 3 = exactly the approved sample (AirPods Pro 3) — leave it as it is.

## Texts (exact — never change numbers)
Use `table.md`. Formats exactly as on the sample: "AED 599", struck "WAS 659 AED" (strikethrough), pill "SAVE 60 AED".
- Title on ONE line; long titles (e.g. "USB-C TO LIGHTNING CABLE") get a smaller font so they fit inside 1000 px.
- Right card: first line "❄ BRAND NEW ❄" (purple, like the sample), then the lines from the table (navy, same style as the sample). Fewer lines → keep the text block vertically centred in the card (the card may get a bit shorter, centred on the price card). Text must not wrap differently from the table's lines and must stay inside the card.
- Never add specs/features that are not in the table.

## Photos (official only — see BRIEF.md)
- Official Apple images only (apple.com / store.storeimages.cdn-apple.com, apple.com/ae). Upload → remove-background → use.
- Page 3 keeps MAHdH1R_P4A. AirPods 4 (p1) and AirPods 4 ANC (p2) look the same — one photo is fine.
- Accessories (adapters, cables, EarPods, Pencils) are small/long objects: make each one look big and clear in the product area like the AirPods (centred x≈540, sitting on the shadow ellipse, not covering the cards, title or banner). A long cable or Pencil may be shown diagonally if Apple's image is diagonal — never crop the product.
- **Same visual size feel on every page** (owner rule): products fill the product area like the sample AirPods.
- Resize image frames ONLY with `resize({..., preserve_aspect_ratio:true})` — without it the photo crops.
- `describe_page()` element ids already include the page prefix — don't add it again.
- If no official Apple image of the exact product exists, keep the sample photo as a placeholder and report "Needs check".

## Finish
- Check every page thumbnail: numbers exactly as the table, titles on one line, card text inside the card, nothing overlaps, contrast OK.
- Save often: commit after every ~5 pages; `commit_despite_warnings:true` only after checking (template layering warnings are normal).
- Export all 15 pages JPG quality 95 pro → `D:/Claude/Kabayan Agents/drafts/apple-accessories/UAE-BN-APACC-001.jpg` … `-015.jpg` (curl). Read a few back.
- Do NOT edit memory files, Sheets, Drive, git.
- Report: design id + title, page ids in order, every photo media id (original + cut-out) with source URL, and anything needing the owner's check.
