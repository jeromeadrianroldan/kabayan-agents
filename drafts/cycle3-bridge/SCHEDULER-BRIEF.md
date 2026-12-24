# Scheduler brief — UAE cycle 3 (156 posts, Mon 28 Dec 2026 – Sat 9 Jan 2027)

Run the **scheduler** skill (`.claude/skills/scheduler/SKILL.md`) in the cloud environment **kabayan-agents** (Meta token). Country: UAE, Page 117354351239576, Asia/Dubai.

1. `git pull`. Confirm the bridge results for `UAE_20261224-1820_schedule-cycle3-week1` and `-week2` are ok in "KabayanDeals Bridge – Done" (156 Schedule rows uae-c3-01…156, Status `Approved`). If they're missing, append them from `drafts/cycle3-bridge/*.txt`.
2. For each row uae-c3-NN: export **only the pages listed in the Part column** (1080×1080 JPG) from the row's Canva file. Pages are left out on purpose: Oppo = p9 only; Preloved iPhones skips p3/p6/p43; Speakers part 1 skips p7; Windows Laptop skips p8; Honor skips p10; Vivo = p1–6; Infinix = p1–5. Exact page lists: `drafts/cycle3-albums.js`.
3. Caption = the row's Caption, as is. Date + Time = the row's (Dubai time).
4. Read the Page's scheduled posts first. Keep ours ≥ 30 min from posts that aren't ours, and never touch those. Skip any slot less than 10 minutes ahead.
5. Write the Meta post ID + Status `Scheduled` back per row (bridge), plus a Log row. Verify a sample on Facebook (time, photo count, caption).
6. Report: scheduled count, any skipped/failed rows with the reason. Update `memory/next-steps.md` and commit to your branch.
