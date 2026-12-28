import { useState } from "react";
import { DESTINATIONS } from "../data";
import { useTranslatedData, useTranslation } from "../context/LanguageContext";
import EditorialArticles from "./EditorialArticles";
import Photo from "./Photo";
import { imageLabel, realPhoto } from "../lib/images";
import { Block, choiceClass, Facts, PageHead } from "./ui";

const ITINERARIES: Record<string, Record<string, { time: string; activity: string; desc: string }[]>> = {
  seoul: {
    heritage: [
      { time: "09:00 AM", activity: "Hanbok Walk in Gyeongbokgung", desc: "Rent hanbok near the palace and enter for free." },
      { time: "01:00 PM", activity: "Traditional Lunch in Insadong", desc: "Have a temple-style vegetarian lunch and a cup of tea." },
      { time: "05:00 PM", activity: "Sunset over Bukchon Hanok", desc: "Look over the tiled roofs of the old houses." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Dongdaemun Design Plaza (DDP)", desc: "Walk around the curved silver building by Zaha Hadid." },
      { time: "02:00 PM", activity: "Shopping in Gangnam", desc: "Visit the tall open library in COEX Mall, then shop underground." },
      { time: "07:00 PM", activity: "Chicken and beer by the Han River", desc: "Have fried chicken delivered to the park and drink beer by the river." },
    ],
    gourmet: [
      { time: "09:30 AM", activity: "Breakfast at Gwangjang Market", desc: "Try mung bean pancakes (bindaetteok) and hand-cut noodles (kalguksu)." },
      { time: "02:00 PM", activity: "Traditional Tea in Bukchon", desc: "Rest in a hanok tea house and try sweet rice cakes." },
      { time: "06:30 PM", activity: "Myeongdong Night Food Market", desc: "Try hotteok, tteokbokki and grilled seafood from the stalls." },
    ],
  },
  jeju: {
    heritage: [
      { time: "08:30 AM", activity: "Sunrise at Seongsan Ilchulbong", desc: "Climb Seongsan Ilchulbong before the crowds arrive." },
      { time: "01:00 PM", activity: "Haenyeo Seafood Feast", desc: "Eat seafood caught by the women divers." },
      { time: "04:30 PM", activity: "Manjanggul Lava Tube Hike", desc: "Walk inside a lava tube. It is cool even in summer, so bring a jacket." },
    ],
    modern: [
      { time: "09:30 AM", activity: "Jeju Aerospace Museum", desc: "See aircraft and try the flight simulators." },
      { time: "01:30 PM", activity: "Arte Museum Immersive Art", desc: "Walk through dark rooms filled with moving light and sound." },
      { time: "06:00 PM", activity: "Sunset Drink at Cliffside Cafe", desc: "Watch the sun go down over Jungmun Beach." },
    ],
    gourmet: [
      { time: "09:00 AM", activity: "Sweet Hallabong Orange Pick", desc: "Pick hallabong oranges at a local orchard and drink the juice." },
      { time: "01:00 PM", activity: "Local Hairtail Fish Stew", desc: "Try hairtail fish cooked with radish and chilli." },
      { time: "06:00 PM", activity: "Jeju Black Pork Barbecue", desc: "Grill thick slices of local black pork at the table." },
    ],
  },
  gyeongju: {
    heritage: [
      { time: "09:00 AM", activity: "Royal Silla Tombs (Daereungwon)", desc: "Walk between the royal tombs. One of them is open inside." },
      { time: "01:00 PM", activity: "Seokguram Grotto Buddhist Sanctuary", desc: "See the stone Buddha that looks toward the East Sea." },
      { time: "07:30 PM", activity: "Donggung Palace Reflecting Pool", desc: "See the pavilions reflected in Wolji pond after dark." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Gyeongju Expo Park & Tower", desc: "Go up the tower with a pagoda-shaped gap in the middle." },
      { time: "02:00 PM", activity: "Hwangnidan-gil cafe walk", desc: "Look around the cafes and shops in old hanok houses." },
      { time: "06:00 PM", activity: "Pottery class", desc: "Make a cup or bowl at a pottery workshop." },
    ],
    gourmet: [
      { time: "09:30 AM", activity: "Ssambap lunch", desc: "Wrap rice and side dishes in fresh leaves." },
      { time: "02:00 PM", activity: "Hwangnam Red Bean Pastry", desc: "Buy Hwangnam bread, a red bean pastry, fresh from the oven." },
      { time: "06:30 PM", activity: "Hanjeongsik dinner", desc: "Have a set dinner of many small Korean dishes." },
    ],
  },
  busan: {
    heritage: [
      { time: "09:00 AM", activity: "Haedong Yonggungsa Ocean Temple", desc: "Walk down the steps to a Buddhist temple on the sea rocks." },
      { time: "01:00 PM", activity: "Busan Jagalchi Fish Market", desc: "Choose seafood on the ground floor and have it cooked upstairs." },
      { time: "04:30 PM", activity: "Beomeosa Temple Mountain Hike", desc: "Walk up through the pine trees to an old temple." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Haeundae Beach Sky Capsule", desc: "Ride a small capsule train on a high track along the sea." },
      { time: "02:00 PM", activity: "Gamcheon Artistic Village", desc: "Walk the lanes between painted houses and small galleries." },
      { time: "07:30 PM", activity: "Gwangan Bridge at night", desc: "See the lights of the bridge from Gwangalli Beach." },
    ],
    gourmet: [
      { time: "09:00 AM", activity: "Warm Pork Broth Rice Bowl", desc: "Have dwaeji gukbap, the pork and rice soup Busan is known for." },
      { time: "01:30 PM", activity: "Ssiat Hotteok in BIFF Square", desc: "Try a hot pancake filled with brown sugar and seeds." },
      { time: "06:30 PM", activity: "Grilled Clams on Taejongdae Pebbles", desc: "Grill shellfish with butter and hot sauce by the sea." },
    ],
  },
};

export default function PlacesView() {
  const { language, t } = useTranslation();

  const [selectedCityId, setSelectedCityId] = useState<string>("seoul");
  const [itineraryStyle, setItineraryStyle] = useState<"heritage" | "modern" | "gourmet">("heritage");

  // Custom destinations and deletions
  // Translate destination data dynamically
  const { translatedData: translatedDestinations } = useTranslatedData(DESTINATIONS, [
    "name",
    "tagline",
    "description",
    "highlights",
    "attractions",
    "travelTips",
  ]);

  const currentCity = translatedDestinations.find((d) => d.id === selectedCityId) ?? translatedDestinations[0];

  const { translatedData: activeItinerary } = useTranslatedData(ITINERARIES[currentCity.id][itineraryStyle], ["activity", "desc"]);

  const nameOf = (city: (typeof translatedDestinations)[number]) => (language === "ko" ? city.koreanName : city.name);

  return (
    <div className="space-y-16 md:space-y-20">
      <PageHead title={t("Where to go in Korea")}><p>{t("What to see in four cities, with a day plan for each.")}</p></PageHead>

      <div className="!mt-8 grid grid-cols-2 gap-2 md:grid-cols-4">
        {translatedDestinations.map((city) => (
          <button key={city.id} type="button" aria-pressed={selectedCityId === city.id} onClick={() => setSelectedCityId(city.id)} className={`${choiceClass(selectedCityId === city.id)} py-3`}>
            <span className="block text-xl font-black md:text-2xl">{nameOf(city)}</span>
            {language !== "ko" && <span lang="ko" className="block font-normal">{city.koreanName}</span>}
          </button>
        ))}
      </div>

      <section className="!mt-10">
        <h2 className="text-4xl font-black md:text-6xl">{nameOf(currentCity)}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{currentCity.description}</p>
      </section>

      <Block title={t("What to see")}>
        <ul className="border-t-2 border-ink">
          {currentCity.attractions.map((place) => {
            const photo = realPhoto(place.image);
            return (
              <li key={place.name} className="grid gap-x-8 gap-y-3 border-b border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                <h3 className="text-xl font-bold md:text-2xl">{place.name}</h3>
                <div className="max-w-2xl">
                  <p className="leading-relaxed">{place.desc}</p>
                  {photo && (
                    <figure className="mt-4">
                      <Photo src={photo} alt={place.name} sizes="(min-width: 768px) 42rem, 100vw" className="aspect-[3/2] w-full object-cover" />
                      <figcaption className="mt-1 text-sm text-soft">{t(imageLabel(photo))}</figcaption>
                    </figure>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Block>

      <Block title={t("Plan a day")} intro={t("Choose what you like most.")}>
        <div className="flex flex-wrap gap-2">
          {(["heritage", "modern", "gourmet"] as const).map((style) => (
            <button key={style} type="button" aria-pressed={itineraryStyle === style} onClick={() => setItineraryStyle(style)} className={choiceClass(itineraryStyle === style)}>{t(style)}</button>
          ))}
        </div>
        <ol className="mt-6 border-t-2 border-ink">
          {activeItinerary.map((step) => (
            <li key={step.time} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[10rem_minmax(0,1fr)]">
              <span className="text-2xl font-black">{step.time}</span>
              <div className="max-w-2xl"><h3 className="text-xl font-bold">{step.activity}</h3><p className="mt-1 leading-relaxed">{step.desc}</p></div>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={t("Good to know")}>
        <Facts rows={[
          [t("Best Time to Visit"), currentCity.travelTips.bestTime],
          [t("What to eat"), currentCity.travelTips.mustTry],
          [t("Less known"), currentCity.travelTips.hiddenGem],
        ]} />
      </Block>

      <EditorialArticles category="places" />
    </div>
  );
}
