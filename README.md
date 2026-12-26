# MVC 0.4.0-D — Isolated persistent battle lab
Private test build. Install/replace the separate 0.4.0-C Battle Controller extension with the root files in this ZIP, including manifest.json, index.js, battle-worker.js and notices. Leave MVE and MVC 0.3.0 Stable installed; do not replace their folders. Fully restart the host.

D uses a separate AccountStorage test key. No campaign saves/chats/packs accessed. It uses the same C guided battle, with fresh validated persistent test saves. Requires host AccountStorage, Web Locks, Web Crypto and local Worker.

1. Open **MVC 0.4.0-D — Isolated persistent battle lab**.
2. Press **Prepare isolated test saves**, then **Start isolated persistent battle**. Save revision 0, independent timeline rev 0; lease acquired. Five repository lock probes run automatically and must reject without changing storage.
3. **Lead: Litten (slot 1)**, optional **Verify stale choice rejection**, **Scratch (28 PP)**, **Switch: Litten (slot 2)**, **Scratch (28 PP)**, **Scratch (27 PP)**.
4. Terminal — Player wins. Save still revision 0, lease terminal. Press **Confirm isolated battle result**. Expect PASS, save rev 1, one backup, lease none, independent revision 0. HP 0 and 10, Scratch PP 27 and 26. Automatic duplicate-commit probe rejects. Take screenshot and optionally export transaction report now.
5. Fully close and reopen the host. Press **Verify committed result after reload**. Expect PASS (save, backup, other timeline, unrelated fields, synthetic chat, duplicate commit rejection).
6. Press **Recover original isolated backup**. Expect PASS, revision 2; HP 1 and 120, Scratch PP 28 each, two backups, independent revision 0.
7. **Export transaction report (JSON)**; share report and screenshot. Then **Clean isolated test storage**. Only test storage is reset.
8. Optional but recommended interruption test: prepare new test saves, start, select lead, fully close/reopen host BEFORE battle finishes. Lease persists; no commit or new start allowed. **Discard isolated battle** explicitly releases test lease. Original rev 0 with no backups and HP 1/120 and 120/120 unchanged. Export report before cleanup.

Do not try to commit a real campaign result or use unsupported Pokemon/items/abilities. No battle resume, general battle content or new mechanical effects. If any action displays Stopped or Unavailable, share report/screenshot; do not repeatedly press commit. Actual D iOS/Windows testing pending.
