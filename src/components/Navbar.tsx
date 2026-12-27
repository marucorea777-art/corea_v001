import { CalendarDays, Compass, HelpCircle, MapPin, PlaneLanding, Utensils, Landmark } from "lucide-react";
import { LANGUAGES, useTranslation, type LanguageCode } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import type { Page } from "../lib/route";
import KoreaLogoIcon from "./KoreaLogoIcon";

const ITEMS: { page: Page; label: string; icon: typeof Compass; mobile: boolean }[] = [
  { page: "festivals", label: "Festivals", icon: CalendarDays, mobile: true },
  { page: "travel", label: "Arrival guide", icon: PlaneLanding, mobile: true },
  { page: "places", label: "Places", icon: MapPin, mobile: true },
  { page: "culture", label: "Food & culture", icon: Utensils, mobile: true },
  { page: "heritage", label: "Palaces", icon: Landmark, mobile: false },
  { page: "qna", label: "FAQ", icon: HelpCircle, mobile: true },
];

export default function Navbar({ activePage }: { activePage: Page }) {
  const { language, setLanguage, t } = useTranslation();
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{t("Skip to content")}</a>
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <PageLink page="home" className="flex min-h-11 shrink-0 items-center gap-2 font-display font-bold text-stone-900">
            <KoreaLogoIcon className="h-7 w-7" />
            <span>Corea Labs</span>
          </PageLink>
          <nav aria-label={t("Main menu")} className="hidden min-w-0 items-center lg:flex">
            {ITEMS.map((item) => (
              <PageLink
                key={item.page}
                page={item.page}
                aria-current={activePage === item.page ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium ${activePage === item.page ? "bg-stone-900 text-white" : "text-stone-700 hover:bg-stone-100"}`}
              >
                {t(item.label)}
              </PageLink>
            ))}
          </nav>
          <select
            aria-label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="min-h-11 shrink-0 rounded-full border border-stone-300 bg-white px-3 text-sm font-medium text-stone-800"
          >
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.nativeName}</option>)}
          </select>
        </div>
      </header>
      <nav aria-label={t("Main menu")} className="fixed inset-x-0 bottom-0 z-50 flex border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        {ITEMS.filter((item) => item.mobile).map(({ page, label, icon: Icon }) => (
          <PageLink
            key={page}
            page={page}
            aria-current={activePage === page ? "page" : undefined}
            className={`flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1 text-xs ${activePage === page ? "font-bold text-stone-950" : "text-stone-600"}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="line-clamp-2 max-w-full text-center leading-tight">{t(label)}</span>
          </PageLink>
        ))}
      </nav>
    </>
  );
}
