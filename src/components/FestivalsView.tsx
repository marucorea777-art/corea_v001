import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, koreaToday } from "../lib/season";
import { useTranslation } from "../context/LanguageContext";
import FestivalCard from "./FestivalCard";

const SEASONS = ["All", "Spring", "Summer", "Autumn", "Winter"];
const REGIONS = ["All", "Seoul/Capital", "Gangwon", "Chungcheong", "Jeolla", "Gyeongsang", "Jeju"];

export default function FestivalsView() {
  const { t } = useTranslation();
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

  const field = "min-h-11 rounded-xl border border-stone-300 bg-white px-3 text-base text-stone-900";

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl font-bold text-stone-900 md:text-5xl">{t("Festivals in Korea")}</h1>
        <p className="text-lg text-stone-600">{t("27 festivals through the year, with dates, prices and the way there by public transport.")}</p>
      </header>

      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 md:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">{t("Search festivals")}</span>
          <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-stone-400" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("Search festivals")} className={`${field} w-full pl-10`} />
        </label>
        <select aria-label={t("Season")} value={season} onChange={(e) => setSeason(e.target.value)} className={field}>
          {SEASONS.map((s) => <option key={s} value={s}>{s === "All" ? t("All seasons") : t(s)}</option>)}
        </select>
        <select aria-label={t("Region")} value={region} onChange={(e) => setRegion(e.target.value)} className={field}>
          {REGIONS.map((r) => <option key={r} value={r}>{r === "All" ? t("All regions") : t(r)}</option>)}
        </select>
      </form>

      {festivals.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.map((f) => <FestivalCard key={f.id} festival={f} today={today} />)}
        </div>
      ) : (
        <p role="status" className="rounded-2xl bg-white p-8 text-stone-600">{t("No festivals match. Try another word, season or region.")}</p>
      )}
    </div>
  );
}
