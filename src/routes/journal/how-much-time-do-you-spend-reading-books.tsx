import { createFileRoute, Link } from "@tanstack/react-router";
import { AnswerBlock } from "../../components/AnswerBlock";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-time-do-you-spend-reading-books")({
  component: Article,
});

const TITLE = "How much time do you spend reading books in a lifetime?";
const DESCRIPTION =
  "The average American reads for 16 minutes a day: 97 hours a year, and exactly one waking year over 60 years of adult life. Work out your own total.";

/** Bureau of Labor Statistics, American Time Use Survey 2025: reading for personal interest, 0.27 h. */
const FIGURE: LifeFigureData = {
  answer: {
    value: "1",
    unit: "waking year",
    text: "of a 60-year adult life, at 16 minutes of reading a day.",
  },
  day: {
    hours: 0.26667,
    value: "1.1%",
    text: "of every day: 16 minutes reading for personal interest, the US average.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 4,
    value: "4 days",
    text: "about 97 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 1,
    total: 60,
    value: "1 yr",
    text: "of your 60 waking years: 5,840 hours. The rest is everything else.",
  },
  why: {
    title: "Why 16 minutes",
    max: 60,
    band: [10, 32],
    marker: 16,
    ticks: [0, 15, 30, 45, 60],
    unit: "min",
    text: "US average in 2025, from 10 minutes a day at ages 15 to 24 to 32 at 65 and over (BLS). An hour a day comes to 3.75 waking years.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-06-17"
        dateModified="2026-12-29"
        slug="how-much-time-do-you-spend-reading-books"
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
          <time dateTime="2026-06-17">June 17, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Books occupy a particular place in how people think about their time. Plenty of people can
          say how much they would like to read, and far fewer know how much they do, or what it
          comes to over a lifetime.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        The average American spends 16 minutes a day reading for pleasure, or 97 hours a year,
        according to the Bureau of Labor Statistics. Over 60 adult years that comes to 5,840 hours,
        which is exactly one waking year. Someone who reads for an hour a day reaches 3.75.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          The Bureau of Labor Statistics found that Americans aged 15 and over spent an average of
          16 minutes a day reading for personal interest in 2025. The category in its American Time
          Use Survey covers books, magazines, newspapers and audiobooks together, so books alone
          take something less. The average also climbs with age, from about 10 minutes a day at 15
          to 24 to 32 minutes at 65 and over.
        </p>

        <p>
          At 16 minutes a day, a year of reading comes to 97 hours, or about four full days. Over 60
          years of adult life the total is 5,840 hours, and since a waking year of 365 days at 16
          hours each is also 5,840 hours, the average reading life is one waking year long.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the average conceals about the distribution of reading.
        </h2>

        <p>
          Hardly anyone reads for 16 minutes a day. On a given day in 2023, 16 percent of Americans
          read for pleasure at all, and those who did kept going for an hour and 37 minutes on
          average, according to a study of the same survey published in iScience in 2025. Books are
          just as concentrated. YouGov asked 2,203 adults in December 2025 and found that 40 percent
          had read no book that year, while the 19 percent who had read ten or more accounted for 82
          percent of all the books read. Someone who reads for an hour a day accumulates 21,900
          hours over 60 years, or 3.75 waking years, nearly four times the average.
        </p>

        <p>
          How many adults read nothing depends on the question. Gallup put it at 17 percent in 2021
          and Pew Research at a quarter in October 2025, and both count a book read only in part,
          while YouGov&apos;s figure is 40 percent. For a person in that group year after year, the
          lifetime total for books is close to zero, whatever the average says.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Fewer readers, reading for longer.
        </h2>

        <p>
          The average has been falling for two decades. In the iScience study, by researchers at the
          University of Florida and University College London, it went from 23 minutes a day in 2004
          to 16 in 2023, because the share of people who read on a given day dropped from 28 percent
          to 16. The people who still read moved the other way, from an hour and 23 minutes in 2003
          to an hour and 37 in 2023. Gallup&apos;s count of books fell as well, from 15.6 a year in
          2016 to 12.6 in 2021, the lowest since it first asked in 1990.
        </p>

        <p className="text-muted-foreground">
          Sixteen minutes a day is 97 hours a year. Over 60 adult years it comes to 5,840 hours, or
          one waking year, against about 7.5 for social media and 10.4 for television.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend reading per day?",
            a: "16 minutes in 2025, according to the American Time Use Survey, averaged over everyone aged 15 and over and every day of the week. People aged 65 and over read for 32 minutes and those aged 15 to 24 for about 10. The average is low because most people read nothing on a given day: in 2023, 16 percent did, and they read for an hour and 37 minutes.",
          },
          {
            q: "How many books does the average person read in a lifetime?",
            a: "About 480 over 60 adult years, at the average of eight books a year that YouGov found for 2025, or about 760 at the 12.6 a year in Gallup's 2021 survey. Heavy readers pull both averages up. The median American in the YouGov survey read two books in the year, which makes 120 in a lifetime, and a book a week adds up to 3,120.",
          },
          {
            q: "How long does it take to read a book?",
            a: "About 5.6 hours for a non-fiction book of 80,000 words, at 238 words a minute, the average silent reading speed for adults in Marc Brysbaert's 2019 review of 190 studies. Fiction goes a little faster, at 260 words a minute, which brings the same length down to 5.1 hours. At 16 minutes a day, one such book takes about three weeks.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-music"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend listening to music? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-reading-news"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend reading news? →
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
