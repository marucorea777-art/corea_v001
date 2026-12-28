import { useTranslation } from "../context/LanguageContext";

const ARTICLES = [
  {
    category: "heritage",
    title: "How to read a Korean palace",
    paragraphs: [
      "Gyeongbokgung was built in 1395 as the main palace of the Joseon dynasty. Its gates and halls stand in a straight line from south to north, with a mountain behind and the city in front.",
      "Changdeokgung, begun in 1405, does the opposite. Its buildings follow the slope of the hill, and the Secret Garden keeps its valleys, ponds and old trees almost as they were. That is why it is a UNESCO World Heritage site.",
      "Look up at the bright patterns under the roofs. They are called dancheong, and they protect the wood from rain and insects as well as showing royal rank.",
      "The guard-changing ceremony at Gyeongbokgung is free to watch at 10:00 and 14:00, every day except Tuesday.",
    ],
  },
  {
    category: "travel",
    title: "Which station does my train leave from?",
    paragraphs: [
      "Trains to Busan, Daegu and Gyeongju usually leave from Seoul Station. Trains to Jeonju, Gwangju, Yeosu and Suncheon usually leave from Yongsan Station. Trains to Gangneung and Andong also stop at Cheongnyangni Station.",
      "From Seoul, the KTX takes about 2 hours 15 minutes to Busan, 2 hours to Gyeongju and 1 hour 35 minutes to Jeonju. Check the departure station on your ticket before you set off.",
      "Weekend trains in cherry blossom and autumn leaf season sell out, so book as early as you can. Where no train goes, take an express bus from Seoul Express Bus Terminal or Dong Seoul Terminal.",
    ],
  },
  {
    category: "culture",
    title: "At the table: small things that help",
    paragraphs: [
      "Side dishes and water are free, and you can ask for more. Rice and soup are eaten with a spoon, side dishes and noodles with chopsticks. The rice bowl stays on the table.",
      "Many restaurants have a call button on the table and keep the cutlery in a drawer under it. You usually pay at the counter on the way out, and there is no tipping.",
      "If you do not eat meat, look for temple food, bibimbap without meat or tofu dishes. Broth and kimchi often contain fish or meat, so ask first.",
    ],
  },
  {
    category: "places",
    title: "Where to go after Seoul",
    paragraphs: [
      "Gyeongju was the capital of the Silla kingdom for almost a thousand years. Royal tombs rise like green hills in the middle of town, and Bulguksa temple is a short bus ride away.",
      "Jeonju has a neighbourhood of about 700 traditional hanok houses and is the home of bibimbap. It works well as a day trip or for one night in a hanok.",
      "Busan mixes beaches, fish markets and hillside villages. Gangneung is the easiest place to reach the east coast, and Andong is the place for the old village of Hahoe.",
    ],
  },
];

/** Background reading at the end of the matching page. */
export default function EditorialArticles({ category }: { category: string }) {
  const { t } = useTranslation();
  const article = ARTICLES.find((a) => a.category === category);
  if (!article) return null;
  return (
    <article className="grid gap-x-16 gap-y-6 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{t(article.title)}</h2>
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed">{article.paragraphs.map((p) => <p key={p}>{t(p)}</p>)}</div>
    </article>
  );
}
