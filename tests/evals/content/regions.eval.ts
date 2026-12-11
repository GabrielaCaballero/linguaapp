// Category: content — regional word forms (decisions.md 2026-12-11). Spanish words and phrases may
// list how Mexico, Argentina or Spain say them (`variants`). Every region must be one the course
// allows, and the learner still answers in neutral Spanish: voseo and vosotros are tips only.
import { describe, expect, it } from "vitest";
import { courses } from "@/content";
import { VARIANT_REGIONS, type TargetLang } from "@/content/schema";

for (const [lang, c] of Object.entries(courses) as [TargetLang, (typeof courses)[TargetLang]][]) {
  const allowed = VARIANT_REGIONS[lang];
  if (!allowed) continue;
  const items = c.units.flatMap((u) => u.items);
  describe(`regions · ${lang}`, () => {
    it("variants: every region tag is valid for this course", () => {
      const bad = items.flatMap((i) => (i.variants ?? []).filter((v) => !allowed.includes(v.region)).map((v) => `${i.id}: ${v.region} «${v.text}»`));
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
});
