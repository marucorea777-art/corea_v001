import { createRoot } from "react-dom/client";
import App from "./App";
import { loadDictionary } from "./context/LanguageContext";
import { buildPath, LANG_CODES, parseUrl, type LanguageCode } from "./lib/route";
import "./index.css";

function preferredLanguage(): LanguageCode {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("corea_labs_lang");
  } catch {
    // Private mode
  }
  const wanted = saved ?? navigator.language.slice(0, 2).toLowerCase();
  return LANG_CODES.find((code) => code === wanted) ?? "en";
}

async function start() {
  const { pathname, search, hash } = window.location;
  const params = new URLSearchParams(search);
  const route = parseUrl(pathname, search);
  // Only the bare home page follows the visitor's language; every other link opens as shared.
  if (pathname === "/" && !params.has("lang")) route.lang = preferredLanguage();

  ["lang", "page", "tab"].forEach((key) => params.delete(key));
  const rest = params.toString();
  const target = buildPath(route) + (rest ? `?${rest}` : "") + hash;
  if (target !== pathname + search + hash) window.history.replaceState({}, "", target);

  const dictionary = await loadDictionary(route.lang);
  createRoot(document.getElementById("root")!).render(<App initialRoute={route} initialDictionary={dictionary} />);
}

start();
