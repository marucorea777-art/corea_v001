import { useState } from "react";
import { CULTURE_CATEGORIES, CULTURE_ITEMS, HANGUL_CONCEPTS, CARD_STYLES } from "../data";
import { useTranslatedData, useTranslation } from "../context/LanguageContext";
import EditorialArticles from "./EditorialArticles";
import Photo from "./Photo";
import { imageLabel, realPhoto } from "../lib/images";
import { Block, buttonClass, choiceClass, fieldClass, linkClass, PageHead } from "./ui";

export default function CultureView() {
  const { language, t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>("gastronomy");
  
  // Calligraphy card generator states
  const [selectedConceptIndex, setSelectedConceptIndex] = useState<number>(0);
  const [selectedStyleIndex, setSelectedStyleIndex] = useState<number>(0);
  const [recipientName, setRecipientName] = useState<string>("");
  const [customMessage, setCustomMessage] = useState<string>("");
  const [cardGenerated, setCardGenerated] = useState<boolean>(false);

  // Dynamic Translation of static content
  const { translatedData: translatedCategories } = useTranslatedData(CULTURE_CATEGORIES, ["title", "subtitle", "intro"]);
  const { translatedData: translatedItems } = useTranslatedData(CULTURE_ITEMS, ["title", "summary", "details", "highlights", "tips"]);
  const { translatedData: translatedConcepts } = useTranslatedData(HANGUL_CONCEPTS, ["meaning", "poeticDescription"]);
  const { translatedData: translatedStyles } = useTranslatedData(CARD_STYLES, ["name"]);

  const activeCategoryData = translatedCategories.find(c => c.id === activeCategory);
  const filteredItems = translatedItems.filter(item => item.categoryId === activeCategory);

  const selectedConcept = translatedConcepts[selectedConceptIndex] || HANGUL_CONCEPTS[0];
  const selectedStyle = translatedStyles[selectedStyleIndex] || CARD_STYLES[0];

  const handleResetCard = () => {
    setCardGenerated(false);
    setRecipientName("");
    setCustomMessage("");
  };

  return (
    <div className="space-y-16 md:space-y-24">
      <PageHead title={t("Korean food and culture")}><p>{t("What to eat, what to look at and what the words mean.")}</p></PageHead>

      <section className="!mt-8">
        <div className="flex flex-wrap gap-2">
          {translatedCategories.map((cat) => (
            <button key={cat.id} type="button" aria-pressed={activeCategory === cat.id} onClick={() => setActiveCategory(cat.id)} className={choiceClass(activeCategory === cat.id)}>{cat.title}</button>
          ))}
        </div>
        {activeCategoryData && (
          <>
            <h2 className="mt-10 text-2xl font-black md:text-4xl">{activeCategoryData.title}</h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed">{activeCategoryData.intro}</p>
          </>
        )}
        <ul className="mt-6 border-t-2 border-ink">
          {filteredItems.map((item) => {
            const photo = realPhoto(item.image);
            return (
              <li key={item.id} className="grid gap-x-12 gap-y-3 border-b border-line py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                <div>
                  <h3 className="text-2xl font-black md:text-3xl">{item.title}</h3>
                  {language !== "ko" && <p lang="ko" className="text-xl">{item.koreanName}</p>}
                </div>
                <div className="max-w-2xl space-y-3 leading-relaxed">
                  {photo && (
                    <figure>
                      <Photo src={photo} alt={item.title} sizes="(min-width: 1024px) 42rem, 100vw" className="aspect-[3/2] w-full object-cover" />
                      <figcaption className="mt-1 text-sm text-soft">{t(imageLabel(photo))}</figcaption>
                    </figure>
                  )}
                  <p className="text-lg">{item.details}</p>
                  <ul className="list-disc pl-5">{item.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  {item.tips && <p className="border-l-8 border-signal pl-4">{item.tips}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Block title={t("Make a Hangul card")} intro={t("Choose a word, add a name and a short message.")}>
        <div className="grid gap-10 lg:grid-cols-2">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setCardGenerated(true); }}>
            <div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {translatedConcepts.map((concept, i) => (
                  <button key={concept.hangul} type="button" aria-pressed={selectedConceptIndex === i} onClick={() => { setSelectedConceptIndex(i); setCardGenerated(false); }} className={`${choiceClass(selectedConceptIndex === i)} py-2`}>
                    <span lang="ko" className="block text-2xl font-black">{concept.hangul}</span>
                    <span className="block text-sm font-normal">{concept.romanization}</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 leading-relaxed"><strong>{selectedConcept.meaning}.</strong> {selectedConcept.poeticDescription}</p>
            </div>
            <select aria-label={t("2. Select Traditional Palette")} value={selectedStyleIndex} onChange={(e) => { setSelectedStyleIndex(Number(e.target.value)); setCardGenerated(false); }} className={`${fieldClass} w-full`}>
              {translatedStyles.map((style, i) => <option key={style.id} value={i}>{style.name}</option>)}
            </select>
            <label className="block font-bold">{t("Name")}
              <input type="text" required maxLength={20} value={recipientName} onChange={(e) => { setRecipientName(e.target.value); setCardGenerated(false); }} placeholder={t("e.g., Dear Sophie")} className={`${fieldClass} mt-1 w-full font-normal`} />
            </label>
            <label className="block font-bold">{t("Message")}
              <textarea maxLength={70} rows={2} value={customMessage} onChange={(e) => { setCustomMessage(e.target.value); setCardGenerated(false); }} placeholder={t("e.g., Wishing you a peaceful season full of warmth.")} className={`${fieldClass} mt-1 w-full py-2 font-normal`} />
            </label>
            <button type="submit" disabled={!recipientName.trim()} className={buttonClass}>{t("Make a card")}</button>
          </form>
          <div aria-live="polite" className="flex min-h-80 items-center justify-center bg-mist p-6">
            {cardGenerated ? (
              <div className="w-full max-w-sm">
                <div className={`flex aspect-[3/4] flex-col justify-between bg-gradient-to-b p-6 ${selectedStyle.bgGradient} ${selectedStyle.textColor}`}>
                  <p className="font-bold">{recipientName}</p>
                  <div className="text-center">
                    <p lang="ko" className={`text-8xl font-bold ${selectedStyle.fontStyle}`}>{selectedConcept.hangul}</p>
                    <p className="mt-3">{selectedConcept.romanization}: {selectedConcept.meaning}</p>
                  </div>
                  <p className="min-h-12 leading-relaxed">{customMessage}</p>
                </div>
                <button type="button" onClick={handleResetCard} className={`${linkClass} mt-3 cursor-pointer`}>{t("새로 만들기")}</button>
              </div>
            ) : <p lang="ko" className="text-9xl font-black">{selectedConcept.hangul}</p>}
          </div>
        </div>
      </Block>

      <EditorialArticles category="culture" />
    </div>
  );
}
