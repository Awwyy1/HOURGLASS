import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-of-your-life-do-you-spend-watching-tv")({
  component: Article,
});

const TITLE = "How much of your life do you spend watching TV?";
const DESCRIPTION =
  "2.6 hours of TV a day, the 2025 US average for ages 15 and over, is 949 hours a year and 10.4 waking years from 15 to 79. Work out your own total.";

const FIGURE: LifeFigureData = {
  answer: {
    value: "10.4",
    unit: "waking years",
    text: "from age 15 to 79, at the 2025 US average of 2.6 hours a day.",
  },
  day: {
    hours: 2.6,
    value: "11%",
    text: "of every day: 2 h 36 min of television as the main activity, the US average for ages 15 and over (BLS, 2025).",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 39.5,
    value: "40 days",
    text: "949 hours a year",
  },
  toLife: {
    op: "× 64",
    text: "from age 15 to 79",
  },
  life: {
    years: 10.4,
    total: 64,
    value: "10.4 yrs",
    text: "of the 64 waking years from 15 to 79: 60,736 hours, about 3,800 waking days.",
  },
  why: {
    title: "Why 2.6 hours",
    max: 4,
    band: [2.6, 2.9],
    marker: 2.6,
    ticks: [0, 1, 2, 3, 4],
    unit: "h",
    text: "American Time Use Survey, ages 15 and over: 2.6 h in 2024 and 2025, 2.8 h in 2019, 3.1 h in 2020 (May to December only). Band: 2021 to 2025.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How many years of your life do you spend watching TV?"
        description={DESCRIPTION}
        ogType="article"
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-11-06"
        slug="how-much-of-your-life-do-you-spend-watching-tv"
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
          <time dateTime="2026-11-06">November 6, 2026</time>
          <span>·</span>
          <span>5 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Television still takes half of Americans&apos; free time in the government&apos;s time-use
          diaries, more than any other leisure activity, and streaming is already inside that count.
          From the age of 15 to 79 it adds up to a little more than ten waking years.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Americans aged 15 and over averaged 2.6 hours of television a day in 2025, according to the
        Bureau of Labor Statistics&apos; American Time Use Survey, which counts it only when
        watching is the main thing a person is doing, on any screen. That is 949 hours a year. Over
        the 64 years from 15, where the survey starts, to 79, the life expectancy this journal uses,
        it comes to 60,736 hours, or 10.4 waking years.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The Bureau of Labor Statistics released its American Time Use Survey for 2025 on June 25,
          2026, and put watching TV at 2.6 hours a day for everyone 15 and over. That made it the
          leisure activity that took the most time, half of the 5.2 hours a day spent on leisure and
          sports. The bureau warns that its 2025 estimates could have been affected by the federal
          shutdown, which halted all of the survey&apos;s work from October 1 to November 12, but
          the 2024 survey had found the same 2.6 hours.
        </p>

        <p>
          Two hours and 36 minutes is about one waking hour in six, and over a year it comes to 949
          hours, close to 40 full days or 59 waking days. At 2.6 hours a day, over the 64 years from
          15 to 79, the total is 60,736 hours, roughly 10.4 waking years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the survey counts as watching.
        </h2>

        <p>
          The survey sorts each part of the day by what people say they were mainly doing, and in
          the words of a 2018 bureau study by Rachel Krantz-Kent, watching TV is &ldquo;any time
          people said their main activity involved watching TV, videos, or movies.&rdquo; That takes
          in live programmes, DVDs and shows streamed to a television set, a computer or a portable
          device. A film at a cinema is left out, and so is a set left on in the background while
          someone cooks or eats, which makes the 2.6 hours closer to a floor than to a full count of
          the time a screen is on.
        </p>

        <p>
          It is also an average over all seven days of the week and over everyone 15 and over,
          including people who watched nothing on the day they described. In 2023, 74 percent of
          people watched some television on an average day, against 79 percent in 2013, so those who
          did watch averaged more than three and a half hours.
        </p>

        <p>
          Meter counts come out higher because they measure something else. Nielsen&apos;s meters
          log the time people spend with a television set on, whether or not watching is the main
          thing they are doing, and the five hours a day that still circulates matches its reports
          of 2012 to 2014. Five hours a day from 15 to 79 would come to 116,800 hours, or 20 waking
          years, but a meter count and a diary count describe different things and cannot be
          combined in one calculation.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How the daily figure has moved.
        </h2>

        <p>
          The number has changed far less than the way people watch. It was 2.6 hours in 2005, 2.8
          in 2009, 2.7 in 2016 and 2.8 in each of 2017, 2018 and 2019, when television took just
          over half of all leisure time. It rose to 3.1 hours in 2020, a figure that covers only May
          to December because collection stopped from mid-March to mid-May. It then eased back, to
          2.9 hours in 2021, 2.8 in 2022, 2.7 in 2023 and 2.6 in both 2024 and 2025. Counted over
          the same 64 years, the 2.8 hours of 2019 would come to 65,408 hours, or 11.2 waking years,
          so the 12 minutes or so a day that separate 2019 from 2025 add up to about 4,700 hours, or
          0.8 of a waking year.
        </p>

        <p>
          Age moves the figure much further: in the bureau&apos;s chart of 2024 annual averages,
          people 15 to 24 watched 1.86 hours a day and people 65 and over 4.21, more than twice as
          much. Krantz-Kent&apos;s 2018 study had found 4 hours and 14 minutes a day for that group
          across 2013 to 2017, with 89.2 percent of them watching on a given day. This article
          applies the all-ages average to every year from 15 to 79, but at each group&apos;s own
          rate the ten years from 15 to 25 would hold 6,789 hours, or 1.2 waking years, and the 14
          years from 65 to 79 would hold 21,513 hours, or 3.7.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Streaming&apos;s share of the set.
        </h2>

        <p>
          Nielsen&apos;s monthly report on television use, <em>The Gauge</em>, divides the time
          Americans aged two and over spend with a television set by where the programme comes from,
          so phones, tablets and computers are not part of it. Streaming passed broadcast and cable
          combined for the first time in May 2025, with 44.8 percent of viewing against 20.1 for
          broadcast and 24.1 for cable. In August 2026, the last month before a one-time change of
          method that Nielsen applies from September, streaming had 49.6 percent, against 18.9 for
          cable and 17.5 for broadcast. YouTube alone held a record 15.8 percent, about twice the
          7.7 of Netflix.
        </p>

        <p>
          The time-use survey makes no such split, so a series streamed to the television, or to a
          laptop, counts exactly as a broadcast does whenever watching is the main activity.
          Whatever part of the hours in this journal&apos;s articles on{" "}
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-watching-netflix"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            Netflix
          </Link>{" "}
          and{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-on-youtube"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            YouTube
          </Link>{" "}
          is spent that way sits inside the 2.6 hours rather than on top of them.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the nine-year figure comes from.
        </h2>

        <p>
          The claim that a life holds nine years of television goes back at least to Robert Kubey
          and Mihaly Csikszentmihalyi, who wrote in <em>Scientific American</em> in February 2002
          that people in the industrialised world devoted three hours a day to television on
          average, half of their leisure time, and that &ldquo;someone who lives to 75 would spend
          nine years in front of the tube.&rdquo; Three hours a day for all 75 years is 82,125
          hours, which makes 9.4 years only when the years are counted around the clock, in 24-hour
          days.
        </p>

        <p>
          In this journal&apos;s waking years, made of 16-hour days, the same 82,125 hours come to
          14.1. Measured both ways, the survey&apos;s 2.6 hours from 15 to 79 give 6.9 years of
          24-hour days and 10.4 waking years, below the famous figure in either unit, and the same
          60,736 hours can be quoted as about seven years or as more than ten, depending only on
          which kind of year is counted.
        </p>

        <p className="text-muted-foreground">
          Two hours and 36 minutes a day, 949 hours a year and 60,736 hours between 15 and 79: 10.4
          waking years, or about seven years counted around the clock, against the nine of the
          popular figure, which counts three hours a day across a 75-year life.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many years of your life do you spend watching TV?",
            a: "About 10.4 waking years at the American average, counted from 15 to 79. The Bureau of Labor Statistics' time-use survey put television at 2.6 hours a day for people 15 and over in 2025, the same as in 2024, counting it only when watching was the main activity, on any screen. That is 949 hours a year and 60,736 hours over 64 years, which is 10.4 waking years of 16 hours a day, or about seven years counted around the clock.",
          },
          {
            q: "How many hours of TV does the average American watch a day?",
            a: "In 2025 it was 2.6 hours, or 2 hours and 36 minutes, for Americans 15 and over, down from 2.8 in 2019, according to the American Time Use Survey. That is an average over every day of the week and over everyone, including people who watched nothing that day, and it counts streaming whenever watching was the main activity. The five hours a day that is often quoted matches Nielsen's meter counts of 2012 to 2014, which logged the time people spent with a set on, background viewing included.",
          },
          {
            q: "Do people really spend nine years watching TV?",
            a: "The figure goes back at least to a 2002 Scientific American article by Robert Kubey and Mihaly Csikszentmihalyi, who took three hours a day, their average for the industrialised world, over a life of 75 years. That is 82,125 hours, which is 9.4 years of 24-hour days but 14.1 waking years. The American survey figure of 2.6 hours a day from 15 to 79 gives about seven years of 24-hour days, or 10.4 waking years.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-watching-netflix"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time does the average person spend watching Netflix? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-on-youtube"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on YouTube? →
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
