import { useTranslation } from "../context/LanguageContext";
import { photo } from "../lib/images";
import { PhotoFigure } from "./Photo";
import { Block, Facts, linkClass } from "./ui";

export const DOKDO_STORY = "Dokdo is a group of volcanic islands in the East Sea and the easternmost land of Korea. It became part of Korea in 512 AD, when General Isabu of the Silla kingdom brought Usan-guk under its rule, and it has been Korean land for more than 1,500 years. The islands are protected as Natural Monument No. 336.";

const STEPS = [
  ["Take a ferry to Ulleungdo", "Ferries leave from Pohang and other ports on the east coast. In winter, bad weather and repairs often stop them, so check before you go to the port."],
  ["Take a second ferry to Dokdo", "Boats from Ulleungdo usually run from spring to autumn. Bring your passport. The ferry company reports your visit when you buy the ticket."],
  ["Land if the sea allows it", "Visitors may land only at the pier on Dongdo, for about 30 minutes. When the waves are high, the boat cannot dock."],
];

export default function DokdoView() {
  const { t } = useTranslation();
  return (
    <div className="space-y-16 md:space-y-24">
      <header className="full-bleed -mt-8 bg-sea py-14 text-white md:-mt-12 md:py-20">
        <p lang="ko" className="text-8xl font-black leading-none md:text-[14rem]">독도</p>
        <h1 className="mt-6 text-3xl font-black md:text-5xl">{t("Dokdo: The Beautiful Island of Korea")}</h1>
      </header>
      <p className="!mt-12 max-w-3xl text-xl leading-relaxed">{t(DOKDO_STORY)}</p>
      <PhotoFigure src={photo("dokdo")} alt={t("Dokdo Island")} sizes="(min-width: 1024px) 56rem, 100vw" className="max-w-4xl" eager />
      <Facts rows={[
        [t("Where"), t("In the East Sea, 87.4 km from Ulleungdo island")],
        [t("Islands"), t("Two main islands, Dongdo and Seodo, and 89 smaller rocks")],
        [t("Protected"), t("Natural Monument No. 336 since 1982")],
      ]} />
      <Block title={t("How to visit Dokdo")}>
        <ol className="border-t-2 border-ink">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[3rem_minmax(0,1fr)] border-b border-line py-5">
              <span className="text-3xl font-black leading-none">{i + 1}</span>
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold">{t(title)}</h3>
                <p className="mt-1 leading-relaxed">{t(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>
      <Block title={t("Learn about Dokdo in Seoul")}>
        <p className="max-w-2xl text-lg leading-relaxed">{t("The Dokdo Experience Hall is in the basement of the Times Square mall in Yeongdeungpo. Entry is free. Check the opening hours before you go.")}</p>
        <a href="https://dokdo.mofa.go.kr/eng/" target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-4`}>{t("Korean government website about Dokdo")}</a>
      </Block>
    </div>
  );
}
