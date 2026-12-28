import { useMemo, useState } from "react";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, koreaToday } from "../lib/season";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import { trackGA4Event } from "../services/ga4";
import Timetable from "./FestivalRow";
import { FAQS } from "./FaqView";
import { DOKDO_STORY } from "./DokdoView";
import { linkClass } from "./ui";

const STEPS = [
  ["Clear entry", "Check whether you need a visa or K-ETA, and fill in your arrival card."],
  ["Pay", "Cards work almost everywhere. Keep a little cash for markets and transit top-ups."],
  ["Get around", "One T-money card covers subways and buses across the country."],
  ["Find your way", "Use Naver Map or KakaoMap for walking and driving directions."],
  ["Get help", "Call 1330 for travel help in English, Japanese or Chinese, day or night."],
];

const EXPLORE = [
  ["culture", "Eat like a local", "Kimchi, bibimbap, tteokbokki and how to order them."],
  ["heritage", "Walk the royal palaces", "Five palaces in Seoul. Wear hanbok and general entry is free."],
  ["places", "Go beyond Seoul", "Day plans for Busan, Gyeongju and Jeju."],
] as const;

/** The year as a subway line: twelve numbered stops. */
function YearLine({ month, onPick }: { month: number | null; onPick: (m: number | null) => void }) {
  const { language, t } = useTranslation();
  const name = new Intl.DateTimeFormat([language === "zh" ? "zh-CN" : language, "en"], { month: "short", timeZone: "UTC" });
  return (
    <div role="group" aria-label={t("Choose a month")} className="grid grid-cols-6 gap-y-5 lg:grid-cols-12">
      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
        <button key={m} type="button" aria-pressed={month === m} onClick={() => onPick(month === m ? null : m)} className="group relative flex cursor-pointer flex-col items-center gap-2 font-bold">
          <span aria-hidden="true" className="absolute inset-x-0 top-[1.375rem] h-2 bg-ink" />
          <span aria-hidden="true" className={`relative flex h-13 w-13 items-center justify-center rounded-full border-[6px] border-ink text-lg font-black ${month === m ? "bg-ink text-signal" : "bg-white group-hover:bg-signal"}`}>{m}</span>
          <span className={month === m ? "underline decoration-4 underline-offset-4" : ""}>{name.format(new Date(Date.UTC(2027, m - 1, 1)))}</span>
        </button>
      ))}
    </div>
  );
}

export default function HomeView() {
  const { language, t } = useTranslation();
  const [month, setMonth] = useState<number | null>(null);
  const today = koreaToday();

  const festivals = useMemo(() => {
    const sorted = [...FESTIVALS].sort((a, b) => byUpcoming(today)(SCHEDULE[a.id], SCHEDULE[b.id]));
    return month ? sorted.filter((f) => SCHEDULE[f.id].months.includes(month)) : sorted.slice(0, 6);
  }, [month, today]);

  const longMonth = month && new Intl.DateTimeFormat([language === "zh" ? "zh-CN" : language, "en"], { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2027, month - 1, 1)));

  const pickMonth = (m: number | null) => {
    setMonth(m);
    if (m) trackGA4Event("pick_month", { month: m });
  };

  return (
    <div className="space-y-20 md:space-y-28">
      <section className="full-bleed -mt-8 bg-signal pb-10 pt-12 md:-mt-12 md:pb-14 md:pt-20">
        <h1 className="max-w-4xl text-5xl font-black leading-[1.05] md:text-7xl">{t("When are you visiting Korea?")}</h1>
        <p className="mb-10 mt-5 max-w-xl text-lg md:mb-14 md:text-xl">{t("Pick a month to see which festivals are on, where they are and how to get there without a car.")}</p>
        <YearLine month={month} onPick={pickMonth} />
      </section>

      <section aria-live="polite" className="!mt-12">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className="text-2xl font-black md:text-4xl">{longMonth ? `${t("Festivals by month")}: ${longMonth}` : t("On now and coming up")}</h2>
          <PageLink page="festivals" className={linkClass}>{t("See all 27 festivals")}</PageLink>
        </div>
        {festivals.length ? <Timetable festivals={festivals} today={today} /> : (
          <p className="border-t-2 border-ink py-6 text-lg">{t("We have no festival listed for this month yet. Try the month before or after.")}</p>
        )}
      </section>

      <section className="full-bleed bg-sea py-14 text-white md:py-20">
        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
          <p lang="ko" className="text-8xl font-black leading-none md:text-[11rem]">독도</p>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black md:text-4xl">{t("Dokdo: The Beautiful Island of Korea")}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t(DOKDO_STORY)}</p>
            <PageLink page="dokdo" className="mt-6 inline-flex min-h-12 items-center bg-white px-5 font-bold text-ink hover:bg-signal">{t("How to visit Dokdo")}</PageLink>
          </div>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h2 className="text-2xl font-black md:text-4xl">{t("First time in Korea?")}</h2>
          <PageLink page="travel" className={`${linkClass} mt-3`}>{t("Open the arrival guide")}</PageLink>
        </div>
        <ol className="border-t-2 border-ink">
          {STEPS.map(([title, text]) => (
            <li key={title} className="grid gap-x-8 border-b border-line py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <h3 className="text-lg font-bold">{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y-4 border-ink">
        {EXPLORE.map(([page, title, text]) => (
          <PageLink key={page} page={page} className="grid items-baseline gap-x-8 gap-y-1 border-b border-line py-6 last:border-b-0 hover:bg-signal md:grid-cols-2">
            <span className="text-3xl font-black underline decoration-4 underline-offset-8 md:text-5xl">{t(title)}</span>
            <span className="text-lg">{t(text)}</span>
          </PageLink>
        ))}
      </section>

      <section className="max-w-3xl">
        <h2 className="text-2xl font-black md:text-4xl">{t("Questions travellers ask")}</h2>
        <div className="mt-6 border-t-2 border-ink">
          {FAQS.slice(0, 4).map((faq) => (
            <details key={faq.q} className="border-b border-line py-4">
              <summary className="cursor-pointer text-lg font-bold">{t(faq.q)}</summary>
              <p className="mt-2 leading-relaxed">{t(faq.a)}</p>
            </details>
          ))}
        </div>
        <PageLink page="qna" className={`${linkClass} mt-4`}>{t("Read all answers")}</PageLink>
      </section>
    </div>
  );
}
