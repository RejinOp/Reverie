# 2.4 cumulative additions

See ROADMAP.md for the phase-by-phase completion matrix. Six mapped Story Config fields now edit the same Megumin profile directly. Other native features remain accessible through the original renderers with the unified tool directory/switcher. New installation checks, continuity review, selective backup, recovery history, scope-aware conflict resolution and profile comparison do not remove previous features.

# 2.1 beta integration note

All controls in the 2.0 mapping below remain available. The shared fields length, culture, pace, friction, difficulty and POV now expose a scoped instruction source on their Reverie cards. One recognized field is emitted from either Reverie or the native configuration, not both; custom multiline engine rules remain with the engine. Native tools are always visible and open contextually in the Reverie shell. The record views are filters over the existing Cast group, not additional model blocks. The payload audit lists actual effective Reverie choices and estimates after the hook. No provider-level semantic deduplication is claimed.

# Megumin 11.5 × Reverie integration map

## Source-based inventory

This map refers to the original Megumin 11.5 source bundled in this repository, not a recreation based on screenshots. The upstream engine has distinct preset templates, a runtime slot registry, event-driven workers, per-chat state, native tools and display renderers. The merged build retains those components. The two systems' storage keys have deliberately not been renamed.

| Megumin tab ID | Native capability | Reverie destination | Runtime / owner |
| --- | --- | --- | --- |
| setup | Upstream tested model loadouts; configuration recommendations and applying settings | Overview → Connection & sampling | `src/features/modelsetup/ui.js`, `loadouts.js`; native owner |
| preset | Engine generations, thinking templates and cap, custom engines, enhanced dialogue, Story Config, reasoning preferences | Overview → Engine, preset & thinking | `src/ui/tabs/coreAndCot.js`, `data/modes/`, `data/cot/`, `src/features/storyconfig/`; native engine with Reverie explicit overlap resolver |
| persona | Personality options and legacy persona toggles | Characters → Persona mechanics | `src/ui/tabs/personality.js`, `data/personalities.js`; native owner |
| npc | Automatic NPC dossiers, custom fields, updates, portraits and identity review | Characters → NPC bank | `src/features/npc/`; native bank plus Reverie alias/record bridge |
| addons | Gameplay add-ons, pronouns, language, onomatopoeia and legacy reply controls | Dialogue → Language, pronouns & rules | `src/ui/tabs/globalAndBlocks.js`, `data/addons.js`; native owner; English output in this build |
| style | Prose style library/editor, custom styles, rule and dialogue ratio | Writing → Native prose & style templates | `src/features/storyconfig/ui.js`, `data/styleTemplates.js`; native with Reverie writing overrides |
| banlist | Built-in, dynamic and user editable phrase bans and scan request | Writing → Repeated phrase bans | `src/features/banlist/ui.js`, `src/prompts/banList.js`; native owner |
| world | Current scene and state fields; physical continuity, location/time/cast; state merge and edits | Story & World → World-state fields | `src/state/`, `src/features/worldstate/`; native verified scene facts |
| director | Plan generation, current direction, evolving directives and manual edits | Story & World → Story director | `src/features/storyplan/ui.js`, `src/prompts/storyPlan.js`; native director remains separate from narrative preference |
| notebook | Author secrets, hidden clues and reveal scheduling | Continuity → Hidden truth & clues | `src/features/notebook/`, `src/prompts/notebook.js`; native author notebook is not the same as the private Reverie ledger |
| memory | Summarization, memory vault, keyword and vector retrieval, budgets | Continuity → Memory & retrieval | `src/features/memory/`, `src/prompts/memoryCore.js`; native long-context retrieval |
| blocks | Enabled block membership and order, stat/custom field definitions, visibility and per-block treatment | Blocks → Native block definitions & order | `src/features/blocks/`, `src/blocks/`; one envelope, actual native registry |
| sidepanel | Tracker placement, dock/present bar, display settings | Blocks → Tracker placement | `src/sidepanel/`, `src/ui/tabs/sidePanelTab.js`; mobile Reverie cards additionally have independent fallback |
| images | ComfyUI and image engines, scene prompts, automatic/manual jobs and retry | Extra → Budget & Engine Tools → Scene images & ComfyUI | `src/features/imagegen/`, `src/prompts/imageGen*.js`; native owner |
| chomusuke | Background model, per-task routing and status | Extra → Budget & Engine Tools → Background model | `src/ui/tabs/chomusuke.js`, `src/engine/tasks.js`, `workerRequest.js`, `workerSend.js`, `bgPrompts*.js`; native owner |
| settings | Shared scope, power, diagnostics, global preferences and developer controls | Extra → Budget & Engine Tools → Engine settings | `src/ui/tabs/globalSettings.js`, `src/ui/devmode.js`, `src/core/`; native owner |

