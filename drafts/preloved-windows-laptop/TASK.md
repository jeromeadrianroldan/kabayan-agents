# Task: build the full "Preloved Windows Laptop" category (UAE, 2026-12-08)

Read first: `drafts/winter-samples/BRIEF.md` (rules + Canva workflow) and look at the approved sample
`drafts/winter-samples/01-preloved-windows-laptop.jpg` (Canva design DAHdH-0S_-E, 1 page = UAE-PL-WIN-019 Lenovo ThinkPad T14, photo MAHdH1W5alY).
Also look at `drafts/brand-new-motorola/UAE-BN-MOTO-001.jpg` — a finished category built the same way.

## File
- Design: copy of DAHdH-0S_-E named `UAE – Preloved Windows Laptop – 2026-12-08 – v1`, 40 pages, one product per page in the order of `table.md` (this folder).
- Keep everything from the sample: background MAHdHyjpWyQ, ribbon "❄ WINTER KABAYAN DEALS ❄", PRELOVED pill, "FREE MOUSE + LAPTOP BAG" pill, price card, tabby/tamara row, month boxes, address + WhatsApp pills. Only change title, the 4 spec rows, prices and photo.
- Page 19 = exactly the approved sample — leave it as it is.

## Texts (exact — never change numbers)
Use `table.md`. Formats exactly as on the sample:
- Title: two lines like the sample when needed ("LENOVO" / "THINKPAD T14", i.e. brand on line 1, model on line 2). Long models (e.g. "ELITEBOOK X360 1030 G3", "LATITUDE 7430 2-IN-1") may reduce font so each line fits inside the left column (must not run under the laptop photo); never 3 lines.
- Spec rows (icons as sample): chip row, "8GB RAM", "256GB SSD", 4th row text from the table ("Non-Touch • Ready for Work & Study" / "Touch • Ready for Work & Study" / "Ready for Work & Study"). The 4th row wraps on 2 lines like the sample; one-line "Ready for Work & Study" is fine — keep it vertically centred on its icon.
- Price card: struck "AED 549" (strikethrough), pill "SAVE AED 50", "CASH PRICE  AED 499". Months "AED 137" / "4 months" (thousands with comma).
- Never add specs not in the table (no screen size, colour, OS version, battery).

## Photos (official only — see BRIEF.md)
- Official manufacturer images only: Lenovo PSREF (psref.lenovo.com), Dell (dell.com product/support pages, i.dell.com), HP (support.hp.com / hp.com / ssl-product-images.www8-hp.com), Microsoft, Acer. Upload → remove-background → use. The sample photo is a front-angle open laptop; prefer the same kind of view (open, 3/4 front, screen visible).
- Same model = same photo (e.g. Latitude 5400 p8 + p11, 5490 p7 + p12, 840 G5 p14 + p16, 845 G7 p18 + p20, T14 p19/21/31 reuse MAHdH1W5alY — T14 Intel Gen 1 looks the same as the AMD one, Firefly 14 G7 p26 + p27).
- Unclear models — DO NOT guess a photo: p15 "ACER SPIN", p17 "ACER SPIN 2-IN-1", p30 "MICROSOFT SURFACE". Build these pages fully (texts/prices) but keep the photo slot with the sample T14 photo and report "Needs check — photo placeholder" so the owner can tell us the exact model.
- **Same visual size on every page** (owner rule): every laptop as big as on the sample (frame about 500–540 wide, right side, same position), never covering the title, specs, pills or price card. Never crop the product.
- Resize image frames ONLY with `resize({..., preserve_aspect_ratio:true})` — without it the photo crops.
- `describe_page()` element ids already include the page prefix — don't add it again.

## Finish
- Check every page thumbnail: numbers exactly as the table, nothing overlaps, title lines fit, contrast OK.
- Save often (Canva sessions expire): commit after every ~5 pages; `commit_despite_warnings:true` only after checking (template layering warnings are normal).
- Export JPG quality 95 pro, save as `D:/Claude/Kabayan Agents/drafts/preloved-windows-laptop/UAE-PL-WIN-001.jpg` … `-040.jpg` (curl). Read a few back.
- Do NOT edit memory files, Sheets, Drive, git.
- Report: design id + title, page ids in order, every photo media id (original + cut-out), source URL, and anything needing the owner's check.
