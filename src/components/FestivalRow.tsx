import type { Festival } from "../types";
import { SCHEDULE } from "../schedule";
import { formatDates, getStatus } from "../lib/season";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";

/** Announced dates when they are still ahead, otherwise the usual season. */
export function useFestivalDates() {
  const { language, t } = useTranslation();
  return (festival: Festival, today: string) => {
    const plan = SCHEDULE[festival.id];
    return getStatus(plan, today) === "usual" ? t(festival.dateRange) : formatDates(plan, language);
  };
}

const grid = "md:grid-cols-[17rem_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6";

function Row({ festival, today }: { festival: Festival; today: string }) {
  const { language, t } = useTranslation();
  const plan = SCHEDULE[festival.id];
  const status = getStatus(plan, today);
  const day = (iso: string) =>
    new Intl.DateTimeFormat([language === "zh" ? "zh-CN" : language, "en"], { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
  return (
    <li className="border-b border-line">
      <PageLink page="festivals" festivalId={festival.id} className={`group grid gap-x-4 gap-y-1 py-5 hover:bg-signal md:items-baseline ${grid}`}>
        {status === "usual" ? (
          <span className="text-lg font-bold leading-snug">{t(festival.dateRange)}<span className="block text-sm font-normal text-soft group-hover:text-ink">{t("Usual season")}</span></span>
        ) : (
          <span className="text-2xl font-black leading-tight md:text-3xl">
            <span className="whitespace-nowrap">{day(plan.start!)} –</span> <span className="whitespace-nowrap">{day(plan.end!)}</span>
            {status === "now" && <span className="block text-sm font-bold">{t("On now")}</span>}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-xl font-bold leading-snug group-hover:underline">{language === "ko" ? festival.koreanName : t(festival.name)}</span>
          {language !== "ko" && <span lang="ko" className="block text-soft group-hover:text-ink">{festival.koreanName}</span>}
        </span>
        <span>{t(festival.location)}</span>
        <span className="font-bold">{t(plan.fromSeoul)}</span>
      </PageLink>
    </li>
  );
}

export default function Timetable({ festivals, today }: { festivals: Festival[]; today: string }) {
  const { t } = useTranslation();
  return (
    <div>
      <div aria-hidden="true" className={`hidden border-b-2 border-ink pb-2 text-soft md:grid ${grid}`}>
        <span>{t("When")}</span><span>{t("Festival")}</span><span>{t("Where")}</span><span>{t("From Seoul")}</span>
      </div>
      <ul className="border-t-2 border-ink md:border-t-0">
        {festivals.map((f) => <Row key={f.id} festival={f} today={today} />)}
      </ul>
    </div>
  );
}
