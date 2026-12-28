import { useMemo, useState } from "react";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, koreaToday } from "../lib/season";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import { trackGA4Event } from "../services/ga4";
import { creditFor, photo, type PhotoId } from "../lib/images";
import FestivalGallery from "./FestivalRow";
import Photo, { PhotoCredits } from "./Photo";
import { FAQS } from "./FaqView";
import { DOKDO_STORY } from "./DokdoView";
import { buttonClass, linkClass } from "./ui";

const STEPS = [
  ["Clear entry", "Check whether you need a visa or K-ETA, and fill in your arrival card."],
  ["Pay", "Cards work almost everywhere. Keep a little cash for markets and transit top-ups."],
  ["Get around", "One T-money card covers subways and buses across the country."],
  ["Find your way", "Use Naver Map or KakaoMap for walking and driving directions."],
  ["Get help", "Call 1330 for travel help in English, Japanese or Chinese, day or night."],
];

/** Twelve months as plain buttons; a second press clears the choice. */
function MonthPicker({ month, onPick }: { month: number | null; onPick: (m: number | null) => void }) {
  const { language, t } = useTranslation();
  const name = new Intl.DateTimeFormat([language === "zh" ? "zh-CN" : language, "en"], { month: "short", timeZone: "UTC" });
  return (
    <div role="group" aria-label={t("Choose a month")} className="grid grid-cols-6 gap-1 sm:gap-2 lg:grid-cols-12">
      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
        <button key={m} type="button" aria-pressed={month === m} onClick={() => onPick(month === m ? null : m)} className={`min-h-12 min-w-0 cursor-pointer rounded border font-semibold ${month === m ? "border-sea bg-sea text-white" : "border-soft/50 bg-white hover:border-sea hover:text-sea"}`}>
          {name.format(new Date(Date.UTC(2027, m - 1, 1)))}
        </button>
      ))}
    </div>
  );
}

