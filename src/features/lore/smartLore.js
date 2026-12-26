// Smart lorebook delivery. Off until the player turns it on.
// When the entries SillyTavern is about to add are larger than its World Info budget, it fills the budget in book order
// and drops the rest. This picks who is in the scene first and shortens very long entries, for this one request only.
// It works on the run-time copies SillyTavern hands to WORLDINFO_ENTRIES_LOADED. Lorebook files are never written.

const TARGET = 12000, MAIN_CAP = 900, SIDE_CAP = 350, SMALL_BOOK = 10000;
const tokens = t => Math.ceil(String(t || '').length / 4.1);
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const cache = new Map();
const regex = (id, make) => { let r = cache.get(id); if (!r) { if (cache.size > 20000) cache.clear(); cache.set(id, r = make()); } return r; };
// A name as written: "Might" is not "might".
const names = (text, word) => text.includes(word) && regex('n' + word, () => new RegExp('(?:^|[^\\p{L}\\p{N}])' + escape(word) + '(?:$|[^\\p{L}\\p{N}])', 'u')).test(text);
const title = e => String(e.comment || e.key?.[0] || e.uid || '').trim();
// The same name in two spellings: Shota / Shouta, Ida / Iida, Toru / Tohru.
const spelled = w => w.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ou|oh(?=[^aeiou]|$)/g, 'o').replace(/([aeiou])\1/g, '$1');
const squash = t => String(t || '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export const storyOnly = t => String(t || '').replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, '').replace(/<Blocks\b[\s\S]*$/, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, '');
export function sceneCast(text) {
    const scene = /<Scene>([\s\S]*?)<\/Scene>/.exec(String(text || ''));
    if (!scene) return [];
    return [...scene[1].matchAll(/(?:Here|Remote):([^\n<]*)/g)].flatMap(m => m[1].split(',')).map(x => x.replace(/\+|\([^)]*\)/g, '').trim()).filter(Boolean);
}

