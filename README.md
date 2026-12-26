# MVC 0.4.0-B.1 — Isolated browser simulator lab (private development)

Loading/packaging hotfix for B. The creator's iOS TauriTavern reported "Importing a module script failed" when attempting to load B. This is a generic startup error; exact cause is unconfirmed. B.1 makes the entry module self-contained and removes all nested runtime imports. It does not change the simulator, fixtures or gameplay rules.

## Installation
Replace ONLY the separate Battle Lab installation. Keep MVC 0.3.0 Stable and MVE installed unchanged. Extract the archive and place all files together at the extension/repository root, specifically manifest.json, index.js, battle-worker.js, and the included attribution. No dist folder or npm install is needed on mobile. If using a private repository, ensure it actually contains the three runtime files beside one another; replace old versions and update/reinstall the lab. Do not put them inside an extra wrapper directory. Restart the host and open the extension panel. The title should read **MVC 0.4.0-B.1 — Isolated battle lab**.

1. Tap Run isolated simulator test. The panel first checks that the local simulator file exists, matches the expected length and (where Web Crypto is available) SHA-256.
2. When the simulator starts, it verifies a B.1 handshake before issuing a fixed test case. If the host rejects a direct Worker at startup and the SHA-256 verified, it may use a standard Blob Worker with the same verified local bytes, subject to the host's permission/CSP. No permissions or security settings are changed. No simulation operation is retried after its execution starts.
3. Expect PASS — 10 checks. If it fails, expand Test details and export the JSON report; the loader section records transport, file status, integrity and errors.
4. If the EXTENSION still fails to load before the panel appears, check the repository's root filenames, version, and installation method. Send a screenshot of root files and the extension error.

No campaign saves, MVE packs, chat or account storage are accessed. The sole test data are fixed isolated fixtures. Tests remain local; no external battle service or network calls. No PC is required for the prebuilt lab.

Pinned browser simulator: @pkmn/sim 0.11.3; upstream reference: pokemon-showdown 0.11.11. The prior Windows Foundation version remains unconfirmed. Actual iOS and Windows host testing remains pending. Synthetic callbacks are not implementations of full Mega-Verse mechanics. Preserve included THIRD-PARTY-NOTICES.txt; private developmental use only.
