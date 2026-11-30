import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";
import { AnswerBlock } from "../../components/AnswerBlock";

export const Route = createFileRoute("/journal/how-much-time-do-you-spend-waiting")({
  component: Article,
});

const TITLE = "How much time do you spend waiting in a lifetime?";
const DESCRIPTION =
  "Queues, red lights, hold music and waiting rooms add up to about 18 minutes a day for a driver, or roughly 410 waking days over an adult life.";

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈410",
    unit: "waking days",
    text: "over 60 adult years, at about 18 minutes of waiting a day for an adult who drives.",
  },
  day: {
    hours: 0.3,
    value: "1.3%",
    text: "of every day: about 18 minutes in queues, at red lights, on hold and in waiting rooms.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 4.6,
    value: "4.6 days",
    text: "about 110 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 1.13,
    total: 60,
    value: "1.1 yrs",
    text: "of your 60 waking years: about 6,600 hours of waiting.",
  },
  why: {
    title: "Why 18 minutes",
    max: 30,
    band: [12, 25],
    marker: 18,
    ticks: [0, 12, 18, 25, 30],
    unit: "m",
    text: "Queues 11, red lights 6 (drivers), hold 0.6, waiting rooms 0.2. About 12 without a car, 25 with traffic delay.",
  },
};

const link = "underline underline-offset-2 hover:text-foreground transition";

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-06-26"
        dateModified="2026-11-30"
        slug="how-much-time-do-you-spend-waiting"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: TITLE },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-06-26">June 26, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Waiting arrives in fragments too small to notice one at a time, a few minutes in a queue
          and a minute at a red light. The official time diaries barely record it, but counted part
          by part the fragments come to a little over one waking year of an adult life for someone
          who drives.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Added up part by part, waiting takes about 18 minutes a day for an adult who drives: 11
        minutes in queues, six at red lights, half a minute on hold and around ten seconds in
        doctors&apos; waiting rooms. That is about 110 hours a year and 6,600 hours over
        60 adult years, roughly 410 waking days. An adult who does not drive waits about 12 minutes
        a day.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The total here is built from the parts this journal has estimated one at a time. A 2009
          poll of 3,000 Britons, who were asked to recall their own time, put the hours spent{" "}
          <Link to="/journal/how-much-of-your-life-do-you-spend-waiting-in-line" className={link}>
            in queues
          </Link>{" "}
          at about 67 a year, or 11 minutes a day. A driver spends about six minutes a day{" "}
          <Link to="/journal/how-much-of-your-life-do-you-spend-at-red-lights" className={link}>
            stopped at red lights
          </Link>
          , on the estimate that roughly a tenth of the hour a day behind the wheel in the AAA
          Foundation for Traffic Safety&apos;s survey is spent at signals. Call data put{" "}
          <Link to="/journal/how-much-time-do-you-spend-on-hold" className={link}>
            time on hold
          </Link>{" "}
          at about 3.6 hours a year per adult, around half a minute a day, and the{" "}
          <Link to="/journal/how-much-time-do-you-spend-waiting-at-the-doctor" className={link}>
            wait to see a doctor
          </Link>{" "}
          comes to about 87 hours over a whole life, or ten seconds a day. Together that is about 18
          minutes a day for a driver and 12 for someone who does not drive.
        </p>

        <p>
          At 18 minutes a day the total is about 110 hours a year and 6,600 hours across 60 adult
          years, roughly 410 waking days or a little over one waking year. The queues alone account
          for more than half of those 18 minutes, which come close to the 17 minutes a day that
          Americans spend on exercise.
        </p>

        <p>
          The most careful record of how Americans spend their days, the American Time Use Survey,
          catches little of this despite its dozens of codes for waiting, because people tend to
          record a wait as whatever it was a wait for. A checkout line goes down as shopping, time
          before an appointment as medical care and time at a red light as travel. Stephen Holt and
          Katie Vinopal, who used its diaries in a 2023 paper in <em>Nature Human Behaviour</em>,
          still found a clear pattern in the waiting it does record: lower-income Americans spend at
          least six more hours a year waiting for services than higher-income ones.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the total leaves out.
        </h2>

        <p>
          Some waiting belongs to only part of the population and stays outside the 18 minutes. A
          driver in congested traffic loses about seven more minutes a day, on INRIX&apos;s 2024
          figure of 43 hours a year{" "}
          <Link to="/journal/how-much-time-do-you-spend-stuck-in-traffic" className={link}>
            stuck in traffic
          </Link>
          , which takes a driver&apos;s daily total to at most about 25 minutes, since some of that
          delay is spent at red lights already counted. A commuter who rides{" "}
          <Link to="/journal/how-much-of-your-life-do-you-spend-on-public-transport" className={link}>
            public transport
          </Link>{" "}
          in one of the biggest American systems spends about 28 minutes of each working day at
          stops and on platforms. Spread across the whole year that is about 18 minutes a day, which
          lifts the daily figure for someone without a car from about 12 minutes to about 30. The
          average
          adult also spends about ten hours a year{" "}
          <Link to="/journal/how-much-time-do-you-spend-at-airports" className={link}>
            at airports
          </Link>
          , most of it walking, checking in and sitting at the gate rather than queuing, and almost
          all of it among the minority who fly in a given year, so it too stays outside the total.
        </p>

        <p>
          The largest estimates in circulation count far more than this. A 1988 study by the
          Pittsburgh consultancy Priority Management put five years of a life in line alone, from
          stopwatch timings that were never published in detail. A 2019 Opinium poll for Privilege
          Insurance asked British adults to estimate a long list of everyday waits, from food cooking
          to slow technology, and their answers come to 6.7 waking years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the phone changed.
        </h2>

        <p>
          Smartphones altered what waiting feels like, whatever they did to its length. In 2015 the
          Pew Research Center found that 93 percent of smartphone owners aged 18 to 29 had used their
          phone to avoid being bored. Before the phone a queue meant time with nothing to do, and
          David Maister&apos;s 1985 essay on queues set out the principle that unoccupied time feels
          longer than occupied time. Whether the total itself has shrunk is a separate question,
          and nobody has measured it.
        </p>

        <p className="text-muted-foreground">
          About 18 minutes a day for a driver, 110 hours a year and about 6,600 hours across an
          adult life, a little over one waking year, against about 12 minutes a day and some 270
          waking days without a car.
        </p>

        <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          Correction, November 29, 2026. Earlier versions of this article said that Americans spend
          about 37 minutes a day waiting, or just over two waking years of an adult life, and
          attributed the figure to time-use researchers. This journal could not find any study
          behind it, and the total is now built from the separate estimates above.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend waiting in their lifetime?",
            a: "About 6,600 hours over 60 adult years, or roughly 410 waking days, for an adult who drives. That is about 18 minutes a day: around 11 in queues, six at red lights, half a minute on hold and about ten seconds in doctors' waiting rooms. Someone who does not drive waits about 12 minutes a day, and a driver who commutes in congested city traffic closer to 25.",
          },
          {
            q: "Is it true that people spend years of their lives waiting?",
            a: "Only on the largest estimates, which either cannot be checked or count far more kinds of waiting. A 1988 study by the consultancy Priority Management claimed five years in line alone but never published its timings in detail, and a 2019 poll for Privilege Insurance, in which British adults added up a long list of everyday waits including for food to cook, came to 6.7 waking years. Added up part by part, the total for an adult who drives is a little over one waking year across an adult life.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-waiting-in-line"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend waiting in line? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-at-red-lights"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend at red lights? →
          </Link>
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-8">
        <p className="font-serif text-[17px] italic text-foreground/75">
          Put your own numbers into the{" "}
          <a href="/calculator" className={link}>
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
