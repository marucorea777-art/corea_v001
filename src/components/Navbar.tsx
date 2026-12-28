import { useState } from "react";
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
  const [open, setOpen] = useState(false);
  const links = MENU.map(([page, label]) => (
    <PageLink
      key={page}
      page={page}
      aria-current={activePage === page ? "page" : undefined}
      className={`flex min-h-12 items-center whitespace-nowrap font-medium underline-offset-8 hover:underline ${activePage === page ? "text-sea underline decoration-2" : ""}`}
    >
      {t(label)}
    </PageLink>
  ));
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{t("Skip to content")}</a>
      <header className="z-50 border-b border-line bg-white lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-x-2 px-4 lg:gap-x-8 sm:px-6">
          <PageLink page="home" className="mr-auto flex min-h-16 shrink-0 lg:mr-0 items-center gap-2 text-xl font-bold">
            <KoreaLogoIcon className="h-7 w-7" />
            <span>Corea Labs</span>
          </PageLink>
          <select
            aria-label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="min-h-11 shrink-0 cursor-pointer bg-white font-medium lg:order-last"
          >
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.nativeName}</option>)}
          </select>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label={t("Main menu")} onClick={() => setOpen(!open)} className="-mr-2 flex h-12 w-12 cursor-pointer items-center justify-center lg:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
          <nav id="menu" aria-label={t("Main menu")} onClick={() => setOpen(false)} className={`${open ? "grid" : "hidden"} w-full grid-cols-2 gap-x-6 pb-4 lg:flex lg:w-auto lg:pb-0`}>{links}</nav>
        </div>
      </header>
    </>
  );
}
