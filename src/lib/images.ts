const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** URL of a picture in src/assets/img, e.g. img("bulguksa_temple"). */
export function img(name: string): string {
  const url = files[`../assets/img/${name}.webp`];
  if (!url) throw new Error(`Missing image: ${name}`);
  return url;
}

const smallByLarge = new Map(
  Object.entries(files)
    .filter(([path]) => !path.endsWith("-640.webp"))
    .map(([path, url]) => [url, files[path.replace(".webp", "-640.webp")]])
);

/** srcset for our own pictures; undefined for external ones. */
export const srcSetFor = (url: string) => {
  const small = smallByLarge.get(url);
  return small ? `${small} 640w, ${url} 1200w` : undefined;
};

/**
 * What a picture really is. Everything in src/assets/img was made with an image generator
 * (the originals carry that C2PA mark); the rest are stock photos of a similar scene.
 */
export const imageLabel = (url: string) => (smallByLarge.has(url) ? "AI image" : "Stock photo");

/** Generated pictures are not shown: only real photos reach the page. Drop a real file in and reference it by URL to fill the slot. */
export const realPhoto = (url?: string) => (url && !smallByLarge.has(url) ? url : undefined);
