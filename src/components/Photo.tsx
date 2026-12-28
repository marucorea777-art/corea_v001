import { useTranslation } from "../context/LanguageContext";
import { creditFor, srcSetFor } from "../lib/images";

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
export function PhotoFigure({ src, alt, sizes, className, stockNote, eager }: { src: string; alt: string; sizes?: string; className?: string; stockNote?: string; eager?: boolean }) {
  const { t } = useTranslation();
  const credit = creditFor(src);
  return (
    <figure className={className}>
      <Photo src={src} alt={alt} sizes={sizes} eager={eager} className="aspect-[3/2] w-full object-cover" />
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
