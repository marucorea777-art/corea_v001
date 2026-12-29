import { useCallback, useEffect, useState } from "react";
import { LanguageProvider, loadDictionary, useTranslation, type Dictionary, type LanguageCode } from "./context/LanguageContext";
import { NavContext, PageLink } from "./context/NavContext";
import { buildPath, hasPage, parseUrl, type Page, type Route } from "./lib/route";
import { getSeo } from "./seo";
import { FESTIVALS } from "./data";
import { initGA4, trackGA4PageView } from "./services/ga4";
import { countVisit } from "./services/visits";
import Navbar, { MENU } from "./components/Navbar";
import HomeView from "./components/HomeView";
import HeritageView from "./components/HeritageView";
import CultureView from "./components/CultureView";
import PlacesView from "./components/PlacesView";
import FestivalsView from "./components/FestivalsView";
import FestivalDetailView from "./components/FestivalDetailView";
import TravelView from "./components/TravelView";
import FaqView from "./components/FaqView";
import LegalAndAboutViews from "./components/LegalAndAboutViews";
import AdSenseGuard, { mustReloadForAds } from "./components/AdSenseGuard";
import DokdoView from "./components/DokdoView";
import ArrivalCardView from "./components/ArrivalCardView";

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
    if (mustReloadForAds(next.lang)) {
      window.location.assign(buildPath(next));
      return;
    }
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
    navigate({ ...route, lang, page: hasPage(lang, route.page) ? route.page : "travel" });
  }, [navigate, route]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseUrl(window.location.pathname, window.location.search);
      if (mustReloadForAds(next.lang)) {
        window.location.reload();
        return;
      }
      show(next).catch(() => window.location.reload());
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
      case "dokdo": return <DokdoView />;
      case "arrival-card": return <ArrivalCardView />;
      case "qna": return <FaqView />;
      case "about":
      case "privacy":
      case "terms": return <LegalAndAboutViews activePage={page} setActiveTab={goTo} />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePage={page} />
      <main id="main" className="mx-auto w-full max-w-[80rem] flex-grow px-4 py-8 sm:px-6 md:py-12">{view()}</main>
      <footer className="mt-20 bg-ink py-12 text-white">
        <div className="mx-auto grid max-w-[80rem] grid-cols-[minmax(0,1fr)] gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="text-2xl font-bold">Corea Labs</p>
            <p className="mt-3 max-w-xl leading-relaxed">{t("Corea Labs is an independent travel guide, not a government website. Check dates with the organiser before you book.")}</p>
          </div>
          <nav aria-label={t("Site information")} className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8">
            {[...MENU, ["about", "About"], ["privacy", "Privacy"], ["terms", "Terms"]].map(([target, label]) => (
              <PageLink key={target} page={target as Page} className="flex min-h-11 min-w-0 items-center hover:underline">{t(label)}</PageLink>
            ))}
          </nav>
        </div>
      </footer>
      <AdSenseGuard activeTab={page} language={lang} />
    </div>
  );
}
