import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { FigureCard, FigurePanel } from "../../components/LifeFigure";
import { Compare } from "../../components/BreakdownFigures";
import { RateCalculator } from "../../components/RateCalculator";

export const Route = createFileRoute("/journal/how-much-time-do-you-spend-at-airports")({
  component: Article,
});

const TITLE = "How much time do you spend at airports in a lifetime?";
const DESCRIPTION =
  "Four one-way flights a year at 2.5 hours on the ground each make 600 hours at airports over an adult life, or 38 waking days. Regular flyers spend double.";

function ArticleFigure() {
  return (
    <FigurePanel
      accent={["#23708a", "#73c2dc"]}
      answer={{
        value: "≈38",
        unit: "waking days",
        text: "at airports over 60 adult years, at four one-way flights a year and 2.5 hours on the ground for each.",
      }}
    >
      <FigureCard>
        <RateCalculator
          num="01"
          title="Your time at airports"
          countLabel="One-way flights a year"
          per="year"
          countDefault={4}
          minutesLabel="Minutes at airports each"
          minutesDefault={150}
          years={60}
          yearsLabel="60 adult years"
          share={{
            label: "time at airports",
            filename: "hourglass-airports",
            link: "https://www.justhourglass.me/journal/how-much-time-do-you-spend-at-airports",
            accent: ["#23708a", "#73c2dc"],
          }}
        />
      </FigureCard>
      <FigureCard>
        <Compare
          num="02"
          title="Hours at airports a year"
          rows={[
            {
              label: "Average adult, two round trips (Gallup)",
              value: 10,
              display: "10 h",
              accent: true,
            },
            { label: "Average flyer, four round trips (Gallup)", value: 20, display: "20 h" },
            { label: "Flyer in 2017, 5.3 round trips (A4A)", value: 26.5, display: "26.5 h" },
          ]}
          text="At 2.5 hours on the ground for each one-way flight. Over 60 adult years that is about 38, 75 and 99 waking days."
        />
      </FigureCard>
    </FigurePanel>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-10-23"
        slug="how-much-time-do-you-spend-at-airports"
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
          <time dateTime="2026-10-23">October 23, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Airports time their security queues and baggage belts to the minute, but few people add up
          the hours across a life. The total depends less on any single wait than on how often
          a person flies, which varies far more from one adult to the next than the waits
          themselves do.
        </p>
      </header>

      <ArticleFigure />

      <AnswerBlock>
        Gallup polling has long put the average American adult at just under two round trips by air
        a year, roughly four one-way flights, and studies of airport time point to about two and a
        half hours on the ground for each. That is 10 hours a year, which over 60 adult years comes
        to about 600 hours, or 38 waking days. Someone who flies every year at the average
        flyer&apos;s rate of about four round trips spends twice that, around 1,200 hours or 75
        waking days.
      </AnswerBlock>

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          In Gallup&apos;s polling from 1999 into the late 2000s, between 40 and 50 percent of
          American adults flew in a typical year, averaging just under two round trips per adult and
          about four per flyer. The Airlines for America survey by Ipsos found 2.5 round trips per
          adult and 5.3 per flyer in 2017. The Transportation Security Administration screened a
          record 904 million passengers in 2024, about 3.4 screenings or 1.7 round trips for each of
          the country&apos;s 267 million adults, a little below Gallup and well below Airlines for
          America. Children and foreign visitors push that ratio up, and uncounted flights home from
          abroad, which are screened overseas, pull it down.
        </p>

        <p>
          Counted here is the time from walking into the departure terminal until the plane leaves
          the gate, and from reaching the gate at the other end until walking out, with the flight
          itself left out. In a 2003 Bureau of Transportation Statistics survey, travellers said
          they had reached the airport an average of 103 minutes before departure. A 2018 study of
          mobile phone records by Aude Marzuoli, Philippe Monmousseau and Eric Feron found about 90
          minutes for domestic departures. A 2021 door-to-door study led by Monmousseau, building on
          that work, put the departure side at 100 to 125 minutes and the arrival side at 35 to 65
          for six large American airports.
        </p>

        <p>
          Taking 100 minutes at one end and 50 at the other gives two and a half hours on the ground
          for each one-way flight, longer than the flight itself on many domestic routes. At four
          flights a year that is 10 hours, and over 60 adult years about 600 hours, or 38 waking
          days. It comes to about a seventh of the 4,020 hours this journal counts for queues, and
          close to three times the 216 hours on hold.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The average adult and the average flyer.
        </h2>

        <p>
          The average across all adults hides a split. According to Airlines for America, 55
          percent of American adults did not fly at all in 2025, so the 10 hours is an average of
          many zeros and a smaller group who fly often. Someone who flies every year at about four
          round trips spends 20 hours a year at airports, or 1,200 hours over 60 years, about 75
          waking days. At the 5.3 round trips recorded for flyers in 2017, the total is 1,590 hours,
          or 99 waking days. Britain flies more widely, with 62 percent of adults reporting a flight
          in the previous 12 months in the Civil Aviation Authority&apos;s 2024 consumer survey, so
          its average adult sits closer to its average flyer.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the two and a half hours go.
        </h2>

        <p>
          Security takes less of it than the queues suggest. The TSA aims for waits under 30 minutes
          in standard lanes and under 10 in PreCheck, and reported meeting each for 99.4 percent of
          passengers in 2022. Before the pandemic IATA, the global airline association, put the
          formalities from check-in to baggage claim at about an hour and a half per trip. That
          worldwide figure includes passport control and customs, which domestic American flights
          skip. Most of the departure time is margin, built on the advice from airlines and the TSA
          to arrive two hours before a domestic flight and three before an international one.
        </p>

        <p>
          Delays are only partly counted, because the phone records take in the waiting on the days
          they cover while the 2003 survey counted only to the scheduled departure. In 2024, 78.1
          percent of flights by the airlines reporting to the Transportation Department arrived
          within 15 minutes of schedule, so more than one in five did not. Connections add a stretch
          at a third airport that the per-flight figure leaves out.
        </p>

        <p className="text-muted-foreground">
          About 10 hours a year for the average American adult, 600 hours and 38 waking days over 60
          adult years, against 1,200 hours and 75 waking days for someone who flies every year at
          the average flyer&apos;s rate.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend at airports in a lifetime?",
            a: "About 600 hours over 60 adult years, or 38 waking days, for the average American adult. That assumes four one-way flights a year, close to the long-run average in Gallup polling, and two and a half hours on the ground for each, 100 minutes at the departure airport and 50 at the arrival one. Someone who flies every year at around four round trips spends about 1,200 hours, or 75 waking days.",
          },
          {
            q: "How early do people really get to the airport?",
            a: "On average about an hour and a half to an hour and three quarters before departure, a little short of the two hours that airlines and the TSA advise for a domestic flight. Travellers in a 2003 Bureau of Transportation Statistics survey said they arrived an average of 103 minutes early, and a 2018 study of mobile phone records found about 90 minutes at the airport before domestic flights.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-waiting-in-line"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend waiting in line? →
          </Link>
          <Link
            to="/journal/how-much-vacation-time-do-you-get-in-a-lifetime"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much vacation time do you get in a lifetime? →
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
