import type { Schedule } from "./lib/season";

/** Travel time is one way from central Seoul by train or bus, before local transfers. */
export interface FestivalPlan extends Schedule {
  fromSeoul: string;
}

export const DATES_CHECKED = "2026-12-27";

export const SCHEDULE: Record<string, FestivalPlan> = {
  "jinhae": { months: [3, 4], fromSeoul: "About 3 h by KTX" },
  "yeouido-flower": { months: [4], fromSeoul: "In Seoul, by subway" },
  "gurye-sansuyu": { months: [3], fromSeoul: "About 2 h 20 min by KTX" },
  "taean-tulip": { months: [4, 5], fromSeoul: "About 2 h 30 min by bus" },
  "nonsan-strawberry": { months: [3], fromSeoul: "About 1 h 40 min by KTX" },
  "hampyeong-butterfly": { months: [4, 5], fromSeoul: "About 3 h 40 min by bus" },
  "boseong-tea": { months: [5], fromSeoul: "About 4 h 30 min by bus" },
  "jeju-fire": { months: [3], fromSeoul: "About 1 h 10 min by plane" },
  "boryeong": { months: [7], fromSeoul: "About 2 h 30 min by train" },
  "gangneung-danoje": { months: [5, 6], fromSeoul: "About 2 h by KTX" },
  "daegu-chimaek": { months: [7], fromSeoul: "About 1 h 45 min by KTX" },
  "buyeo-lotus": { months: [7], fromSeoul: "About 2 h by bus" },
  "muju-firefly": { months: [8, 9], fromSeoul: "About 2 h 30 min by bus" },
  "bonghwa-euno": { months: [7, 8], fromSeoul: "About 2 h 50 min by bus" },
  "andong": { months: [9, 10], fromSeoul: "About 2 h by KTX" },
  "jinju-yudeung": { months: [10], fromSeoul: "About 3 h 30 min by KTX" },
  "gimje-horizon": { months: [9, 10], fromSeoul: "About 1 h 40 min by KTX" },
  "seoul-fireworks": { months: [10], fromSeoul: "In Seoul, by subway" },
  "busan-fireworks": { months: [11], fromSeoul: "About 2 h 30 min by KTX" },
  "anseong-baudogi": { months: [10], fromSeoul: "About 1 h 15 min by bus" },
  "cheongsong-apple": { months: [10, 11], fromSeoul: "About 3 h 10 min by bus" },
  "suncheon-reeds": { months: [10], fromSeoul: "About 2 h 30 min by KTX" },
  "seoul-lantern": {
    months: [12, 1], fromSeoul: "In Seoul, by subway", start: "2026-12-11", end: "2027-01-31",
    source: "https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=983",
  },
  "hwacheon-ice": {
    months: [1], fromSeoul: "About 3 h by bus", start: "2027-01-09", end: "2027-01-31",
    source: "https://korean.visitkorea.or.kr/kfes/detail/fstvlDetail.do?fstvlCntntsId=02a1c2ab-bce7-404a-9c8f-4eb4ac69acb3",
  },
  "pyeongchang-trout": {
    months: [1, 2], fromSeoul: "About 1 h 30 min by KTX", start: "2027-01-08", end: "2027-02-09",
    source: "https://festival700.or.kr",
  },
  "cheongyang-ice": {
    months: [1, 2], fromSeoul: "About 2 h by bus", start: "2027-01-01", end: "2027-02-14",
    source: "https://www.alpsvill.com",
  },
  "taebaek-snow": {
    months: [1, 2], fromSeoul: "About 3 h by bus", start: "2027-01-30", end: "2027-02-09",
    source: "https://www.reporternside.com/news/articleView.html?idxno=442446",
  },
};
