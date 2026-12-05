import { Fragment, useId, useState } from "react";
import { StageTitle } from "./LifeFigure";
import { ShareCardButton } from "./ShareCardButton";

/**
 * Turns a Spotify Wrapped total into a day, a share of waking time and a
 * lifetime, and places it against the article's benchmarks. Goes inside a
 * FigurePanel, which supplies the accent colour.
 */

export interface Benchmark {
  label: string;
  minutes: number;
}

interface Props {
  /** Days the Wrapped window covers (January 1 to mid-November). */
  windowDays: number;
  /** The average listener, used until the reader enters their own total. */
  average: number;
  benchmarks: Benchmark[];
  /** Accent for the share card: [light theme, dark theme]. */
  accent?: [string, string];
}

const WAKING_MINUTES = 16 * 60;
/**
 * Where the shared top 1% minutes cards start: the lowest the article traces
 * is a 2024 card at 98,023 minutes (see "What top 1% means on Wrapped").
 */
const TOP_SHARED = 98_000;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

function perDayLabel(mins: number) {
  if (mins < 60) return `${Math.round(mins)} min`;
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function WrappedCalculator({ windowDays, average, benchmarks, accent }: Props) {
  const [input, setInput] = useState("");
  const noteId = useId();
  // Every minute of the window, 24 hours a day: the most one stream can log.
  const windowMax = windowDays * 24 * 60;
  // Only digits are left, so this is a whole number (Infinity for a pasted
  // run of hundreds of digits, which the cap below handles like any other).
  const typed = Number(input.replace(/[^\d]/g, ""));
  const own = typed > 0;
  const over = own && typed > windowMax;
  const total = own ? Math.min(typed, windowMax) : average;

  const perDay = total / windowDays;
  // Past 16 hours a day the stats stop at every waking hour and all 60 waking
  // years; the verdict covers what lies beyond.
  const share = Math.min(100, (perDay / WAKING_MINUTES) * 100);
  const times = total / average;
  const lifeYears = Math.min(60, (perDay * 365 * 60) / 60 / 5840);
  const allMusic = Math.max(...benchmarks.map((b) => b.minutes));

  const verdict = over
    ? "Totals above the one-stream limit have been posted, such as an Auckland listener's 468,377 minutes in 2021, a total he put down to using two devices."
    : perDay > WAKING_MINUTES
      ? "More than all your waking hours from January to mid-November, so some of it played while you slept."
      : total < average / 2
        ? "Lighter than the average Spotify listener."
        : total < 25_000
          ? "Close to normal for a Spotify listener."
          : total < allMusic
            ? "Well above the average Spotify listener, and still below what the average person hears across every format."
            : total < TOP_SHARED
              ? "More listening than the average person gives to music from every source combined, all of it in one app."
              : `At or beyond the top 1% cards people have shared, which start around ${fmt(TOP_SHARED)} minutes.`;

  const scaleMax = Math.max(100_000, total * 1.05);
  const pos = (m: number) => `${Math.min(100, (m / scaleMax) * 100)}%`;

  return (
    <div>
      <StageTitle num="01" title="Your Wrapped number" />
      <label className="mt-3 block min-[1100px]:mt-2">
        <span className="mb-2 block text-[13px] text-muted-foreground">
          Minutes listened, from your Wrapped
        </span>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={`e.g. ${fmt(24_500)}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-describedby={noteId}
          className="w-full border-0 border-b border-foreground bg-transparent px-0 pt-1 pb-2 font-mono text-2xl font-light text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-b-2"
        />
      </label>
      <p id={noteId} className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {over
          ? `That is more than a single stream playing day and night could log in the Wrapped window, about ${fmt(Math.round(windowMax / 10_000) * 10_000)} minutes, so the figures below use that maximum.`
          : own
            ? `${fmt(total)} minutes over the Wrapped window of about ${windowDays} days.`
            : `Showing the average listener, ${fmt(average)} minutes. Type your own total.`}
      </p>

      <p className="mt-5 font-mono text-[40px] font-light leading-none tracking-[-0.03em] text-[var(--fa)] min-[1100px]:mt-4">
        {perDayLabel(perDay)}
      </p>
      <p className="mt-2 text-[13px] text-muted-foreground">a day, from January to mid-November</p>

      <dl className="mt-5 grid grid-cols-3 gap-px border border-border bg-border min-[1100px]:mt-4">
        {[
          ["Waking hours", `${share < 10 ? share.toFixed(1) : Math.round(share)}%`],
          ["Vs average", `${times < 10 ? times.toFixed(1) : Math.round(times)}×`],
          [
            "Over 60 years",
            lifeYears < 1 ? `${fmt(lifeYears * 365)} days` : `${lifeYears.toFixed(1)} yrs`,
          ],
        ].map(([k, v]) => (
          // Values sit at the foot of each cell, level with one another when a
          // label wraps; the tighter phone setting keeps "23.4 yrs" on one line
          // from 375px.
          <div key={k} className="flex flex-col justify-between bg-background px-2.5 py-3 sm:px-3">
            <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              {k}
            </dt>
            <dd className="mt-1 font-mono text-[15px] text-foreground sm:text-base">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="relative mt-8 mb-14 h-2 bg-foreground/[0.06] min-[1100px]:mb-10" aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 bg-[color-mix(in_srgb,var(--fa)_35%,transparent)]"
          style={{ width: pos(total) }}
        />
        {benchmarks.map((b, i) => {
          const text = `${fmt(b.minutes / 1000)}k ${b.label}`;
          // Centred on its tick, but kept inside the bar when the tick nears
          // an end, as it does for large totals. The label is set in mono, so
          // its width is 0.6em a character.
          const width = text.length * 0.6;
          return (
            <Fragment key={b.label}>
              <span
                className="absolute -top-1 h-4 w-px bg-foreground/50"
                style={{ left: pos(b.minutes) }}
              />
              <span
                className={`absolute whitespace-nowrap font-mono text-[10px] text-muted-foreground ${i % 2 ? "-top-6" : "top-4"}`}
                style={{
                  left: `clamp(0em, calc(${pos(b.minutes)} - ${width / 2}em), calc(100% - ${width}em))`,
                }}
              >
                {text}
              </span>
            </Fragment>
          );
        })}
        <div className="absolute top-0" style={{ left: pos(total) }}>
          <span className="absolute -top-1.5 -left-1.5 h-5 w-3 rounded-sm bg-[var(--fa)]" />
        </div>
      </div>

      <p className="text-[13px] leading-normal text-foreground/85">{verdict}</p>

      {/* Over the cap the figures describe the maximum rather than the number
          typed, so there is no card to share. */}
      {!over && (
        <ShareCardButton
          className="mt-5 min-[1100px]:mt-4 min-[1100px]:py-3"
          filename="hourglass-music-year"
          link="https://www.justhourglass.me/journal/how-many-spotify-wrapped-minutes-is-normal"
          card={{
            label: "music year",
            big: fmt(total),
            unit: "minutes listened",
            sentence: `${perDayLabel(perDay)} a day, from January to mid-November.`,
            stats: [
              [perDayLabel(perDay), "a day"],
              [`${share < 10 ? share.toFixed(1) : Math.round(share)}%`, "of waking hours"],
              [
                lifeYears < 1 ? `${fmt(lifeYears * 365)} days` : `${lifeYears.toFixed(1)} yrs`,
                "over 60 years",
              ],
            ],
            dots: { filled: lifeYears, total: 60 },
            accent,
          }}
        />
      )}
    </div>
  );
}
