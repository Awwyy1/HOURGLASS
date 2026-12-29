import type { MouseEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import {
  FigureCard,
  FigurePanel,
  PeriodTable,
  type LifeFigureData,
} from "../../components/LifeFigure";
import { Compare } from "../../components/BreakdownFigures";
import { WrappedCalculator } from "../../components/WrappedCalculator";

export const Route = createFileRoute("/journal/how-many-spotify-wrapped-minutes-is-normal")({
  component: Article,
});

const TITLE = "How many Spotify Wrapped minutes is normal?";
/** The search result title, led by the phrase people type. TITLE stays the visible question. */
const SEO_TITLE = "Average Spotify Wrapped minutes: what is normal in 2026";
const DESCRIPTION =
  "Spotify's 2025 figures work out to about 15,800 Wrapped minutes for the average listener, 49 a day. Most top 1% badges rank one artist's fans, not your total.";

/** January 1 to mid-November, the window Wrapped counts. */
const WINDOW_DAYS = 320;
const BENCHMARKS = [
  { label: "Spotify average", minutes: 15_800 },
  { label: "all music", minutes: 56_800 },
];

/**
 * Spotify's 25 hours a month as a daily habit, for the period table. The
 * ranking and the calculator read the same habit from the year-round Spotify
 * article instead. 25 h × 12 / 365 = 0.82 h, about 49 minutes a day.
 * The 25 h is the 2018 prospectus figure (Q4 2017), and dividing the 2025
 * 20-F total gives the same: 211 billion hours ÷ 12 ÷ about 700 to 710 million
 * average MAU is 24.8 to 25.1 h a month.
 */
const FIGURE: LifeFigureData = {
  answer: {
    value: "≈15,800",
    unit: "minutes",
    text: "for the average Spotify listener in a Wrapped year.",
  },
  day: {
    hours: 0.821918,
    value: "3.4%",
    text: "of every day: about 49 minutes of music, podcasts and video.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 12.5,
    value: "12.5 days",
    text: "300 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 3.1,
    total: 60,
    value: "3.1 yrs",
    text: "of your 60 waking years: about 18,000 hours.",
  },
};

/** Anchor of the calculator card, the target of the jump link under the dek. */
const CALC_ID = "your-wrapped";

/**
 * The jump link works as a plain anchor without JavaScript. With it, the
 * calculator scrolls into view and its input takes focus, ready for a number.
 * On touch screens the jump is instant: focus opens the keyboard there, and
 * iOS scrolls for the keyboard itself, which can fight a smooth scroll still
 * on its way. Clicks that open a new tab or window are left to the browser.
 */
function jumpToCalculator(e: MouseEvent<HTMLAnchorElement>) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const target = document.getElementById(CALC_ID);
  const input = target?.querySelector("input");
  if (!target || !input) return;
  e.preventDefault();
  const instant = window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
  target.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
  input.focus({ preventScroll: true });
}

/** Where to go after the calculator, in the figure under its card. */
const ONWARD = [
  {
    to: "/journal/how-much-time-do-you-spend-listening-to-music",
    label: "How much music the average person hears, about 3 hours a day",
  },
  { to: "/weeks", label: "Your whole life in weeks" },
  { to: "/calculator", label: "Try another habit in the calculator" },
] as const;

