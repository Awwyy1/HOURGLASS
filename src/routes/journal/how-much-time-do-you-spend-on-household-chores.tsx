import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-time-do-you-spend-on-household-chores",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈7.5",
    unit: "waking years",
    text: "of a 60-year adult life, at two hours of chores a day.",
  },
  day: {
    hours: 2,
    value: "8.3%",
    text: "of every day: two hours of cooking, cleaning, laundry and upkeep.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 30,
    value: "30 days",
    text: "730 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 7.5,
    total: 60,
    value: "7.5 yrs",
    text: "of your 60 waking years: 43,800 hours. Childcare and shopping are extra.",
  },
  why: {
    title: "Why 2 hours",
    max: 3,
    marker: 2,
    ticks: [0, 1.6, 2.4, 3],
    unit: "h",
    text: "Women about 2.4 h a day, men about 1.6 h in 2025 (Bureau of Labor Statistics, American Time Use Survey).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do you spend on household chores?"
        description="Americans spend about two hours a day on household chores, cooking included: 730 hours a year and 7.5 waking years over 60. Women do 48 minutes a day more."
        ogType="article"
      />
      <ArticleSchema
        title="How much time do you spend on household chores?"
        description="Americans spend about two hours a day on household chores, cooking included: 730 hours a year and 7.5 waking years over 60. Women do 48 minutes a day more."
        datePublished="2026-07-13"
        dateModified="2026-12-29"
        slug="how-much-time-do-you-spend-on-household-chores"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much time do you spend on household chores?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-07-13">July 13, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much time do you spend on household chores?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Chores are the maintenance cost of having a home, and like most maintenance
          costs, they are easy to underestimate until someone runs the total.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The Bureau of Labor Statistics American Time Use Survey tracks a category called
          "household activities," which takes in cooking and washing up, cleaning, laundry,
          lawn care, organizing and general home maintenance, but not childcare or shopping.
          In 2025 the average American spent 1.99 hours a day on it. Food preparation and
          cleanup took 43 of those minutes, housework such as cleaning and laundry 34, and
          the garden 11. The figure is an average across everyone aged 15 and over,
          including people who live alone in small apartments and people managing large
          households with children, so the individual range beneath it is considerable.
        </p>

        <p>
          At two hours per day across 60 years of adult life, the lifetime total is 43,800
          hours, or roughly 2,738 waking days. That is seven and a half waking years spent
          on meals, cleaning, laundry and the upkeep of the space a person lives in, and
          more than a third of it is{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-cooking"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            cooking and the washing up
          </Link>
          . The total is about the same as the combined figure for every major social media
          platform. Chores do not generate the same cultural anxiety as scrolling, but they
          occupy comparable hours across a life.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The gender split that has narrowed but not closed.
        </h2>

        <p>
          BLS data has consistently found a gap between how much time men and women report
          spending on household activities, though the gap has narrowed over recent decades.
          The figures for 2025 put women at 2.38 hours a day and men at 1.58, a difference
          of 48 minutes. Over a 60-year adult life that gap compounds to 17,520 hours, or
          three waking years. It was considerably wider several decades ago. Pew Research,
          working from historical time diaries, found that American mothers spent about 32
          hours a week on housework in 1965 and fathers about four, against 18 and 10 in
          2011, so the trend has moved meaningfully in the direction of parity even though
          it has not reached it.
        </p>

        <p>
          The gap also shifts depending on household composition. Married couples with
          children show the widest disparity, while single adults living alone show the
          smallest, largely because there is only one person's chores to distribute in
          the second case. Dual-income households with children have narrowed the gap
          more than single-income households, though even in households where both
          partners work full time, survey data continues to show an uneven split in
          who handles which specific categories of household labor.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What has and has not changed with household technology.
        </h2>

        <p>
          Washing machines, dishwashers, robot vacuums, and other household technology have
          existed in widespread use for decades, and the promise attached to most of them
          was time saved. The BLS time-use data tells a more complicated story. Total
          household activity time has not fallen since the survey began: it was 1.8 hours a
          day in 2003 and 2.0 in 2025, despite substantial improvements in the efficiency of
          individual appliances. Part of the explanation may be that living standards around
          cleanliness and organization have risen alongside the tools available to meet
          them. Homes are larger on average than they were decades ago, wardrobes are
          bigger, and the volume of possessions requiring organization has grown with them.
        </p>

        <p className="text-muted-foreground">
          Two hours a day comes to 730 hours a year, and to seven and a half waking years
          over an adult life of 60. At the averages for 2025 it is 8.9 years for a woman and
          5.9 for a man.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many hours a day does the average person spend on household chores?",
            a: "Around two hours a day, or 1.99 in 2025, based on the Bureau of Labor Statistics American Time Use Survey category for household activities. It covers cooking, cleaning, laundry, gardening, organizing and general home maintenance, but not childcare or shopping. Women average 2.38 hours daily and men 1.58. Cooking and cleaning up after meals take 43 minutes of the total, and housework such as cleaning and laundry takes 34."
          },
          {
            q: "Has household technology reduced the time spent on chores?",
            a: "Not since 2003, when the American Time Use Survey began. Total household activity time was 1.8 hours a day that year and 2.0 in 2025, even though individual appliances have become more efficient. Over a longer span the load moved more than it shrank: Pew Research found that mothers went from about 32 hours of housework a week in 1965 to 18 in 2011, while fathers went from four to ten."
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-eating"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend eating? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-getting-ready"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend getting ready in the morning? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-looking-for-lost-things"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend looking for lost things? →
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
