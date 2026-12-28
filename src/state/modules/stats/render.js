// ────────────────────────────────────────────────────────────────────────────
// Stat blocks: what the story model reads in Current Info (plan 008).
// In-story wording only. Pure.
// ────────────────────────────────────────────────────────────────────────────

import { parseBonds, statKey } from "./parse.js";
import { findPersonKey } from "./model.js";

/**
 * A reply's Bonds block for its card, with the numbers on file. The words, moods
 * and reasons stay as written; only a value that differs from the saved one is
 * replaced, so the card never shows a number the story is not using.
 * @param {string} body  the block's text, without its tags
 * @param {{ people?: object }} state  the bonds right after that reply
 */
export function bondsCardText(body, state) {
    const people = (state && state.people) || {};
    return String(body || "").split("\n").map(raw => {
        const parsed = parseBonds(`<Bonds>\n${raw}\n</Bonds>`);
        const who = parsed && parsed.people.length === 1 && findPersonKey(people, parsed.people[0].name);
        if (!who) return raw;
        const fields = people[who].fields || {};
        return raw.split("|").map(cell => {
            const m = cell.match(/^(.*?)([^:|]+?)(\s*:\s*)(-?\d+(?:\.\d+)?)(?=\s*(?:\/|[(\[]|$))/);
            const f = m && fields[statKey(m[2])];
            return f && f.value !== undefined && f.value !== Number(m[4]) ? m[1] + m[2] + m[3] + f.value + cell.slice(m[0].length) : cell;
        }).join("|");
    }).join("\n");
}

const line = fields => Object.values(fields || {})
    .filter(f => f && String(f.text || "").trim())
    .map(f => `${f.label}: ${f.text}`)
    .join(" | ");

/** "Anno: Mood: smug | Affection: 45/100", one line per chosen person. */
export function renderBondsNotes(state, keys) {
    const people = (state && state.people) || {};
    return (keys || [])
        .map(k => people[k])
        .filter(Boolean)
        .map(p => { const l = line(p.fields); return l ? `${p.name}: ${l}` : ""; })
        .filter(Boolean)
        .join("\n");
}

/** The player's sheet: short fields on one line, lists and sentences on their own. */
export function renderSheetNotes(state) {
    const fields = Object.values((state && state.fields) || {}).filter(f => f && String(f.text || "").trim());
    const short = fields.filter(f => f.value !== undefined);
    const long = fields.filter(f => f.value === undefined);
    return [
        short.map(f => `${f.label}: ${f.text}`).join(" | "),
        ...long.map(f => `${f.label}: ${f.text}`)
    ].filter(Boolean).join("\n");
}
