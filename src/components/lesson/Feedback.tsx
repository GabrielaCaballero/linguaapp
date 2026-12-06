"use client";

import { RegionTips } from "./RegionTips";
import { useEffect, useRef, useState } from "react";
import type { BaseLang, GrammarPoint, Item } from "@/content/schema";
import type { Verdict } from "@/lib/model";
import type { Dict } from "@/lib/i18n";
import type { CheckResult } from "@/lib/check";
import { gl, per } from "@/lib/content";
import { Icon } from "../icons";
import { Speaker, type CellResult } from "./Exercises";
import { ReportProblem } from "./ReportProblem";

export interface TutorView {
  status: "checking" | "done" | "failed" | "unsure";
  text?: string;
  raised?: boolean;
  why?: string;
  whyLoading?: boolean;
}

export function Feedback({
  t,
  item,
  base,
  verdict,
  check,
  text,
  canListen,
  onContinue,
  onRight,
  canOverride,
  overridden,
  tutor,
  onWhy,
  grammar,
  onRule,
  cells,
  choice,
  mode,
  copied,
  onRest,
}: {
  t: Dict;
  item: Item;
  base: BaseLang;
  verdict: Verdict;
  check?: CheckResult;
  text?: string;
  canListen: boolean;
  onContinue: () => void;
  onRight: () => void;
  canOverride: boolean;
  overridden: boolean;
  tutor?: TutorView;
  onWhy?: () => void;
  /** The grammar point behind this item or mistake: one line here, the full card one tap away. */
  grammar?: GrammarPoint;
  onRule?: () => void;
  /** Table exercises: every cell's result. */
  cells?: CellResult[];
  /** Multiple choice: the option picked and the right one. */
  choice?: { picked: string; answer: string };
  /** The exercise, sent with a content report. */
  mode?: string;
  /** The learner said "I don't know" and typed the answer shown: say so kindly, not "Not quite". */
  copied?: boolean;
  /** A sentence missed again and again: offer to let it rest a week (owner, 2026-12-07). */
  onRest?: () => void;
}) {
  const btn = useRef<HTMLButtonElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    // Focus Continue a beat later so the Enter that submitted the answer can't also press it.
    const focusId = setTimeout(() => btn.current?.focus({ preventScroll: true }), 250);
    const onKey = (e: KeyboardEvent) => {
      // Not while typing a report or with a sheet open: Enter there isn't "continue".
      const el = e.target as HTMLElement | null;
      if (el?.closest?.("textarea, input, [role=dialog]") || document.querySelector(".sheet[role=dialog]")) return;
      if (e.key === "Enter") {
        e.preventDefault();
        onContinue();
      }
    };
    const id = setTimeout(() => window.addEventListener("keydown", onKey), 300);
    return () => {
      clearTimeout(id);
      clearTimeout(focusId);
      window.removeEventListener("keydown", onKey);
    };
  }, [onContinue]);

  const v = overridden ? "correct" : verdict;
  const choiceAnswerDiffers = !!choice && choice.answer !== item.target && choice.answer !== gl(item.gloss, base);
  const cls = copied ? "almost" : v === "correct" ? "ok" : v === "almost" ? "almost" : "miss";
  const head = copied ? t.copiedHead : v === "correct" ? t.correct : v === "almost" ? t.almost : t.notQuite;
  const icon = copied ? "check" : v === "correct" ? "check" : v === "almost" ? "tilde" : "x";
  const noteArg = check?.reason === "umlaut" ? umlautPair(check.detail?.got ?? "", check.detail?.want ?? item.target) : check?.detail?.want ?? item.target;
  const reasonNote = check?.note && v === "correct" ? t.notes[check.note]?.(item.target) : check?.reason && t.notes[check.reason] ? t.notes[check.reason](noteArg) : undefined;
  // The grammar line is for real mistakes; a typo or missing accent ("almost") gets no rule text.
  // A table counts as a real mistake when any cell is wrong, even if the table as a whole is "almost".
  const realMistake = !overridden && !copied && (v === "wrong" || !!check?.ruleId || (cells ?? []).some((c) => c.verdict === "wrong"));
  const ruleLine = grammar && realMistake ? gl(grammar.short, base) : undefined;
  const line = copied ? t.copiedLine : overridden ? t.countedRight : check?.feedback ?? reasonNote ?? (v !== "correct" ? per(item.note, base) ?? ruleLine : undefined);
  const annots = v !== "correct" && item.annot ? Object.entries(item.annot) : [];
  const missed = (cells ?? []).filter((c) => c.verdict !== "correct");
  const full = per(item.note, base);
  const btnCls = v === "correct" ? "btn-ok" : v === "almost" ? "btn-almost" : "btn-primary";

  return (
    <div className={`fb ${cls}`} role="status" aria-live="polite">
      <div className="fb-head">
        <span className="fb-icon">
          <Icon name={icon} size={20} strokeWidth={3} className="draw" />
        </span>
        <span className="grow">{head}</span>
        {canListen && <Speaker text={item.spoken} lang={item.lang} label={t.listen} auto={v === "wrong"} />}
      </div>
      <div>
        {/* A question's right answer is its option ("Come si chiama?"), not the item's headword. */}
        {choiceAnswerDiffers ? (
          <div className="fb-word">{choice!.answer}</div>
        ) : (
          <>
            <div className="fb-word" lang={item.lang}>{item.target}</div>
            <div className="label">{gl(item.gloss, base)}</div>
          </>
        )}
        {choice && v !== "correct" && choice.picked !== choice.answer && (
          <div className="caption" style={{ marginTop: 4 }}>
            {t.youPicked}: <span style={{ textDecoration: "line-through" }}>{choice.picked}</span>
          </div>
        )}
        {text && v !== "correct" && !copied && (
          <div className="caption" style={{ marginTop: 4 }}>
            {t.yourAnswer}: <span lang={item.lang} style={{ textDecoration: "line-through" }}>{text}</span>
          </div>
        )}
      </div>
      {line && (
        <div className="fb-note row" style={{ alignItems: "flex-start", gap: 6 }}>
          <span className="grow">{line}</span>
          {full && full !== line && (
            <button type="button" className="icon-btn" style={{ width: 32, height: 32, color: "inherit" }} aria-label={t.more} aria-expanded={more} onClick={() => setMore((x) => !x)}>
              <Icon name="info" size={18} />
            </button>
          )}
        </div>
      )}
      <RegionTips item={item} base={base} t={t} />
      {missed.length > 0 && (
        <ul className="fb-note" style={{ margin: 0, paddingLeft: 18 }}>
          {missed.map((c) => (
            <li key={c.label}>
              <span lang={item.lang}>{c.label}: <b>{c.expected}</b></span>
              {c.text.trim() ? <> · {t.yourAnswer}: <span lang={item.lang}>{c.text}</span></> : null}
              {c.otherCell ? <> — {t.otherCell(c.otherCell)}</> : null}
            </li>
          ))}
        </ul>
      )}
      {annots.length > 0 && (
        <div className="fb-note">
          <span className="caption">{t.inThisSentence}</span>
          {annots.map(([w, g]) => (
            <div key={w}>
              <b lang={item.lang}>{w}</b> — {gl(g, base)}
            </div>
          ))}
        </div>
      )}
      {grammar && realMistake && (
        <div className="fb-note">
          {ruleLine && ruleLine !== line && <div style={{ marginBottom: 4 }}>{ruleLine}</div>}
          {onRule && (
            <button type="button" className="link" onClick={onRule}>
              {t.seeRule}: {gl(grammar.title, base)}
            </button>
          )}
        </div>
      )}
      {more && full && (
        <div className="fb-note muted">
          {full}
          {item.example && (
            <div style={{ marginTop: 4 }}>
              <span lang={item.lang} className="display">{item.example.target}</span> — {gl(item.example.gloss, base)}
            </div>
          )}
        </div>
      )}
      {tutor && (
        <div className="fb-tutor" aria-live="polite">
          {tutor.status === "checking" && (
            <span className="row" style={{ gap: 8 }}>
              <Icon name="sparkle" size={16} /> {t.tutorChecking} <span className="dots3"><i /><i /><i /></span>
            </span>
          )}
          {tutor.status === "unsure" && (
            <span><b>{t.tutorSays}</b> {t.tutorUnsure} {t.courseAnswer}: <span lang={item.lang}>{item.target}</span></span>
          )}
          {tutor.status === "done" && (
            <span>
              <b>{t.tutorSays}</b> {tutor.raised ? t.tutorRaised + " " : ""}
              {tutor.text}
            </span>
          )}
          {tutor.why && <div style={{ marginTop: 6 }}>{tutor.why}</div>}
          {onWhy && !tutor.why && tutor.status !== "checking" && (
            <button type="button" className="link" onClick={onWhy} disabled={tutor.whyLoading}>
              {tutor.whyLoading ? "…" : t.why}
            </button>
          )}
        </div>
      )}
      <div className="fb-actions">
        {canOverride && !overridden && v !== "correct" && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRight}>
            {t.iWasRight}
          </button>
        )}
        <button type="button" ref={btn} className={`btn ${btnCls}`} style={{ flex: 1 }} onClick={onContinue}>
          {t.continue}
        </button>
      </div>
      {onRest && v !== "correct" && <RestOffer t={t} onRest={onRest} />}
      <ReportProblem t={t} item={item} base={base} verdict={v} text={text} mode={mode} />
    </div>
  );
}

function RestOffer({ t, onRest }: { t: Dict; onRest: () => void }) {
  const [done, setDone] = useState(false);
  if (done) return <div className="caption report-sent" role="status">{t.restDone}</div>;
  return (
    <div className="card-soft label rest-offer">
      <span className="grow">{t.restAsk}</span>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => { onRest(); setDone(true); }}>
        {t.restYes}
      </button>
    </div>
  );
}

/** "ü ≠ u · Tschüss": the actual umlaut the learner dropped. */
function umlautPair(got: string, want: string): string {
  const plain: Record<string, string> = { ä: "a", ö: "o", ü: "u", Ä: "A", Ö: "O", Ü: "U" };
  for (const c of want) if (plain[c] && !got.includes(c)) return `${c} ≠ ${plain[c]} · ${want}`;
  return want;
}
