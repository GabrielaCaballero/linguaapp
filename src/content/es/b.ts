// Authoring helper for the Spanish course. Spanish is explained in English only (LANG_INFO.es.bases
// = ["en"], decisions.md 2026-12-09), the mirror of the English course (explained in Spanish only).
// Authors write the English meaning (`en`); the Spanish side of every gloss, which the contract
// requires, restates the Spanish itself (or a clarified Spanish wording when given as `es`).
import type { Cefr, Glossed, Item } from "../schema";
import { build, type Draft } from "../build";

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
      if (turns) out.turns = turns.map(({ en: te, ...t }) => ({ ...t, gloss: { es: t.target, en: te } }));
      if (example) out.example = { target: example.target, ...(example.spoken ? { spoken: example.spoken } : {}), gloss: { es: example.target, en: example.en } };
      return out;
    }),
  );
}