Relationships is purpose-built in Reverie: relationship focus, pace, dimensions, emotions, conflict, attachment and character alignment. The actual native Bonds fields live in Blocks and their records are linked to characters rather than replaced with a second numerical stat system. Profiles is Reverie's shared preset library; it does not overwrite the native model's API settings.

## What is actually sent

1. The Chat Completion preset defines message ordering, bookends and placeholder anchors. It is not the full prompt.
2. Native generation events select the correct request type. Background utilities build their own messages; the story path reads the loaded profile, retrieves relevant memory, creates the base dictionary and expands slots.
3. The paired Reverie prompt uses explicit `rv10_*` frames around the native anchors. An otherwise unchanged V11 preset can be framed at these same exact anchors. The bridge runs after replacement, once, before the native final preview and portrait conversion. Quiet, impersonation, dry tests and native background requests are excluded from added story instructions.
4. Reverie resolves current Global → Character → Chat → Scene → Next Reply preferences (including profile defaults and any migrated foundation). It renders selected choices, family guidance and custom instructions. Auto overlap priority preserves native preferences unless Reverie has an explicit override in a supported overlap.
5. Native block rules are emitted in their normal slots, and V11's turn notes carry a single `<Blocks>` skeleton. Reverie appends its Integrated group templates to that skeleton or constructs a skeleton when none exists. The native record ownership instruction avoids repeating World State, Bonds, Character Sheet, Author Notebook and Story Tracker fields. This is instruction-level coordination, not a hard model-output guarantee.
6. Original native handlers still read responses and can run Chomusuke tasks. Reverie reads raw RV tags from the same messages and stores local edits per reply/swipe. Visual cards are not separate model requests. Group fields and alias decisions persist in their original namespaces.

## Record ownership

| Native functionality | Reverie complement |
| --- | --- |
| World State / World Update | World & Timeline: consequence links, independent activity and narrative details not in native state |
| Bonds / Character Sheet | Cast & Relationships: qualitative motives, perceptions, earned change, distinct relationships; never a duplicate numerical meter |
| NPC Dossier / NPC Update | Canonical cast identity, aliases and narrative observations; native NPC Bank retains dossiers |
| Story Tracker / Director | Knowledge & Open Threads: evidence, who knows what, unresolved commitments; not a duplicate director plan |
| Author Notebook | Private Notebook: additional user-established restricted information; do not copy author secrets |
| Dice, Choices, custom blocks, Inner Chatter | Native feature retained with native rule logic, rendering and settings |

Mobile fallback intentionally prioritizes visibility over embedding. Existing RV records can be displayed even if no native master card is shown.

## Detail levels and tokens

Instruction depth has seven levels. The extended selected instructions are row-specific rather than arbitrary filler. In a simulated starter-profile fixture with Morally gray, Obsession and Dead Dove selected, the same heuristic produced the following guidance-only estimates. These exclude the native prompt, tracker skeletons, lore, history and provider wrappers.

| Depth | 1.2.0 | 2.0 beta |
| --- | ---: | ---: |
| Minimal | 761 | 761 |
| Compact | 888 | 997 |
| Balanced | 1,022 | 1,245 |
| Detailed | 1,707 | 2,065 |
| Comprehensive | 2,589 | 3,096 |
| Exhaustive | 3,054 | 3,666 |
| Experimental | 3,519 | 4,379 |

The heuristic estimates text length in tokens; model tokenizers differ. Token size is a diagnostic, not an artificial requirement. Control native sampling via native setup; choose broad writing behavior via Reverie. Neither a model name nor a selected loadout proves what a particular provider will send or how well its model follows directions.

## Remaining integration work

- Field-by-field inlining of native controls into one set of Reverie accordions is a later UI migration. This beta integrates the runtime and launcher, and contextually routes every native tab. It does not claim identical scope behavior between both engines: original native tab sharing and Reverie scoped layers remain separate.
- Live validation on a current SillyTavern server with both new and historical chats, actual mobile browser layouts, a real connection-manager model, provider behavior, native image service and side-model workers.
- Review actual prompt captures when specific native and Reverie controls overlap. Auto resolves known overlaps; it cannot semantically detect every pair of arbitrary custom prompt edits.
- Native code, custom user data, and the model may still create overlapping or inconsistent facts. Do not silently delete/merge uncertain identities. Review and explicitly approve duplicates.

## Runtime source inventory


### src/core (14 files)

- `src/core/activeRequests.js`
- `src/core/constants.js`
- `src/core/engines.js`
- `src/core/keys.js`
- `src/core/lore.js`
- `src/core/migrations.js`
- `src/core/power.js`
- `src/core/profile.js`
- `src/core/refreshHooks.js`
- `src/core/sharedFragments.js`
- `src/core/state.js`
- `src/core/sync.js`
- `src/core/syncKeys.js`
- `src/core/tokens.js`

