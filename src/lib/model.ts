// Lingua v2 on-device data model. Everything the app remembers lives in one `DB` object
// (localStorage key "lingua:v2"). The AI-tutor key lives elsewhere ("lingua:llm") and is
// never part of this object, so it can never end up in a backup file.
import type { BaseLang, Cefr, Item, TargetLang } from "@/content/schema";
import { TARGET_LANGS } from "@/content/schema";

export type { BaseLang, Cefr, Item, TargetLang };

/** Levels a goal can aim for. "A1" = end of A1.2. */
export type GoalLevel = "A1.1" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type GoalKind = "level" | "trip" | "steady" | "maintain";

export interface Goal {
  kind: GoalKind;
  /** Target level (level/trip). Trip is A1.1, or the next level for someone already past it. */
  target?: GoalLevel;
  /** YYYY-MM-DD deadline (level/trip). */
  by?: string;
  /** Minutes a day the learner committed to (computed for level/trip, chosen for steady). */
  minutesPerDay: number;
  /** Optional outside class hours per week, credited against the estimate. */
  classHours?: number;
  /** FSRS desired retention: 0.90, or 0.85 for Maintain. */
  retention: number;
  setAt: number;
}

export type Experience = "never" | "bit" | "classes" | "lived";

export interface PlacementResult {
  theta: number;
  se: number;
  cefr: Cefr;
  at: number;
  items: number;
  /** Item ids seeded as "probably known". */
  seeded: number;
}

export interface Course {
  explainIn: BaseLang;
  addedAt: number;
  experience?: Experience;
  goal?: Goal;
  placement?: PlacementResult;
  /** 1-based index of the unit the learner starts / is working on. */
  unit: number;
}

export type Anchor = { slot: "morning" | "commute" | "lunch" | "evening"; time: string };

export interface Settings {
  sessionMinutes: 3 | 5 | 10;
  daysPerWeek: number; // 3..7
  speaking: boolean;
  listening: boolean;
  bridgeTips: boolean;
  speedTimer: boolean;
  sounds: boolean;
  vibration: boolean;
  reduceMotion: "system" | "on";
  theme: "system" | "light" | "dark";
  /** Swiss forms on German words ("CH · In Switzerland: Grüezi"). Missing = on. */
  regionTips?: boolean;
  /** Share usage statistics (app_events). Missing = not asked yet = off. */
  shareStats?: boolean;
  /** How slow the 🐢 "listen slowly" button plays (playback rate). Missing = 0.6. */
  slowRate?: 0.75 | 0.6 | 0.5;
}

export interface Profile {
  appLang: BaseLang;
  courses: Partial<Record<TargetLang, Course>>;
  activeLang: TargetLang;
  anchor?: Anchor;
  settings: Settings;
  onboarded: boolean;
  createdAt: number;
  /** Languages that still need the goal step (v1 upgrade). */
  pendingGoal?: TargetLang[];
  lastBackupAt?: number;
  /** Things shown once (tips, offers). */
  seen?: Record<string, number>;
  /** Last time anything in the profile changed (cross-device sync: newest profile wins). */
  updatedAt?: number;
  /** What the learner wants to be called (greeting, profile). */
  name?: string;
  /** Profile picture: an emoji on a colour, or a photo (stored in the account; cached on the phone). */
  avatar?: Avatar;
}

export interface Avatar {
  emoji?: string;
  color?: string;
  /** Set when a photo was uploaded; the time lets other devices know to fetch the new one. */
  photoAt?: number;
}

/** FSRS card, serialised with epoch-ms dates. */
export interface CardV2 {
  id: string;
  lang: TargetLang;
  due: number;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number; // ts-fsrs State: 0 New, 1 Learning, 2 Review, 3 Relearning
  last_review?: number;
  introducedAt: number;
  /** Seeded by placement as "probably known". */
  seeded?: boolean;
  /**
   * Writing it (typed recall, tables) has its own memory (owner, 2026-12-07): failing to type a
   * sentence you understand no longer resets the whole item, so it stops coming back everywhere.
   * The fields above are understanding (pick, listen, build). `misses`: typed misses in a row.
   */
  write?: FsrsState & { misses?: number };
}

