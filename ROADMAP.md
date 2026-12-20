# Reverie development roadmap — 2.4.0-beta

This release is cumulative from 2.2.0-beta. It keeps the bundled Megumin 11.5 runtime, the Reverie identity, the original V10/V11 compatibility presets, all seven instruction depths, existing prompt edits and the four consolidated record groups. No new API requests or default writing-token ceiling are introduced.

## Status

| Phase | Implemented in this package | Remaining validation/development |
|---|---|---|
| 2.1.1 Stability & quality | Read-only installation checks (launcher, startup, native bridge, preset frames and preset regex where exposed); standalone mobile cards no longer depend on refreshing the native renderer; open record groups are retained on repaint; viewport-aware launcher coordinates; readable model and record controls; static import and regression checks. | Test on physical phones, in a live SillyTavern install with each supported connection and with global/character regex extensions. Local browser binary is unavailable in this build environment. |
| 2.2 Unified interface | Six overlapping Story Config fields can be edited directly from their Reverie preference cards, using the native field definitions, normalization, save and sync pipeline. All 16 native tools are searchable and available from a native tool switcher in the Reverie-styled shell; existing dirty-editor protection is preserved. | The remaining native controls (e.g. complex NPC Bank, custom trackers and background model settings) still use their original renderers rather than being rebuilt as Reverie accordions. This is intentional to keep their behavior and data intact. |
| 2.3 Intelligence | Next-reply prompt conflict review shows both choices and scopes; same-scope independent choices are retained with a warning; more-specific scopes win across categories. Explicit one-reply resolution preserves the other settings. Prompt Inspector shows native Story Config fields and ownership, exact duplicate lines, optional pre-provider capture and estimates. Continuity review shows recorded knowledge, threads, timeline changes, provenance and rule-based checks; Private Notebook excluded. Character alias and moral/conduct/attachment features remain available. | Natural-language semantic conflict detection and model-assisted identity resolution are not claimed. The inspector cannot see provider-hidden prompts; record checks cannot prove an inference or contradiction is true. |
| 2.4 Data & personalization | Selective backup import with shape validation, circular-alias/prototype-key checks, recovery snapshots bound to the active chat (up to five, subject to browser quota), shared-only export, profile comparison including explicit off vs inherit, notes and mapped source, depth comparison that changes no saved preferences. | Native Megumin settings, chat messages, record edits stored in chat files and background images are still backed up through SillyTavern itself. Test import across historical installations with real data before treating this as a stable release. |

## Manual release acceptance

1. Back up SillyTavern data. Keep the previous extension available for rollback. Disable standalone Reverie and Megumin; install this suite alone.
2. In a disposable chat, check the launcher and open Extra → Appearance → Run checks. A missing host API is an unverified result, not a passed compatibility check.
3. Test the paired preset, original V11 and one unrelated Chat Completion preset. Inspect the assembled request and ensure one record envelope, no unexpanded markers, no unintended duplicates, and no story guidance on background utility or impersonation requests.
4. Test each of the six inline native fields with Engine source selected and again with Reverie source selected. Check the existing native sync controls, plus same-chat and switched-chat behavior; use Native scope & all fields to inspect the saved field.
5. Enable all four record groups, generate one story reply, swipe and edit a record. Test a private notebook with context sharing disabled. On mobile, open portrait and landscape, resize with the keyboard open, and confirm cards and the editor remain readable.
6. Create a disposable profile; export and compare it. Export shared-only settings and restore them without replacing the current chat. Export active-chat settings and review them before importing. Confirm recovery points are isolated by chat.
7. Try Gemini, Claude, hosted open models and local models as available. Verify model-family guidance independently of native loadout and sampling settings. This is a quality evaluation, not a promised identical result across providers.
8. If there is any unexpected behavior, capture a screenshot or the local diagnostics report, disable this beta, and restore the previous version. Do not enable two copies at once.

## Prompt budget

The seven depth levels are semantic guidance levels, not fixed token targets. Existing choices and prior-record memory can dominate the total, so adjacent depth estimates may be close in a lightly configured chat. Compare depth impact changes only the Overall depth in a temporary next-reply layer; per-group overrides remain active. No default option is removed to save tokens. Estimates are not billing tokens. The existing record-memory packing limit remains separate from instruction depth; it protects against a growing ledger. A user-set optional writing budget remains opt-in.

## Scope

All new interface labels and built-in instructions are English. User-provided story data are not silently translated. Upstream attribution and license remain intact.
