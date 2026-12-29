import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-exercising",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "456",
    unit: "waking days",
    text: "of a 60-year adult life, at 20 minutes a day.",
  },
  day: {
    hours: 0.33333,
    value: "1.4%",
    text: "of every day: 20 minutes of sports and exercise, the US average.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 5,
    value: "5 days",
    text: "about 122 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 1.25,
    total: 60,
    value: "1.25 yrs",
    text: "of your 60 waking years: 7,300 hours. The rest is everything else.",
  },
  why: {
    title: "Why 20 minutes",
    max: 60,
    band: [21, 43],
    marker: 20,
    ticks: [0, 21, 43, 60],
    unit: "min",
    text: "WHO advises 150–300 min a week, about 21–43 a day. US average 20 min in 2025 (BLS). In 2020, 24% met the full guidelines (CDC).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much of your life do you spend exercising?"
        description="Americans average 20 minutes of exercise a day, or 122 hours a year. Over 60 adult years that comes to a year and a quarter of waking time. Work out yours."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend exercising?"
        description="Americans average 20 minutes of exercise a day, or 122 hours a year. Over 60 adult years that comes to a year and a quarter of waking time. Work out yours."
        datePublished="2026-06-27"
        dateModified="2026-12-29"
        slug="how-much-of-your-life-do-you-spend-exercising"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much of your life do you spend exercising?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-06-27">June 27, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much of your life do you spend exercising?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Exercise is the category where the gap between what people do and what they
          intend to do is largest, and where the lifetime total, when you actually run it,
          tends to produce the most uncomfortable reaction.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The Bureau of Labor Statistics&apos; American Time Use Survey found that Americans
          spent an average of 20 minutes a day on sports, exercise and recreation in 2025.
          That figure includes everyone, from people who work out six days a week to people
          who have not deliberately exercised in years, which means the average is pulled
          upward by a minority of consistent exercisers. On a given day 23 percent of people
          did any, and they kept at it for an hour and 28 minutes. The CDC&apos;s data
          points the same way. In 2024, 47 percent of American adults met the federal
          guideline for aerobic activity, and in 2020 only 24 percent met both that and the
          one for muscle strengthening.
        </p>

        <p>
          At 20 minutes a day across 60 years of adult life, the total is 7,300 hours, or
          456 waking days, a year and a quarter of conscious time devoted to deliberate
          physical activity. For context, that is a sixth of the lifetime total for Netflix,
          about a quarter of the career total for email, and a little under twice the time
          spent waiting in lines and{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-waiting-at-the-doctor"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            waiting rooms
          </Link>
          .
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the numbers look like for people who actually meet the guidelines.
        </h2>

        <p>
          The WHO recommends 150 to 300 minutes of moderate aerobic activity per week for
          adults, plus muscle-strengthening activity on two or more days. At the lower end,
          150 minutes per week or roughly 21 minutes per day, the annual total is about 130
          hours. Over 60 years of adult life that comes to 7,800 hours, or about 488 waking
          days, which is only a month more than the average already adds up to. At 300
          minutes per week, the upper recommended range, the lifetime total doubles to 975
          waking days, or 2.7 years.
        </p>

        <p>
          Someone who exercises for 45 minutes five days a week, in the middle of that
          range, puts in 195 hours a year and 11,700 hours over 60 years, which is two
          waking years. A 2012 analysis in PLoS Medicine, covering 654,827 adults over 40,
          associated 150 minutes or more of brisk walking a week with a life 3.4 to 4.5
          years longer than that of people who did no exercise in their free time. The study
          cannot prove that the exercise was the cause, but the gain it describes is larger
          than the time put in.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why the hours feel harder to find than they are.
        </h2>

        <p>
          The standard explanation for not exercising is time: there is not enough of it.
          The time-use data complicates that explanation. The same survey that finds 20
          minutes of daily exercise also finds Americans averaging{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-watching-tv"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            2.6 hours of television a day
          </Link>
          , and phone use is put at around four hours. The hours exist, and they are already
          allocated to something else. The honest version of the constraint is not that there is
          no time, but that the time required for exercise sits in direct competition with the
          most effective leisure delivery mechanisms ever built, devices and platforms
          specifically designed to win that competition.
        </p>

        <p className="text-muted-foreground">
          Twenty minutes a day comes to 1.25 waking years over 60, and 45 minutes a day,
          five days a week, comes to 2. The nine months between those two numbers separate
          the average from a routine in the middle of the recommended range.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend exercising per day?",
            a: "About 20 minutes a day in 2025, according to the Bureau of Labor Statistics' American Time Use Survey, against 19 the year before. The average includes everyone. On a given day 23 percent of people took part, and they spent an hour and 28 minutes on it. The CDC found that 24 percent of American adults met the federal guidelines for both aerobic and muscle-strengthening activity in 2020."
          },
          {
            q: "How many hours of exercise does the average person get in a lifetime?",
            a: "About 7,300 hours, or a year and a quarter of waking time, at the 20-minute daily average across a 60-year adult life. Meeting the WHO's minimum recommendation of 150 minutes per week comes to 7,800 hours over the same 60 years. Exercising for 45 minutes on five days a week comes to 11,700 hours, or two waking years."
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-sitting"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend sitting? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-watching-sports"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend watching sports? →
          </Link>
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-8">
        <p className="font-serif text-[17px] italic text-foreground/75">
          Put your own numbers into the{" "}
          <a href="/calculator" className="underline underline-offset-2 hover:text-foreground transition">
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
