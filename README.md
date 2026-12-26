# MVC 0.4.0-C — Isolated Battle Controller (private development)

Replace the separate B/B.1 Battle Lab extension only. Keep MVC 0.3.0 Stable and MVE unchanged. Do not install this over the stable MVC extension. The three runtime files must be adjacent at the extension/repository root (manifest.json, index.js, battle-worker.js). Retain these documents and THIRD-PARTY-NOTICES.txt. No npm or PC is required on the mobile device.

## Mobile test
1. Update/reinstall the separate battle extension using the C archive. Fully restart TauriTavern. Open Extensions settings and find **MVC 0.4.0-C — Isolated battle controller**.
2. Tap **Start isolated battle**. The Worker validates its local asset, starts a session, and waits for a lead. No player actions occur automatically.
3. Tap **Lead: Litten (slot 1)**. It has 1/120 HP and 28/35 Scratch PP. Protect has 0 PP and must be disabled.
4. Tap **Verify stale choice rejection** (optional but recommended for verification). Expect a PASS notice, unchanged turn and HP.
5. Tap **Scratch (28 PP)**. Slot 1 should faint, and the panel should display the forced switch request. Only the healthy slot 2 is selectable.
6. Tap **Switch: Litten (slot 2)**. It should retain 120 HP and 28 Scratch PP. No PP or HP is moved from slot 1.
7. Tap **Scratch (28 PP)**, then **Scratch (27 PP)**. The guided seeded fixture ends with Player wins; slot 1 = 0 HP, 27 Scratch PP; slot 2 = 10 HP, 26 Scratch PP; opponent = 0 HP, 34 Water Gun PP.
8. Export **controller report (JSON)** and send the report and screenshot. The terminal result says no campaign changes committed.

Optional additional test: Start a fresh battle, choose lead slot 2, use voluntary switch to slot 1, verify forced switch and then cancel. A different sequence can legitimately produce a different outcome; do not call a legitimate loss a failed test.

This is a debug controller, not production gameplay; no save selection/development mode, campaign read/write, MVE provider call, AccountStorage, or narrative command API. The test state is disposable and in-memory only. An interrupted/closed session is discarded, not resumed. Do not use genuine saves or assume unsupported mechanics will work.

Coverage deliberately restricted to Litten (Blaze) and Popplio (Torrent), Scratch, Ember, Water Gun, Protect, unmodified Gen VII mechanics, explicit absence of passive/held item, initial healthy or damaged non-fainted Pokémon, null or pre-existing burn status, with fixed opponent Water Gun. Other forms, moves, ability/passive effects, statuses, held items, and unsupported forced moves fail closed. No balance decisions changed. All permanent-ID mapping and terminal readback are from the actual simulator; raw engine status, including faint markers, is debug evidence, not a persistent save update. The C transport reuses the successfully tested B.1 root worker/asset integrity approach. C host verification remains pending.
