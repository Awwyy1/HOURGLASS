import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";
import { AnswerBlock } from "../../components/AnswerBlock";

export const Route = createFileRoute(
  "/journal/how-much-time-do-you-spend-listening-to-music",
)({
  component: Article,
});

/**
 * The visible question. The search result title stays as a literal on PageSEO
 * below, where scripts/gen-lifetimes.mjs reads it for the summary page.
 */
const TITLE = "How much time do you spend listening to music?";
const DESCRIPTION =
  "The IFPI average is 20.7 hours of music a week: nearly 3 hours (177 minutes) a day, 90 hours (5,400 minutes) a month and 1,079 hours (64,800 minutes) a year.";

/**
 * IFPI Engaging with Music 2023: 20.7 hours a week, averaged across its 18
 * core markets (26 countries surveyed), so 20.7 / 7 = 2.957 h,
 * about 177 minutes a day. A year is 2.957 × 365 = 1,079 h (64,761 min),
 * 45 full days. Over 60 years that is 64,761 h, and 64,761 / 5,840 waking
 * hours a year = 11.1 waking years. The why scale marks the U.S. range:
 * Luminate 13.4 h a week (115 min a day) to Nielsen 2019 26.9 h (231 min).
 */
const FIGURE: LifeFigureData = {
  answer: {
    value: "≈11",
    unit: "waking years",
    text: "over 60 adult years, at the IFPI average of 20.7 hours of music a week.",
  },
  day: {
    hours: 2.957143,
    value: "12%",
    text: "of every day: about 2 hours 57 minutes of music, much of it alongside something else.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 45,
    value: "45 days",
    text: "about 1,079 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 11.1,
    total: 60,
    value: "11.1 yrs",
    text: "of your 60 waking years: about 64,800 hours, many of them shared with other things.",
  },
  why: {
    title: "Why 177 minutes",
    max: 300,
    band: [115, 231],
    marker: 177,
    ticks: [0, 115, 177, 231, 300],
    unit: "m",
    text: "IFPI 2023: 20.7 h a week across its 18 core markets. The last totals from the two U.S. series run from 13.4 h (Luminate, 2023) to 26.9 h (Nielsen, 2019), 115 to 231 min a day.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="Average music listening time per day, month and year"
        description={DESCRIPTION}
        ogType="article"
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-06-12"
        dateModified="2026-11-30"
        slug="how-much-time-do-you-spend-listening-to-music"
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
            <time dateTime="2026-06-12">Jun 12, 2026</time>
            <span>
              <span className="article-meta-dot">·</span>Updated{" "}
              <time dateTime="2026-11-30">Nov 30, 2026</time>
            </span>
            {/* Below 768px the read time is left out, so on most phones the
                dates fit on one line and the short answer's number reaches the
                first screen. */}
            <span className="max-md:hidden">
              <span className="article-meta-dot">·</span>4 min read
            </span>
          </p>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Surveys of music listening put the average anywhere from under two hours a day to more
          than four and a half, depending on who is asked, how the hours are counted and the year
          the question was put.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        People listen to about 20.7 hours of music a week, according to the IFPI&apos;s 2023
        Engaging with Music survey of more than 43,000 internet users aged 16 to 64 in 26
        countries. That average, taken across the survey&apos;s 18 core markets, is about 2 hours
        57 minutes a day, roughly 90 hours (5,400 minutes) a month and 1,079 hours a year. Over 60
        adult years it comes to about 64,800 hours, or 11.1 waking years, much of it spent doing
        something else at the same time.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The IFPI, the recording industry&apos;s international body, found 20.7 hours a week in
          fieldwork between August and October 2023, up from 17.8 hours in 2018 and 20.1 in 2022.
          That figure counts every format people report, and audio and video streaming together
          take 63% of it. Edison Research&apos;s Share of Ear diaries, which log everything
          Americans aged 13 and over listen to in a day, found 3 hours 57 minutes of audio a day in
          the second quarter of 2026. A 2024 Edison analysis put music at about three-quarters of
          audio time. That works out to nearly three hours of music a day, within a few minutes of
          the IFPI average, though the figure is this journal&apos;s calculation rather than one
          Edison publishes.
        </p>

        <p>
          At 20.7 hours a week, about 2 hours 57 minutes a day, a year of listening comes to 1,079
          hours, which is about 45 full days or 67 waking ones. Over 60 adult years the total is
          around 64,800 hours, or roughly 11.1 waking years. The 64,800 is also the number of
          minutes in a single year, since both multiply the yearly 1,079 hours by 60. The lifetime
          total is more than the roughly 7.5 waking years this journal finds for social media over 50 years
          and less than the 15.5 it finds for phones over 62. Music is one of the few large
          categories that often stacks with other activities instead of displacing them, playing
          through commutes, cooking, work and exercise that would take the same time without it.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why the surveys disagree.
        </h2>

        <p>
          American surveys spread much wider, because they sample different people and ask the
          question in different ways. Nielsen&apos;s Music 360, a survey of more than 3,000
          Americans aged 13 and over, put listening at 32.1 hours a week in 2017, more than four and
          a half hours a day, up from 26.6 hours in 2016. Its 2019 edition found 26.9 hours, about 3
          hours 51 minutes a day. That was the last edition published under Nielsen&apos;s name, so
          the Nielsen run ends on a fall of five hours a week in two years.
        </p>

        <p>
          Nielsen Music became MRC Data in 2020 and Luminate in 2022. Luminate&apos;s version of the
          study reports about half the 2019 figure, 13.4 hours a week among American music
          listeners in the third quarter of 2023, or 1 hour 55 minutes a day, with Gen Z at 16.8
          hours. A drop that steep between Nielsen&apos;s last edition and Luminate&apos;s points to
          a change in the question rather than a collapse in listening, so the two series cannot be
          read as one line. All of these totals are self-reported and include music playing while
          people do something else. The IFPI&apos;s 20.7 hours sits between the two American series
          and close to what Edison&apos;s diaries imply, which is why this article uses it.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where Spotify fits inside the total.
        </h2>

        <p>
          Spotify publishes its own listening figures, and they cover a much smaller part of the
          day. Its users streamed 211 billion hours in 2025, which across the roughly 700 million
          people active in an average month comes to about 25 hours a month each, the same as the
          company reported for the end of 2017. That is{" "}
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-on-spotify"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            about 49 minutes a day
          </Link>{" "}
          of music, podcasts and video together, a little over a quarter of the IFPI&apos;s daily figure. The average
          covers free and paying users alike, and Spotify said in its 2018 prospectus that Premium
          subscribers had historically streamed more than three times as much as free listeners.
          Over the January to mid-November window that Wrapped counts, 49 minutes a day becomes{" "}
          <Link
            to="/journal/how-many-spotify-wrapped-minutes-is-normal"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            a Wrapped total of about 15,800 minutes
          </Link>{" "}
          for the average listener.
        </p>

        <p className="text-muted-foreground">
          About 2 hours 57 minutes a day, 1,079 hours a year and 11.1 waking years across an adult
          life by the IFPI&apos;s count, against 49 minutes a day for the average Spotify user and 1
          hour 55 minutes to 4 hours 35 minutes across the Luminate and Nielsen figures above.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many hours a day does the average person spend listening to music?",
            a: "About three hours. The IFPI's 2023 survey of internet users aged 16 to 64 found 20.7 hours a week across its 18 core markets, or 2 hours 57 minutes a day. Edison Research's diaries of American listening point to almost the same figure. The last totals from the two American survey series run from about 1 hour 55 minutes a day in Luminate's 2023 study to 3 hours 51 minutes in Nielsen's 2019 one. Younger people listen to more audio overall, and in early 2026 Edison found 4 hours 30 minutes a day among 13 to 34 year olds against 3 hours 17 minutes for those 55 and over.",
          },
          {
            q: "How many minutes a year does the average person listen to music?",
            a: "About 64,800 minutes, or 1,079 hours and roughly 45 full days, at the IFPI average of 20.7 hours a week. The average Spotify user's 49 minutes a day comes to about 18,000 minutes over a full year, a little over a quarter of that total. The Wrapped figure Spotify shows at the end of each year covers only January to mid-November, which brings the average listener's total down to about 15,800.",
          },
          {
            q: "How many hours a month do people spend listening to music?",
            a: "About 90 hours, or roughly 5,400 minutes, at 20.7 hours a week. Nielsen's widely reported 32 hours from 2017 was 32.1 hours a week, not a month, which comes to about 139 hours a month. Luminate's latest figure, 13.4 hours a week in 2023, is about 58 hours a month.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-reading-books"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend reading books in a lifetime? →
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
