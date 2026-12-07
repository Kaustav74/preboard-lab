import { useEffect, useMemo, useRef, useState } from "react";
import { freshQuestion, markAnswer } from "@/lib/practice.functions";
import { BANK } from "@/lib/question-bank";
import { deskMark } from "@/lib/mark-desk";
import type { Attempt, Level, PracticeQuestion, Review, TopicId } from "@/lib/practice-types";
import { TOPICS } from "@/lib/practice-types";

const STORAGE_KEY = "preboard-lab-attempts";
const staticSite = import.meta.env.VITE_STATIC_SITE === "true";

type LevelFilter = Level | "all";

function poolFor(topic: TopicId, level: LevelFilter): PracticeQuestion[] {
  const sameTopic = BANK.filter((question) => question.topic === topic);
  if (level === "all") return sameTopic;
  const filtered = sameTopic.filter((question) => question.level === level);
  return filtered.length > 0 ? filtered : sameTopic;
}

function stepInPool(topic: TopicId, level: LevelFilter, currentId: string, direction: 1 | -1): PracticeQuestion {
  const list = poolFor(topic, level);
  const index = list.findIndex((question) => question.id === currentId);
  if (index < 0) return list[0];
  return list[(index + direction + list.length) % list.length];
}

function readAttempts(): Attempt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === "object" && "review" in item && "question" in item)
      .slice(0, 300) as Attempt[];
  } catch {
    return [];
  }
}

function verdictCopy(verdict: Review["verdict"]): string {
  if (verdict === "nailed") return "On the mark";
  if (verdict === "close") return "Close";
  return "Not yet";
}

function verdictTone(verdict: Review["verdict"]): string {
  if (verdict === "nailed") return "bg-forest-soft text-forest";
  if (verdict === "close") return "bg-amber-soft text-amber";
  return "bg-rose-soft text-rose";
}

