import { LANGUAGES, useTranslation, type LanguageCode } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import type { Page } from "../lib/route";
import KoreaLogoIcon from "./KoreaLogoIcon";

export const MENU: [page: Page, label: string][] = [
  ["festivals", "Festivals"],
  ["travel", "Arrival guide"],
  ["places", "Places"],
  ["culture", "Food & culture"],
  ["heritage", "Palaces"],
  ["dokdo", "Dokdo Island"],
  ["qna", "FAQ"],
];

export default function Navbar({ activePage }: { activePage: Page }) {
  const { language, setLanguage, t } = useTranslation();
  const links = MENU.map(([page, label]) => (
    <PageLink
      key={page}
      page={page}
      aria-current={activePage === page ? "page" : undefined}
      className={`flex min-h-12 shrink-0 items-center whitespace-nowrap border-b-4 pt-1 font-bold ${activePage === page ? "border-ink" : "border-transparent hover:border-signal"}`}
    >
      {t(label)}
    </PageLink>
  ));
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{t("Skip to content")}</a>
      <header className="z-50 border-b border-line bg-white lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-[76rem] flex-wrap items-center justify-between gap-x-8 px-4 sm:px-6">
          <PageLink page="home" className="flex min-h-14 shrink-0 items-center gap-2 text-xl font-black">
            <KoreaLogoIcon className="h-7 w-7" />
            <span>Corea Labs</span>
          </PageLink>
          <select
            aria-label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="min-h-11 shrink-0 cursor-pointer bg-white font-bold lg:order-last"
          >
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.nativeName}</option>)}
          </select>
          <nav aria-label={t("Main menu")} className="-mx-4 flex w-screen gap-x-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:w-auto lg:overflow-visible lg:px-0">{links}</nav>
        </div>
      </header>
    </>
  );
}
