# Reverie 0.9.0

SillyTavern Chat Completion companion for Megumin Suite 11.5, V11. Use the paired 0.9.0 JSON preset. Back up the previous extension, profiles, settings and chat before testing. This package keeps the 0.8 settings namespace and migrates existing per-chat notes into the chat layer on save. Keep your old export for rollback.

## Install

Keep Megumin Suite in its standard Megumin-Suite extension folder. Install this directory as Reverie, or put its four files at the root of your own extension repository. Update the existing installation in place and reload. Do not load two copies. Import Reverie-0.9.0.json as a Chat Completion preset and enable the five preset-scoped RV9 regex scripts. Select V11 and set your main language in Megumin. Disable Gemini JB to prevent upstream caret stripping.

The extension adds writing guidance only to supported story turns with this version's slot markers. Unmodified V11, older Reverie presets and utility generations do not receive the new guidance. Keep both extensions active when using the new preset. If the marker frame survives or unresolved slots appear, check the versions and reload before sending more turns. When the panel is paused, preset-level instructions and Megumin still operate.

## How it works

The extension listens after Megumin expands its V11 slots. A dedicated config frame restricts field resolution to the preset settings message. The 0.9 compiler separates character constraints from turn directions by row id. It merges integrated trackers with the native skeleton and uses a temporary, non-generating registry entry for each renderer. It does not patch Megumin source or write to its profiles. Its standard launcher can be opened directly or hidden through Link bubble. Unlink restores it.

Auto prioritizes custom Megumin values. Explicit Reverie choices replace stock flexible length and steady pace. Megumin and Reverie are optional preference modes. The five mapped controls are response length, culture, time progression, event frequency and challenge. The model selector only changes guidance. Sampling is stored in the imported JSON. Adjust the context and output limits to your provider.

Use Inspect for a preview, field decisions and the last hook report. The report summarizes the hook, not the final provider request. Token estimates are heuristic. Display-only cards do not add instructions. Integrated cards use space in the same request and reply. On Demand requests use a selected connection after confirmation and can incur charges. Other extensions may have background jobs. The Secrets switch excludes previous Secrets rows from Reverie's own carry-over by default. The raw chat, cards, provider context and other memory systems may still contain those facts.

## Compatibility and tests

Local validation used Chromium, JavaScript regex tests, selected Megumin 11.5 modules and a simulated SillyTavern context. The slot dictionary, connection service and host events used test fixtures. No live model or paid router tests were run. Changes to Megumin's internal registry, launcher or event order can require an integration update. The Arabic guide lists checks and examples.

## Attribution

The paired JSON adapts Megumin Suite V11 Universal by KazumaONIISAN, Arif-salah, with changes to the prompt frame, writing instructions, settings and regex. The Megumin source snapshot used for compatibility was 99a3a6d87c4033e68730cfae5ff524260d00fb99. This package does not bundle the original extension.

- [Megumin Suite](https://github.com/Arif-salah/Megumin-Suite)
- [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)

Retain attribution and observe the non-commercial terms for the adapted material.
