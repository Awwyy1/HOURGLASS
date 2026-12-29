import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-commuting",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "1.5",
    unit: "waking years",
    text: "of a 40-year career, at 55 minutes a working day.",
  },
  day: {
    hours: 0.917,
    value: "3.8%",
    text: "of a working day: 27.4 minutes each way, 55 minutes round trip (US Census).",
  },
  toYear: {
    op: "× 240",
    text: "every working day: five a week, 48 weeks a year",
  },
  year: {
    days: 9,
    value: "9 days",
    text: "220 hours a year",
  },
  toLife: {
    op: "× 40",
    text: "a 40-year career",
  },
  life: {
    years: 1.5,
    total: 40,
    value: "1.5 yrs",
    text: "of the 40 waking years in a career: 8,800 hours. The rest is everything else.",
  },
  why: {
    title: "Why 55 minutes",
    max: 90,
    marker: 55,
    ticks: [0, 30, 60, 90],
    unit: "min",
    text: "US average 55 min round trip in 2025 (US Census), New York City 82. In 2018 the UK averaged 59 and London 79 (TUC).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much of your life do you spend commuting?"
        description="The average US commute is 27.4 minutes each way. Over a 40-year career that comes to 8,800 hours, or one and a half waking years spent in transit."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend commuting?"
        description="The average US commute is 27.4 minutes each way. Over a 40-year career that comes to 8,800 hours, or one and a half waking years spent in transit."
        datePublished="2026-05-12"
        dateModified="2026-12-29"
        slug="how-much-of-your-life-do-you-spend-commuting"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much of your life do you spend commuting?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-05-12">May 12, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much of your life do you spend commuting?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          The commute is the part of the working day that nobody counts as the
          working day. The clock does not agree.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The US Census Bureau puts the average one-way commute at 27.4 minutes in 2025.
          That is close to the record of 27.6 minutes, set in 2019, after a dip to 25.6 in
          2021, when far more people were working from home. Round trip, it is 55 minutes
          per working day. In the UK the average was 59 minutes there and back in 2018,
          according to a Trades Union Congress analysis of official labor force data. For
          workers in major cities the numbers are considerably higher. Londoners averaged 79
          minutes in the same analysis, and New York City has the longest commute of the 50
          largest American cities, at 40.8 minutes each way in 2025, or close to 82 a day.
          Americans who{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-on-public-transport"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            commute by bus or train
          </Link>{" "}
          take close to 50 minutes each way, nearly twice the overall average.
        </p>

        <p>
          Using the US average of 55 minutes per day, five days a week, 48 working weeks per year:
          that comes to 220 hours annually, just over 9 full days. In waking time it is about 14
          days per year spent in transit. Over a 40-year career the total reaches 8,800 hours.
          In waking years, that is just over one and a half years of conscious life spent getting
          to and from work. For city commuters on the longer end of the distribution, the career
          total comfortably exceeds two waking years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What commuting actually costs beyond the time.
        </h2>

        <p>
          The direct time cost is only part of the picture. A study at the University of the
          West of England, which followed more than 26,000 employees in England over five
          years, linked each additional minute of commuting to lower satisfaction with work
          and leisure time, more strain, and poorer mental health. Twenty extra minutes a
          day had the same effect on job satisfaction as a 19 percent pay cut, although the
          effect on satisfaction with life as a whole was not large.
        </p>

        <p>
          There is also the financial cost, which compounds the time cost into something
          larger. AAA put the cost of owning and running a new car at 12,863 dollars a year
          in 2026, assuming 15,000 miles a year. For commuters who drive, a meaningful
          fraction of that cost is attributable directly to the commute. One and a half
          waking years of time plus tens of thousands of dollars over a career is a
          significant total for an activity most people treat as a fixed and unavoidable
          feature of working life.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the pandemic briefly revealed.
        </h2>

        <p>
          Between 2020 and 2022, a large portion of office workers discovered what their
          working life looked like without a commute. A study of 27 countries published by
          the National Bureau of Economic Research found that working from home saved an
          average of 72 minutes of commuting a day, and 55 in the United States. Workers
          gave about 40 percent of the time saved back to their jobs and about 11 percent to
          caring for others.
        </p>

        <p>
          Part of that change has lasted. In 2025, 12.9 percent of American workers worked
          from home, more than double the 5.7 percent of 2019. For everyone else the
          calculation has hardly changed, because the average trip is only 12 seconds
          shorter than it was at the 2019 record, and one and a half years is still the
          career total.
        </p>

        <p className="text-muted-foreground">
          Fifty-five minutes a working day comes to 220 hours a year. Over a 40-year career
          that is 8,800 hours, or one and a half waking years.
        </p>
      </div>

      <FAQSection
        faqs={[
          { q: "What is the average commute time in the US?", a: "27.4 minutes one way in 2025, according to the US Census Bureau, or just under an hour for the round trip. The record is 27.6 minutes, set in 2019. The average fell to 25.6 in 2021, when more people were working from home, and has climbed since. Among the 50 largest cities New York has the longest commute, at 40.8 minutes each way, or close to 82 minutes a day." },
          { q: "Does commuting affect your health?", a: "It goes with more strain and poorer mental health. A University of the West of England study of more than 26,000 employees linked each extra minute of daily commuting to both, as well as to lower satisfaction with work and leisure. Twenty extra minutes a day affected job satisfaction as much as a 19 percent pay cut would. The effect on satisfaction with life overall was not large, and people who walked or cycled to work lost less of their satisfaction with leisure." }
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-stuck-in-traffic"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend stuck in traffic? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-driving"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend driving? →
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
