import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import { linkClass, PageHead } from "./ui";

interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export const FAQS: Faq[] = [
  {
    q: "Do I need a K-ETA to visit Korea?",
    a: "Travellers from 22 countries and regions, including the US, Japan, the UK, Canada, Australia, France, Germany, Singapore, Hong Kong and Taiwan, do not need one until 31 December 2027. Other visa-free travellers should apply at least 72 hours before departure. It costs 10,000 won plus a small card fee and is valid for 3 years.",
    link: { href: "https://www.k-eta.go.kr", label: "Official K-ETA website" },
  },
  {
    q: "How do I fill in the arrival card?",
    a: "Submit the e-Arrival card online within 3 days before you arrive. It is free, so avoid sites that charge a fee. You can skip it if you hold a valid K-ETA. The online system is under maintenance until 6 January 2027, so until then fill in the paper card on the plane or at the airport.",
    link: { href: "https://www.e-arrivalcard.go.kr", label: "Official e-Arrival card website" },
  },
  {
    q: "Can I reach the festivals without renting a car?",
    a: "Yes. Most are reachable by KTX train or express bus, then a local bus, taxi or festival shuttle. Every festival page here lists the train, the bus and the last leg from the station.",
  },
  {
    q: "Should I bring cash or a card?",
    a: "Bring both, but mostly a card. Shops, restaurants and taxis usually take foreign cards. Physical T-money cards are topped up with cash, so keep some won for that and for street markets.",
  },
  {
    q: "Does Google Maps work in Korea?",
    a: "Search and public transport work, but walking and driving directions are not available yet. Use Naver Map or KakaoMap, which both have an English version.",
  },
  {
    q: "Is palace entry really free if I wear hanbok?",
    a: "Yes, general entry to Gyeongbokgung, Changdeokgung, Changgyeonggung, Deoksugung and Jongmyo is free in hanbok. The Secret Garden at Changdeokgung needs a separate ticket. Gyeongbokgung and Jongmyo close on Tuesdays, the others on Mondays.",
  },
  {
    q: "Do I need a Q-CODE?",
    a: "Only if you are coming from, or transferring through, a country on Korea's quarantine inspection list, or if you feel ill on arrival. The list changes every quarter, so check it before you fly.",
    link: { href: "https://qcode.kdca.go.kr", label: "Official Q-CODE website" },
  },
  {
    q: "Who can I call if I need help?",
    a: "Call 1330 for travel information and interpretation, 24 hours a day in English, Japanese, Chinese and Korean. In an emergency, call 112 for police or 119 for fire and ambulance.",
  },
];

export default function FaqView() {
  const { language, t } = useTranslation();
  return (
    <div className="space-y-10">
      <PageHead title={t("Questions travellers ask")}>
        <p>{t("Short answers to what visitors ask most. Rules change, so follow the official link before you travel.")}</p>
        <p className="text-base">{t("Checked on 27 December 2026")}</p>
      </PageHead>
      <div>
        {FAQS.map((faq) => (
          <section key={faq.q} className="grid gap-x-12 gap-y-2 border-b border-line py-7 first:pt-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <h2 className="text-xl font-bold md:text-2xl">{t(faq.q)}</h2>
            <div className="max-w-2xl">
              <p className="text-lg leading-relaxed">{t(faq.a)}</p>
              {faq.link && <a href={faq.link.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2`}>{t(faq.link.label)}</a>}
              {language === "en" && faq.link?.href.includes("e-arrivalcard") && <PageLink page="arrival-card" className={`${linkClass} ml-6 mt-2`}>Step-by-step guide</PageLink>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