const PLACES: [name: string, city: string, id: PhotoId][] = [
  ["Seongsan Ilchulbong", "Jeju Island", "seongsan"],
  ["Gamcheon Culture Village", "Busan", "gamcheon"],
  ["Cheomseongdae Observatory", "Gyeongju", "cheomseong"],
];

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

  const sectionHead = "text-2xl font-bold tracking-tight md:text-4xl";
  const shown = festivals.filter((f) => creditFor(f.image ?? "")).map((f): [string, string] => [language === "ko" ? f.koreanName : t(f.name), f.image!]);

  return (
    <div className="space-y-20 md:space-y-28">
      <div>
        <section className="full-bleed -mt-8 !px-0 md:-mt-12">
          <Photo src={photo("wolji")} alt={t("Donggung Palace & Wolji Pond")} sizes="100vw" eager className="aspect-[4/3] w-full object-cover object-[50%_20%] sm:aspect-[2/1] lg:aspect-auto lg:h-[min(42rem,calc(100vh-14rem))] lg:min-h-[30rem]" />
        </section>
        <section className="relative bg-white pt-8 lg:-ml-10 lg:-mt-28 lg:max-w-[48rem] lg:pl-10 lg:pr-12 lg:pt-10">
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">{t("When are you visiting Korea?")}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-soft">{t("Pick a month to see which festivals are on, where they are and how to get there without a car.")}</p>
        </section>
        <div className="pt-8"><MonthPicker month={month} onPick={pickMonth} /></div>
      </div>

      <section aria-live="polite" className="!mt-14">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className={sectionHead}>{longMonth ? `${t("Festivals in Korea")}: ${longMonth}` : t("On now and coming up")}</h2>
          <PageLink page="festivals" className={linkClass}>{t("See all 27 festivals")}</PageLink>
        </div>
        {festivals.length ? <FestivalGallery festivals={festivals} today={today} /> : (
          <p className="text-lg">{t("We have no festival listed for this month yet. Try the month before or after.")}</p>
        )}
      </section>

      <section>
        <div className="mb-8 max-w-2xl">
          <h2 className={sectionHead}>{t("Go beyond Seoul")}</h2>
          <p className="mt-2 text-lg text-soft">{t("Day plans for Busan, Gyeongju and Jeju.")}</p>
        </div>
        <div className="grid gap-x-4 gap-y-8 md:grid-cols-4 md:grid-rows-[auto_auto]">
          {PLACES.map(([name, city, id], i) => (
            <PageLink key={id} page="places" className={`group block ${i === 0 ? "md:col-span-4" : "md:col-span-2"}`}>
              <Photo src={photo(id)} alt={t(name)} sizes={i === 0 ? "(min-width: 1280px) 77rem, 100vw" : "(min-width: 768px) 38rem, 100vw"} className={`w-full object-cover ${i === 0 ? "aspect-[4/3] object-[50%_70%] md:aspect-[21/9]" : "aspect-[3/2]"}`} />
              <span className="mt-3 block text-xl font-bold group-hover:underline">{t(name)}</span>
              <span className="block text-soft">{t(city)}</span>
            </PageLink>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Photo src={photo("gyeongbok")} alt={t("Gyeongbokgung")} sizes="(min-width: 1024px) 50rem, 100vw" className="aspect-[3/2] w-full object-cover" />
        <div>
          <h2 className={sectionHead}>{t("Walk the royal palaces")}</h2>
          <p className="mt-3 text-lg leading-relaxed">{t("Five palaces in Seoul. Wear hanbok and general entry is free.")}</p>
          <PageLink page="heritage" className={`${buttonClass} mt-6`}>{t("Palaces")}</PageLink>
        </div>
      </section>

      <section className="full-bleed grid bg-sea !pl-0 !pr-0 text-white lg:grid-cols-2">
        <Photo src={photo("dokdo")} alt={t("Dokdo Island")} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] h-full w-full object-cover" />
        <div className="self-center px-4 py-12 sm:px-6 lg:max-w-[40rem] lg:px-14">
          <h2 className={sectionHead}>{t("Dokdo: The Beautiful Island of Korea")}</h2>
          <p className="mt-4 text-lg leading-relaxed">{t(DOKDO_STORY)}</p>
          <PageLink page="dokdo" className="mt-6 inline-flex min-h-12 items-center rounded bg-white px-5 font-semibold text-ink hover:bg-mist">{t("How to visit Dokdo")}</PageLink>
        </div>
      </section>

      <section className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Photo src={photo("bukchon")} alt={t("Bukchon Hanok Village")} sizes="(min-width: 1024px) 32rem, 100vw" className="aspect-[3/2] w-full object-cover lg:aspect-auto lg:h-full" />
        <div>
          <h2 className={sectionHead}>{t("First time in Korea?")}</h2>
          <dl className="mt-6 space-y-5">
            {STEPS.map(([title, text]) => (
              <div key={title}><dt className="text-lg font-bold">{t(title)}</dt><dd className="leading-relaxed">{t(text)}</dd></div>
            ))}
          </dl>
          <PageLink page="travel" className={`${buttonClass} mt-8`}>{t("Open the arrival guide")}</PageLink>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 bg-mist p-6 md:p-10">
        <div>
          <h2 className={sectionHead}>{t("Eat like a local")}</h2>
          <p className="mt-2 text-lg">{t("Kimchi, bibimbap, tteokbokki and how to order them.")}</p>
        </div>
        <PageLink page="culture" className={buttonClass}>{t("Food & culture")}</PageLink>
      </section>

      <section className="grid gap-x-14 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className={sectionHead}>{t("Questions travellers ask")}</h2>
        <div>
          <div className="lg:-mt-2">
            {FAQS.slice(0, 4).map((faq) => (
              <details key={faq.q} className="border-b border-line py-4">
                <summary className="cursor-pointer text-lg font-semibold">{t(faq.q)}</summary>
                <p className="mt-2 leading-relaxed">{t(faq.a)}</p>
              </details>
            ))}
          </div>
          <PageLink page="qna" className={`${linkClass} mt-4`}>{t("Read all answers")}</PageLink>
        </div>
      </section>

      <PhotoCredits photos={[
        [t("Donggung Palace & Wolji Pond"), photo("wolji")], ...shown,
        ...PLACES.map(([name, , id]): [string, string] => [t(name), photo(id)]),
        [t("Gyeongbokgung"), photo("gyeongbok")], [t("Dokdo Island"), photo("dokdo")], [t("Bukchon Hanok Village"), photo("bukchon")],
      ]} />
    </div>
  );
}
