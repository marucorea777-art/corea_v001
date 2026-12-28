import { Palace, HeritageItem, TimelineItem, CultureCategory, CultureItem, Destination, Festival, HangulConcept, CardStyle } from "./types";
import { img } from "./lib/images";

export const PALACES: Palace[] = [
  {
    id: "gyeongbokgung",
    name: "Gyeongbokgung",
    koreanName: "경복궁",
    founded: "1395",
    description: "The main palace of the Joseon dynasty, built in 1395 in the north of old Seoul. See the throne hall, Geunjeongjeon, and Gyeonghoeru, a pavilion that stands in a pond.",
    keyHighlight: "Guard-changing ceremony and Gyeonghoeru pavilion",
    image: img("gyeongbokgung"),
    location: "Sajik-ro, Jongno-gu, Seoul",
    detailedTips: "Entry is free if you wear hanbok, and there are rental shops nearby. The guard-changing ceremony is at 10:00 and 14:00, every day except Tuesday."
  },
  {
    id: "changdeokgung",
    name: "Changdeokgung",
    koreanName: "창덕궁",
    founded: "1405",
    description: "A UNESCO World Heritage site. Many Joseon kings chose to live here. The buildings follow the slope of the hill instead of a straight line.",
    keyHighlight: "The Secret Garden (Huwon)",
    image: img("changdeokgung"),
    location: "Yulgok-ro, Jongno-gu, Seoul",
    detailedTips: "The Secret Garden needs a separate ticket. Tickets sell out, so book online before you go."
  },
  {
    id: "deoksugung",
    name: "Deoksugung",
    koreanName: "덕수궁",
    founded: "1593",
    description: "The palace where wooden halls stand next to Western-style stone buildings. It is a short walk from City Hall station.",
    keyHighlight: "Seokjojeon, the stone hall, and the path along the palace wall",
    image: img("deoksugung"),
    location: "Sejong-daero, Jung-gu, Seoul",
    detailedTips: "Walk the path along the stone wall in autumn, when the ginkgo trees turn yellow. The palace stays open until 21:00."
  },
  {
    id: "changgyeonggung",
    name: "Changgyeonggung",
    koreanName: "창경궁",
    founded: "1483",
    description: "King Seongjong built it as a home for the older queens of the family. Its main hall, Myeongjeongjeon, is the oldest one left in Seoul's palaces.",
    keyHighlight: "Myeongjeongjeon hall and Chundangji pond",
    image: img("changgyeonggung_palace_traditional"),
    location: "Changgyeonggung-ro, Jongno-gu, Seoul",
    detailedTips: "It is quieter than the other palaces. In the evening the path around Chundangji pond is lit."
  },
  {
    id: "gyeonghuigung",
    name: "Gyeonghuigung",
    koreanName: "경희궁",
    founded: "1623",
    description: "The western palace, used by kings when they had to leave the main one. It stands next to the Seoul Museum of History.",
    keyHighlight: "Sungjeongjeon, the throne hall",
    image: img("gyeonghuigung"),
    location: "Saemunan-ro, Jongno-gu, Seoul",
    detailedTips: "Entry is free, and there are few visitors. It is a good place to photograph wooden roofs and stone steps."
  }
];

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: "moon-jar",
    name: "The Joseon Moon Jar",
    category: "Artifact",
    description: "A large, round white porcelain jar. Potters made the top and bottom halves separately and joined them, so each jar is slightly uneven. The shape looks like a full moon.",
    image: img("joseon_moon_jar"),
    period: "Joseon Dynasty (17th - 18th Century)",
    keyHighlight: "Beauty of Imperfection & Minimalist Aesthetics"
  },
  {
    id: "golden-crowns",
    name: "Silla Golden Crown",
    category: "Artifact",
    description: "Gold crowns found in the royal tombs of Gyeongju. They are cut from sheet gold and hung with comma-shaped jade beads. The upright parts look like tree branches.",
    image: img("silla_gold_crown"),
    period: "Silla Kingdom (5th - 6th Century)",
    keyHighlight: "Masterful Goldsmithing & Sacred Shamanic Tree Symbolism"
  },
  {
    id: "bulguksa",
    name: "Bulguksa Temple",
    category: "Architecture",
    description: "A temple in Gyeongju from the Silla period. Look for the stone stairs at the front and the two pagodas in the yard, the plain Seokgatap and the detailed Dabotap.",
    image: img("bulguksa_temple"),
    period: "Unified Silla (Founded 751 AD)",
    keyHighlight: "The stone bridges of Cheongungyo and Baekungyo, and Dabotap Pagoda"
  },
  {
    id: "hangeul-script",
    name: "Hunminjeongeum",
    category: "Living Heritage",
    description: "The book that explains Hangeul, the Korean alphabet. King Sejong had the letters made in 1443 so that ordinary people could learn to read. The basic consonants show the shape of the mouth and tongue.",
    image: img("hunminjeongeum"),
    period: "Joseon Dynasty (1443 AD)",
    keyHighlight: "The scientific vowel-consonant phonetic structures & democratic literacy"
  },
  {
    id: "dokdo-island",
    name: "Dokdo Island",
    category: "Natural Heritage",
    description: "Volcanic islands in the East Sea and Natural Monument No. 336. They have been part of Korean history since 512 AD, when General Isabu of Silla brought Usan-guk under its rule.",
    image: img("dokdo_island"),
    period: "Silla Kingdom (512 AD) – Present",
    keyHighlight: "Volcanic Basalt Cliffs & Sovereign National Natural Monument"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "three-kingdoms",
    title: "Three Kingdoms Period",
    period: "57 BC - 668 AD",
    summary: "Goguryeo, Baekje and Silla fought for control of the peninsula.",
    details: "Buddhism arrived in this period. Goguryeo in the north left large painted tombs, Baekje made fine Buddhist art, and Silla worked in gold.",
    image: img("baekje_burner")
  },
  {
    id: "unified-silla",
    title: "Unified Silla & Balhae",
    period: "668 - 935 AD",
    summary: "Silla ruled most of the peninsula, and Balhae ruled the north.",
    details: "The capital was Seorabeol, now Gyeongju. Bulguksa temple and Seokguram grotto were built in this period, and Silla traded along the Silk Road.",
    image: img("gyeongju_historic")
  },
  {
    id: "goryeo-dynasty",
    title: "Goryeo Dynasty",
    period: "918 - 1392 AD",
    summary: "The name Korea comes from Goryeo.",
    details: "Goryeo is known for green celadon. It also left the Tripitaka Koreana, more than 81,000 wooden printing blocks, and Jikji, a book printed with movable metal type.",
    image: img("goryeo_celadon")
  },
  {
    id: "joseon-dynasty",
    title: "Joseon Dynasty",
    period: "1392 - 1910 AD",
    summary: "The dynasty that made Seoul the capital.",
    details: "King Taejo founded Joseon and moved the capital to Hanyang, today's Seoul. Hangeul was made under King Sejong, and all five palaces in Seoul date from the Joseon period.",
    image: img("joseon_desk")
  }
];

