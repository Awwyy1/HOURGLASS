import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { FigureCard, FigurePanel } from "../../components/LifeFigure";
import { Compare, Funnel } from "../../components/BreakdownFigures";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-dreaming",
)({
  component: Article,
});

const TITLE = "How much of your life do you spend dreaming?";
const SEO_TITLE = "How many years of your life do you spend dreaming?";
const DESCRIPTION =
  "About 1 hour 40 minutes a night in REM sleep, where most dreams happen: 616 hours a year and 5.6 years of a 79-year life, against the six years often quoted.";

function ArticleFigure() {
  return (
    <FigurePanel
      answer={{
        value: "≈5.6",
        unit: "years in REM sleep",
        text: "of a 79-year life, at about an hour and 40 minutes a night in the stage of sleep where most dreams happen.",
      }}
    >
      <FigureCard>
        <Funnel
          num="01"
          title="From a life to its REM sleep"
          steps={[
            { value: 79, display: "79", label: "years, a US life expectancy" },
            {
              value: 24.7,
              display: "24.7",
              label: "years asleep, at 7.5 hours a night",
              minus: "minus 54.3 years awake",
            },
            {
              value: 5.55,
              display: "≈5.6",
              label: "years in REM, at 22.5 percent of sleep",
              minus: "minus 19.1 years of non-REM sleep",
              accent: true,
            },
          ]}
          text="At 7 to 8 hours of sleep and 20 to 25 percent REM, the total runs from 4.6 to 6.6 years, about 40,000 to 58,000 hours."
        />
      </FigureCard>
      <FigureCard>
        <Compare
          num="02"
          title="REM sleep in a day, by age"
          rows={[
            { label: "Newborn", value: 8, display: "≈8 h" },
            { label: "Age 3 to 5", value: 2.59, display: "2 h 35 min" },
            { label: "Adult", value: 1.69, display: "1 h 41 min", accent: true },
          ]}
          text="A newborn spends about half of some 16 hours of sleep in REM. From early childhood the share is 20 to 25 percent, shown here as 22.5 percent of 11.5 hours at 3 to 5, the middle of the National Sleep Foundation's recommended 10 to 13, and of 7.5 hours for adults."
        />
      </FigureCard>
      <FigureCard>
        <Compare
          num="03"
          title="Where six years comes from"
          rows={[
            {
              label: "REM at the midpoint, over 79 years",
              value: 5.55,
              display: "5.6 yrs",
              accent: true,
            },
            { label: "Two hours a night, over 73 years", value: 6.08, display: "6.1 yrs" },
            { label: "Two hours a night, over 79 years", value: 6.58, display: "6.6 yrs" },
          ]}
          text="Two hours a night (NINDS) is the top of the REM range, and over the 73-year life in Abidemi Otaiku's sum it gives the familiar six years."
        />
      </FigureCard>
    </FigurePanel>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={SEO_TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-11-13"
        slug="how-much-of-your-life-do-you-spend-dreaming"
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
          <time dateTime="2026-11-13">November 13, 2026</time>
          <span>·</span>
          <span>5 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          A dream is usually known only from what the sleeper reports after waking, so estimates of
          how long people spend dreaming lean on a stand-in, the stage of sleep in which most dreams
          happen. Counted that way, a life holds a little under six years of it, and the six years
          so often quoted depends on how many hours a night and how long a life go into the sum.
        </p>
      </header>

      <ArticleFigure />

      <AnswerBlock>
        Sleep laboratories find that REM sleep, the stage in which most dreams happen, takes up 20
        to 25 percent of a healthy adult&apos;s sleep. At seven to eight hours a night that is 84 to
        120 minutes of REM, about an hour and 40 minutes at the midpoint, or 616 hours a year. Over
        a 79-year life the total is about 48,700 hours, or 5.6 years, within a range of 4.6 to 6.6.
        The six years often quoted is two hours a night, the figure the National Institute of
        Neurological Disorders and Stroke gives for dreaming, over a life of about 73 years.
      </AnswerBlock>

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          REM sleep makes up roughly 20 to 25 percent of total sleep in healthy people from
          childhood through adulthood and into old age, according to Mary Carskadon and William
          Dement&apos;s overview of normal sleep in{" "}
          <em>Principles and Practice of Sleep Medicine</em>, a standard reference in the field. It
          comes in four to six periods a night, one at the end of each sleep cycle of about 90 to
          110 minutes. The National Institute of Neurological Disorders and Stroke (NINDS) notes
          that the first arrives about 90 minutes after falling asleep and that the periods grow
          longer as the night goes on.
        </p>

        <p>
          At seven to eight hours of sleep, 20 to 25 percent comes to between 84 and 120 minutes of
          REM a night. The midpoint, 22.5 percent of 7.5 hours, is about an hour and 40 minutes,
          which adds up to 616 hours a year, or nearly 26 full days. At that rate, over 79 years,
          the total is about 48,700 hours, roughly 5.6 years, which is 7 percent of all the time in
          the life and a little under a quarter of the 24.7 years this journal counts for{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-sleeping"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            sleep
          </Link>
          . The low and high ends of both ranges give 4.6 and 6.6 years.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the six years comes from.
        </h2>

        <p>
          The figure quoted most often is six years. Its clearest traceable version is a rough sum by
          Abidemi Otaiku, then at the University of Birmingham, in a 2022 article for{" "}
          <em>The Conversation</em>: a third of life is spent asleep and about a quarter of sleep is
          spent dreaming, which for the average person alive in 2022, with a life expectancy of
          around 73, comes to just over six years. A third of a day is eight hours and a quarter of
          that is two, the same two hours that NINDS gives in its guide to sleep, which says that
          &ldquo;you spend about two hours each night dreaming but may not remember most of your
          dreams.&rdquo;
        </p>

        <p>
          Two hours is the very top of the range above, eight hours of sleep at 25 percent REM,
          against about an hour and 40 minutes at the midpoint, and the lifespan moves the answer
          as well. The same two hours a night comes to 6.1 years over Otaiku&apos;s 73 and
          to 6.6 years over the 79 this journal uses, while the midpoint over 79 years gives 5.6.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Dreams outside REM.
        </h2>

        <p>
          In a 1957 study, Dement and Nathaniel Kleitman woke sleepers in the laboratory and asked
          whether they had been dreaming. They got a dream after 152 of 191 awakenings from REM,
          about 80 percent, against 11 of 160 from the other stages, about 7 percent. Later studies
          found a good deal more outside REM. In a review published in 2000, Tore Nielsen found
          that across the laboratory studies, sleepers woken from non-REM sleep reported some kind
          of mental activity 43 percent of the time on average, against about four in five for REM,
          and that the non-REM rate had risen over the years.
          NINDS now says that dreams &ldquo;can be experienced in all stages of sleep but usually
          are most vivid in REM sleep.&rdquo;
        </p>

        <p>
          Non-REM sleep fills the other three-quarters or so of the night, about 19 years of a
          79-year life at 7.5 hours a night. A report rate counts awakenings rather than minutes, so
          it cannot say how much of that time holds a dream. The REM total leaves out whatever
          dreaming happens there, and it also counts the REM from which sleepers wake with nothing
          to report.
        </p>

        <p>
          Outside the laboratory, where nobody wakes the sleeper in the middle of a dream, far less
          is remembered. In representative samples of the German population, the dream researcher
          Michael Schredl found that about 23 percent of people recall a dream once a week or more,
          in weeks that each hold 28 to 42 REM periods.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How the share changes over a life.
        </h2>

        <p>
          REM takes its largest share at the start of life. Newborns sleep about 16 hours a day and
          spend roughly half of it in REM, about eight hours, as Howard Roffwarg, Joseph Muzio and
          Dement charted in <em>Science</em> in 1966. At that rate a baby&apos;s first three months
          would hold some 730 hours of REM sleep, more than an adult at the midpoint gets in a
          year. The share then falls through infancy and, by early childhood, settles near the adult
          level of 20 to 25 percent.
        </p>

        <p>
          Whether any of that involves dreaming cannot be checked, since a dream is known only from
          a report, and children are slow to give one. In David Foulkes&apos;s longitudinal
          laboratory studies, children aged three to five described a dream after only 17 percent
          of REM awakenings, in reports averaging about 14 words, and children of seven and eight
          after 43 percent, against the four in five that Dement and Kleitman had found in adults.
        </p>

        <p>
          At the other end of life the share shrinks slowly. A 2007 synthesis in the journal{" "}
          <em>Sleep</em>, which pooled 382 published reports with REM figures for 4,171 adults,
          found it falling by about 0.6 percentage points a decade over much of adult life, until
          the decline stopped around the mid-70s.
        </p>

        <p className="text-muted-foreground">
          About an hour and 40 minutes of REM a night, 616 hours a year and some 48,700 hours, or
          5.6 years, over a 79-year life, with an unmeasured share of the other 19 years of sleep
          spent dreaming too.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many years of your life do you spend dreaming?",
            a: "About 5.6 years, if dreaming time is measured by REM sleep, the stage in which most dreams happen. REM takes 20 to 25 percent of a healthy adult's sleep, about an hour and 40 minutes of a 7.5-hour night, which over a 79-year life adds up to roughly 48,700 hours. The six years often quoted is two hours a night over a life of about 73 years. The REM figure leaves out dreams in the other stages of sleep, which laboratory studies show are common but do not measure in hours.",
          },
          {
            q: "How many dreams do you have a night?",
            a: "Nobody can count them directly. The four to six often quoted is the number of REM periods in a typical night, one at the end of each sleep cycle of about 90 to 110 minutes. Over a 79-year life that comes to about 115,000 to 173,000 REM periods, a count of REM rather than of dreams, since sleepers woken from REM report a dream only about four times in five and dreams also happen in the other stages of sleep.",
          },
          {
            q: "How long does a dream last?",
            a: "An ordinary dream cannot be timed from start to finish, but the laboratory evidence points to minutes rather than seconds. REM periods lengthen through the night, from about 3 minutes early on to about 50 by morning in Dement and Kleitman's recordings, and in a 1957 study they woke sleepers after either 5 or 15 minutes of REM and found that the sleepers could usually tell which it had been, with longer accounts after longer spells of REM.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-sleeping"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend sleeping? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-on-your-phone-in-bed"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on your phone in bed? →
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
