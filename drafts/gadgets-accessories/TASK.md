# Task: finish the "Gadgets Accessories" category (UAE, 2026-12-09)

Read first: `drafts/winter-samples/BRIEF.md` (rules + Canva workflow). Approved sample: `drafts/winter-samples/10-gadgets-accessories.jpg` (DAHdH6sX6UM, DJI Osmo Mobile 7).

## File — work IN the existing build file, do not make a new copy
- Design **DAHdKR5XRJk** "UAE – Gadgets Accessories – 2026-12-08 – v1" (made by the owner's other session). It has 7 finished pages:
  p1 GAD-001 Anker MagSafe 5000mAh, p2 GAD-002 Anker MagGo 10000mAh, p3 GAD-003 Belkin MagSafe 10000mAh, p4 GAD-006 DJI Osmo Mobile 7,
  p5 GAD-015 Anker USB-C to Lightning, p6 GAD-016 Anker 24W Dual USB Charger, p7 GAD-019 Promate PowerMag-10Pro.
  **Never change those 7 pages** (only their position when reordering at the end).
- Layout of these pages: dark midnight-lake background, title (one line), light-blue subtitle "TYPE • BRAND NEW", teal pill "CASH PRICE: AED 129",
  struck "WAS 142 AED" + light pill "SAVE 13 AED", product photo centred on the lake, address + phone bar. Copy one of them (`duplicate_page`, e.g. p6) for every new page.

## Add 28 pages — one per row of `table.md` (this folder)
- Title, subtitle, cash, WAS, SAVE exactly as table.md (same formats as the existing pages). Titles on ONE line — reduce font for long titles so they fit inside 1000 px.
- Never add specs not in the table.

## Photos
1. Branded products → official manufacturer image only (Logitech, HP, Anker, realme, Samsung, Hoguo): upload → remove-background → use.
   - "Logitech Wireless Keyboard" and "HP Wireless Mouse" have no model number: do NOT guess a model — use the owner's own photo if found (step 2), otherwise placeholder + report.
   - Samsung watches: use the exact model (SM-R500 Galaxy Watch Active, SM-R860 Watch4 40mm, SM-R900 Watch5 40mm) from samsung.com.
   - Anker 22 "Android Cable + Adapter Combo": no exact model → owner photo or placeholder.
2. Unbranded / generic items (Smart Watch, inPods, Extra Bass earphones, iPad cover, bag, karaoke mics/speakers, headphones, wireless mouse, YS-110, MK44, GS9 Ultra, Wi-Fi panorama camera, MagSafe holder, Smart Watch combo): look for the OWNER'S OWN photos in their Canva designs — use `search-designs` (e.g. "gadgets", "accessories", "karaoke", "speaker", "smart watch", "headphones", "mic", "JBL", "Speakers") and `read-design` (READ ONLY — never edit or commit owner designs; cancel any transaction you open on them) to find image media ids of the same item, then cut out (remove-background) and use. Also check `memory/images-uae.md`.
3. If no photo is found: keep the duplicated page's existing photo as a PLACEHOLDER and report "Needs owner photo" for that page.
- Photo size: like the existing 7 pages (product big, centred, sitting on the lake, never covering the texts). Resize image frames ONLY with `resize({..., preserve_aspect_ratio:true})`. Never crop the product.
- `describe_page()` element ids already include the page prefix — don't add it again.

## Finish
- Reorder all 35 pages into ID order (GAD-001 … GAD-035) with `reorder_page`.
- Check every new page thumbnail: numbers exactly as the table, one-line titles, nothing overlaps, contrast OK.
- Save often: commit after every ~5 pages; `commit_despite_warnings:true` only after checking.
- Export ALL 35 pages JPG quality 95 pro → `D:/Claude/Kabayan Agents/drafts/gadgets-accessories/UAE-GAD-001.jpg` … `-035.jpg` (file name = product ID). Read a few back.
- Do NOT edit memory files, Sheets, Drive, git, or any owner design.
- Report: page ids in final order with product IDs, every photo media id (original + cut-out) with source, which pages have placeholder photos, anything for the owner.