export const CULTURE_CATEGORIES: CultureCategory[] = [
  {
    id: "gastronomy",
    title: "Food",
    subtitle: "Harmony, Fermentation, and Seasonal Abundance",
    coverImage: img("hansik_feast"),
    intro: "A Korean meal is usually rice, soup and several side dishes shared by the table. Many dishes use fermented sauces and vegetables."
  },
  {
    id: "arts",
    title: "Traditional crafts",
    subtitle: "Elegance of Line, Flow, and Living Materials",
    coverImage: img("hanbok_court"),
    intro: "Clothes and pottery you will see in palaces, museums and shops."
  },
  {
    id: "global",
    title: "Film, music and TV",
    subtitle: "Vibrant Beats, Narrative Cinema, and Global Connection",
    coverImage: img("kpop_concert"),
    intro: "Music, films and series, and where to see them being made."
  },
  {
    id: "innovation",
    title: "Modern Korea",
    subtitle: "High-Tech Smart Cities and Robotic Futures",
    coverImage: img("songdo_smart"),
    intro: "New parts of the city, and robots you may see in shops and restaurants."
  }
];

export const CULTURE_ITEMS: CultureItem[] = [
  {
    id: "kimchi",
    categoryId: "gastronomy",
    title: "Kimchi & Jang",
    koreanName: "김치와 장",
    summary: "The heart and soul of Korean seasoning through lacto-fermentation.",
    details: "Kimchi is vegetables, most often cabbage, fermented with salt and chilli. Jang are fermented sauces such as doenjang (soybean) and gochujang (chilli). Both were kept in clay jars called onggi.",
    image: img("korean_kimchi"),
    highlights: ["Kept in clay jars", "Fermented", "Served with almost every meal"],
    tips: "Try mukeunji, kimchi aged for a long time, in a pork stew."
  },
  {
    id: "bibimbap",
    categoryId: "gastronomy",
    title: "Bibimbap",
    koreanName: "비빔밥",
    summary: "A colorful, visual bowl symbolizing cosmic harmony on a plate.",
    details: "The name means mixed rice. Rice comes with vegetables, egg and chilli paste, and you mix it all before you eat. Dolsot bibimbap is served in a hot stone bowl.",
    image: img("dolsot_bibimbap"),
    highlights: ["Often in a hot stone bowl", "Vegetables in five colours", "You choose how spicy it is"],
    tips: "In a stone bowl, leave the rice alone for a few minutes. The bottom turns crisp."
  },
  {
    id: "bulgogi",
    categoryId: "gastronomy",
    title: "Bulgogi",
    koreanName: "불고기",
    summary: "Sizzling, tender, sweet-and-savory marinated grilled beef.",
    details: "Thin slices of beef in soy sauce, pear, sesame oil and garlic, cooked on a grill or a hot plate. It is sweet and not spicy.",
    image: img("bulgogi_dish"),
    highlights: ["Grilled at the table or in the kitchen", "Pear makes the meat soft", "Not spicy"],
    tips: "Put a piece on a lettuce leaf, add a little ssamjang sauce and eat it in one bite."
  },
  {
    id: "ganjang-gejang",
    categoryId: "gastronomy",
    title: "Ganjang Gejang",
    koreanName: "간장게장",
    summary: "Exquisite raw crabs marinated in cured herb-soy sauce, known as a 'rice thief.'",
    details: "Raw crab kept in soy sauce with ginger and garlic. Koreans call it a rice thief because you finish the rice so fast.",
    image: img("ganjang_gejang_dish"),
    highlights: ["The crab is raw", "Salty, so eat it with rice", "Served cold"],
    tips: "When the meat is gone, mix warm rice and a drop of sesame oil into what is left in the shell."
  },
  {
    id: "tteokbokki",
    categoryId: "gastronomy",
    title: "Tteokbokki",
    koreanName: "떡볶이",
    summary: "Chewy cylinder rice cakes bathed in glossy, sweet and spicy chili sauce.",
    details: "Chewy rice cakes and fish cakes in a red chilli sauce, both sweet and spicy. You can buy it at markets and street stalls.",
    image: img("tteokbokki_dish"),
    highlights: ["Chewy rice cakes", "Sweet and spicy", "Sold at street stalls"],
    tips: "Order fried seaweed rolls (gimmari) or dumplings and dip them in the sauce."
  },
  {
    id: "hanbok",
    categoryId: "arts",
    title: "The Hanbok",
    koreanName: "한복",
    summary: "Traditional clothing characterized by vibrant colors and simple, flowing lines.",
    details: "Traditional clothes: a short jacket (jeogori) with a full, high-waisted skirt (chima) or wide trousers. People wear them for weddings and holidays.",
    image: img("hanbok_court"),
    highlights: ["Curved sleeves and collar", "Strong, plain colours", "High waist"],
    tips: "Shops also sell everyday hanbok, a simpler version for normal wear."
  },
  {
    id: "pottery",
    categoryId: "arts",
    title: "Buncheong & Celadon",
    koreanName: "분청과 청자",
    summary: "Exquisite clay artistry representing royal luxury and rustic warmth.",
    details: "Celadon from the Goryeo period has a blue-green glaze. Buncheong from early Joseon is covered in white clay, then carved or painted with loose patterns, often fish.",
    image: img("goryeo_celadon"),
    highlights: ["Celadon: blue-green glaze", "Buncheong: white clay and brush strokes", "Made by hand"],
    tips: "Icheon, near Seoul, has a pottery village with workshops and shops."
  },
  {
    id: "kpop-phenomenon",
    categoryId: "global",
    title: "K-Pop & Dance",
    koreanName: "케이팝",
    summary: "A global musical force blending high production values and choreography.",
    details: "Groups train for years and perform songs with exact group dances. Fans follow them through videos, shows and fan clubs.",
    image: img("kpop_concert"),
    highlights: ["Group dances", "Big-budget music videos", "Active fan clubs"],
    tips: "Dance studios in Hongdae teach short classes for visitors."
  },
  {
    id: "korean-cinema",
    categoryId: "global",
    title: "K-Cinema & Drama",
    koreanName: "K-무비와 드라마",
    summary: "Compelling narratives that tackle profound societal and human themes.",
    details: "'Parasite' won the Oscar for best picture, and 'Squid Game' was watched around the world. Many Korean stories mix humour with money and class.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
    highlights: ["Stories that mix genres", "Often about money and class", "Subtitles in many languages"],
    tips: "The Busan International Film Festival (BIFF) is held every autumn."
  },
  {
    id: "smart-cities",
    categoryId: "innovation",
    title: "Hyper-Connected Songdo",
    koreanName: "송도 스마트시티",
    summary: "A sustainable city built from scratch on reclaimed land.",
    details: "A new city in Incheon built on land taken from the sea. Pipes under the streets carry household waste to a collection centre.",
    image: img("songdo_smart"),
    highlights: ["Waste pipes under the streets", "Built on reclaimed land", "Large central park"],
    tips: "Songdo Central Park has boats and bicycles for hire."
  },
  {
    id: "k-robotics",
    categoryId: "innovation",
    title: "Advanced Robotics & AI",
    koreanName: "로보틱스 테크",
    summary: "Pioneering service robots, humanoid design, and autonomous AI.",
    details: "Korea uses more factory robots per worker than almost any other country. In restaurants a robot may bring your food, and some cafes use a robot arm to make coffee.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
    highlights: ["Serving robots in restaurants", "Driverless subway lines", "Order screens in many shops"],
    tips: "Look for a robot coffee stand in large stations and malls."
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: "seoul",
    name: "Seoul",
    koreanName: "서울",
    tagline: "The Neon-Lit Capital of Ancient Spirit and High Tech",
    description: "The capital, with about 9 million people. Palaces, markets, mountains and nightlife are all a subway ride apart.",
    coverImage: img("seoul_gwanghwamun_namsan"),
    locationLabel: "37.5665° N, 126.9780° E",
    highlights: ["Dongdaemun Design Plaza", "Bukchon Hanok Village", "Myeongdong Street Food", "Namsan Seoul Tower"],
    travelTips: {
      bestTime: "April for cherry blossom, late October to early November for autumn leaves",
      mustTry: "Chimaek, fried chicken and beer, by the Han River",
      hiddenGem: "Iwha Mural Village, a hillside with painted walls and small cafes"
    },
    attractions: [
      {
        name: "Bukchon Hanok Village",
        desc: "A hillside of traditional houses between two palaces. People live here, so keep your voice down.",
        image: img("bukchon_village")
      },
      {
        name: "Dongdaemun Design Plaza (DDP)",
        desc: "A curved silver building by Zaha Hadid, with exhibitions, design shops and clothes markets nearby that stay open late.",
      }
    ]
  },
  {
    id: "jeju",
    name: "Jeju Island",
    koreanName: "제주도",
    tagline: "Volcanic Wonders, Haenyeo Divers, and Emerald Waters",
    description: "A volcanic island south of the mainland, with Hallasan, the highest mountain in South Korea, in the middle. It has black rock, beaches and orange farms.",
    coverImage: img("jeju_cliffs"),
    locationLabel: "33.4996° N, 126.5312° E",
    highlights: ["Seongsan Ilchulbong Tuff Cone", "Hallasan Volcanic National Park", "Manjanggul Lava Tube", "Haenyeo Divers Show"],
    travelTips: {
      bestTime: "Spring, when the yellow canola is in bloom, or early autumn for cooler weather",
      mustTry: "Black pork barbecue and hallabong oranges",
      hiddenGem: "Bijarim, a forest of old nutmeg trees with an easy path"
    },
    attractions: [
      {
        name: "Seongsan Ilchulbong",
        desc: "A volcanic crater by the sea. The climb takes about 30 minutes, and many people go up for the sunrise.",
        image: img("seongsan_crater")
      },
      {
        name: "The Haenyeo Culture",
        desc: "Women who dive for abalone and conch without air tanks. UNESCO lists their work as living heritage.",
        image: img("jeju_haenyeo")
      }
    ]
  },
  {
    id: "gyeongju",
    name: "Gyeongju",
    koreanName: "경주",
    tagline: "The Museum Without Walls and Capital of Golden Kings",
    description: "The capital of the Silla kingdom for almost 1,000 years. Grass-covered royal tombs and an old observatory are close to the centre. Bulguksa temple is a bus ride away.",
    coverImage: img("gyeongju_tombs"),
    locationLabel: "35.8562° N, 129.2132° E",
    highlights: ["Anapji (Donggung) Pond at night", "Daereungwon Royal Tomb Park", "Cheomseongdae Observatory", "Seokguram Grotto"],
    travelTips: {
      bestTime: "Mid-October, for ginkgo trees and pink muhly grass",
      mustTry: "Hwangnam bread, a small pastry filled with red bean",
      hiddenGem: "Hwangnidan-gil, a street of old houses with cafes and shops"
    },
    attractions: [
      {
        name: "Donggung Palace & Wolji Pond",
        desc: "A palace pond with pavilions. Go after dark, when the lights reflect in the water.",
        image: img("gyeongju_historic")
      },
      {
        name: "Cheomseongdae Observatory",
        desc: "A stone tower from the 7th century, used to watch the stars.",
        image: img("cheomseongdae")
      }
    ]
  },
  {
    id: "busan",
    name: "Busan",
    koreanName: "부산",
    tagline: "Dynamic Maritime Hub, Coastal Temples, and Sandy Shores",
    description: "Korea's second-largest city and its biggest port. It has beaches, fish markets and houses that climb the hills.",
    coverImage: img("busan_gwangan_bridge"),
    locationLabel: "35.1796° N, 129.0756° E",
    highlights: ["Haeundae Beach & Sky Capsule", "Gamcheon Culture Village", "Jagalchi Fish Market", "Haedong Yonggungsa Temple"],
    travelTips: {
      bestTime: "June to August for the beach, autumn for the film festival",
      mustTry: "Dwaeji gukbap, pork soup with rice, and ssiat hotteok, a sweet pancake with seeds",
      hiddenGem: "Cheongsapo Daritdol Skywalk, a glass walkway over the sea"
    },
    attractions: [
      {
        name: "Gamcheon Culture Village",
        desc: "Painted houses on a steep hillside, with small galleries and narrow steps. People live here, so be quiet in the lanes."
      },
      {
        name: "Haedong Yonggungsa Temple",
        desc: "A Buddhist temple on the rocks by the sea. Most Korean temples are in the mountains.",
        image: img("haedong_temple")
      }
    ]
  }
];

