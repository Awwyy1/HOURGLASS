import { createFileRoute, Link } from "@tanstack/react-router";
import { AnswerBlock } from "../../components/AnswerBlock";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-time-do-you-spend-with-your-friends")({
  component: Article,
});

const TITLE = "How much time do you spend with your friends?";
const DESCRIPTION =
  "About 43 minutes a day averaged over adult life, or 2.7 waking years, with 39 percent of it used before 30. One close friendship takes over 200 hours.";

/**
 * American Time Use Survey, 2010 to 2024 without 2020, minutes a day with
 * friends by single year of age, prepared by Our World in Data. The average
 * counts each age from 18 to 77 once: 43.3 minutes, 15,794 hours in 60 years.
 */
const FIGURE: LifeFigureData = {
  answer: {
    value: "≈2.7",
    unit: "waking years",
    text: "of 60 adult years, at about 43 minutes a day with friends.",
  },
  day: {
    hours: 0.721,
    value: "3%",
    text: "of every day: about 43 minutes with friends, averaged across adult life.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 11,
    value: "11 days",
    text: "263 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 2.7,
    total: 60,
    value: "2.7 yrs",
    text: "of your 60 waking years: about 15,800 hours, 39 percent of it before 30.",
  },
  why: {
    title: "Why 43 minutes",
    max: 120,
    band: [25, 117],
    marker: 43,
    ticks: [0, 30, 60, 90, 120],
    unit: "min",
    text: "From 117 minutes a day at 18 to 25 at 50 (American Time Use Survey, 2010 to 2024).",
  },
};

/** The same data in bands: average minutes a day over the ages in each. */
const AGES = [
  { ages: "18 to 24", minutes: 100 },
  { ages: "25 to 34", minutes: 52 },
  { ages: "35 to 44", minutes: 34 },
  { ages: "45 to 54", minutes: 30 },
  { ages: "55 to 64", minutes: 30 },
  { ages: "65 to 77", minutes: 33 },
];

function AgeTable() {
  const cell =
    "py-2.5 pl-3 text-right font-mono text-sm tabular-nums whitespace-nowrap text-foreground";
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-4 text-left font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        Time with friends, by age
      </caption>
      <thead>
        <tr className="border-b border-border font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <th scope="col" className="py-2 font-normal">
            Age
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            A day
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            A year
          </th>
        </tr>
      </thead>
      <tbody>
        {AGES.map((r) => (
          <tr key={r.ages} className="border-b border-border">
            <th scope="row" className="py-2.5 text-[15px] font-normal text-foreground/85">
              {r.ages}
            </th>
            <td className={cell}>{r.minutes} min</td>
            <td className={cell}>{Math.round((r.minutes * 365) / 60)} h</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do you spend with friends in a lifetime?"
        description={DESCRIPTION}
        ogType="article"
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-08-08"
        dateModified="2026-12-29"
        slug="how-much-time-do-you-spend-with-your-friends"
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
          <time dateTime="2026-08-08">August 8, 2026</time>
          <span>·</span>
          <span>4 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Adults who have drifted from their friends often put it down to a lack of effort. The
          time-use data shows the same curve across the whole population, and it bends in the
          twenties.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Averaged over adult life, Americans spend about 43 minutes a day with friends, or five hours
        a week. Over 60 adult years that comes to about 15,800 hours, or 2.7 waking years, and 39
        percent of it falls before the age of 30. The average is close to two hours a day at 18 and
        about half an hour from the mid thirties on.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The American Time Use Survey records who people are with as well as what they are doing,
          and the curve it produces for friendship is steep. Averaged over the surveys from 2010 to
          2024, in a dataset prepared by Our World in Data, time with friends peaks at 117 minutes a
          day at 18 and is down to 46 by the age of 30. From the mid thirties onwards it stays
          between 25 and 38 minutes a day. Time spent alone moves the other way, from under five
          hours a day in the early thirties to eight at 80.
        </p>

        <AgeTable />

        <p>
          Counting each year of age from 18 to 77 once, the average is 43 minutes a day. That comes
          to about 15,800 hours over sixty years, or 2.7 waking years, a little over a third of the
          lifetime figure for{" "}
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-on-social-media"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            social media
          </Link>
          . The total is front-loaded as well, with 39 percent of it used before 30 and half of it
          by the 37th birthday.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What a friendship costs in hours.
        </h2>

        <p>
          The most useful research on this comes from Jeffrey Hall at the University of Kansas, who
          set out to measure how much time it takes for one person to become another person&apos;s
          friend. His 2018 paper in the Journal of Social and Personal Relationships puts the move
          from acquaintance to casual friend at roughly 50 hours together, the step up to friend at
          around 90, and close friendship at more than 200. The figures come from 355 adults who had
          recently moved and 112 first-year students, all estimating their own hours, so they are
          rough, and hours spent working together counted for less than hours spent socialising.
        </p>

        <p>
          Set that number against an adult schedule and the difficulty becomes arithmetic rather
          than character. A student sharing classes, meals and a dormitory with the same people can
          pass 200 hours with one of them in a matter of weeks. An adult who meets a promising new
          acquaintance for a drink once a month, for two hours, reaches the same threshold in about
          eight years. People in their forties spend 32 minutes a day with friends, which is 196
          hours a year for all of their friends together, a little less than the price of one close
          friendship.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why the curve bends where it does.
        </h2>

        <p>
          The decline lines up with the arrival of the other large totals in this journal. Careers,
          children, commutes and the maintenance of a household all land in the same decade, and
          each of them has a claim on hours that used to be unstructured.
        </p>

        <p>
          The whole curve has also been sinking. Using the same survey, Viji Kannan and Peter Veazie
          of the University of Rochester found that Americans aged 15 and over spent 60 minutes a
          day with friends in 2003, 34 in 2019 and 20 in 2020, the first year of the pandemic. The
          US Surgeon General&apos;s 2023 advisory on loneliness and isolation put the loss at 20
          hours a month and treated it as a health matter. A lifetime at the 2019 average would come
          to 12,400 hours, or 2.1 waking years.
        </p>

        <p className="text-muted-foreground">
          Forty-three minutes a day is 263 hours a year with friends. Over 60 adult years it comes
          to 2.7 waking years, about one of them before 30 and 1.7 after.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend with friends per day?",
            a: "About 43 minutes, averaged over adult life, or five hours a week. It depends heavily on age: American Time Use Survey data for 2010 to 2024 gives about 100 minutes a day at 18 to 24, 52 at 25 to 34 and between 30 and 34 from then on. Surveys from recent years run lower than those from the early 2010s.",
          },
          {
            q: "How many hours does it take to make a close friend?",
            a: "More than 200 hours of time spent together, according to research by Jeffrey Hall at the University of Kansas, with about 50 hours marking the shift from acquaintance to casual friend and around 90 hours for a friend. The figures come from people estimating their own hours. Two people who meet for two hours once a month would need a little over eight years to reach 200.",
          },
          {
            q: "At what age do people spend the least time with friends?",
            a: "Around 50, at about 25 minutes a day, in American Time Use Survey data averaged over 2010 to 2024. The differences after 35 are small, though, with averages of 35 minutes a day in the late thirties, 32 in the forties, 30 in the fifties and 31 in the sixties. Time with friends is highest at 18, at 117 minutes a day.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-alone"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend alone? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-texting"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend texting? →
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