### src/engine (15 files)

- `src/engine/bgPrompts.js`
- `src/engine/bgPromptsCore.js`
- `src/engine/buildBaseDict.js`
- `src/engine/caretWords.js`
- `src/engine/chatText.js`
- `src/engine/chomusukeNotice.js`
- `src/engine/chomusukeStatus.js`
- `src/engine/hideBlocks.js`
- `src/engine/injection.js`
- `src/engine/presetSections.js`
- `src/engine/promptPreview.js`
- `src/engine/tasks.js`
- `src/engine/thinkingNudge.js`
- `src/engine/workerRequest.js`
- `src/engine/workerSend.js`

### src/prompts (16 files)

- `src/prompts/banList.js`
- `src/prompts/customBlocks.js`
- `src/prompts/defaults.js`
- `src/prompts/edits.js`
- `src/prompts/imageGen.js`
- `src/prompts/imageGenV2.js`
- `src/prompts/index.js`
- `src/prompts/meguminEngine.js`
- `src/prompts/memoryCore.js`
- `src/prompts/notebook.js`
- `src/prompts/npcBank.js`
- `src/prompts/presetFrame.js`
- `src/prompts/scene.js`
- `src/prompts/storage.js`
- `src/prompts/storyPlan.js`
- `src/prompts/v11Rules.js`

### src/features (55 files)

- `src/features/banlist/ui.js`
- `src/features/blocks/chat.js`
- `src/features/blocks/chomusukeIndicator.js`
- `src/features/blocks/customEditor.js`
- `src/features/blocks/registry.js`
- `src/features/blocks/ui.js`
- `src/features/blocks/worker.js`
- `src/features/bonds/editor.js`
- `src/features/bonds/overview.js`
- `src/features/imagegen/auto.js`
- `src/features/imagegen/backend.js`
- `src/features/imagegen/classic/prompt.js`
- `src/features/imagegen/classic/ui.js`
- `src/features/imagegen/combinedTurn.js`
- `src/features/imagegen/comfy.js`
- `src/features/imagegen/comfyProgress.js`
- `src/features/imagegen/comfyUrl.js`
- `src/features/imagegen/engineChoice.js`
- `src/features/imagegen/index.js`
- `src/features/imagegen/page.js`
- `src/features/imagegen/pages/generator.js`
- `src/features/imagegen/pages/whenHow.js`
- `src/features/imagegen/qualityPrefix.js`
- `src/features/imagegen/slot.js`
- `src/features/imagegen/v2/cast.js`
- `src/features/imagegen/v2/characters.js`
- `src/features/imagegen/v2/index.js`
- `src/features/imagegen/v2/lookParts.js`
- `src/features/imagegen/v2/looks.js`
- `src/features/imagegen/v2/looksCore.js`
- `src/features/imagegen/v2/prompt.js`
- `src/features/imagegen/v2/regions.js`
- `src/features/imagegen/v2/resolve.js`
- `src/features/imagegen/v2/waitFor.js`
- `src/features/memory/index.js`
- `src/features/memory/keywords.js`
- `src/features/memory/vectordb.js`
- `src/features/modelsetup/loadouts.js`
- `src/features/modelsetup/ui.js`
- `src/features/notebook/card.js`
- `src/features/notebook/ui.js`
- `src/features/notebook/worker.js`
- `src/features/npc/data.js`
- `src/features/npc/fields.js`
- `src/features/npc/newCard.js`
- `src/features/npc/pfp.js`
- `src/features/npc/ui.js`
- `src/features/npc/updateCard.js`
- `src/features/npc/updates.js`
- `src/features/storyconfig/config.js`
- `src/features/storyconfig/ui.js`
- `src/features/storyplan/ui.js`
- `src/features/worldstate/card.js`
- `src/features/worldstate/editor.js`
- `src/features/worldstate/ui.js`

### src/state (22 files)

- `src/state/index.js`
- `src/state/modules/custom/index.js`
- `src/state/modules/custom/model.js`
- `src/state/modules/custom/parse.js`
- `src/state/modules/custom/render.js`
- `src/state/modules/notebook/index.js`
- `src/state/modules/notebook/model.js`
- `src/state/modules/notebook/parse.js`
- `src/state/modules/notebook/render.js`
- `src/state/modules/notebook/worker.js`
- `src/state/modules/stats/index.js`
- `src/state/modules/stats/model.js`
- `src/state/modules/stats/parse.js`
- `src/state/modules/stats/render.js`
- `src/state/modules/stats/worker.js`
- `src/state/modules/world/index.js`
- `src/state/modules/world/model.js`
- `src/state/modules/world/parse.js`
- `src/state/modules/world/render.js`
- `src/state/names.js`
- `src/state/scene.js`
- `src/state/store.js`

### src/blocks (3 files)

