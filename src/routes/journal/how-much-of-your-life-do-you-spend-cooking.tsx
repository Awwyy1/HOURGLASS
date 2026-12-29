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
    value: "≈2.5",
    unit: "waking years",
    text: "of a 60-year adult life, at 40 minutes a day in the kitchen.",
  },
  day: {
    hours: 0.667,
    value: "2.8%",
    text: "of every day: 40 minutes preparing food, before any cleanup.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 10,
    value: "10 days",
    text: "243 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years, from about 18",
  },
  life: {
    years: 2.5,
    total: 60,
    value: "2.5 yrs",
    text: "of your 60 waking years: 14,580 hours. Cleanup adds another 30–40%.",
  },
  why: {
    title: "Why 40 minutes",
    max: 60,
    band: [37, 41],
    marker: 40,
    ticks: [0, 37, 53, 60],
    unit: "min",
    text: "US average 37 min, 53 on days people cook (American Time Use Survey). UK 41 min (ONS).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much of your life do you spend cooking?"
        description="The average person spends about 40 minutes a day cooking, or 243 hours a year. Over 60 adult years that is close to two and a half waking years in the kitchen."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend cooking?"
        description="The average person spends about 40 minutes a day cooking, or 243 hours a year. Over 60 adult years that is close to two and a half waking years in the kitchen."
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
          The American Time Use Survey, which the Bureau of Labor Statistics has run annually
          since 2003, consistently finds that Americans who cook on a given day spend an average
          of 53 minutes doing it. Across the full population, including people who do not cook
          on a given day, the daily average works out to around 37 minutes. In the UK, the Office
          for National Statistics puts the figure at 41 minutes per day. European averages cluster
          in a similar range, with France and Italy running slightly higher due to longer meal
          preparation traditions.
        </p>

        <p>
          Taking 40 minutes a day as a reasonable working figure: that is 243 hours a year, or
          just over 10 full days. In waking time, roughly 15 days per year in the kitchen. Over
          an adult lifetime of 60 years, starting around age 18, the total comes to 14,580 hours.
          In waking years that is just under two and a half years of conscious life spent
          preparing food. Add cleanup and the number grows by another 30 to 40 percent.
          The shopping behind it is counted separately, and trips to{" "}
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
          It is also one of the most variable categories by household. A single person eating
          simply might spend 20 minutes a day cooking. A parent preparing meals for a family
          might spend two hours. The lifetime gap between those two figures is significant:
          the 20-minute cook accumulates about 730 hours per decade, while the two-hour cook
          accumulates over 7,000. Over 30 years that is the difference between one year and
          ten years of waking time. The same activity, the same category, a tenfold difference
          in time cost depending on circumstance.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The direction this number has been moving.
        </h2>

        <p>
          Time spent cooking has been declining steadily since the 1960s. The American Time Use
          Survey shows a clear downward trend over decades, driven by the growth of processed
          food, meal delivery, and the gradual erosion of cooking as a daily expectation
          particularly among younger adults. The average 25-year-old today spends significantly
          less time cooking than their counterpart did in 1980.
        </p>

        <p>
          Whether that is a gain or a loss depends entirely on what the recovered time goes toward.
          Time not spent cooking does not disappear. It gets reallocated to something else. The
          question worth asking is not whether convenience food saves time, because it clearly
          does, but whether the hours that cooking used to occupy are being spent on something
          that matters more to the person spending them. For some people the answer is yes.
          For a large number, the time went to the phone.
        </p>

        <p className="text-muted-foreground">
          Two and a half years in the kitchen is not a problem or a virtue. It is just the number.
          What you make of it depends on what cooking means to you.
        </p>
      </div>

      <FAQSection
        faqs={[
          { q: "How long does the average person spend cooking each day?", a: "Around 37 to 40 minutes in most Western countries, based on time-use survey data. That includes prep, cooking, and cleaning up. It has been declining for decades, from 60-plus minutes per day in the same surveys in the 1960s, partly because of convenience food and partly because fewer households eat meals that require extended preparation." },
          { q: "Is cooking at home actually faster than ordering delivery?", a: "Often yes, once you factor in the full time. Cooking a meal takes 30 to 45 minutes. Ordering delivery takes 5 minutes to place and 30 to 50 minutes to arrive. The actual time saved by not cooking is usually smaller than it feels, and the cost difference is significant: restaurant and delivery meals typically cost three to four times what the ingredients cost for the same dish." }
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