export const FESTIVALS: Festival[] = [
  {
    id: "jinhae",
    name: "Jinhae Cherry Blossom Festival",
    koreanName: "진해군항제",
    season: "Spring",
    region: "Gyeongsang",
    category: "Flower & Nature",
    location: "Jinhae-gu, Changwon-si, Gyeongsangnam-do",
    dateRange: "Late March – Early April",
    description: "Korea's largest cherry blossom festival, held in the port town of Jinhae.",
    image: img("jinhae_cherry_blossoms"),
    highlight: "Walking across the Romance Bridge over the flower-scattered stream",
    features: ["Yeojwacheon stream at night", "Military band parade", "Food stalls"],
    month: 4
  },
  {
    id: "yeouido-flower",
    name: "Yeouido Spring Flower Festival",
    koreanName: "여의도 봄꽃축제",
    season: "Spring",
    region: "Seoul/Capital",
    category: "Flower & Nature",
    location: "Yeouido Yunjung-ro, Yeongdeungpo-gu, Seoul",
    dateRange: "Early April",
    description: "Cherry blossom along the Han River in the middle of Seoul.",
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=1200&auto=format&fit=crop",
    highlight: "Strolling under night-lit cherry blossom tunnels along the Han River",
    features: ["Evening walk by the river", "Street music", "Food trucks"],
    month: 4
  },
  {
    id: "gurye-sansuyu",
    name: "Gurye Sansuyu Festival",
    koreanName: "구례 산수유꽃축제",
    season: "Spring",
    region: "Jeolla",
    category: "Flower & Nature",
    location: "Sandong-myeon, Gurye-gun, Jeollanam-do",
    dateRange: "Mid-to-Late March",
    description: "Yellow sansuyu blossom in stone-wall villages below Jirisan mountain.",
    highlight: "Golden yellow blossoms against Jirisan's snowy mountain backdrop",
    features: ["Sansuyu tea", "Stone-wall village path", "Local market"],
    month: 3
  },
  {
    id: "taean-tulip",
    name: "Taean World Tulip Festival",
    koreanName: "태안 세계튤립꽃축제",
    season: "Spring",
    region: "Chungcheong",
    category: "Flower & Nature",
    location: "Kkotji Beach, Taean-gun, Chungcheongnam-do",
    dateRange: "Mid-April – Early May",
    description: "Tulip gardens next to Kkotji Beach on the west coast.",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=1200&auto=format&fit=crop",
    highlight: "Breathtaking tulip flower carpets overlooking the ocean sunset",
    features: ["Lights after dark", "Tulip gardens by the sea", "Seafood market nearby"],
    month: 4
  },
  {
    id: "nonsan-strawberry",
    name: "Nonsan Strawberry Festival",
    koreanName: "논산 딸기축제",
    season: "Spring",
    region: "Chungcheong",
    category: "Food & Gourmet",
    location: "Nonsan Stream Park, Nonsan-si, Chungcheongnam-do",
    dateRange: "Late March",
    description: "Pick and taste strawberries in Nonsan, where many of Korea's strawberries grow.",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=1200&auto=format&fit=crop",
    highlight: "Unlimited fresh sweet strawberry picking directly in greenhouse farms",
    features: ["Strawberry picking", "Strawberry cake making", "Farm market"],
    month: 3
  },
  {
    id: "hampyeong-butterfly",
    name: "Hampyeong Butterfly Festival",
    koreanName: "함평 나비대축제",
    season: "Spring",
    region: "Jeolla",
    category: "Flower & Nature",
    location: "Hampyeong Expo Park, Jeollanam-do",
    dateRange: "Late April – Early May",
    description: "Butterflies, insects and spring flower fields in Hampyeong.",
    highlight: "Releasing thousands of colorful live butterflies into the open spring sky",
    features: ["Butterfly house", "Releasing butterflies", "Craft workshops"],
    month: 5
  },
  {
    id: "boseong-tea",
    name: "Boseong Green Tea Festival",
    koreanName: "보성다향대축제",
    season: "Spring",
    region: "Jeolla",
    category: "Food & Gourmet",
    location: "Daehan Dawon Tea Plantation, Boseong, Jeollanam-do",
    dateRange: "Early May",
    description: "Pick, make and taste green tea in the tea fields of Boseong.",
    image: img("boseong_tea_fields"),
    highlight: "Walking through the emerald terraced green tea hills in morning mist",
    features: ["Tea leaf picking", "Tea ceremony class", "Green tea food"],
    month: 5
  },
  {
    id: "jeju-fire",
    name: "Jeju Fire Festival",
    koreanName: "제주들불축제",
    season: "Spring",
    region: "Jeju",
    category: "Traditional & Culture",
    location: "Saebyeol Oreum, Jeju Island",
    dateRange: "Early March",
    description: "A festival at Saebyeol Oreum that recalls the old custom of burning fields after winter. Recent editions use light and media art instead of setting the hill on fire.",
    highlight: "Light and media art on the slopes of a volcanic hill",
    features: ["Lights on the hill", "Folk games", "Music"],
    month: 3
  },
  {
    id: "boryeong",
    name: "Boryeong Mud Festival",
    koreanName: "보령머드축제",
    season: "Summer",
    region: "Chungcheong",
    category: "Music & Arts",
    location: "Daecheon Beach, Boryeong, Chungcheongnam-do",
    dateRange: "Mid-to-Late July",
    description: "Mud pools, mud slides and concerts on Daecheon Beach.",
    image: img("boryeong_mud_festival"),
    highlight: "Mega mud slides and sunset live electronic concerts on the sand",
    features: ["Mud pools and slides", "Beach concerts", "Fireworks over the sea"],
    month: 7
  },
  {
    id: "gangneung-danoje",
    name: "Gangneung Danoje Festival",
    koreanName: "강릉단오제",
    season: "Summer",
    region: "Gangwon",
    category: "Traditional & Culture",
    location: "Namdaecheon Stream, Gangneung-si, Gangwon-do",
    dateRange: "May – June (5th day of 5th lunar month)",
    description: "A holiday on the fifth day of the fifth lunar month, usually in June, with rituals, mask plays and a market. UNESCO lists it as living heritage.",
    image: img("hanbok_court"),
    highlight: "Authentic UNESCO shamanic rituals and Gwanno silent masked drama",
    features: ["Shaman rituals and music", "Korean wrestling (ssireum)", "Surichwi rice cakes"],
    month: 6
  },
  {
    id: "daegu-chimaek",
    name: "Daegu Chimaek Festival",
    koreanName: "대구 치맥페스티벌",
    season: "Summer",
    region: "Gyeongsang",
    category: "Food & Gourmet",
    location: "Duryu Park, Daegu",
    dateRange: "Early July",
    description: "Fried chicken, cold beer and concerts in Duryu Park.",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=1200&auto=format&fit=crop",
    highlight: "Savoring piping-hot Korean fried chicken with ice-cold craft beers under summer stars",
    features: ["Fried chicken stalls", "Concerts", "Foot baths with ice"],
    month: 7
  },
  {
    id: "buyeo-lotus",
    name: "Buyeo Seodong Lotus Festival",
    koreanName: "부여 서동연꽃축제",
    season: "Summer",
    region: "Chungcheong",
    category: "Flower & Nature",
    location: "Gungnamji Pond, Buyeo-gun, Chungcheongnam-do",
    dateRange: "Mid-July",
    description: "Lotus flowers at Gungnamji, a royal pond from the Baekje kingdom.",
    highlight: "Nightly canoe rides amidst thousands of blooming pink lotus flowers",
    features: ["Lotus tea", "Lights after dark", "Canoe rides on the pond"],
    month: 7
  },
  {
    id: "muju-firefly",
    name: "Muju Firefly Festival",
    koreanName: "무주 반딧불축제",
    season: "Summer",
    region: "Jeolla",
    category: "Flower & Nature",
    location: "Namdaecheon Stream, Muju-gun, Jeollabuk-do",
    dateRange: "Late August – Early September",
    description: "Night walks to see wild fireflies near clean mountain streams.",
    highlight: "Guided night walks into pristine forests filled with twinkling wild fireflies",
    features: ["Firefly walks at night", "Star watching", "Wooden bridge over the stream"],
    month: 8
  },
  {
    id: "bonghwa-euno",
    name: "Bonghwa Eun-eo (Ayu) Festival",
    koreanName: "봉화 은어축제",
    season: "Summer",
    region: "Gyeongsang",
    category: "Food & Gourmet",
    location: "Naeseongcheon Stream, Bonghwa-gun, Gyeongsangbuk-do",
    dateRange: "Late July – Early August",
    description: "Catch sweetfish in a shallow river and grill them on the spot.",
    highlight: "Catching sweetfish bare-handed in mountain streams and grilling them on site",
    features: ["Catching fish by hand or net", "Charcoal grills", "Water games"],
    month: 7
  },
  {
    id: "andong",
    name: "Andong Mask Dance Festival",
    koreanName: "안동국제탈춤페스티벌",
    season: "Autumn",
    region: "Gyeongsang",
    category: "Traditional & Culture",
    location: "Hahoe Folk Village, Andong, Gyeongsangbuk-do",
    dateRange: "Late September – Early October",
    description: "Mask dances from Korea and other countries, in the town and in Hahoe village.",
    image: img("andong_mask_dance"),
    highlight: "Traditional Hahoe Pyolshin Gut Talchum comedy ritual",
    features: ["Mask making", "Mask dances", "Fire display in Hahoe village"],
    month: 10
  },
  {
    id: "jinju-yudeung",
    name: "Jinju Namgang Yudeung Festival",
    koreanName: "진주남강유등축제",
    season: "Autumn",
    region: "Gyeongsang",
    category: "Night & Lights",
    location: "Nam River & Jinjuseong Fortress, Jinju-si",
    dateRange: "October",
    description: "Lanterns on the Nam River, below the walls of Jinju fortress.",
    image: img("jinju_yudeung_festival"),
    highlight: "Walking across the lantern-lit pontoon bridges of the Nam River",
    features: ["Floating a wish lantern", "Lantern displays", "Walking across the river on a floating bridge"],
    month: 10
  },
  {
    id: "gimje-horizon",
    name: "Gimje Horizon Festival",
    koreanName: "김제지평선축제",
    season: "Autumn",
    region: "Jeolla",
    category: "Traditional & Culture",
    location: "Byeokgolje, Gimje-si, Jeollabuk-do",
    dateRange: "Late September – Early October",
    description: "A harvest festival on the wide rice plain of Gimje.",
    image: img("gimje_horizon_fields"),
    highlight: "The majestic golden field twin straw dragon performance",
    features: ["Rice harvesting", "Kite flying", "Rice cooked in an iron pot"],
    month: 10
  },
  {
    id: "seoul-fireworks",
    name: "Seoul International Fireworks Festival",
    koreanName: "서울세계불꽃축제",
    season: "Autumn",
    region: "Seoul/Capital",
    category: "Night & Lights",
    location: "Yeouido Hangang Park, Seoul",
    dateRange: "Early October",
    description: "Fireworks teams from several countries over the Han River.",
    image: "https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?q=80&w=1200&auto=format&fit=crop",
    highlight: "Dazzling fireworks set to classical and K-Pop music reflected on the Han River",
    features: ["Fireworks with music", "Daytime events", "Picnic by the river"],
    month: 10
  },
  {
    id: "busan-fireworks",
    name: "Busan International Fireworks Festival",
    koreanName: "부산불꽃축제",
    season: "Autumn",
    region: "Gyeongsang",
    category: "Night & Lights",
    location: "Gwangalli Beach, Busan",
    dateRange: "Early November",
    description: "Fireworks over the sea at Gwangalli Beach and Gwangan Bridge.",
    image: img("busan_gwangan_bridge"),
    highlight: "The 1km Niagara fireworks cascade dropping from Gwangan Bridge into the sea",
    features: ["Bridge lights", "Fireworks with music", "Views from the beach and hills"],
    month: 11
  },
  {
    id: "anseong-baudogi",
    name: "Anseong Baudogi Folk Festival",
    koreanName: "안성맞춤 남사당 바우덕이축제",
    season: "Autumn",
    region: "Seoul/Capital",
    category: "Traditional & Culture",
    location: "Anseong Matchum Land, Anseong-si, Gyeonggi-do",
    dateRange: "Early October",
    description: "Tightrope walking and folk shows in memory of Baudeogi, a woman who led a performing troupe.",
    image: img("hanbok_court"),
    highlight: "High-wire tightrope acrobatics performed over cheering crowds",
    features: ["Tightrope show", "Parade with drums and gongs", "Old-style market"],
    month: 10
  },
  {
    id: "cheongsong-apple",
    name: "Cheongsong Apple Festival",
    koreanName: "청송사과축제",
    season: "Autumn",
    region: "Gyeongsang",
    category: "Food & Gourmet",
    location: "Yongjeoncheon Stream Park, Cheongsong-gun, Gyeongsangbuk-do",
    dateRange: "Late October – Early November",
    description: "Apple harvest festival near Juwangsan mountain.",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=1200&auto=format&fit=crop",
    highlight: "Apple harvesting games and tasting sweet honey-core Cheongsong apples",
    features: ["Apple tasting", "Apple auction", "Farm market"],
    month: 11
  },
  {
    id: "suncheon-reeds",
    name: "Suncheon Bay Reeds Festival",
    koreanName: "순천만 갈대축제",
    season: "Autumn",
    region: "Jeolla",
    category: "Flower & Nature",
    location: "Suncheon Bay Wetland Reserve, Jeollanam-do",
    dateRange: "Late October",
    description: "Reed fields and winter birds at Suncheon Bay.",
    highlight: "Golden reed boardwalk strolls during crimson coastal sunsets",
    features: ["Reed field walk", "Boat trip in the wetland", "Bird watching"],
    month: 10
  },
  {
    id: "seoul-lantern",
    name: "Seoul Lantern Festival",
    koreanName: "서울빛초롱축제",
    season: "Winter",
    region: "Seoul/Capital",
    category: "Night & Lights",
    location: "Cheonggyecheon Stream, Seoul",
    dateRange: "Mid-December – January",
    description: "Lanterns along Cheonggyecheon stream in the centre of Seoul. Free to visit.",
    image: img("seoul_lantern_festival"),
    highlight: "Cheonggyecheon illuminated pathway strolls in crisp winter air",
    features: ["Paper lanterns", "LED displays", "Winter food stalls"],
    month: 12
  },
  {
    id: "hwacheon-ice",
    name: "Hwacheon Sancheoneo Ice Festival",
    koreanName: "화천산천어축제",
    season: "Winter",
    region: "Gangwon",
    category: "Winter & Ice",
    location: "Hwacheon-stream, Hwacheon-gun, Gangwon-do",
    dateRange: "January",
    description: "Fish for sancheoneo, a freshwater fish in the salmon family, through the ice in Hwacheon.",
    image: img("hwacheon_ice_festival"),
    highlight: "Catching fresh mountain trout on a frozen river and grilling it on-site",
    features: ["Ice fishing", "Ice sleds and slides", "Ice sculptures"],
    month: 1
  },
  {
    id: "pyeongchang-trout",
    name: "Pyeongchang Trout Festival",
    koreanName: "평창송어축제",
    season: "Winter",
    region: "Gangwon",
    category: "Winter & Ice",
    location: "Odaecheon Stream, Pyeongchang-gun, Gangwon-do",
    dateRange: "January – Early February",
    description: "Ice fishing for trout on a frozen stream in Pyeongchang.",
    highlight: "Ice trout fishing and snow rafting against Gangwon's white mountain scenery",
    features: ["Ice fishing for trout", "Snow rafting", "Grilled and raw trout"],
    month: 1
  },
  {
    id: "cheongyang-ice",
    name: "Cheongyang Alps Village Ice Fountain Festival",
    koreanName: "청양 알프스마을 얼음분수축제",
    season: "Winter",
    region: "Chungcheong",
    category: "Winter & Ice",
    location: "Alps Village, Cheongyang-gun, Chungcheongnam-do",
    dateRange: "January – February",
    description: "Ice fountains, an ice castle and sledding near Chilgapsan mountain.",
    highlight: "Giant frozen ice fountain towers and ice castle photo zones",
    features: ["Ice sledding", "Roasting sweet potatoes over a fire", "Ice fountains"],
    month: 1
  },
  {
    id: "taebaek-snow",
    name: "Taebaeksan Snow Festival",
    koreanName: "태백산 눈축제",
    season: "Winter",
    region: "Gangwon",
    category: "Winter & Ice",
    location: "Taebaeksan National Park, Gangwon-do",
    dateRange: "Late January – Early February",
    description: "Snow sculptures at Taebaeksan National Park.",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=1200&auto=format&fit=crop",
    highlight: "Massive scale snow sculpture park set in snowy mountain peaks",
    features: ["Snow sculptures", "Igloo cafe", "Winter hike on Taebaeksan"],
    month: 1
  }
];

