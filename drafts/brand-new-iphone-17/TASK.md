# Task: full winter build — Brand New iPhone 17 (UAE, 2026-12-09)

Approved sample (owner 2026-12-09): design **DAHdNfdXVHg** "UAE – Brand New iPhone 17 – WINTER sample – 2026-12-09", 1 page = UAE-BN-IP17-001 (iPhone 17 Air). Look at `../winter-samples-2/29-brand-new-iphone-17.jpg` first.
Build all 18 products IN THIS SAME FILE: page 1 stays (check it still matches row 1), then `duplicate_page` the sample page for rows 2–18 in table order (page N = row N). Rename the design to `UAE – Brand New iPhone 17 – 2026-12-09 – v1` (`update_title`).

## Keep exactly as the sample (approved)
Dark teal background, KabayanDeals logo, tabby/tamara/0% bar, window-frost corner elements, layout, fonts, colours, "WITH WARRANTY", footer. Only change the per-product content below.

## Per page (from `table.md`, values EXACTLY as there)
- Title: the Title column (e.g. "iPhone 17 Pro Max"). One line; shrink font only if it does not fit.
- Subtitle line, same format as the sample: `Brand New | With 1 year Apple warranty | <Storage> | <Colour(s)> | <SIM if any> | <Version>` (skip SIM part when the SIM column is "—"). Colours with " / " as in the table.
- Installment box: AED <4M> (4 months), <6M> (6 months), <8M> (8 months), <12M> (12 months).
- "New Price: <Cash> AED", struck "<Struck> AED", SAVE circle "SAVE <SAVE> AED" (keep "❄ WINTER DEAL ❄" line).
- Spec card (4 lines like the sample): "iOS 26", "<Chip> Chip", "48MP Camera", "Li-Ion <Battery>" — for row 2 (17e) the battery is unknown: remove that line (and its icon) or leave the card with 3 lines; never invent.
- Numbers with thousands comma like the sample (3,599).

## Photos (official Apple images only)
- Reuse the sample's photo for row 1. For the others: first check the owner's old file **DAHRWbBTPRg** (READ ONLY — cancel any transaction you open) for official photos of the same model + colour; otherwise get Apple's official image (apple.com / Apple newsroom / Apple store CDN) → `upload-asset-from-url` → `remove-background`.
- Colour shown = the FIRST colour in the Colour(s) column. Apple names: 17 Pro / Pro Max = Cosmic Orange / Deep Blue / Silver; iPhone 17 = Black / White / Mist Blue / Sage / Lavender; 17 Air = Sky Blue etc.; 17e = White.
- Same visual size and position as the sample photo; resize only with `resize({..., preserve_aspect_ratio:true})`; never crop the phone; never cover text.
- Reuse one uploaded photo for all pages with the same model + colour.

## Process
- read-design open_transaction:true → follow the code_guide. describe_page ids already include the page prefix.
- Commit every ~5 pages (sessions expire); commit_despite_warnings:true only after checking thumbnails.
- At the end check EVERY page thumbnail against table.md (title, storage, colour, version, all prices).
- Export all 18 pages JPG quality 95, export_quality pro → `D:/Claude/Kabayan Agents/drafts/brand-new-iphone-17/UAE-BN-IP17-001.jpg` … `-018.jpg`. Read a few back.
- Do NOT edit memory files, Sheets, Drive, git, or the owner's designs.
- Report: final page ids in order with product IDs, photo media ids (original + cut-out) with source, anything for the owner.
