import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-of-your-life-do-you-spend-on-the-toilet")({
  component: Article,
});

const TITLE = "How much of your life do you spend on the toilet?";
const DESCRIPTION =
  "At about ten minutes a day, a person spends roughly 285 waking days on the toilet over 75 years. The popular year and a half assumes half an hour a day.";

const FIGURE: LifeFigureData = {
  answer: {
    value: "285",
    unit: "waking days",
    text: "over 75 years, at about ten minutes a day on the toilet.",
  },
  day: {
    hours: 0.1667,
    value: "0.7%",
    text: "of every day: about seven short visits and one longer sitting, around ten minutes in all.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 2.5,
    value: "2.5 days",
    text: "about 61 hours a year",
  },
  toLife: {
    op: "× 75",
    text: "years, from about age four to 79",
  },
  life: {
    years: 0.78,
    total: 75,
    value: "285 days",
    text: "of your 75 waking years: about 4,560 hours on the toilet.",
  },
  why: {
    title: "Why 10 minutes",
    max: 30,
    band: [3, 10],
    marker: 10,
    ticks: [0, 3, 10, 30],
    unit: "m",
    text: "Seven 21-second urinations and a 12-second bowel movement take under 3 min; with the rest of each visit, about 10. Surveys report 15–30.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-10-09"
        slug="how-much-of-your-life-do-you-spend-on-the-toilet"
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
          <time dateTime="2026-10-09">October 9, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          It is one of the few habits that nobody skips and almost nobody times. Most of the
          lifetime figures that circulate come from polls commissioned by retailers, and the
          body&apos;s own arithmetic gives a much smaller answer.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        About ten minutes a day on the toilet, across six to eight short visits to urinate and one
        longer sitting, comes to roughly 61 hours a year and about 4,560 hours over 75 years, which
        is around 285 waking days. The popular figure of a year and a half is best documented in a
        2021 survey that found half an hour a day, with the lifetime total counted in full 24-hour
        days.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          In a 2014 study in the Proceedings of the National Academy of Sciences, Patricia Yang and
          David Hu of Georgia Tech found that mammals heavier than about three kilograms empty a
          full bladder in about 21 seconds, whatever their size. Yang, Hu and colleagues reported in
          Soft Matter in 2017 that defecation in mammals takes about 12 seconds. The Cleveland
          Clinic puts the average adult at about seven visits to urinate a day, and once a day is
          the most common pattern for bowel movements, reported by 54 percent of the 142,765 people
          in ZOE&apos;s 2023 Big Poo Review. Seven urinations and one bowel movement take under
          three minutes a day, which over 75 years is about 1,200 hours, or 75 waking days.
        </p>

        <p>
          Time on the toilet runs longer, because each visit includes everything around the act. ZOE
          reports an average sitting of 3.53 minutes, but that is also its figure for women, while
          men reported 5.26 minutes and every age group reported more, so three and a half minutes
          is the low end of what its respondents said. Seven visits to urinate at
          about a minute each, door to door, and one sitting of that length come to about ten
          minutes a day, or 61 hours a year. Counted over 75 years, from about age four to 79, the
          total is about 4,560 hours, roughly 285 waking days or a little over three quarters of one
          waking year.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the year and a half comes from.
        </h2>

        <p>
          A year and a half had already been the headline of an earlier Bathstore poll, for all the
          time spent in the bathroom. For the toilet alone, the best-documented source is a 2021
          survey of 1,000 Britons for the retailer Topps Tiles, which found about five minutes a
          visit and four to seven visits a day, or 3.5 hours a week. That is half an hour a day,
          eight full days a year, and a year and a half of 24-hour days across a lifetime. Counted
          in waking time over 75 years, the same rate comes to about 13,700 hours, or 2.3 waking
          years. A 2017 ComRes poll for the fitness body ukactive found much the same, three hours
          and nine minutes a week.
        </p>

        <p>
          That Bathstore poll, of about 2,500 people, put toilet time at an hour and 42 minutes a
          week, about 15 minutes a day and the closest of the surveys to the estimate above.
          Bathstore described that as almost 92 days over a lifetime, although at that rate 92 full
          days pass in about 25 years. The claim of three years appears in lists of toilet facts
          without any survey behind it, and three years of full days over 75 years would take close
          to an hour on the toilet every day.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why the surveys run longer.
        </h2>

        <p>
          Part of the gap between ten minutes and half an hour is the generosity of estimates made
          from memory, and part is time spent sitting after the body has finished, often with a
          phone. In a study published in PLOS One in 2025, Trisha Pasricha and colleagues at Beth
          Israel Deaconess Medical Center surveyed 125 adults having screening colonoscopies and
          found that 37.3 percent of those who used a phone on the toilet stayed more than five
          minutes a visit, against 7.1 percent of those who did not. Phone use was linked to a 46
          percent higher risk of haemorrhoids after adjusting for age, fibre, straining and other
          factors.
        </p>

        <p>
          The phone users in that study were younger on average, and the ZOE survey shows the same
          tilt by age, with respondents aged 18 to 32 reporting 5.41 minutes a sitting and those
          aged 58 and over reporting 3.68. Kept up for 75 years, that difference of under two
          minutes a day comes to roughly 790 hours, or about 49 waking days.
        </p>

        <p className="text-muted-foreground">
          About ten minutes a day, 61 hours a year and 285 waking days over 75 years, against survey
          figures of up to half an hour a day and a popular claim of a year and a half, with under
          three of those ten minutes spent on the act itself.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend on the toilet in a lifetime?",
            a: "About ten minutes a day, based on six to eight short visits to urinate and one longer sitting for a bowel movement. That is around 61 hours a year and 4,560 hours over 75 years, from age four to 79, which comes to roughly 285 waking days. Surveys that ask people to estimate their own time produce figures up to three times as high.",
          },
          {
            q: "Do people really spend a year and a half on the toilet?",
            a: "Only on survey estimates. The figure's best-documented source is a 2021 Topps Tiles survey in which Britons reported about half an hour a day, counted across a lifetime in full 24-hour days. The body itself needs about 21 seconds to empty the bladder and around 12 seconds for a bowel movement, and with the rest of each visit a typical day comes to about ten minutes, or roughly 285 waking days over 75 years.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-in-the-shower"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend in the shower? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-on-your-phone"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on your phone per day? →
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
