import Image from "next/image";

interface PhotoProps {
  /** Path under /public. While null, a labelled placeholder is drawn. */
  src: string | null;
  alt: string;
  /** Text shown inside the placeholder (what photo goes here) */
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Fills its parent box (parent needs a size, e.g. aspect-ratio or height).
 * When the designer's file arrives, set its path in IMAGES (_OhaeClient.tsx);
 * nothing else needs to change.
 */
export default function Photo({
  src,
  alt,
  label,
  className = "",
  sizes = "100vw",
  priority,
}: PhotoProps) {
  return (
    <div className={`ohae-photo ${className}`}>
      {src ? (
        <Image
          className="ohae-photo-img"
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
        />
      ) : (
        <div className="ohae-ph" role="img" aria-label={alt}>
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}
