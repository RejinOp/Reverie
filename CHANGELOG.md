# 2.9.1-beta — relationship meters that hold

- Bonds: a reply that writes a made-up number beside "no change", such as 52/100 (=) for someone saved at 99, no longer replaces the saved number. The change it writes is applied to the number on file.
- Changes in square brackets, and reasons that contain brackets, are read correctly. They used to add the whole number to the meter.
- The Bonds card shows the saved number. The words, moods and reasons stay as the model wrote them.
- Earlier replies are read again once when a chat opens, so meters that were already lost come back. A number you set yourself is kept.
- Amounts such as "45 coins" in the Character Sheet are kept as written.
- No prompt text changed. The 2.8.0-beta preset is unchanged, so it does not need importing again.

# 2.9.0-beta — heavy lorebooks, off by default

- New card in Overview: Heavy lorebooks. It is off. While it is off nothing is read, changed or added, and the prompt is the same as in 2.8.2.
- Turned on, it acts only when the matched entries are larger than your World Info budget. It sends the people in the scene first, then who was named recently, your own small books and the entries that are always on. Very long entries are shortened to who the person is, how they look, what they can do and how they speak.
- The same person in two books is sent once, and so is anything already written in your persona.
- Parts about later events are left out of shortened entries. Keep them is the other choice.
- The card shows how much matched, how much was sent, and the name of every entry in the last request.
- Saved per chat, with Use for all chats. Lorebook files are never written. Entries with their own timing or activation rules are left to SillyTavern.
- The 2.8.0-beta preset is unchanged, so it does not need importing again.

Tested in SillyTavern 1.20.1 with a scripted local model and a book of 1,662 entries. Not tested with a real model. Someone who first appears in the same reply cannot be known beforehand.

# 2.8.2-beta — two blocks

- The single record is now two blocks. World State keeps the world and what World & Timeline and Knowledge tracked (ages, what each person knows). Bonds keeps feelings: its own numbers, plus Feels and Tone in place of Cast & Relationships.
- Each side merges only while its Megumin block is on, so nothing is lost when one is off. Private Notebook is no longer part of the merge.
- Sentences in the Bonds card get a full line.
- The 2.8.0-beta preset is unchanged.

# 2.8.1-beta

- Remove the added line that told the model not to invent source events. The 2.8.0-beta preset is unchanged, so it does not need importing again.

# 2.8.0-beta — closer to Megumin, one record

- Paired preset: every number and the thinking steps now match Megumin V11 (temperature 0.9, top P 0.95, context 2,000,000, response 20,000, reasoning effort high, thinking shown).
- Feelings follow Megumin's rule: a mood lasts until the story changes it, and one apology or one kind act does not reset it. Change is by degrees, in the core text, the NPC Bank and the records.
- The character sheet is the hard rule by default. Story first is still a choice in Priority.
- Removed the source-story instructions from 2.6.2. Events come from the card, the lorebook and the chat.
- One record: World State also keeps Bond, Tone, Knows and Age. Bonds, Cast, World & Timeline and Knowledge are no longer asked for while it is on. Earlier Bonds and records are handed over on the first reply. Blocks has a switch back to separate records, and they are used by themselves when World State is off or manual.
- Sound words and the ban list use Megumin's own text again. The scene bar reads World State.
- The leaked CSS scripts now only touch CSS that arrived without a style tag, which is the one case where SillyTavern shows it as text. Working sounds are left alone, in the display and in the history.

Tested in SillyTavern 1.20.1 with a scripted local model: startup, preset import, prompt, World State updates, cards and sounds, next to an unmodified Megumin install. Not tested with a real model or on a physical phone.

# 2.7.0-beta — priority, change and growth

