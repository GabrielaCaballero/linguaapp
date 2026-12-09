import type { CoursePack } from "../schema";
import { unit as u01 } from "./u01";
import { unit as u02 } from "./u02";
import { unit as u03 } from "./u03";
import { unit as u04 } from "./u04";
import { unit as u05 } from "./u05";
import { unit as u06 } from "./u06";
import { placement } from "./placement";
import { lexicon } from "./lexicon";
import { grammar } from "./grammar";

// Neutral Latin-American Spanish for English speakers, explained in English only (decisions.md
// 2026-12-09). Units 1–6 (A0–A1.1) so far. Hidden from learners until LANG_INFO.es.available is
// true (src/content/languages.ts), after the course is longer and reviewed.
export const course: CoursePack = {
  lang: "es",
  version: "0.1.0",
  units: [u01, u02, u03, u04, u05, u06],
  placement,
  lexicon,
  grammar,
};
