import { useEffect, useState, type ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import EditorialArticles from "./EditorialArticles";

const CHECKLIST = [
  "Passport valid for your whole stay (6 months or more is safest)",
  "Visa, K-ETA or exemption checked for your nationality",
  "Arrival card ready (not needed with a valid K-ETA)",
  "A card that works abroad, plus a little cash in won",
  "Naver Map or KakaoMap installed",
  "eSIM, SIM or pocket Wi-Fi booked",
];

const ARRIVAL_STEPS = [
  { title: "Before you fly", text: "Check whether you need a visa or K-ETA. Then submit the free e-Arrival card within 3 days before you arrive. Until 6 January 2027 the online system is under maintenance, so fill in the paper card instead." },
  { title: "Quarantine", text: "Most visitors walk straight through. You need a Q-CODE or health form only if you come from or transfer through a country on the quarantine inspection list, or if you feel ill." },
  { title: "Immigration", text: "Show your passport, give your fingerprints and have your photo taken. Hand in the paper arrival card here if you filled one in." },
  { title: "Customs", text: "Collect your bags and walk through. You need no form if you have nothing to declare. Declare anything above the limits below and cash above US$10,000." },
];

const DUTY_FREE = [
  ["Goods", "US$800 in total"],
  ["Alcohol", "2 litres and US$400 in total"],
  ["Cigarettes", "200"],
  ["Perfume", "100 ml"],
];

const CARDS = [
  { name: "T-money", text: "The basic transit card, for subways, buses and many taxis. Buy it at any convenience store and top it up with cash in won.", href: "https://www.t-money.co.kr" },
  { name: "WOWPASS", text: "A prepaid card from machines in stations and hotels. Load it with foreign cash, pay in shops, and use the separate T-money balance for transit.", href: "https://www.wowpass.io" },
  { name: "Climate Card", text: "Unlimited subway and bus rides in Seoul for 1, 2, 3, 5 or 7 days. It suits you if you take four or more rides a day.", href: "https://english.seoul.go.kr" },
];

const CURRENCIES = ["USD", "EUR", "JPY", "CNY", "GBP", "AUD", "CAD", "SGD", "HKD", "TWD", "THB", "VND"];

function Converter() {
  const { language, t } = useTranslation();
  const [amount, setAmount] = useState("100");
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/KRW")
      .then((res) => res.json())
      .then((data) => (data.result === "success" ? setRates(data.rates) : setFailed(true)))
      .catch(() => setFailed(true));
  }, []);

  const won = rates?.[currency] ? Number(amount) / rates[currency] : NaN;
  const field = "min-h-11 rounded-xl border border-stone-300 bg-white px-3 text-base";

  return (
    <div className="space-y-4 rounded-2xl bg-amber-100 p-6">
      <h3 className="font-display text-xl font-bold">{t("How much is that in won?")}</h3>
      <div className="flex gap-3">
        <input type="number" min="0" inputMode="decimal" aria-label={t("Amount")} value={amount} onChange={(e) => setAmount(e.target.value)} className={`${field} w-32`} />
        <select aria-label={t("Currency")} value={currency} onChange={(e) => setCurrency(e.target.value)} className={field}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <p aria-live="polite" className="font-display text-3xl font-bold">
        {failed ? <span className="text-base font-normal">{t("Today's rate could not be loaded. Please try again later.")}</span> : Number.isFinite(won) ? `₩${new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(won)}` : "₩…"}
      </p>
      <p className="text-sm text-stone-700">
        {t("Mid-market rate, updated daily. Banks and cards add their own margin.")}{" "}
        <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">Rates By Exchange Rate API</a>
      </p>
    </div>
  );
}

function OfficialLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-teal-800 underline underline-offset-4">
      {children}<ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      <h2 className="font-display text-2xl font-bold text-stone-900 md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function TravelView() {
  const { t } = useTranslation();
  const card = "rounded-2xl border border-stone-200 bg-white p-6 space-y-2";
  const sections = [["entry", "Can I enter?"], ["arrival", "At the airport"], ["money", "Money and cards"], ["transport", "Getting around"], ["help", "If you need help"]];

  return (
    <div className="space-y-14">
      <header className="max-w-3xl space-y-4">
        <h1 className="font-display text-3xl font-bold text-stone-900 md:text-5xl">{t("Arriving in Korea")}</h1>
        <p className="text-lg text-stone-600">{t("What to do before you fly, at the airport and on your first day.")}</p>
        <p className="text-sm text-stone-500">{t("Checked on 27 December 2026")}</p>
        <nav aria-label={t("On this page")} className="flex flex-wrap gap-2">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold hover:bg-stone-100">{t(label)}</a>
          ))}
        </nav>
      </header>

      <section className="rounded-3xl bg-teal-950 p-6 text-white md:p-10">
        <h2 className="font-display text-2xl font-bold">{t("Before you leave home")}</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-1 md:grid-cols-2">
          {CHECKLIST.map((item) => (
            <li key={item}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-amber-300" />
                <span>{t(item)}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <Section id="entry" title={t("Can I enter?")}>
        <div className="grid gap-5 md:grid-cols-3">
          <div className={card}>
            <h3 className="font-display text-xl font-bold">{t("No K-ETA needed for now")}</h3>
            <p className="text-stone-700">{t("Until 31 December 2027, visitors from these 22 countries and regions can come without a K-ETA: Australia, Austria, Belgium, Canada, Denmark, Finland, France, Germany, Hong Kong, Italy, Japan, Macao, the Netherlands, New Zealand, Norway, Poland, Singapore, Spain, Sweden, Taiwan, the UK and the US.")}</p>
          </div>
          <div className={card}>
            <h3 className="font-display text-xl font-bold">{t("K-ETA needed")}</h3>
            <p className="text-stone-700">{t("Other visa-free visitors apply online at least 72 hours before departure. It costs 10,000 won plus a small card fee and is valid for 3 years or until your passport expires. Travellers aged 17 or under and 65 or over are exempt.")}</p>
            <OfficialLink href="https://www.k-eta.go.kr">{t("Official K-ETA website")}</OfficialLink>
          </div>
          <div className={card}>
            <h3 className="font-display text-xl font-bold">{t("Visa needed")}</h3>
            <p className="text-stone-700">{t("Everyone else applies at a Korean embassy or consulate, or online where offered. Allow several weeks, because processing times differ by country.")}</p>
            <OfficialLink href="https://www.visa.go.kr">{t("Official Korea Visa Portal")}</OfficialLink>
          </div>
        </div>
      </Section>

      <Section id="arrival" title={t("At the airport")}>
        <ol className="grid gap-5 md:grid-cols-2">
          {ARRIVAL_STEPS.map((step, i) => (
            <li key={step.title} className={card}>
              <h3 className="font-display text-xl font-bold">{i + 1}. {t(step.title)}</h3>
              <p className="text-stone-700">{t(step.text)}</p>
            </li>
          ))}
        </ol>
        <div className={card}>
          <h3 className="font-display text-xl font-bold">{t("What you can bring in duty-free")}</h3>
          <dl className="grid gap-4 sm:grid-cols-4">
            {DUTY_FREE.map(([label, limit]) => (
              <div key={label}><dt className="text-sm text-stone-500">{t(label)}</dt><dd className="font-semibold">{t(limit)}</dd></div>
            ))}
          </dl>
          <p className="text-sm text-stone-600">{t("Each limit is separate. Alcohol and tobacco are for travellers aged 19 and over.")}</p>
        </div>
      </Section>

      <Section id="money" title={t("Money and cards")}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-5">
            <div className={card}>
              <h3 className="font-display text-xl font-bold">{t("How much cash do I need?")}</h3>
              <p className="text-stone-700">{t("Not much. Cards work in most shops, restaurants and taxis. Keep some won for street markets and for topping up a transit card.")}</p>
            </div>
            <div className={card}>
              <h3 className="font-display text-xl font-bold">{t("Get the tax back while you shop")}</h3>
              <p className="text-stone-700">{t("In shops with a Tax Free sign, show your passport and the tax comes off at the till for purchases from 15,000 won to just under 1,000,000 won, up to 5,000,000 won per trip. For bigger purchases, claim the refund at the airport.")}</p>
            </div>
          </div>
          <Converter />
        </div>
      </Section>

      <Section id="transport" title={t("Getting around")}>
        <div className="grid gap-5 md:grid-cols-3">
          {CARDS.map((item) => (
            <div key={item.name} className={card}>
              <h3 className="font-display text-xl font-bold">{item.name}</h3>
              <p className="text-stone-700">{t(item.text)}</p>
              <OfficialLink href={item.href}>{t("Official website")}</OfficialLink>
            </div>
          ))}
        </div>
        <div className={card}>
          <h3 className="font-display text-xl font-bold">{t("From Incheon Airport to Seoul")}</h3>
          <p className="text-stone-700">{t("The AREX express train runs non-stop to Seoul Station in about 43 minutes from Terminal 1 and 51 minutes from Terminal 2. The all-stop train costs less and also stops at Hongik University. Airport buses go straight to the main hotel areas.")}</p>
        </div>
      </Section>

      <Section id="help" title={t("If you need help")}>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["1330", "Travel help and interpretation", "24 hours in Korean, English, Japanese and Chinese. Russian, Vietnamese, Thai, Malay and Indonesian from 8:00 to 19:00."],
            ["112", "Police", "Call for crime, threats or a lost passport."],
            ["119", "Fire and ambulance", "Call for fire, injury or sudden illness."],
          ].map(([number, title, text]) => (
            <a key={number} href={`tel:${number}`} className={`${card} block hover:border-stone-400`}>
              <span className="font-display text-3xl font-bold">{number}</span>
              <h3 className="font-semibold">{t(title)}</h3>
              <p className="text-stone-700">{t(text)}</p>
            </a>
          ))}
        </div>
      </Section>

      <EditorialArticles category="travel" />
    </div>
  );
}
