import { srcSetFor } from "../lib/images";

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
