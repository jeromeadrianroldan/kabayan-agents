# Winter sample brief (UAE, 2026-12-08) — for Designer sub-agents

Country: **UAE** only (AED, KabayanDeals UAE logo, address "M01 Hadi Plaza Building, Al Rigga", phone already on the layouts — keep them as they are).
Owner approved the winter direction on samples 01 and 02 (in this folder — look at both JPGs first).

## Rules (owner, must follow)
- Work only in a COPY of the layout design (`copy-design` with `page_numbers:[1]`). Never edit the owner's original file.
- Rename the copy: `UAE – <Category> – WINTER sample – 2026-12-08` (`update_title`).
- Keep the layout (positions, card shapes, logos, address bar). Change: background, colour theme, ribbon/badge text, product, texts.
- Winter only: snow, ice, frost, snowflakes, pine silhouettes, aurora. **No Christmas** items (no ornaments, gifts, Santa, red/gold Christmas words). Replace any "CHRISTMAS" wording with "❄ WINTER DEAL ❄" / "❄ WINTER KABAYAN DEALS ❄".
- No warranty wording anywhere (remove "WITH WARRANTY" etc.).
- Show the condition: "BRAND NEW" or "PRELOVED" on the badge/pill.
- Prices: use EXACTLY the numbers given in your task. Struck price as "WAS <struck> AED" (strikethrough) and "SAVE <save> AED". Combo Deals: NO struck price and NO save.
- Cash-only categories: remove the installment row (month boxes + "0% DOWNPAYMENT" + tabby/tamara logos) and fill the space sensibly (e.g. move the price card down or enlarge the product).
- Never invent specs. Only use the specs given in your task.
- Contrast: normal text ≥ 4.5:1, big text ≥ 3:1. Light theme → navy `#0b1f4d` text; dark theme → white text. White text on pills only if the pill is dark (`#0369a1`, `#0e7490`, `#1d4ed8`, `#0b1f4d`). Light-blue `#7dd3fc` pill → navy text.
- AI backgrounds: no text, no prices, no phone numbers, no products, no logos, no podium.

## Background (Canva `generate-image`, aspectRatio SQUARE_1_1)
Prompt formula: "Square 1:1 product advertising backdrop, <light|dark> winter stage. <palette>. <winter side elements> only on the far left and right edges, gentle falling snowflakes, glossy reflective floor. Large empty clean centre for a product. No podium, no text, no logos, no products, no people, no Christmas items."
Poll `get-generate-image-job` until SUCCESS. Max 3 tries. Apply with `set_background({page_id, media_id})`.

## Product photo
- Official manufacturer image only (brand website / press site / Apple / Samsung / Google store CDN). Find it with WebSearch and/or the built-in browser (`mcp__Claude_Browser__*`; `javascript_tool` can list `img` srcs on a product page).
- `upload-asset-from-url` → `remove-background` → use the cut-out media id with `update_fill({locator_id, asset_type:"image", asset_id, alt_text})` on the layout's existing product image element, then `resize`/`move` it so the whole product shows big and uncropped in the product area.
- If the layout's existing design already contains a suitable photo of the same product (e.g. Combo Deals / China phones), you may reuse that media id.

## Canva editing workflow (what worked on samples 01–02)
1. `read-design` with `open_transaction:true`, `filter.fields:["design_content","thumbnails"]` → get element ids (output is large; that is fine).
2. ONE `edit-design-v2` call (`finalize:"keep_open"`) with all edits: `update_title`, `set_background`, `update_fill`, `resize`, `move`, `replace_text` (use `max_lines:1` for single-line texts), `format_text` (colour), `recolor` (shape fills), `update_stroke_properties` (borders), `remove`.
3. Look at the returned thumbnail carefully (text fits, nothing cropped, contrast ok). Layout warnings are mostly the template's intentional layering (text on cards) — fix any REAL problem (text wrapping wrongly, overflow, product covering text) with one more keep_open call.
4. `edit-design-v2` with `finalize:"commit"`, `commit_despite_warnings:true` (only after you checked the thumbnail).
5. `export-design` `{type:"jpg", quality:95, export_quality:"pro"}` and download it with curl (Bash) to `D:/Claude/Kabayan Agents/drafts/winter-samples/<NN>-<slug>.jpg`.

Do NOT edit any memory/ files, do NOT touch Google Sheets/Drive, do NOT commit or push. Just build, export, and report.

## Report back (short)
For each sample: design id + title, page id, background media id, product photo media ids (original + cut-out) and source URL, colours used, the exported JPG path, and anything that needs the owner's check.
