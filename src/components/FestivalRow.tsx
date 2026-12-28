import type { Festival } from "../types";
import { SCHEDULE } from "../schedule";
import { formatDates, getStatus } from "../lib/season";
import { creditFor } from "../lib/images";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import Photo from "./Photo";

/** Announced dates when they are still ahead, otherwise the usual season. */
export function useFestivalDates() {
  const { language, t } = useTranslation();
  return (festival: Festival, today: string) => {
    const plan = SCHEDULE[festival.id];
    return getStatus(plan, today) === "usual" ? t(festival.dateRange) : formatDates(plan, language);
  };
}

function Facts({ festival, today, large }: { festival: Festival; today: string; large?: boolean }) {
  const { language, t } = useTranslation();
  const dates = useFestivalDates();
  const plan = SCHEDULE[festival.id];
  const status = getStatus(plan, today);
  return (
    <>
      <span className={`block font-bold leading-snug group-hover:underline ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>{language === "ko" ? festival.koreanName : t(festival.name)}</span>
      <span className="mt-1 block font-semibold text-sea">
        {status === "now" && `${t("On now")}, `}{dates(festival, today)}
        {status === "usual" && <span className="font-normal text-soft"> ({t("Usual season")})</span>}
      </span>
      <span className="block text-soft">{t(festival.location)}</span>
      <span className="block text-soft">{t("From Seoul")}: {t(plan.fromSeoul)}</span>
    </>
  );
}

function Tile({ festival, today, large }: { festival: Festival; today: string; large?: boolean }) {
  const { language, t } = useTranslation();
  return (
    <PageLink page="festivals" festivalId={festival.id} className="group block">
      <Photo
        src={festival.image}
        alt={language === "ko" ? festival.koreanName : t(festival.name)}
        sizes={large ? "(min-width: 1024px) 50rem, 100vw" : "(min-width: 768px) 26rem, 100vw"}
        className="mb-4 aspect-[3/2] w-full object-cover"
      />
      <Facts festival={festival} today={today} large={large} />
    </PageLink>
  );
}

/** Festivals with a credited photo of the event or place as pictures, the others as text. The first picture is large. */
export default function FestivalGallery({ festivals, today }: { festivals: Festival[]; today: string }) {
  const pictured = festivals.filter((f) => creditFor(f.image ?? ""));
  const listed = festivals.filter((f) => !creditFor(f.image ?? ""));
  const isPair = pictured.length === 2;
  // Beside the large picture: two smaller ones, or up to four text entries when there is only one picture.
  const beside = isPair ? [] : pictured.slice(1, 3);
  const text = pictured.length === 1 ? listed.slice(0, listed.length === 5 ? 5 : 4) : [];
  const more = pictured.slice(3);
  const below = listed.slice(text.length);
  const entry = (f: Festival) => <PageLink key={f.id} page="festivals" festivalId={f.id} className="group block"><Facts festival={f} today={today} /></PageLink>;
  return (
    <div className="space-y-12">
      {isPair && <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">{pictured.map((f) => <Tile key={f.id} festival={f} today={today} />)}</div>}
      {pictured.length > 0 && !isPair && (
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,2.12fr)_minmax(0,1fr)]">
          <Tile festival={pictured[0]} today={today} large />
          <div className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {beside.map((f) => <Tile key={f.id} festival={f} today={today} />)}
            {text.map(entry)}
          </div>
        </div>
      )}
      {more.length > 0 && <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">{more.map((f) => <Tile key={f.id} festival={f} today={today} />)}</div>}
      {below.length > 0 && <div className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ${pictured.length ? "border-t border-line pt-8" : ""}`}>{below.map(entry)}</div>}
    </div>
  );
}