export type FsrsState = Pick<CardV2, "due" | "stability" | "difficulty" | "elapsed_days" | "scheduled_days" | "learning_steps" | "reps" | "lapses" | "state" | "last_review">;

export type Verdict = "correct" | "almost" | "wrong";
export type Confidence = "sure" | "think" | "guess";
export type Rating = 1 | 2 | 3 | 4; // Again Hard Good Easy
export type GradeSource = "checker" | "llm" | "override";

export type Mode =
  | "guess"
  | "recognize"
  | "recall"
  | "tiles"
  | "listen"
  | "article"
  | "pick-spelling"
  | "question"
  | "speed"
  | "table";

export interface ReviewLog {
  t: number;
  id: string;
  lang: TargetLang;
  mode: Mode;
  verdict: Verdict;
  rating: Rating;
  source: GradeSource;
  confidence?: Confidence;
  ms?: number;
  /** Days since the previous review of this card (for "remembered after a week"). */
  gap?: number;
  /** Sync: this answer is safely in the account's history (so the phone may drop it later). */
  up?: true;
  /** The "try" right after a learn card: practice, not memory. Never counts as "to fix". */
  practice?: true;
}

export interface SessionRecord {
  t: number;
  lang: TargetLang;
  seconds: number;
  tasks: number;
  graded: number;
  correct: number;
  newItems: number;
  stronger: number;
  toFix: string[];
}

export type AppEvent =
  | { t: number; type: "session_start"; lang: TargetLang; mode: string }
  | { t: number; type: "session_end"; lang: TargetLang; seconds: number; tasks: number }
  | { t: number; type: "answer"; itemId: string; mode: Mode; verdict: Verdict; rating: Rating; source: GradeSource; ms: number }
  | { t: number; type: "goal_set"; lang: TargetLang; kind: GoalKind; minutes: number }
  | { t: number; type: "placement_done"; lang: TargetLang; cefr: Cefr; items: number }
  | { t: number; type: "checkin_choice"; lang: TargetLang; choice: string }
  | { t: number; type: "alt_candidate"; itemId: string; text: string }
  | { t: number; type: "rest"; itemId: string; days: number };

export const MAX_REVIEWS = 20_000;
export const MAX_EVENTS = 10_000;
/**
 * Signed in, the phone keeps only this many days of answer history and on-device events;
 * older answers live in the account. Card schedules, goals and settings are always kept.
 */
export const LOCAL_HISTORY_DAYS = 45;

export interface DB {
  version: 2;
  profile: Profile;
  cards: Record<string, CardV2>;
  reviews: ReviewLog[];
  sessions: SessionRecord[];
  custom: Item[];
  events: AppEvent[];
  /** v1 Ties log, kept only until the learner has been offered a download once. */
  legacyTies?: unknown[];
  /**
   * Sync: changes when the learner deliberately replaces everything (Reset, import, "Use
   * this device"). Devices on a different epoch take the server copy instead of merging.
   */
  epoch?: string;
  /** Sync: things removed on purpose, so a merge with another device doesn't bring them back. */
  deleted?: Tombstones;
}

export interface Tombstones {
  /** Course language → when it was removed. */
  courses?: Partial<Record<TargetLang, number>>;
  /** Custom word id → when it was removed. */
  custom?: Record<string, number>;
}

export const DEFAULT_SETTINGS: Settings = {
  sessionMinutes: 5,
  daysPerWeek: 5,
  speaking: false,
  listening: true,
  bridgeTips: true,
  speedTimer: true,
  sounds: false,
  vibration: true,
  reduceMotion: "system",
  theme: "system",
};

export function emptyDB(now = Date.now(), appLang: BaseLang = "es"): DB {
  return {
    version: 2,
    profile: {
      appLang,
      courses: {},
      activeLang: "it",
      settings: { ...DEFAULT_SETTINGS },
      onboarded: false,
      createdAt: now,
    },
    cards: {},
    reviews: [],
    sessions: [],
    custom: [],
    events: [],
  };
}

export const LANGS: TargetLang[] = [...TARGET_LANGS];
