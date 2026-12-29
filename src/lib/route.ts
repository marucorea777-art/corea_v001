export const LANG_CODES = ["en", "ko", "ja", "zh", "th", "fr", "es", "pt", "ka", "ru", "uk"] as const;
export type LanguageCode = (typeof LANG_CODES)[number];

export const PAGES = ["home", "festivals", "travel", "places", "culture", "heritage", "dokdo", "arrival-card", "qna", "about", "privacy", "terms"] as const;
export type Page = (typeof PAGES)[number];

/** Pages that exist in English only. */
const ENGLISH_ONLY: readonly Page[] = ["arrival-card"];
export const hasPage = (lang: LanguageCode, page: Page) => lang === "en" || !ENGLISH_ONLY.includes(page);

export interface Route {
  lang: LanguageCode;
  page: Page;
  festivalId?: string;
}

const isLang = (s: string): s is LanguageCode => (LANG_CODES as readonly string[]).includes(s);
const isPage = (s: string): s is Page => (PAGES as readonly string[]).includes(s);

/** English lives at the root (/festivals/), every other language under its code (/ja/festivals/). */
export function buildPath({ lang, page, festivalId }: Route): string {
  const parts = [lang === "en" ? "" : lang, page === "home" ? "" : page, page === "festivals" ? festivalId ?? "" : ""].filter(Boolean);
  return parts.length ? `/${parts.join("/")}/` : "/";
}

/** Also understands the old ?lang= / ?page= / ?tab= links that are already shared around. */
export function parseUrl(pathname: string, search = ""): Route {
  const parts = pathname.toLowerCase().split("/").filter(Boolean);
  const query = new URLSearchParams(search);
  const queryLang = (query.get("lang") || "").toLowerCase();
  const queryPage = (query.get("page") || query.get("tab") || "").toLowerCase();

  let lang: LanguageCode = isLang(queryLang) ? queryLang : "en";
  if (parts[0] && isLang(parts[0])) lang = parts.shift() as LanguageCode;

  const page: Page = parts[0] && isPage(parts[0]) ? parts[0] : isPage(queryPage) ? queryPage : "home";
  if (!hasPage(lang, page)) lang = "en";
  return page === "festivals" && parts[1] ? { lang, page, festivalId: parts[1] } : { lang, page };
}
