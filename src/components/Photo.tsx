import { useTranslation } from "../context/LanguageContext";
import { creditFor, photo, srcSetFor } from "../lib/images";

interface PhotoProps {
  src?: string;
  alt: string;
  /** Shown large when there is no picture. */
  koreanName?: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}

export default function Photo({ src, alt, koreanName, className = "w-full h-full object-cover", sizes = "(min-width: 768px) 33vw, 100vw", eager }: PhotoProps) {
  if (!src) {
    return (
      <div role="img" aria-label={alt} className={`${className} flex items-center justify-center bg-gradient-to-br from-sky-800 to-teal-950 p-6`}>
        <span aria-hidden="true" className="text-center text-2xl font-bold leading-tight text-white/70">{koreanName}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      srcSet={srcSetFor(src)}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

/** A 3:2 photo with the credit its licence asks for, or a stock photo label. */
export function PhotoFigure({ src, alt, sizes, className, stockNote, eager, wide }: { src: string; wide?: boolean; alt: string; sizes?: string; className?: string; stockNote?: string; eager?: boolean }) {
  const { t } = useTranslation();
  const credit = creditFor(src);
  return (
    <figure className={className}>
      <Photo src={src} alt={alt} sizes={sizes} eager={eager} className={`w-full object-cover ${wide ? `aspect-[3/2] md:aspect-[21/9] ${src === photo("dokdo") ? "object-[50%_22%]" : "object-[50%_65%]"}` : "aspect-[3/2]"}`} />
      <figcaption className="mt-1 text-sm text-soft">
        {credit ? (
          <>
            {t("Photo")}: <a className="underline" href={credit.page} target="_blank" rel="noopener noreferrer">{credit.by}</a>{credit.year && `, ${credit.year}`},{" "}
            <a className="underline" href={credit.deed} target="_blank" rel="noopener noreferrer">{credit.license}</a> ({t("resized")})
          </>
        ) : (
          <>{t("Stock photo")}{stockNote && `: ${stockNote}`}</>
        )}
      </figcaption>
    </figure>
  );
}

/** One credit line for a page of pictures that cannot carry a caption each. */
export function PhotoCredits({ photos }: { photos: [label: string, src: string][] }) {
  const { t } = useTranslation();
  return (
    <p className="text-sm leading-relaxed text-soft">
      {t("Photo")} ({t("resized")}):{" "}
      {photos.map(([label, src], i) => {
        const credit = creditFor(src);
        return credit && (
          <span key={src}>
            {i > 0 && "; "}{label}, <a className="underline" href={credit.page} target="_blank" rel="noopener noreferrer">{credit.by}</a>{credit.year && `, ${credit.year}`},{" "}
            <a className="underline" href={credit.deed} target="_blank" rel="noopener noreferrer">{credit.license}</a>
          </span>
        );
      })}
    </p>
  );
}