- `src/blocks/render.js`
- `src/blocks/text.js`
- `src/blocks/treatments.js`

### src/sidepanel (7 files)

- `src/sidepanel/chrome.js`
- `src/sidepanel/dom.js`
- `src/sidepanel/panel.js`
- `src/sidepanel/parsers.js`
- `src/sidepanel/presentBar.js`
- `src/sidepanel/sections.js`
- `src/sidepanel/styles.css`

### src/ui (17 files)

- `src/ui/checklist.js`
- `src/ui/checklistCore.js`
- `src/ui/chomusukeLine.js`
- `src/ui/controls.js`
- `src/ui/devmode.js`
- `src/ui/launcher.js`
- `src/ui/modelGuide.js`
- `src/ui/progress.js`
- `src/ui/promptEditor.js`
- `src/ui/tabList.js`
- `src/ui/tabs.js`
- `src/ui/tabs/chomusuke.js`
- `src/ui/tabs/coreAndCot.js`
- `src/ui/tabs/globalAndBlocks.js`
- `src/ui/tabs/globalSettings.js`
- `src/ui/tabs/personality.js`
- `src/ui/tabs/sidePanelTab.js`

### src/utils (4 files)

- `src/utils/dice.js`
- `src/utils/download.js`
- `src/utils/html.js`
- `src/utils/regex.js`

### data (28 files)

- `data/addons.js`
- `data/blocks.js`
- `data/cot/index.js`
- `data/cot/legacy.js`
- `data/cot/v10.js`
- `data/cot/v11.js`
- `data/cot/v11taina.js`
- `data/cot/v7.js`
- `data/cot/v8.js`
- `data/cot/v9.js`
- `data/database.js`
- `data/directStyles.js`
- `data/image_data.js`
- `data/modes/index.js`
- `data/modes/legacy.js`
- `data/modes/v10.js`
- `data/modes/v11.js`
- `data/modes/v11taina.js`
- `data/modes/v7.js`
- `data/modes/v8.js`
- `data/modes/v9.js`
- `data/personalities.js`
- `data/skeleton.js`
- `data/skeletonV10.js`
- `data/slots.js`
- `data/styleTemplates.js`
- `data/styles.js`
- `data/toggles.js`

## Native slot triggers

- `[[content]]` — Content Rules (`contentRules`)
- `[[reminder_checks]]` — This Preset's Final Checks (`reminderChecks`)
- `[[COT]]` — Chain of Thought (`cot`)
- `[[prefill]]` — Prefill (`prefill`)
- `[[THINK]]` — Thinking Tags (`think`)
- `[[death]]` — Death System (`death`)
- `[[combat]]` — Combat System (`combat`)
- `[[html]]` — Immersive HTML (`html`)
- `[[dice]]` — Dice (`dice`)
- `[[user]]` — Never Write For {{user}} (`userControl`)
- `[[final_checks]]` — Final Checks (`finalChecks`)
- `[[Direct]]` — Direct Language (`direct`)
- `[[COLOR]]` — Dialogue Colours (`dialogueColor`)
- `[[onomato]]` — Onomatopoeia (`onomato`)
- `[[DNRATIO]]` — Dialogue / Narration Ratio (`dnratio`)
- `[[banlist]]` — Ban List (your additions) (`banlist`)
- `[[banlist_builtin]]` — Ban List (built-in) (`banlistBuiltIn`)
- `[[formatting_rules]]` — Formatting Rules (`formattingRules`)
- `[[MVU]]` — MVU Variables (`mvu`)
- `[[Language]]` — Language Rule (`language`)
- `[[pronouns]]` — Your Pronouns (`pronouns`)
- `[[count]]` — Word Count (`count`)


## 2.2 beta additions

- Moral Alignment (row 71) and Relationship Conduct (row 74) are separate axes. The migration moves legacy Green flag, Red flag and Black flag selections from row 71 to row 74 in chat layers and profiles; other moral selections remain on row 71.
- Character identity review now uses conservative scored matching: full/short names, reordered name components, first initials with matching surnames and one-character spelling variants. Scores are review hints, not probabilities or proof. The user must explicitly confirm or keep names separate.
- Character page includes a manual Reverie alias manager and per-character moral alignment, relationship conduct and attachment overrides. Manual aliases normalize Reverie records only; native Megumin world-state merging still uses the native review flow.
- Prompt Inspector audits Reverie's own generated text, active scopes, known preference conflicts and exact duplicate lines. It also reports the native hook and optional one-turn capture. It explicitly does not claim visibility into provider-injected prompts or provider-side transformations.
- Data Management exports/imports the Reverie settings object and creates a local recovery point before import. Chat messages, native Megumin settings and local image backgrounds are not part of this backup.
- Model Setup explains the detected model/provider and confidence basis. Auto detection remains a heuristic; it does not measure quality or alter the connected model.
