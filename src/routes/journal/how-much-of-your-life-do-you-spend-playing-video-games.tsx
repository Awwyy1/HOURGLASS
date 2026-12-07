import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";
import { AnswerBlock } from "../../components/AnswerBlock";

export const Route = createFileRoute(
  "/journal/how-much-of-your-life-do-you-spend-playing-video-games",
)({
  component: Article,
});

const FIGURE: LifeFigureData = {
  answer: {
    value: "2.5",
    unit: "waking years",
    text: "of a 40-year gaming life, at seven hours a week.",
  },
  day: {
    hours: 1.0,
    value: "4.2%",
    text: "of every day: seven hours a week, about an hour a day across all platforms.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 15,
    value: "15 days",
    text: "365 hours a year",
  },
  toLife: {
    op: "× 40",
    text: "40 years of regular gaming",
  },
  life: {
    years: 2.5,
    total: 40,
    value: "2.5 yrs",
    text: "of the 40 waking years in that span: 14,600 hours. The rest is everything else.",
  },
  why: {
    title: "Why 7 hours a week",
    max: 30,
    band: [25, 30],
    marker: 7,
    ticks: [0, 7, 25, 30],
    unit: "h",
    text: "Limelight Networks, 2021: adult players average 8 h 27 min a week in eight countries, 7.7 h in the US; 7 sits just under both. OxWell, 2021: 31% of pupils in England aged 12 to 18 game 3.5 h a day or more, about 25 h a week.",
  },
};

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO
        title="How much of your life do you spend playing video games?"
        description="Adult gamers average about 8 hours a week. Seven hours a week is 15 days a year and 2.5 waking years over 40 years; 25 hours, nearly nine. Work out your own."
        ogType="article"
      />
      <ArticleSchema
        title="How much of your life do you spend playing video games?"
        description="Adult gamers average about 8 hours a week. Seven hours a week is 15 days a year and 2.5 waking years over 40 years; 25 hours, nearly nine. Work out your own."
        datePublished="2026-06-03"
        dateModified="2026-12-07"
        slug="how-much-of-your-life-do-you-spend-playing-video-games"
      />
      <Breadcrumbs
        crumbs={[
          { label: "Hourglass", to: "/" },
          { label: "Journal", to: "/journal" },
          { label: "How much of your life do you spend playing video games?" },
        ]}
      />

      <header className="mb-16">
        <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <time dateTime="2026-06-03">June 3, 2026</time>
          <span>·</span>
          <span>5 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          How much of your life do you spend playing video games?
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Gaming sits in an unusual position among the large categories of leisure time.
          It is one of the few activities where the hours are completely invisible to
          everyone except the person spending them.
        </p>
      </header>

      <LifeFigure data={FIGURE} />

      <AnswerBlock>
        Adult gamers average about 8 hours a week: 8 hours 27 minutes across eight countries and 7.7 hours in the US, in Limelight Networks&apos; 2021 survey. At a round seven hours a week, a 40-year gaming life comes to about two and a half waking years, and at 25 hours a week to roughly nine.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />


      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          There are over three billion active gamers worldwide as of 2024, according to
          Newzoo. Limelight Networks&apos; 2021 survey of 4,000 adult gamers in eight countries
          put their average playtime at 8 hours 27 minutes a week, with the United States
          lower at roughly 7.7 hours. Those figures cover all platforms: console, PC, and
          mobile. They include the person who plays for an hour on their phone during a commute
          and the person who logs six hours on a Saturday afternoon. Both go into the same
          average.
        </p>

        <p>
          At seven hours a week, a round figure a little under both survey averages, the total
          is an hour a day and 365 hours a year. Over 40 years of regular gaming from
          adolescence through middle age, that comes to roughly 14,600 hours, or about 910
          waking days. In waking years, that is about two and a half. Seven hours a week feels
          like nothing, an hour here and a session there, and the math only looks large when
          you run it all the way to the end.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          What the average conceals about how gaming actually distributes.
        </h2>

        <p>
          Gaming follows an extremely uneven distribution. In the 2021 OxWell survey of 12,725
          pupils in England aged 12 to 18, 31 percent said they gamed at least three and a half
          hours a day, close to 25 hours a week. At 25 hours per week over 40 years, the total
          is 52,000 hours, or about 8.9 waking years. That is as many hours as 26 years of
          full-time work at 2,000 hours a year.
        </p>

        <p>
          On the other side of the distribution are players who mostly game on a phone and
          spend under three hours a week doing it. For them the lifetime total over the same
          40 years comes to at most 6,240 hours, or about one waking year. The range between
          a casual mobile player and a heavy one is enormous, close to eight waking years over
          the same span, which is why a single average says so little about any one player.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          How many hours of gaming is too much?
        </h2>

        <p>
          The World Health Organization&apos;s definition of gaming disorder in ICD-11 contains
          no number of hours. It describes impaired control, gaming that takes precedence
          over other interests and daily activities, and play that continues or
          escalates despite negative consequences, a pattern severe enough to cause significant
          impairment and normally evident for at least 12 months. A 2021 meta-analysis of 53
          studies in 17 countries, published in the Australian and New Zealand Journal of
          Psychiatry, found that about 3 percent of people surveyed screened positive, or nearer
          2 percent in the most strictly sampled studies.
        </p>

        <p>
          Hours turn up instead in research on wellbeing. In a 2014 Pediatrics study of 4,899 UK
          children aged 10 to 15, under an hour of play a day went with slightly higher life
          satisfaction and fewer emotional and behavioural problems than not playing, one to
          three hours showed no difference, and more than three went with the reverse.
        </p>

        <p>
          A 2024 study in Nature Human Behaviour that used Japan&apos;s pandemic-era console
          lotteries as a natural experiment found that playing more improved mental wellbeing,
          with the gain fading beyond about three hours a day. When seven publishers shared the
          play records of 38,935 players over six weeks, a 2022 Oxford study found little to no
          evidence that hours played affected wellbeing.
        </p>

        <p>
          This article&apos;s seven hours a week is an hour a day, a third of the three-hour mark
          in the UK and Japanese studies. At three hours a day over the same 40 years, the total
          is 43,800 hours, or 7.5 waking years, three times the 2.5 at seven hours a week.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          The question of whether the time counts as wasted.
        </h2>

        <p>
          Gaming is the category where the wasted-time debate is loudest and least resolved.
          The research does not support a simple answer. Studies on cognitive outcomes show
          measurable benefits in spatial reasoning, reaction time, and problem-solving
          associated with certain types of games, particularly action and strategy genres.
          Studies on social outcomes find that multiplayer gaming maintains friendships and
          creates new ones at a rate that other solo leisure activities do not. Studies on
          compulsion find that a subset of players develop usage patterns that interfere with
          sleep, work, and in-person relationships. All three bodies of research are describing
          the same activity; they just happen to be describing different people doing it
          differently.
        </p>

        <p>
          The more honest framing is not whether gaming wastes time in general, but whether
          a specific person's relationship with it is producing something they value. An hour
          finishing a narrative game you find genuinely absorbing is not the same kind of hour
          as an hour grinding the same level because stopping feels uncomfortable. Both show
          up as one hour in your screen time data, and the number alone tells you nothing about
          which one it was.
        </p>

        <p className="text-muted-foreground">
          Two and a half waking years is a large number, and for most regular gamers it will land
          somewhere between uncomfortable and hard to believe. Over the same 40 years, it sits
          between about one waking year for someone who plays three hours a week and nearly nine
          for someone who plays 25.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "How many hours does the average gamer play per week?",
            a: "In Limelight Networks' 2021 survey of 4,000 adult gamers in eight countries, the average was 8 hours 27 minutes a week across all platforms, with the US at roughly 7.7 hours. That average covers an extremely wide range of players, from someone spending an hour a day on mobile to someone logging a full gaming weekend, so it is not a particularly reliable description of any individual player's habits."
          },
          {
            q: "How long should you play video games a day?",
            a: "Health guidelines that give a daily number, such as Canada's and the World Health Organization's, count games within screen time as a whole. Canada's ceiling is two hours a day for ages 5 to 17 and three hours for adults, and WHO's is an hour for children aged 2 to 4. In a 2014 Pediatrics study of UK children aged 10 to 15, under an hour a day went with slightly better wellbeing and behaviour than not playing and more than three hours with slightly worse. A 2024 study in Japan found the benefits of playing faded beyond about three hours a day, and a 2022 Oxford study of 38,935 players found little to no evidence that the hours played made a difference."
          },
          {
            q: "How many hours of gaming counts as an addiction?",
            a: "The World Health Organization's definition of gaming disorder in ICD-11 contains no number of hours. It rests instead on impaired control over gaming, on gaming taking precedence over other interests and daily activities, and on play that continues or escalates despite negative consequences, a pattern severe enough to cause significant impairment and normally evident for at least 12 months. A 2021 meta-analysis of 53 studies found that about 2 to 3 percent of people surveyed screened positive. In the 2021 OxWell survey of 12,725 pupils in England aged 12 to 18, 31 percent said they gamed at least 3.5 hours a day, and 8 percent of that group reported problems with both gaming and wellbeing."
          },
          {
            q: "Is playing video games a waste of time?",
            a: "The research does not support a blanket answer either way: action and strategy games show measurable cognitive benefits, multiplayer games maintain social connections in ways that solo leisure activities generally do not, and a subset of heavy users develop compulsive patterns that affect sleep and relationships. In the 2022 Oxford study of 38,935 players, there was little to no evidence that hours played affected wellbeing, but people who played because they wanted to reported higher wellbeing and those who felt they had to play reported lower. That distinction does not show up in the hours total."
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-much-time-do-you-spend-using-ai"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend using AI? →
          </Link>
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-on-tiktok"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much of your life do you spend on TikTok? →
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
