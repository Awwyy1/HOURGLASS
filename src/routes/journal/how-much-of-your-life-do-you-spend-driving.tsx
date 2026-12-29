import { createFileRoute, Link } from "@tanstack/react-router";
import { AnswerBlock } from "../../components/AnswerBlock";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-of-your-life-do-you-spend-driving")({
  component: Article,
});

const TITLE = "How much of your life do you spend driving?";
const DESCRIPTION =
  "The average US driver spends 59 minutes a day behind the wheel: 361 hours a year and 3.7 waking years over a driving life. Work out yours.";

/** AAA Foundation for Traffic Safety, American Driving Survey: 2025 (September 2026). */
const FIGURE: LifeFigureData = {
  answer: {
    value: "≈3.7",
    unit: "waking years",
    text: "of a driving life, at 59 minutes a day behind the wheel.",
  },
  day: {
    hours: 0.988,
    value: "4.1%",
    text: "of every day: 59 minutes behind the wheel, covering about 29 miles.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 15,
    value: "15 days",
    text: "361 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "driving years, from 16 to 76",
  },
  life: {
    years: 3.7,
    total: 60,
    value: "3.7 yrs",
    text: "of your 60 waking years: about 21,600 hours. The rest is everything else.",
  },
  why: {
    title: "Why 59 minutes",
    max: 90,
    band: [39, 67],
    marker: 59,
    ticks: [0, 30, 60, 90],
    unit: "min",
    text: "US average in 2025, from 39 minutes a day at ages 16 to 19 to 67 at 35 to 49 (AAA Foundation).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do you spend driving in a lifetime?"
        description={DESCRIPTION}
        ogType="article"
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-08-02"
        dateModified="2026-12-29"
        slug="how-much-of-your-life-do-you-spend-driving"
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
          <time dateTime="2026-08-02">August 2, 2026</time>
          <span>·</span>
          <span>4 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          This is the full figure, not the commute. It includes the errands, the school runs, the
          road trips, and every short trip that was too far to walk, and it comes to about an hour a
          day.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        The average American driver spends 59 minutes a day behind the wheel, or 361 hours a year,
        according to the AAA Foundation&apos;s American Driving Survey for 2025. Over 60 driving
        years that comes to about 21,600 hours, or 3.7 waking years. Commuting is only part of it,
        at about a quarter of all trips.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The AAA Foundation for Traffic Safety interviews about 5,100 people a year for its
          American Driving Survey and asks each of them about every trip they made the day before.
          In 2025 the average American driver spent 59.3 minutes a day behind the wheel and covered
          28.6 miles, which the Foundation works out at 361 hours and 10,439 miles a year. The
          surveys for 2022, 2023 and 2024 all came out between 60 and 61 minutes. Those numbers
          cover all driving, and errands account for more of the trips than commuting does, 27.9
          percent against 24.5, which is why the total runs well above what the commuting figures
          alone would suggest.
        </p>

        <p>
          At 59.3 minutes a day across a driving life that starts around 16 and continues into the
          mid seventies, the total comes to about 21,600 hours. In waking terms that is 1,350 days,
          or 3.7 years spent operating a vehicle. Someone who drives for a living, 40 hours a week
          for 48 weeks a year, crosses the same total in a little over eleven years. The lifetime
          figure sits alongside{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-commuting"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            commuting
          </Link>{" "}
          and{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-stuck-in-traffic"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            congestion delay
          </Link>{" "}
          as overlapping slices of the same broader total.
        </p>

        <p>
          The daily figure rises and falls with the rest of adult life, from 39 minutes at ages 16
          to 19 to 67 at 35 to 49 and back to 46 from 75 onwards. Where people live changes the
          distance more than the time. Drivers outside metropolitan areas covered 33.9 miles a day
          in 2025 against 27.9 inside them, and both groups took between 59 and 60 minutes to do it.
          Men averaged 66 minutes a day and women 53.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The attention this particular category demands.
        </h2>

        <p>
          What separates driving from the other large blocks in this journal is the quality of
          attention it requires. Watching television or scrolling a feed occupies attention loosely,
          and the mind is free to drift without consequence, while a driver who looks away for five
          seconds at 55 miles an hour covers the length of a football field. The National Highway
          Traffic Safety Administration counted 3,208 deaths in crashes involving a distracted
          driver in 2024, about 8 percent of everyone killed on American roads that year, and the
          CDC lists motor vehicle crashes as the leading cause of death for Americans aged 5 to 24.
          An activity that takes 3.7 waking years and can end the remaining decades in a moment is
          an unusual entry on a list of how a life gets spent.
        </p>

        <p>
          The other side of it is that a car is private, quiet when the driver wants it to be, and
          one of the few remaining places where an adult cannot be reached in person. Some of the
          listening counted in this journal&apos;s{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-music"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            music
          </Link>{" "}
          and{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-podcasts"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            podcast
          </Link>{" "}
          articles happens during these same hours, so the driving total overlaps with time that
          many people would count as their own. The hours are not empty so much as spoken for in two
          ways at once.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The one large total that might not survive the century.
        </h2>

        <p>
          Almost every figure in this journal is stable in the sense that no plausible technology
          removes it. People will keep sleeping, eating, working and maintaining a home, and driving
          is the exception. If autonomous vehicles arrive at scale within the next few decades, the
          3.7 waking years do not disappear from a life, but they change category entirely, from
          active operation to passive transit, which is the same shift that turned{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-on-public-transport"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            the train journey
          </Link>{" "}
          into reading time. Whether that reclaims the years or simply moves them into the
          screen-time column will probably differ by person in the same way it did for the train.
        </p>

        <p className="text-muted-foreground">
          Fifty-nine minutes a day is 361 hours a year at the wheel. Over 60 driving years that is
          about 626,000 miles, enough to circle the Earth 25 times, and it takes 3.7 waking years.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many hours a day does the average person spend driving?",
            a: "About one. The AAA Foundation's American Driving Survey puts the average US driver at 59.3 minutes a day in 2025, after 60.4 in 2024 and 60.7 in 2023. That covers 28.6 miles over 2.4 trips, with errands and leisure counted as well as the commute. Drivers aged 35 to 49 spend the most time at the wheel, 67 minutes a day, and those aged 16 to 19 the least, 39 minutes.",
          },
          {
            q: "How many years of your life do you spend driving?",
            a: "About 3.7 waking years for an average American driver, or 2.5 years counted around the clock. That is 59.3 minutes a day over 60 driving years, from 16 into the mid seventies, which adds up to about 21,600 hours. Commuting and time stuck in traffic are already inside that total, since they measure narrower slices of the same hours.",
          },
          {
            q: "How many miles does the average person drive in a lifetime?",
            a: "About 626,000 miles, at the 10,439 miles a year that the AAA Foundation's survey gives for the average American driver in 2025, over 60 driving years. That is a little over 25 trips around the Earth. In the two surveys before it the daily distance was 31.1 miles in 2024 and 29.1 in 2023, which would put the lifetime total between 637,000 and 681,000.",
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
