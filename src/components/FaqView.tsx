import { ExternalLink } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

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
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl font-bold text-stone-900 md:text-5xl">{t("Questions travellers ask")}</h1>
        <p className="text-lg text-stone-600">{t("Short answers to what visitors ask most. Rules change, so follow the official link before you travel.")}</p>
        <p className="text-sm text-stone-500">{t("Checked on 27 December 2026")}</p>
      </header>
      <div className="space-y-4">
        {FAQS.map((faq) => (
          <section key={faq.q} className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-stone-900">{t(faq.q)}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{t(faq.a)}</p>
            {faq.link && (
              <a href={faq.link.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-teal-800 underline underline-offset-4">
                {t(faq.link.label)}<ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
