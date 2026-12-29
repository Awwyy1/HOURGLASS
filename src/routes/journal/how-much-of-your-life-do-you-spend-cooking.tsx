import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-cooking",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈2.7",
    unit: "waking years",
    text: "of a 60-year adult life, at 43 minutes a day in the kitchen.",
  },
  day: {
    hours: 0.71,
    value: "3%",
    text: "of every day: 43 minutes preparing food and cleaning up, the US average.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 10.8,
    value: "11 days",
    text: "259 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years, from about 18",
  },
  life: {
    years: 2.7,
    total: 60,
    value: "2.7 yrs",
    text: "of your 60 waking years: about 15,500 hours. The rest is everything else.",
  },
  why: {
    title: "Why 43 minutes",
    max: 90,
    band: [31, 55],
    marker: 43,
    ticks: [0, 30, 60, 90],
    unit: "min",
    text: "US average in 2025: men 31 min, women 55. On a day people cook, 65 (American Time Use Survey).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much of your life do you spend cooking?"
        description="The average American spends 43 minutes a day cooking and cleaning up, or 259 hours a year. Over 60 adult years that is 2.7 waking years in the kitchen."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend cooking?"
        description="The average American spends 43 minutes a day cooking and cleaning up, or 259 hours a year. Over 60 adult years that is 2.7 waking years in the kitchen."
        datePublished="2026-04-30"
        dateModified="2026-12-29"
        slug="how-much-of-your-life-do-you-spend-cooking"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much of your life do you spend cooking?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-04-30">April 30, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much of your life do you spend cooking?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Cooking is one of the few large categories of time that most people
          feel entirely neutral about. The numbers are worth looking at anyway.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The American Time Use Survey, which the Bureau of Labor Statistics has run
          annually since 2003, puts food preparation and cleanup at 43 minutes a day in
          2025, averaged over everyone aged 15 and over. On a given day 65 percent of people
          do some, and it takes them an hour and five minutes. Men average 31 minutes a day
          and women 55. In the UK, the Office for National Statistics had adults making food
          and drinks for 46 minutes a day in the autumn of 2023.
        </p>

        <p>
          At 43 minutes a day the total is 259 hours a year, or almost 11 full days. In
          waking time that is roughly 16 days a year in the kitchen. Over an adult lifetime
          of 60 years, starting around age 18, it comes to about 15,500 hours, which is 2.7
          years of conscious life spent preparing food and clearing up after it. The
          shopping behind it is counted separately, and trips to{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-grocery-shopping"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            the grocery store
          </Link>{" "}
          take about another 260 waking days over the same 60 years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why cooking is different from most other large time categories.
        </h2>

        <p>
          Almost everything else in this journal lands somewhere in the category of consumption:
          things people receive or absorb passively. Cooking is different. It is one of the few
          large time commitments in modern life that is genuinely productive, in the direct sense
          that something exists at the end of it that did not exist before. The time is not
          recovered, but it produces a concrete outcome, multiple times a day, every day. That
          puts it in a different class from social media hours or inbox time, where the output
          is harder to define.
        </p>

        <p>
          It is also one of the most variable categories by household. A single person
          eating simply might spend 20 minutes a day cooking, and a parent preparing meals
          for a family might spend two hours. The lifetime gap between those two figures is
          significant: the 20-minute cook accumulates about 1,200 hours per decade, while
          the two-hour cook accumulates 7,300. Over 30 years that is the difference between
          seven and a half months of waking time and three and three-quarter years, a
          sixfold gap for the same activity.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The direction this number has been moving.
        </h2>

        <p>
          Time spent cooking fell for decades and has since started to climb. A 2013 study
          in Nutrition Journal, which compared American time-use surveys from 1965 to 2008,
          found that time spent preparing food had dropped in every income group. Later
          surveys point the other way. The US Department of Agriculture put food
          preparation, without cleanup, at 23.4 minutes a day in 2004 to 2007 and 27.5 in
          2014 to 2017, and the American Time Use Survey has preparation and cleanup
          together going from 40 minutes in 2024 to 43 in 2025.
        </p>

        <p>
          Most of the new cooks are men. On an average day in 2003, 35 percent of men and 66
          percent of women did some food preparation or cleanup. By 2025 it was 58 percent
          of men and 72 percent of women.
        </p>

        <p className="text-muted-foreground">
          Forty-three minutes a day comes to 259 hours a year in the kitchen, and to 2.7
          waking years over an adult life of 60.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How long does the average person spend cooking each day?",
            a: "About 43 minutes in the United States in 2025, according to the American Time Use Survey, counting both preparation and cleanup and including people who did not cook that day. Those who did spent an hour and five minutes on it. The average was 40 minutes in 2024. In the UK, the Office for National Statistics put making food and drinks at 46 minutes a day in the autumn of 2023.",
          },
          {
            q: "How many years of your life do you spend cooking?",
            a: "About 2.7 waking years over 60 adult years, at the US average of 43 minutes a day, which adds up to about 15,500 hours. At the averages for each sex in the same survey it is 1.9 waking years for a man, at 31 minutes a day, and 3.4 for a woman, at 55. Food shopping comes on top of that.",
          },
          {
            q: "Do people cook less than they used to?",
            a: "Less than in the 1960s, but more than twenty years ago. A 2013 study found that the time Americans spent preparing food fell between 1965 and 2008 in every income group. Since the American Time Use Survey began in 2003, the share of men who cook or clean up on a given day has risen from 35 to 58 percent, and the share of women from 66 to 72.",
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
            to="/journal/how-much-time-do-you-spend-on-household-chores"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on household chores? →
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
