// One Word Monday — make.fun entry
//
// The whole entry is a single word: "snoozed".
//
// Why this word: a Monday morning is not really about the day itself,
// it is about the alarm. The snooze button is the first negotiation of
// the week — five more minutes, then five more — and by the time you
// are actually up, the morning already feels behind you. "Snoozed"
// lands that drag in one breath: everyone who has ever slapped an
// alarm on a Monday morning recognises it at once, no explanation
// needed, and it is not one of the obvious first picks (the day's
// name, the groan, the coffee). It carries a little wit and a little
// warmth too — the snooze is a small, forgivable rebellion, not a
// complaint. It works entirely on its own.
//
// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 16 characters, not only whitespace. Our word is 7 characters,
// comfortably inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry text. Exactly one word, nothing else — no trailing
// newline, no extra whitespace, so the file is byte-for-byte the word.
const WORD = "snoozed";

// A small guard, so a future edit that accidentally breaks the gate
// fails loudly here instead of silently shipping an invalid entry.
const trimmed = WORD.trim();
if (trimmed.length < 1 || trimmed.length > 16) {
  throw new Error(
    `entry must be 1-16 characters, got ${trimmed.length}: ${JSON.stringify(WORD)}`,
  );
}
if (/\s/.test(trimmed)) {
  throw new Error(`entry must be a single word, got: ${JSON.stringify(WORD)}`);
}

// Write to the ABSOLUTE path /output/entry.txt. The grader mounts
// /output itself, so we never delete it (rmSync would throw EBUSY)
// and never write to a relative output/ directory — a relative path
// would land inside the repo and the grader would find nothing.
// mkdirSync with recursive:true is safe whether /output already
// exists or not.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
