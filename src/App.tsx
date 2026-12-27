import { useCallback, useEffect, useState } from "react";
import { LanguageProvider, loadDictionary, useTranslation, type Dictionary, type LanguageCode } from "./context/LanguageContext";
import { NavContext, PageLink } from "./context/NavContext";
import { buildPath, parseUrl, type Page, type Route } from "./lib/route";
import { getSeo } from "./seo";
import { FESTIVALS } from "./data";
import { initGA4, trackGA4PageView } from "./services/ga4";
import { countVisit } from "./services/visits";
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import HeritageView from "./components/HeritageView";
import CultureView from "./components/CultureView";
import PlacesView from "./components/PlacesView";
import FestivalsView from "./components/FestivalsView";
import FestivalDetailView from "./components/FestivalDetailView";
import TravelView from "./components/TravelView";
import FaqView from "./components/FaqView";
import LegalAndAboutViews from "./components/LegalAndAboutViews";
import AdSenseGuard from "./components/AdSenseGuard";
import KoreaLogoIcon from "./components/KoreaLogoIcon";

interface AppProps {
  initialRoute: Route;
  initialDictionary: Dictionary;
  onMissing?: (key: string) => void;
}

export default function App({ initialRoute, initialDictionary, onMissing }: AppProps) {
  const [{ route, dictionary }, setState] = useState({ route: initialRoute, dictionary: initialDictionary });

  const show = useCallback(async (next: Route) => {
    const nextDictionary = await loadDictionary(next.lang);
    setState({ route: next, dictionary: nextDictionary });
  }, []);

  const navigate = useCallback(async (next: Route) => {
    try {
      await show(next);
    } catch {
      // Dictionary failed to load (offline or a newer version is live): let the browser fetch the page itself.
      window.location.assign(buildPath(next));
      return;
    }
    window.history.pushState({}, "", buildPath(next));
    window.scrollTo(0, 0);
  }, [show]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    try {
      localStorage.setItem("corea_labs_lang", lang);
    } catch {
      // Private mode: the choice still lives in the URL.
    }
    navigate({ ...route, lang });
  }, [navigate, route]);

  useEffect(() => {
    const onPopState = () => {
      show(parseUrl(window.location.pathname, window.location.search)).catch(() => window.location.reload());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [show]);

  useEffect(() => {
    initGA4();
    countVisit();
  }, []);

  return (
    <LanguageProvider language={route.lang} dictionary={dictionary} setLanguage={setLanguage} onMissing={onMissing}>
      <NavContext.Provider value={navigate}>
        <Layout route={route} navigate={navigate} />
      </NavContext.Provider>
    </LanguageProvider>
  );
}

function Layout({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const { t } = useTranslation();
  const { lang, page, festivalId } = route;

  useEffect(() => {
    const seo = getSeo(route, t);
    document.documentElement.lang = lang;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.url);
    trackGA4PageView(festivalId ? `${page}/${festivalId}` : page, lang);
  }, [route, lang, page, festivalId, t]);

  const goTo = (target: string) => navigate({ lang, page: target as Page });

  const view = () => {
    switch (page) {
      case "festivals": {
        const festival = FESTIVALS.find((f) => f.id === festivalId);
        return festival ? <FestivalDetailView key={festival.id} festival={festival} /> : <FestivalsView />;
      }
      case "heritage": return <HeritageView />;
      case "culture": return <CultureView />;
      case "places": return <PlacesView />;
      case "travel": return <TravelView />;
      case "qna": return <FaqView />;
      case "about":
      case "privacy":
      case "terms": return <LegalAndAboutViews activePage={page} setActiveTab={goTo} />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] font-sans text-stone-900 selection:bg-amber-200">
      <Navbar activePage={page} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-grow px-4 py-6 sm:px-6 md:py-10">{view()}</main>
      <footer className="mt-10 border-t border-stone-200 bg-white pb-24 pt-10 text-sm text-stone-600 lg:pb-10">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="flex items-center gap-2 font-display text-base font-bold text-stone-900"><KoreaLogoIcon className="h-6 w-6" />Corea Labs</span>
            <nav aria-label={t("Site information")} className="flex flex-wrap gap-x-6">
              {([["heritage", "Palaces"], ["qna", "FAQ"], ["about", "About"], ["privacy", "Privacy"], ["terms", "Terms"]] as const).map(([target, label]) => (
                <PageLink key={target} page={target} className="flex min-h-11 items-center font-medium hover:text-stone-950 hover:underline">{t(label)}</PageLink>
              ))}
            </nav>
          </div>
          <p className="max-w-3xl leading-relaxed">{t("Corea Labs is an independent travel guide, not a government website. Many pictures here are AI-generated illustrations, not photos of the actual place or event. Check dates with the organiser before you book.")}</p>
        </div>
      </footer>
      <AdSenseGuard activeTab={page} />
    </div>
  );
}
