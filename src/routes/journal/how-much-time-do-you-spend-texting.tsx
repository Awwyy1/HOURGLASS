import { createFileRoute, Link } from "@tanstack/react-router";
import { AnswerBlock } from "../../components/AnswerBlock";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute("/journal/how-much-time-do-you-spend-texting")({
  component: Article,
});

const TITLE = "How much time do you spend texting?";
const DESCRIPTION =
  "Americans spend about 25 minutes a day in messaging apps: 152 hours a year and 1.6 waking years of adult life. See how many texts that is and work out yours.";

/**
 * eMarketer: US time in messaging apps, 25 minutes a day from 2024 to 2027.
 * The scale: Pew 2011 (41.5 texts a day at 20 to 30 seconds each), Ofcom Online
 * Nation 2026 (WhatsApp in the UK), Similarweb via DataReportal (WhatsApp worldwide).
 */
const FIGURE: LifeFigureData = {
  answer: {
    value: "≈1.6",
    unit: "waking years",
    text: "of 60 adult years, at about 25 minutes of messaging a day.",
  },
  day: {
    hours: 0.417,
    value: "1.7%",
    text: "of every day: about 25 minutes in messaging apps, the US average.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 6.3,
    value: "6.3 days",
    text: "152 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 1.6,
    total: 60,
    value: "1.6 yrs",
    text: "of your 60 waking years: about 9,100 hours. The rest is everything else.",
  },
  why: {
    title: "Why 25 minutes",
    max: 75,
    band: [14, 60],
    marker: 25,
    ticks: [0, 15, 30, 45, 60, 75],
    unit: "m",
    text: "US average (eMarketer). Counting texts gives 14 to 21 minutes (Pew, 2011), and WhatsApp takes 18 a day in the UK (Ofcom) and about an hour worldwide (Similarweb).",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do people spend texting each day?"
        description={DESCRIPTION}
        ogType="article"
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-07-08"
        dateModified="2026-12-29"
        slug="how-much-time-do-you-spend-texting"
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
          <time dateTime="2026-07-08">July 8, 2026</time>
          <span>·</span>
          <span>4 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Texting does not register as screen time the way scrolling does, because it feels like a
          task and not a habit. The numbers suggest it is both.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Americans spend about 25 minutes a day in messaging apps such as iMessage, Messenger and
        WhatsApp, according to the research firm eMarketer. That is 152 hours a year, and about
        9,100 hours over 60 adult years, or 1.6 waking years. WhatsApp users worldwide average just
        over an hour a day.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          eMarketer puts the time Americans spend in messaging apps at 25 minutes a day and expects
          it to stay there from 2024 to 2027. Its count takes in iMessage, Messenger, WhatsApp,
          Telegram, WeChat and Line, and leaves out the direct messages inside apps such as
          Instagram. The same firm had the figure at 20 minutes in 2019 and 24 in 2020. Nearly
          everyone contributes to it: in a YouGov survey from September 2025, 74 percent of
          Americans said they write text messages every day, and another 16 percent every week.
        </p>

        <p>
          At 25 minutes a day, a year of texting comes to 152 hours, a little over six full days.
          Across 60 adult years it is about 9,100 hours, or 570 waking days, which makes 1.6 waking
          years spent composing, reading and answering short messages.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How many messages that is.
        </h2>

        <p>
          The number of messages is harder to pin down than the minutes. Pew Research found in 2011
          that Americans who texted sent and received 41.5 messages a day on average, although the
          median was 10, and that people aged 18 to 24 averaged 109.5. If each one takes 20 to 30
          seconds to read or write, 41.5 of them fill between 14 and 21 minutes, and today&apos;s 25
          minutes would cover 50 to 75. A figure of 94 a day appears on many statistics pages,
          usually credited to the business-texting company Text Request, and this journal could not
          trace it to a survey.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where messaging takes an hour.
        </h2>

        <p>
          The American average is low next to the worldwide one. Similarweb&apos;s data for August
          2026, published by DataReportal, has WhatsApp users in the app for just over an hour a
          day, with China left out. At that rate the lifetime total is 21,900 hours, or 3.75 waking
          years. Britain sits at the other end, where Ofcom&apos;s measurements put WhatsApp at 18
          minutes a day per user in May 2026, up from 13 in 2023, even though 92 percent of adults
          online there use it.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the minutes leave out.
        </h2>

        <p>
          Texting is rarely counted with the screen habits people want to cut, because each message
          usually exists for a reason: a specific person wants a piece of information, or an answer,
          from you. What the minutes leave out is the effect on whatever a message interrupts.
          Gloria Mark of the University of California, Irvine, followed 36 office workers for three
          days, timing what they did to the second, and found that interrupted work, when it was
          picked up again the same day, was resumed after 23 minutes and 15 seconds on average,
          usually with two other tasks in between. Most of that time goes to other work and is not
          lost, and the study was done before the first iPhone went on sale.
        </p>

        <p>
          Group conversations raise the number of interruptions without raising the amount anyone
          has to say. Ten people who each post three messages a day put 27 notifications on every
          member&apos;s phone. In a 2023 survey of 1,005 Americans by the company Secure Data
          Recovery, 66 percent had felt overwhelmed by group chats and 42 percent compared keeping
          up with them to a part-time job.
        </p>

        <p className="text-muted-foreground">
          Twenty-five minutes a day is 152 hours a year, taken in pieces of 20 to 30 seconds. Over
          60 adult years it comes to about 9,100 hours, or 1.6 waking years.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How much time does the average person spend texting per day?",
            a: "About 25 minutes in the United States, counting iMessage, Messenger, WhatsApp and similar apps, according to eMarketer. In the UK, Ofcom measured 18 minutes a day on WhatsApp alone in May 2026. Worldwide, WhatsApp users average just over an hour a day in the app, according to Similarweb data published by DataReportal.",
          },
          {
            q: "How many text messages does the average person send per day?",
            a: "Pew Research counted 41.5 a day, sent and received together, among Americans who texted in 2011, with a median of 10 and an average of 109.5 at ages 18 to 24. If a message takes 20 to 30 seconds, the 25 minutes a day that Americans now spend in messaging apps would cover 50 to 75 of them. The often quoted 94 a day has no survey behind it that this journal could find.",
          },
          {
            q: "How much time does texting take up over a lifetime?",
            a: "About 9,100 hours, or 1.6 waking years, over 60 adult years at the US average of 25 minutes a day. At the hour a day that WhatsApp users average worldwide, it is 21,900 hours, or 3.75 waking years. Neither total includes the time it takes to get back to whatever a message interrupted.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-on-your-phone"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on your phone per day? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-with-your-friends"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend with your friends? →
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
