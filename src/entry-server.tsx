import { renderToString } from "react-dom/server";
import App from "./App";
import { loadDictionary } from "./context/LanguageContext";
import { FESTIVALS } from "./data";
import { buildPath, hasPage, LANG_CODES, PAGES, type Route } from "./lib/route";
import { getSeo, SITE } from "./seo";

export { buildPath, hasPage, LANG_CODES, SITE };

export const ROUTES: Omit<Route, "lang">[] = [
  ...PAGES.map((page) => ({ page })),
  ...FESTIVALS.map((f) => ({ page: "festivals" as const, festivalId: f.id })),
];

export async function render(route: Route) {
  const dictionary = await loadDictionary(route.lang);
  const missing = new Set<string>();
  const html = renderToString(<App initialRoute={route} initialDictionary={dictionary} onMissing={(key) => missing.add(key)} />);
  const seo = getSeo(route, (key) => dictionary[key] ?? (missing.add(key), key));
  return { html, seo, missing: [...missing] };
}
