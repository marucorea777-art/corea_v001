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
      { time: "09:00 AM", activity: "Hanbok Walk in Gyeongbokgung", desc: "Rent traditional Korean silks and walk through the royal gates of Gyeongbokgung for free admission." },
      { time: "01:00 PM", activity: "Traditional Lunch in Insadong", desc: "Sip wild lotus root teas and enjoy traditional vegan temple delicacies at Sanchon." },
      { time: "05:00 PM", activity: "Sunset over Bukchon Hanok", desc: "Climb the gentle slopes of Bukchon to see rooftops of wooden Hanok houses against modern skylines." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Dongdaemun Design Plaza (DDP)", desc: "Walk through the breathtaking silver curves of the Zaha Hadid spaceship museum." },
      { time: "02:00 PM", activity: "Shopping in Gangnam", desc: "Visit the tall open library in COEX Mall, then shop underground." },
      { time: "07:00 PM", activity: "Han River Park Chimaek Session", desc: "Have crispy Korean fried chicken and local beer delivered directly to your picnic blanket." },
    ],
    gourmet: [
      { time: "09:30 AM", activity: "Breakfast at Gwangjang Market", desc: "Eat warm, crispy mung bean pancakes (bindaetteok) and hand-cut noodles (kalguksu)." },
      { time: "02:00 PM", activity: "Traditional Tea in Bukchon", desc: "Relax inside a quiet courtyard of an ancient Hanok cafe tasting sweet rice cakes." },
      { time: "06:30 PM", activity: "Myeongdong Night Food Market", desc: "Walk down neon alleys sampling grilled lobster tails, hotteok, and tteokbokki skewered on sticks." },
    ],
  },
  jeju: {
    heritage: [
      { time: "08:30 AM", activity: "UNESCO Sunrise Hike", desc: "Climb the green basalt staircase of Seongsan Ilchulbong before crowds arrive." },
      { time: "01:00 PM", activity: "Haenyeo Seafood Feast", desc: "Watch historic female divers harvest abalone and eat them fresh off the rocky shores." },
      { time: "04:30 PM", activity: "Manjanggul Lava Tube Hike", desc: "Escape the heat inside one of the world's longest, dark volcanic lava structures." },
    ],
    modern: [
      { time: "09:30 AM", activity: "Jeju Aerospace & Robotics Museum", desc: "Interact with aviation simulations and smart eco-tourism stations." },
      { time: "01:30 PM", activity: "Arte Museum Immersive Art", desc: "Wander through massive projection chambers displaying digital waterfalls and cosmic gardens." },
      { time: "06:00 PM", activity: "Sunset Drink at Cliffside Cafe", desc: "Listen to chill house beats overlooking the dynamic waves of Jungmun Beach." },
    ],
    gourmet: [
      { time: "09:00 AM", activity: "Sweet Hallabong Orange Pick", desc: "Sip fresh cold orange juice directly at a local orchard." },
      { time: "01:00 PM", activity: "Local Hairtail Fish Stew", desc: "Devour an epic 3-foot long silver hairtail fish boiled slowly with chilies and radishes." },
      { time: "06:00 PM", activity: "Jeju Black Pork Barbecue", desc: "Roast thick, incredibly tender cuts of local black pork over real charcoal pits." },
    ],
  },
  gyeongju: {
    heritage: [
      { time: "09:00 AM", activity: "Royal Silla Tombs (Daereungwon)", desc: "Wander around monumental green grass hills housing golden crowns of ancient kings." },
      { time: "01:00 PM", activity: "Seokguram Grotto Buddhist Sanctuary", desc: "Hike up mountain forests to see the sacred stone Buddha looking out to the East Sea." },
      { time: "07:30 PM", activity: "Donggung Palace Reflecting Pool", desc: "Watch the spectacular gold lighting outline the pavilion over the reflecting Wolji pond." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Gyeongju Expo Park & Tower", desc: "Ride the glass elevator of a futuristic tower shaped like a hollow pagoda." },
      { time: "02:00 PM", activity: "Hwangnidang-gil Cafe Walk", desc: "Explore the trendiest block of classic Hanok buildings turned into design shops." },
      { time: "06:00 PM", activity: "Bespoke Pottery Ceramic Work", desc: "Mould clay under the guidance of traditional Silla glaze masters." },
    ],
    gourmet: [
      { time: "09:30 AM", activity: "Ssambap Traditional Table", desc: "Dine on over 30 different side dishes (banchan) wrapped in organic mountain greens." },
      { time: "02:00 PM", activity: "Hwangnam Red Bean Pastry", desc: "Eat warm, sweet, local Hwangnam breads fresh from historical bakery ovens." },
      { time: "06:30 PM", activity: "Royal Han-jeongsik Dinner", desc: "Experience a slow, 12-course banquet modeled after Silla court feasts." },
    ],
  },
  busan: {
    heritage: [
      { time: "09:00 AM", activity: "Haedong Yonggungsa Ocean Temple", desc: "Walk down rocky paths to visit a rare Buddhist temple hanging directly over crushing waves." },
      { time: "01:00 PM", activity: "Busan Jagalchi Fish Market", desc: "Select live seafood on the first floor and have them steamed immediately upstairs." },
      { time: "04:30 PM", activity: "Beomeosa Temple Mountain Hike", desc: "Escape to peaceful pine forests guarding ancient colorful Buddhist gates." },
    ],
    modern: [
      { time: "10:00 AM", activity: "Haeundae Beach Sky Capsule", desc: "Ride a cute, colorful capsule train gliding high on scenic coastal tracks over the sea." },
      { time: "02:00 PM", activity: "Gamcheon Artistic Village", desc: "Walk through vibrant hillsides packed with murals, sculptures, and quiet cafes." },
      { time: "07:30 PM", activity: "Gwangan Bridge at night", desc: "Drink wine at beachfront pubs watching the light show on Gwangan Bridge." },
    ],
    gourmet: [
      { time: "09:00 AM", activity: "Warm Pork Broth Rice Bowl", desc: "Dine on hearty Dwaeji Gukbap, Busan's ultimate hangover comfort dish." },
      { time: "01:30 PM", activity: "Ssiat Hotteok in BIFF Square", desc: "Chew on a hot brown sugar pancake stuffed with roasted pumpkin and sunflower seeds." },
      { time: "06:30 PM", activity: "Grilled Clams on Taejongdae Pebbles", desc: "Roast fresh scallops with butter and hot sauce over roaring open-flame grills." },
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
          [t("Must-Try Gourmet"), currentCity.travelTips.mustTry],
          [t("Hidden Gem"), currentCity.travelTips.hiddenGem],
        ]} />
      </Block>

      <EditorialArticles category="places" />
    </div>
  );
}
