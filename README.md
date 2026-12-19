# Reverie 1.2.0 — Refinement Update

Independent SillyTavern companion for Megumin Suite 11.5. This package includes a paired Chat Completion preset, the extension source and local regression checks. The original Megumin extension is still required for native integration.

## Install or update

1. Back up the existing Reverie folder, chat metadata and presets. Keep Megumin installed and enabled.
2. GitHub package: extract the ZIP and upload its contents to the Reverie repository root. The manifest, index and panel must be at the root. Update Reverie in SillyTavern's extension manager and reload.
3. Manual installation (Chat package): copy the extracted Reverie folder into SillyTavern/public/scripts/extensions/third-party/ or replace the files in the existing Reverie installation. Avoid duplicate installations.
4. Import Presets/Reverie-1.2.0.json from the GitHub package, or the top-level JSON from the Chat package, under Chat Completion presets. Select the new preset. Do not enable multiple copies of Reverie's preset regexes globally.
5. Open Reverie, select a model family and optionally a story foundation. Verify Megumin integration in Prompt Inspector using one-turn capture.

## What's new

- One interface; no standalone Studio. Its controls now live in Characters, Dialogue, Writing, Relationships, Story & World and Token Budget. Closely related controls share canonical IDs and prompt rules. Seven instruction depths remain available. Automatic token pruning is disabled unless a nonzero optional budget is set.
- Optional foundations inherit beneath manual choices. Selecting the same foundation again clears only the foundation selection. Older settings overwritten by 1.1 cannot be recovered automatically.
- Moral Alignment & Character Flags, Dark Attachment & Conflict, and Dark Fiction & Themes. Choices are English-language fictional writing directions, selected independently of one another. Characters maintain established motivations, knowledge, agency and consequences.
- Model cards have explicit light text colors. Model auto-detection uses conservative name/provider heuristics and supports editable family and exact-model text. It does not verify capabilities or alter provider sampling settings.
- Full-current-record State editing, restore history, legacy block readers, per-chat pause, optional character-specific directions, scene and canon entries, context-enabled record pins and memory priority. Notebook records are excluded from Reverie history and memory by default; explicit carry is optional. The model can still know facts from prior prose or independent memory systems.
- Character identity review supports first names and surnames, explicit selection, keep separate and undo. A matching Megumin World State/Bonds merge uses its native reversible entry if available.
- Preview, captured request, estimated per-section token counts and conflict/override diagnostics. The one-turn capture is taken inside SillyTavern before provider processing and preserves the captured text. It does not inspect provider-side processing.
- Mobile visual viewport sizing and one scroll container. Device testing is still required.

## Validation

Run bash tests/validate.sh in the GitHub package. The checks use Node.js with a simulated host and cover the prompt hook, editor/ledger behavior, inheritance, migration, identity matching, privacy, regexes and page markup. They do not run a real connected model or a physical phone. Retain a backup when upgrading.

## Credits

Contains adaptations for compatibility with Megumin Suite by KazumaONIISAN (https://github.com/Arif-salah/Megumin-Suite). See Megumin-License.txt (CC BY-NC 4.0). Reverie changes are identified in CHANGELOG.md.
