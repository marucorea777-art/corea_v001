import { FESTIVALS } from "./data";
import { buildPath, type Page, type Route } from "./lib/route";
import { SCHEDULE } from "./schedule";

export const SITE = "https://corea-labs.com";

const PAGES: Record<Page, { title: string; description: string }> = {
  home: { title: "Korea travel guide: festivals by month and how to get there", description: "Pick your travel month and see which Korean festivals are on, with dates, prices and routes by KTX or bus. Plus entry rules, payment and transport tips." },
  festivals: { title: "27 festivals in Korea: dates and how to get there", description: "Cherry blossoms, mud, lanterns and ice fishing: 27 Korean festivals with dates, prices and directions by train and bus." },
  travel: { title: "Arriving in Korea: K-ETA, arrival card, money and transport", description: "What you need to enter Korea, how to pay, and which transport card to get, with links to the official websites." },
  places: { title: "Seoul, Busan, Gyeongju and Jeju: day plans", description: "What to see in Korea's best-known cities, with a day plan for history, city life or food." },
  culture: { title: "Korean food and culture guide", description: "What to eat in Korea and how, plus hanbok, K-pop and Korean words. Make your own Hangul card." },
  heritage: { title: "Seoul's five royal palaces and Korean heritage", description: "What to see at each Seoul palace, how to get free entry in hanbok, and the stories behind Korea's treasures." },
  dokdo: { title: "Dokdo: how to visit Korea's easternmost islands", description: "What Dokdo is, how to get there by ferry through Ulleungdo, and where to learn about it for free in Seoul." },
  qna: { title: "Korea travel questions answered", description: "Short answers about K-ETA, the arrival card, cash and cards, Google Maps, hanbok entry and emergency numbers in Korea." },
  about: { title: "About Corea Labs", description: "Who runs Corea Labs, how we check facts and how to contact us." },
  privacy: { title: "Privacy policy", description: "How Corea Labs handles data, cookies and advertising." },
  terms: { title: "Terms of use", description: "Terms for using Corea Labs." },
};

export function getSeo(route: Route, t: (key: string) => string) {
  const festival = FESTIVALS.find((f) => f.id === route.festivalId);
  const url = SITE + buildPath(route);
  if (festival) {
    const name = route.lang === "ko" ? festival.koreanName : t(festival.name);
    return {
      url,
      title: `${name}: ${t("dates and how to get there")} | Corea Labs`,
      description: `${t(festival.description)} ${t(SCHEDULE[festival.id].fromSeoul)}.`,
    };
  }
  const page = PAGES[route.page];
  return { url, title: `${t(page.title)} | Corea Labs`, description: t(page.description) };
}
