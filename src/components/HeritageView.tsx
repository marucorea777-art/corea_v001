import { useState } from "react";
import { PALACES, HERITAGE_ITEMS, TIMELINE } from "../data";
import { imageLabel, realPhoto } from "../lib/images";
import { useTranslatedData, useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import EditorialArticles from "./EditorialArticles";
import Photo from "./Photo";
import { Block, choiceClass, linkClass, PageHead } from "./ui";

const CATEGORIES = ["All", "Artifact", "Architecture", "Living Heritage", "Natural Heritage"] as const;

export default function HeritageView() {
  const { language, t } = useTranslation();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const { translatedData: palaces } = useTranslatedData(PALACES, ["name", "description", "keyHighlight", "detailedTips", "location"]);

  return (
    <div className="space-y-16 md:space-y-24">
      <PageHead title={t("Palaces and heritage")}><p>{t("Seoul's five royal palaces, and the objects and places behind the history.")}</p></PageHead>

      <Block title={t("The Five Grand Palaces")}>
        <ul className="border-t-2 border-ink">
          {palaces.map((palace) => {
            const photo = realPhoto(palace.image);
            return (
              <li key={palace.id} className="grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                <div>
                  <h3 className="text-2xl font-black md:text-3xl">{palace.name}</h3>
                  {language !== "ko" && <p lang="ko" className="text-xl">{palace.koreanName}</p>}
                  <p className="mt-2 text-soft">{t("Founded")} {palace.founded}</p>
                  <p className="text-soft">{palace.location}</p>
                </div>
                <div className="max-w-2xl space-y-3 leading-relaxed">
                  {photo && (
                    <figure>
                      <Photo src={photo} alt={palace.name} sizes="(min-width: 1024px) 42rem, 100vw" className="aspect-[3/2] w-full object-cover" />
                      <figcaption className="mt-1 text-sm text-soft">{t(imageLabel(photo))}</figcaption>
                    </figure>
                  )}
                  <p className="text-lg">{palace.description}</p>
                  <p><strong>{t("Key Highlights")}:</strong> {palace.keyHighlight}</p>
                  <p className="border-l-8 border-signal pl-4">{palace.detailedTips}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Block>

      <Block title={t("Treasures of the Kingdom")}>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={choiceClass(category === c)}>{t(c)}</button>
          ))}
        </div>
        <ul className="mt-6 border-t-2 border-ink">
          {HERITAGE_ITEMS.filter((item) => category === "All" || item.category === category).map((item) => (
            <li key={item.id} className="grid gap-x-12 gap-y-2 border-b border-line py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <div>
                <h3 className="text-xl font-bold md:text-2xl">{t(item.name)}</h3>
                <p className="text-soft">{t(item.period)}</p>
              </div>
              <div className="max-w-2xl leading-relaxed">
                <p>{t(item.description)}</p>
                {item.id === "dokdo-island" && <PageLink page="dokdo" className={linkClass}>{t("How to visit Dokdo")}</PageLink>}
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t("Timeline of Kingdoms & Dynasties")}>
        <div className="border-t-2 border-ink">
          {TIMELINE.map((era) => (
            <details key={era.id} className="border-b border-line py-5">
              <summary className="cursor-pointer text-xl font-bold md:text-2xl">{t(era.title)} <span className="text-base font-normal text-soft">{t(era.period)}</span></summary>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed">{t(era.summary)}</p>
              <p className="mt-2 max-w-2xl leading-relaxed">{t(era.details)}</p>
            </details>
          ))}
        </div>
      </Block>

      <EditorialArticles category="heritage" />
    </div>
  );
}
