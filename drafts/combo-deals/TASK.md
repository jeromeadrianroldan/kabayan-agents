# Task: build the full "Combo Deals" category (UAE, 2026-12-08)

Read first: `drafts/winter-samples/BRIEF.md` (rules + Canva workflow) and look at the approved sample
`drafts/winter-samples/11-combo-deals.jpg` (Canva design DAHdH8oF6JA, 1 page = UAE-COMBO-001 HP G6 + iPad 4 + Sumax 18 Pro Max, AED 529).

## File
1. `copy-design` of DAHdH8oF6JA (never edit the sample), rename `UAE – Combo Deals – 2026-12-08 – v1`.
2. `duplicate_page` until there are 21 pages, one combo per page, in the order of `table.md` (this folder).
3. Keep everything from the sample: dark navy aurora background MAHdHwaqKJo, "COMBO DEALS" title art, item card (navy, gold #fcd34d border) with "+" circles,
   "❄ WINTER COMBO DEAL ❄" pill, podiums, price box, address/phone bar, logo. NO struck price, NO save (owner rule for Combo Deals). Only change: item names + their small spec lines, photos, price.
4. Page 1 = exactly the approved sample — leave it as it is.

## Source for specs and photos = the owner's ORIGINAL combo design DAHRsrM4USU (24 pages) — READ ONLY, never edit it
- `read-design` it (no transaction needed, or open and then cancel) and map its pages to the combos in table.md.
- Item card: one column per item, item name on line 1 (e.g. "HP G6 Non-Touch", "iPad 4", "Sumax 18 Pro Max", "Acer R11 Flip & Touch", "Airtab 17 Pro Max"), small spec line 2 (e.g. "4GB | 16GB", "16GB", "1TB") — take spec lines ONLY from the item name in table.md (e.g. "16GB" for iPad 4 16GB, "1TB" when the name says 1TB) or from how the SAME item is written in the owner's design DAHRsrM4USU / the approved sample. If neither has a spec for an item, leave line 2 empty (never invent).
- 1-item pages with Qty (p4 "2 PCS", p10–13 "3 PCS"): item card shows the item name + spec, and a clear "2 PCS" / "3 PCS" (e.g. "×2" style is NOT allowed — write "2 PCS"/"3 PCS"). Centre it nicely in the card (no "+" circles).
- 2-item pages: two columns with one "+" circle; 3-item pages like the sample.
- Photos: reuse the media ids of the same item from DAHRsrM4USU / the sample (owner's photos: HP G6/G5 laptop, iPad 4/2/mini 2/Air 2, Sumax 18/17 Pro Max, Airtab 18/17 Pro Max, Airtab Note 60 Ultra, Acer R11, MacBook). Also see `memory/images-uae.md` (China phones MAHYeNkH-1s / MAHYeElLT98). If an item has no photo anywhere, use an official manufacturer image (upload → remove-background); if none, leave it out and report "Needs check".
- For Qty pages, show the product 2 or 3 times (overlapping slightly on the podiums) so the quantity is visible.
- Every product photo whole (never cropped), sitting on the podiums, not covering the item card, pill or price box; similar visual size to the sample. Resize image frames ONLY with `resize({..., preserve_aspect_ratio:true})`.
- `describe_page()` element ids already include the page prefix — don't add it again.

## Texts
- Price box: "AED 499" exactly as table.md.
- Text must fit inside the item card; reduce font a little if a name is long ("Acer R11 Flip & Touch", "MacBook Air 11\"", "Airtab Note 60 Ultra"), never overflow.

## Finish
- Check every page thumbnail: items and price exactly as the table, nothing overlaps, text inside the card, contrast OK.
- Save often: commit after every ~5 pages; `commit_despite_warnings:true` only after checking (template layering warnings are normal).
- Export all 21 pages JPG quality 95 pro → `D:/Claude/Kabayan Agents/drafts/combo-deals/UAE-COMBO-001.jpg` … `-021.jpg` (curl). Read a few back.
- Do NOT edit memory files, Sheets, Drive, git, or the owner's design DAHRsrM4USU.
- Report: design id + title, page ids in order, photo media ids used per item (and where they came from), spec lines used per item (and where they came from), and anything needing the owner's check.
