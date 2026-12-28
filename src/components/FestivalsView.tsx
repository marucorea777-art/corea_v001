import { useMemo, useState } from "react";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, koreaToday } from "../lib/season";
import { useTranslation } from "../context/LanguageContext";
import { creditFor } from "../lib/images";
import FestivalGallery from "./FestivalRow";
import { PhotoCredits } from "./Photo";
import { fieldClass as field, PageHead } from "./ui";

const SEASONS = ["All", "Spring", "Summer", "Autumn", "Winter"];
const REGIONS = ["All", "Seoul/Capital", "Gangwon", "Chungcheong", "Jeolla", "Gyeongsang", "Jeju"];

export default function FestivalsView() {
  const { language, t } = useTranslation();
  const [query, setQuery] = useState("");
  const [season, setSeason] = useState("All");
  const [region, setRegion] = useState("All");
  const today = koreaToday();

  const festivals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FESTIVALS.filter(
      (f) =>
        (season === "All" || f.season === season) &&
        (region === "All" || f.region === region) &&
        [f.name, f.koreanName, f.location, t(f.name), t(f.location)].some((text) => text.toLowerCase().includes(q))
    ).sort((a, b) => byUpcoming(today)(SCHEDULE[a.id], SCHEDULE[b.id]));
  }, [query, season, region, t, today]);

  const seasons = [...new Set(festivals.map((f) => f.season))];

  return (
    <div className="space-y-10">
      <PageHead title={t("Festivals in Korea")}><p>{t("27 festivals through the year, with dates, prices and the way there by public transport.")}</p></PageHead>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:flex-row">
        <input type="search" aria-label={t("Search festivals")} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("Search festivals")} className={`${field} w-full md:flex-1`} />
        <select aria-label={t("Season")} value={season} onChange={(e) => setSeason(e.target.value)} className={field}>
          {SEASONS.map((s) => <option key={s} value={s}>{s === "All" ? t("All seasons") : t(s)}</option>)}
        </select>
        <select aria-label={t("Region")} value={region} onChange={(e) => setRegion(e.target.value)} className={field}>
          {REGIONS.map((r) => <option key={r} value={r}>{r === "All" ? t("All regions") : t(r)}</option>)}
        </select>
      </form>
      {festivals.length ? (
        <div className="space-y-20">
          {seasons.map((s) => (
            <section key={s}>
              <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-4xl">{t(s)}</h2>
              <FestivalGallery festivals={festivals.filter((f) => f.season === s)} today={today} />
            </section>
          ))}
          <PhotoCredits photos={festivals.filter((f) => creditFor(f.image ?? "")).map((f) => [language === "ko" ? f.koreanName : t(f.name), f.image!])} />
        </div>
      ) : (
        <p role="status" className="text-lg">{t("No festivals match. Try another word, season or region.")}</p>
      )}
    </div>
  );
}
