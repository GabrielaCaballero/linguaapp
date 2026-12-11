// Authoring helper for the Spanish course. Spanish is explained in English only (LANG_INFO.es.bases
// = ["en"], decisions.md 2026-12-09), the mirror of the English course (explained in Spanish only).
// Authors write the English meaning (`en`); the Spanish side of every gloss, which the contract
// requires, restates the Spanish itself (or a clarified Spanish wording when given as `es`).
import type { Cefr, Glossed, Item } from "../schema";
import { build, type Draft } from "../build";
import { NOTES } from "./notes";
import { ACCENTS, VARIANTS } from "./regional";

type Turn = { who: "A" | "B"; target: string; spoken?: string; en: string };
export type EsDraft = Omit<Draft, "gloss" | "turns" | "example"> & {
  en: string;
  es?: string;
  turns?: Turn[];
  example?: { target: string; spoken?: string; en: string };
};

/** English text with its Spanish twin, for prompts, options and rules. */
export const g = (en: string, es: string): Glossed => ({ es, en });

export function buildEs(n: number, cefr: Cefr, drafts: EsDraft[]): Item[] {
  return build(
    "es",
    n,
    cefr,
    drafts.map(({ en, es, turns, example, ...d }) => {
      const out: Draft = { ...d, gloss: { es: es ?? d.target, en } };
      const extra = NOTES[`es-u${String(n).padStart(2, "0")}-${d.id}`];
      if (!out.note && extra) out.note = { en: extra };
      const key = `es-u${String(n).padStart(2, "0")}-${d.id}`;
      if (!out.accent && ACCENTS[key]) out.accent = ACCENTS[key];
      if (VARIANTS[key]) out.variants = [...(out.variants ?? []), ...VARIANTS[key]];
      if (turns) out.turns = turns.map(({ en: te, ...t }) => ({ ...t, gloss: { es: t.target, en: te } }));
      if (example) out.example = { target: example.target, ...(example.spoken ? { spoken: example.spoken } : {}), gloss: { es: example.target, en: example.en } };
      return out;
    }),
  );
}

// ── Compact constructors for units 7+ (one line per everyday item) ─────────────────────────
type Extra = Partial<EsDraft>;
type Pair = [en: string, es: string];
const tagsOr = (x: Extra, t: string[]) => x.tags ?? t;

export const noun = (id: string, target: string, gender: "m" | "f", plural: string, en: string, distractors: string[], x: Extra = {}): EsDraft =>
  ({ id, type: "word", pos: "noun", target, gender, plural, en, distractors, ...x, tags: tagsOr(x, ["vocab", "noun"]) });
export const word = (id: string, pos: NonNullable<EsDraft["pos"]>, target: string, en: string, distractors: string[], x: Extra = {}): EsDraft =>
  ({ id, type: "word", pos, target, en, distractors, ...x, tags: tagsOr(x, ["vocab"]) });
export const phrase = (id: string, target: string, en: string, distractors: string[], x: Extra = {}): EsDraft =>
  ({ id, type: "phrase", pos: "phrase", target, en, distractors, ...x, tags: tagsOr(x, ["chunk"]) });
export const sent = (id: string, target: string, en: string, distractors: string[], x: Extra = {}): EsDraft =>
  ({ id, type: "sentence", target, en, distractors, ...x, tags: tagsOr(x, ["sentence"]) });

/** A rule card item: rule, table (+ row meanings), and a question whose key is written first. */
export const pat = (
  id: string, target: string, en: string, grammarId: string, rule: Pair, table: string[][] | null, meanings: (Pair | null)[] | null,
  prompt: Pair, options: string[], x: Extra = {},
): EsDraft => ({
  id, type: "pattern", target, en,
  pattern: { rule: g(...rule), ...(table ? { table } : {}), ...(meanings ? { meanings: meanings.map((m) => (m ? g(...m) : null)) } : {}) },
  question: { prompt: g(...prompt), options, answer: 0 },
  exercises: ["question"], grammar: [grammarId], ...x, tags: tagsOr(x, ["grammar"]),
});

/** A paradigm table to type: [label, answer] cells. */
export const tab = (id: string, target: string, spoken: string, en: string, grammarId: string, caption: Pair, cells: [string, string][], x: Extra = {}): EsDraft => ({
  id, type: "paradigm", target, spoken, en, grammar: [grammarId],
  paradigm: { caption: g(...caption), cells: cells.map(([label, answer]) => ({ label, answer, ruleId: grammarId })) },
  ...x, tags: tagsOr(x, ["grammar", "table"]),
});

export const lis = (id: string, target: string, en: string, prompt: Pair, options: Pair[], x: Extra = {}): EsDraft => ({
  id, type: "listening", target, en, question: { prompt: g(...prompt), options: options.map((o) => g(...o)), answer: 0 }, ...x, tags: tagsOr(x, ["listening"]),
});

export const dlg = (id: string, turns: ["A" | "B", string, string][], key: number, prompt: Pair, options: Pair[], x: Extra = {}): EsDraft => ({
  id, type: "dialogue", target: turns[key][1], en: turns[key][2],
  turns: turns.map(([who, target, en]) => ({ who, target, en })),
  question: { prompt: g(...prompt), options: options.map((o) => g(...o)), answer: 0 }, ...x, tags: tagsOr(x, ["dialogue"]),
});

/** A sound item: hear the word, pick its spelling. `note` is the English rule (≤2 sentences). */
export const snd = (id: string, target: string, en: string, distractors: string[], note: string, tag: string, x: Extra = {}): EsDraft => ({
  id, type: "sound", target, en, distractors, slow: true, note: { en: note },
  exercises: ["pick-spelling", "listen"], ...x, tags: tagsOr(x, ["sound", tag]),
});
