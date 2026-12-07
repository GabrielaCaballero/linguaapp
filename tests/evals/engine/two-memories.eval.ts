// Category: engine — understanding and writing are remembered separately (owner, 2026-12-07):
// a sentence you understand but mistype stops coming back everywhere; after two typed misses you
// build it with tiles first; one that keeps tripping you up can rest a week.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { courses } from "@/content";
import { emptyDB, type CardV2, type DB } from "@/lib/model";
import { DAY } from "@/lib/dates";
import { isDue, isTiresome, newCard, schedule } from "@/lib/scheduler";
import { chooseMode, typingArm } from "@/lib/session";

let db: DB;
vi.mock("@/lib/store", () => ({
  getDB: () => db,
  update: (f: (d: DB) => DB) => {
    db = f(db);
  },
  logEvent: () => {},
}));
const { recordAnswer, restItem } = await import("@/lib/actions");

const NOW = new Date(2026, 11, 7, 18, 0).getTime();
const sentence = courses.de.units.flatMap((u) => u.items).find((i) => i.type === "sentence" && i.target.split(" ").length >= 3 && typingArm(i.id) === "typing")!;

/** A sentence you understand well: understanding memory 10 days strong, next due in a week. */
function understood(): CardV2 {
  let c: CardV2 = newCard(sentence.id, "de", NOW - 30 * DAY);
  c = schedule(c, 3, NOW - 20 * DAY);
  c = schedule(c, 3, NOW - 10 * DAY);
  return { ...c, due: NOW + 7 * DAY };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  db = emptyDB(NOW);
  db.cards[sentence.id] = understood();
});

const typed = (verdict: "correct" | "wrong") => recordAnswer({ item: sentence, mode: "recall", verdict, source: "checker", ms: 4000, reschedule: true });

describe("two memories: understanding and writing", () => {
  it("a typing miss doesn't reset what you understand", () => {
    const before = db.cards[sentence.id];
    typed("wrong");
    const c = db.cards[sentence.id];
    expect(c.stability).toBe(before.stability);
    expect(c.due).toBe(before.due);
    expect(c.lapses).toBe(before.lapses);
    expect(c.write?.misses).toBe(1);
    expect(c.write!.due).toBeGreaterThan(NOW + DAY); // a miss rests ≥ 2 days, not later today
  });
  it("a review asks for what's due: writing when writing is due, understanding otherwise", () => {
    typed("wrong");
    const c = db.cards[sentence.id];
    const ctx = { canListen: false, shift: 0, role: "review" as const };
    expect(chooseMode(sentence, { ...c, write: { ...c.write!, misses: 0, due: NOW - 1 } }, { ...ctx, now: NOW })).toBe("recall");
    expect(chooseMode(sentence, { ...c, due: NOW - 1, write: { ...c.write!, misses: 0, due: NOW + 5 * DAY } }, { ...ctx, now: NOW })).not.toBe("recall");
    expect(isDue({ ...c, write: { ...c.write!, due: NOW - 1 } }, NOW)).toBe(true);
  });
  it("after two typed misses in a row: build it with tiles, then typing comes back", () => {
    typed("wrong");
    typed("wrong");
    const c = db.cards[sentence.id];
    expect(c.write?.misses).toBe(2);
    expect(chooseMode(sentence, { ...c, write: { ...c.write!, due: NOW - 1 } }, { canListen: false, shift: 0, role: "review", now: NOW })).not.toBe("recall");
    recordAnswer({ item: sentence, mode: "tiles", verdict: "correct", source: "checker", ms: 4000, reschedule: true });
    expect(db.cards[sentence.id].write?.misses).toBe(1);
  });
  it("typing it right also refreshes understanding when that is due", () => {
    db.cards[sentence.id] = { ...db.cards[sentence.id], due: NOW - 1 };
    typed("correct");
    const c = db.cards[sentence.id];
    expect(c.due).toBeGreaterThan(NOW);
    expect(c.write?.misses).toBe(0);
  });
  it("a sentence missed again and again can rest a week", () => {
    for (let k = 0; k < 3; k++) typed("wrong");
    expect(isTiresome(db.cards[sentence.id])).toBe(true);
    restItem(sentence.id);
    const c = db.cards[sentence.id];
    expect(c.due).toBeGreaterThanOrEqual(NOW + 7 * DAY);
    expect(c.write!.due).toBeGreaterThanOrEqual(NOW + 7 * DAY);
    expect(c.write!.misses).toBe(0);
  });
});
