"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/components/ui/cn";

type Job = { id: string; time: string; title: string; place: string; done: boolean };
type State = "todo" | "saved" | "syncing" | "synced";

const SYNC_STEP = 700; // ms between jobs syncing, so you can watch them go one by one

/**
 * The Mobile page's signature: an example field app you can switch offline.
 * Finish a job with the signal off and it's saved on the phone; switch the
 * signal back on and the saved jobs sync one at a time. The switch is a real
 * switch (keyboard and screen reader), and a live region says what happened.
 * The app uses the example's own orange so it reads as a client's app, not ours.
 */
export default function OfflineDemo({ jobs }: { jobs: Job[] }) {
  const [online, setOnline] = useState(true);
  const [states, setStates] = useState<Record<string, State>>(() =>
    Object.fromEntries(jobs.map((j) => [j.id, j.done ? "synced" : "todo"])),
  );
  const [message, setMessage] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const later = (fn: () => void, ms: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timers.current.push(window.setTimeout(fn, reduce ? 0 : ms));
  };

  const set = (id: string, s: State) => setStates((prev) => ({ ...prev, [id]: s }));

  function finish(job: Job) {
    if (online) {
      set(job.id, "syncing");
      later(() => {
        set(job.id, "synced");
        setMessage(`${job.title}: finished and synced.`);
      }, SYNC_STEP);
    } else {
      set(job.id, "saved");
      setMessage(`${job.title}: no signal, so it's saved on the phone.`);
    }
  }

  function toggle() {
    const next = !online;
    setOnline(next);
    if (!next) {
      setMessage("Signal off. The app keeps working.");
      return;
    }
    const waiting = jobs.filter((j) => states[j.id] === "saved");
    if (!waiting.length) {
      setMessage("Signal back on.");
      return;
    }
    setMessage(`Signal back on. Syncing ${waiting.length} saved ${waiting.length === 1 ? "job" : "jobs"}.`);
    waiting.forEach((j, i) => {
      later(() => set(j.id, "syncing"), i * SYNC_STEP);
      later(
        () => {
          set(j.id, "synced");
          if (i === waiting.length - 1)
            setMessage(
              waiting.length === 1 ? "The saved job has synced." : `All ${waiting.length} saved jobs have synced.`,
            );
        },
        (i + 1) * SYNC_STEP,
      );
    });
  }

  function reset() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setOnline(true);
    setStates(Object.fromEntries(jobs.map((j) => [j.id, j.done ? "synced" : "todo"])));
    setMessage("Demo reset.");
  }

  const saved = jobs.filter((j) => states[j.id] === "saved").length;
  const syncing = jobs.some((j) => states[j.id] === "syncing");
  const inOffice = jobs.filter((j) => states[j.id] === "synced").length;
  const changed = jobs.some((j) => states[j.id] !== (j.done ? "synced" : "todo")) || !online;

  return (
    <div className="flex flex-col items-center">
      {/* The control: outside the phone, so it reads as "you", not the app */}
      <div className="flex items-center gap-4 rounded-full border border-line bg-white py-2 pl-5 pr-2 shadow-hairline">
        <span id="signal-label" className="text-base font-medium text-ink">
          Phone signal
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={online}
          aria-labelledby="signal-label"
          onClick={toggle}
          className={cn(
            "relative inline-flex h-9 w-[4.75rem] shrink-0 items-center rounded-full transition-colors duration-(--dur-base) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
            online ? "bg-brand" : "bg-line-strong",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "absolute text-xs font-semibold transition-opacity",
              online ? "left-3 text-white" : "right-3 text-ink-2",
            )}
          >
            {online ? "On" : "Off"}
          </span>
          <span
            aria-hidden
            className={cn(
              "absolute top-1 size-7 rounded-full bg-white shadow-hairline transition-[left] duration-(--dur-base) ease-standard motion-reduce:transition-none",
              online ? "left-[calc(100%-2rem)]" : "left-1",
            )}
          />
        </button>
      </div>

      {/* The phone, and beside it (wide screens) the office it syncs to: dots run
          along the line while a job is syncing, and the count goes up as each lands */}
      <div className="relative mt-8 w-full max-w-[19rem]">
        <div aria-hidden className="absolute left-full top-1/2 hidden -translate-y-1/2 items-center sm:flex">
          <span
            className={cn(
              "relative h-px w-10 transition-opacity duration-(--dur-base)",
              online ? "bg-line-strong" : "border-t border-dashed border-line-strong bg-transparent opacity-50",
            )}
            style={{ "--uplink-len": "2.5rem" } as CSSProperties}
          >
            {syncing && (
              <span className="uplink-dot absolute -left-0.5 -top-[3px] size-[7px] rounded-full bg-[#c2410c]" />
            )}
          </span>
          <span
            className={cn(
              "flex flex-col items-center rounded-xl border bg-white px-3 py-2 shadow-hairline transition-colors duration-(--dur-base)",
              syncing ? "border-[#c2410c]/50" : "border-line",
            )}
          >
            <span className="text-xs text-muted">Office</span>
            <span key={inOffice} className="badge-pop text-lg font-semibold tabular-nums text-ink">
              {inOffice}
            </span>
            <span className="text-[11px] text-muted">synced</span>
          </span>
        </div>
        <div className="w-full overflow-hidden rounded-device border-[6px] border-ink bg-[#faf8f6] shadow-shot">
          <div className="flex h-9 items-center justify-between px-5 text-xs font-semibold text-[#1c1917]">
            <span>2:47</span>
            <span className="flex items-center gap-1.5">
              {!online && <span>No service</span>}
              <span aria-hidden className="flex items-end gap-0.5">
                {[4, 6, 8, 10].map((h) => (
                  <span
                    key={h}
                    className={cn("w-[3px] rounded-[1px] bg-[#1c1917]", !online && "opacity-25")}
                    style={{ height: h }}
                  />
                ))}
              </span>
            </span>
          </div>
          <div className="px-4 pb-3 pt-1">
            <p className="text-xs text-[#78716c]">Thursday 15 October</p>
            <p className="text-2xl font-bold tracking-[-0.02em] text-[#1c1917]">Today&apos;s jobs</p>
          </div>

          <div
            className={cn(
              "mx-3 grid transition-[grid-template-rows,opacity] duration-(--dur-base) ease-standard motion-reduce:transition-none",
              online ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
            )}
          >
            <div className="overflow-hidden">
              <div className="mb-3 rounded-xl bg-[#292524] px-3.5 py-3 text-white">
                <p className="text-sm font-semibold">Working offline</p>
                <p className="mt-0.5 text-xs text-[#d6d3d1]">
                  {saved === 0
                    ? "Keep working. Finished jobs are saved on this phone."
                    : `${saved} ${saved === 1 ? "job" : "jobs"} saved on this phone, waiting for a signal.`}
                </p>
              </div>
            </div>
          </div>

          <ul className="space-y-2.5 px-3 pb-5">
            {jobs.map((j) => {
              const s = states[j.id];
              return (
                <li key={j.id} className="flex gap-3 rounded-2xl border border-[#ebe7e4] bg-white p-3">
                  <div className="w-12 shrink-0 border-r border-[#ebe7e4] pr-2 text-center">
                    <p className="text-sm font-semibold text-[#1c1917]">{j.time}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-[#1c1917]">{j.title}</p>
                    <p className="text-xs text-[#78716c]">{j.place}</p>
                    <div className="mt-2">
                      {s === "todo" && (
                        <button
                          type="button"
                          onClick={() => finish(j)}
                          className="h-9 rounded-lg bg-[#c2410c] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2410c]"
                        >
                          Finish job
                        </button>
                      )}
                      {s === "saved" && (
                        <span className="badge-pop inline-flex items-center gap-1.5 rounded-full bg-[#efebe8] px-2.5 py-1 text-xs font-semibold text-[#57534e]">
                          <span aria-hidden className="size-2 rounded-full border-[1.5px] border-current" />
                          Saved on phone
                        </span>
                      )}
                      {s === "syncing" && (
                        <span className="badge-pop inline-flex items-center gap-1.5 rounded-full bg-[#fff1e8] px-2.5 py-1 text-xs font-semibold text-[#c2410c]">
                          <span
                            aria-hidden
                            className="size-2 animate-pulse rounded-full bg-current motion-reduce:animate-none"
                          />
                          Syncing
                        </span>
                      )}
                      {s === "synced" && (
                        <span className="badge-pop inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf3] px-2.5 py-1 text-xs font-semibold text-[#15803d]">
                          <svg
                            aria-hidden
                            viewBox="0 0 12 12"
                            className="size-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M2.5 6.5l2.2 2.2 4.8-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          Synced
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-5 min-h-6 text-center text-sm text-muted">
        {message}
      </p>
      <button
        type="button"
        onClick={reset}
        className={cn(
          "mt-1 h-11 rounded-control px-4 text-sm font-medium text-brand transition-opacity hover:bg-brand-soft",
          changed ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        tabIndex={changed ? 0 : -1}
        aria-hidden={!changed}
      >
        Start again
      </button>
    </div>
  );
}
