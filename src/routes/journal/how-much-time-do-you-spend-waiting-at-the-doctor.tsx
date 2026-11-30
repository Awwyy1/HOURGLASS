import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { FigureCard, FigurePanel } from "../../components/LifeFigure";
import { Compare } from "../../components/BreakdownFigures";
import { RateCalculator } from "../../components/RateCalculator";

export const Route = createFileRoute(
  "/journal/how-much-time-do-you-spend-waiting-at-the-doctor",
)({
  component: Article,
});

const TITLE = "How much time do you spend waiting at the doctor?";
const DESCRIPTION =
  "At about 20 minutes each over some 260 visits in a life, Americans spend roughly 87 hours, or five waking days, waiting to see the doctor.";

function ArticleFigure() {
  return (
    <FigurePanel
      accent={["#8e3b5f", "#e391b5"]}
      answer={{
        value: "≈5",
        unit: "waking days",
        text: "in waiting rooms and exam rooms over a 79-year life, at about 20 minutes a visit.",
      }}
    >
      <FigureCard>
        <RateCalculator
          num="01"
          title="Your waits at the doctor"
          countLabel="Visits a year"
          per="year"
          countDefault={3.3}
          minutesLabel="Minutes waiting each"
          minutesDefault={20}
          years={79}
          yearsLabel="a 79-year life"
          share={{
            label: "doctor waits",
            filename: "hourglass-doctor-waits",
            link: "https://www.justhourglass.me/journal/how-much-time-do-you-spend-waiting-at-the-doctor",
            accent: ["#8e3b5f", "#e391b5"],
          }}
        />
      </FigureCard>
      <FigureCard>
        <Compare
          num="02"
          title="Minutes of an average visit"
          rows={[
            { label: "Travel", value: 37, display: "37 min" },
            {
              label: "At the clinic, not with the doctor",
              value: 64,
              display: "64 min",
              accent: true,
            },
            { label: "With the doctor", value: 20, display: "20 min" },
          ]}
          text="Time diaries, 2003–2010, with face time from physician surveys. The wait for the clinician is part of the 64."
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
        datePublished="2026-10-16"
        slug="how-much-time-do-you-spend-waiting-at-the-doctor"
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
          <time dateTime="2026-10-16">October 16, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Practices that time their own waiting rooms and patients who rate their visits online both
          put the delay before seeing a doctor at about 20 minutes. That is a small share of the two
          hours an appointment takes once travel and the rest of the clinic time are counted.
        </p>
      </header>

      <ArticleFigure />

      <AnswerBlock>
        Medical practices report an average wait of about 20 minutes from entering the waiting room
        to seeing the clinician, and at 2019 rates an American makes about 260 visits to
        doctors&apos; offices over a 79-year life. That comes to about 87 hours, a little over five
        waking days. Counting all the time at the clinic other than with the doctor, the total is
        about 280 hours, or 17 waking days.
      </AnswerBlock>

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          In its 2017 Practice Operations Survey of more than 1,200 practices, the Medical Group
          Management Association found that patients waited an average of 20 minutes from walking
          into the waiting room to being seen by a physician or other clinician in the exam room,
          and 17 minutes at practices owned by hospitals. Patients&apos; own reports on Vitals, a
          doctor review site, come out much the same, with a national average of 21 minutes and 18
          seconds in 2009 and 18 minutes and 13 seconds in its 2018 report.
        </p>

        <p>
          How often people go depends on age. The National Center for Health Statistics counted
          320.7 visits to office-based physicians for every 100 Americans in 2019, or about 3.2 a
          person, and the rate is highest at the two ends of life, at 8.2 a year for babies under
          one and 7.1 for people 65 and over. In between it runs at 1.5 for children, 1.9 for
          adults under 45 and 3.7 from 45 to 64. Across a 79-year life those rates add up to about
          260 visits, an average of 3.3 a year, with close to 100 of them in the 14 years after 65.
          Because the visits begin at birth, the span here is a whole life rather than the 60 adult
          years this journal usually counts, and at 20 minutes a visit the total is about 87 hours,
          or 5.4 waking days.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the other hundred minutes go.
        </h2>

        <p>
          The fullest account of a whole appointment comes from Kristin Ray, Ateev Mehrotra and
          colleagues, who used the American Time Use Survey for 2003 to 2010 in a 2015 paper in the
          American Journal of Managed Care. The average visit took 121 minutes, 37 in travel and 84
          at the clinic. Physician surveys put the time face to face with the doctor at about 20, so
          the other 64 minutes in the building went to waiting and to dealing with staff and forms,
          which adds up to about 280 hours, or 17 waking days, over a life. Across 260 visits the
          whole trip takes about 525 hours, or 33 waking days, and the doctor&apos;s own share is
          about 87 hours, the same as the wait before the clinician walks in.
        </p>

        <p>
          The time is not shared evenly. In a second paper, in JAMA Internal Medicine in 2015, the
          same team used the survey for 2005 to 2013 and found that Black and Hispanic patients spent
          about a quarter longer seeking care than white patients, with more time both travelling
          and at the clinic, and that the unemployed and people with less education also spent
          longer at the clinic. Time with the doctor, taken from the physician survey, came to the
          same 20 minutes for every group, which leaves the extra minutes in waiting rooms and at
          front desks.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Beyond the doctor&apos;s office.
        </h2>

        <p>
          The 260 visits leave out hospital outpatient clinics and emergency departments, which run
          on a different clock. A 2012 National Center for Health Statistics brief by Esther Hing
          and Farida Bhuiya found that the average wait to be seen in an emergency department rose
          from 46.5 minutes in 2003 to 58.1 in 2009, when half of patients were seen within 33
          minutes. The later figure also counts waits for nurse practitioners and physician
          assistants, where the earlier one counted only the wait for a doctor.
        </p>

        <p>
          The American rate of about 3.2 office visits a person sits near the low end of the range
          among rich countries. The OECD&apos;s Health at a Glance 2025 counted 18 in-person
          consultations per person in Korea in 2023, against an average of 6.5 across its members
          and fewer than three in Mexico, Costa Rica, Sweden and Greece, in a count that also takes
          in hospital outpatient visits. At 20 minutes each, Korea&apos;s rate would mean six hours
          of waiting a year.
        </p>

        <p className="text-muted-foreground">
          About 20 minutes a visit, 1.1 hours a year and 87 hours across a 79-year life, a little
          over five waking days, inside the 525 hours of travel and clinic time that 260 visits
          take.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How long is the average wait at the doctor's office?",
            a: "About 20 minutes from walking into the waiting room to seeing the clinician, according to a 2017 survey of more than 1,200 practices by the Medical Group Management Association, and just over 18 minutes in the patient reports collected by Vitals. The whole visit, including travel, takes roughly two hours, of which some 20 minutes is spent with the doctor.",
          },
          {
            q: "How much of your life do you spend waiting at the doctor?",
            a: "About 87 hours, or a little over five waking days. At 2019 rates an American makes about 260 visits to doctors' offices over a 79-year life, most often in infancy and old age, and waits about 20 minutes at each. Counting all the clinic time not spent with the doctor, the total is about 280 hours, or 17 waking days.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-waiting"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend waiting in a lifetime? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-waiting-in-line"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend waiting in line? →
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