- Overview has a Priority card. Keep both removes nothing. Reverie first removes the Megumin rule your choice disagrees with. Megumin first keeps the rule and does not send that choice. It covers nine named disagreements, lists the ones active now, can differ per setting, and saves per chat or for all chats. Saved choices are never deleted.
- When the story changes someone: Story first (default) or Card first.
- Time passing moves everyone on: age, body, skills, voice, rank, relationships.
- NPC Bank: Age, Where to Find Them, Appearance, Image Tags, Inner Circle and Personality can now be updated after time skips and lasting events. Background, Canon Lock, Sex and Orientation stay locked. Applied once to saved field lists.
- Cast & Relationships has an Age field and refreshes outdated fields after a time skip.
- New paired preset Reverie-2.7.0-beta (same prompts as 2.6.3).

# 2.6.3-beta — Megumin untouched, reactions that fit

- Megumin's engine text always reaches the model word for word. Reverie choices no longer remove or swap its lines; a chosen preference states that it wins where the two differ.
- Restore Megumin's opening message and closing line in the paired preset.
- Remove the quiet-pace and slow-feelings rules. The event, the character and the story now decide how fast, how strong and how open a reaction is. The original core text is back.
- New paired preset Reverie-2.6.3-beta.

# 2.6.2-beta — source stories move, thinking as before

- With Canon Timeline, Minor Divergence or Open Timeline (both Anime profiles), an existing manga, anime, novel or game is the running plot: its events arrive on time without being asked for, ages and abilities match the point in the timeline, and the player's actions change what they touch.
- Those stories no longer get the lines that told the model to leave scenes quiet, and keep Megumin's own tension curve. Its world-building rule now starts from the source.
- Thinking steps are off again with their original text, and the response limit is back to 4096.
- New paired preset Reverie-2.6.2-beta.

# 2.6.1-beta — living sound words

- Animated sound words loop again. The model chooses colour, size, glow, speed and one of 15 motions inline, so each sound looks different without writing CSS blocks.
- Replies that carried their own sound CSS animate again, including ones where it had leaked as text. Only text looks and motions are applied, to that reply only.
- Sound animation is an opt-in setting, so it no longer stops when the system asks for reduced motion.
- New paired preset Reverie-2.6.1-beta: the display cleanup no longer removes working style tags.

# 2.6.0-beta — one card style, characters that react

- Reverie records now use Megumin's World State design: change strip with Revert and Edit, scene chips, character cards with a mood badge. Tabs wrap instead of scrolling.
- NPC Bank: Voice can change, "Read on the PC" follows the story in both directions, and a new "With the PC" field records how a character talks to and treats the player's character. Updates are sized to the event and can be undone. Saved field lists gain this once; later edits are respected.
- Cast & Relationships has a "Tone with player" field, so the main character reacts too.
- Animated sound words use ready-made classes. The model no longer writes CSS, and the paired preset removes sound CSS that already leaked into older replies.
- Records whose first column was written as Subject=… or Location=… show the plain name, and one place no longer splits into two records.
- New paired preset Reverie-2.6.0-beta (adds the two cleanup scripts).

Tested with the simulated host and a mock chat page. Not tested with a real model.

# 2.5.0-beta — people, pace and chat looks

Writing
- Rewrite the core guidance around human-scale reactions: dislike survives one kind act, affection is not poetry, calm scenes may stay calm, and a turn ends where the moment ends.
- Remove the fixed tension curve from the bundled V11 engines while Reverie is active, and ask the thinking steps to size reactions and pace to the scene.
- Keep the engine's full "play every trait" rule when a Character Voice option is selected. Earlier builds replaced it with a weaker line.
- Tune the short per-family model notes to each family's usual habits.
- New paired preset Reverie-2.5.0-beta: thinking steps on (can be turned off in the preset), response limit 8192.

Characters and ban list
- The NPC Bank Voice field is now a short voice card: usual, says, never says, angry, at ease, dodges, sample. Customized Voice fields are left alone.
- The manual ban scan looks for repeated openings, endings, gestures, sentence shapes and oversized reactions, ignores a character's own catchphrases, and no longer breaks rules that contain a hyphen.

Story records
- Shorter, plainer instructions and fewer default fields. Edited instructions and fields are kept; untouched saved copies of the old defaults follow the new text.
- Records are compact chips under the reply; actions moved to a menu. Contents are built when opened, only changed replies are redrawn, and nothing is redrawn while a reply streams.
- A scene bar shows place, time, weather and who is present when World & Timeline is on.