export function PracticeDesk() {
  const opening = BANK[0];
  const [topic, setTopic] = useState<TopicId>(opening.topic);
  const [level, setLevel] = useState<LevelFilter>("all");
  const [question, setQuestion] = useState<PracticeQuestion>(opening);
  const [answer, setAnswer] = useState(opening.starter);
  const [review, setReview] = useState<Review | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [busy, setBusy] = useState<"check" | "fresh" | null>(null);
  const [note, setNote] = useState("");
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [ready, setReady] = useState(false);
  const reviewRef = useRef<HTMLElement | null>(null);
  const checkRef = useRef<() => Promise<void>>(async () => {});

  useEffect(() => {
    setAttempts(readAttempts());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts.slice(0, 300)));
  }, [attempts, ready]);

  const average = useMemo(() => {
    if (attempts.length === 0) return null;
    const total = attempts.reduce((sum, item) => sum + item.review.score, 0);
    return Math.round((total / attempts.length) * 10) / 10;
  }, [attempts]);

  const topicCount = attempts.filter((item) => item.question.topic === topic).length;
  const pool = poolFor(topic, level);
  const place = pool.findIndex((item) => item.id === question.id);
  const nailedIds = new Set(
    attempts.filter((item) => item.review.score >= 8).map((item) => item.question.id),
  );
  const topicNailed = BANK.filter((item) => item.topic === topic && nailedIds.has(item.id)).length;
  const topicTotal = BANK.filter((item) => item.topic === topic).length;

  function loadQuestion(next: PracticeQuestion, notice = "") {
    setQuestion(next);
    setTopic(next.topic);
    setAnswer(next.starter);
    setReview(null);
    setHintOpen(false);
    setNote(notice);
  }

  async function check() {
    if (busy) return;
    setBusy("check");
    setNote("");
    const snapshot = answer;
    const current = question;
    if (staticSite) {
      const marked = deskMark(current, snapshot);
      setReview(marked);
      setAttempts((prev) => [
        {
          id: `${current.id}-${Date.now()}`,
          at: Date.now(),
          question: current,
          answer: snapshot,
          review: marked,
        },
        ...prev,
      ].slice(0, 300));
      setNote("Marked on this page from the expected patterns.");
      setBusy(null);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      reviewRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      return;
    }
    try {
      const marked = await markAnswer({ data: { question: current, answer: snapshot } });
      setReview(marked);
      setAttempts((prev) => [
        {
          id: `${current.id}-${Date.now()}`,
          at: Date.now(),
          question: current,
          answer: snapshot,
          review: marked,
        },
        ...prev,
      ].slice(0, 300));
    } catch {
      const marked = deskMark(current, snapshot);
      setReview(marked);
      setNote("Marked from the expected patterns. The marker didn't answer this time.");
    } finally {
      setBusy(null);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      reviewRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
  }

  checkRef.current = check;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        void checkRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function invent() {
    if (busy) return;
    if (staticSite) {
      loadQuestion(
        stepInPool(topic, level, question.id, 1),
        "This published copy walks the 100-question set.",
      );
      return;
    }
    setBusy("fresh");
    setNote("");
    try {
      const result = await freshQuestion({
        data: {
          topic,
          level,
          avoidTitles: [question.title, ...attempts.slice(0, 6).map((item) => item.question.title)],
        },
      });
      if (result.question) {
        loadQuestion(result.question, "Fresh question, written for this sitting.");
      } else {
        loadQuestion(
          stepInPool(topic, level, question.id, 1),
          "Couldn't write a new one just now. Here's the next from the set.",
        );
      }
    } catch {
      loadQuestion(
        stepInPool(topic, level, question.id, 1),
        "Couldn't write a new one just now. Here's the next from the set.",
      );
    } finally {
      setBusy(null);
    }
  }

  const language = question.topic === "sql" ? "SQL" : "Python";

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-amber uppercase">Class 12 · CS practical</p>
            <h1 className="font-serif text-3xl leading-tight text-ink">PreBoard Lab</h1>
          </div>
          <p className="text-right text-sm text-muted">
            <span className="block font-serif text-2xl leading-none text-ink tabular-nums">
              {average === null ? "—" : average}
            </span>
            {average === null ? "no marks yet" : `average of ${attempts.length}`}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-8">
        <aside className="flex flex-col gap-4">
          <nav aria-label="Topics" className="flex gap-2 overflow-x-auto lg:flex-col">
            {TOPICS.map((item) => {
              const selected = item.id === topic;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => loadQuestion(poolFor(item.id, level)[0])}
                  className={
                    "min-h-11 shrink-0 rounded-lg border px-3 py-2 text-left " +
                    (selected
                      ? "border-amber bg-amber-soft text-ink"
                      : "border-line bg-card text-ink hover:border-amber")
                  }
                >
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-xs text-muted">{item.blurb}</span>
                </button>
              );
            })}
          </nav>
          <div className="hidden text-sm text-muted lg:block">
            <p className="font-medium text-ink">
              {topicNailed} of {topicTotal} at 8 or above
            </p>
            <p className="mt-1">{topicCount} answers checked in this topic.</p>
            <p className="mt-2">The paper sets one program. No choice. Walk the whole set.</p>
          </div>
        </aside>

        <main className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ["all", "All"],
                ["warm-up", "Warm-up"],
                ["board", "Board style"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={level === value}
                onClick={() => setLevel(value)}
                className={
                  "min-h-11 rounded-lg border px-3 text-sm " +
                  (level === value ? "border-ink bg-ink text-card" : "border-line bg-card text-ink")
                }
              >
                {label}
              </button>
            ))}
          </div>

          <article className="rounded-xl border border-line bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-amber-soft px-2 py-1 text-xs font-medium text-amber">
                {question.level === "board" ? "Board style" : "Warm-up"}
              </span>
              <span className="text-xs text-muted">
                {place >= 0 ? `${place + 1} of ${pool.length}` : `${pool.length} in this filter`}
                {" · "}
                {language}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl text-ink">{question.title}</h2>
            <p className="mt-2 text-pretty text-ink">{question.prompt}</p>
            {question.setup ? (
              <pre className="mt-4 overflow-x-auto rounded-lg bg-paper p-3 font-mono text-xs leading-relaxed text-ink">
                {question.setup}
              </pre>
            ) : null}
            <button
              type="button"
              onClick={() => setHintOpen((open) => !open)}
              className="mt-3 min-h-11 text-sm font-medium text-amber"
            >
              {hintOpen ? "Hide hint" : "Show hint"}
            </button>
            {hintOpen ? <p className="text-sm text-muted">{question.hint}</p> : null}
          </article>

          <section className="rounded-xl border border-line bg-card p-4 sm:p-5">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <label htmlFor="answer" className="text-sm font-medium text-ink">
                Your answer
              </label>
              <span className="text-xs text-muted">{language}</span>
            </div>
            <textarea
              id="answer"
              value={answer}
              spellCheck={false}
              onChange={(event) => {
                setAnswer(event.target.value);
                if (review) setReview(null);
              }}
              className="editor-area min-h-64 w-full resize-y rounded-lg bg-editor p-3 font-mono text-sm leading-relaxed text-editor-fg"
            />
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => void check()}
                disabled={busy !== null}
                className="min-h-11 rounded-lg bg-ink px-4 text-sm font-medium text-card disabled:opacity-50"
              >
                {busy === "check" ? "Marking…" : "Check answer"}
              </button>
              <button
                type="button"
                onClick={() => loadQuestion(stepInPool(topic, level, question.id, -1))}
                disabled={busy !== null}
                className="min-h-11 rounded-lg border border-line bg-card px-4 text-sm font-medium text-ink disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => loadQuestion(stepInPool(topic, level, question.id, 1))}
                disabled={busy !== null}
                className="min-h-11 rounded-lg border border-line bg-card px-4 text-sm font-medium text-ink disabled:opacity-50"
              >
                Next in the set
              </button>
              <button
                type="button"
                onClick={() => void invent()}
                disabled={busy !== null}
                className="min-h-11 rounded-lg border border-amber bg-amber-soft px-4 text-sm font-medium text-ink disabled:opacity-50"
              >
                {staticSite ? "Another from the set" : busy === "fresh" ? "Writing…" : "Generate a new one"}
              </button>
            </div>
            <p className="mt-2 text-xs text-muted">
              {staticSite
                ? "Ctrl + Enter checks on this page. Next walks the set."
                : "Ctrl + Enter checks. Generating a new question uses one write."}
            </p>
            {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
          </section>

          <section ref={reviewRef} aria-live="polite" className="min-h-8">
            {review ? <ReviewCard review={review} /> : null}
          </section>

          <section className="rounded-xl border border-line bg-card p-4 sm:p-5">
            <h2 className="font-serif text-xl text-ink">Recent marks</h2>
            {attempts.length === 0 ? (
              <p className="mt-2 text-sm text-muted">Nothing marked yet. Write an answer and check it.</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-2">
                {attempts.slice(0, 8).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuestion(item.question);
                        setTopic(item.question.topic);
                        setAnswer(item.answer);
                        setReview(item.review);
                        setHintOpen(false);
                        setNote("Opened a marked attempt.");
                      }}
                      className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-left hover:border-amber"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-ink">{item.question.title}</span>
                        <span className="block text-xs text-muted">
                          {TOPICS.find((entry) => entry.id === item.question.topic)?.label}
                          {item.review.source === "grok" ? " · marked in full" : " · pattern check"}
                        </span>
                      </span>
                      <span className={`shrink-0 rounded-lg px-2 py-1 text-sm tabular-nums ${verdictTone(item.review.verdict)}`}>
                        {item.review.score}/10
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-xl border border-line bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`inline-block rounded-lg px-2 py-1 text-xs font-medium ${verdictTone(review.verdict)}`}>
            {verdictCopy(review.verdict)}
          </p>
          <p className="mt-2 text-pretty text-ink">{review.summary}</p>
          <p className="mt-1 text-xs text-muted">
            {review.source === "grok"
              ? "Marked in full, including logic."
              : "Pattern check only. It catches missing pieces, not every logic slip."}
          </p>
        </div>
        <p className="font-serif text-4xl leading-none text-ink tabular-nums">{review.score}</p>
      </div>

      {review.mistakes.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-3">
          {review.mistakes.map((mistake, index) => (
            <li key={`${mistake.line}-${index}`} className="rounded-lg border border-line border-l-4 border-l-rose bg-rose-soft px-3 py-3">
              <p className="text-sm font-medium text-ink">{mistake.line}</p>
              <p className="mt-1 text-sm text-ink">{mistake.why}</p>
              <p className="mt-1 text-sm text-rose">{mistake.fix}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-forest">No mistakes flagged.</p>
      )}

      {review.good.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-1">
          {review.good.map((item) => (
            <li key={item} className="text-sm text-forest">
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      <details className="mt-4 rounded-lg border border-line bg-paper p-3">
        <summary className="text-sm font-medium text-ink">Model answer</summary>
        <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">
          {review.model}
        </pre>
      </details>
    </article>
  );
}
