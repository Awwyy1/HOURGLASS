import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-on-public-transport",
)({
  component: Article,
});

const TITLE = "How much of your life do you spend on public transport?";
const DESCRIPTION =
  "A US transit commuter takes about 50 minutes each way, or 16,000 hours and 2.7 waking years over a 40-year career, roughly a quarter of it spent waiting.";

const FIGURE: LifeFigureData = {
  answer: {
    value: "2.7",
    unit: "waking years",
    text: "of a 40-year career, at about 100 minutes a working day by bus or train, door to door.",
  },
  day: {
    hours: 1.667,
    value: "6.9%",
    text: "of a working day: about 50 minutes each way, door to door, waiting included (US Census).",
  },
  toYear: {
    op: "× 240",
    text: "every working day: five a week, 48 weeks a year",
  },
  year: {
    days: 17,
    value: "17 days",
    text: "400 hours a year",
  },
  toLife: {
    op: "× 40",
    text: "a 40-year career",
  },
  life: {
    years: 2.74,
    total: 40,
    value: "2.7 yrs",
    text: "of the 40 waking years in a career: 16,000 hours, about 1,000 waking days.",
  },
  why: {
    title: "Why 100 minutes",
    max: 150,
    band: [94, 104],
    marker: 100,
    ticks: [0, 55, 100, 150],
    unit: "m",
    text: "About 50 min each way door to door for transit riders (Census, 2024), against 55 min round trip for all workers (Census, 2019). Band: Moovit city round trips, 94–104 min.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-10-30"
        slug="how-much-of-your-life-do-you-spend-on-public-transport"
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
          <time dateTime="2026-10-30">October 30, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Only a small minority of American commuters ride a bus or train to work, and their trips
          take nearly twice as long as everyone else&apos;s. Figures from a journey-planning app for
          the biggest systems suggest that more than a quarter of that time goes on waiting for the
          next arrival.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Americans who commute by public transport take close to 50 minutes to get to work, door to
        door, according to the Census Bureau&apos;s 2024 American Community Survey, against 27.2
        minutes for all workers. Over 240 working days a year and a 40-year career, a round trip of
        about 100 minutes comes to 16,000 hours, or 2.7 waking years. At the 14-minute wait per trip
        that Moovit reports for New York, Boston and Chicago, about 4,480 of those hours, or 280
        waking days, are spent at stops and on platforms.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The Census Bureau&apos;s American Community Survey asks workers how many minutes it
          usually takes them to get from home to work. For anyone who goes by public transport the
          answer runs from door to door and, the bureau notes, includes time spent waiting for the
          bus or train. In 2024 the American workers who commuted this way, fewer than four in every
          hundred, took close to 50 minutes on average, nearly twice the 27.2 minutes for all workers.
          Transit carried
          about 5 percent of commuters before the pandemic, and the Census Bureau found its riders
          concentrated in a few large metropolitan areas.
        </p>

        <p>
          A round trip of about 100 minutes on each of 240 working days comes to 400 hours a year,
          nearly 17 full days. Over a 40-year career that is 16,000 hours, about 1,000 waking days
          or 2.7 waking years, against the 8,800 hours this journal finds for the average American
          commute, which rests on the Census Bureau&apos;s 2019 figure of 27.6 minutes each way. The
          survey asks only about the journey to work, so the figure assumes the trip home takes as
          long and leaves out every trip that is not to or from work.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How much of the trip is waiting.
        </h2>

        <p>
          Moovit, a journey-planning app, publishes an annual report built from millions of trip
          requests made by its users. Its 2024 edition put the average wait per trip at 14 minutes
          in New York, Boston and Chicago, 12 in Seattle and 21 in Miami. London came in at 13
          minutes and Paris at 10, the shortest in the report. The report&apos;s average one-way
          trips, 52 minutes in Miami, 50 in London and 47 in Paris, sit close to the census figure.
        </p>

        <p>
          Applied to the census commuter, 14 minutes a trip is 28 of the 100 minutes in a working
          day, a little more than a quarter of the total. That is 112 hours a year and about 4,480
          over a 40-year career, or 280 waking days on platforms and at stops. Moovit gives its own
          lifetime figures in full 24-hour days, putting Miami&apos;s 52-minute trip at a year and
          five months. Two such trips on 250 weekdays a year for 30 years come to roughly that,
          about 13,000 hours, or 2.2 years of waking time.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why a minute at the stop weighs more.
        </h2>

        <p>
          Transport economists have long priced waiting above riding. An early British study, by
          David Quarmby in 1967, found walking and waiting time worth two to three times as much as
          time in the vehicle, and appraisal practice settled on a weight of two. A meta-analysis by
          Mark Wardman and colleagues, published in <em>Transportation Research Part A</em> in May
          2026, pooled 2,872 weights for walking, waiting and other parts of a trip from 606 studies
          in 52 countries. For walking and waiting, it found that the evidence does not support two
          and points instead to 1.75 or 1.5, depending on which kind of data is favoured. At those
          rates the 28 minutes of waiting in a rider&apos;s working day count for as much as 42 to
          49 minutes on board.
        </p>

        <p>
          Part of that weight lies in how the wait feels. In a 2011 study at Seattle bus stops, Kari
          Watkins and colleagues at the University of Washington timed riders as they waited and
          then asked how long they thought they had been there. Riders without real-time information
          reported waits longer than the ones measured, while riders using OneBusAway, a real-time
          arrival service, did not. Those riders also waited almost two minutes less, and gave their
          usual wait as 7.5 minutes against 9.9 for riders relying on schedules, a difference the
          authors put at about 30 percent.
        </p>

        <p className="text-muted-foreground">
          Close to 50 minutes each way, 400 hours a year and 16,000 hours across a 40-year career:
          about 1,000 waking days on public transport, roughly 280 of them spent waiting for the
          next bus or train.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much of your life do you spend on public transport?",
            a: "About 2.7 waking years for an American who commutes by bus, subway or train over a 40-year career. The Census Bureau's 2024 survey puts the trip to work at close to 50 minutes door to door, or about 100 minutes a working day, which comes to 400 hours a year and around 16,000 hours over a career, against 8,800 for the average commuter on 2019 figures.",
          },
          {
            q: "How long do people wait for public transport?",
            a: "Moovit's 2024 report, built from trip requests in its journey-planning app, put the average wait at 14 minutes a trip in New York, Boston and Chicago, 12 in Seattle and 21 in Miami, with 13 in London and 10 in Paris. At the 14-minute rate, an American transit commuter making two trips a working day waits about 112 hours a year and 280 waking days over a 40-year career, a little more than a quarter of the commuting total.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-commuting"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend commuting? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-waiting-in-line"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend waiting in line? →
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
