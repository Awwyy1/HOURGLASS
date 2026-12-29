import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { FigureCard, FigurePanel } from "../../components/LifeFigure";
import { Funnel, Milestones } from "../../components/BreakdownFigures";

export const Route = createFileRoute(
  "/journal/how-many-days-are-in-a-lifetime",
)({
  component: Article,
});

function ArticleFigure() {
  return (
    <FigurePanel
      answer={{
        value: "28,900",
        unit: "days",
        text: "in a 79-year life. Free time adds up to about 4,750 of them.",
      }}
    >
      <FigureCard>
        <Funnel
          num="01"
          title="Where the days go"
          steps={[
            { value: 28900, display: "28,900", label: "days in a 79-year life" },
            {
              value: 19300,
              display: "19,300",
              label: "days awake",
              minus: "minus about 9,600 days of sleep",
            },
            {
              value: 4750,
              display: "4,750",
              label: "days of free time, 18 to 79",
              minus: "minus childhood, school, work, housework and the rest",
              accent: true,
            },
          ]}
        />
      </FigureCard>
      <FigureCard>
        <Milestones
          num="02"
          title="Where you stand"
          max={79}
          marks={[
            { at: 18, top: "6,600", bottom: "age 18" },
            { at: 27, top: "10,000", bottom: "age 27" },
            { at: 39.5, top: "14,450", bottom: "age 39.5" },
            { at: 55, top: "20,000", bottom: "age 55" },
            { at: 79, top: "28,900", bottom: "age 79" },
          ]}
          text="Days used by each age, with the halfway mark at 39.5. A 79-year life also holds about 4,100 Saturdays."
        />
      </FigureCard>
    </FigurePanel>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How many days are in a lifetime, and how many are yours?"
        description="A 79-year life holds about 28,900 days. Around 9,600 of them go to sleep, the halfway mark comes at 39 and a half, and about 4,100 are Saturdays."
        ogType="article"
      />
      <ArticleSchema
        title="How many days are in a lifetime?"
        description="A 79-year life holds about 28,900 days. Around 9,600 of them go to sleep, the halfway mark comes at 39 and a half, and about 4,100 are Saturdays."
        datePublished="2026-07-10"
        dateModified="2026-12-29"
        slug="how-many-days-are-in-a-lifetime"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How many days are in a lifetime?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-07-10">July 10, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How many days are in a lifetime?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Measured in years, a life sounds long. Measured in days, it becomes
          a number you could almost hold in your head, and that changes how
          it reads.
        </p>
      </header>

      <ArticleFigure />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          Start with the standard figure. US life expectancy was 79.3 years in
          2025, according to the National Center for Health Statistics, and 79
          years multiplied by 365.25 days comes to roughly 28,900 days. That is the entire allocation for a statistically average life:
          every birthday, every commute, every ordinary Tuesday you will ever
          have, all drawn from the same pool of about twenty-nine thousand.
          People tend to expect the number to be in the hundreds of thousands.
          It is not. It is small enough that a fast reader could count it aloud
          in a week.
        </p>

        <p>
          The number gets more interesting once you mark where you currently
          stand inside it. By your 18th birthday you have used about 6,600 days.
          You cross 10,000 days at around age 27, and 20,000 days at around 55.
          Someone who is 40 today has roughly 14,600 days behind them and, if
          they land on the average, about 14,300 ahead. The midpoint of a life
          in days arrives at 39 and a half, quietly, on an unmarked afternoon
          that almost nobody notices at the time.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the 28,900 days actually contain.
        </h2>

        <p>
          A third of every day belongs to sleep, which removes the equivalent
          of about 9,600 full days from the total, some 2,000 of them in{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-dreaming"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            the stage where most dreams happen
          </Link>. What remains is roughly
          19,300 days of waking time, and that figure still includes childhood,
          school, work, chores, and everything else this journal has been
          adding up one habit at a time. A full-time career of 80,000 hours
          takes the equivalent of about 3,300 full days, and housework, meals
          and shopping another 3,600 over adult life at the rates in the 2025
          American Time Use Survey. What the same survey counts as leisure,
          from television and exercise to seeing friends, adds up to about
          4,750 days between the ages of 18 and 79. That is the same 114,000
          hours of{" "}
          <Link
            to="/journal/how-many-hours-are-in-a-lifetime"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            free time
          </Link>{" "}
          that the calculation in hours arrives at.
        </p>

        <p>
          The weekend arithmetic lands harder than the total for most people.
          A 79-year life contains about 4,100 Saturdays. Someone who is 35 has
          already spent around 1,800 of theirs and has roughly 2,300 left. If
          your parents are in their late sixties and you see them twice a year,
          the number of days you will spend in the same room with them again
          may be under thirty. None of these numbers are hidden. They are just
          the same life expectancy statistic, divided differently, and division
          turns out to be the operation that makes time legible.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Why days work on the mind in a way years do not.
        </h2>

        <p>
          Years are too large to feel. Nobody experiences a year; they
          experience today, roughly twenty-nine thousand times. In a series of
          seven studies published in Psychological Science in 2015, Neil Lewis
          and Daphna Oyserman found that the unit changes what people do with
          the information. Those told that a child would start college in 6,570
          days planned to begin saving four times sooner than those told that
          it was 18 years away, although the two are the same length of time.
          The authors put the effect down to the future self feeling closer
          when the distance is counted in days.
        </p>

        <p className="text-muted-foreground">
          A life of 79 years is about 28,900 days, of which the equivalent of
          19,300 are spent awake. Free time between the ages of 18 and 79 adds
          up to about 4,750.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many days does the average person live?",
            a: "About 28,900 days, based on a US life expectancy of 79 years multiplied by 365.25. Women land slightly higher and men slightly lower, and the figure varies by country: Japan's average works out to around 30,700 days, while the global average sits closer to 26,700. Whichever baseline you use, the total stays inside the same narrow band of roughly 26,000 to 31,000 days, which is why the number surprises people who expected something in the hundreds of thousands."
          },
          {
            q: "How many weekends are in a lifetime?",
            a: "Around 4,100, using 52 Saturdays per year across a 79-year life. The more useful version of that number is the remaining count: at 30 you have roughly 2,500 weekends left, at 50 about 1,500. Since a large share of weekend time goes to errands, chores, and recovery from the working week, the number of genuinely free weekends is meaningfully smaller than the raw count suggests."
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-many-hours-are-in-a-lifetime"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How many hours are in a lifetime? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-have-left-with-your-parents"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you have left with your parents? →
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
