import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-eating",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈2,000",
    unit: "waking days",
    text: "of a 79-year life, at 67 minutes a day of eating as its own act.",
  },
  day: {
    hours: 1.117,
    value: "4.7%",
    text: "of every day: 67 minutes of eating and drinking as the main activity.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 17,
    value: "17 days",
    text: "408 hours a year",
  },
  toLife: {
    op: "× 79",
    text: "a US life expectancy",
  },
  life: {
    years: 5.5,
    total: 79,
    value: "5.5 yrs",
    text: "of your 79 waking years: about 32,200 hours. The rest is everything else.",
  },
  why: {
    title: "Why 67 minutes",
    max: 150,
    marker: 67,
    ticks: [0, 50, 100, 150],
    unit: "min",
    text: "US average as a main activity: 68.5 min in 2022 and 66.2 in 2023 (USDA). France: 2 h 13 min (OECD).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do you spend eating in a lifetime?"
        description="A little over an hour a day: about 408 hours a year and 5.5 waking years, or 2,000 waking days, over a 79-year life. Set your own time and see yours."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend eating?"
        description="A little over an hour a day: about 408 hours a year and 5.5 waking years, or 2,000 waking days, over a 79-year life. Set your own time and see yours."
        datePublished="2026-07-24"
        dateModified="2026-12-29"
        slug="how-much-of-your-life-do-you-spend-eating"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much of your life do you spend eating?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-07-24">July 24, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much of your life do you spend eating?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Eating is the rare large time category that a person cannot opt out of,
          which makes the interesting question not how much time it takes but what
          the time has quietly turned into.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The American Time Use Survey tracks eating and drinking as a primary activity,
          meaning the time when eating is the main thing a person is doing rather than
          something happening alongside work or television. The US Department of
          Agriculture, which publishes that part of the survey, put it at 68.5 minutes a day
          in 2022 and 66.2 in 2023, so 67 is a fair working figure. The 73 minutes that the
          Bureau of Labor Statistics reports for 2025 include the travel to get to the food.
          Eating done alongside something else, at a desk or in front of a screen, added
          another 16 minutes a day in 2023, but the hour-a-day figure for eating as its own
          act is the cleaner number to build on.
        </p>

        <p>
          At 67 minutes a day across 79 years of life, the total comes to roughly 32,200
          hours, or about 2,000 waking days. In waking years, that is around five and a half
          years spent eating and drinking. The figure is smaller than the seven and a half
          years that social media takes at current averages and more than four times the
          total for deliberate exercise, and of the three it is the only one that nobody can
          opt out of.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the number has been doing over time.
        </h2>

        <p>
          The amount has barely moved in twenty years. Eating as a main activity took 67
          minutes a day in 2004 to 2007, 64 in 2014 to 2017 and 66 in 2023, according to the
          Department of Agriculture, and eating alongside something else has stayed close to
          16 minutes since 2014. Who is at the table has changed far more. Working from the
          same survey, the World Happiness Report for 2025 found that about one American in
          four ate every meal of the previous day alone in 2023, an increase of 53 percent
          since 2003. The shared, seated meal now competes with the desk lunch, the commute
          snack, and the dinner eaten in front of a screen.
        </p>

        <p>
          France remains the standard counterexample. The OECD&apos;s comparison of time-use
          surveys has people there spending 2 hours and 13 minutes a day eating and
          drinking, about twice the American figure. The meal has held its place as an event
          with a beginning and an end, rather than dissolving into the background of other
          activity. The same biological need produces very different lifetime numbers
          depending on whether a culture treats eating as something to get through or
          something to do.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The one category where speed is not obviously a gain.
        </h2>

        <p>
          In most of the entries in this journal, spending less time on something reads as a
          straightforward efficiency, more hours freed for whatever matters more. Eating
          resists that framing. A 2014 review of 22 studies in the American Journal of
          Clinical Nutrition found that people eat less when they eat more slowly. The World
          Happiness Report found that sharing meals goes with higher wellbeing about as
          strongly as income does, although its authors could not say which causes which.
          The five and a half years are not obviously worth trimming, and may be among the
          more defensible large totals a life contains.
        </p>

        <p className="text-muted-foreground">
          Sixty-seven minutes a day comes to 408 hours a year, and to five and a half waking
          years over a life of 79. At the French rate it would be eleven.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many hours a day does the average person spend eating?",
            a: "About 67 minutes for eating and drinking as a main activity, according to the American Time Use Survey: 68.5 minutes in 2022 and 66.2 in 2023. That figure counts the time when eating is the main thing a person is doing. Eating done alongside work, television or something else adds about 16 minutes. The total is close to where it was in 2004 to 2007, when it averaged 67 minutes."
          },
          {
            q: "How many years of your life do you spend eating?",
            a: "Around five and a half waking years, based on 67 minutes a day of eating as a focused activity across a 79-year life, or about 32,200 hours. The number varies by country: in France, where the OECD has people eating and drinking for 2 hours and 13 minutes a day, the lifetime total is about eleven waking years."
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-cooking"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend cooking? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-in-the-shower"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend in the shower? →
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
