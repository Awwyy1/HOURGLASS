import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { PageSEO } from "../../components/PageSEO";
import { ArticleSchema } from "../../components/ArticleSchema";
import { FAQSection } from "../../components/FAQSection";
import { AnswerBlock } from "../../components/AnswerBlock";
import { LifeFigure, PeriodTable, type LifeFigureData } from "../../components/LifeFigure";

export const Route = createFileRoute(
  "/journal/how-much-time-does-the-average-person-spend-on-spotify",
)({
  component: Article,
});

const TITLE = "How much time does the average person spend on Spotify?";
/** The search result title, led by the phrase people type. TITLE stays the visible question. */
const SEO_TITLE = "Average Spotify listening time per year, week and day";
const DESCRIPTION =
  "The average Spotify user listens for about 300 hours a year, or 18,000 minutes: 25 hours a month, 346 minutes a week, 49 a day. See what yours adds up to.";

const FIGURE: LifeFigureData = {
  answer: {
    value: "≈300",
    unit: "hours a year",
    text: "for the average Spotify user, or 49 minutes a day.",
  },
  day: {
    hours: 0.821918,
    max: 6,
    value: "3.4%",
    text: "of every day: about 49 minutes of music, podcasts, audiobooks and video.",
  },
  toYear: {
    op: "× 365",
    text: "every day of the year",
  },
  year: {
    days: 12.5,
    value: "12.5 days",
    text: "300 hours a year",
  },
  toLife: {
    op: "× 60",
    text: "60 adult years",
  },
  life: {
    years: 3.1,
    total: 60,
    value: "3.1 yrs",
    text: "of your 60 waking years: about 18,000 hours.",
  },
  why: {
    title: "Why 49 minutes",
    max: 150,
    band: [49, 112],
    marker: 49,
    ticks: [0, 30, 60, 90, 120, 150],
    unit: "m",
    text: "Averaged over everyone who uses Spotify in a month. Band: up to about 112 minutes when only the people who listen on a given day are counted (44% of users in 2017).",
  },
};

/**
 * Billions of hours streamed in the year, from Spotify's annual reports (Form
 * 20-F), and millions of monthly active users at the end of the year before
 * and of each quarter, from its filings with the SEC.
 */
const YEARS = [
  { year: 2019, hours: 73, users: [207, 217, 232, 248, 271] },
  { year: 2020, hours: 92, users: [271, 286, 299, 320, 345] },
  { year: 2021, hours: 110, users: [345, 356, 365, 381, 406] },
  { year: 2022, hours: 132, users: [406, 422, 433, 456, 489] },
  { year: 2023, hours: 165, users: [489, 515, 551, 574, 602] },
  { year: 2024, hours: 190, users: [602, 615, 626, 640, 675] },
  { year: 2025, hours: 211, users: [675, 678, 696, 713, 751] },
].map(({ year, hours, users }) => {
  const average = users.reduce((sum, n) => sum + n, 0) / users.length;
  const each = (hours * 1000) / average;
  return { year, hours, average, each, perDay: (each * 60) / (year % 4 === 0 ? 366 : 365) };
});

