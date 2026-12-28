import { createRoot } from "react-dom/client";
import App from "./App";
import { loadDictionary } from "./context/LanguageContext";
import { buildPath, parseUrl } from "./lib/route";
import "./index.css";

async function start() {
  const { pathname, search, hash } = window.location;
  const params = new URLSearchParams(search);
  const route = parseUrl(pathname, search);

  ["lang", "page", "tab"].forEach((key) => params.delete(key));
  const rest = params.toString();
  const target = buildPath(route) + (rest ? `?${rest}` : "") + hash;
  if (target !== pathname + search + hash) window.history.replaceState({}, "", target);

  const dictionary = await loadDictionary(route.lang);
  createRoot(document.getElementById("root")!).render(<App initialRoute={route} initialDictionary={dictionary} />);
}

start();
