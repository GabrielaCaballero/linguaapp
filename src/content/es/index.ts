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
import { unit as u13 } from "./u13";
import { unit as u14 } from "./u14";
import { unit as u15 } from "./u15";
import { unit as u16 } from "./u16";
import { unit as u17 } from "./u17";
import { unit as u18 } from "./u18";
import { unit as u19 } from "./u19";
import { unit as u20 } from "./u20";
import { unit as u21 } from "./u21";
import { unit as u22 } from "./u22";
import { unit as u23 } from "./u23";
import { unit as u24 } from "./u24";
import { unit as u25 } from "./u25";
import { unit as u26 } from "./u26";
import { unit as u27 } from "./u27";
import { unit as u28 } from "./u28";
import { unit as u29 } from "./u29";
import { unit as u30 } from "./u30";
import { placement } from "./placement";
import { lexicon } from "./lexicon";
import { grammar } from "./grammar";

// Neutral Latin-American Spanish for English speakers, explained in English only (decisions.md
// 2026-12-09). Units so far: see `units`. Hidden from learners until LANG_INFO.es.available is
// true (src/content/languages.ts), after the course is longer and reviewed.
export const course: CoursePack = {
  lang: "es",
  version: "0.5.0",
  units: [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11, u12, u13, u14, u15, u16, u17, u18, u19, u20, u21, u22, u23, u24, u25, u26, u27, u28, u29, u30],
  placement,
  lexicon,
  grammar,
};
