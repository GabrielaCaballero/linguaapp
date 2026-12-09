import type { CoursePack } from "../schema";
import { unit as u01 } from "./u01";
import { unit as u02 } from "./u02";
import { unit as u03 } from "./u03";
import { unit as u04 } from "./u04";
import { unit as u05 } from "./u05";
import { unit as u06 } from "./u06";
import { unit as u07 } from "./u07";
import { unit as u08 } from "./u08";
import { unit as u09 } from "./u09";
import { unit as u10 } from "./u10";
import { unit as u11 } from "./u11";
import { unit as u12 } from "./u12";
import { placement } from "./placement";
import { lexicon } from "./lexicon";
import { grammar } from "./grammar";

// Neutral Latin-American Spanish for English speakers, explained in English only (decisions.md
// 2026-12-09). Units so far: see `units`. Hidden from learners until LANG_INFO.es.available is
// true (src/content/languages.ts), after the course is longer and reviewed.
export const course: CoursePack = {
  lang: "es",
  version: "0.2.0",
  units: [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11, u12],
  placement,
  lexicon,
  grammar,
};