// ---- Shortening ----------------------------------------------------------------------------------------------------
const useful = /^(?:appearance|physical|personality|abilities|quirk|powers?|speech|voice|dialogue|relationships?|role|description|overview|behaviou?r|skills?|canonical dialogue)/i;
const laterOn = /\b[Ff]inal (?:[Ww]ar|[Bb]attle|[Aa]rc)\b|\byears? (?:after|later)\b|\blater (?:becomes?|became|a )|\beventually\b|\bepilogue\b|\bas an adult\b|\badulthood\b|\bsemi-retired\b|\bhigh-ranking\b|\bafter graduat|\bformer (?:student|sidekick|homeroom|U\.A)/i;
const sentences = t => t.match(/[^.!?]+(?:[.!?]+["”’)]*\s*|$)/g) || [t];
const heading = (line, next) => /^(?:#{1,4} |={2,3})/.test(line) || (line.length <= 60 && !/[.!?:;,"”]$/.test(line) && !!next && next.length > 120);
const headRank = h => h === '' ? 0 : /^person/i.test(h) ? 1 : /^appear/i.test(h) ? 2 : /^(?:abil|quirk|power|skill)/i.test(h) ? 3 : /^(?:speech|voice|dialog|canonical)/i.test(h) ? 4 : useful.test(h) ? 5 : 9;
const fit = (text, limit) => { let out = ''; for (const x of sentences(text)) { if (tokens(out + x) > limit) break; out += x; } return out; };

export function shorten(text, cap, { skipLater = true, name = '' } = {}) {
    text = String(text || '');
    if (tokens(text) <= cap) return text;
    if (skipLater) {
        const now = text.split('\n').map(l => l.length > 160 ? sentences(l).filter(x => !laterOn.test(x)).join('') : l).join('\n');
        if (now.trim()) text = now;
    }
    const lines = text.split(/\n+/).filter(x => x.trim()), parts = [{ head: '', body: [] }];
    lines.forEach((l, i) => heading(l.trim(), lines[i + 1]) ? parts.push({ head: l.trim().replace(/^[#= ]+|[= ]+$/g, ''), body: [] }) : parts.at(-1).body.push(l));
    const picked = parts.map((p, i) => ({ ...p, i, rank: headRank(p.head) })).filter(p => p.body.length && (p.rank < 9 || parts.length === 1)).sort((a, b) => a.rank - b.rank || a.i - b.i);
    const share = Math.max(120, Math.floor(cap / Math.min(4, picked.length || 1))), out = [];
    let left = cap;
    for (const p of picked) {
        if (left < 60) break;
        let body = p.body.join('\n');
        const limit = p === picked.at(-1) ? left : Math.min(left, share);
        if (tokens(body) > limit) body = fit(body, limit);
        if (!body.trim()) continue;
        out.push({ i: p.i, text: (p.head ? p.head + ': ' : '') + body.trim() });
        left -= tokens(body) + 4;
    }
    let result = out.sort((a, b) => a.i - b.i).map(x => x.text).join('\n').trim() || fit(text, cap).trim() || text.slice(0, cap * 4);
    const first = name.split(/\s+/)[0];
    if (first && !names(result.slice(0, 160), first)) result = name + ': ' + result;
    return result;
}

// ---- What SillyTavern is about to add ------------------------------------------------------------------------------
const keyHit = (hay, key) => {
    key = String(key || '').trim().toLowerCase();
    if (!key) return false;
    const custom = /^\/(.*)\/([a-z]*)$/.exec(key);
    if (custom) { try { return new RegExp(custom[1], custom[2].replace('g', '')).test(hay); } catch { return false; } }
    if (!hay.includes(key)) return false;
    return /\s/.test(key) || regex('k' + key, () => new RegExp('(?:^|\\W)(?:' + escape(key) + ')(?:$|\\W)')).test(hay);
};
const triggered = (e, hay, sub) => {
    if (e.disable) return false;
    if (e.constant) return true;
    if (!e.key?.length || !e.key.some(k => keyHit(hay, sub(k)))) return false;
    const second = e.keysecondary || [];
    if (!e.selective || !second.length) return true;
    const h = second.map(k => keyHit(hay, sub(k)));
    return [h.some(Boolean), !h.every(Boolean), !h.some(Boolean), h.every(Boolean)][e.selectiveLogic ?? 0];
};
// Entries with their own timing, budget or activation rules stay exactly as SillyTavern handles them.
const timed = e => !!(e.sticky || e.cooldown || e.delay || e.delayUntilRecursion || e.ignoreBudget) || String(e.content || '').startsWith('@@');

/**
 * Decide what to send. Returns { status, changes }. Nothing is changed until apply() is called.
 * @param {{globalLore:object[],characterLore:object[],chatLore:object[],personaLore:object[]}} lists
 */
export function planLore(lists, { chat = [], budget, user = '', char = '', depth = 4, persona = '', skipLater = true } = {}) {
    const started = Date.now();
    const entries = ['chatLore', 'personaLore', 'characterLore', 'globalLore'].flatMap(k => lists?.[k] || []);
    const shown = chat.filter(m => !m.is_system), sub = k => String(k).replace(/\{\{user\}\}/gi, user).replace(/\{\{char\}\}/gi, char);
    const hay = shown.slice(-Math.max(1, depth)).map(m => (m.name || '') + ': ' + storyOnly(m.mes)).join('\n').toLowerCase();
    const matched = entries.filter(e => triggered(e, hay, sub)), full = matched.reduce((n, e) => n + tokens(e.content), 0);
    const status = { matched: matched.length, matchedTokens: full, budget, acted: false, sent: [], sentTokens: full, cast: [], duplicates: 0, ms: 0 };
    const done = changes => { status.ms = Date.now() - started; return { status, changes }; };
    if (!(budget > 0) || full <= budget) return done(null);

    const recent = shown.slice(-2).map(m => storyOnly(m.mes)).join('\n'), wider = shown.slice(-6).map(m => storyOnly(m.mes)).join('\n');
    const history = shown.slice(-40).map(m => String(m.mes || '')).join('\n');
    const last = shown.filter(m => !m.is_user && /<Scene>/.test(m.mes)).at(-1);
    const cast = [...new Set(last ? sceneCast(last.mes) : [])].filter(n => n && n.toLowerCase() !== user.toLowerCase());
    status.cast = cast;

    const T = new Map(entries.map(e => [e, title(e)])), size = {}, common = new Map();
    const several = n => /\bvs\.?\b| & |, /.test(n), words = n => n.match(/[\p{L}\p{N}.\-']{3,}/gu) || [], split = n => n.split(/\s+/);
    for (const e of entries) {
        size[e.world] = (size[e.world] || 0) + tokens(e.content);
        if (!several(T.get(e))) for (const w of new Set(words(T.get(e)))) common.set(w, (common.get(w) || 0) + 1);
    }
    const big = e => size[e.world] >= SMALL_BOOK;
    const person = n => split(n).length === 2 && !several(n) && !/House|Estate|Agency|Family|School|Academy|Squad|Costume|Quirk/.test(n);
    // One entry per name: the one the story has used in full, then the chat's own book, then the longest page (main characters have the longest).
    const rank = new Map(['chatLore', 'personaLore', 'characterLore', 'globalLore'].flatMap((k, i) => (lists?.[k] || []).map(e => [e, i])));
    const best = list => list.map(e => ({ e, used: names(history, T.get(e)) ? 1 : 0, book: rank.get(e), n: tokens(e.content) })).sort((a, b) => b.used - a.used || a.book - b.book || b.n - a.n)[0]?.e;
    const isPerson = (e, who) => {
        const n = T.get(e), a = split(n).map(spelled), b = split(who).map(spelled);
        if (n === who) return true;
        if (a.length === 1) return b.length > 1 && n.length >= 3 && b.includes(a[0]);
        if (!person(n)) return false;
        if (b.length === 1) return a.includes(b[0]);
        return a.includes(b[0]) && a.includes(b.at(-1));
    };
    const usable = entries.filter(e => !e.disable && !timed(e));
    const scene = new Set(cast.map(who => { const list = usable.filter(e => isPerson(e, who)); return list.find(e => T.get(e) === who) || best(list); }).filter(Boolean));
    // A surname on its own ("Bakugo") means one person, not the whole family.
    const meant = new Map(), bySurname = w => { if (!meant.has(w)) { const list = usable.filter(e => person(T.get(e)) && split(T.get(e)).includes(w)); meant.set(w, list.find(e => scene.has(e)) || best(list)); } return meant.get(w); };
    const rare = n => several(n) ? [] : words(n).filter(w => /^\p{Lu}/u.test(w) && !/^(?:The|First|Last|One|New|Old|Final|Great|Big|High|Class|Team|Day|Night|Central|General|Black|White|Red)$/.test(w) && (common.get(w) || 0) <= 4);
    const called = (e, text) => { const n = T.get(e).replace(/\s*\([^)]*\)/g, '').trim(); if (!n) return 0; if (names(text, n)) return split(n).length > 1 || scene.has(e) ? 3 : 2; if (split(n).length < 2) return 0; const seen = rare(n).filter(w => names(text, w)); return (person(n) ? seen.some(w => bySurname(w) === e) : seen.length > 1) ? 1 : 0; };

    const pool = new Set([...matched.filter(e => !timed(e)), ...scene]);
    for (const e of usable) if (!pool.has(e)) { const n = split(T.get(e)).length; if (n > 1 && n <= 4 && called(e, recent) >= (person(T.get(e)) ? 1 : 3)) pool.add(e); }
    const lower = wider.toLowerCase();
    const ranked = [...pool].map(e => {
        let score = 0, why = '';
        const add = (n, label) => { score += n; why ||= label; };
        if (scene.has(e)) add(120, 'in the scene');
        const now = called(e, recent), before = now ? 0 : called(e, wider);
        if (now) add([0, 80, 60, 100][now], 'named'); else if (before) add([0, 40, 30, 50][before], 'named earlier');
        if (!big(e)) add(90, 'your own book');
        if (e.constant) add(tokens(e.content) <= SIDE_CAP ? 85 : 20, 'always on');
        score += Math.min(15, 3 * (e.key || []).filter(k => /\s/.test(k.trim()) && lower.includes(k.trim().toLowerCase())).length);
        return { e, score, why: why || 'keyword' };
    }).filter(x => x.why !== 'keyword' || x.score >= 6).sort((a, b) => b.score - a.score || (b.e.order ?? 0) - (a.e.order ?? 0) || tokens(a.e.content) - tokens(b.e.content));

    // Entries SillyTavern times by itself are sent as they are, so leave room for them.
    let used = matched.filter(timed).reduce((n, e) => n + tokens(e.content), 0);
    const limit = Math.min(TARGET, Math.floor(budget * .85)), about = squash(persona), chosen = new Map();
    const subject = e => split(T.get(e)).map(spelled).sort().join(' '), subjects = new Set();
    // A crowded scene gets shorter pages instead of fewer people.
    const crowd = ranked.filter(x => x.score >= 80 && big(x.e)).length, mainCap = Math.max(450, Math.min(MAIN_CAP, Math.floor((limit - used) * .85 / Math.max(1, crowd))));
    for (const x of ranked) {
        const own = !big(x.e), long = tokens(x.e.content) > SIDE_CAP, probe = squash(x.e.content).slice(20, 140);
        if (about && probe.length > 60 && about.includes(probe)) { status.duplicates++; continue; }
        if (!own && long && subjects.has(subject(x.e))) { status.duplicates++; continue; }
        const text = own ? x.e.content : shorten(x.e.content, x.score >= 80 ? mainCap : SIDE_CAP, { skipLater, name: person(T.get(x.e)) ? T.get(x.e) : '' }), n = tokens(text);
        if (used + n > limit) continue;
        used += n; if (!own) subjects.add(subject(x.e)); chosen.set(x.e, { text, why: x.why, n, first: x.score >= 80 });
    }
    // The same people keep the same place from reply to reply.
    const place = new Map([...chosen.keys()].sort((a, b) => T.get(a) < T.get(b) ? -1 : 1).map((e, i) => [e, i]));
    const changes = [];
    for (const e of entries) {
        if (timed(e)) continue;
        const pick = chosen.get(e);
        if (pick) changes.push([e, { content: pick.text, constant: true, order: (pick.first ? 200000 : 100000) - place.get(e) }]);
        else if (pool.has(e) || big(e)) changes.push([e, { disable: true }]);
    }
    Object.assign(status, { acted: true, sentTokens: used, sent: [...chosen].map(([e, x]) => ({ name: T.get(e), why: x.why, tokens: x.n })) });
    return done(changes);
}

export function applyLore(changes) { for (const [entry, patch] of changes || []) Object.assign(entry, patch); }
