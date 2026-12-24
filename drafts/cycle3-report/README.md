# Cycle 3 approval report (UAE) — built 2026-12-24

Page: https://claude.ai/artifact/HHvESJVjyL8djFhj8KeEgB (private to owner; slug 83eeec8e-e547-4adb-a142-85a6fcc1127c)
- Answers: db collection `decisions`, doc id = post ID (`uae-c3-01` … `uae-c3-156`), fields `answer` (approve/edit/reject), `comment`, `at`.
  Rule: everyone who can open reads; only owner/Editors write.
- Read with db_list (slug above, collection decisions).
- Build: index.html = template.html with `__DATA__` replaced by {posts, captions} (posts.json, captions.json; `<` escaped).
  Albums + exact pages: drafts/cycle3-albums.js. Thumbnails = first 4 pages per album, Canva thumbnails → JPEG (t/<CanvaID>_p<N>.jpg in the artifact, not in git).
