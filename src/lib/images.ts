const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** URL of a picture in src/assets/img, e.g. img("bulguksa_temple"). */
export function img(name: string): string {
  const url = files[`../assets/img/${name}.webp`];
  if (!url) throw new Error(`Missing image: ${name}`);
  return url;
}

const photoFiles = import.meta.glob<string>("../assets/photos/*.webp", { eager: true, query: "?url", import: "default" });

const pairs = (all: Record<string, string>, size = 640) => new Map(
  Object.entries(all)
    .filter(([path]) => !/-(640|1920)\.webp$/.test(path))
    .map(([path, url]) => [url, all[path.replace(".webp", `-${size}.webp`)]])
);
const smallByLarge = pairs(files);
const smallPhotos = pairs(photoFiles);
const widePhotos = pairs(photoFiles, 1920);

/** srcset for our own pictures; undefined for external ones. */
export const srcSetFor = (url: string) => {
  const small = smallByLarge.get(url) ?? smallPhotos.get(url);
  if (!small) return undefined;
  const wide = widePhotos.get(url);
  return `${small} 640w, ${url} 1200w${wide ? `, ${wide} 1920w` : ""}`;
};

export interface Credit { by: string; license: string; deed: string; page: string; year?: number }

/** Freely licensed photos in src/assets/photos, from Wikimedia Commons. The licences require the credit to be shown. */
const CREDITS = {
  dokdo: { by: "Korea.net / Korean Culture and Information Service", license: "CC BY-SA 2.0", deed: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:KOCIS_Dokdo_Islands_(4925397371).jpg", year: 2010 },
  hwacheon: { by: "Republic of Korea", license: "CC BY-SA 2.0", deed: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Hwacheon_Sancheoneo_Ice_Festival_01_(52620586388).jpg", year: 2023 },
  taebaek: { by: "칼빈500", license: "CC BY-SA 3.0", deed: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:%ED%83%9C%EB%B0%B1%EC%82%B0_%EB%88%88%EC%B6%95%EC%A0%9C(AMJ).jpg", year: 2019 },
  lantern: { by: "Ken Eckert", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Lantern_Festival_Boaters_at_Cheonggyecheon_Stream.jpg", year: 2014 },
  jinju: { by: "Asfreeas", license: "CC BY 3.0", deed: "https://creativecommons.org/licenses/by/3.0/", page: "https://commons.wikimedia.org/wiki/File:Jinju_namgang_lantern_festival.jpg" },
  busanfw: { by: "Busan Metropolitan city", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:The_Busan_International_Fireworks_Festival.jpg" },
  andong: { by: "Bernard Gagnon", license: "CC0", deed: "https://creativecommons.org/publicdomain/zero/1.0/", page: "https://commons.wikimedia.org/wiki/File:Hahoe_Byeolsingut_Tallori_03.jpg", year: 2022 },
  danoje: { by: "Korea.net / Korean Culture and Information Service", license: "CC BY-SA 2.0", deed: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Korea_Gangneung_Danoje_Jangneung_64_(14346986323).jpg", year: 2014 },
  boseong: { by: "S Shamima Nasrin", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Boseong_Green_Tea_Field_in_summer_2017.jpg", year: 2017 },
  gyeongbok: { by: "Frank Schulenburg", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg" },
  deoksu: { by: "Kimhs5400", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Seokjojeon.jpg" },
  changgyeong: { by: "Noh Mun Duek", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Myeongjeongjeon(%EB%AA%85%EC%A0%95%EC%A0%84).jpg" },
  bukchon: { by: "Basile Morin", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Bukchon-ro_11-gil_street_with_hanok_houses_in_Bukchon_Hanok_Village_Seoul.jpg" },
  ddp: { by: "Dwxn", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:20240601_144028_Dongdaemun_Design_Plaza,_Seoul_08.jpg" },
  seongsan: { by: "Korea.net / Korean Culture and Information Service", license: "CC BY-SA 2.0", deed: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_from_the_air.jpg" },
  wolji: { by: "Basile Morin", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg" },
  cheomseong: { by: "Basile Morin", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Cheomseongdae_Observatory_under_blue_sky_in_Gyeongju_South_Korea.jpg" },
  gamcheon: { by: "Basile Morin", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Colorful_houses_in_Gamcheon_Culture_Village_at_sunset_in_Busan_South_Korea.jpg" },
  yonggung: { by: "Christian Bolz", license: "CC BY-SA 4.0", deed: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Haedong_Yonggungsa_Temple_near_Busan.jpg" },
} satisfies Record<string, Credit>;

/** URL of a credited photo, e.g. photo("dokdo"). */
export type PhotoId = keyof typeof CREDITS;
export function photo(id: PhotoId): string {
  const url = photoFiles[`../assets/photos/${id}.webp`];
  if (!url) throw new Error(`Missing photo: ${id}`);
  return url;
}

const creditByUrl = new Map<string, Credit>((Object.keys(CREDITS) as (keyof typeof CREDITS)[]).map((id) => [photo(id), CREDITS[id]]));
export const creditFor = (url: string) => creditByUrl.get(url);

/** Everything in src/assets/img was made with an image generator and is not shown: only real photos reach the page. */
export const realPhoto = (url?: string) => (url && !smallByLarge.has(url) ? url : undefined);
