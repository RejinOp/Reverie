# Reverie 0.5.0

A local SillyTavern companion for Megumin Suite V11 Chat Completion. The three runtime files are manifest.json, index.js and panel.html. Keep all three at the repository root beside this README. The separate preview file is optional and must not replace panel.html.

## Installation and updates

1. Extract this ZIP. If you already installed a manual copy, close SillyTavern and move that folder outside its extensions folders before switching to Git installation. Keep a backup and export any personal profiles.
2. Open your GitHub repository. On an empty repository click “uploading an existing file”. Upload the four files inside Reverie directly to its root and commit. Never upload chats, credentials, your Tavern settings or a full Tavern directory.
3. Public repositories can normally skip to step 4. For private repositories, with Git for Windows and Git Credential Manager installed, use PowerShell under the same Windows account that runs SillyTavern. Substitute your own repository URL. Run git ls-remote https://github.com/OWNER/Reverie.git and authorize GitHub if prompted. A list of refs confirms Git can read the repository.
4. In Extensions, use Install Extension with that same HTTPS URL. Reload. Check that only one Reverie is enabled. Authentication support depends on the host Git backend. Never paste a token in the URL.
5. Alternative for a private repository if in-app installation fails: close SillyTavern. From its root directory, run git clone https://github.com/OWNER/Reverie.git public/scripts/extensions/third-party/Reverie. This shared installation is visible to all users on that server. Restart and reload. Only use this if there is no existing copy. For an offline install, copy the extracted folder there instead. Manual ZIP copies do not have Git update history.
6. To update, upload the revised files with the same names to the same repository branch and commit. For an in-app Git install use the extension update control and reload. For the manual Git clone above, close Tavern and run git -C public/scripts/extensions/third-party/Reverie pull --ff-only from the Tavern root. If Git reports local edits, back those up before merging. Do not overwrite the .git folder.

## Interactive Blocks · 0.5

Install the four files in this folder at the root of the Reverie repository. Keep Megumin Suite enabled, in its normal Megumin-Suite directory, and use the V11 Universal Chat Completion preset. Reload the page after updating. No changes to Megumin files or Regex imports are needed.

Open a chat → Reverie → Blocks. All ten blocks start off. Click a chip to add its template to the next normal story generation and following replies. Click × or select Off to remove it. These switches belong to this chat and stay separate from story profiles and the scope selector. A branch can carry copied chat metadata.

On a compatible Megumin editor, the same controls are mirrored next to Add a block. The native counter reflects Megumin’s own entries. Reverie shows a separate count. Native integration uses Megumin’s internal registry, editor and renderer at runtime. The supported layout is based on the V11.5 source. Other layouts may change or omit the quick controls. The link status appears on the Blocks page. Integrated generation pauses if the registry cannot be linked. A changed turn template or incompatible loading order can also prevent injection. Use the normal Reverie status after a test reply to check.

- Megumin shows a tab in the original card. If it has no visible tabs, Reverie uses Megumin’s card builder when available. A separate card is the fallback.
- Reverie Card shows a collapsible group below the message.
- Bubble keeps the latest reply’s information in this panel. The panel can also inspect the latest entry for any active block.
- Integrated adds a template inside the story request. Generated tags remain in saved messages. A model may omit or incorrectly format a requested tag. New instructions and generated output cost tokens. The estimate covers templates only, excluding provider formatting, wrapper overhead and output.
- Display Only reads previously generated entries and selected matching labeled lines from the raw World State or World Update. Missing data stays blank. No inference or new request.
- On Demand uses a saved SillyTavern Connection Manager profile with an explicit model. Select the connection and press Generate once. After confirmation, the last 5,000 characters at most of the latest assistant message before its Blocks section go to that provider. Check the configured provider before confirming. This may include private scene text. One call, no automatic retry or fallback. Results live in memory for the current page and message, with no new chat entry. The offline demo never calls a model.
- Off stops requesting that block and removes its display. It does not erase old replies. Visual hiding of Secrets is not access control. Raw message text, exports, other extensions and provider logs can still contain story details.

## Story profiles · 0.4 and later

Eight revised starters and 28 additional profiles across seven categories. Explore Profiles → + My Profiles copies a template. The search field searches the current shelf. The star on each card filters favorites. Default is a separate action. Previously unedited starters migrate on load. Reapply an updated starter to change an existing chat. Personal edits are preserved.

Character First applies whenever Reverie adds instructions. Templates leave relationships open for each pair. Manual dynamics settings from other layers can still apply. Easy, Medium and Hard control opportunities, time and supplies. Consequences control what a failed attempt costs.

Instruction Depth ranges from Minimal to Comprehensive. Advanced exposes three group overrides. Inherit removes the current override. The estimated total includes only enabled items in the selected scope. The highest level targets 2,000–3,500 extra input tokens for the included profiles. Custom combinations may exceed this. No silent truncation.

Character Voice Engine, Anti-OOC, NPC Knowledge Separation and Character Development Memory guide the story model using available context. They do not run a second model, recover missing history or maintain an independent database. Full chat text is never bundled with this extension. SillyTavern still sends the active prompt to your configured provider as usual. Keep profile exports private if they contain custom notes.

## Use

Keep Megumin enabled with its V11 Universal preset. Open a chat, click the crescent, select Profiles, inspect a card and apply it. Check Preview instructions. Send a normal story message and reopen the panel. The “V11 · added” status indicates a matched turn. A skipped status means the final V11 prompt was not recognized. Check extension order, both switches and Chat Completion mode. A customized V11 ending can prevent detection.

Eight starter profiles are added once. No starter is applied automatically. Edit changes the name and description without sending them to the model. To save changes to choices, apply a profile, adjust options and use More → Update on its card. Save current makes a new profile. More also offers duplicate, default and delete. Restore missing starters adds missing names and leaves existing names alone. Export and import transfer settings and optional notes. Check imported instructions before use.

Global, Character, Chat, Scene and Next Reply are layers, with more specific choices winning. Inherit removes that layer's setting. Off suppresses that setting. Default profiles supply missing fields. Scene is ended manually. Next Reply clears after an eligible message arrives. Chat layers follow the metadata the host copies into branches. Optional prompt notes are shared within a chat. Profile data is stored separately from the code. Journal pins archive excerpts locally in chat metadata without adding them to prompts.

Token Budget estimates added input only. The per-group starter figure assumes the first choice in each field shown, not a minimum or maximum. The separate budget tab includes advanced fields. Profile cards estimate the profile on its own. Inherited or temporary choices can change totals. The estimate uses a simple character heuristic. Historical messages, Megumin, outputs and actual provider billing are excluded. Counting is local. Only the explicitly confirmed On Demand action requests a separate generation.

The phone module has been removed. Legacy phone choices are ignored. Use Megumin Immersive HTML if desired. Compatibility hints cover selected conflicts. Both choices may be retained. The extension does not modify Megumin files. Switching it off stops new instructions.

Tested in Chromium with a simulated host, V11 turn templates, the Megumin card renderer and a mock connection service. Actual live installation, mobile Safari, credential access, GitHub deployment and provider behavior remain unverified.