Chat looks
- Reverie, Novel, Messages, RPG, Anime and Off, saved per chat or for all chats. Display only, no added tokens. See chat-themes.css.

Settings
- Merge three duplicate categories: Narrative distance into Narrator, Narrative focus into Social dynamics, Emotion on page into Character Insight. Saved choices, profiles, custom options and prompt edits move with them.
- Say so when Arabic text is removed from an English-only instruction. Fix clipped depth menus and the stale version label.
- Older presets moved to Presets/Legacy.

Tested with the simulated host and a mock chat page in a browser. Not tested in a live SillyTavern, with a real model, or on a physical phone.

# 2.4.2-beta — Prompt integration fix

- Fix the false nested-Blocks detection caused by the standard Megumin V11 prose heading naming the tag before the actual envelope.
- Preserve a single shared native envelope, reject genuinely ambiguous or malformed structural delimiters, validate unique paired Reverie templates, and verify that the assembled turn contains the requested output tags before committing the prompt.
- Report specific rejection reasons, verified tag names and, when available, record verification in SillyTavern's later settings hook. No claim that the upstream provider received or complied with the prompt.
- Recognize native World_Update and Notebook/Notebook_Update when assigning record ownership, avoiding overlapping tracker instructions.
- Keep the 2.4.1 mobile display changes and the exact existing preset and regex files. No chat migration, automatic regeneration, or profile reset.
- Regression tests use the bundled V11 header and skeleton functions, the actual paired preset's turn text, and all four real panel-generated templates. Live provider and physical-device testing remain pending.

# 2.4.1-beta — Mobile record display hotfix

- Separate historical record selection from the hidden settings iframe and the native registry. Use chat metadata, migrated legacy settings, original tagged replies and local edits; no changes to saved data or generation modes.
- Eagerly initialize the settings iframe without showing it. Re-sync the current chat before prompt compilation if necessary.
- Render standalone cards inside the message body on narrow or touch-primary displays, including landscape. Observe chat replacement, external message redraws, card removal and viewport/resume events. Native raw-tail scanning skips independently rendered Reverie cards.
- Add local Block display diagnostics and an explicit Rebuild chat cards action. Distinguish absent records, Off/Display Only, Bubble-only placement, engine loading and mounted cards.
- Preserve the existing 2.4.0-beta paired preset and all regex scripts. This is an extension-only update.
- Simulated mobile DOM regression tests exercise actual mounting, rebuilding, grouped records, legacy settings and private notebook gating. Physical mobile and live provider validation remain pending.

# 2.4.0-beta — cumulative roadmap update

- Add read-only installation checks for duplicate launchers, native integration, bootstrap, active preset anchors and accessible preset regex definitions. Missing host information is explicitly unverified.
- Add direct editing of six shared Story Config fields using original native definitions, normalization, save and sync. The user can choose the Engine setting as the source of the overlapping Reverie preference. Other native tools remain intact, searchable and switchable through a common header with dirty-editor protection.
- Make standalone mobile records independent of native renderer refresh; preserve expanded non-private record groups across repaints; correct viewport-relative launcher coordinates and contrast.
- Add next-reply conflict review with scope labels and a targeted one-reply resolution. Equal-scope independent choices remain active and flagged; more-specific scopes take precedence without deleting saved lower-scope choices.
- Add continuity review for current non-private records, recent changes, reply provenance, knowledge, threads and conservative consistency checks. Review hints do not claim semantic truth or run an extra model.
- Add validated selective backup import, shared-only export, per-chat local recovery history (up to five snapshots), profile comparison including notes and instruction ownership, and a non-mutating depth impact preview.
- Retain the paired preset unchanged except its display/version name. Preserve the regex IDs, previous presets, custom options, all seven depth levels, roleplay controls, upstream runtime, license and native storage identity.
- Beta validation: simulated-host tests and static import/syntax checks. Live provider, physical mobile and full historical data migration remain pending.

