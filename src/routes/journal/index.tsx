import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageSEO } from "../../components/PageSEO";
import { HEADLINES } from "../../lib/headlines.gen";
import { TOPICS, type Topic } from "../../lib/topics";

export const Route = createFileRoute("/journal/")({
  component: Journal,
});

type Article = {
  slug: string;
  /** Which topic chip on the index finds it. */
  topic: Topic;
  title: string;
  date: string;
  readingTime: string;
  excerpt: string;
};

const articles: Article[] = [
  {
    slug: "how-much-of-your-life-do-you-spend-on-public-transport",
    topic: "Getting around",
    title: "How much of your life do you spend on public transport?",
    date: "2026-10-30",
    readingTime: "3 min",
    excerpt:
      "Americans who commute by bus or train take close to 50 minutes each way, nearly twice the average. Over a 40-year career that is 16,000 hours, or 2.7 waking years, of which big-city waiting times put about 280 waking days at stops and on platforms.",
  },
  {
    slug: "how-much-time-do-you-spend-at-airports",
    topic: "Getting around",
    title: "How much time do you spend at airports in a lifetime?",
    date: "2026-10-23",
    readingTime: "3 min",
    excerpt:
      "Gallup puts the average American adult at just under two round trips a year, and each one-way flight means about two and a half hours on the ground. Over 60 adult years that is 600 hours, or 38 waking days, and double for regular flyers.",
  },
  {
    slug: "how-much-time-do-you-spend-waiting-at-the-doctor",
    topic: "Waiting",
    title: "How much time do you spend waiting at the doctor?",
    date: "2026-10-16",
    readingTime: "3 min",
    excerpt:
      "Practices and patients both put the wait to see a doctor at about 20 minutes. Over the 260 office visits of a 79-year life that is about 87 hours, or five waking days, inside two-hour trips that give the doctor 20 minutes each.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-on-the-toilet",
    topic: "Home & body",
    title: "How much of your life do you spend on the toilet?",
    date: "2026-10-09",
    readingTime: "3 min",
    excerpt:
      "Seven short visits and one longer sitting come to about ten minutes a day, or 285 waking days over 75 years. The popular year and a half is best documented in a retailer's 2021 survey of half an hour a day, counted in full days.",
  },
  {
    slug: "how-much-time-do-you-spend-on-homework",
    topic: "Work & school",
    title: "How much time do you spend on homework in a lifetime?",
    date: "2026-10-02",
    readingTime: "3 min",
    excerpt:
      "Time diaries put American children aged 6 to 17 at just under four hours of homework a week. Over twelve grades that is about 1,730 hours, or 108 waking days, against 2,340 under the 10-minute rule of ten minutes a night per grade.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-waiting-in-line",
    topic: "Waiting",
    title: "How much of your life do you spend waiting in line?",
    date: "2026-09-25",
    readingTime: "3 min",
    excerpt:
      "A 2009 British poll put queuing at about 67 hours a year, roughly 11 minutes a day and 251 waking days over an adult life. The American 37 billion hours has no published method, and the famous five years comes from a 1988 consultancy study.",
  },
  {
    slug: "how-much-time-do-you-spend-on-hold",
    topic: "Waiting",
    title: "How much time do you spend on hold in a lifetime?",
    date: "2026-09-18",
    readingTime: "3 min",
    excerpt:
      "Call data put the average American adult at about 3.6 hours a year on hold, roughly 14 waking days over an adult life. The popular figure of 43 days comes from a poll of remembered waits, counted from birth.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-at-red-lights",
    topic: "Waiting",
    title: "How much of your life do you spend at red lights?",
    date: "2026-09-11",
    readingTime: "3 min",
    excerpt:
      "About six minutes of an hour-long driving day is spent stopped at signals. Over 60 years that is roughly 137 waking days, and the famous six months describes the heaviest city driver rather than the average one.",
  },
  {
    slug: "what-percentage-of-your-life-do-you-spend-on-everything",
    topic: "Big picture",
    title: "What percentage of your life do you spend on everything?",
    date: "2026-09-04",
    readingTime: "4 min",
    excerpt:
      "Sleep takes 31 percent of a life. A laptop, work and a phone each take a fifth or more of the waking rest, and they overlap. Every habit in this journal, ranked by its share.",
  },
  {
    slug: "how-many-spotify-wrapped-minutes-is-normal",
    topic: "People & culture",
    title: "How many Spotify Wrapped minutes is normal?",
    date: "2026-08-28",
    readingTime: "3 min",
    excerpt:
      "Spotify's own figures put the average listener near 15,800 minutes in a Wrapped year. The average person's music from every source comes to about 57,000, which gives any total a scale to sit on.",
  },
  {
    slug: "how-much-time-do-you-spend-looking-for-lost-things",
    topic: "Home & body",
    title: "How much time do you spend looking for lost things?",
    date: "2026-08-21",
    readingTime: "3 min",
    excerpt:
      "Surveys put the average American at two and a half days a year hunting for misplaced keys, phones, and wallets. Over a lifetime that is about seven months, and it is the only total in this journal that returns absolutely nothing.",
  },
  {
    slug: "how-much-time-do-you-spend-on-your-phone-in-bed",
    topic: "Screens",
    title: "How much time do you spend on your phone in bed?",
    date: "2026-08-20",
    readingTime: "3 min",
    excerpt:
      "Most adults spend between thirty and sixty minutes on a phone after getting into bed, which comes to nearly three waking years. It is the only category here that charges twice, since the hour is taken directly out of the night that follows it.",
  },
  {
    slug: "how-much-time-do-you-spend-on-video-calls",
    topic: "Screens",
    title: "How much time do you spend on video calls?",
    date: "2026-08-19",
    readingTime: "3 min",
    excerpt:
      "Remote and hybrid workers average two to three hours a day on camera, which comes to roughly three waking years over a career. It is the newest large category here, and the only one with a fatigue mechanism named after the software.",
  },
  {
    slug: "how-much-time-do-you-spend-listening-to-podcasts",
    topic: "People & culture",
    title: "How much time do you spend listening to podcasts?",
    date: "2026-08-18",
    readingTime: "3 min",
    excerpt:
      "Weekly listeners average around eight hours a week, or nearly three waking years across an adult life. Podcasts are unusual because most of those hours were not taken from anything else, which makes them the best-value entry in this journal.",
  },
  {
    slug: "how-much-time-do-you-spend-alone",
    topic: "People & culture",
    title: "How much time do you spend alone?",
    date: "2026-08-17",
    readingTime: "3 min",
    excerpt:
      "Americans spend around five and a half waking hours a day alone, and the figure has climbed for two decades. Over an adult life that is roughly twenty waking years, larger than the total for work — though the data cannot tell you which of those hours were lonely.",
  },
  {
    slug: "how-much-vacation-time-do-you-get-in-a-lifetime",
    topic: "People & culture",
    title: "How much vacation time do you get in a lifetime?",
    date: "2026-08-14",
    readingTime: "3 min",
    excerpt:
      "An American career yields roughly 645 days of paid vacation against 80,000 hours of work, and around half of workers never use everything they are owed. It is the one category here where people consume less time than they are entitled to.",
  },
  {
    slug: "how-much-time-do-parents-spend-with-their-children",
    topic: "People & culture",
    title: "How much time do parents spend with their children?",
    date: "2026-08-11",
    readingTime: "3 min",
    excerpt:
      "Parents today spend more hours with their children than parents did in the 1960s, despite working far more. There are 940 Saturdays between birth and a child's eighteenth birthday, and most of them are spent before the child turns ten.",
  },
  {
    slug: "how-much-time-do-you-spend-with-your-friends",
    topic: "People & culture",
    title: "How much time do you spend with your friends?",
    date: "2026-08-08",
    readingTime: "3 min",
    excerpt:
      "Time with friends peaks in the late teens at over two hours a day and falls to twenty minutes by the late thirties. Research puts a new close friendship at around 200 hours, which is why adult friendship is a problem of arithmetic rather than effort.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-in-school",
    topic: "Work & school",
    title: "How much of your life do you spend in school?",
    date: "2026-08-05",
    readingTime: "3 min",
    excerpt:
      "Thirteen years of American schooling comes to roughly 15,200 hours in the building, or about two and a half waking years. It is a modest figure next to a career, and it largely decides what that career will be.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-driving",
    topic: "Getting around",
    title: "How much of your life do you spend driving?",
    date: "2026-08-02",
    readingTime: "3 min",
    excerpt:
      "The AAA Foundation found the average American driver spends about 51 minutes a day behind the wheel across all trips, not just the commute. Over a driving life that comes to more than three waking years, and it is the only large total here with a plausible expiry date.",
  },
  {
    slug: "how-much-time-do-you-have-left-with-your-parents",
    topic: "People & culture",
    title: "How much time do you have left with your parents?",
    date: "2026-07-30",
    readingTime: "3 min",
    excerpt:
      "Time-use data shows the hours spent with parents collapse around the age people leave home. For an adult who visits twice a year, what remains is under 70 waking days — and it is the one total in this journal that responds quickly to a single decision.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-in-the-shower",
    topic: "Home & body",
    title: "How much of your life do you spend in the shower?",
    date: "2026-07-27",
    readingTime: "3 min",
    excerpt:
      "The average shower runs about eight minutes, once a day — roughly seven months of waking time and 400,000 gallons of water over a lifetime. The number is small, but the shower has quietly become the last part of the day without a screen.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-eating",
    topic: "Home & body",
    title: "How much of your life do you spend eating?",
    date: "2026-07-24",
    readingTime: "3 min",
    excerpt:
      "The average person spends a little over an hour a day eating and drinking as a focused activity. Over a lifetime that comes to around four and a half waking years at the table — and unlike most entries here, the honest advice is not to trim it.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-sitting",
    topic: "Home & body",
    title: "How much of your life do you spend sitting?",
    date: "2026-07-21",
    readingTime: "3 min",
    excerpt:
      "The average adult sits for around nine hours of every waking day. Over an adult lifetime that comes to more than 30 waking years in a chair — the largest number in this series, because the posture runs underneath work, meals, commuting, and screens all at once.",
  },
  {
    slug: "how-much-time-do-you-spend-grocery-shopping",
    topic: "Home & body",
    title: "How much time do you spend grocery shopping?",
    date: "2026-07-18",
    readingTime: "3 min",
    excerpt:
      "The average American grocery trip takes about 43 minutes, plus a weekly top-up run. Over a lifetime, including driving time, that adds up to a full waking year spent keeping a kitchen stocked — a task online delivery has barely touched.",
  },
  {
    slug: "how-much-time-does-the-average-person-spend-on-social-media",
    topic: "Screens",
    title: "How much time does the average person spend on social media?",
    date: "2026-07-15",
    readingTime: "3 min",
    excerpt:
      "The average user spends 2 hours and 23 minutes a day across all platforms combined. Over 50 years of adult use that adds up to roughly seven and a half waking years, assembled from four or five habits that each felt small enough to keep.",
  },
  {
    slug: "how-much-time-do-you-spend-on-household-chores",
    topic: "Home & body",
    title: "How much time do you spend on household chores?",
    date: "2026-07-13",
    readingTime: "3 min",
    excerpt:
      "The Bureau of Labor Statistics puts household activities at around two hours a day for the average American. Over a 60-year adult life that is more than seven and a half waking years — and the gap between how much men and women spend on it has narrowed but not closed.",
  },
  {
    slug: "how-many-days-are-in-a-lifetime",
    topic: "Big picture",
    title: "How many days are in a lifetime?",
    date: "2026-07-10",
    readingTime: "3 min",
    excerpt:
      "An average life contains about 28,900 days. Around 6,600 belong to childhood, sleep removes the equivalent of 9,600 more, and a 79-year life holds roughly 4,100 Saturdays. Measured in days rather than years, a lifetime becomes a number you can actually hold in your head.",
  },
  {
    slug: "how-much-time-do-you-spend-texting",
    topic: "Screens",
    title: "How much time do you spend texting?",
    date: "2026-07-08",
    readingTime: "3 min",
    excerpt:
      "Americans send and receive an average of around 94 texts a day. At roughly 30 seconds of attention per message, that adds up to nearly 40 minutes daily and more than two and a half waking years across a lifetime, before counting the cost of the interruptions.",
  },
  {
    slug: "how-much-time-do-you-spend-getting-ready",
    topic: "Home & body",
    title: "How much time do you spend getting ready in the morning?",
    date: "2026-07-03",
    readingTime: "3 min",
    excerpt:
      "The Bureau of Labor Statistics puts grooming — showering, dressing, hair, personal care — at around 45 minutes a day. Over a full life that is nearly four waking years, and it can double for anyone with a more involved routine.",
  },
  {
    slug: "how-much-time-do-you-spend-stuck-in-traffic",
    topic: "Getting around",
    title: "How much time do you spend stuck in traffic?",
    date: "2026-06-30",
    readingTime: "3 min",
    excerpt:
      "INRIX found the average US driver lost 43 hours to congestion in 2024, on top of the baseline commute itself. In the worst cities, the figure exceeds 100 hours a year. Over a 40-year driving career, that is more than two-thirds of a waking year spent purely on delay.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-exercising",
    topic: "Home & body",
    title: "How much of your life do you spend exercising?",
    date: "2026-06-27",
    readingTime: "3 min",
    excerpt:
      "Americans average 17 minutes of intentional exercise per day. Over a lifetime that adds up to just over a year of waking time, a small fraction of what goes to television.",
  },
  {
    slug: "how-much-time-do-you-spend-waiting",
    topic: "Waiting",
    title: "How much time do you spend waiting in a lifetime?",
    date: "2026-06-26",
    readingTime: "3 min",
    excerpt:
      "Americans spend an estimated 37 minutes a day in passive waiting — checkout lines, hold music, waiting rooms, traffic lights. Over 60 years of adult life that adds up to more than two waking years spent doing nothing by requirement.",
  },
  {
    slug: "how-much-time-do-you-spend-watching-sports",
    topic: "People & culture",
    title: "How much time do you spend watching sports?",
    date: "2026-06-25",
    readingTime: "3 min",
    excerpt:
      "Nielsen found Americans spend an average of 3.5 hours a week watching live sports. For dedicated fans following multiple leagues the annual total can reach 370 hours. Over 50 years that comes to more than three waking years spent watching other people compete.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-on-your-laptop",
    topic: "Screens",
    title: "How much of your life do you spend on your laptop?",
    date: "2026-06-23",
    readingTime: "3 min",
    excerpt:
      "Between work and personal use, most adults spend five to six hours a day in front of a laptop screen. Over a 40-year career and adult life, the combined total approaches 40 waking years — making the laptop the primary location where most of adult life actually happens.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-on-facebook",
    topic: "Screens",
    title: "How much of your life do you spend on Facebook?",
    date: "2026-06-20",
    readingTime: "3 min",
    excerpt:
      "Facebook has 3 billion monthly active users and the average session runs around 33 minutes a day. Over 15 years of regular use the total approaches six months of waking time — accumulated in portions small enough that they never felt like a meaningful investment.",
  },
  {
    slug: "how-much-time-do-you-spend-reading-books",
    topic: "People & culture",
    title: "How much time do you spend reading books in a lifetime?",
    date: "2026-06-17",
    readingTime: "3 min",
    excerpt:
      "The Bureau of Labor Statistics found Americans spend an average of 17 minutes a day reading for pleasure. Over 60 years of adult life that adds up to just over a year of waking time — less than most people assume, and far less than the hours that went to screens instead.",
  },
  {
    slug: "how-much-time-do-you-spend-on-twitter-x",
    topic: "Screens",
    title: "How much time do you spend on Twitter / X?",
    date: "2026-06-15",
    readingTime: "3 min",
    excerpt:
      "The average active user spends around 30 minutes a day on Twitter / X. Over a decade of use that adds up to more than 75 waking days spent reading posts that mostly disappear within hours of being written.",
  },
  {
    slug: "how-much-time-do-you-spend-listening-to-music",
    topic: "People & culture",
    title: "How much time do you spend listening to music?",
    date: "2026-06-12",
    readingTime: "3 min",
    excerpt:
      "Nielsen found Americans spend around 32 hours a month listening to music across all platforms. Over a 60-year listening life that adds up to nearly four waking years — more than most people accumulate on any single social media platform.",
  },
  {
    slug: "how-many-hours-are-in-a-lifetime",
    topic: "Big picture",
    title: "How many hours are in a lifetime?",
    date: "2026-06-10",
    readingTime: "3 min",
    excerpt:
      "A human life contains around 692,000 hours in total. Subtract sleep and you have roughly 461,000 waking hours. After work, childhood, and daily maintenance, the truly discretionary portion is somewhere between 150,000 and 175,000 hours — about five hours a day across an adult life.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-playing-video-games",
    topic: "Screens",
    title: "How much of your life do you spend playing video games?",
    date: "2026-06-03",
    readingTime: "3 min",
    excerpt:
      "There are over three billion active gamers worldwide. The average player logs 7 to 8 hours a week. Over 40 years of regular gaming that comes to just under ten waking years — a number most casual gamers find hard to believe until they run it.",
  },
  {
    slug: "how-much-time-do-you-spend-on-linkedin",
    topic: "Screens",
    title: "How much time do you spend on LinkedIn?",
    date: "2026-05-27",
    readingTime: "3 min",
    excerpt:
      "LinkedIn has over a billion members but most use it in short bursts — a few minutes a week when employed, hours a day when job hunting. The split between those two groups explains why the averages are so misleading.",
  },
  {
    slug: "how-much-time-do-you-spend-on-dating-apps",
    topic: "Screens",
    title: "How much time do you spend on dating apps?",
    date: "2026-05-20",
    readingTime: "3 min",
    excerpt:
      "Tinder has 75 million monthly active users. The average active user spends 30 to 90 minutes a day swiping and messaging. Over two to three years, the total reaches hundreds of hours — most of it spent on conversations that never leave the app.",
  },
  {
    slug: "how-much-time-do-you-spend-using-ai",
    topic: "Screens",
    title: "How much time do you spend using AI?",
    date: "2026-05-14",
    readingTime: "3 min",
    excerpt:
      "OpenAI reported 200 million weekly active users in 2024, a figure that doubled in under a year. Regular users spend between 30 and 90 minutes a day across AI tools. The technology was introduced as a time-saving tool. For many it has become a place where time goes.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-in-meetings",
    topic: "Work & school",
    title: "How much of your life do you spend in meetings?",
    date: "2026-05-13",
    readingTime: "3 min",
    excerpt:
      "Microsoft's Work Trend Index put it at 57 percent of the working week spent in meetings and communication. At three hours per working day over a 40-year career, the total comes to just under two waking years spent in conference rooms and video calls.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-commuting",
    topic: "Getting around",
    title: "How much of your life do you spend commuting?",
    date: "2026-05-12",
    readingTime: "3 min",
    excerpt:
      "The US Census puts the average one-way commute at 27.6 minutes. Round trip, five days a week, 48 weeks a year: that is 220 hours annually. Over a 40-year career, the total reaches one and a half waking years spent in transit.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-reading-news",
    topic: "Screens",
    title: "How much of your life do you spend reading news?",
    date: "2026-05-08",
    readingTime: "3 min",
    excerpt:
      "The average person spends an hour a day with the news. Over 40 years that is two and a half waking years. Studies find people remember about 20 percent of what they read. The math raises a question about what all that time is actually producing.",
  },
  {
    slug: "how-much-time-do-you-spend-shopping-online",
    topic: "Home & body",
    title: "How much time do you spend shopping online?",
    date: "2026-05-06",
    readingTime: "3 min",
    excerpt:
      "The average online shopper spends five hours a week browsing and buying. Over a lifetime of peak consumer activity that adds up to a year and a half of waking time. Most sessions do not end in a purchase.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-cooking",
    topic: "Home & body",
    title: "How much of your life do you spend cooking?",
    date: "2026-04-30",
    readingTime: "3 min",
    excerpt:
      "The average person spends about 40 minutes a day cooking. Over a lifetime that is two and a half waking years in the kitchen. It is one of the few large time categories that actually produces something.",
  },
  {
    slug: "how-much-time-does-the-average-person-spend-on-email",
    topic: "Work & school",
    title: "How much time does the average person spend on email?",
    date: "2026-04-23",
    readingTime: "3 min",
    excerpt:
      "McKinsey put it at 28 percent of the workweek. Adobe found people self-reporting three hours a day. Either way, across a full career the total approaches five waking years spent in an inbox.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-working",
    topic: "Work & school",
    title: "How much of your life do you spend working?",
    date: "2026-04-16",
    readingTime: "3 min",
    excerpt:
      "The standard answer is 40 hours a week. Over a full career that becomes 80,000 hours. In waking years, it is somewhere between 17 and 20 years of your life spent on work and everything that surrounds it.",
  },
  {
    slug: "how-much-time-does-the-average-person-spend-watching-netflix",
    topic: "Screens",
    title: "How much time does the average person spend watching Netflix?",
    date: "2026-04-10",
    readingTime: "3 min",
    excerpt:
      "Netflix subscribers watch an average of two hours a day. That is 45 waking days per year. Over a lifetime it becomes more than seven years of conscious time spent on a single streaming platform.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-on-tiktok",
    topic: "Screens",
    title: "How much of your life do you spend on TikTok?",
    date: "2026-04-03",
    readingTime: "3 min",
    excerpt:
      "The average US user spends 54 minutes a day on TikTok. Over a lifetime of use that comes to roughly two waking years. The app is the first major platform built around an algorithm rather than people you chose to follow.",
  },
  {
    slug: "how-much-time-do-you-spend-on-your-phone",
    topic: "Screens",
    title: "How much time do you spend on your phone per day?",
    date: "2026-03-27",
    readingTime: "3 min",
    excerpt:
      "The average is close to four hours a day. Most people guess around two. Across a lifetime of smartphone use, the total comes to roughly 15 waking years spent looking at a screen.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-sleeping",
    topic: "Home & body",
    title: "How much of your life do you spend sleeping?",
    date: "2026-03-20",
    readingTime: "3 min",
    excerpt:
      "About a third. Over a 79-year life that comes to 25 years spent unconscious. The number bothers most people, and the reason it bothers them says something worth examining.",
  },
  {
    slug: "how-much-time-do-you-spend-on-youtube",
    topic: "Screens",
    title: "How much time do you spend on YouTube?",
    date: "2026-03-13",
    readingTime: "3 min",
    excerpt:
      "Regular users spend around 45 minutes a day on YouTube. Over 40 years that is two waking years. The recommendation algorithm drives 70 percent of total watch time, and it is optimised to extend sessions past the point where you would have stopped.",
  },
  {
    slug: "how-much-of-your-life-do-you-spend-on-instagram",
    topic: "Screens",
    title: "How much of your life do you spend on Instagram?",
    date: "2026-03-06",
    readingTime: "3 min",
    excerpt:
      "The average person checks Instagram 20 to 30 times a day. Each session feels short. Over ten years, the total approaches 75 days. Over a lifetime of use, it gets closer to six months.",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-10-30" -> "Oct 30, 2026", the same on the server and in the browser. */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

const POPULAR = ["phone", "sleep", "work", "commute", "social media", "parents"];
const EMPTY_TRY = ["sleep", "phone", "work"];

const plural = (n: number) => `${n} article${n === 1 ? "" : "s"}`;
const tokens = (q: string) =>
  q
    .toLowerCase()
    .replace(/[“”"]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const NEWEST_FIRST = [...articles].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
const HAYSTACK = new Map(
  NEWEST_FIRST.map((a) => [a.slug, `${a.title} ${a.excerpt} ${a.topic}`.toLowerCase()]),
);
const matches = (a: Article, toks: string[]) => {
  const h = HAYSTACK.get(a.slug) ?? "";
  return toks.every((t) => h.includes(t));
};

/** Merged [start, end) ranges of every search word in a text. */
function ranges(text: string, toks: string[]) {
  const lower = text.toLowerCase();
  const found: [number, number][] = [];
  for (const t of toks) {
    let i = 0;
    while ((i = lower.indexOf(t, i)) > -1) {
      found.push([i, i + t.length]);
      i += t.length;
    }
  }
  found.sort((x, y) => x[0] - y[0]);
  const merged: [number, number][] = [];
  for (const r of found) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  }
  return merged;
}

function Highlight({ text, toks }: { text: string; toks: string[] }) {
  if (!toks.length) return <>{text}</>;
  const parts: ReactNode[] = [];
  let at = 0;
  for (const [s, e] of ranges(text, toks)) {
    if (s > at) parts.push(text.slice(at, s));
    parts.push(<mark key={s}>{text.slice(s, e)}</mark>);
    at = e;
  }
  parts.push(text.slice(at));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}

/** When the first match sits past the three visible lines, start the excerpt near it. */
function snip(text: string, toks: string[]) {
  if (!toks.length) return text;
  const lower = text.toLowerCase();
  let first = -1;
  for (const t of toks) {
    const i = lower.indexOf(t);
    if (i > -1 && (first < 0 || i < first)) first = i;
  }
  if (first < 78) return text;
  let s = text.lastIndexOf(". ", first);
  s = s > -1 && first - s < 64 ? s + 2 : text.lastIndexOf(" ", first - 26) + 1;
  return "…" + text.slice(s);
}

function Card({ article, toks }: { article: Article; toks: string[] }) {
  const h = HEADLINES[article.slug];
  const approx = h?.value.startsWith("≈");
  return (
    <li>
      <Link to={`/journal/${article.slug}` as "/journal"} className="jx-card">
        {h && (
          <p className="jx-num">
            <span className="jx-v">
              {approx && <span className="jx-ap">≈</span>}
              {approx ? h.value.slice(1) : h.value}
            </span>
            <span className="jx-u">{h.unit}</span>
          </p>
        )}
        <h2 className="jx-t">
          <span className="jx-tt">
            <Highlight text={article.title} toks={toks} />
          </span>
        </h2>
        <p className="jx-x">
          <Highlight text={snip(article.excerpt, toks)} toks={toks} />
        </p>
        <p className="jx-m">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span>
            <Highlight text={article.topic} toks={toks} />
          </span>
        </p>
      </Link>
    </li>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="7" cy="7" r="5.25" />
      <path d="M11 11l3.75 3.75" />
    </svg>
  );
}

function Journal() {
  const total = NEWEST_FIRST.length;
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<Topic | "">("");
  const [stuck, setStuck] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [fade, setFade] = useState({ left: false, right: false });
  const [changed, setChanged] = useState(0);

  const headerRef = useRef<HTMLElement>(null);
  const ctlRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const headerHeight = useRef(0);
  const barHeight = useRef(0);

  const filteredRef = useRef(false);

  const toks = useMemo(() => tokens(q), [q]);
  const base = useMemo(
    () => (toks.length ? NEWEST_FIRST.filter((a) => matches(a, toks)) : NEWEST_FIRST),
    [toks],
  );
  const perTopic = useMemo(() => {
    const n: Record<string, number> = {};
    for (const a of base) n[a.topic] = (n[a.topic] ?? 0) + 1;
    return n;
  }, [base]);
  const list = topic ? base.filter((a) => a.topic === topic) : base;
  const filtered = toks.length > 0 || topic !== "";
  filteredRef.current = filtered;
  const popular = useMemo(() => POPULAR.filter((w) => NEWEST_FIRST.some((a) => matches(a, tokens(w)))), []);

  // Fade whichever edge of the chip row still hides chips.
  const measureChips = useCallback(() => {
    const el = chipsRef.current;
    if (!el) return;
    const { scrollWidth: sw, clientWidth: cw, scrollLeft: sl } = el;
    setFade((f) => {
      const next = { left: sl > 2, right: sw > cw + 1 && sl + cw < sw - 2 };
      return f.left === next.left && f.right === next.right ? f : next;
    });
  }, []);

  // A change of filter while the bar is stuck brings the top of the grid back into view.
  const toGrid = useCallback(() => {
    const grid = gridRef.current;
    const bar = ctlRef.current;
    if (!grid || !bar || !headerRef.current?.classList.contains("jx-stuck")) return;
    const y = grid.getBoundingClientRect().top + window.scrollY - (bar.offsetHeight + 16);
    if (y < window.scrollY) window.scrollTo(0, y);
  }, []);

  const search = (value: string) => {
    setQ(value);
    setChanged((c) => c + 1);
  };
  const pickTopic = (t: Topic | "") => {
    setTopic((cur) => (t && t === cur ? "" : t));
    setChanged((c) => c + 1);
  };
  const clearAll = () => {
    setQ("");
    setTopic("");
    setChanged((c) => c + 1);
  };

  useEffect(() => {
    if (changed) toGrid();
    measureChips();
  }, [changed, toGrid, measureChips]);

  // The search and chips lift into a slim bar once the header has scrolled away.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const hd = headerRef.current;
      if (!hd) return;
      const isStuck = hd.classList.contains("jx-stuck");
      if (!isStuck) headerHeight.current = hd.offsetHeight;
      const threshold = barHeight.current || (window.innerWidth <= 640 ? 98 : 62);
      setStuck(hd.getBoundingClientRect().bottom <= threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const onResize = () => {
      setStuck(false);
      barHeight.current = 0;
      onScroll();
      measureChips();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(measureChips);
    check();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [measureChips]);

  useLayoutEffect(() => {
    const hd = headerRef.current;
    if (!hd) return;
    if (stuck) {
      hd.style.height = `${headerHeight.current}px`;
      barHeight.current = ctlRef.current?.offsetHeight ?? 0;
    } else hd.style.height = "";
    measureChips();
  }, [stuck, measureChips]);

  // "/" focuses the search; Escape clears the filters when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement as HTMLElement | null;
      const typing =
        !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      } else if (e.key === "Escape" && !typing && filteredRef.current) clearAll();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const placeholder =
    narrow || stuck
      ? filtered || stuck
        ? `Search ${total} articles…`
        : `Search ${total} articles: phone, sleep…`
      : filtered
        ? `Search ${total} articles: phone, sleep…`
        : `Search ${total} articles: phone, sleep, waiting…`;

  const emptyQuery = q.trim();

  return (
    <div className="jx mx-auto max-w-6xl px-6 pb-4 pt-2">
      <PageSEO
        title="Journal — how much time habits actually cost"
        description="A running series that takes one habit at a time — phone use, sleep, work, commuting, social media — and runs the lifetime math. Real sources, waking-year totals, and what the numbers actually mean."
      />

      <header ref={headerRef} className={`jx-hd${stuck ? " jx-stuck" : ""}`}>
        <div className="jx-ttl">
          <p className="jx-lbl">Journal</p>
          <h1>The long calculation.</h1>
          <p className="jx-dek">
            {total} articles on where the hours go, with the sources and the lifetime arithmetic.
          </p>
        </div>
        <div ref={ctlRef} className="jx-ctl">
          <div className="jx-srch" role="search">
            <label className="sr-only" htmlFor="jx-q">
              Search the journal
            </label>
            <div className={`jx-box${q ? " jx-has-q" : ""}${filtered ? " jx-filtered" : ""}`}>
              <SearchIcon />
              <input
                ref={inputRef}
                id="jx-q"
                type="search"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                placeholder={placeholder}
                value={q}
                onChange={(e) => search(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  e.preventDefault();
                  if (q) search("");
                  else e.currentTarget.blur();
                }}
              />
              <span className="jx-cnt" aria-live="polite">
                {plural(list.length)}
              </span>
              <button
                type="button"
                className="jx-clr"
                aria-label="Clear search"
                onClick={() => {
                  search("");
                  inputRef.current?.focus();
                }}
              >
                ×
              </button>
              <kbd className="jx-key" title="Press / to search">
                /
              </kbd>
            </div>
            <p className="jx-try">
              <span className="jx-lbl">Try</span>
              {popular.map((w) => (
                <button
                  key={w}
                  type="button"
                  className={`jx-sug${q.trim().toLowerCase() === w ? " jx-on" : ""}`}
                  onClick={() => search(w)}
                >
                  {w}
                </button>
              ))}
            </p>
          </div>
          <div
            ref={chipsRef}
            className={`jx-chips${fade.left ? " jx-fl" : ""}${fade.right ? " jx-fr" : ""}`}
            role="group"
            aria-label="Filter by topic"
            onScroll={measureChips}
          >
            {(["", ...TOPICS] as const).map((t) => {
              const n = t ? (perTopic[t] ?? 0) : base.length;
              const on = t === topic;
              return (
                <button
                  key={t || "all"}
                  type="button"
                  className={`jx-chip${n === 0 && !on ? " jx-zero" : ""}`}
                  aria-pressed={on}
                  onClick={(e) => {
                    pickTopic(t);
                    const row = chipsRef.current;
                    if (row && row.scrollWidth > row.clientWidth)
                      e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                  }}
                >
                  {t || "All"} <span className="jx-n">{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <ol
        ref={gridRef}
        key={changed ? `${topic}|${q}` : "all"}
        className={`jx-grid${changed ? " jx-anim" : ""}`}
        aria-label="Articles, newest first"
      >
        {list.map((a) => (
          <Card key={a.slug} article={a} toks={toks} />
        ))}
      </ol>

      {list.length === 0 && (
        <div className="jx-empty">
          {base.length && topic ? (
            <>
              <p>
                No articles match &ldquo;{emptyQuery}&rdquo; in {topic}.
              </p>
              <p>
                <button type="button" className="jx-sug" onClick={() => pickTopic("")}>
                  Show the {plural(base.length)} in every topic
                </button>
              </p>
            </>
          ) : (
            <>
              <p>
                No articles match &ldquo;{emptyQuery}&rdquo;. Try{" "}
                {EMPTY_TRY.map((w, i) => (
                  <Fragment key={w}>
                    {i === EMPTY_TRY.length - 1 ? " or " : i > 0 ? ", " : ""}
                    <button type="button" className="jx-sug" onClick={() => search(w)}>
                      {w}
                    </button>
                  </Fragment>
                ))}
                .
              </p>
              <p>Search looks through titles, summaries and topics.</p>
            </>
          )}
        </div>
      )}

      <div className="jx-end">
        <p className="jx-lbl">
          {filtered
            ? `${list.length} of ${total} articles shown`
            : `All ${total} articles · first published ${formatDate(NEWEST_FIRST[total - 1].date)}`}
        </p>
        <button
          type="button"
          className="jx-lnk"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>
      </div>

      <aside className="jx-about" aria-label="About the journal">
        <p className="jx-lbl">About the journal</p>
        <p className="jx-txt">
          Each piece takes a single habit and runs it through the same math as the Hourglass
          calculator: hours a day, multiplied across a lifetime, converted into waking days and
          years. The sources are named and the numbers are shown in full. The aim is not to judge a
          habit, only to show what the hours add up to.
        </p>
        <Link to="/calculator" className="jx-lnk jx-go">
          Open the calculator →
        </Link>
      </aside>
    </div>
  );
}
