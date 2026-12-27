import { MapPin, Train } from "lucide-react";
import type { Festival } from "../types";
import { SCHEDULE } from "../schedule";
import { formatDates, getStatus } from "../lib/season";
import { imageLabel } from "../lib/images";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import Photo from "./Photo";

export function StatusBadge({ festivalId, today }: { festivalId: string; today: string }) {
  const { t } = useTranslation();
  const status = getStatus(SCHEDULE[festivalId], today);
  const [label, color] = {
    now: ["On now", "bg-emerald-700 text-white"],
    soon: ["Coming up", "bg-amber-300 text-stone-950"],
    later: ["Dates announced", "bg-white text-stone-900"],
    usual: ["Usual season", "bg-white text-stone-900"],
  }[status];
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{t(label)}</span>;
}

/** Announced dates when they are still ahead, otherwise the usual season. */
export function useFestivalDates() {
  const { language, t } = useTranslation();
  return (festival: Festival, today: string) => {
    const plan = SCHEDULE[festival.id];
    return getStatus(plan, today) === "usual" ? t(festival.dateRange) : formatDates(plan, language);
  };
}

export default function FestivalCard({ festival, today }: { festival: Festival; today: string }) {
  const { language, t } = useTranslation();
  const dates = useFestivalDates();
  return (
    <PageLink
      page="festivals"
      festivalId={festival.id}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-stone-200">
        <Photo src={festival.image} alt={t(festival.name)} koreanName={festival.koreanName} />
        <div className="absolute left-3 top-3"><StatusBadge festivalId={festival.id} today={today} /></div>
        {festival.image && (
          <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">{t(imageLabel(festival.image))}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-sm font-semibold text-amber-800">{dates(festival, today)}</p>
        <h3 className="font-display text-lg font-bold leading-snug text-stone-900 group-hover:underline">
          {language === "ko" ? festival.koreanName : t(festival.name)}
        </h3>
        {language !== "ko" && <p className="text-sm text-stone-500" lang="ko">{festival.koreanName}</p>}
        <p className="line-clamp-2 text-sm text-stone-600">{t(festival.highlight)}</p>
        <div className="mt-auto space-y-1 pt-2 text-sm text-stone-600">
          <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{t(festival.location)}</p>
          <p className="flex gap-2"><Train className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{t(SCHEDULE[festival.id].fromSeoul)}</p>
        </div>
      </div>
    </PageLink>
  );
}
