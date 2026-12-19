# Reverie Suite 2.0.0-beta

A single SillyTavern extension combining Reverie's preference and record system with the actual Megumin Suite 11.5 engine. The upstream runtime modules are bundled locally; no separate Megumin installation is required. This is an integration beta, not a production-tested release.

## Install or update

1. Back up your SillyTavern user data, extension settings, presets, and chats. Export custom profiles if desired.
2. **Disable both standalone Megumin Suite and standalone Reverie before installing this build.** Do not delete their data or presets while testing. Refresh after disabling. Loading both engines could otherwise register duplicate prompt hooks or background workers.
3. Install this repository as a third-party SillyTavern extension (Extensions → Install Extension, using your own repo URL). To use the Chat ZIP locally, extract the `Reverie-Suite/` folder into the same third-party extension directory where your previous extensions are installed. Put it alongside other extensions, not inside Megumin's folder. On a phone accessing a remote ST server, install on the server, not on the phone.
4. Import `Presets/Reverie-2.0.0-beta.json` from **AI Response Configuration → Import Preset**. Select it from the Chat Completion preset menu. Check Extensions → Regex for the bundled scripts, and avoid enabling duplicate scripts from old Reverie or Megumin presets for this preset.
5. Reload SillyTavern. Open the moon button. Profiles is the second entry. Enable the story-record groups that you want in Blocks; choose the Integrated mode for model-written records. A group set to Display Only does not ask the model to produce new data. On Demand is a separate confirmed request.
6. In Overview → Engine tools, use Engine, preset & thinking to configure the original Megumin engine, and Connection & sampling to open its actual model setup. Do not confuse the native loadout (which can configure engine knobs) with the Reverie family guide (which changes writing guidance only).
7. Continue an existing chat or test a new chat. Check Prompt Inspector after a response for the assembled text and status. Verify a reply has the requested records and that the state editor is readable.

## One launcher, two layers of controls

The nine primary pages are Overview, Profiles, Characters, Dialogue, Writing, Relationships, Story & World, Continuity and Blocks. Each relevant page has an **Engine tools** disclosure for the original native controls. These open in a contextual tool surface with Save & return, using the same underlying native renderers and handlers rather than cloned or incomplete forms. The native dock/launcher are hidden in this integrated workflow. On Budget & Engine Tools (under Extra), Images, Chomusuke, and Engine Settings are available.

This beta does not yet inline every native control into the Reverie accordion cards. The source and controls remain available, including legacy tools, so a later consolidation can be done field by field without throwing away working functionality.

## Prompt assembly

- The paired preset is the recommended full-featured route. It carries the native V11 anchors and Reverie frame markers. The bundled engine expands native placeholders, then the Reverie bridge runs once in the normal story branch. There is no separate competing Reverie prompt-ready listener.
- The original unmodified V11 preset can use the same bridge through its exact native anchors. No changes to the original V11 JSON are required.
- Other Chat Completion presets get optional Reverie-only guidance and requested Reverie records through the Overview checkbox. It is on by default. Arbitrary presets do **not** gain all Megumin slot-dependent features automatically. Any other preset can itself contain incompatible instructions or regex.
- Utility, dry/count, quiet and impersonate requests do not get the added story guidance. Native background request construction is preserved. Native power must be on for this bridge to run.
- Native record envelope and Reverie group templates are combined when possible. Native World State, Bonds, Character Sheet, Story Tracker and Author Notebook retain ownership of their fields; Reverie instructions ask for complementary narrative data. Models may still violate instructions, so this is not a guarantee against duplicate output.
- Model family guidance is a conservative name/provider heuristic. It does not detect capabilities or alter sampling. Use the native loadout deliberately for tested upstream configuration bundles, and review settings before applying it.
- English is enforced for the native output and memory-summary language. English reasoning versions are retained; old translated reasoning IDs resolve to their English equivalents. The roleplay source material itself is not translated or overwritten.

## Migration and data

Native settings continue under the original Megumin-Suite storage key. Reverie retains the `reverieV2` namespace, actual scoped layers, profiles, notes, aliases and local record edits from 1.2. No new storage namespace is required. Older foundation inheritance is still honored if present, but its Quick Start UI is removed. Clear the prior foundation in Profiles if desired.

Each preference category offers a custom named choice with an English instruction. Definitions are shared by the extension; the selected value follows the active scope. Profile JSON exports include the custom definitions used by that profile. Built-in choices are not overwritten by imports.

## Validation

Run `bash tests/validate.sh`. The tests simulate the host and exercise prompt compilation, native frame conversion, other-preset guidance, privacy, identity review, record state, scope and profile behavior. See VALIDATION.txt. No real SillyTavern server, connected provider, or physical mobile device was available for this beta. Back up before trying it. If something fails, disable this extension and re-enable the previous copies; do not run both together.

## Credits and licensing

Megumin Suite 11.5 is by KazumaONIISAN, distributed at https://github.com/Arif-salah/Megumin-Suite. This package contains and adapts that source under its Creative Commons Attribution-NonCommercial 4.0 license. See `License` and `Megumin-UPSTREAM-README.md`. Reverie changes are documented in CHANGELOG.md. No commercial use of the adapted Megumin material is authorized by that license. See https://creativecommons.org/licenses/by-nc/4.0/.
