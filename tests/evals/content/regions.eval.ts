// Category: content — regional accents and tips (decisions.md 2026-12-11). Spanish dialogues and
// listening texts may name the speaker's region (`accent`); words and phrases may list how Mexico,
// Argentina or Spain say them (`variants`). Every region must be one the course allows, every
// accent needs a voice to record it with, and the learner still answers in neutral Spanish.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { courses } from "@/content";
import { ACCENT_REGIONS, type TargetLang } from "@/content/schema";

const voices = JSON.parse(fs.readFileSync(path.join(__dirname, "../../../scripts/tts/voices.json"), "utf8")) as Record<string, string>;

for (const [lang, c] of Object.entries(courses) as [TargetLang, (typeof courses)[TargetLang]][]) {
  const items = c.units.flatMap((u) => u.items);
  const allowed = new Set(ACCENT_REGIONS[lang] ?? []);
  describe(`regions · ${lang}`, () => {
    it("accent: only on dialogues and listening, only a region this course allows", () => {
      const bad = items
        .filter((i) => i.accent)
        .filter((i) => !allowed.has(i.accent!) || (i.type !== "dialogue" && i.type !== "listening"))
        .map((i) => `${i.id}: ${i.type} with accent ${i.accent}`);
      expect(bad).toEqual([]);
    });
    it("every accent used has a recording voice (voices.json \"<lang>-<region>\")", () => {
      const used = new Set(items.flatMap((i) => (i.accent ? [i.accent] : [])));
      expect([...used].filter((r) => !voices[`${lang}-${r}`])).toEqual([]);
    });
    if (allowed.size)
      it("variants: every region tag is valid for this course", () => {
        const bad = items.flatMap((i) => (i.variants ?? []).filter((v) => !allowed.has(v.region)).map((v) => `${i.id}: ${v.region} «${v.text}»`));
        expect(bad).toEqual([]);
      });
  });
}

describe("regions · es: tips are recognition only", () => {
  const items = courses.es.units.flatMap((u) => u.items);
  it("voseo and vosotros appear only as dialect variants (shown, never accepted as answers)", () => {
    const VOS = /(^|[^\p{L}])(vos|sos|tenés|querés|podés|hablás|vosotros|vosotras|tenéis|habláis|sois|queréis)(?=$|[^\p{L}])/iu;
    const bad = items.flatMap((i) => (i.variants ?? []).filter((v) => VOS.test(v.text) && !v.dialect).map((v) => `${i.id}: «${v.text}»`));
    expect(bad).toEqual([]);
  });
  it("accents are introduced gradually: none in A0–A1.1, some from A1.2, most dialogues from B1", () => {
    const early = items.filter((i) => i.accent && (i.cefr === "A0" || i.cefr === "A1.1")).map((i) => i.id);
    expect(early).toEqual([]);
    const late = items.filter((i) => (i.type === "dialogue" || i.type === "listening") && ["B1", "B2", "C1"].includes(i.cefr));
    expect(late.filter((i) => i.accent).length / late.length).toBeGreaterThanOrEqual(0.75);
  });
});