export const HANGUL_CONCEPTS: HangulConcept[] = [
  {
    hangul: "정",
    romanization: "Jeong",
    meaning: "Warm attachment",
    poeticDescription: "The closeness that grows between people over time. A neighbour who brings you food is showing jeong."
  },
  {
    hangul: "흥",
    romanization: "Heung",
    meaning: "Joy you want to share",
    poeticDescription: "The good mood that makes people sing, clap and dance together."
  },
  {
    hangul: "멋",
    romanization: "Meot",
    meaning: "Natural style",
    poeticDescription: "Style that looks easy. It can be about clothes, manners or the way someone works."
  },
  {
    hangul: "한",
    romanization: "Han",
    meaning: "Deep sorrow",
    poeticDescription: "A deep sadness that stays for a long time. You can hear it in old Korean songs."
  },
  {
    hangul: "누리",
    romanization: "Nuri",
    meaning: "World",
    poeticDescription: "An old Korean word for the world we live in."
  }
];

export const CARD_STYLES: CardStyle[] = [
  {
    id: "minimal-moon",
    name: "Moon Jar Minimal",
    bgGradient: "from-amber-50 to-stone-100",
    textColor: "text-stone-800",
    accentColor: "border-stone-400 bg-stone-900 text-stone-100",
    fontStyle: "font-display font-medium"
  },
  {
    id: "imperial-red",
    name: "Royal Joseon Red",
    bgGradient: "from-red-900 to-red-950",
    textColor: "text-red-50",
    accentColor: "border-amber-400 bg-amber-500 text-amber-950",
    fontStyle: "font-display font-bold"
  },
  {
    id: "ink-mountain",
    name: "Ink Wash (Sumukhwa)",
    bgGradient: "from-slate-900 via-stone-900 to-black",
    textColor: "text-slate-50",
    accentColor: "border-slate-500 bg-white text-slate-900",
    fontStyle: "font-mono font-medium"
  },
  {
    id: "dancheong-teal",
    name: "Palace Dancheong",
    bgGradient: "from-teal-950 via-emerald-900 to-slate-950",
    textColor: "text-emerald-50",
    accentColor: "border-orange-400 bg-orange-500 text-orange-950",
    fontStyle: "font-sans font-semibold"
  }
];