# 2.2.0-beta — prompt intelligence, identity and recovery

- Separate moral alignment from relationship conduct. Existing Green/Red/Black flag selections migrate to the new Relationship Conduct row without losing choices.
- Add conservative character-name matching for reordered names, short/full names, initials with matching surnames and one-character spelling variants. Show match reasons and rule-based scores; never merge automatically.
- Add a Character Identity & Aliases manager for reviewing, adding and removing confirmed Reverie aliases. Add independent per-character overrides for moral alignment, relationship conduct and attachment patterns.
- Fix manual alias persistence so the panel's saved aliases are not shadowed by an older chat-metadata object.
- Expand Prompt Inspector with an assembly map, scoped active preferences, exact duplicate-line checks, native hook diagnostics and explicit provider-visibility limits.
- Add full Reverie settings backup/import, automatic pre-import recovery point, manual recovery point bound to the active chat, and integration health checks. Native Megumin settings, chat history and local background images remain separate.
- Show model-detection evidence and confidence in Model Setup; classification remains a name/provider heuristic, not a capability benchmark.
- Keep Megumin's native engine, renderers, event workers, storage identity and native settings as the runtime source of truth. Reverie remains the unified control shell rather than cloning native controls.
- Add mobile-aware styling for the new identity, prompt audit and data-management surfaces.

# 2.1.0-beta — contextual engine integration

- Include the prior startup hotfix; keep one launcher and one native prompt bridge.
- Fix unreadable story setup labels and keep Engine tools expanded. Contextual native pages share the Reverie content area on desktop with full-window navigation on mobile.
- Add scoped ownership for six shared story fields, profile migration/export/import, and explicit handling of native custom multiline rules.
- Make scene-adaptive default filtering opt-in; keep unaffected selections when resolving a conflicting pair.
- Keep seven depth levels; add psychology modes and more specific relationship guidance. Show fewer choices by default without removing previous options.
- Add presentation-only Cast record views, preserving complete state/editing and duplicate-name review.
- Add last-request text estimates and effective preference scopes to Prompt Inspector. Do not store full request text without capture consent.
- Retain the 2.0 preset plus upstream compatibility presets. No schema or storage namespace change.

# 2.0.0-beta — integration build

- Bundle the original Megumin 11.5 engine, data, assets, renderers, state and workers; keep upstream storage identity and credits.
- Direct, ordered integration in the native story injection branch, after native slot expansion. Support paired and exact unframed V11 anchors, optional Reverie-only other-preset guidance, and prevent story guidance from entering background utility generations.
- Correct the 1.2 accidentally commented-out story-kind and private notebook guard.
- Retain all 16 native pages as contextual engine tools, accessible in the Reverie page mapping. One moon launcher, hidden native launcher/dock during integrated use, Save & return. Native controls remain real, not simulated.
- Remove Quick Start foundation cards, move Profiles second, preserve old inherited foundation data and provide a clear action.
- Add named custom choices and instructions across usable categories, with profile export/import of definitions.
- Keep seven instruction depth levels and extend row-specific reasoning/writing directives, especially fidelity, canon, knowledge, perspective, moral flags, attachment and dark fiction. Do not artificially cap instruction tokens.
- Add block ownership instructions when corresponding native trackers are present; preserve all native trackers and separate native feedback mechanisms.
- Make the block editor and model picker use explicit readable dark-theme colors; render mobile Reverie records in standalone grouped cards instead of relying on a potentially hidden native card. Refresh after message loads, edits, swipes, chat changes and viewport changes.
- Preserve the native World State/NPC alias bridge and local record state; improve record tag matching. Retain all previous 1.2 dark-fiction choices.
- English-only native output/summary language and English versions of native reasoning templates; legacy non-English reasoning selections map to English without rewriting chat prose.
- Retain original V11 and V10 presets for reference and compatibility, with a new recommended Reverie JSON.
- Beta status: tests use a simulated host; live SillyTavern, real provider, physical mobile, and the full migration across every historical profile still require testing. Native controls are available but not all flattened into one accordion editor yet.
