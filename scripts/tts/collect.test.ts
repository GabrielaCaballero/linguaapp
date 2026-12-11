// Lists every text the app can speak (what <Speaker> and speak() receive): items' `spoken`, and
// dialogue / example lines' `spoken ?? target`. Writes scripts/tts/texts.json:
// { it: [{ key, text }], de: [...] }; a text inside an item with `accent` (Spanish dialogues and
// listening) carries `region`, so it is recorded in that region's voice. Run: npm run audio:collect
import { it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { courses } from "@/content";
import { TARGET_LANGS, type TargetLang } from "@/content/schema";
import { audioKey } from "@/lib/audioKey";

it("collect spoken texts", () => {
  const out: Partial<Record<TargetLang, { key: string; text: string; region?: string }[]>> = {};
  for (const lang of TARGET_LANGS) {
    const texts = new Map<string, { text: string; region?: string }>();
    const add = (t: unknown, region: string | undefined) => {
      if (typeof t !== "string" || !t.trim()) return;
      const key = audioKey(t);
      const prev = texts.get(key);
      if (prev !== undefined && prev.text !== t.trim().normalize("NFC")) throw new Error(`audio key collision: «${prev.text}» vs «${t}»`);
      // One file per text: a line that is also a neutral item (or is in two regions' texts) keeps
      // the neutral voice, so words and core sentences always sound the same.
      const r = prev !== undefined && prev.region !== region ? undefined : region;
      texts.set(key, { text: t.trim().normalize("NFC"), ...(r ? { region: r } : {}) });
    };
    const walk = (x: unknown, region: string | undefined) => {
      if (Array.isArray(x)) return x.forEach((y) => walk(y, region));
      if (!x || typeof x !== "object") return;
      const o = x as Record<string, unknown>;
      const r = typeof o.accent === "string" ? o.accent : region;
      // An item, a dialogue turn or an example line: what the app reads aloud.
      if (typeof o.spoken === "string") add(o.spoken, r);
      else if (typeof o.target === "string" && ("who" in o || "gloss" in o)) add(o.target, r);
      for (const v of Object.values(o)) if (v && typeof v === "object") walk(v, r);
    };
    walk(courses[lang], undefined);
    out[lang] = [...texts].map(([key, x]) => ({ key, ...x })).sort((a, b) => a.key.localeCompare(b.key));
  }
  const file = path.join(__dirname, "texts.json");
  fs.writeFileSync(file, JSON.stringify(out, null, 1) + "\n");
  for (const lang of TARGET_LANGS) console.log(`${lang}: ${out[lang]!.length} clips, ${out[lang]!.reduce((n, x) => n + x.text.length, 0)} characters`);
});
