// The courses the content evals cover: every registered course that has units (a new course is
// checked as soon as its first unit lands, before it's shown to learners).
import { courses } from "@/content";
import { TARGET_LANGS, type TargetLang } from "@/content/schema";

export const COURSE_LANGS: TargetLang[] = TARGET_LANGS.filter((l) => courses[l].units.length > 0);

const RANK = ["A0", "A1.1", "A1.2", "A2", "B1", "B2", "C1", "C2"];
/** Whether a course has units at `level` or above. A course still being written (Spanish so far
 *  stops at A1.1) is checked on everything it has; checks about levels it hasn't reached wait. */
export const reaches = (lang: TargetLang, level: string): boolean => courses[lang].units.some((u) => RANK.indexOf(u.cefr) >= RANK.indexOf(level));
