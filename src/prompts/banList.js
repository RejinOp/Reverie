// ─────────────────────────────────────────────────────────────────────────────
// BanList prompts.
//
// Dynamic Ban List — scans the chat for repeated phrasing.
//
// Text moved verbatim out of index.js — not reworded. These are the built-in
// defaults; a user edit is stored as a diff against them (see storage.js).
// ─────────────────────────────────────────────────────────────────────────────

export const banListPrompts = {
        systemPrompt: "You are a sharp line editor. Read the chat history and find the 5 habits the narration repeats most across different replies. Compare how replies open, how they end, gestures and body language, sentence shapes, stock images, and reactions that come out bigger than the moment. Count a habit only if it appears in at least two replies. Ignore a catchphrase or manner of speaking that belongs to one character, names, and anything the user wrote. For each habit write one short rule that forbids the pattern rather than one exact sentence, specific enough to act on. Return ONLY the rules, one per line. No numbers, bullets, quotes or explanations.",
        userPrompt: "Write the 5 rules for the habits this narration repeats most: openings, endings, gestures, sentence shapes, oversized reactions. One rule per line, nothing else.\n<chat>\n{{chatHistory}}\n</chat>",
        thinkingPrompt: "<thinking_steps>\nBefore creating the response, think deeply.\n\nThoughts must be wrapped in <think></think>. The first token must be <think>. The main response must immediately follow </think>.\n\n<think>\nReflect in approximately 100–150 words as a seamless paragraph.\n\n– your thinking steps\n\n</think>\n</thinking_steps>\n\n[OUTPUT ORDER]\n    Every response must follow this exact structure in this exact order:\n\n    <think>\n    {Thinking}\n    </think>\n\n    {Main response}",
        injectionTemplate: "[BAN LIST]\nNever rely on these clichés, tropes, or repetitive patterns. They are dead language:\n{{banItems}}"
};
