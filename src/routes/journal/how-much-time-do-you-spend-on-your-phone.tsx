import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";
import { AnswerBlock } from "../../components/AnswerBlock";

export const Route = createFileRoute(
  "/journal/how-much-time-do-you-spend-on-your-phone",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈15",
    unit: "waking years",
    text: "over 62 years of smartphone use, at four hours a day.",
  },
  day: {
    hours: 4,
    value: "17%",
    text: "of every day: four hours on the phone, across about 96 unlocks.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 61,
    value: "61 days",
    text: "1,460 hours a year",
  },
  toLife: {
    op: "× 62",
    text: "years of smartphone use, from 18 to 80",
  },
  life: {
    years: 15.5,
    total: 62,
    value: "15.5 yrs",
    text: "of your 62 waking years: 90,520 hours. The rest is everything else.",
  },
  why: {
    title: "Why 4 hours",
    max: 8,
    band: [3.5, 5],
    marker: 4,
    ticks: [0, 3.5, 5, 8],
    unit: "h",
    text: "RescueTime measures ≈3.5 h a day, App Annie ≈5 h. Most people guess about 2 h.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much time do you spend on your phone per day?"
        description="The average is close to four hours a day — most people guess two. Over a lifetime of smartphone use, the total comes to roughly 15 waking years spent looking at a screen."
        ogType="article"
      />
      <ArticleSchema
        title="How much time do you spend on your phone per day?"
        description="The average is close to four hours a day — most people guess two. Over a lifetime of smartphone use, the total comes to roughly 15 waking years spent looking at a screen."
        datePublished="2026-03-27"
        dateModified="2026-12-06"
        slug="how-much-time-do-you-spend-on-your-phone"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much time do you spend on your phone per day?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-03-27">March 27, 2026</time>
          <span>·</span>
          <span>3 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much time do you spend on your phone per day?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          The screen time report appears every Sunday and most people glance at
          it and put the phone back down. The number is worth looking at longer
          than that.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        The average person spends close to four hours a day on their phone, while most people guess around two. Across a lifetime of smartphone use the total comes to roughly 15 waking years, which makes it one of the largest single categories of conscious time in a modern life.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          Research firm App Annie tracked global smartphone usage across millions of devices and
          found that by 2022 the average user was spending close to five hours a day on their
          phone. RescueTime, which pulls data directly from devices with user consent, puts the
          figure slightly lower at around three and a half hours for its user base, which skews
          toward people already interested in managing their time. The real population average
          probably sits somewhere between those two numbers, closer to four hours for adults in
          most developed countries.
        </p>

        <p>
          Four hours a day is 1,460 hours a year. That is 60 full days, or about 91 waking days
          if you subtract sleep. One quarter of every waking year spent holding a rectangle and
          looking at it. Most people, if asked to estimate their usage before seeing the data,
          guess somewhere around two hours. The gap between the estimate and the reality is
          consistent enough across studies that researchers have a name for it: screen time
          underestimation bias. We are systematically wrong about this particular number,
          always in the same direction.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What a lifetime of smartphone use looks like.
        </h2>

        <p>
          Smartphones became genuinely ubiquitous around 2012. Someone who was 18 that year and
          plans to live to 80 has roughly 62 years of smartphone use ahead of them, assuming the
          device or something like it persists. At four hours a day that is 90,520 hours across
          a lifetime. In waking years it comes to about 15 and a half years of conscious life
          spent on a phone screen.
        </p>

        <p>
          That figure exceeds the time most people will spend eating, exercising, and socialising
          in person combined. It is roughly comparable to the total hours of formal education from
          primary school through a university degree, counted about twelve times over. Nobody
          designed this outcome. The devices arrived, the apps improved, and the hours followed.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How much phone time is too much?
        </h2>

        <p>
          Canada&apos;s 2020 movement guidelines and the Danish Health Authority give adults the
          same number: no more than three hours a day of screens in leisure time. Both count the
          television and computer as well as the phone but leave out work, and Denmark adds that
          less is better.
        </p>

        <p>
          The World Health Organization&apos;s 2020 guidelines tell adults to limit time spent
          being sedentary but give no number, and no US health agency sets one. The two hours a day
          often quoted online for adults has no health body behind it, and it matches the cap
          Canada and Australia set for children aged 5 to 17.
        </p>

        <p>
          The research stops short of a limit as well. A survey of 120,115 English 15-year-olds
          found wellbeing peaked at about 1 hour 57 minutes of smartphone use on weekdays, the top
          of a fitted curve rather than a recommended amount. Trials with adults test cutting back
          instead: in one German experiment, using the phone an hour less a day for a week was
          followed by fewer symptoms of depression and anxiety, an improvement that held four
          months later.
        </p>

        <p>
          This article&apos;s four hours is phone time alone, so it goes past the Canadian and
          Danish ceiling before any television is added, unless an hour or more of it is work or
          other use the limits leave out. Over the same 62 years, three hours a day comes to 67,890
          hours, or about 11.6 waking years, with the television, computer and phone all inside it.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where the time actually goes.
        </h2>

        <p>
          The four hours are not distributed evenly across a single type of activity. They are
          composed of dozens of micro-sessions spread across the day, each one short enough to
          feel incidental. A 2023 analysis of anonymised usage data found that the average
          smartphone user unlocks their device 96 times per day, which works out to roughly
          once every ten minutes during waking hours. Many of those sessions last under a minute.
          Enough of them extend further that the daily total reaches four hours without any
          single session feeling particularly long.
        </p>

        <p>
          The majority of screen time across all age groups falls into three categories: social
          media and short video, messaging, and passive browsing of news and feeds with no
          specific destination. Entertainment with a defined endpoint, things like a film or a
          podcast, accounts for a smaller share than most people assume. The bulk of the time
          is spent in open-ended environments specifically designed to have no natural stopping
          point.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The question the number raises.
        </h2>

        <p>
          There is a version of this discussion that treats all phone use as equivalent and
          therefore equally problematic. That version is not very useful. A video call with
          someone you care about, a navigation app on an unfamiliar road, a long piece of writing
          you have been meaning to read and finally finished on the commute, all of these show up
          in the four hours and none of them represent the same kind of expenditure as reflexive
          feed scrolling at 11pm.
        </p>

        <p>
          What is useful is the total, because the total is what most people have never actually
          seen in a form that makes it legible. Fifteen waking years is a number that changes the
          frame. It turns the phone from a neutral object that you happen to use a lot into
          something more like a major life commitment, one that deserves the same deliberate
          thought you would give to anything else that claimed that much of your time.
        </p>

        <p>
          The screen time report is already there every Sunday. The question is whether the
          number it shows represents what you would actually choose, if you had sat down and
          chosen it in advance.
        </p>

        <p className="text-muted-foreground">
          Fifteen years is a long time to spend on anything. It is worth deciding what it
          should contain.
        </p>
      </div>

      <FAQSection
        faqs={[
          { q: "What is the average daily screen time on a phone?", a: "Close to four hours for adults in most Western countries. Teenagers are higher — often five to seven hours. When people estimate their own usage before looking at the data, they usually say around two hours. The gap between estimate and reality is consistent across studies. The discrepancy happens because phone use is spread across many short sessions that are easy to forget individually." },
          { q: "How many hours a day should you use your phone?", a: "Canada's movement guidelines and the Danish Health Authority both give adults a limit of three hours a day of screens in leisure time, and it covers the television and computer as well as the phone. The World Health Organization and US health agencies give adults no number, and the two hours a day often quoted online matches the cap Canada and Australia set for children aged 5 to 17. The average in this article, about four hours a day, is phone time alone." },
          { q: "How much screen time is healthy for adults?", a: "Health bodies differ on whether to give a number at all. The World Health Organization's 2020 guidelines tell adults to limit time spent being sedentary without setting a figure, while Canada and Denmark put the ceiling at three hours a day of screens in leisure time, with Denmark adding that less is better. In the Canadian Health Measures Survey for 2022 to 2024, 57% of adults stayed within that ceiling, and the average they reported was 3.6 hours a day on electronic devices in leisure time." },
          { q: "How do you actually reduce phone screen time?", a: "Structural changes work better than willpower-based ones. Moving specific apps off the home screen, disabling most notifications, and switching the display to greyscale all reduce usage without requiring ongoing decisions. The greyscale change works because a lot of the pull is colour-based — the red notification badge, the bright feed. A grey screen is functionally identical but noticeably less compelling." }
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-on-your-phone-in-bed"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend on your phone in bed? →
          </Link>
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-on-social-media"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time does the average person spend on social media? →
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