function YearTable() {
  const cell =
    "py-2.5 pl-3 text-right font-mono text-sm tabular-nums whitespace-nowrap text-foreground";
  return (
    <table className="w-full border-collapse text-left">
      <caption className="mb-4 text-left font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        Hours streamed on Spotify, in total and per user
      </caption>
      <thead>
        <tr className="border-b border-border font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <th scope="col" className="py-2 font-normal">
            Year
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            Total
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            Users
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            Per user
          </th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">
            A day
          </th>
        </tr>
      </thead>
      <tbody>
        {YEARS.map((r) => (
          <tr key={r.year} className="border-b border-border">
            <th
              scope="row"
              className="py-2.5 font-mono text-sm font-normal tabular-nums text-foreground"
            >
              {r.year}
            </th>
            <td className={cell}>{r.hours} bn</td>
            <td className={cell}>{Math.round(r.average)} m</td>
            <td className={cell}>{Math.round(r.each)} h</td>
            <td className={cell}>{Math.round(r.perDay)} min</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Article() {
  return (
    <article className="article-with-figure mx-auto max-w-2xl px-6 py-24">
      <PageSEO title={SEO_TITLE} description={DESCRIPTION} ogType="article" />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        datePublished="2026-11-20"
        slug="how-much-time-does-the-average-person-spend-on-spotify"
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
          <time dateTime="2026-11-20">November 20, 2026</time>
          <span>·</span>
          <span>5 min read</span>
        </div>
        <h1 className="font-serif text-4xl italic tracking-tight text-foreground md:text-5xl leading-tight">
          {TITLE}
        </h1>
        <p className="mt-6 font-serif text-[17px] leading-relaxed text-muted-foreground">
          Spotify no longer publishes an average, but its annual reports give the hours streamed and
          its quarterly filings give the number of people streaming them. One divided by the other
          comes to about 300 hours a year, and the answer has hardly changed since 2019.
        </p>
      </header>

      <LifeFigure data={FIGURE} accent={["#1d7a4a", "#5fd391"]} />

      <AnswerBlock>
        The average Spotify user listens for about 300 hours a year, or 18,000 minutes. That is 25
        hours a month, 346 minutes a week and 49 minutes a day, worked out from Spotify&apos;s own
        filings: 211 billion hours streamed in 2025, shared among the roughly 700 million people who
        used the service in an average month. The same calculation gives between 297 and 311 hours
        for every year since 2019.
      </AnswerBlock>

      <PeriodTable data={FIGURE} />

      <div className="text-[17px] leading-[1.85] text-foreground/85 space-y-6">
        <p>
          Spotify&apos;s annual report for 2025 says its audience streamed 211 billion hours of
          content over the year, 11 percent more than in 2024. Its filings also give the number of
          monthly users at the end of every quarter, and from the 675 million it started the year
          with to the 751 million it finished with, they average about 703 million. Shared out
          evenly, the total comes to 300 hours each, or 49 minutes a day, with music, podcasts,
          audiobooks and video all in the same count.
        </p>

        <p>
          Three hundred hours is 12.5 full days, or close to 19 waking days a year. At the same pace
          over 60 adult years it comes to 18,000 hours, roughly 3.1 waking years. The total that
          Spotify shows each listener at the end of the year is smaller, because Wrapped counts only
          from January 1 to mid-November, a window in which the average pace comes to{" "}
          <Link
            to="/journal/how-many-spotify-wrapped-minutes-is-normal"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            about 15,800 Wrapped minutes
          </Link>
          .
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          An average that has stayed still.
        </h2>

        <p>
          Spotify published an average of its own around the time it listed its shares. The 2018
          prospectus gave 25 hours a month for each monthly user in the last quarter of 2017, and
          the annual report a year later gave 26 hours for the last quarter of 2018. More recent
          reports give only the total for the year, so the table below divides each one by the
          average number of monthly users, taken from the count at the start of the year and at the
          end of each quarter.
        </p>

        <YearTable />

        <p>
          Every year falls between 297 and 311 hours. Over the same seven years the hours streamed
          in a year went from 73 billion to 211 billion, while the average number of monthly users
          rose from 235 million to 703 million, so the growth came from more listeners, with the
          time per listener staying where it was. In October 2026 Spotify reported 788 million
          monthly users, and at 300 hours each they would stream about 236 billion hours in a year.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Where two hours a day comes from.
        </h2>

        <p>
          Spotify&apos;s pages for advertisers say that people spend two hours a day on the service,
          and a company post from October 2025 says more than two, crediting a survey by the
          research firm GWI. Two hours a day from 700 million people would be 511 billion hours a
          year, more than twice the total in the annual report. Statistics sites often repeat a
          higher figure still, 148 minutes a day, mostly without naming a source, and that would
          take 630 billion hours.
        </p>

        <p>
          Much of the difference comes down to who is counted. A monthly user is any account that
          has played something in the last 30 days, and in a document for investors in 2018 Spotify
          said that 44 percent of its monthly users listened on an average day. If that share still
          holds, the 49 minutes spread over everyone becomes about 112 minutes for each person who
          listens on a given day, which is close to what the survey reports.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">
          Subscribers and free listeners.
        </h2>

        <p>
          The average covers two groups that listen very differently. The 2018 prospectus said that
          Premium subscribers had historically streamed more than three times as much in a month as
          people on the free tier, and this journal found no newer comparison from the company. At
          exactly three to one, the 211 billion hours of 2025 would split into about 27 minutes a
          day for a free listener and 82 for a subscriber, or roughly 165 and 500 hours a year.
        </p>

        <p>
          This journal found no average by age either. For its 20th anniversary in April 2026,
          Spotify said that listeners aged 18 to 24 had streamed the most minutes of music in 2025,
          those aged 25 to 34 the most of audiobooks and those aged 35 to 44 the most of podcasts,
          which ranks the groups without saying how long a typical member of any of them listens.
        </p>

        <h2 className="pt-8 font-serif text-2xl italic text-foreground">Next to the other apps.</h2>

        <p>
          At 49 minutes a day, Spotify sits between the 54 minutes this journal uses for{" "}
          <Link
            to="/journal/how-much-of-your-life-do-you-spend-on-tiktok"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            TikTok
          </Link>{" "}
          and the 45 it uses for{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-on-youtube"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            YouTube
          </Link>
          , and well under the two hours that{" "}
          <Link
            to="/journal/how-much-time-does-the-average-person-spend-watching-netflix"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            Netflix
          </Link>{" "}
          gives for its subscribers. The comparison is loose, because those figures describe
          American, regular or paying users, while this one includes every account that played
          something in the past month. Listening also runs underneath other things, so part of the
          300 hours is already inside the time counted for driving, cooking or work.
        </p>

        <p>
          It is also only part of what people hear. The IFPI&apos;s survey of internet users aged 16
          to 64 found 20.7 hours of{" "}
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-music"
            className="underline underline-offset-2 hover:text-muted-foreground transition"
          >
            music a week
          </Link>{" "}
          across every format, and the average week on Spotify, 5 hours and 46 minutes with podcasts
          included, is a little over a quarter of that.
        </p>

        <p className="text-muted-foreground">
          Forty-nine minutes a day is 300 hours a year for the average user, and over 60 adult years
          it comes to 18,000 hours, or 3.1 waking years.
        </p>
      </div>

      <FAQSection
        faqs={[
          {
            q: "What is the average Spotify listening time per year?",
            a: "About 300 hours, or 18,000 minutes. Spotify's audience streamed 211 billion hours in 2025, according to its annual report, and the service averaged about 703 million monthly users over the year, which makes 300 hours each. The same calculation gives 301 hours for 2024 and 302 for 2023. It counts podcasts, audiobooks and video as well as music, and free and paying listeners together.",
          },
          {
            q: "What is the average Spotify listening time per week?",
            a: "About 346 minutes, or 5 hours and 46 minutes. That is the yearly average of 300 hours divided by 52 weeks, and it comes to 49 minutes a day or 25 hours a month. Paying subscribers are probably well above it, since Spotify's 2018 prospectus said they had historically streamed more than three times as much as people on the free tier.",
          },
          {
            q: "How many hours a day does the average person listen to Spotify?",
            a: "A little over 0.8 of an hour, or 49 minutes, averaged over everyone who uses it at least once a month. Among only the people who listen on a given day it is closer to 112 minutes, if the share Spotify gave in 2018, 44 percent of monthly users on an average day, still holds. The two hours a day in Spotify's advertising material is a separate figure, credited to a survey rather than to its streaming totals.",
          },
          {
            q: "Has the average Spotify listening time gone up?",
            a: "Not by this measure. Dividing the hours in Spotify's annual reports by its average number of monthly users gives 311 hours each for 2019, 302 for 2020, 297 for 2021, 299 for 2022, 302 for 2023, 301 for 2024 and 300 for 2025. The total streamed nearly tripled over those years, from 73 billion to 211 billion hours, because the number of users tripled.",
          },
        ]}
      />

      <div className="mt-14 border-t border-border pt-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Related
        </p>
        <div className="space-y-3">
          <Link
            to="/journal/how-many-spotify-wrapped-minutes-is-normal"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How many Spotify Wrapped minutes is normal? →
          </Link>
          <Link
            to="/journal/how-much-time-do-you-spend-listening-to-music"
            className="block font-serif text-lg italic text-foreground transition hover:text-muted-foreground"
          >
            How much time do you spend listening to music? →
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
