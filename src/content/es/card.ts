import type { Cefr, GrammarPoint } from "../schema";
import { g } from "./b";

type Pair = [en: string, es: string];
/** Compact grammar card: title, short line, rule, optional table (+ row meanings), examples
 *  [target, English], optional pitfall. Example glosses restate the Spanish on the es side. */
export function card(c: {
  id: string; cefr: Cefr; t: Pair; s: Pair; r: Pair;
  table?: { head: string[]; rows: string[][]; meanings?: Pair[] };
  ex: [string, string][]; p?: Pair;
}): GrammarPoint {
  return {
    id: c.id, lang: "es", cefr: c.cefr, title: g(...c.t), short: g(...c.s), rule: g(...c.r),
    ...(c.table ? { table: { head: c.table.head, rows: c.table.rows, ...(c.table.meanings ? { meanings: c.table.meanings.map((m) => g(...m)) } : {}) } } : {}),
    examples: c.ex.map(([target, en]) => ({ target, gloss: g(en, target) })),
    ...(c.p ? { pitfalls: g(...c.p) } : {}),
  };
}