function ArticleFigure() {
  return (
    <FigurePanel
      accent={["#1d7a4a", "#5fd391"]}
      answer={{
        value: "≈15,800",
        unit: "minutes",
        text: "for the average Spotify listener in a Wrapped year, from Spotify's own figures.",
      }}
    >
      <div id={CALC_ID} className="scroll-mt-3">
        <FigureCard>
          <WrappedCalculator
            windowDays={WINDOW_DAYS}
            average={15_800}
            benchmarks={BENCHMARKS}
            accent={["#1d7a4a", "#5fd391"]}
          />
        </FigureCard>
      </div>
      <FigureCard>
        <nav aria-label="Elsewhere on Hourglass">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            Elsewhere on Hourglass
          </p>
          <ul className="mt-1.5 -mb-2 divide-y divide-border">
            {ONWARD.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex items-baseline justify-between gap-4 py-2.5 font-serif text-base italic leading-snug lining-nums text-foreground transition hover:text-muted-foreground"
                >
                  {link.label}
                  <span aria-hidden="true" className="shrink-0 not-italic text-muted-foreground">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </FigureCard>
      {/* From 1100px the figure stays in view beside the text, and with this
          card as well it grows so tall that the calculator's input scrolls off
          the screen. Its two figures are already the two ticks on the
          calculator's scale. */}
      <div className="min-[1100px]:hidden">
        <FigureCard>
          <Compare
            num="02"
            title="Minutes in a Wrapped window"
            rows={[
              {
                label: "Average Spotify user (Spotify)",
                value: 15_800,
                display: "15,800",
                accent: true,
              },
              { label: "All music, every format (IFPI)", value: 56_800, display: "56,800" },
            ]}
            text="Each figure converted to the roughly 320 days from January 1 to mid-November that Wrapped counts."
          />
        </FigureCard>
      </div>
    </FigurePanel>
  );
}

const ROWS = [10_000, 20_000, 40_000, 60_000, 100_000].map((total) => {
  const perDay = total / WINDOW_DAYS;
  return {
    total,
    perDay,
    share: (perDay / 960) * 100,
    years: (perDay * 365 * 60) / 60 / 5840,
  };
});

function ScaleTable() {
  const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
  const day = (m: number) =>
    m < 60 ? `${Math.round(m)} min` : `${Math.floor(m / 60)} h ${Math.round(m % 60)} min`;
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-4 text-left font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        Wrapped totals as a day and a lifetime
      </caption>
      <thead>
        <tr className="border-b border-border font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <th scope="col" className="py-2 pr-3 font-normal">
            Wrapped
          </th>
          <th scope="col" className="py-2 pr-3 text-right font-normal">
            A day
          </th>
          <th scope="col" className="py-2 pr-3 text-right font-normal">
            Waking hours
          </th>
          <th scope="col" className="py-2 text-right font-normal">
            60 years
          </th>
        </tr>
      </thead>
      <tbody className="text-[15px]">
        {ROWS.map((r) => (
          <tr key={r.total} className="border-b border-border">
            <th
              scope="row"
              className="py-2.5 pr-3 font-mono text-sm font-normal tabular-nums text-foreground"
            >
              {fmt(r.total)}
            </th>
            <td className="py-2.5 pr-3 text-right font-mono text-sm tabular-nums text-foreground">
              {day(r.perDay)}
            </td>
            <td className="py-2.5 pr-3 text-right font-mono text-sm tabular-nums text-foreground">
              {r.share.toFixed(1)}%
            </td>
            <td className="py-2.5 text-right font-mono text-sm tabular-nums text-foreground">
              {r.years.toFixed(1)} yrs
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={SEO_TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-08-28"
        dateModified="2026-12-05"
        slug="how-many-spotify-wrapped-minutes-is-normal"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: TITLE },
        ]}
      />

      <header className="mb-16">
        <div className="article-meta mb-6 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <p>
            <time dateTime="2026-08-28">Aug 28, 2026</time>
            <span>
              <span className="article-meta-dot">·</span>Updated{" "}
              <time dateTime="2026-12-05">Dec 5, 2026</time>
            </span>
            {/* Below 768px the read time is left out, so on most phones the
                dates fit on one line and the short answer's number reaches the
                first screen. */}
            <span className="max-md:hidden">
              <span className="article-meta-dot">·</span>6 min read
            </span>
          </p>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Wrapped gives everyone a single number and no way to tell whether it is large. The figures
          that would answer the question exist, but Spotify does not put them in one place.
        </p>
        {/* Beside the text from 1100px the calculator is already in view. */}
        <a
          href={`#${CALC_ID}`}
          onClick={jumpToCalculator}
          className="relative mt-4 block w-fit font-mono text-[10px] uppercase tracking-[0.24em] text-foreground underline decoration-foreground/35 underline-offset-[5px] transition hover:decoration-foreground after:absolute after:-inset-x-2 after:-inset-y-3 min-[1100px]:hidden"
        >
          Enter your Wrapped minutes
          <span aria-hidden="true" className="ml-2 inline-block">
            ↓
          </span>
        </a>
      </header>

      <ArticleFigure />

      <AnswerBlock>
        Spotify does not publish an average Wrapped total, but the 211 billion hours its users
        streamed in 2025 work out to about 25 hours a month for each active user, the same figure
        the company gave when it listed its shares in 2018. Over the Wrapped window, January 1 to
        mid-November, that comes to roughly 15,800 minutes. Totals up to about 57,000 minutes sit
        within the time the average person spends on music across radio, streaming and every other
        format combined.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The most solid figures come from Spotify itself. In the prospectus it filed before listing
          its shares in 2018, the company reported that the average monthly active user streamed 25
          hours of content a month in the last quarter of 2017, counting music, podcasts and video
          together, and its annual report a year later gave 26 hours for the same quarter of 2018.
          More recent filings give only the total, and for 2025 that was 211 billion hours. Spread
          across the 700 million or so people active on Spotify in an average month that year, it
          comes to about 25 hours a month each, or roughly 346 minutes a week and 49 a day, so the
          figure has barely moved in eight years. The average mixes free users who open the app now
          and then with subscribers who barely close it, and the prospectus noted that Premium
          subscribers had historically streamed more than three times as much as listeners on the
          free tier.
        </p>

        <p>
          Wrapped does not cover a full year. In its 2025 explainer, Spotify said it counts
          listening from January 1 until around mid-November and stops there to leave time to check
          the data before a release that, from 2022 to 2025, fell between November 29 and December
          4. For Wrapped 2026 it gave the cut-off as November 15, which keeps the window at about
          320 days. The count takes in music, podcasts and audiobooks at the time actually spent, so
          an episode played at double speed adds only the minutes that passed. At 49 minutes a day
          across 320 days, the average listener ends up near 15,800 minutes, or about 263 hours.{" "}
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-on-spotify"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            A full calendar year at the same pace
          </Link>{" "}
          is 18,000 minutes, and 60 adult years of it comes to about 18,000 hours, roughly 3.1
          waking years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How Spotify compares with all music.
        </h2>

        <p>
          Spotify is only part of how people hear music. The IFPI&apos;s Engaging with Music survey
          of internet users aged 16 to 64 in major markets found an average of 20.7 hours a week in
          2023 across every format it counts, from radio to streaming, and over the Wrapped window
          that comes to about 57,000 minutes.
        </p>

        <p>
          Read against the Spotify average and the IFPI figure, a total under about 8,000 minutes
          means Spotify is a small part of someone&apos;s listening, one between roughly 8,000 and
          25,000 is close to what the average listener produces, and one up to 57,000 is high for a
          single app but still within the time the average person spends on music. Above 57,000, one
          app is carrying more listening than the average person gives to music from every source
          combined, a level that is easy to reach for someone who listens through a working day but
          still uncommon.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the number looks like as a day.
        </h2>

        <p>
          Dividing by the roughly 320 days of the Wrapped window turns the total into something
          easier to picture, and multiplying the daily figure out over 60 adult years shows what the
          habit adds up to if it holds.
        </p>

        <ScaleTable />

        <p>
          At the top of that range, 100,000 minutes is more than five hours a day, a third of every
          waking hour from January to November. Over 60 years at that pace it would come to about
          19.5 waking years, close to the lifetime total this journal finds for time spent on a
          laptop.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What top 1% means on Wrapped.
        </h2>

        <p>
          Most of the percentiles in Wrapped rank you against one artist&apos;s audience rather than
          against everyone. In 2025 Spotify showed a global fan percentile for your top artists and
          podcasts, and added a Fan Leaderboard that ranked each artist&apos;s heaviest listeners
          worldwide by the minutes they gave that artist. A top 1% or top 0.5% badge of that kind
          says how much of one artist you played and nothing about your total. Judging by the cards
          people shared, the minutes card carried a ranking of its own in 2021 and 2022, against
          listeners in your own country, and in 2023 and 2024, against listeners worldwide. Spotify
          has not published the minute totals behind any of these percentiles, or explained who
          counts as a listener in the comparison.
        </p>

        <p>
          That leaves the screenshots people choose to post, which are not a fair sample of everyone
          who gets a Wrapped. A writer for The National reported 114,619 minutes and a top 1%
          ranking worldwide in 2023, and a listener&apos;s 2024 post showed 98,023 minutes with the
          same ranking, which is five to six hours a day and 32 to 37% of waking hours across the
          window. The second card puts the 2024 line for the top 1% no higher than about 98,000
          minutes. One card from 2021 suggests the typical listener sits well below the average: a
          CNN reporter&apos;s 6,664 minutes, under half the average, put her ahead of 51% of other
          listeners in the United States.
        </p>

        <p>
          At the other end, one stream playing day and night cannot log more than the window holds,
          about 460,000 minutes across its roughly 320 days. The highest figures in news reports
          come from listeners&apos; own screenshots, such as a 2025 card covered by TODAY.com that
          showed about 449,000 minutes of Taylor Swift alone, played by a fan who kept the music on
          while she slept, and ranked her first on Swift&apos;s Fan Leaderboard.
        </p>

        <p className="text-muted-foreground">
          The average Spotify listener lands near 15,800 minutes, the average person&apos;s music
          from every source near 57,000, and the shared top 1% cards at 98,000 or more, over five
          hours of every day from January to November.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "What is the average number of Spotify Wrapped minutes?",
            a: "About 15,800 minutes, or roughly 49 minutes a day across the Wrapped window. Spotify does not publish an average Wrapped total, but its users streamed 211 billion hours in 2025, about 25 hours a month for each of the 700 million or so people using it in an average month. The typical listener probably logs less than that, since a minority of very heavy listeners pulls the average up.",
          },
          {
            q: "How many minutes a week does the average Spotify user listen?",
            a: "About 346 minutes, a little under six hours, which works out to 49 minutes a day of music, podcasts and video. Spotify's 2018 prospectus put the average at 25 hours a month for each monthly active user, and the 211 billion hours in its 2025 annual report come to about the same once spread over the roughly 700 million people using Spotify in an average month. That average counts free and paying listeners together, and the same prospectus noted that Premium subscribers had historically streamed more than three times as much as free users.",
          },
          {
            q: "Is 30,000 minutes a lot on Spotify Wrapped?",
            a: "It is about twice the average Spotify listener's total of roughly 15,800 minutes, and works out to about 94 minutes a day across the Wrapped window. It is still well below the roughly 57,000 minutes the average person hears across every format in the same period, so it is high for one app without being unusual for someone who listens to most of their music there.",
          },
          {
            q: "How many minutes do you need for the top 1% on Spotify Wrapped?",
            a: "Spotify has never published the threshold. Most percentiles in Wrapped rank you among one artist's or podcast's listeners, so a top 1% badge for an artist can come from far fewer minutes than a top 1% for your whole total. The top 1% minutes cards this journal could trace, from 2023 and 2024, showed 114,619 and 98,023 minutes, about five to six hours a day, though those are screenshots people chose to post rather than a figure from Spotify.",
          },
          {
            q: "What is the highest number of Spotify Wrapped minutes?",
            a: "Spotify does not publish one, so the highest numbers in circulation are screenshots listeners posted themselves, often run up by leaving Spotify playing overnight. One stream playing around the clock could log about 460,000 minutes in the window Wrapped counts, January 1 to mid-November. Within that limit, the largest figure this journal found in news reports is about 449,000 minutes of Taylor Swift alone in 2025, from a fan whose card ranked her first on Swift's Fan Leaderboard. Higher totals have been posted: in 2021 The Spinoff reported an Auckland listener with 468,377 minutes, more than one stream could have logged in that year's window, a total he put down to using two devices.",
          },
          {
            q: "When does Spotify Wrapped stop counting?",
            a: "Spotify said Wrapped 2026 counts listening from January 1 through November 15, a firmer date than it gave for 2025, when it said only that the count ran until around mid-November. Whatever you play in the last six and a half weeks of the year does not appear in that year's Wrapped, which is why the total covers about 320 days rather than 365.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-music"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend listening to music? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-podcasts"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend listening to podcasts? →
          </Link>
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-8">
        <p className="font-serif text-[17px] italic text-foreground/75">
          Put your own numbers into the{" "}
          <a
            href="/calculator"
            className="underline underline-offset-2 hover:text-foreground transition"
          >
            Hourglass calculator
          </a>{" "}
          and see where your years actually go.
        </p>
      </div>

      <div className="mt-20 border-t border-border pt-10 flex items-center justify-between">
        <Link
          to="/"
          className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground transition hover:text-foreground"
        >
          ← Open the calculator
        </Link>
        <Link
          to="/journal"
          className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground transition hover:text-foreground"
        >
          All articles →
        </Link>
      </div>
    </article>
  );
}
