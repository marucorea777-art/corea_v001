import { useMemo, useState } from "react";
import { ArrowRight, CreditCard, Languages, Map, PhoneCall, Plane, TrainFront } from "lucide-react";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, koreaToday } from "../lib/season";
import { img } from "../lib/images";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import { trackGA4Event } from "../services/ga4";
import FestivalCard from "./FestivalCard";
import Photo from "./Photo";
import { FAQS } from "./FaqView";

const STEPS = [
  { icon: Plane, title: "Clear entry", text: "Check whether you need a visa or K-ETA, and fill in your arrival card." },
  { icon: CreditCard, title: "Pay", text: "Cards work almost everywhere. Keep a little cash for markets and transit top-ups." },
  { icon: TrainFront, title: "Get around", text: "One T-money card covers subways and buses across the country." },
  { icon: Map, title: "Find your way", text: "Use Naver Map or KakaoMap for walking and driving directions." },
  { icon: PhoneCall, title: "Get help", text: "Call 1330 for travel help in English, Japanese or Chinese, day or night." },
];

const EXPLORE = [
  { page: "culture", image: "hansik_feast", title: "Eat like a local", text: "Kimchi, bibimbap, tteokbokki and how to order them." },
  { page: "heritage", image: "gyeongbokgung", title: "Walk the royal palaces", text: "Five palaces in Seoul. Wear hanbok and general entry is free." },
  { page: "places", image: "haedong_temple", title: "Go beyond Seoul", text: "Day plans for Busan, Gyeongju and Jeju." },
] as const;

export default function HomeView() {
  const { language, t } = useTranslation();
  const [month, setMonth] = useState<number | null>(null);
  const today = koreaToday();

  const festivals = useMemo(() => {
    const sorted = [...FESTIVALS].sort((a, b) => byUpcoming(today)(SCHEDULE[a.id], SCHEDULE[b.id]));
    return month ? sorted.filter((f) => SCHEDULE[f.id].months.includes(month)) : sorted.slice(0, 6);
  }, [month, today]);

  const monthName = (m: number, style: "short" | "long") =>
    new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : language, { month: style, timeZone: "UTC" }).format(new Date(Date.UTC(2027, m - 1, 1)));

  const pickMonth = (m: number | null) => {
    setMonth(m);
    if (m) trackGA4Event("pick_month", { month: m });
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full px-4 text-sm font-semibold transition-colors cursor-pointer ${active ? "bg-amber-300 text-stone-950" : "bg-white/15 text-white hover:bg-white/30"}`;

  return (
    <div className="space-y-16 md:space-y-20">
      <section className="relative isolate overflow-hidden rounded-3xl bg-stone-950 text-white">
        <div className="absolute inset-0 -z-10">
          <Photo src={img("seoul_lantern_festival")} alt="" sizes="100vw" eager />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-stone-950/30" />
        </div>
        <div className="max-w-2xl space-y-6 p-6 py-12 md:p-12 md:py-20">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">{t("When are you visiting Korea?")}</h1>
          <p className="max-w-xl text-lg text-stone-200">{t("Pick a month to see which festivals are on, where they are and how to get there without a car.")}</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Choose a month")}>
            <button type="button" aria-pressed={month === null} onClick={() => pickMonth(null)} className={chip(month === null)}>{t("Coming up")}</button>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <button key={m} type="button" aria-pressed={month === m} onClick={() => pickMonth(m)} className={chip(month === m)}>{monthName(m, "short")}</button>
            ))}
          </div>
        </div>
      </section>

      <section aria-live="polite" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-stone-900 md:text-3xl">
            {month ? `${t("Festivals by month")}: ${monthName(month, "long")}` : t("On now and coming up")}
          </h2>
          <PageLink page="festivals" className="inline-flex min-h-11 items-center gap-1 font-semibold text-stone-900 underline underline-offset-4">
            {t("See all 27 festivals")}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PageLink>
        </div>
        {festivals.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {festivals.map((f) => <FestivalCard key={f.id} festival={f} today={today} />)}
          </div>
        ) : (
          <p className="rounded-2xl bg-white p-8 text-stone-600">{t("We have no festival listed for this month yet. Try the month before or after.")}</p>
        )}
      </section>

      <section className="rounded-3xl bg-teal-950 p-6 text-white md:p-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{t("First time in Korea?")}</h2>
          <PageLink page="travel" className="inline-flex min-h-11 items-center gap-1 font-semibold text-amber-300 underline underline-offset-4">
            {t("Open the arrival guide")}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PageLink>
        </div>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="space-y-2">
              <Icon className="h-6 w-6 text-amber-300" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold">{t(title)}</h3>
              <p className="text-sm leading-relaxed text-teal-50">{t(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-stone-900 md:text-3xl">{t("Find what you love")}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {EXPLORE.map((item) => (
            <PageLink key={item.page} page={item.page} className="group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-stone-900 p-6 text-white">
              <div className="absolute inset-0 -z-10">
                <Photo src={img(item.image)} alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent" />
              </div>
              <h3 className="font-display text-xl font-bold group-hover:underline">{t(item.title)}</h3>
              <p className="mt-1 text-sm text-stone-200">{t(item.text)}</p>
            </PageLink>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-stone-900 md:text-3xl">{t("Questions travellers ask")}</h2>
          <PageLink page="qna" className="inline-flex min-h-11 items-center gap-1 font-semibold text-stone-900 underline underline-offset-4">
            {t("Read all answers")}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PageLink>
        </div>
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {FAQS.slice(0, 4).map((faq) => (
            <details key={faq.q} className="py-4">
              <summary className="cursor-pointer text-lg font-semibold text-stone-900">{t(faq.q)}</summary>
              <p className="mt-2 leading-relaxed text-stone-700">{t(faq.a)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start gap-4 rounded-3xl bg-amber-100 p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex gap-4">
          <Languages className="mt-1 h-7 w-7 shrink-0 text-amber-800" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-bold text-stone-900">{t("Send a friend a Korean word")}</h2>
            <p className="mt-1 text-stone-700">{t("Pick a word like jeong (정), add a name and make a Hangul card.")}</p>
          </div>
        </div>
        <PageLink page="culture" className="inline-flex min-h-11 items-center rounded-full bg-stone-900 px-6 font-semibold text-white hover:bg-stone-700">{t("Make a card")}</PageLink>
      </section>
    </div>
  );
}
